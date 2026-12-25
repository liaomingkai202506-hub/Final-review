# 管理会计核心术语与高频易混概念辨析（Ch.18–26）

本手册依据 Wild & Shaw《会计学基础原理》（*Fundamental Accounting Principles*，2025 版）整理，采用**「中文解析 + 精准英文原词」**对照编排，既方便快速读懂逻辑，也确保在英文考卷中一秒锁定正确专业术语。

---

## Ch.18 管理会计概念与原则（Managerial Accounting Concepts and Principles）

- **计划（Planning）vs. 控制（Control）**：
  - **计划（Planning）**：设定组织目标并决定实现目标的具体路径与行动方案。
  - **控制（Control）**：监控计划执行情况，并对企业运营活动与员工绩效进行评价与纠偏。
- **财务会计（Financial Accounting）vs. 管理会计（Managerial Accounting）** —— Ex 18.2 七大差异：
  - **信息使用者（Users）**：外部利益相关者（投资者、债权人、监管机构） vs. 内部管理者与员工。
  - **编制目的（Purpose）**：帮助外部使用者做出投资与信贷决策 vs. 帮助内部管理者进行计划与控制决策。
  - **灵活性与准则（Flexibility）**：格式固定且必须遵循 **GAAP** vs. 格式灵活，不受 GAAP 强制约束。
  - **时效性（Timeliness）**：通常需待审计完成后发布 vs. 无需等待审计，强调快速及时提供。
  - **时间维度（Time Dimension）**：以历史数据为主 vs. 包含大量面向未来的预测与估计，兼顾历史数据。
  - **关注范围（Focus）**：聚焦企业整体 vs. 聚焦单个部门、项目、产品线或业务分部。
  - **信息性质（Nature）**：以货币计量为主 vs. 兼顾货币信息与非货币信息（如次品率、工时、客户满意度）。
- **舞弊与职业道德（Fraud & Ethics）**：
  - **舞弊三角（Fraud Triangle）**：**机会（Opportunity）**、**压力（Pressure，财务或业绩激励）**、**合理化借口（Rationalization）**。（据 ACFE 统计，企业平均约 5% 的营收因舞弊而流失。）
  - **IMA 职业道德四大准则（IMA Statement of Ethical Professional Practice）**：**胜任力（Competence）**、**保密性（Confidentiality）**、**正直（Integrity）**、**可信度（Credibility）**。
- **数据分析的 4 种类型（Data Analytics）**：
  - **描述性分析（Descriptive）**：发生了什么（what happened）；
  - **诊断性分析（Diagnostic）**：为什么发生（why it happened）；
  - **预测性分析（Predictive）**：未来可能发生什么（what will happen）；
  - **规范性分析（Prescriptive）**：我们应该怎么做（what should we do）。
- **成本分类（Cost Classifications）**：
  - **直接成本（Direct Costs）vs. 间接成本（Indirect Costs）**：前者能以符合成本效益的方式直接追溯到特定成本对象；后者无法直接追溯，必须通过合理基数进行分摊。
  - **产品成本（Product Costs，即制造成本 = 直接材料 DM + 直接人工 DL + 制造费用 FOH）**：先资本化计入资产负债表存货（`Raw Materials Inventory` → `Work in Process Inventory` → `Finished Goods Inventory`），仅在产品售出时转入损益表确认为**销货成本（Cost of Goods Sold, COGS）**。
  - **期间费用（Period Costs，即非制造成本 = 销售费用 Selling Expenses + 管理费用 G&A Expenses）**：在发生当期直接计入损益表扣除，不进入存货。
  - **主要成本（Prime Cost）** = `DM + DL`；**加工成本（Conversion Cost）** = `DL + FOH`。*（高频陷阱：直接人工 `DL` 同时属于主要成本和加工成本！）*
- **现代管理趋势（Trends）**：**精益原则（Lean Principles，在满足客户需求的同时消除一切浪费）**、**全面质量管理（Total Quality Management, TQM）**、**准时制生产（Just-in-Time, JIT）**、**价值链（Value Chain）**、**三重底线（Triple Bottom Line：`Profits` 利润、`People` 人本、`Planet` 地球）**、**ESG（`Environmental` 环境、`Social` 社会、`Governance` 治理）**。

---

## Ch.19 分批成本法（Job Order Costing）

