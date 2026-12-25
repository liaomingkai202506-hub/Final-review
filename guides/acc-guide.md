# 管理会计 · 白话考点精讲与算题步骤（Ch.18–26）

> 这份讲义帮你**不翻 PPT 直接看懂每一章怎么算题**。全篇采用中文白话拆解思路，并精准标注英文考卷必认的科目与公式，重点覆盖老师课堂随堂演示的 **Ch.24 责任会计** 和 **Ch.25 短期相关成本决策**，以及全书必考的成本核算与会计分录。

---

## 一、全书 9 章干了哪三件事？

1. **算清楚一件产品花多少钱（Ch.18–20）**：定制订单按批算 → **分批成本法（Job Order Costing）**；大批量流水线按工序算 → **分步成本法（Process Costing）**。
2. **做计划、算盈亏平衡、查花超了没（Ch.21–23）**：本量利分析（**CVP**）、全面预算（**Master Budget**）、弹性预算与标准成本差异分析（**Flexible Budget & Variances**）。
3. **评价部门好坏 & 做经营决策（Ch.24–26，老师课堂重点！）**：部门费用分摊与损益表、投资中心 **ROI / RI**、8 大短期经营决策（自制还是外购？亏损部门留不留？）、长期资本预算评估（Payback / ARR / NPV / IRR）。

---

## 二、核心概念与基础核算（Ch.18–20）

### Ch.18 成本分类与完工产品成本表（Cost Classifications & COGM）`Ch.18`
- **产品成本（Product Costs）vs. 期间费用（Period Costs）**：
  - **产品成本** = `DM（直接材料）+ DL（直接人工）+ FOH（制造费用）`。只要东西还没卖出去，它就先资本化留在资产负债表的**存货（Inventory）**里；**卖出去那一刻才转成损益表的销货成本（COGS）**！
  - **期间费用** = 销售费用（`Selling Expenses`）+ 管理费用（`G&A Expenses`）。**当期发生直接进损益表扣利润**，绝不进存货。
- **高频易混陷阱**：**主要成本（Prime Cost）** = `DM + DL`；**加工成本（Conversion Cost）** = `DL + FOH`。（记住直接人工 `DL` 两边都占！）
- **完工产品成本表（COGM）核心公式**：
  $$\text{COGM} = \text{期初 WIP} + (\text{DM} + \text{DL} + \text{FOH}) - \text{期末 WIP}$$
  $$\text{COGS} = \text{期初 FG} + \text{COGM} - \text{期末 FG}$$

### Ch.19 分批成本法与必背分录（Job Order Costing）`Ch.19`
- **为什么需要预定制造费用率（POHR）**？工厂水电、折旧年底才出完整账单，但定制订单年中就要报价算成本，所以年初先估一个分摊率：
  $$\text{POHR} = \frac{\text{预计全年制造费用（Estimated FOH）}}{\text{预计全年分配基数（如直接人工成本/工时）}}$$
  平时按实际发生的基数预分摊给在产品：`Applied OH = POHR × 实际基数`，分录为借 `Work in Process Inventory`（在产品） / 贷 `Factory Overhead`（制造费用）。
- **年底少分配/多分配怎么结转（必背分录）**：
  - 实际花的 FOH > 分配出去的 FOH → **少分配（Underapplied，FOH 账户留借方余额）** → 结转时补记成本：借 `Cost of Goods Sold`（销货成本） / 贷 `Factory Overhead`（制造费用），英文简写为 `Dr. COGS / Cr. Factory Overhead`。
  - 实际花的 FOH < 分配出去的 FOH → **多分配（Overapplied，FOH 账户留贷方余额）** → 结转时冲减成本：借 `Factory Overhead`（制造费用） / 贷 `Cost of Goods Sold`（销货成本），英文简写为 `Dr. Factory Overhead / Cr. COGS`。

### Ch.20 分步成本法四步模板（Process Costing）`Ch.20`
大批量流水线（如烘焙咖啡豆）月底会有没做完的半成品（`WIP`），不能把 100 个只做了一半的当 100 个算，必须折算成**约当产量（Equivalent Units of Production, EUP）**：
1. **算实物数量流（Physical Flow）**：`期初 WIP + 本期投入 = 本期完工转出 + 期末 WIP`。
2. **算约当产量（EUP）**，以最常考的加权平均法为例：`EUP = 完工转出数 + (期末 WIP × 完工百分比)`——注意直接材料 `DM` 与加工成本 `Conversion` 的完工进度通常不同，务必分开算！
3. **算单位约当成本（Cost per EUP）**：`(期初 WIP 成本 + 本期发生成本) ÷ EUP`。（若考 Appendix 20A **FIFO 法**，分子只用**本期新增成本**！）
4. **分配并核对总成本（Assign & Reconcile）**：把总成本按 EUP 切给「完工转出」和「期末 WIP」，两者之和必须严格等于步骤 3 的分子（用来现场验算！）。

