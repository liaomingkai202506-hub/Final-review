# 管理会计核心公式、报表、决策法则与会计分录手册（Ch.18–26）

本手册所有公式、决策标准与英文会计科目名称均严格遵循 Wild & Shaw《会计学基础原理》（*Fundamental Accounting Principles*，2025 版）。借贷分录保留期末考卷必写的英文原版科目，并附中文释义。

---

## Ch.18 成本流、完工产品成本表（COGM）与原材料比率

### 成本基本等式（Cost Equations）
- **主要成本（Prime Cost）**：`Prime Cost = Direct Materials (DM) + Direct Labor (DL)`
- **加工成本（Conversion Cost）**：`Conversion Cost = Direct Labor (DL) + Factory Overhead (FOH)`
- **产品成本/制造成本总额（Total Product / Manufacturing Cost）**：`DM + DL + FOH`
- **期间费用总额（Total Period Cost）**：`Selling Expenses（销售费用） + General & Administrative Expenses（管理费用）`

### 完工产品成本表（COGM）与销货成本（COGS）
1. **耗用直接材料**：`Direct Materials Used = Beginning Raw Materials + Raw Materials Purchases − Ending Raw Materials`
2. **本期制造成本合计**：`Total Manufacturing Costs = Direct Materials Used + Direct Labor + Factory Overhead`
3. **完工产品成本（COGM）**：`Cost of Goods Manufactured = Total Manufacturing Costs + Beginning Work in Process − Ending Work in Process`
4. **销货成本（COGS）**：`Cost of Goods Sold = Beginning Finished Goods + COGM − Ending Finished Goods`

*（教材基准算例 — Rocky Mountain Bikes：耗用直接材料 \$85,500、直接人工 \$60,000、制造费用 \$30,000 → 制造成本合计 \$175,500；加期初在产品 \$2,500、减期末在产品 \$7,500 = COGM \$170,500；期初产成品 \$11,200 + \$170,500 − 期末产成品 \$10,300 = COGS \$171,400。）*

### 原材料存货比率（Raw Materials Inventory Ratios，LO A1）
- **原材料周转率**：`Raw Materials Inventory Turnover = Raw Materials Used ÷ Average Raw Materials Inventory`
  - 其中**平均原材料存货**：`Average Raw Materials Inventory = (Beginning RM + Ending RM) ÷ 2`
- **原材料存货周转天数**：`Days' Sales in Raw Materials Inventory = (Ending Raw Materials Inventory ÷ Raw Materials Used) × 365`

---

## Ch.19 分批成本法与制造费用会计分录（Job Order Costing）

### 预定制造费用率与制造费用分配
- **预定制造费用率（POHR）**：`POHR = Estimated Overhead Costs ÷ Estimated Activity Base` *（分配基数常为直接人工成本、直接人工小时或机器小时）*
- **已分配制造费用（Applied Overhead）**：`Applied Overhead = POHR × Actual Activity Base Used`

### 分批成本法完整 10 笔核心分录（Exhibit 19.17 — Road Warriors）
1. **采购原材料**：借 `Raw Materials Inventory`（原材料存货） / 贷 `Accounts Payable`（应付账款）
2. **领用直接材料（DM）**：借 `Work in Process Inventory`（在产品存货） / 贷 `Raw Materials Inventory`（原材料存货）
3. **计提直接人工（DL）**：借 `Work in Process Inventory`（在产品存货） / 贷 `Factory Wages Payable`（应付工厂工资）
4. **领用间接材料（IM）**：借 `Factory Overhead`（制造费用） / 贷 `Raw Materials Inventory`（原材料存货）
5. **计提间接人工（IL）**：借 `Factory Overhead`（制造费用） / 贷 `Factory Wages Payable`（应付工厂工资）
6. **按 POHR 分配制造费用**：借 `Work in Process Inventory`（在产品存货） / 贷 `Factory Overhead`（制造费用）
7. **发生其他实际制造费用**：借 `Factory Overhead`（制造费用） / 贷 `Accumulated Depreciation—Factory Equipment`（累计折旧—工厂设备）、`Rent Payable`（应付租金）、`Utilities Payable`（应付水电费）、`Prepaid Insurance`（预付保险费）
8. **订单完工转入产成品**：借 `Finished Goods Inventory`（产成品存货） / 贷 `Work in Process Inventory`（在产品存货）
9. **销售时结转销货成本**：借 `Cost of Goods Sold`（销货成本） / 贷 `Finished Goods Inventory`（产成品存货）
10. **确认销售收入**：借 `Accounts Receivable`（应收账款，或 `Cash` 现金） / 贷 `Sales`（销售收入）

