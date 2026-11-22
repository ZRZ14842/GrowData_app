/* ============================================================
   GrowData 仪表盘 · Day3 表格与筛选
   ------------------------------------------------------------
   数据全部来自 data.js（GROWTH_RECORDS / BATCH_SUMMARY），
   本文件只负责"筛选 + 渲染"，不再自己写死数据。

   Day3 新增三个概念：
     1. state      —— 状态对象，集中存放当前筛选条件
     2. filter()   —— 按条件过滤数组，返回新数组（原数组不变）
     3. render()   —— 唯一的渲染入口，状态一变就重画整张表
   ============================================================ */

// ---------- 1. 状态对象：筛选条件的唯一存放处 ----------
// 每个字段对应一个控件。空字符串 / null 表示"该条件不启用"。
const state = {
    stage: "",        // 生长阶段："" = 全部
    dateFrom: "",     // 起始日期（MM-DD 格式）
    dateTo: "",       // 结束日期
    heightMin: null   // 最低株高：null = 不限（注意是数字 null，不是字符串）
};

// ---------- 2. 筛选：从全部记录里算出符合条件的新数组 ----------
// filter() 逐条调用回调：返回 true 保留、false 丢弃。
// 关键：GROWTH_RECORDS 原数组始终不变，筛选结果是一个全新的数组。
function getFilteredRecords() {
    return GROWTH_RECORDS.filter(function (record) {
        // 条件一：生长阶段。state.stage 为空字符串时跳过此条件
        if (state.stage !== "" && record.stage !== state.stage) {
            return false;
        }

        // 条件二：起始日期。数据日期是 "11-07" 这种 MM-DD 格式，
        // 同格式字符串的字典序 = 时间序，可以直接比较。
        if (state.dateFrom !== "" && record.date < state.dateFrom) {
            return false;
        }

        // 条件三：结束日期
        if (state.dateTo !== "" && record.date > state.dateTo) {
            return false;
        }

        // 条件四：最低株高。null 表示不限；
        // 注意 input.value 取出来是"字符串"，必须 Number() 转成数字再比。
        if (state.heightMin !== null && record.height < state.heightMin) {
            return false;
        }

        // 四个条件都通过 → 保留这条记录
        return true;
    });
}

// ---------- 3. 渲染：把数组变成页面内容（唯一的渲染入口） ----------
function render() {
    const rows = getFilteredRecords();
    const tbody = document.getElementById("records-body");

    if (rows.length === 0) {
        // 空状态：筛选结果为空时给一行提示，不能留一片空白
        tbody.innerHTML = `
            <tr class="empty-row">
                <td colspan="5">没有符合条件的记录，试试放宽筛选条件</td>
            </tr>`;
    } else {
        // map() 把每条记录变成一个 <tr> 字符串，join("") 拼成一整段 HTML
        // 复用 Day2 学过的模板字符串 + id 插座机制
        tbody.innerHTML = rows.map(function (record) {
            return `<tr>
                <td class="col-date">${record.date}</td>
                <td class="col-num">${record.height}</td>
                <td class="col-num">${record.leaves}</td>
                <td><span class="stage" data-stage="${record.stage}">${record.stage}</span></td>
                <td class="col-note">${record.notes || "—"}</td>
            </tr>`;
        }).join("");
    }

    // 卡片联动：只更新"当前显示"，因为它是唯一随生长记录筛选变化的指标。
    // 平均温度/湿度属于批次级汇总数据，不随生长记录筛选而变——这是有意的。
    document.getElementById("kpi-batches").textContent = BATCH_SUMMARY.batches;
    document.getElementById("kpi-records").textContent = rows.length;
    document.getElementById("kpi-total").textContent = GROWTH_RECORDS.length;
    document.getElementById("kpi-temp").textContent = BATCH_SUMMARY.avgTemp.toFixed(1);
    document.getElementById("kpi-humidity").textContent = BATCH_SUMMARY.avgHumidity;

    // 结果计数提示：带无障碍属性，读屏器会朗读变化
    document.getElementById("result-count").textContent =
        `显示 ${rows.length} / ${GROWTH_RECORDS.length} 条记录`;
}

// ---------- 4. 事件监听：控件变化 → 改状态 → 重新渲染 ----------
// 这是"状态驱动"的核心套路：事件处理函数里只做两件事——
//   ① 更新 state  ② 调用 render()
// 绝不直接操作表格 DOM，渲染只有 render() 一个入口。

// 生长阶段下拉：change 事件（选完才触发）
document.getElementById("filter-stage").addEventListener("change", function (event) {
    state.stage = event.target.value;
    render();
});

// 日期输入：date 控件返回的格式是 "YYYY-MM-DD"，
// 用 slice(5) 截出 "MM-DD"，与数据格式保持一致才能比较。
document.getElementById("filter-date-from").addEventListener("change", function (event) {
    state.dateFrom = event.target.value ? event.target.value.slice(5) : "";
    render();
});

document.getElementById("filter-date-to").addEventListener("change", function (event) {
    state.dateTo = event.target.value ? event.target.value.slice(5) : "";
    render();
});

// 最低株高：input 事件（边输边筛）。空输入 → null（不限）
document.getElementById("filter-height-min").addEventListener("input", function (event) {
    state.heightMin = event.target.value === "" ? null : Number(event.target.value);
    render();
});

// 重置：form 的 reset 事件。浏览器会先清空控件，再触发此事件，
// 所以事件触发时控件已归位，状态也同步清空即可。
document.getElementById("filter-form").addEventListener("reset", function () {
    state.stage = "";
    state.dateFrom = "";
    state.dateTo = "";
    state.heightMin = null;
    render();
});

// ---------- 5. 首次渲染：页面加载完先画一次全量数据 ----------
render();