---

## 三、本量利、预算与差异分析（Ch.21–23）

### Ch.21 本量利分析与成本法对比（CVP Analysis）`Ch.21`
- **高低点法（High-Low Method）铁律**：拆混合成本时，永远选**业务量（Volume）最高与最低**的两个点，绝对不要选成本最高与最低的点！
- **边际贡献（Contribution Margin, CM）**：每卖一件赚回来的「毛钱」（`售价 − 单位变动成本`），先拿去填固定成本（`FC`）的坑，填满之后多出来的全是纯利润！
- **盈亏平衡点（Break-Even Point, BEP）**：
  $$\text{BEP（件数）} = \frac{\text{Fixed Costs}}{\text{单位 CM}}, \qquad \text{BEP（销售额）} = \frac{\text{Fixed Costs}}{\text{CM Ratio}}$$
- **目标利润销量**：分子加上目标利润即可：$\frac{\text{FC} + \text{Target Income}}{\text{单位 CM}}$。
- **经营杠杆（DOL）**：$\text{DOL} = \frac{\text{Contribution Margin}}{\text{Operating Income}}$；销量涨 10%，利润就涨 `10% × DOL`。
- **完全成本法（吸收成本法）vs. 变动成本法利润差（App 21B）**：
  - 产量 > 销量（存货增加）→ 完全成本法（Absorption）利润 **>** 变动成本法（Variable）利润（因为一部分固定制造费用藏进了期末存货没扣掉）。
  - 精确换算：`Absorption Income = Variable Income + 期末存货含的 FOH − 期初存货含的 FOH`。

### Ch.22 全面预算与现金流陷阱（Master Budgets）`Ch.22`
- **一切预算的起点永远是销售预算（Sales Budget）**，接着编生产预算（只写数量、不写金额）：
  $$\text{计划生产量} = \text{预计销量} + \text{目标期末产成品} - \text{期初产成品}$$
- 直接材料采购预算逻辑完全相同；编制**现金预算（Cash Budget）**时千万记住：**折旧（Depreciation）不花现金**，绝对不能算进现金流出！

### Ch.23 标准成本差异分析与分录铁律（Standard Cost Variances）`Ch.23`
**一条万能口诀秒杀全部价格/用量差异**：
- **价格/工资率差异（Price / Rate Variance）** = `(实际单价 AP − 标准单价 SP) × 实际用量 AQ`
- **用量/效率差异（Quantity / Efficiency Variance）** = `(实际用量 AQ − 实际产量允许的标准用量 SQ) × 标准单价 SP`
- **判断有利（F）还是不利（U）**：记住**成本越省越好**！实际比标准贵或多 → **不利差异 U（Unfavorable）**；实际比标准省或少 → **有利差异 F（Favorable）**。
- **制造费用二差异（Overhead 2-Variance）**：**可控差异（Controllable）** = `实际 OH − 实际产量下的弹性预算 OH`；**产量差异（Volume）** = `弹性预算 OH − 已分配标准 OH`。
- **标准成本分录铁律（App 23A）**：在产品 `Work in Process Inventory` 永远按**标准成本（Standard Cost）**借记入账；**不利差异 U 记借方（Debit）**，**有利差异 F 记贷方（Credit）**！

---

## 四、🔥 绝对高能重点：责任会计与短期决策（Ch.24–25 老师随堂演示）

### Ch.24 责任会计与绩效评价（Performance Measurement）`Ch.24`
**1. 部门间接费用分摊（课堂题 1 & 2 核心）**
- 共同间接费用要按合理**动因**分摊到各部门：租金与水电按面积（`Square ft`）、保险按资产价值（`Assets`）、**广告费（`Advertising`）按销售额且只分摊给营业部门**！服务部门费用（如行政部按员工数、采购部按采购额）最后清零全部分给营业部门。
- **部门对共同费用的贡献（Departmental Contribution to Overhead）** = `销售收入（Sales）− 销货成本（COGS）− 部门直接费用（Direct Expenses）`。**评价部门经理干得好不好看这一行，不要拿总部硬摊下来的不可控费用去怪经理！**

**2. 投资中心两大指标（ROI vs. RI）**
- **投资回报率（ROI）**：
  $$\text{ROI} = \frac{\text{Income}}{\text{Average Assets}} = \underbrace{\frac{\text{Income}}{\text{Sales}}}_{\text{销售利润率 Profit Margin}} \times \underbrace{\frac{\text{Sales}}{\text{Average Assets}}}_{\text{资产周转率 Investment Turnover}}$$
