/* ============================================================
   GrowData · 模拟数据源（Day3）
   ------------------------------------------------------------
   这是页面唯一的模拟数据来源，表格和趋势图都读它。
   好处：只改一处，两处同步，不会出现"图和表对不上"。

   数据为【模拟数据】，不代表真实农艺规律。
   12 条记录的株高序列与 Day4 图表完全一致（含 11-13→11-14
   的回落 57→52），用来演示趋势着色的黄段与红段。

   Day5 接入 MySQL 后，本文件会被后端 API 取代，
   页面读取方式不变（仍是"拿一个记录数组"）。
   ============================================================ */

// 批次级汇总：不随生长记录筛选变化（温湿度属于环境数据，另属一张表）
const BATCH_SUMMARY = {
    batches: 3,
    avgTemp: 25.6,
    avgHumidity: 68
};

// 生长记录：字段对应数据库 growth_records 表
// record_date / plant_height / leaf_count / growth_stage / notes
const GROWTH_RECORDS = [
    { date: "11-07", height: 38, leaves: 6,  stage: "发芽期", notes: "定植后首次测量" },
    { date: "11-08", height: 43, leaves: 7,  stage: "发芽期", notes: "" },
    { date: "11-09", height: 48, leaves: 8,  stage: "发芽期", notes: "" },
    { date: "11-10", height: 52, leaves: 9,  stage: "发芽期", notes: "茎秆转绿" },
    { date: "11-11", height: 55, leaves: 10, stage: "开花期", notes: "现蕾" },
    { date: "11-12", height: 57, leaves: 11, stage: "开花期", notes: "" },
    { date: "11-13", height: 57, leaves: 11, stage: "开花期", notes: "株高持平" },
    { date: "11-14", height: 52, leaves: 11, stage: "开花期", notes: "口径调整，数值回落" },
    { date: "11-15", height: 54, leaves: 12, stage: "结果期", notes: "首花开放" },
    { date: "11-16", height: 57, leaves: 13, stage: "结果期", notes: "" },
    { date: "11-17", height: 59, leaves: 14, stage: "结果期", notes: "坐果" },
    { date: "11-18", height: 61, leaves: 14, stage: "结果期", notes: "" }
];