*（注：分批成本法下的 COGM 表采用的是**已分配制造费用 Factory Overhead Applied**，而非实际制造费用。）*

### 期末结转少分配与多分配制造费用（LO P4）
- **少分配制造费用（Underapplied FOH）**：`Actual > Applied` → `Factory Overhead` 账户呈借方余额，说明前期成本算低了，需调增销货成本：
  - 借 `Cost of Goods Sold`（销货成本） / 贷 `Factory Overhead`（制造费用）
- **多分配制造费用（Overapplied FOH）**：`Actual < Applied` → `Factory Overhead` 账户呈贷方余额，说明前期成本算高了，需冲减销货成本：
  - 借 `Factory Overhead`（制造费用） / 贷 `Cost of Goods Sold`（销货成本）

### 服务业分批定价与毛利率（LO A1）
- **服务报价**：`Service Price = Estimated Direct Labor + Estimated Overhead + Markup`
- **毛利率**：`Gross Profit Ratio = (Service Revenue − Cost of Services Provided) ÷ Service Revenue`

---

## Ch.20 分步成本法：加权平均法与先进先出法（Process Costing）

### 加权平均法（Weighted Average）4 步法（LO P1–P2；GenX 烘焙部算例）
1. **实物数量流（Physical Flow）**：
   - 待核算数量：`Units to Account For = Beginning WIP + Units Started`（`30,000 + 90,000 = 120,000`）
   - 已核算数量：`Units Accounted For = Units Completed & Transferred Out + Ending WIP`（`100,000 + 20,000 = 120,000`）
2. **约当产量（Equivalent Units of Production, EUP）**——直接材料 DM 与加工成本 Conversion 必须分开计算：
   - `EUP = Units Completed & Transferred Out + (Ending WIP Units × % Complete)`
   - *（GenX 算例：DM `100,000 + 20,000 × 100% = 120,000`；加工成本 Conv `100,000 + 20,000 × 25% = 105,000`）*
3. **单位约当成本（Cost per EUP）**：
   - `Cost per EUP = (Beginning WIP Cost + Costs Added This Period) ÷ EUP`
   - *（GenX 算例：DM \$3.00，Conv \$4.62，合计 \$7.62）*
4. **分配与核对成本（Assign & Reconcile Costs）**：
   - **完工转出成本**：`Completed EUP × Cost/EUP`（\$762,000）
   - **期末在产品成本**：`(End WIP DM EUP × DM Cost/EUP) + (End WIP Conv EUP × Conv Cost/EUP)`，算例结果 **\$83,100**
   - **验算勾稽**：`Total Costs Accounted For = Beginning WIP Cost + Costs Added This Period`（\$845,100）。

### 先进先出法（FIFO）4 步法（Appendix 20A，LO C2；GenX 算例）
1. **实物数量流**：将完工转出数量拆分为**期初在产品**（`Beginning WIP`，30,000）+ **本期投入并完工**（`Started & Completed`，`100,000 − 30,000 = 70,000`），另加期末在产品（`Ending WIP`，20,000）。
2. **FIFO 约当产量（FIFO EUP）**：
   - `EUP = [Beg WIP × (100% − 上期已完成%)] + Started & Completed + [End WIP × 本期已完成%]`
   - *（GenX 算例：DM `0 + 70,000 + 20,000 = 90,000`；Conv `30,000 × 35% + 70,000 + 20,000 × 25% = 85,500`）*
3. **FIFO 单位约当成本**——分子仅含本期新增成本：
   - `Cost per EUP = Costs Added This Period ÷ FIFO EUP`
   - *（GenX 算例：DM `$279,000 ÷ 90,000 = $3.10`；Conv `$376,200 ÷ 85,500 = $4.40`）*
4. **分配与核对成本**：
   - **完工转出成本** = `上期期初 WIP 已有成本 + 本期完工期初 WIP 追加成本 + (本期投入并完工数量 × FIFO 单位总成本)`，算例为 `$189,900 + $46,200 + $525,000 = $761,100`
   - **期末在产品成本** = `End WIP EUP × FIFO Cost/EUP`（\$84,000；总计 \$845,100）。

