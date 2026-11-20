# GrowData 数据库设计

## 设计原则

- 第一版只设计三张核心表，不要一上来就设计十几张表
- 数据先通过人工录入和 CSV 导入生成，不需要传感器
- 环境数据可使用模拟数据，但必须在项目中明确标注为模拟数据

## 表关系

```
crop_batches（种植批次）  1 ──── *  growth_records（生长记录）
                          1 ──── *  environment_records（环境记录）
```

一个批次对应多条生长记录、多条环境记录，通过 `batch_id` 关联。

## 表 1：种植批次表 `crop_batches`

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| id | INT | 批次编号（主键） |
| batch_name | VARCHAR | 批次名称 |
| crop_name | VARCHAR | 作物名称 |
| variety | VARCHAR | 品种 |
| planting_date | DATE | 种植日期 |
| area | DECIMAL | 种植面积 |
| status | VARCHAR | 批次状态 |

## 表 2：生长记录表 `growth_records`

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| id | INT | 记录编号（主键） |
| batch_id | INT | 所属批次（外键 → crop_batches.id） |
| record_date | DATE | 记录日期 |
| plant_height | DECIMAL | 植株高度 |
| leaf_count | INT | 叶片数量 |
| growth_stage | VARCHAR | 生长阶段 |
| notes | TEXT | 备注 |

## 表 3：环境记录表 `environment_records`

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| id | INT | 记录编号（主键） |
| batch_id | INT | 所属批次（外键 → crop_batches.id） |
| record_date | DATETIME | 记录时间 |
| temperature | DECIMAL | 温度 |
| humidity | DECIMAL | 湿度 |
| soil_moisture | DECIMAL | 土壤含水率 |
| light_intensity | DECIMAL | 光照强度 |

## 建表 SQL（Day 5 参考）

```sql
CREATE TABLE crop_batches (
    id INT AUTO_INCREMENT PRIMARY KEY,
    batch_name VARCHAR(100) NOT NULL,
    crop_name VARCHAR(50),
    variety VARCHAR(50),
    planting_date DATE,
    area DECIMAL(10, 2),
    status VARCHAR(20)
);

CREATE TABLE growth_records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    batch_id INT NOT NULL,
    record_date DATE NOT NULL,
    plant_height DECIMAL(10, 2),
    leaf_count INT,
    growth_stage VARCHAR(50),
    notes TEXT,
    FOREIGN KEY (batch_id) REFERENCES crop_batches(id)
);

CREATE TABLE environment_records (
    id INT AUTO_INCREMENT PRIMARY KEY,
    batch_id INT NOT NULL,
    record_date DATETIME NOT NULL,
    temperature DECIMAL(6, 2),
    humidity DECIMAL(6, 2),
    soil_moisture DECIMAL(6, 2),
    light_intensity DECIMAL(8, 2),
    FOREIGN KEY (batch_id) REFERENCES crop_batches(id)
);
```

## 数据分析将用到的查询与处理

生长趋势：按日期查询指定批次数据，Pandas 计算植株高度/叶片数量变化、日均生长速度、分阶段变化。

环境统计：
```python
df.groupby("batch_id")["temperature"].agg(["mean", "max", "min"])
```

生长与环境对比（按日期合并）：
```python
merged_df = pd.merge(
    growth_df,
    environment_df,
    on=["batch_id", "record_date"],
    how="left"
)
```

注意：探索性数据分析不要直接将相关性解释为因果关系；模拟数据尤其不能证明真实农艺规律。
