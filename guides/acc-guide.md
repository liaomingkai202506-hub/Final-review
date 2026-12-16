# 管理会计 · 白话考点精讲与算题步骤（Ch.18–26）

> 这份讲义帮你**不翻 PPT 直接看懂每一章怎么算题**。重点围绕老师课堂演示过的 **Ch.24 责任会计** 和 **Ch.25 短期相关成本决策**，以及全书必考的成本核算与分录。

---

## 一、全书 9 章干了哪三件事？

1. **算清楚一件产品花多少钱（Ch.18–20）**：分批算（定制产品 → **Job Order Costing**）、分步算（流水线大批量 → **Process Costing**）。
2. **做计划、算盈亏平衡、查花超了没（Ch.21–23）**：本量利 **CVP**、全面预算 **Master Budget**、标准成本差异分析 **Variances**。
3. **评价部门好坏 & 做经营决策（Ch.24–26，老师课堂重点！）**：部门损益与 **ROI/RI**、8 种短期经营决策（自制还是外购？停产还是继续？）、长期投资评估（Payback / ARR / NPV / IRR）。

---

## 二、核心概念与基础核算（Ch.18–20）

### Ch.18 成本分类（选择题头号考点）`Ch.18`
- **产品成本（Product Costs）vs. 期间费用（Period Costs）**：
  - **产品成本** = `DM（直接材料）+ DL（直接人工）+ FOH（制造费用）`。只要东西还没卖出去，它就趴在资产负债表的**存货（Inventory）**里；**卖出去那一刻才变成损益表的 COGS**！
  - **期间费用** = 销售费用 + 管理费用（Selling & G&A）。**当期发生直接进损益表扣利润**，不进存货。
- **易混陷阱**：**主要成本 Prime Cost** = `DM + DL`；**加工成本 Conversion Cost** = `DL + FOH`。（`DL` 直接人工两边都有！）
- **COGM 表（完工产品成本表）核心公式**：
  $$\text{COGM} = \text{期初 WIP} + (\text{DM} + \text{DL} + \text{FOH}) - \text{期末 WIP}$$
  $$\text{COGS} = \text{期初 FG} + \text{COGM} - \text{期末 FG}$$

### Ch.19 分批成本法（Job Order Costing）与必背分录 `Ch.19`
- **为什么需要预定制造费用率（POHR）**？水电折旧年底才出账单，但订单年中就要定价，所以年初先估一个率：
  $$\text{POHR} = \frac{\text{预计全年制造费用 FOH}}{\text{预计全年分配基数（如工时/人工成本）}}$$
  实际分配给在产品的金额 = `POHR × 实际基数`。
- **年底多分配/少分配怎么结转（必背分录）**：
  - 实际花的 FOH > 分配出去的 FOH → **Underapplied（少分配，FOH 账户留借方余额）** → 结转时补记成本：`Dr. COGS / Cr. Factory Overhead`。
  - 实际花的 FOH < 分配出去的 FOH → **Overapplied（多分配，FOH 账户留贷方余额）** → 结转时冲减成本：`Dr. Factory Overhead / Cr. COGS`。

### Ch.20 分步成本法（Process Costing 四步模板）`Ch.20`
大批量流水线（如烘焙咖啡豆）月底有没做完的半成品（WIP），不能把 100 个做了一半的当 100 个算，要折算成**约当产量（EUP）**：
1. **算实物数量流**：期初 WIP + 本期投入 = 本期完工转出 + 期末 WIP。
2. **算约当产量 EUP**（加权平均法最常考）：`EUP = 完工转出数 + (期末 WIP × 完工百分比)`（注意材料 DM 和加工成本 Conversion 的完工率通常不同，分开算！）。
3. **算单位约当成本**：`(期初 WIP 成本 + 本期发生成本) ÷ EUP`。
4. **分配总成本**：把总成本按 EUP 切给「完工转出」和「期末 WIP」，两者之和必须严格等于步骤 3 的分子（用来验算！）。

---

## 三、本量利、预算与差异分析（Ch.21–23）

### Ch.21 本量利分析 CVP `Ch.21`
- **边际贡献（Contribution Margin, CM）**：卖一件赚回来的「毛钱」（售价 − 变动成本），先拿去填固定成本（FC）的坑，填满之后多出来的全是纯利润！
- **盈亏平衡点（Break-Even Point）**：
  $$\text{BEP（件数）} = \frac{\text{Fixed Costs}}{\text{单位 CM}}, \qquad \text{BEP（销售额）} = \frac{\text{Fixed Costs}}{\text{CM Ratio}}$$
- **目标利润销量**：分子加上目标利润即可：$\frac{\text{FC} + \text{Target Income}}{\text{单位 CM}}$。
- **经营杠杆（DOL）**：$\text{DOL} = \frac{\text{Contribution Margin}}{\text{Operating Income}}$；销量涨 10%，利润就涨 `10% × DOL`。
- **吸收成本法 vs. 变动成本法利润差（App 21B）**：
  - 产量 > 销量（存货增加）→ 吸收法利润 **>** 变动法利润（因为一部分固定制造费用藏进了期末存货没扣掉）。
  - 精确换算：`Absorption Income = Variable Income + 期末存货含的 FOH − 期初存货含的 FOH`。

### Ch.22 全面预算（Master Budgets）`Ch.22`
- **起点永远是销售预算（Sales Budget）**，接着算生产预算：
  $$\text{计划生产量} = \text{预计销量} + \text{目标期末存货} - \text{期初存货}$$