### 分步成本法会计分录（LO P3–P4）
- **部门领用直接材料**：借 `Work in Process Inventory—[Dept]`（在产品—某部门） / 贷 `Raw Materials Inventory`（原材料存货）
- **部门计提直接人工**：借 `Work in Process Inventory—[Dept]`（在产品—某部门） / 贷 `Factory Wages Payable`（应付工厂工资）
- **部门分配制造费用**：借 `Work in Process Inventory—[Dept]`（在产品—某部门） / 贷 `Factory Overhead`（制造费用）
- **跨部门结转**：借 `Work in Process Inventory—Blending`（在产品—混合部） / 贷 `Work in Process Inventory—Roasting`（在产品—烘焙部）
- **最后一道工序完工入库**：借 `Finished Goods Inventory`（产成品存货） / 贷 `Work in Process Inventory—Blending`（在产品—混合部）
- **产成品对外销售**：借 `Accounts Receivable`（应收账款） / 贷 `Sales`（销售收入），同时借 `Cost of Goods Sold`（销货成本） / 贷 `Finished Goods Inventory`（产成品存货）
- **单位完工产品成本**：`Cost per Completed Unit = Cost of Goods Manufactured ÷ Units Transferred to Finished Goods`

### 工序良率（Process Yield，LO A1）
- `Yield = Nondefective Units Produced ÷ Units That Could Have Been Produced`（合格品产量 ÷ 理论可产总量）

---

## Ch.21 成本习性、本量利分析（CVP）、经营杠杆与变动成本法

### 成本估计（Cost Estimation，LO P1 & Appendix 21A）
- **高低点法（High-Low Method）**——永远按**业务量 Volume** 选最高点与最低点：
  - `Variable Cost per Unit = (Cost at High Volume − Cost at Low Volume) ÷ (High Volume − Low Volume)`
  - `Total Fixed Cost = Total Cost − (Variable Cost per Unit × Volume)`，代入高点或低点结果一致
  - 混合成本方程：`Total Cost = Fixed Cost + (Variable Cost per Unit × Units)`
- **Excel 回归函数（App 21A）**：`=INTERCEPT(known_y's, known_x's)` 求固定成本；`=SLOPE(known_y's, known_x's)` 求单位变动成本。

### 单产品本量利公式（Single-Product CVP，LO A1, P2, C2）
- **单位边际贡献**：`Contribution Margin per Unit = Sales Price per Unit − Variable Cost per Unit`
- **边际贡献率**：`Contribution Margin Ratio = CM per Unit ÷ Sales Price per Unit = Total CM ÷ Total Sales`
- **盈亏平衡点（销量）**：`Break-Even Point (Units) = Fixed Costs ÷ CM per Unit`
- **盈亏平衡点（销售额）**：`Break-Even Point (Dollars) = Fixed Costs ÷ CM Ratio`
- **安全边际（金额）**：`Margin of Safety ($) = Expected Sales − Break-Even Sales`
- **安全边际率（百分比）**：`Margin of Safety (%) = (Expected Sales − Break-Even Sales) ÷ Expected Sales`
- **目标利润销量**：`Target Sales (Units) = (Fixed Costs + Target Income) ÷ CM per Unit`
- **目标利润销售额**：`Target Sales (Dollars) = (Fixed Costs + Target Income) ÷ CM Ratio`
- **营业利润公式**：`Income = Total CM − Fixed Costs = (CM per Unit × Units) − Fixed Costs`

### 多产品本量利分析（Multiproduct CVP，LO P3）
1. **加权平均单位边际贡献**：`Weighted-Average CM per Unit = Σ (Product CM per Unit × Product Sales Mix %)`
2. **总盈亏平衡销量**：`Total Break-Even Units = Total Fixed Costs ÷ Weighted-Average CM per Unit`
3. **各产品盈亏平衡销量**：`Product Break-Even Units = Total Break-Even Units × Product Sales Mix %`

### 经营杠杆系数（Degree of Operating Leverage, DOL，LO A2）
- `DOL = Contribution Margin ÷ Income`
- `% Change in Income = DOL × % Change in Sales`（利润变动率 = DOL × 销售额变动率）