- **分批成本法（Job Order Costing）vs. 分步成本法（Process Costing）** —— Ex 19.1：
  - **分批成本法**：适用于定制化、差异化订单，产量低、灵活性高，成本按**批次/订单（Job）**归集在**分批成本单（Job Cost Sheet，即 `Work in Process Inventory` 的明细账）**上。
  - **分步成本法**：适用于大批量、标准化同质产品，经过连续有序的生产工序，成本按**部门或工序（Department / Process）**归集。
- **核心原始单据（Key Source Documents）**：
  - **收料单（Receiving Report）**记录收到原材料 → **材料明细卡（Materials Ledger Card）**用于永续盘存制下的分品名材料记录 → **领料单（Materials Requisition）**授权仓库发料：直接材料计入 `WIP`，间接材料计入 `FOH`。
  - **工时卡（Time Tickets）**：将直接人工工时与成本精确追踪至具体订单（计入 `WIP`）；间接人工则通过工资汇总表计入 `FOH`。
- **预定制造费用率（POHR）vs. 实际制造费用（Actual FOH）**：
  - 为确保订单成本信息及时可用，企业在期间内使用**预定制造费用率（Predetermined Overhead Rate, POHR = 预计制造费用 ÷ 预计分配基数）**预分配制造费用。
  - **少分配制造费用（Underapplied Overhead）**：`Actual OH > Applied OH`（`Factory Overhead` 呈借方余额，表明期间内订单成本少计了 → 期末借记 `COGS` 调增销货成本）。
  - **多分配制造费用（Overapplied Overhead）**：`Actual OH < Applied OH`（`Factory Overhead` 呈贷方余额，表明期间内订单成本多计了 → 期末贷记 `COGS` 冲减销货成本）。
- **服务业分批法专用科目（Service Job Order Account Titles）**：`Services in Process Inventory`（在制服务存货）、`Services Overhead`（服务间接费用）、`Cost of Services Provided`（提供服务成本）；服务业通常不设原材料或产成品存货科目。

---

## Ch.20 分步成本法（Process Costing）

- **约当产量（Equivalent Units of Production, EUP）**：假设将全部生产投入（成本）集中用于生产完整产成品时所能折算出的等效完工数量。由于**直接材料（DM）**常在开工时一次性投入（100%），而**加工成本（Conversion Costs = DL + FOH）**随生产进度均匀发生，两者必须**分开计算 EUP**。
- **加权平均法（Weighted Average Method）vs. 先进先出法（FIFO Method，Appendix 20A）**：
  - **加权平均法**：将期初在产品的数量和成本与本期新增投入合并平均，不区分上期与本期工作。`EUP = 完工转出数 + (期末 WIP × 完工百分比)`。
  - **先进先出法（FIFO）**：假定先做完期初在产品再加工新投入批次。将产量拆为三段：① 期初 WIP（仅计入本期补做的剩余完工百分比）、② 本期投入并完工（`Started and Completed`，100%）、③ 期末 WIP（按本期完工百分比）。单位约当成本**仅使用本期新增成本**。
- **生产成本报告（Production Cost Report，又称工序成本汇总表 Process Cost Summary）**：完整整合单个生产部门的 4 个核心步骤（实物数量流、约当产量、单位约当成本、成本分配与核对）。
- **混合成本法（Hybrid Costing System，又称工序成本法 Operation Costing）**：结合两种成本法的优势——标准化基础工序采用分步法，定制化材料或零部件采用分批法（典型行业：汽车、定制电脑）。
- **工序良率（Process Yield）**：合格品产出数量与投入原料理论上应产数量之比。

---

## Ch.21 成本习性与本量利分析（Cost Behavior and CVP Analysis）

- **相关范围（Relevant Range）**：企业在正常经营活动范围内，各项成本习性假设（固定成本总额不变、单位变动成本恒定、成本呈线性关系）得以成立的业务量区间。
- **成本习性四大类型（Cost Behavior Types）**：
  - **固定成本（Fixed Cost）**：在相关范围内**总额保持不变**，但随业务量增加**单位成本递减**。*（注意：折旧通常为固定成本，但按产量法计提的折旧属于变动成本。）*
  - **变动成本（Variable Cost）**：**总额与业务量成正比变动**，但**单位成本保持恒定**。
  - **混合成本（Mixed Cost，又称半变动成本 Semivariable Cost）**：同时包含固定成分与变动成分（例如：销售人员底薪 + 销售提成）。
  - **阶梯成本（Step-Wise Cost）**：在较窄的产能区间内保持固定，一旦业务量突破当前产能上限，成本便跳跃至更高的固定台阶。