- 采购预算同理，现金预算别忘**折旧不花现金**，不计入现金流出！

### Ch.23 标准成本差异分析（Standard Cost Variances）`Ch.23`
**一条万能口诀秒杀全部价格/用量差异**：
- **价格/工资率差异（Price / Rate Variance）** = `(实际单价 AP − 标准单价 SP) × 实际用量 AQ`
- **用量/效率差异（Quantity / Efficiency Variance）** = `(实际用量 AQ − 实际产量允许的标准用量 SQ) × 标准单价 SP`
- **判断有利（F）还是不利（U）**：记住**花钱越少越好**！实际比标准贵/多 → **U（Unfavorable）**；实际比标准省/少 → **F（Favorable）**。
- **标准成本分录铁律（App 23A）**：在产品 `WIP` 永远按**标准成本**入账；**不利差异 U 记借方（Debit）**，**有利差异 F 记贷方（Credit）**！

---

## 四、🔥 绝对高能重点：责任会计与短期决策（Ch.24–25 老师随堂演示）

### Ch.24 责任会计与绩效评价（Performance Measurement）`Ch.24`
**1. 部门间接费用分摊（课堂题 1 & 2 核心）**
- 共同费用（如房租、行政、采购部费用）要按合理**动因**分摊到各业务部门（房租按面积、采购按订单数、人事按人数）。
- **部门贡献毛益（Departmental Contribution to Overhead）** = 部门收入 − 部门变动成本 − 部门**直接可控**固定费用。**评价部门经理好坏看这一行，不要拿总部硬摊下来的房租去怪经理！**

**2. 投资中心两大指标（ROI vs. RI）**
- **投资回报率 ROI**：
  $$\text{ROI} = \frac{\text{Income}}{\text{Average Assets}} = \underbrace{\frac{\text{Income}}{\text{Sales}}}_{\text{Profit Margin}} \times \underbrace{\frac{\text{Sales}}{\text{Average Assets}}}_{\text{Investment Turnover}}$$
- **剩余收益 RI（Residual Income）**：
  $$\text{RI} = \text{Income} - (\text{Target Return \%} \times \text{Average Assets})$$
- **为什么公司更喜欢 RI**？一个 ROI 高达 25% 的明星经理，可能会拒绝一个 ROI 18% 但高于公司目标 12% 的好项目（怕拉低自己 ROI）；改用 **RI** 后，只要高于 12% 就能增加 RI，经理就愿意干！

**3. 现金转换周期（CCC）**：`CCC = 应收账款天数 + 存货天数 − 应付账款天数`（越短资金周转越快）。

---

### Ch.25 短期相关成本决策（8 大经典题型 · 课堂题 1–8）`Ch.25`

**做所有决策题的唯一铁律**：只看**未来会因为这个决定而改变的成本与收入（Relevant / Incremental）**！**沉没成本（Sunk Cost，已经花掉的钱/旧设备账面价值）一律无视！**

1. **自制还是外购（Make or Buy）**：对比「外购总价」vs.「自制时**能省下来**的变动成本 + 可避免固定成本」（注意：就算外购也要照付的厂房折旧属于不可避免成本，不能算省下来！）。
2. **直接卖还是继续深加工（Sell or Process Further）**：只看**增量收入 vs. 增量加工成本**！之前已经发生的联合成本（Joint Costs）全是沉没成本，直接扔掉不管！
3. **废品直接卖还是返工（Scrap or Rework）**：同上，原生产成本是沉没成本，只比「直接卖废品收入」vs.「返工后售价 − 返工费」。
4. **稀缺资源下的产品组合（Constrained Resources）**：机器工时不够时，**不要选单位利润最高的！要算「每消耗 1 单位稀缺资源带来的边际贡献（CM per Machine Hour）」**，谁最高先满产谁！
5. **要不要砍掉亏损部门（Segment Elimination）**：只比较「砍掉后损失的部门收入」vs.「砍掉后真正能省掉的可避免成本（Avoidable Expenses）」。如果该部门还能贡献正的毛利去帮公司分担总部房租，千万别砍！
6. **保留旧设备还是换新设备（Keep or Replace）**：旧设备的**账面价值（Book Value）是沉没成本，绝不参与比较**！只比旧设备现在的**变现残值**、新设备买价、以及未来几年省下的运营成本。
7. **成本加成定价（Total Cost Pricing）**：总成本 × (1 + Markup %)。
8. **特殊低价订单（Special Offer）**：只要工厂有**闲置产能**且不影响正常客户售价，只要**特单售价 > 变动成本 + 新增专属固定成本**（即增量利润 > 0），就应该接单！（正常固定制造费用本来就要付，不用摊给特单！）

---

## 五、Ch.26 长期资本预算速览 `Ch.26`
- **现金流桥梁**：很多题只给净利润（Net Income），记住 `年度净现金流 = Net Income + Depreciation（折旧）`！
- **四大指标对比**：
  - **Payback Period** = 初始投资 ÷ 年净现金流（不看时间价值）。
  - **ARR（会计收益率）** = 年均净利润 ÷ 平均投资额，平均投资额 = `(初始成本 + 残值) ÷ 2`（唯一用**净利润**不用现金流的指标！）。
  - **NPV** = 未来现金流折现总和 − 初始投资（$\ge 0$ 接受，最科学）。
  - **IRR** = 使 NPV = 0 的折现率（$\ge$ 必要报酬率接受）。