### 完全成本法 vs. 变动成本法（Appendix 21B，LO P4）
- **完全成本法单位产品成本**：`Absorption Unit Product Cost = DM + DL + Variable OH + Fixed OH per Unit`
- **变动成本法单位产品成本**：`Variable Unit Product Cost = DM + DL + Variable OH` *（固定制造费用全部作为期间费用当期扣除）*
- **利润大小关系**：
  - `产量 = 销量` → `完全法利润 = 变动法利润`
  - `产量 > 销量` → `完全法利润 > 变动法利润` *（部分固定制造费用随存货增加递延在期末存货中）*
  - `产量 < 销量` → `完全法利润 < 变动法利润` *（前期递延在期初存货中的固定制造费用本期随销售释放）*
- **利润精确换算公式（Slide 21-48）**：
  - `Absorption Costing Income = Variable Costing Income + Fixed OH in Ending Inventory − Fixed OH in Beginning Inventory`

---

## Ch.22 全面预算（Master Budgets）

### 核心预算公式（LO P1–P4, A1）
- **销售预算（Sales Budget）**：`Budgeted Unit Sales × Budgeted Selling Price`
- **生产预算（Production Budget，仅含数量不含金额）**：`Budgeted Unit Sales + Desired Ending FG Units − Beginning FG Units = Units to Produce`
- **直接材料采购预算（Direct Materials Budget）**：
  1. 生产需用量：`Materials Needed for Production = Units to Produce × Materials per Unit`
  2. 计划采购量：`Materials to Purchase (units) = Materials Needed + Desired Ending RM − Beginning RM`
  3. 采购金额：`DM Purchase Cost ($) = Materials to Purchase × Cost per Material Unit`
- **直接人工预算（Direct Labor Budget）**：`Units to Produce × DL Hours per Unit × DL Rate per Hour`
- **制造费用预算（Factory Overhead Budget）**：`(Total Budgeted DL Hours × Variable OH Rate) + Budgeted Fixed OH`
- **现金预算（Cash Budget）**：
  - `Beginning Cash + Cash Receipts − Cash Payments = Preliminary Cash Balance`（初步现金余额）
  - 与公司规定的最低现金余额比较：不足则向银行借款（Borrow），富余则归还贷款（Repay Loan，并支付基于**期初贷款余额**计算的利息），得出 `Ending Cash Balance`。
  - **关键避坑**：务必**剔除折旧（Depreciation）等所有非现金费用**！
- **服务业人均营收（LO A1）**：`Revenue per Employee = Total Revenue ÷ Total Employees`
- **商业企业商品采购预算（App 22A，LO P4）**：`Units to Purchase = Budgeted Sales Units + Desired Ending Inventory − Beginning Inventory`，再乘单位采购成本。

---

## Ch.23 弹性预算与标准成本差异分析（Flexible Budgets & Standard Costs）

### 弹性预算（Flexible Budget，LO P1）
- `Total Budgeted Cost = Total Fixed Costs + (Variable Cost per Unit × Actual Units Produced/Sold)`

### 总成本差异与有利/不利判定（LO P2）
- `Total Cost Variance = Actual Cost − Standard Cost = (AQ × AP) − (SQ × SP)`
- *（成本类判定：算出来为负 / `实际 < 标准` = **有利差异 F**；为正 / `实际 > 标准` = **不利差异 U**。）*

### 直接材料与直接人工差异（LO P3）
*（铁律：`SQ` 和 `SH` 永远是**实际产量下允许的标准用量/标准工时**！）*
- **材料价格差异（DM Price Variance）**：`(AQ × AP) − (AQ × SP) = (AP − SP) × AQ`
- **材料数量差异（DM Quantity Variance）**：`(AQ × SP) − (SQ × SP) = (AQ − SQ) × SP`
- **人工工资率差异（DL Rate Variance）**：`(AH × AR) − (AH × SR) = (AR − SR) × AH`
- **人工效率差异（DL Efficiency Variance）**：`(AH × SR) − (SH × SR) = (AH − SH) × SR`

### 制造费用二差异法（Overhead 2-Variance Method，LO P4）
- `Standard OH Rate = Total Budgeted OH at Predicted Activity ÷ Standard Activity Base at Predicted Activity`
- `Standard OH Applied = Actual Output × Standard Base per Unit × Standard OH Rate = SH × Standard OH Rate`
- **可控差异（Controllable Variance）** = `Actual Total OH − Budgeted (Flexible) OH at Actual Output`
- **产量差异（Volume Variance）** = `Budgeted (Flexible) OH at Actual Output − Standard OH Applied`
- **总制造费用差异** = `Controllable Variance + Volume Variance = Actual Total OH − Standard OH Applied`

