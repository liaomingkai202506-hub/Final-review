# 财务学原理（Essentials of Corporate Finance，第 11 版）期末复习清单 · 课件精确对齐版

> [!IMPORTANT]
> **教材与课件范围精确对齐说明**
> - **指定教材**：Ross、Westerfield 与 Jordan 合著，《公司财务精要》（*Essentials of Corporate Finance*，第 11 版，McGraw-Hill LLC, 2023）。
> - **已对齐课件（共 10 章，571 页）**：**Chapter 01–08、Chapter 10、Chapter 11**——涵盖每章精确页码 `Sxx`、例题、章末快问快答（Quick Quiz）、TI BA II+ 计算器按键与 Excel 函数，以及**老师自行补充的加页内容**。
> - **章节范围提示**：当前不含 **Ch.09（项目现金流估计）、Ch.12（加权平均资本成本 WACC）、Ch.13（资本结构与财务杠杆）** 等章节，仅覆盖上述 10 章课件内容。
> - **高能加分提醒**：老师在官方 PPT 中额外补充了 **Ch.06（久期与再投资风险、优先债 vs. 次级债、债券百分比报价）**、**Ch.07（公司间股利 70% 免税）**、**Ch.11（两资产组合方差与协方差、有效前沿与资本市场线 CML）**，这类「老师手加页」通常命中率极高，清单中已用 **`★老师加页`** 标注！

---

## 一、全课程 10 章脉络与复习优先级

### 1. 知识结构全景图

```mermaid
flowchart LR
    C1["基础框架<br/>Ch.01 财务管理导论"] --> C2["财报与现金流<br/>Ch.02 报表、税率与 CFFA<br/>Ch.03 五大比率、杜邦与增长率"]
    C2 --> C4["估值底层工具<br/>Ch.04 单笔货币时间价值（TVM）<br/>Ch.05 多期现金流、年金与 APR/EAR"]
    C4 --> C6["债券估值<br/>Ch.06 债券定价与利率风险"]
    C4 --> C7["股票估值<br/>Ch.07 股票定价与股权市场"]
    C4 --> C8["长期投资决策<br/>Ch.08 NPV、IRR、MIRR、PI、<br/>回收期与平均会计收益率"]
    C6 --> C10["风险与收益体系<br/>Ch.10 历史收益、方差、几何平均与 EMH<br/>Ch.11 期望收益、分散化、CML 与 CAPM/SML"]
    C7 --> C10
```

### 2. 各章优先级与页码地图

| 优先级 | 章节 | 课件标题 | 总页数（正文） | 必拿核心考点 | 典型题型 |
| :---: | :---: | :--- | :---: | :--- | :--- |
| **S 级** | **Ch. 05** | 折现现金流估值（Discounted Cash Flow Valuation） | 94 (S1–S88) | 多期现金流、普通/先付年金、永续年金、名义利率（APR）vs. 有效年利率（EAR）、等额分期摊销表 | 计算基石（选择+大题） |
| **S 级** | **Ch. 06** | 利率与债券估值（Interest Rates and Bond Valuation） | 60 (S1–S59) | 半年付息债券定价与到期收益率（YTM）、价格风险 vs. 再投资风险★、市政债税率无差别点、费雪效应 | 计算大题 + 概念辨析 |
| **S 级** | **Ch. 07** | 股权市场与股票估值（Equity Markets and Stock Valuation） | 58 (S1–S52) | 零增长/固定增长股利模型（DGM）、两阶段非固定增长、反求必要报酬率 $R$、市盈/市销倍数估值 | 计算大题 + 股权特征选择 |
| **S 级** | **Ch. 08** | 净现值与其他投资准则（Net Present Value and Other Investment Criteria） | 75 (S1–S69) | 净现值（NPV）、内部收益率（IRR，含非常规现金流/互斥项目/交叉点）、**修正内部收益率（MIRR）三种方法**、获利指数（PI）、回收期、平均会计收益率（AAR） | 综合大题头号热门 + 简答 |
| **S 级** | **Ch. 11** | 风险与收益（Risk and Return） | 53 (S1–S49) | 情景期望收益与方差、组合收益与风险、协方差与资本市场线（CML）★、系统性风险原则、$\beta$ 与 CAPM/SML | 计算大题 + 估值判断 |
| **A 级** | **Ch. 02** | 财务报表、税率与现金流（Financial Statements, Taxes, and Cash Flow） | 39 (S1–S36) | 账面价值 vs. 市场价值、平均税率 vs. 边际税率、**企业自由现金流恒等式（CFFA：OCF / NCS / ΔNWC / 债权人与股东现金流）** | 计算大题 + 概念选择 |
| **A 级** | **Ch. 03** | 财务报表分析与应用（Working with Financial Statements） | 41 (S1–S40) | 百分比报表、5 大类比率（含企业价值倍数 EV/EBITDA）、**杜邦恒等式**、内部增长率（IGR）与可持续增长率（SGR） | 计算题 + 财务分析简答 |
| **A 级** | **Ch. 10** | 资本市场历史启示（Some Lessons from Capital Market History） | 54 (S1–S42) | 历史收益率与样本方差（除以 $T-1$）、正态分布 68/95/99 区间、算术平均 vs. 几何平均、有效市场假说（EMH）三形态 | 计算 + 高频概念选择 |
| **B 级** | **Ch. 04** | 估值导论：货币时间价值（Introduction to Valuation: The Time Value of Money） | 66 (S1–S60) | 单笔终值（FV）与现值（PV）、反求利率 $r$ 与期数 $t$、单利 vs. 复利、时间轴与计算器正负号约定 | 底层工具（保底拿满） |
| **B 级** | **Ch. 01** | 财务管理导论（Introduction to Financial Management） | 31 (S1–S27) | 三大财务决策、财务长（Treasurer）vs. 主计长（Controller）、企业组织形式、财务管理目标、代理问题 | 概念选择题 / 简答题 |

---

## 二、逐章精准复习清单（按课件页码可勾选）

### Chapter 01：财务管理导论（Introduction to Financial Management）[B 级 · S1–S27]
- [ ] **1.1 金融四大基础领域（S4–S8）**：公司金融（Corporate finance，又称企业财务 Business finance）、投资学（Investments）、金融机构（Financial institutions）、国际金融（International finance）。
- [ ] **1.2 企业财务三大核心决策与首席财务官架构（S10–S13, Fig 1.1）**：
  - [ ] 三大核心决策：**资本预算（Capital budgeting，长期投资决策）**、**资本结构（Capital structure，长期融资与股债比例）**、**营运资本管理（Working capital management，日常短期财务管理）**。
  - [ ] 区分首席财务官（CFO）下属职责：**财务长（Treasurer：现金管理、信用管理、资本支出、财务规划）** vs. **主计长（Controller：税务、成本会计、财务会计、数据处理）**。
- [ ] **1.3 企业组织形式对比（S14–S18, Table 1.1）**：
  - [ ] 对比**独资企业（Sole Proprietorship）**、**合伙企业（Partnership，分普通合伙 General 与有限合伙 Limited）**、**股份公司（Corporation，含 S 型公司 S-Corp 与有限责任公司 LLC）**在**有限责任（Limited liability）**、存续期、股权转让、融资能力及**双重征税（Double taxation）**上的优缺点。
  - [ ] 了解国际常见公司形式（Table 1.1：德国 `AG` / `GmbH`、英国 `PLC`、荷兰 `NV`、意大利 `SpA`、瑞典 `AB`、法/西语国家 `SA`，共同点为公众持股 + 有限责任）。
- [ ] **1.4 财务管理目标与萨班斯-奥克斯利法案（S19–S21）**：
  - [ ] 唯一正确目标：**最大化现有股票的当前每股市场价值（Maximize the current value per share of the company's existing stock）**，即最大化现有股东权益市场价值，而非利润最大化、成本最小化或市场份额最大化。
  - [ ] **萨班斯-奥克斯利法案（Sarbanes-Oxley Act，简称 SarBox, 2002）**：因安然（Enron）、泰科（Tyco）、世通（WorldCom）、阿德尔菲亚（Adelphia）等丑闻出台；加强反会计舞弊保护，但合规成本极高，促使部分公司转向美国境外上市或退市私有化（"go dark"）。
