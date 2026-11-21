/* ============================================================
   GrowData · Day4 生长趋势图（ECharts）
   ------------------------------------------------------------
   需求：曲线按"趋势"着色——涨→绿、平→黄、跌→红，且绿黄红之间
        要连续过渡；线有宽度、端点圆润、关键时间点用圆点标出。

   一个关键坑：ECharts 的 visualMap 默认只给"数据点"上色，折线
        本身仍是单一颜色。要让线分段变色，做法是把折线拆成若干
        "段"，每段一条 line，颜色由该段的变化量(delta)算出来。
   ============================================================ */

// ---------- 0. 从 CSS 设计令牌读色值（风格延续，不写死）----------
function token(name) {
    return getComputedStyle(document.documentElement)
        .getPropertyValue(name).trim();
}
var C_UP     = token('--trend-up')    || '#5bbfae';  // 上升 · 绿
var C_FLAT   = token('--trend-flat')  || '#c9a84e';  // 持平 · 黄
var C_DOWN   = token('--trend-down')  || '#d9725f';  // 下降 · 红
var C_LINE   = token('--color-line')  || 'rgba(240,243,239,0.09)';
var C_MUTED  = token('--text-muted')  || '#818b83';
var C_RAISED = token('--color-raised') || '#242b26';
var C_SURFACE = token('--color-surface') || '#1a201c';
var C_TEXT   = token('--text-primary') || '#f0f3ef';
var F_NUM    = token('--font-num') || 'monospace';

// ---------- 1. 颜色插值小工具：在两个十六进制色之间平滑取色 ----------
function hex2rgb(hex) {
    hex = hex.replace('#', '');
    return [
        parseInt(hex.slice(0, 2), 16),
        parseInt(hex.slice(2, 4), 16),
        parseInt(hex.slice(4, 6), 16)
    ];
}
function rgb2hex(rgb) {
    return '#' + rgb.map(function (v) {
        var s = Math.round(v).toString(16);
        return s.length < 2 ? '0' + s : s;
    }).join('');
}
function mix(c1, c2, t) {  // t=0 取 c1，t=1 取 c2，中间线性插值
    var a = hex2rgb(c1), b = hex2rgb(c2);
    return rgb2hex([0, 1, 2].map(function (i) {
        return a[i] + (b[i] - a[i]) * t;
    }));
}

// 趋势 → 颜色：delta 在 [-5, +5] 上映射到 [红, 黄, 绿]
//   强上升(+5)=绿  持平(0)=黄  强下降(-5)=红，中间连续过渡
function trendColor(delta) {
    var d = Math.max(-5, Math.min(5, delta));   // 限定在 -5~5
    if (d >= 0) return mix(C_FLAT, C_UP, d / 5);     // 黄 → 绿
    return mix(C_FLAT, C_DOWN, -d / 5);              // 黄 → 红
}

// ---------- 2. 示意数据 ----------
// [日期, 株高(cm)]，末 5 天与"近期记录"表格一致，保持自洽。
// 中段有一次持平(57→57)和一次回落(57→52)，用来演示黄色与红色。
var growth = [
    ['11-07', 38], ['11-08', 43], ['11-09', 48], ['11-10', 52],
    ['11-11', 55], ['11-12', 57], ['11-13', 57], ['11-14', 52],
    ['11-15', 54], ['11-16', 57], ['11-17', 59], ['11-18', 61]
];

// ---------- 3. 计算每个点的变化量（到下一天）----------
var deltas = [];
for (var i = 0; i < growth.length - 1; i++) {
    deltas.push(growth[i + 1][1] - growth[i][1]);
}
deltas.push(deltas[deltas.length - 1]);  // 最后一点沿用前一段的变化，保证有颜色

// ---------- 4. 组装 series ----------
var series = [];

// 4a. 分段折线：每段只画两个点，线色 = 该段趋势色
for (var i = 0; i < growth.length - 1; i++) {
    series.push({
        type: 'line',
        data: [[i, growth[i][1]], [i + 1, growth[i + 1][1]]],
        showSymbol: false,
        silent: true,                       // 段不参与鼠标交互，交给下面的圆点系列
        lineStyle: {
            color: trendColor(deltas[i]),
            width: 3.5,                     // 适中宽度：看得清，不笨重
            cap: 'round',                   // 端点圆润
            join: 'round'                   // 拐点圆润
        },
        z: 2,
        tooltip: { show: false }
    });
}

// 4b. 圆点系列：关键时间点用实心圆点标出，颜色同样按趋势
series.push({
    name: '株高',
    type: 'scatter',
    data: growth.map(function (p, i) {
        return {
            value: [i, p[1]],
            itemStyle: { color: trendColor(deltas[i]) }
        };
    }),
    symbol: 'circle',
    symbolSize: 9,
    itemStyle: { borderColor: C_SURFACE, borderWidth: 2 },
    z: 3
});

// ---------- 5. 图表配置 ----------
var chart = echarts.init(document.getElementById('growth-chart'));
chart.setOption({
    grid: { left: 4, right: 16, top: 16, bottom: 4, containLabel: true },

    tooltip: {
        trigger: 'axis',
        backgroundColor: C_RAISED,
        borderColor: C_LINE,
        borderWidth: 1,
        textStyle: { color: C_TEXT, fontSize: 12 },
        axisPointer: { type: 'line', lineStyle: { color: C_LINE } },
        formatter: function (params) {
            // 只取圆点系列的那一项，显示"日期 / 株高"
            var p = params.filter(function (x) { return x.seriesType === 'scatter'; })[0];
            if (!p) return '';
            var g = growth[p.dataIndex];
            return g[0] + '<br/>株高 <b>' + g[1] + ' cm</b>';
        }
    },

    // X 轴用数值轴，索引 0..n-1，再把标签格式化回日期文字
    xAxis: {
        type: 'value',
        min: -0.4,
        max: growth.length - 1 + 0.4,
        interval: 1,
        axisLine: { lineStyle: { color: C_LINE } },
        axisTick: { show: false },
        axisLabel: {
            color: C_MUTED,
            fontFamily: F_NUM,
            fontSize: 11,
            formatter: function (v) {
                var idx = Math.round(v);
                return growth[idx] ? growth[idx][0] : '';
            }
        },
        splitLine: { show: false }
    },

    yAxis: {
        type: 'value',
        name: 'cm',
        scale: true,                        // 放大趋势而非从 0 起
        nameTextStyle: { color: C_MUTED, fontSize: 11, padding: [0, 0, 0, -28] },
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: C_MUTED, fontFamily: F_NUM, fontSize: 11 },
        splitLine: { lineStyle: { color: C_LINE, type: 'dashed' } }
    },

    series: series,
    animation: false                        // 首屏/截图稳定；需要动效可改 300
});

// ---------- 6. 响应式 ----------
window.addEventListener('resize', function () {
    chart.resize();
});