- **边际贡献（Contribution Margin, CM）vs. 毛利（Gross Profit）**：
  - **毛利（Gross Profit，GAAP / 完全成本法格式）** = `Sales − COGS`（按**产品成本 vs. 期间费用**划分）。
  - **边际贡献（Contribution Margin，CVP / 变动成本法格式）** = `Sales − Total Variable Costs`（按**变动成本 vs. 固定成本**划分）。
- **安全边际（Margin of Safety）**：预计销售额超出盈亏平衡销售额的缓冲空间，可用金额、销量或占预计销售额的百分比表示。
- **经营杠杆系数（Degree of Operating Leverage, DOL）**：衡量营业利润对销售额变动的敏感程度；固定成本占比越高，DOL 越高，销量增长时利润放大越猛，但销量下滑时亏损风险也越大。
- **本量利分析 4 大假设（4 CVP Assumptions）**：① 成本可清晰划分为变动成本或固定成本；② 在相关范围内，收入与成本均呈线性关系；③ 产量等于销量（存货水平不变）；④ 多产品企业的销售组合（Sales Mix）保持稳定。
- **大数据 3V 特征（Big Data 3 Vs）**：**体量（Volume）**、**速度（Velocity）**、**多样性（Variety）**。
- **完全成本法（Absorption Costing，GAAP 要求）vs. 变动成本法（Variable Costing，Appendix 21B）**：
  - **完全成本法**：**固定制造费用（Fixed FOH）**属于**产品成本**（先计入存货，售出时转入 COGS）。
  - **变动成本法**：**固定制造费用（Fixed FOH）**作为**期间费用**在发生当期全额扣除，仅 `DM + DL + Variable OH` 计入产品成本。

---

## Ch.22 全面预算与计划（Master Budgets and Planning）

- **预算编制（Budgeting）**：规划企业未来经营行动，并将其量化为正式财务计划的过程。
- **预算的 5 大作用（5 Benefits of Budgeting）**：**计划（Plan）**、**控制（Control）**、**协调（Coordinate）**、**沟通（Communicate）**、**激励（Motivate）**。
- **预算松弛（Budgetary Slack）**：管理者为使考核目标更容易达成，故意压低预算收入或夸大预算费用的行为风险。
- **滚动预算（Continuous / Rolling Budget）**：每过一个期间（如一个月或一个季度），就在预算末尾增补一个新的未来期间，使企业始终保持完整的滚动规划视野（如始终展望未来 12 个月）。
- **全面预算三大组成（Master Budget Components）**：
  - **营业预算（Operating Budgets）**：销售预算 → 生产预算（仅列数量） → DM、DL、FOH 预算 → COGS、销售费用、管理费用预算。
  - **资本支出预算（Capital Expenditures Budget）**：反映长期资产投资活动。
  - **财务预算（Financial Budgets）**：**现金预算（Cash Budget，筹资与现金管理）** → **预算损益表（Budgeted Income Statement）**与**预算资产负债表（Budgeted Balance Sheet）**。
- **商业企业全面预算（Merchandiser Master Budget，Appendix 22A）**：用**商品采购预算（Merchandise Purchases Budget）**与**商品采购现金付款表（Schedule of Cash Payments for Merchandise Purchases）**替代制造业的生产、DM、DL 与 FOH 预算。

---

## Ch.23 弹性预算与标准成本（Flexible Budgets and Standard Costs）

- **固定预算（Fixed / Static Budget）vs. 弹性预算（Flexible / Variable Budget）**：
  - **固定预算**：仅基于单一预计销量编制；当实际业务量与预计不同时，直接对比实际数与固定预算会把“业务量变化”与“成本控制好坏”混为一谈（apples to oranges）。
  - **弹性预算**：期末按**实际业务量**重新编制的预算（`Total FC + VC/unit × Actual Units`），实现同口径公平考核（apples-to-apples）。