### 制造费用四差异法（Overhead 4-Variance Method，Appendix 23A，LO P5）
- **变动制造费用耗费差异（VOH Spending Variance）** = `(AH × AVR) − (AH × SVR)`
- **变动制造费用效率差异（VOH Efficiency Variance）** = `(AH × SVR) − (SH × SVR)`
- **固定制造费用预算差异（FOH Spending Variance）** = `Actual FOH − Budgeted FOH`
- **固定制造费用产量差异（FOH Volume Variance）** = `Budgeted FOH − Applied FOH (SH × SFR)`
- *（验算：`Controllable Variance = VOH Spending + VOH Efficiency + FOH Spending`。）*

### 销售差异（Sales Variances，LO A1）
*（收入类判定：`实际 > 预算` = **有利差异 F**；`实际 < 预算` = **不利差异 U**。）*
- **销售价格差异（Sales Price Variance）** = `(Actual Sales Units × Actual Price) − (Actual Sales Units × Budgeted Price)`
- **销售数量差异（Sales Volume Variance）** = `(Actual Sales Units × Budgeted Price) − (Budgeted Sales Units × Budgeted Price)`

### 标准成本会计分录（Appendix 23A，LO P6 — G-Max Slides 23-41 至 23-43）
- **记账铁律**：借记 `Work in Process Inventory`（按**标准成本 Standard Cost**）；贷记原材料/工资/制造费用账户（按**实际成本 Actual Cost**）；**不利差异（U）记借方（Debit）**，**有利差异（F）记贷方（Credit）**。
- **直接材料分录（Direct Materials）**：
  ```text
  Dr. Work in Process Inventory (standard cost)             35,000   // 借：在产品（标准成本）
  Dr. Direct Materials Price Variance (U)                    1,800   // 借：直接材料价格差异（不利 U）
  Dr. Direct Materials Quantity Variance (U)                 1,000   // 借：直接材料数量差异（不利 U）
      Cr. Raw Materials Inventory (actual cost)                    37,800   // 贷：原材料存货（实际成本）
  ```
  *（教材附注：实务中许多企业在采购时即确认材料价格差异；为简化教学，本课件将两项材料差异统一在领用投入生产时入账。）*
- **直接人工分录（Direct Labor）**：
  ```text
  Dr. Work in Process Inventory (standard cost)             56,000   // 借：在产品（标准成本）
  Dr. Direct Labor Rate Variance (U)                         1,700   // 借：直接人工工资率差异（不利 U）
      Cr. Direct Labor Efficiency Variance (F)                      1,600   // 贷：直接人工效率差异（有利 F）
      Cr. Factory Wages Payable (actual cost)                      56,100   // 贷：应付工厂工资（实际成本）
  ```
- **制造费用分录（Factory Overhead）**：
  ```text
  Dr. Work in Process Inventory (standard cost)             17,500   // 借：在产品（标准成本）
  Dr. Volume Variance (U)                                    1,500   // 借：制造费用产量差异（不利 U）
      Cr. Controllable Variance (F)                                   850   // 贷：制造费用可控差异（有利 F）
      Cr. Factory Overhead (actual cost)                           18,150   // 贷：制造费用（实际成本）
  ```

---

## Ch.24 责任会计、投资回报率（ROI）、转移定价、现金周期与联合成本

### 部门费用分摊与部门贡献（LO P2–P3）
- **分摊金额**：`Allocated Cost = Total Cost to Allocate × Percentage of Allocation Base Used`（Ex 24.3）
- **常见间接费用分摊基础（Ex 24.4）**：
  - 主管工资（`Supervisor salaries`） → 部门员工人数（Number of employees）
  - 租金与水电（`Rent and utilities`） → 占地面积（Square feet of space occupied）
  - 广告费（`Advertising`） → 销售额占比（Percentage of total sales，**仅分摊给营业部门！**）
  - 保险费（`Insurance`） → 投保资产价值（Value of insured assets）
- **常见服务部门分摊基础（Ex 24.5）**：
  - 行政部（`Office`） → 部门员工人数或销售额
  - 人事与薪酬部（`Personnel and payroll`） → 部门员工人数
  - 采购部（`Purchasing`） → 采购金额或处理的采购订单数
  - 维修保养部（`Maintenance`） → 占地面积（Square feet）
- **部门对共同费用的贡献**：`Departmental Contribution to Overhead = Sales − COGS − Direct Expenses`

