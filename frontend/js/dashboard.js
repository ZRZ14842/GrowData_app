/* ============================================================
   GrowData 仪表盘数据填充（Day2 版）
   现在用"静态示意数据"写死在 JS 里，让页面有内容可看。
   Day5 接入 MySQL 后，这些数据会改成从后端接口获取。
   ============================================================ */

// ---------- 1. 静态示意数据 ----------
// 用对象（{}）把相关数据组织在一起；数组（[]）存多条同类型记录
const dashboardData = {
    batches: 3,        // 当前批次数
    records: 128,      // 近期记录数
    avgTemp: 25.6,     // 平均温度
    avgHumidity: 68,   // 平均湿度
    recentRecords: [   // 近期记录：数组里每个元素是一条记录对象
        { date: "11-18", height: 61, leaves: 14, stage: "结果期" },
        { date: "11-17", height: 59, leaves: 14, stage: "结果期" },
        { date: "11-16", height: 57, leaves: 13, stage: "开花期" },
        { date: "11-15", height: 54, leaves: 13, stage: "开花期" },
        { date: "11-14", height: 52, leaves: 12, stage: "发芽期" }
    ]
};

// ---------- 2. 填入四个指标卡片 ----------
// document.getElementById() 按 id 找到 HTML 元素，textContent 改它的文字
document.getElementById("kpi-batches").textContent = dashboardData.batches;
document.getElementById("kpi-records").textContent = dashboardData.records;
// toFixed(1) 统一数字格式：温度始终保留一位小数，和其他卡片对齐
document.getElementById("kpi-temp").textContent = dashboardData.avgTemp.toFixed(1);
document.getElementById("kpi-humidity").textContent = dashboardData.avgHumidity;

// ---------- 3. 填入近期记录表格 ----------
// 找到 tbody 元素
const tbody = document.getElementById("records-body");

// map() 遍历数组，把每条记录变成一个 <tr> 字符串
// 反引号 ` ` 是模板字符串，里面用 ${} 嵌入变量
tbody.innerHTML = dashboardData.recentRecords
    .map(function (record) {
        return `<tr>
            <td class="col-date">${record.date}</td>
            <td class="col-num">${record.height}</td>
            <td class="col-num">${record.leaves}</td>
            <td><span class="stage" data-stage="${record.stage}">${record.stage}</span></td>
        </tr>`;
    })
    .join("");   // join("") 把数组里的字符串拼成一整段 HTML