- **标准成本（Standard Costs）**：企业在正常运营条件下生产单位产品或提供服务预先设定的目标成本，汇总记录在**标准成本卡（Standard Cost Card）**上。
- **有利差异（Favorable, F）vs. 不利差异（Unfavorable, U）**：
  - **成本差异**：`实际成本 < 标准成本` = **有利差异（F）**；`实际成本 > 标准成本` = **不利差异（U）**。
  - **销售差异**：`实际销售额 > 预算销售额` = **有利差异（F）**；`实际销售额 < 预算销售额` = **不利差异（U）**。
  - **关键提醒**：“有利差异（F）”并不一定代表好事——例如采购部贪便宜购入劣质原料虽产生有利的价格差异（DM Price F），却会导致车间废料暴增（DM Quantity U）和工时浪费（DL Efficiency U）。
- **制造费用可控差异（Controllable Variance）vs. 产量差异（Volume Variance）**：
  - **可控差异**：实际制造费用总额与实际产量下弹性预算制造费用之差，反映管理者对制造费用支出与变动效率的控制能力。
  - **产量差异**：实际产量下弹性预算制造费用与已分配标准制造费用之差，反映工厂产能利用率高于（F）或低于（U）预计产能水平（`Actual Output` vs. `Predicted Output`）。

---

## Ch.24 责任会计与绩效评价（Performance Measurement and Responsibility Accounting）

- **三大责任中心（Responsibility Centers）**：
  - **成本中心（Cost Center）**：管理者**仅控制成本**（如生产/装配车间、维修部）。
  - **利润中心（Profit Center）**：管理者同时控制**收入与成本**（如零售门店、硬件销售部）。
  - **投资中心（Investment Center）**：管理者全面控制**收入、成本与资产投资**（如液晶事业部、手机事业部），核心考核工具为**投资回报率（ROI）**、**剩余收益（RI）**与**平衡计分卡（Balanced Scorecard）**。
- **可控成本（Controllable Costs）vs. 不可控成本（Uncontrollable Costs）**：取决于管理者的职权层级与考察时间跨度；责任会计报告应当围绕管理者能够影响的**可控成本**进行考核。
- **部门直接费用（Direct Departmental Expenses）vs. 部门间接费用（Indirect Departmental Expenses）**：
  - **直接费用**：专门为单一部门发生的费用，可直接追溯归属。
  - **间接费用**：多个部门共同受益的费用，必须依据因果关系或受益程度选取公平的**分摊基数（Allocation Base）**进行分摊。
- **营业部门（Operating Departments）vs. 服务部门（Service Departments）**：
  - **营业部门**：直接面向客户创造销售收入的部门（如硬件部 Hardware、软件部 Software、维修部 Repairs）。
  - **服务部门**：为营业部门提供内部支持的部门（如行政部 Office、采购部 Purchasing、人事薪酬部、维修保养部）；其费用总额最终需全部分摊至营业部门。
- **部门损益表（Departmental Income Statement）vs. 部门对共同费用的贡献（Departmental Contribution to Overhead）**：
  - **部门损益表**：扣减直接费用以及全部间接费用和服务部门分摊费用，得出**部门净利润（Departmental Net Income）**。
  - **部门对共同费用的贡献**：`Sales − COGS − Direct Expenses`，剔除主观分摊的间接费用，精准衡量部门经理自身的可控盈利贡献。
- **投资回报率（ROI）vs. 剩余收益（Residual Income, RI）**：
  - **ROI（百分比指标）**：可能引发目标不一致（Goal Incongruence）——高 ROI 部门可能会拒绝一个收益率高于公司门槛、却低于本部门原有平均 ROI 的优质项目。
  - **剩余收益 RI（美元金额指标）**：只要新项目的回报率超过公司设定的**最低目标收益率（Target / Minimum Rate of Return）**就能增加 RI，从而激励部门经理与公司整体利益保持一致。
- **平衡计分卡四大维度（Balanced Scorecard — 4 Perspectives）**：**客户（Customer）**、**内部流程（Internal Process）**、**创新与学习（Innovation and Learning）**、**财务（Financial）**，将财务与非财务关键绩效指标（KPI）有机结合。
- **内部转移定价（Transfer Pricing）**：企业内部一个分部向另一个分部出售产品或服务时采用的结算价格：
  - **无闲置产能（No Excess Capacity）**：采用**市场价格（Market-Based Transfer Price）**，避免放弃外部销售带来的边际贡献损失。
  - **有闲置产能（Excess Capacity）**：采用**成本定价（Cost-Based，至少覆盖变动成本）**或**协商定价（Negotiated Transfer Price）**，成交区间位于卖方底线 `Variable Cost` 与买方上限 `Market Price` 之间。