### 投资中心绩效考核（LO A1–A2）
- **投资回报率（ROI）**：`Return on Investment (ROI) = Income ÷ Average Assets`
- **杜邦拆解（DuPont Decomposition）**：`ROI = Profit Margin × Investment Turnover`
  - **销售利润率**：`Profit Margin = Income ÷ Sales`
  - **资产周转率**：`Investment Turnover = Sales ÷ Average Assets`
- **剩余收益（RI）**：`Residual Income (RI) = Income − (Target Return % × Average Assets)`

### 内部转移定价规则（Transfer Pricing，LO C1）
- **协商价格区间**：下限为**变动成本（`Variable Cost`，卖方底线）**，上限为**市场价格（`Market Price`，买方上限）**。
- **无闲置产能（No Excess Capacity）**：按**市场价格（Market Price）**定价，避免牺牲外部销售的边际贡献。
- **有闲置产能（Excess Capacity）**：在变动成本与市场价格之间采用**成本法（Cost-based）**或**协商定价（Negotiated）**。

### 现金循环周期（Cash Conversion Cycle，LO A4 — Exhibit 24.20）
- `Cash Conversion Cycle = Days' Sales Uncollected + Days' Sales in Inventory − Days' Payable Outstanding`
  - **应收账款周转天数**：`Days' Sales Uncollected = (Accounts Receivable, net ÷ Net Sales) × 365`
  - **存货周转天数**：`Days' Sales in Inventory = (Ending Inventory ÷ Cost of Goods Sold) × 365`
  - **应付账款周转天数**：`Days' Payable Outstanding = (Accounts Payable ÷ Cost of Goods Sold) × 365`

### 联合成本分摊（Joint Cost Allocation，Appendix 24A，LO C2）
- `Allocated Joint Cost = Total Joint Cost × (Product Sales Value at Split-Off ÷ Total Sales Value at Split-Off)`，即按各联产品在分离点的销售价值比例分摊

---

## Ch.25 短期相关成本与产品定价决策（Relevant Costs & Pricing）

### 7 大短期经营决策法则（LO C1, P1–P7）
1. **自制还是外购（Make or Buy，P1）**：对比 `DM + DL + 增量制造费用（+ 机会成本）` 与 `外购单价（Purchase Price）`，选成本低者；忽略不可避免固定制造费用。
2. **直接出售还是继续加工 / 报废还是返工（Sell or Process Further / Scrap or Rework，P2）**：忽略此前已发生的沉没成本；对比 `直接售价` vs. `深加工后售价 − 追加加工成本`（或 `报废收入` vs. `返工后售价 − 返工成本`），选净收益高者。
3. **稀缺资源下的销售组合（Sales Mix with Constrained Resources，P3）**：
   - 计算 `单位稀缺资源边际贡献 = 单位边际贡献 ÷ 单位产品消耗稀缺资源量`（如每机器小时边际贡献 `CM per Machine Hour`）。
   - 从高到低排序：需求无上限时全产第一名；需求有上限时先满足第一名全部需求，再把剩余产能依次分配给下一名。
4. **是否撤销亏损部门（Segment Elimination，P4）**：当 `部门边际贡献 < 可避免固定成本`（`Segment CM < Avoidable Fixed Costs`）时才应考虑撤销；编制对照表时**不可避免固定成本必须保留在撤销列（Eliminate）**，只有能令公司总利润增加（或总亏损减少）时才撤销。
5. **保留旧设备还是换新机（Keep or Replace，P5）**：彻底忽略旧设备**账面价值（Book Value，沉没成本）**；在完整剩余年限内对比 `保留方案（多年变动成本）` vs. `换新方案（多年变动成本 + 新机买价 − 旧机变卖收入）`。
6. **产品定价（Product Pricing，P6）**：
   - **完全成本加成法（Total Cost Method）**：
     1. `Total Cost per Unit = (Total Product Costs + Total SG&A Costs) ÷ Units`
     2. `Markup per Unit = Total Cost per Unit × Markup %`
     3. `Selling Price = Total Cost per Unit + Markup per Unit`
   - **目标成本法（Target Costing Method）**：`Target Cost = Expected Selling Price − Target Profit`
   - **变动成本加成法（Variable Cost Method）**：
     1. `Markup % = (Target Profit + Total Fixed Costs) ÷ Total Variable Costs`
     2. `Selling Price = Variable Cost per Unit × (1 + Markup %)`