- [ ] **1.5 代理问题与公司控制（S22–S23）**：股东（委托人 Principals）与管理者（代理人 Agents）利益冲突 → **代理问题与代理成本（Agency problem & Agency costs）**；缓解机制包括**高管薪酬激励（Managerial compensation，对齐利益）**与**公司控制权市场（Corporate control，如并购接管威胁 `threat of a takeover`）**。
- [ ] **1.6 金融市场（S25–S26, Fig 1.2）**：读懂 Fig 1.2 企业与金融市场间的现金流循环（A–F）；区分**一级市场（Primary market，新证券首次发行）vs. 二级市场（Secondary market，存量证券流通）**、**做市商市场（Dealer market）vs. 竞价市场（Auction market）**、**场内上市交易所（Listed，如纽交所 NYSE）vs. 场外市场（OTC，如纳斯达克 Nasdaq）**。
- [ ] 完成**章末快问快答（Quick Quiz, S27）**全部 5 问口头复述。

---

### Chapter 02：财务报表、税率与现金流（Financial Statements, Taxes, and Cash Flow）[A 级 · S1–S36]
- [ ] **2.1 资产负债表与市场价值 vs. 账面价值（S4–S10, Fig 2.1, Table 2.1）**：
  - [ ] 资产按**流动性递减**排列；负债与权益按**到期时间升序**排列；会计恒等式（资产 = 负债 + 股东权益）：$\text{Assets} = \text{Liabilities} + \text{Stockholders' Equity}$。
  - [ ] **净营运资本（Net Working Capital, NWC）**：$\text{NWC} = \text{Current Assets} - \text{Current Liabilities}$（流动资产 − 流动负债，健康企业通常为正）；**流动性（Liquidity）**指资产快速且低折损变现的能力。
  - [ ] **市场价值（Market Value）vs. 账面价值（Book Value）**——S8–S10 **Klingon Corporation** 例题：账面价值是历史成本，**市场价值才是真实经济价值，财务决策必须看市场价值（Market Value）**。
- [ ] **2.2 利润表与非现金项目（S11–S14, Table 2.2）**：
  - [ ] 净利润（利润表底线 Bottom line）：`Net Income = Revenue − Expenses`（收入 − 费用），去向为**股利（Dividends）** + **留存收益增加额（Addition to Retained Earnings）**。
  - [ ] 理解**美国公认会计准则配比原则（GAAP Matching Principle）**与**非现金项目（Noncash Items）**——**折旧（Depreciation）**是最重要的非现金费用，导致会计利润 ≠ 真实现金流。
- [ ] **2.3 税率：边际税率 vs. 平均税率（S15–S19）**：
  - [ ] **边际税率（Marginal tax rate）**：每多赚 1 美元所需缴纳的税——**做财务决策永远用边际税率！** vs. **平均税率（Average tax rate）**：总税额 ÷ 应税所得。
  - [ ] 2017 年《减税与就业法案》（TCJA）后美国联邦公司税率为统一 **21%**（S16）；会算累进个人税例题（S17–S19：应税所得 \$100,000 → 税额 \$18,021 → 平均税率 18.02%，边际税率 24%）。
- [ ] **2.4 企业自由现金流恒等式 CFFA（S20–S27, Table 2.4；S30–S36）— 本章必考计算！**：
  - [ ] 牢记财务学中的**企业资产现金流（Cash Flow From Assets, CFFA）** ≠ 会计现金流量表（S20）。
  - [ ] 完整掌握以下 6 条公式，并独立重算 **U.S. Corporation（S22–S25，CFFA = \$149）** 与 **Dole Cola（S30–S36，CFFA = −\$165）**：
    - [ ] **经营性现金流（Operating Cash Flow, OCF）**：$\text{OCF} = \text{EBIT} + \text{Depreciation} - \text{Taxes}$（息税前利润 + 折旧 − 税金）
    - [ ] **净资本支出（Net Capital Spending, NCS）**：$\text{NCS} = \text{Ending Net Fixed Assets} - \text{Beginning Net Fixed Assets} + \text{Depreciation}$（期末净固定资产 − 期初净固定资产 + 折旧）
    - [ ] **净营运资本变动（$\Delta\text{NWC}$）**：$\Delta\text{NWC} = \text{Ending NWC} - \text{Beginning NWC}$（期末 NWC − 期初 NWC）
    - [ ] **企业资产现金流（CFFA）**：$\text{CFFA} = \text{OCF} - \text{NCS} - \Delta\text{NWC}$
    - [ ] **流向债权人的现金流（Cash Flow to Creditors, CF/CR）**：$\text{CF/CR} = \text{Interest paid} - \text{Net new borrowing}$（已付利息 − 净新增长期借款；其中 $\text{Net new borrowing} = \text{Ending LT Debt} - \text{Beg LT Debt}$）
    - [ ] **流向股东的现金流（Cash Flow to Stockholders, CF/SH）**：$\text{CF/SH} = \text{Dividends paid} - \text{Net new equity raised}$（已付股利 − 净新增股权融资；其中 $\text{Net new equity} = \text{Ending Common Stock \& Paid-in Surplus} - \text{Beg}$，只看普通股与资本公积变动）
    - [ ] 验证恒等式：$\text{CFFA} = \text{CF/CR} + \text{CF/SH}$。
- [ ] 完成**章末快问快答（Quick Quiz, S28–S29）**。

---

### Chapter 03：财务报表分析与应用（Working with Financial Statements）[A 级 · S1–S40]
- [ ] **3-1 标准化报表（S4–S8, Tables 3.1–3.4 Prufrock）**：
  - [ ] **百分比资产负债表（Common-Size Balance Sheet）**：所有科目除以**总资产（Total Assets, %TA）**。
  - [ ] **百分比利润表（Common-Size Income Statement）**：所有科目除以**销售收入（Sales, %SLS）**。
- [ ] **3-2 五大类财务比率（S9–S25, Table 3.5, Prufrock 全套计算）**：
  - [ ] **一、短期偿债能力 / 流动性比率（Short-Term Solvency / Liquidity, S11, S14）**：流动比率 `Current ratio = CA/CL`、速动比率 / 酸性测试比率 `Quick ratio (Acid Test) = (CA − Inv)/CL`、现金比率 `Cash ratio = Cash/CL`。
  - [ ] **二、长期偿债能力 / 财务杠杆比率（Long-Term Solvency / Financial Leverage, S11, S15–S16）**：总负债率 `Total debt ratio = (TA−TE)/TA`、负债权益比 `D/E = TD/TE`、权益乘数 `Equity multiplier = TA/TE = 1 + D/E`、利息保障倍数 `TIE = EBIT/Interest`、现金保障倍数 `Cash coverage = (EBIT + Dep)/Interest`。
  - [ ] **三、资产管理 / 周转率比率（Asset Utilization / Turnover, S12, S17–S20）**：
    - 存货周转率 `Inventory turnover = COGS/Inv` 与存货周转天数 `Days' sales in inventory = 365 / Inv. turnover`
    - 应收账款周转率 `Receivables turnover = Sales/AR` 与应收账款周转天数 `Days' sales in receivables = 365 / Rec. turnover`
    - 应付账款周转率 `Payables turnover = COGS/AP` 与应付账款周转天数 `Days' costs in payables = 365 / Pay. turnover`
    - 总资产周转率 `Total asset turnover (TAT) = Sales/TA` 与**资本密集度 `Capital intensity = TA/Sales = 1/TAT`**
  - [ ] **四、盈利能力比率（Profitability, S13, S21）**：净利润率 `Profit margin = NI/Sales`、总资产收益率 `ROA = NI/TA`、净资产收益率 `ROE = NI/TE`。
  - [ ] **五、市场价值比率（Market Value, S13, S22–S23）**：每股收益 `EPS`、市盈率 `PE ratio = PPS/EPS`、市销率 `Price-Sales ratio = PPS/(Sales/Share)`、市净率 `Market-to-Book = MV per share / BV per share`、**企业价值 `Enterprise Value = MV of stock + BV of all liabilities − Cash`（股票市值 + 总负债账面值 − 现金）**、**企业价值倍数 `EBITDA ratio = EV / EBITDA`**（息税折旧摊销前利润 $\text{EBITDA} = \text{EBIT} + \text{D\&A}$）。
- [ ] **3-3 杜邦恒等式（DuPont Identity, S26–S28, Table 3.8 S35）— 高频计算+分析题！**：
  - [ ] $\text{ROE} = \text{PM} \times \text{TAT} \times \text{EM} = \frac{\text{NI}}{\text{Sales}} \times \frac{\text{Sales}}{\text{TA}} \times \frac{\text{TA}}{\text{TE}}$（净利润率 × 总资产周转率 × 权益乘数）。
  - [ ] 对应三大维度：**经营效率（Operating efficiency，成本控制）**、**资产使用效率（Asset use efficiency，资产周转）**、**财务杠杆（Financial leverage）**。
  - [ ] 会结合 **Table 3.8 亚马逊 vs. 阿里巴巴（Amazon vs. Alibaba, S35）** 分析「ROE 相近但商业模式截然不同」的案例题。
- [ ] **3-4 内部增长率与可持续增长率（S29–S34）**：
  - [ ] 股利支付率 `Dividend payout ratio (1 − b) = DIV/NI = DPS/EPS`；留存比率 `Retention ratio (b) = Addition to RE / NI = (NI − DIV)/NI`。
  - [ ] **内部增长率（Internal Growth Rate, IGR）**——仅靠留存收益融资的最大增速：$\text{IGR} = \frac{\text{ROA}\times b}{1 - \text{ROA}\times b}$（Prufrock 例题：`9.54%`）。
  - [ ] **可持续增长率（Sustainable Growth Rate, SGR）**——靠留存收益 + 维持负债率不变的新增举债、不增发新股的最大增速：$\text{SGR} = \frac{\text{ROE}\times b}{1 - \text{ROE}\times b}$（Prufrock 例题：`13.69%`）。
  - [ ] 记住企业增长的四大决定因素（S34）：**净利润率（Profit margin）**、**总资产周转率（Total asset turnover）**、**财务杠杆（Financial leverage）**、**股利政策（Dividend policy）**。
- [ ] **3-5 报表应用、基准比较与分析局限（S36–S38）**：
  - [ ] **基准比较（Benchmarking）**：**时间趋势分析（Time-Trend Analysis，纵向对比）** vs. **同业群体分析（Peer Group Analysis，横向对比，常用美国标准行业代码 SIC / 北美行业分类系统 NAICS）**。
  - [ ] 背熟**财务分析的 6 大局限（Problems with Financial Analysis, S38）**：**多元化企业集团（Conglomerates，缺乏可比公司）**、**跨国竞争对手（Global competitors）**、**会计方法差异（Different accounting procedures）**、**财年截止日不同（Different fiscal year ends）**、**资本结构不同（Different capital structures）**、**季节性波动与一次性事件（Seasonal variations & one-time events）**。
- [ ] 完成**章末快问快答（Quick Quiz, S40）**。

---

### Chapter 04：估值导论：货币时间价值（Introduction to Valuation: The Time Value of Money）[B 级 · S1–S60]
- [ ] **4-1 终值与复利（S4–S28, Fig 4.1–4.2）**：
  - [ ] 理解时间轴约定（S6, S31）：刻度位于**每期期末**（`0 = 今天`, `1 = 第 1 期末`）；`+CF = 现金流入`, `−CF = 现金流出`。
  - [ ] 区分**单利（Simple interest）**与**复利（Compound interest，即「利滚利」interest on interest）**。
  - [ ] 公式：$\text{FV}_t = \text{PV}(1+r)^t$（同样适用于一般复利增长率问题，如 S24 销量年增 15%）。
  - [ ] 关系规律：给定 $r$，$t \uparrow \implies \text{FV} \uparrow$；给定 $t$，$r \uparrow \implies \text{FV} \uparrow$。
- [ ] **4-2 现值与折现（S29–S42, Fig 4.3）**：
  - [ ] 公式：$\text{PV} = \frac{\text{FV}_t}{(1+r)^t}$（**折现 Discounting** 是**复利 Compounding** 的逆运算）。
  - [ ] 关系规律：给定 $r$，$t \uparrow \implies \text{PV} \downarrow$；给定 $t$，$r \uparrow \implies \text{PV} \downarrow$。
- [ ] **4-3 反求利率 $r$ 与期数 $t$（S43–S55, Table 4.4）**：
  - [ ] 反求隐含利率：$r = (\text{FV}/\text{PV})^{1/t} - 1$。
  - [ ] 反求期数：$t = \frac{\ln(\text{FV}/\text{PV})}{\ln(1+r)}$。
- [ ] **TI BA II+ 计算器与 Excel 基本功（S13–S17, S21–S22）**：
  - [ ] 计算器必查设置：`P/Y = 1`、`C/Y = 1`、**`END`（期末）模式**、每题前按 `2nd CLR TVM` 清零、PV 与 FV 必须一正一负、5% 输入 `5`（Excel 输入 `.05`）。
- [ ] 独立完成**章末快问快答 1–4（Quick Quiz 1–4, S28, S42, S48, S52；答案见 S56–S60）**。

---

### Chapter 05：折现现金流估值（Discounted Cash Flow Valuation）[S 级 · S1–S88]
- [ ] **5.1 多期不等额现金流（S4–S26, S78–S87）**：
  - [ ] 熟练画时间轴逐笔复利求终值 FV（例题 5.1、5.2、3 / Examples 5.1, 5.2, 3）及逐笔折现求现值 PV（例题 5.3 / Example 5.3）。
  - [ ] 熟练处理**递延年金（Deferred Annuity）**——S23–S24 退休金例题：第 40–44 年每年收 \$25,000 → `CF0=0`, `C01=0, F01=39`, `C02=25000, F02=5`。
  - [ ] 掌握 TI BA II+ `CF`（现金流）工作表（注意：`CF` 键只能直接算 **PV / NPV**；若要算多期现金流的终值 FV，需先算总 PV 再用 TVM 键复利到期末，见 S87！）。
- [ ] **5.2 年金与永续年金（S28–S57, Table 5.2）**：
  - [ ] 区分**普通年金（Ordinary Annuity：期末收付，`END` 模式，Excel 末位参数填 `0`）** vs. **先付年金（Annuity Due：期初收付，`BGN` 模式，Excel 末位参数填 `1`，价值等于普通年金 $\times (1+r)$）**。
  - [ ] 熟练计算 4 类题型（求现值 PV、求每期金额 PMT、求期数 N、求利率 Rate）及综合应用题——**S37–S38 购房贷款（Buying a House，含过户费 Closing costs 与首付计算）**、**S36 抽奖年金（Sweepstakes）**、**S42 信用卡还款期数**。
  - [ ] **永续年金（Perpetuity）**：$\text{PV} = \text{PMT}/r$（注意期利率必须与支付频率一致，如 S54、S57 季度优先股例题）。
  - [ ] **铁律（S50, S56）**：算完先付年金必须立刻按 `2nd BGN 2nd SET` **切回 `END` 模式**！
- [ ] **5.3 利率比较：名义年利率 APR vs. 有效年利率 EAR（S58–S72）— 极高频考点！**：
  - [ ] **名义年利率（Annual Percentage Rate, APR，法定报价利率）**：$\text{APR} = \text{Periodic rate} \times m$（期利率 × 年复利次数 $m$）；**有效年利率（Effective Annual Rate, EAR）**——真实年化利率，**比较不同复利频率方案的唯一标准！**
  - [ ] 正推：$\text{EAR} = \left(1 + \frac{\text{APR}}{m}\right)^m - 1$；反推：$\text{APR} = m\left[(1+\text{EAR})^{1/m} - 1\right]$（S60, S67）。
  - [ ] 熟练使用 TI BA II+ **`2nd ICONV`**（利率转换：`NOM` 名义 / `EFF` 有效 / `C/Y` 年复利次数）及 Excel `=EFFECT` / `=NOMINAL`。
  - [ ] **匹配原则（S59, S64）**：月付必须配月利率、日复利配日利率；**绝不能**把「按月复利的 APR」直接除以 2 当作半年利率（S64）！
- [ ] **5.4 贷款类型与等额摊销表（S73–S76）**：
  - [ ] **纯贴现贷款（Pure Discount Loans）**：如美国短期国库券（T-bills），期间不付利息，到期一次还本。
  - [ ] **等额本息摊销贷款（Amortized Loan with Fixed Payment, S74–S75）**：会手工编制 4 期摊销表：
    - 当期支付利息 `Interest Paid = Beginning Balance × r`（期初余额 × 期利率）
    - 当期偿还本金 `Principal Paid = Total Payment (PMT) − Interest Paid`（总还款额 − 当期利息）
    - 期末余额 `Ending Balance = Beginning Balance − Principal Paid`（最后一期余额清零）。
- [ ] 核对**章末快问快答第 1–6 部分（Quick Quiz Parts 1–6, S25, S39–S40, S45–S48, S55–S57, S72, S76）**。

---

### Chapter 06：利率与债券估值（Interest Rates and Bond Valuation）[S 级 · S1–S59]
- [ ] **6.1 债券定价与到期收益率 YTM（S4–S29, Table 6.1）**：
  - [ ] 掌握债券核心要素：**面值（Par value，默认 \$1,000）**、**票面利率（Coupon rate）**、**每期票息（Coupon payment）**、**到期期限（Maturity）**、**到期收益率（Yield to Maturity, YTM，按 APR 报价，发行时通常等于票面利率）**。
  - [ ] 定价公式：$\text{Bond Value} = C\left[\frac{1-1/(1+\text{YTM})^t}{\text{YTM}}\right] + \frac{F}{(1+\text{YTM})^t}$。
  - [ ] **半年付息债券（Semiannual Bonds, S18–S20 Example 6.1；S26–S27）**：每期票息 $C/2$、每期折现率 $\text{YTM}/2$、总期数 $2t$；**反求 YTM 时算出的是半年收益率，必须 $\times 2$ 才得年化 YTM！**
  - [ ] 溢价 / 平价 / 折价与利率反向关系（S15–S17）：票面利率 `CR = YTM → 平价债（Par）`；`CR < YTM → 折价债（Discount）`；`CR > YTM → 溢价债（Premium）`；随到期临近价格向面值收敛（S17）。
  - [ ] **`★老师加页` 利率风险两大构成（S21–S23, Fig 6.2）**：
    - [ ] **价格风险（Price Risk）**：**到期期限越长**、**票面利率越低** → **久期（Duration）越长** → 债券价格对利率变化越敏感。
    - [ ] **再投资利率风险（Reinvestment Rate Risk）**：**票面利率越高**（或含可赎回条款 Callable）→ 期间收回的现金流越多 → 再投资利率下降时的风险越大！
- [ ] **6.2 债券条款与分类（S30–S34）**：
  - [ ] **债务 vs. 股权对比表（Debt vs. Equity, S30）**：所有权、投票权、利息可税前抵扣 vs. 股利不可抵税、违约追索权与破产。
  - [ ] **债券契约（Bond Indenture，又称信托契约 "Deed of Trust", S31）**：**偿债基金（Sinking fund）**、**赎回条款（Call provisions，含延迟赎回 Deferred call 与赎回溢价 Call premium）**、**保护性条款（Protective covenants）**。
  - [ ] **债券分类（S32）**：**记名债券（Registered）vs. 不记名债券（Bearer）**；担保品分类：**金融证券质押（Collateral）**、**不动产抵押（Mortgage）**、**无担保长期信用债（Debentures）**、**中期票据（Notes，无担保且原期限 < 10 年）**。
  - [ ] **`★老师加页` 优先债 vs. 次级债（Senior Debt vs. Subordinated Debt, S33）**：破产清算时的受偿顺序——优先债（Senior）必须先全额受偿，之后才偿付次级债（Subordinated）。
  - [ ] **比较票面利率高低（S34 经典考题）**：其他条件相同时，风险更高或条款对持有人不利的债券票面利率更高 → 无担保信用债（Debenture，高于有担保债 Secured）、次级债（Subordinated，高于优先债 Senior）、无偿债基金（高于有 Sinking fund）、可赎回债券（Callable，高于不可赎回债 Non-callable）。
- [ ] **6.3 债券信用评级（S35–S36）**：分清**投资级（Investment Quality：穆迪 Moody's `Aaa–Baa` / 标普 S&P `AAA–BBB`）**与**投机级 / 垃圾债（Speculative / Junk：`Ba/BB` 及以下，`D` 为违约 Default）**。
- [ ] **6.4 特殊债券类型（S37–S42）**：
  - [ ] **市政债券（Municipal Bonds，免联邦所得税）vs. 应税债券（Taxable Bonds, Example 6.4, S39 必会计算！）**：应税债税后收益率 $= r_{\text{taxable}}(1-t)$，无差别税率 $t^* = 1 - \frac{r_{\text{muni}}}{r_{\text{taxable}}}$。
  - [ ] **美国国债（Treasury Securities, S38）**：短期国库券 **T-bills**（纯贴现，≤ 1 年）、中期国债 **T-notes**（定期付息，1–10 年）、长期国债 **T-bonds**（定期付息，> 10 年）。
  - [ ] **零息债券（Zero Coupon Bonds, S40）**：期间不付息，价格不可能高于面值；**浮动利率债券（Floating Rate Bonds, S41）**：价格风险更小，常设利率上下限**利率领子（Collar = 上限 Ceiling + 下限 Floor）**；**可转换债券与可回售债券（Convertible & Put Bonds, S42）**：条款利好持有人 → 要求收益率与票息更低。
- [ ] **6.5 债券市场与报价（S43–S51）**：
  - [ ] 主要在**场外电子市场（OTC）**交易；会读**美国国债报价表（Treasury Quotes, Fig 6.3, S46–S49）**：**买价（Bid，交易商买入价）**、**卖价（Ask，交易商卖出价）**、**买卖价差（Bid-Ask spread）**、**卖出收益率（Asked yield）**。
  - [ ] **`★老师加页` 债券报价规则（S50–S51）**：债券按面值百分比报价（报价 `95` = 面值的 95%）；区分**净价 / 报价（Quoted / "Clean" Price，不含应计利息）** vs. **全价 / 发票价（Invoice / "Dirty" / "Full" Price，实际支付价 = 净价 Clean Price + 应计利息 Accrued Interest）**。
- [ ] **6.6 通胀与费雪效应（Fisher Effect, S52–S54, Example 6.6）**：
  - [ ] 精确式：$(1+R) = (1+r)(1+h)$；近似式：$R \approx r + h$（利率和通胀较高时两者差异显著，例：$18.80\%$ vs. $18\%$）。
- [ ] **6.7 利率期限结构与收益率决定因素（S55–S58, Fig 6.6A/B）**：
  - [ ] **收益率曲线（Yield Curve）**：**正常向上倾斜（Normal，长期利率 > 短期利率）** vs. **倒挂向下倾斜（Inverted，长期利率 < 短期利率）**；由**实际利率（Real rate）+ 通胀溢价（Inflation premium）+ 利率风险溢价（Interest rate risk premium）**构成。
  - [ ] 其余影响收益率的溢价（S58）：**违约风险溢价（Default risk premium）**、**税收溢价（Taxability premium）**、**流动性溢价（Liquidity premium）**、**期限溢价（Maturity premium）**。
- [ ] 完成**章末快问快答（Quick Quiz, S59）**。

---

### Chapter 07：股权市场与股票估值（Equity Markets and Stock Valuation）[S 级 · S1–S52]
- [ ] **7.1 普通股估值模型（S4–S39, Table 7.2）— 必考大题！**：
  - [ ] 底层原理：股票价格 = 未来全部预期股利的现值 $\hat{P}_0 = \sum_{t=1}^{\infty}\frac{D_t}{(1+R)^t}$（Moore Oil 1/2/3 期例题证明投资者持有期长短不影响今日估值，S5–S11）。
  - [ ] **情形一：零增长模型（Zero Growth, S13）**：$P_0 = D/R$（注意：季度股利必须配季度折现率！）。
  - [ ] **情形二：固定增长模型 / 戈登增长模型（Constant Growth / Gordon Growth Model, S14–S24）**：
    - [ ] 死盯题干关键词：**`just paid`（刚刚派发）** = $D_0$（必须先乘 $(1+g)$）；**`expected to pay next year`（预计明年派发）** = $D_1$（直接代入）。
    - [ ] $P_0 = \frac{D_0(1+g)}{R-g} = \frac{D_1}{R-g}$；未来第 $t$ 年股价 $P_t = \frac{D_{t+1}}{R-g}$（**Example 7.3, S21–S23**：股价按同样速度 $g$ 增长）。
    - [ ] 熟背 **6 条适用条件（S24）**，尤其 **$R > g$** 与收益率拆分：$R = \frac{D_1}{P_0} + g$（即**股利收益率 Dividend Yield** + **资本利得率 Capital Gains Yield**）。
  - [ ] **情形三：非固定 / 超常增长模型（Nonconstant / Supernormal Growth, S25–S29）— 大题头号考点！**：
    - [ ] 步骤：① 算出非固定增长阶段每年股利 $D_1, \dots, D_t$ 及**进入稳定增长的第一期股利 $D_{t+1}$**；② 在稳定增长**前一年末**算终值股价 $P_t = \frac{D_{t+1}}{R-g}$；③ 将 $D_1,\dots,D_t$ 和 $P_t$ 全部折现回 $t=0$（重算 S25–S29 例题：$P_2=\$9.66,\ P_0=\$8.67$）。
  - [ ] **反求必要报酬率 $R$（S31–S34, Quick Quiz Part 2, S51）**：$R = \frac{D_1}{P_0} + g$，会分别拆出**股利收益率（Dividend yield）**与**资本利得率（Capital gains yield）**。
  - [ ] **倍数 / 可比公司估值（S35–S36, Table 7.2 V）**：
    - [ ] 市盈率倍数：$P_t = \text{Benchmark PE} \times \text{EPS}_t$（基准市盈率 × 每股收益，Inactivision 例题）。
    - [ ] 市销率倍数：$P_t = \text{Benchmark P/S} \times \text{Sales per share}_t$（基准市销率 × 每股销售额，**盈利为负时特别有用！**）。
- [ ] **7.2 普通股与优先股特征（S40–S43）**：
  - [ ] **普通股（Common Stock, S40–S41）**：选举董事——**累积投票制（Cumulative voting，利好中小股东）** vs. **直线投票制（Straight voting）**、**分期改选董事会（Staggered / Classified board）**、**委托投票（Proxy voting）**；AB 股分类（创始人股 Founders' shares）；按比例分红与清算残值索取权；**优先认股权（Preemptive right）**。
  - [ ] **股利与税务特征（S42）**：宣告前不是公司负债，不分红不会破产；**公司支付股利不可抵税**；个人按普通所得征税；**`★老师加页` 公司间股利至少 70% 免税**（当持股比例 < 20% 时可扣除所获股利的 70%）。
  - [ ] **优先股（Preferred Stock, S43）**：分红优先于普通股；非负债，可无限期递延；多为**累积优先股（Cumulative，欠发股利必须在发普通股股利前补齐）**；通常**无投票权**。
- [ ] **7.3 股票市场结构（S44–S50）**：
  - [ ] **一级市场（Primary）vs. 二级市场（Secondary）**；**做市商（Dealer：持有库存、随时买卖，像二手车商）** vs. **经纪商（Broker：撮合买卖双方，像房产中介）**。
  - [ ] **纽约证券交易所（NYSE, S45–S46）**：**指定做市商（DMMs, Designated Market Makers，原称专家席位 specialists，每只股票 1 名 DMM）**、场内经纪人（Floor brokers）、补充流动性提供者（SLPs, Supplemental Liquidity Providers）、场内交易人群（"the crowd"）。
  - [ ] **纳斯达克市场（Nasdaq, S47–S48）**：计算机报价、多做市商、科技股为主、**电子通信网络（ECNs）**；记住 **3 个行情信息层级**：Level 1（中位报价）、Level 2（查看全部报价，面向经纪商 brokers 与做市商 dealers）、Level 3（查看且更新报价，仅限做市商 dealers）。
  - [ ] 会读股票行情表（S49 哈雷戴维森 Harley-Davidson, 股票代码 HOG）。
- [ ] 完成**章末快问快答第 1、2 部分（Quick Quiz Part 1 & Part 2, S30, S51–S52）**。

---

### Chapter 08：净现值与其他投资准则（Net Present Value and Other Investment Criteria）[S 级 · S1–S69]
- [ ] **8.1 净现值 NPV（S5–S15, S63）**：
  - [ ] 检验好准则的 5 问（S5）：是否考虑全部现金流（CF）？是否考虑货币时间价值（TVM）？是否调整风险？能否排序？能否反映公司价值增量？
  - [ ] $\text{NPV} = \sum_{t=0}^{n}\frac{CF_t}{(1+R)^t}$；规则：**$\text{NPV} > 0$ 接受**；**主导方法，任何冲突一律以 NPV 为准！**
  - [ ] 掌握 TI BA II+ `CF → NPV` 按键（S11）与 **Excel 陷阱（S12）**：`=NPV(rate, CF1:CFn) + CF0`（Excel 的 `NPV` 函数必须从第 1 年 `CF1` 开始选，再在括号外加 `CF0`！）。
- [ ] **8.2 回收期（Payback Period, S16–S19, S65）**：
  - [ ] 会用累计现金流算回收期（S17 主例题：$2 + 31,080/91,080 = 2.34$ 年）；规则：短于预设期限接受。
  - [ ] 优缺点（S19）：优点（易懂、偏向流动性、照顾远期不确定性）；缺点（忽略货币时间价值 TVM、截止期主观、忽略回收期后现金流、不利于长期研发项目——本质上**问错了问题 Asks the wrong question!**）。
- [ ] **8.3 平均会计收益率（Average Accounting Return, AAR, S20–S23, S66）**：
  - [ ] $\text{AAR} = \frac{\text{Average Net Income}}{\text{Average Book Value}}$（平均净利润 ÷ 平均账面价值；主例题：$\$15,340 / \$72,000 = 21.31\%$）；规则：大于目标值接受。
  - [ ] 缺点（S23）：不是真实收益率、忽略货币时间价值 TVM、基准主观、用的是**会计净利润与账面价值**而非现金流与市值。
- [ ] **8.4 内部收益率 IRR 与修正内部收益率 MIRR（S24–S56, S64）— 核心重难点！**：
  - [ ] **内部收益率（Internal Rate of Return, IRR）**定义：使 $\text{NPV}=0$ 的折现率；规则：常规独立项目 $\text{IRR} > R$ 接受（主例题：`16.13% > 12%`）。
  - [ ] 理解**再投资利率假设（Reinvestment Rate Assumption, S43）**：IRR 隐含按 IRR 再投资（不现实），NPV 按资本成本 WACC 再投资（更合理）。
  - [ ] **IRR 失效的两大情形（必背 + 必会画/读净现值曲线 NPV Profile！）**：
    - [ ] **非常规现金流（Nonconventional Cash Flows：符号变化超过 1 次，S37–S41）**：根据**笛卡尔符号法则（Descartes' Rule of Signs）**，每次变号最多对应 1 个实根 → **多个 IRR（Multiple IRRs）**——例：`-90k, +132k, +100k, -150k` 有两个 IRR：`10.11%` 和 `42.66%`，必须看 NPV：`15%` 时 $\text{NPV}=\$1,769.54 > 0 \implies$ 接受（Accept）！
    - [ ] **互斥项目（Mutually Exclusive Projects, S42–S47）**：因**规模差异（Size / Scale）**或**现金流时间差异（Timing）**，NPV 曲线在**交叉点利率（Crossover Point）**相交（S44–S45 例题：A 与 B 交叉点为 `11.8%`，10% 时 A 的 NPV 更高但 B 的 IRR 更高 → **永远选 NPV 更高的 A！**）。
  - [ ] **修正内部收益率（MIRR）三种计算方法（S48–S56，用 `-60, +155, -100`、`R=20%` 练熟！）**：
    - [ ] **方法 1 — 折现法（Discounting Approach, S49）**：把未来负现金流折现并入 $CF_0$（`-129.444, +155, 0`）→ 求 IRR = `19.74%`。
    - [ ] **方法 2 — 再投资法（Reinvestment Approach, S50）**：把 $CF_0$ 以外**全部**现金流复利到期末（`-60, 0, +86`）→ 求 IRR = `19.72%`。
    - [ ] **方法 3 — 组合法（Combination Approach = Excel `=MIRR(Range, FR, RR)`, S51–S55）**：全部流出折现到 $t=0$ 得 `PV outflows = -129.444`，全部流入复利到期末得 `TV inflows = 186`，解 $\text{MIRR} = (186/129.444)^{1/2} - 1 = 19.87\%$。
- [ ] **8.5 获利指数（Profitability Index, PI, S57–S60, S67）**：
  - [ ] $\text{PI} = \frac{\text{PV(Cash Inflows)}}{|CF_0|}$（未来现金流入现值 ÷ 期初投资绝对值）；规则：**$\text{PI} > 1.0$ 接受**。
  - [ ] 适用于**资本配给（Capital rationing，资金有限时选高性价比项目）**；但**不能用于互斥项目排序**（S60 例题：A 的 `PI=1.50` 更高但 `NPV=$5,000` < B 的 `NPV=$25,000`）。
- [ ] **8.6 实务总结与速测（S61–S69）**：背熟 S62 方法汇总表；独立重算**章末快问快答（Quick Quiz, S68–S69）**——回收期 `Payback = 4 yrs`, `NPV = -$2,758.72`, `IRR = 7.93%` → 拒绝（Reject）。

---

### Chapter 10：资本市场历史启示（Some Lessons from Capital Market History）[A 级 · S1–S42]
- [ ] **10.1 美元收益与百分比收益（S4–S7）**：
  - [ ] 两大核心启示（S4）：承担风险有回报；潜在回报越高，风险越大。
  - [ ] 股利收益率 $\text{DY} = \frac{D_{t+1}}{P_t}$，资本利得率 $\text{CGY} = \frac{P_{t+1}-P_t}{P_t}$，总百分比收益率 $\%\text{Return} = \text{DY} + \text{CGY} = \frac{D_{t+1} + P_{t+1} - P_t}{P_t}$。
- [ ] **10.2–10.3 历史数据与第一课（S8–S16, Tables 10.2–10.3）**：
  - [ ] 熟悉美国 1926–2020 年各类资产收益与风险排序（高 → 低）：**小盘股（Small stocks：`16.2%`，标准差 SD `31.3%`）** > **大盘股（Large stocks：`12.2%`，标准差 SD `19.7%`）** > **长期公司债（L/T Corporate bonds：`6.5%`）** > **长期国债（L/T Gov bonds：`6.1%`）** > **短期国库券（T-bills：`3.3%`，视作无风险利率 $R_f$）** > **通胀率（Inflation：`2.9%`）**。
  - [ ] **风险溢价（Risk Premium）**：$\text{Risk Premium} = \text{Asset Return} - R_f$（资产收益率 − 无风险利率，短期国库券 T-bills 的风险溢价按定义为 `0`）。
- [ ] **10.4 收益波动性与第二课（S17–S28, Fig 10.10–10.11）**：
  - [ ] **历史样本方差（分母为 $T - 1$！）**：$\text{VAR}(R) = \frac{\sum_{i=1}^{T}(R_i - \bar{R})^2}{T - 1}$，标准差 $\text{SD}(R) = \sqrt{\text{VAR}(R)}$（重算 S20 表格例题：均值 `Avg=11.88%`, 方差 `Var=856.90`, 标准差 `SD=29.27%`）。
  - [ ] **正态分布（Normal Distribution, Fig 10.11, S24–S25）**：由均值和方差完全刻画；记住 **68% ($\pm 1\sigma$) / 95% ($\pm 2\sigma$) / >99% ($\pm 3\sigma$)** 概率区间；了解极端单日暴跌与 2008 年金融危机事实（S26–S28）。
- [ ] **10.5 算术平均 vs. 几何平均（S29–S34, Eq 10.4, Table 10.4）— 必考！**：
  - [ ] **算术平均收益率（Arithmetic average，单期平均收益，长期过于乐观）** vs. **几何平均收益率（Geometric average，复利年均收益，短期过于悲观）**：
    - $\text{Geometric avg} = [(1+R_1)(1+R_2)\cdots(1+R_T)]^{1/T} - 1$（重算 Example 10.4, S31–S32：`8.26%`，也可用计算器 `N=5, PV=-1, PMT=0, FV=1.4870 → CPT I/Y`）。
  - [ ] 关系：**几何平均 < 算术平均（Geometric < Arithmetic）**——除非每期收益率完全相等。
  - [ ] **投资期限选用规则（S34 高频选择/简答！）**：**≤ 15–20 年用算术平均（Arithmetic）**；**20–40 年取折中**；**40+ 年用几何平均（Geometric）**。
- [ ] **10.6 资本市场有效性（有效市场假说 EMH, S35–S42, Fig 10.14）— 必考概念！**：
  - [ ] 股价反应图（Fig 10.14, S36）：区分**有效市场反应（Efficient market reaction，瞬间一步到位）**、**滞后反应（Delayed reaction，消息后缓升）**、**过度反应与回调（Overreaction and correction，先过头再回落）**。
  - [ ] **有效市场假说三种形态（EMH, S37–S41 同心圆）**：
    - [ ] **弱式有效（Weak Form，含全部历史价量）** → **技术分析（Technical analysis）**无效（实证：市场大体满足弱式有效）。
    - [ ] **半强式有效（Semistrong Form，含全部公开信息）** → **基本面分析（Fundamental analysis）**无效。
    - [ ] **强式有效（Strong Form，含公开与内幕信息）** → **内幕信息（Inside information）**无效（实证：市场**不满足**强式有效）。
  - [ ] **有效市场常见误区（S35, S42）**：EMH **不意味着**不能赚钱，也**不保护**不分散投资的人；它意味着平均只能获得与所承担风险相匹配的正常回报，不存在可系统套利的定价偏差。

---

### Chapter 11：风险与收益、资本市场线与 CAPM（Risk and Return）[S 级 · S1–S49]
- [ ] **11.1 情景概率型期望收益与方差（S4–S8）**：
  - [ ] $E(R) = \sum_{i=1}^n p_i R_i$；$\sigma^2 = \sum_{i=1}^n p_i [R_i - E(R)]^2$；$\sigma = \sqrt{\sigma^2}$（**注意：概率分布型方差直接乘概率 $p_i$，不除以 $n-1$！**）。
  - [ ] 重算股票 A（Stock A：`11.25%`）与股票 B（Stock B：`12.50%`, 方差 `Var=0.020625`, 标准差 `SD=14.4%`）。
- [ ] **11.2 投资组合收益与风险（S9–S15）**：
  - [ ] **组合期望收益**：方法一 $E(R_P) = \sum w_j E(R_j)$（S10–S11）；方法二 先算各经济情景组合收益 $R_{P,i} = \sum w_j R_{j,i}$，再用概率加权（S12）。
  - [ ] **核心概念（S13）**：组合标准差**不是**各资产标准差的加权平均（否则分散化无效！）。
  - [ ] 会用「情景法」算组合方差与标准差（S14–S15：`Var=0.0057326`, `SD=7.6%`）。
- [ ] **11.3–11.4 公告、意外与两类风险（S16–S19）**：
  - [ ] $R = E(R) + U = E(R) + m + \varepsilon$；只有**意外部分（Surprise, $U$）**才会引起股价变动。
  - [ ] **系统性风险（Systematic Risk, $m$：市场/不可分散风险，如 GDP、通胀、利率）** vs. **非系统性风险（Unsystematic Risk, $\varepsilon$：公司特有/可分散风险，如罢工、零部件短缺）**。
- [ ] **11.5 分散化原理（S20–S24, Table 11.7 & Fig 11.1）**：
  - [ ] **分散化原理（Principle of Diversification）**：可大幅降低风险而不等比例牺牲期望收益。
  - [ ] 记关键数据（S21–S23）：单股平均标准差 `49.24%` → 10 股 `23.93%` → 约 **40 股**后下降极缓 → 下限约 **`19.2%`（~20%，即市场不可分散风险 $S_M$）**；充分分散可消除单股约**一半**的总风险。
  - [ ] 总风险（独立风险 Total / Stand-Alone Risk，用 $\sigma$ 衡量）= 系统性风险（Systematic Risk）+ 非系统性风险（Unsystematic Risk）；充分分散组合的总风险 ≈ 系统性风险。
- [ ] **11.6 系统性风险原则与贝塔 $\beta$（S25–S31, Table 11.8）**：
  - [ ] **系统性风险原则（Systematic Risk Principle, S25 必背！）**：资产的预期 / 必要报酬率**只取决于系统性风险**，承担可分散风险没有任何回报！
  - [ ] **贝塔系数（Beta, $\beta_j$）**：衡量单资产对充分分散组合风险的边际贡献（相对市场的波动率），$\beta_j = \frac{\text{Cov}(R_j, R_m)}{\sigma_m^2}$；市场组合 $\beta_M = 1.0$，短期国库券（T-Bill）$\beta = 0$。
  - [ ] **组合贝塔（S30）**：$\beta_P = \sum w_j \beta_j$（**可直接加权平均！**）。
  - [ ] 吃透**章末快问快答（Quick Quiz, S31）**：证券 C（`SD 20%, β 1.25`）vs. 证券 K（`SD 30%, β 0.95`）→ K 总风险更大，C 系统性风险更大且预期收益更高！
- [ ] **`★老师加页` 组合理论、协方差与资本市场线 CML（S38–S44）— 重点加餐！**：
  - [ ] **两资产组合方差与协方差公式（S38–S41）**：
    - $\text{Var}(R_P) = w_A^2\text{Var}(R_A) + w_B^2\text{Var}(R_B) + 2w_Aw_B\text{Cov}(R_A, R_B)$
    - $\text{Cov}(R_A, R_B) = \sum_{i=1}^N p_i(R_{A,i}-E(R_A))(R_{B,i}-E(R_B)) = \rho_{AB}\sigma_A\sigma_B$
    - 相关系数：$\rho(X,Y) = \frac{\text{Cov}(X,Y)}{\sigma_X\sigma_Y}$
  - [ ] **无风险资产 + 风险组合（S40, S42–S44）**：无风险资产 $\sigma_f = 0$，与任何风险资产的协方差与相关系数均为 $0$ → 组合标准差退化为线性 $\sigma_A = (1-w)\sigma_p$。
  - [ ] **有效前沿（Efficient Frontier）、切点组合（Tangency Portfolio）与资本市场线（Capital Market Line, CML, S42–S44）**：
    - $\text{CML}: E(R_A) = R_f + \sigma_A\frac{E(R_p) - R_f}{\sigma_p}$。
    - **必会辨析资本市场线（CML）vs. 证券市场线（SML）**：CML 横轴为总风险 **$\sigma$**，只适用于**均值-方差有效组合**；SML 横轴为系统性风险 **$\beta$**，适用于**一切单个证券与组合**。
- [ ] **11.7–11.8 证券市场线 SML 与资本资产定价模型 CAPM（S32–S37, S45–S49, Fig 11.4）**：
  - [ ] **报酬风险比（Reward-to-Risk Ratio）** $= \frac{E(R_j) - R_f}{\beta_j}$；均衡时所有资产该比率相等且等于市场风险溢价 $E(R_M) - R_f$（SML 斜率）。
  - [ ] **CAPM 公式**：$E(R_j) = R_f + [E(R_M) - R_f]\beta_j$；会解释三大组成部分（S47：$R_f$ 纯货币时间价值、$RP_M$ 单位系统风险报酬、$\beta_j$ 系统风险数量）。
  - [ ] **高估 / 低估判定（S46 SML 例题必考！）**：
    - 若预期收益 $E(R)$ > CAPM 必要报酬率（Required Return），点在 SML **上方** → **被低估（Undervalued）**，如股票 A：`14% > 13.4%`。
    - 若预期收益 $E(R)$ < CAPM 必要报酬率（Required Return），点在 SML **下方** → **被高估（Overvalued）**，如股票 B：`10% < 11.1%`。
- [ ] 完成**章末快问快答（Quick Quiz, S48–S49）**。

---

## 三、核心公式 + 计算器 / Excel 速查自测表

| 状态 | 章节 | 考点 | 课件原版公式 | TI BA II+ / Excel 提示 |
| :---: | :---: | :--- | :--- | :--- |
| [ ] | Ch.02 | **自由现金流恒等式（CFFA）** | $\text{CFFA} = \text{OCF}-\text{NCS}-\Delta\text{NWC} = \text{CF/CR}+\text{CF/SH}$ | 经营现金流 $\text{OCF}=\text{EBIT}+\text{Dep}-\text{Tax}$ |
| [ ] | Ch.03 | **杜邦恒等式（DuPont）** | $\text{ROE} = \text{PM}\times\text{TAT}\times\text{EM}$ | 权益乘数 $\text{EM} = \text{TA}/\text{TE} = 1 + D/E$ |
| [ ] | Ch.03 | **内部 / 可持续增长率（IGR / SGR）** | $\text{IGR}=\frac{\text{ROA}\cdot b}{1-\text{ROA}\cdot b},\quad \text{SGR}=\frac{\text{ROE}\cdot b}{1-\text{ROE}\cdot b}$ | 留存比率 $b = (\text{NI}-\text{DIV})/\text{NI}$ |
| [ ] | Ch.03 | **企业价值（EV）** | $\text{EV} = \text{MV of Stock} + \text{BV of Liabilities} - \text{Cash}$ | 企业价值倍数 $\text{EBITDA Ratio} = \text{EV}/\text{EBITDA}$ |
| [ ] | Ch.04 | **单笔复利与反求** | $\text{FV}=\text{PV}(1+r)^t;\ r=(\frac{\text{FV}}{\text{PV}})^{1/t}-1;\ t=\frac{\ln(\text{FV}/\text{PV})}{\ln(1+r)}$ | `N, I/Y, PV, PMT=0, FV`；PV 与 FV 异号 |
| [ ] | Ch.05 | **普通 / 先付年金** | $\text{PV}=C\frac{1-(1+r)^{-t}}{r};\ \text{FV}=C\frac{(1+r)^t-1}{r}$ | 先付 $\times(1+r)$；`2nd BGN 2nd SET` 用完切回 `END` |
| [ ] | Ch.05 | **永续年金（Perpetuity）** | $\text{PV} = C / r$ | 支付频率须与期利率匹配 |
| [ ] | Ch.05 | **有效与名义利率（EAR / APR）** | $\text{EAR}=\left(1+\frac{\text{APR}}{m}\right)^m-1;\ \text{APR}=m[(1+\text{EAR})^{1/m}-1]$ | `2nd ICONV`；Excel `=EFFECT` / `=NOMINAL` |
| [ ] | Ch.06 | **债券定价** | $B = C\frac{1-(1+r)^{-N}}{r} + \frac{F}{(1+r)^N}$ | 半年付息：$C/2,\ r=\text{YTM}/2,\ N=2t$；求 YTM 别忘 $\times 2$ |
| [ ] | Ch.06 | **免税债无差别税率** | $r_{\text{taxable}}(1-t^*) = r_{\text{muni}}$ | 个人边际税率高于 $t^*$ 选免税市政债 |
| [ ] | Ch.06 | **费雪效应（Fisher Effect）** | $(1+R)=(1+r)(1+h)$（近似 $R \approx r+h$） | $R$ 名义利率，$r$ 实际利率，$h$ 预期通胀 |
| [ ] | Ch.07 | **股利增长模型（DGM）** | $P_0 = \frac{D_1}{R-g} = \frac{D_0(1+g)}{R-g};\quad R = \frac{D_1}{P_0}+g$ | $P_t = \frac{D_{t+1}}{R-g}$；必须满足 $R>g$ |
| [ ] | Ch.08 | **净现值 / 获利指数 / 平均会计收益率** | $\text{NPV}=\sum_{t=0}^n\frac{CF_t}{(1+R)^t};\ \text{PI}=\frac{\text{PV(Inflows)}}{|CF_0|};\ \text{AAR}=\frac{\text{Avg NI}}{\text{Avg BV}}$ | Excel `=NPV(r, CF1:CFn) + CF0` |
| [ ] | Ch.08 | **修正内部收益率（MIRR 组合法）** | $\text{MIRR} = \left(\frac{\text{TV of Inflows}}{|\text{PV of Outflows}|}\right)^{1/N} - 1$ | Excel `=MIRR(Range, FR, RR)` |
| [ ] | Ch.10 | **历史样本方差与几何平均** | $\sigma^2=\frac{\sum(R_i-\bar{R})^2}{T-1};\ R_G=[\prod(1+R_i)]^{1/T}-1$ | 历史样本方差分母为 **$T-1$** |
| [ ] | Ch.11 | **情景概率方差与协方差** | $\sigma^2=\sum p_i(R_i-E(R))^2;\ \text{Cov}=\sum p_i(R_{Ai}-\bar{R}_A)(R_{Bi}-\bar{R}_B)$ | 概率分布型**不除以 $n-1$** |
| [ ] | Ch.11 | **两资产组合方差** | $\sigma_P^2 = w_A^2\sigma_A^2 + w_B^2\sigma_B^2 + 2w_Aw_B\text{Cov}(R_A,R_B)$ | 协方差 $\text{Cov}=\rho_{AB}\sigma_A\sigma_B$ |
| [ ] | Ch.11 | **资本市场线 vs. CAPM / SML** | $\text{CML}: E(R_A)=R_f+\sigma_A\frac{E(R_p)-R_f}{\sigma_p}$<br>$\text{CAPM}: E(R_j)=R_f+[E(R_M)-R_f]\beta_j$ | $\beta_P = \sum w_j\beta_j$；点高于 SML 为被低估（Undervalued） |

---

## 四、课件原版勘误提醒（复习看 PPT 时别被坑！）

> [!WARNING]
> 本套 McGraw-Hill 第 11 版官方 PPT 中存在以下明确印刷笔误，复习对照时请直接按右列正确写法为准，避免怀疑自己算错：

| 课件位置 | 原 PPT 笔误内容 | 正确写法 / 解释 |
| :---: | :--- | :--- |
| **Ch.02 S31–32 / S36** | Dole Cola 表格标题误将净资本支出（NCS）表印成 `"Operating Cash Flow"`，S36 误印成 `"2014"` | S31 下表与 S32 上表算的是**净资本支出（Net Capital Spending, \$400）**；年份为 2022 |
| **Ch.03 S05** | Prufrock 2022 年总资产（Total Assets）印成 `$3,620` | 应为 **`$3,630`**（`708 + 2,922`，S14 已修正） |
| **Ch.04 S32, S34, S36, S40** | S32 印 `PV = FV/(1+r)^-t`；S40 右栏利率 `Rate=15%` 却印 `10 I/Y` | 应为 **`PV = FV × (1+r)^-t`**；S40 右栏应输入 **`15 I/Y`** |
| **Ch.05 S35, S44, S47, S48, S65, S71** | S35 印 `0 PV`；S44 印 `60 I/Y`；S65 印 `or 2.68%`；S71 印 `10.95 N` 且 PV/PMT 标签错位 | 分别应为 `0 FV`、`60 N`、**`12.68%`**、**`1095 N, 0 PMT, 15000 FV`**；S48 实际在求每期金额 `PMT` 而非月数 |
| **Ch.06 S13–14, S25, S27** | S13 标题印 `"Premium Bond"`（溢价债）实算折价债，S14 标题印 `"Discount Bond"`（折价债）实算溢价债；S25/S27 印 `CPT PV` | S13/S14 标题互反；S25/S27 反求收益率按键应为 **`CPT I/Y`** |
| **Ch.07 S28, S51** | S28 印 $P_1 = \sum_{t=3}^{\infty} \frac{D_t}{(1+R)^t}$；S51 印 `+ 0.5 = 13.4%` | 应为 $P_2 = \sum_{t=3}^{\infty} \frac{D_t}{(1+R)^{t-2}}$；S51 应为 **`+ 0.05`** |
| **Ch.08 S13, S28, S51** | S13 下式印 `t=0` 后再减 `CF0`；S28 `C00` 漏负号；S51 `MCF` 印 `-12.44444` | 应从 **`t=1`** 开始求和再减 `CF0`；`C00 = -165000`；S51 应为 **`-129.44444`**（与 S53–55 一致） |
| **Ch.11 S08, S37, S49** | S08 算股票 B（Stock B）方差却把均值栏印成 `11.25%`（实按 `12.50%` 算）；S37 分子印 $\sigma^2_{j,m}$；S49 印 $E(R_M - R_j)$ | 股票 B 均值应为 **`12.50%`**；$\beta_j$ 分子是协方差 $\text{Cov}(R_j, R_m)$；S49 应为 $E(R_M) - R_f$ |

---

## 五、考场 10 大高频丢分陷阱自检

- [ ] **陷阱 1（CFFA 折旧加减）**：算净资本支出 `NCS` 时忘记**加回折旧（Depreciation）**，即 $\text{End NFA} - \text{Beg NFA} + \text{Dep}$；算流向股东现金流 `CF/SH` 时误用了包含留存收益的总权益变动——应只用**普通股与资本公积（Common Stock & Paid-in Surplus）**的变动！
- [ ] **陷阱 2（计算器 `BGN` 模式）**：做完 Ch.05 先付年金后忘记切回**期末模式 `END`**，导致 Ch.06 债券和 Ch.08 资本预算题目全错。
- [ ] **陷阱 3（半年付息债券 YTM）**：算出半年收益率后忘记 **$\times 2$** 还原为年化到期收益率（YTM）；或未把票息和期数同步折半/翻倍。
- [ ] **陷阱 4（$D_0$ vs. $D_1$）**：看到 *"just paid"*（刚刚派发）忘记先乘 $(1+g)$；算两阶段增长时把 $P_t = \frac{D_{t+1}}{R-g}$ 错误折现了 $t+1$ 期——正确应折现 **$t$ 期**！
- [ ] **陷阱 5（Excel `NPV` 函数）**：直接把期初投资 `CF0` 放进 `=NPV(r, CF0:CFn)` 括号里——错！必须放括号外再加 `CF0`。
- [ ] **陷阱 6（互斥项目 / 非常规现金流）**：看到内部收益率（IRR）或获利指数（PI）更高就盲选——互斥项目与非常规现金流**永远以净现值（NPV）为准**。
- [ ] **陷阱 7（修正内部收益率 MIRR 三法混淆）**：分清方法 1 折现法（只折现未来流出）、方法 2 再投资法（$CF_0$ 以外全复利到期末）、方法 3 组合法（流出全折现 + 流入全复利 = Excel `=MIRR`）。
- [ ] **陷阱 8（历史方差 vs. 概率方差）**：Ch.10 历史样本方差分母是 **$T - 1$**；Ch.11 经济情景概率方差直接乘概率 $p_i$，**不减 1**。
- [ ] **陷阱 9（市场风险溢价 vs. 市场预期收益）**：题干给 *"market risk premium = 8%"*（市场风险溢价）时直接乘 $\beta$（不要再减 $R_f$）；给 *"expected market return = 13%"*（市场预期收益率）时才减 $R_f$。
- [ ] **陷阱 10（总风险 $\sigma$ vs. 系统性风险 $\beta$ / CML vs. SML）**：单只股票必要报酬率只看系统性风险 $\beta$（不看总风险 $\sigma$）；资本市场线（CML）只适用于有效组合，证券市场线（SML）适用于所有资产。

---

## 六、考前 3 轮冲刺打卡表

### 第一轮：逐章通关 + 课件例题重算（建议占 50% 时间）
- [ ] Day 1：Ch.01 + Ch.02（亲手重算 U.S. Corp 与 Dole Cola 的 CFFA）+ Ch.03（重算 Prufrock 杜邦分析与 IGR / SGR）
- [ ] Day 2：Ch.04 + Ch.05（过完所有 TI BA II+ 按键：TVM、CF、BGN/END、ICONV、4 期等额摊销表）
- [ ] Day 3：Ch.06（半年付息定价 / YTM、市政债无差别税率 $t^*$、费雪效应、老师加页）+ Ch.07（股利增长模型 DGM、两阶段增长、反求 $R$、倍数估值）
- [ ] Day 4：Ch.08（主例题全指标 + 非常规现金流 + 互斥项目交叉点 + **MIRR 三法**）
- [ ] Day 5：Ch.10（历史方差、几何平均、有效市场假说 EMH）+ Ch.11（组合期望与方差、**协方差与资本市场线 CML**、CAPM / SML 估值判断）

### 第二轮：专项大题突破 + 独立默写公式表（建议占 30% 时间）
- [ ] 不看答案重做全部 10 章**章末快问快答（Quick Quiz）**
- [ ] 专项刷透 5 大计算大题母题：**① CFFA + 杜邦分析与 SGR**、**② 摊销表 + 有效年利率 EAR**、**③ 半年付息债 + 两阶段股票估值**、**④ NPV / IRR / MIRR / PI 综合**、**⑤ 情景组合 + 协方差 / CML + CAPM / SML**
- [ ] 完整默写第三节公式表并逐条打勾

### 第三轮：限时模考 + 易错清零（建议占 20% 时间）
- [ ] 完成 1–2 套往年真题 / 作业综合模拟（严格计时，仅带考场允许工具）
- [ ] 考前最后 1 小时只复盘：**第四节课件勘误 + 第五节 10 大陷阱 + 老师加页知识点（★）**