- **剩余收益（Residual Income, RI）**：
  $$\text{RI} = \text{Income} - (\text{Target Return \%} \times \text{Average Assets})$$
- **为什么公司更喜欢 RI**？一个 ROI 高达 25% 的明星经理，可能会拒绝一个回报率 18% 但高于公司门槛 12% 的好项目（怕拉低自己平均 ROI）；改用 **RI** 后，只要高于 12% 就能增加 RI，经理就愿意干！

**3. 转移定价与现金循环周期（Transfer Pricing & CCC）**
- **内部转移定价**：卖方**没有闲置产能** → 按市价（`Market Price`）；**有闲置产能** → 在 `变动成本（底线）` 到 `市价（上限）` 之间协商。
- **现金循环周期（CCC）**：`CCC = 应收账款周转天数 + 存货周转天数 − 应付账款周转天数`（越短说明资金回笼越快）。

---

### Ch.25 短期相关成本决策：8 大经典题型（Relevant Costs，课堂题 1–8）`Ch.25`

**做所有决策题的唯一铁律**：只看**未来会因为这个决定而改变的成本与收入（Relevant / Incremental）**！**沉没成本（Sunk Cost，已经花掉的钱或旧设备账面价值）一律无视！**

1. **自制还是外购（Make or Buy）**：对比「外购总价」vs.「自制时**能省下来**的变动成本 + 增量固定成本」（注意：就算外购也要照付的厂房折旧属于不可避免成本，绝不能算省下来！）。
2. **直接出售还是继续加工（Sell or Process Further）**：只看**增量收入 vs. 追加加工成本**！分离点前已经发生的联合成本（`Joint Costs`）全是沉没成本，直接扔掉不管！
3. **报废还是返工（Scrap or Rework）**：同上，残次品原生产成本是沉没成本，只比「直接卖废品收入」vs.「返工后售价 − 返工成本」。
4. **稀缺资源下的销售组合（Sales Mix with Constrained Resources）**：机器工时或人工不够时，**不要选单件利润最高的！要算「每消耗 1 单位稀缺资源带来的边际贡献（CM per Machine Hour）」**，谁最高先满产谁！
5. **是否撤销亏损部门（Segment Elimination）**：只比较「撤销后损失的部门边际贡献」vs.「撤销后真正能省掉的**可避免固定成本（Avoidable Fixed Costs）**」。编制对照表时，**不可避免固定成本必须留在撤销列（Eliminate）**！
6. **保留旧设备还是换新机（Keep or Replace）**：旧设备的**账面价值（Book Value）是沉没成本，绝不参与比较**！只比旧设备现在的**变现收入**、新设备买价，以及剩余几年省下的变动运营成本。
7. **产品定价（Product Pricing）**：**完全成本加成法（Total Cost Pricing）**别忘把产品成本和 **SG&A 期间费用**加在一起再乘 `(1 + Markup %)`；价格接受者用**目标成本法（Target Costing）**=`市场售价 − 目标利润`。
8. **特殊订单定价（Special Offer Pricing）**：只要工厂有**闲置产能**且不影响正常客户售价，只要**特单售价 > 变动成本 + 新增专属固定成本**（即增量利润 > 0），就应该接单！（原有固定制造费用本来就要付，不用摊给特单！）

---

## 五、Ch.26 长期资本预算速览（Capital Budgeting）`Ch.26`

- **净利润到现金流桥梁**：很多题只给净利润（`Net Income`），记住 `年度净现金流 = Net Income + Depreciation（折旧）`！
- **五大指标核心对比**：
  - **投资回收期（Payback Period）** = `初始投资 ÷ 年净现金流`（不看货币时间价值，也不看回本后的收益）。
  - **会计收益率（ARR）** = `年均净利润 ÷ 平均投资额`，其中平均投资额 = `(初始成本 + 残值) ÷ 2`（**唯一用会计利润不用现金流**的指标！）。
  - **净现值（NPV）** = `未来现金流折现总和 − 初始投资`（$\ge 0$ 接受，最科学；互斥项目规模不同时改看**盈利指数 PI** = `未来现金流现值 ÷ 初始投资`）。
  - **内部收益率（IRR）** = 使 `NPV = 0` 的折现率（$\ge$ 最低要求报酬率 `Hurdle Rate` 时接受）。
  - **折现回收期（Break-Even Time, BET）** = 用**折现后的现值现金流**累计回本所需年数（累计表最后一行恰好等于项目 NPV）。