7. **特殊订单定价（Special Offer Pricing，P7）**：在有闲置产能时，只要 `特单收入 − 变动成本 − 增量固定成本 > 0`（增量利润为正）即接受，忽略原有不可避免固定成本。

### 工时与材料定价法（Time and Materials Pricing，LO A1）
1. **每人工小时工时费率**：`Time Charge per DLH = Direct Labor Rate + Non-Materials Overhead per DLH + Target Profit on Conversion Cost per DLH`
2. **材料加成率**：`Materials Markup % = Materials Overhead % + Target Profit % on Materials`
3. **项目总报价**：`Total Job Price = (DLH × Time Charge) + Direct Materials + (Direct Materials × Materials Markup %)`

---

## Ch.26 长期资本预算与投资分析（Capital Budgeting）

### 净利润与净现金流转换桥梁
- `Annual Net Cash Flow = Annual Net Income + Annual Depreciation Expense` *（当收入及除折旧外其余费用均为付现项时成立）*

### 5 大资本预算评估方法（LO P1–P4, A1）
1. **投资回收期（Payback Period，P1）**：
   - 各年现金流相等：`Payback Period = Cost of Investment ÷ Annual Net Cash Flow`
   - 各年现金流不等：逐年累计现金流直至收回成本，即 `完整年数 + (尚未收回成本 ÷ 下一年现金流)`。
2. **会计收益率（Accounting Rate of Return, ARR，P2）**：
   - `ARR = Annual Income ÷ Average Investment`
   - **平均投资额**：`Average Investment = (Initial Cost + Salvage Value) ÷ 2`
3. **净现值（Net Present Value, NPV，P3）**：
   - `NPV = 未来净现金流按最低报酬率折现之和 − 初始投资`（`PV of Future Net Cash Flows − Initial Investment`）
   - 查表规则：等额年金查 **Table B.3**（年金现值表）；不等额现金流与期末残值（Salvage Value）查 **Table B.1**（复利现值表）。
   - 决策标准：**`NPV ≥ 0` 接受投资**（正 NPV 说明收益率高于最低要求报酬率）；`NPV < 0` 拒绝。
   - **盈利指数（Profitability Index, PI）**：`PI = Present Value of Net Cash Flows ÷ Initial Investment`（用于比较初始投资额不同的竞争项目，`PI < 1` 拒绝）。
   - **期望值净现值（Expected Value NPV）**：先将各情景现金流乘以对应概率并求和得到期望现金流，再进行折现。
4. **内部收益率（Internal Rate of Return, IRR，P4 & App 26A）**：
   - 使项目 `NPV = 0` 的折现率。
   - 等额现金流求法：先算 `PV Factor = Initial Investment ÷ Annual Net Cash Flow`，再到 Table B.3 对应期数 `n` 所在行查出折现率 `i`。
   - 决策标准：**`IRR > Hurdle Rate`（最低要求报酬率）时接受投资**。
   - Excel 公式（App 26A）：`=IRR(values)`，第 0 年的初始投资额必须输入为负数。
5. **折现回收期（Break-Even Time, BET，A1）**：
   - 先把每年净现金流折算成现值（PV），再逐年累计直至收回初始投资。*（验算技巧：累计现值表最后一行的期末余额恰好等于项目总 NPV。）*

### 四大核心方法综合对比（Exhibit 26.12 — Slide 26-28）

| 对比维度（Criterion） | 投资回收期（Payback Period） | 会计收益率（ARR） | 净现值（NPV） | 内部收益率（IRR） |
| --- | --- | --- | --- | --- |
| **核心关注点（Focus）** | 现金流（Cash flows） | 会计利润（Income） | 现金流（Cash flows） | 现金流（Cash flows） |
| **输出单位（Yields）** | 年数（Years） | 百分比（Percent） | 美元金额（Dollars） | 百分比（Percent） |
| **主要优点（Strengths）** | 计算简单直观 | 计算简单直观 | 考虑货币时间价值（TVM）；可反映项目期内风险变化 | 考虑货币时间价值（TVM）；便于不同规模项目间横向比较 |
| **主要局限（Weaknesses）** | 忽略 TVM；忽略回收期之后的现金流 | 忽略 TVM；忽略实际现金流 | 不同投资规模项目不易直接比较（需改用盈利指数 PI） | 忽略项目存续期内风险的变化 |