- **联合成本（Joint Costs，Appendix 24A）**：在**分离点（Split-Off Point）**之前为同时生产或购入多种联产品而共同发生的成本；通常按各产品在**分离点的销售价值比例（Sales Value at Split-Off Point）**分摊。

---

## Ch.25 短期相关成本决策（Relevant Costs for Managerial Decisions）

- **增量分析法 / 相关成本法（Incremental Analysis / Relevant Costing）**：只关注在备选方案之间**存在差异的未来收入与未来成本**。
- **相关成本（Relevant Costs）**：
  - **付现成本（Out-of-Pocket Costs）**：需要未来实际支付现金的成本。
  - **机会成本（Opportunity Costs）**：选择某一方案而放弃次优方案所损失的潜在收益。
  - **可避免成本（Avoidable Costs）**：若取消某一部门或放弃某方案即可省去的成本。
- **无关成本（Irrelevant Costs）**：
  - **沉没成本（Sunk Costs）**：因过去决策已经发生、无论未来如何选择都无法改变或收回的成本（典型例子：旧设备的历史成本或**账面价值 Book Value**、分离点前已发生的研发成本或联合成本）。
  - **不可避免 / 无差异成本（Unavoidable / Non-Differential Costs）**：无论选择哪个方案都会照常发生、金额完全不变的成本（例如撤销亏损部门后仍须分摊的总部房租）。
- **价格制定者（Price-Setter）vs. 价格接受者（Price-Taker）**：
  - **价格制定者**（产品具有差异化或独特性）：采用**成本加成定价法（Cost-Plus Pricing）**，具体分为**完全成本加成法（Total Cost Method）**与**变动成本加成法（Variable Cost Method）**。
  - **价格接受者**（身处充分竞争市场，售价由市场决定）：采用**目标成本法（Target Costing）**，即 `目标成本 = 预期市场售价 − 目标利润`（`Target Cost = Expected Market Price − Target Profit`）。
- **工时与材料定价法（Time and Materials Pricing）**：服务业常用报价方法，将每直接人工小时对应的人工及加工费用与利润（**工时费率 Time Charge**）和**直接材料及材料加成（Materials Markup：含材料保管费与材料目标利润）**分开计价后汇总。

---

## Ch.26 长期资本预算与投资分析（Capital Budgeting and Investment Analysis）

- **资本预算（Capital Budgeting）**：评估长期资本投资备选方案，决定应当购置或处置哪些长期资产的分析过程。
- **长期投资的 4 大风险因素（4 Risk Factors）**：① 未来结果存在不确定性；② 往往涉及巨额资金投入；③ 资金占用周期长，属于长期承诺；④ 一旦决策实施，很难甚至不可能逆转。
- **项目现金流 3 个阶段（3 Cash Flow Stages）**：① **购置期（Acquire）**：期初初始投资现金流出；② **使用期（Use）**：各年经营净现金流入（`付现收入 − 付现费用 = Net Income + Depreciation`）；③ **处置期（Dispose）**：期末残值变现现金流入（`Salvage Value`）。
- **考虑货币时间价值（TVM）的方法 vs. 忽略 TVM 的方法**：
  - **忽略货币时间价值（Non-TVM Methods）**：**投资回收期（Payback Period，同时忽略回收期之后的现金流）**与**会计收益率（Accounting Rate of Return, ARR，使用会计利润而非现金流）**。
  - **考虑货币时间价值（TVM Methods）**：**净现值（Net Present Value, NPV：输出美元金额，可反映项目期内风险变化）**、**内部收益率（Internal Rate of Return, IRR：输出百分比，便于跨项目对比但忽略期内风险变化）**、**折现回收期（Break-Even Time, BET：以折现现值计算的回收年数）**。
- **最低要求报酬率 / 门槛收益率（Hurdle Rate / Required Rate of Return）**：计算 NPV 时所用的折现率，也是检验 IRR 是否达标的最低基准线。
- **盈利指数（Profitability Index, PI）**：当面临多个**初始投资额不同**的互斥项目时，用来对正 NPV 项目进行排序的相对效率指标（`PI = 未来现金流现值 ÷ 初始投资`）。
