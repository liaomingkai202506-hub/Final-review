# 财务学原理 · 白话考点精讲与手算通关（Ch.01–08, 10, 11）

> 这份精讲专为**脱离 PPT 快速读懂并拿分**编写：每一章只讲「白话直觉 + 手算步骤 + 老师加页与考场陷阱」。遇到蓝色页码标签（如 `Ch.05 S21`）点一下即可弹出对应 PPT 要点。

---

## 一、全课程底层逻辑（3 分钟看懂这门课在干嘛）

整门课就干一件事：**给未来的钱算「今天值多少钱」**。
1. **财报地基（Ch.02–03）**：公司一年到底赚了多少**真金白银（企业自由现金流 CFFA）**？靠哪些比率判断公司健不健康？
2. **货币时间价值（Ch.04–05）**：今天的 100 块比明年的 100 块值钱——把未来的钱折回今天叫**现值（Present Value, PV）**，把今天的钱滚到未来叫**终值（Future Value, FV）**。
3. **债券与股票定价（Ch.06–07）**：债券价格 = 未来所有票息和面值的现值；股票价格 = 未来所有股利的现值。
4. **公司投资决策（Ch.08）**：花钱买机器或开新店值不值？算**净现值（Net Present Value, NPV）**，大于 0 就干！
5. **风险与折现率（Ch.10–11）**：上面折现用的利率 $R$ 从哪来？风险越高要求回报越高，用**资本资产定价模型（CAPM）**来算。

---

## 二、S 级抢分主战场（大题集中区，必须吃透）

### Chapter 05：折现现金流与年金（Discounted Cash Flow Valuation）`Ch.05 S1–S88`

**1. 普通年金 vs. 先付年金（Ordinary Annuity vs. Annuity Due）**
- **白话区别**：每个月**月底**收钱或还房贷叫**普通年金**；每个月**月初**就收钱或交房租叫**先付年金**。
- **核心公式**：
  $$\text{PV}_{\text{普通}} = C \times \frac{1 - (1+r)^{-t}}{r}, \qquad \text{PV}_{\text{先付}} = \text{PV}_{\text{普通}} \times (1+r)$$
- **计算器防翻车**：算先付年金要按 `2nd BGN → 2nd SET`，**算完立刻切回期末模式 `END`**，否则后面所有债券和 NPV 题目全算错！

**2. 永续年金（Perpetuity）与增长型永续年金（Growing Perpetuity）**
- 永远每年领固定金额 $C$：$\text{PV} = \frac{C}{r}$（常见于优先股估值）。
- 如果每年按固定比例 $g$ 永续增长：$\text{PV} = \frac{C_1}{r - g}$（必须满足 $r > g$，分子一定是**明年**的 $C_1$）。

**3. 名义年利率 APR vs. 有效年利率 EAR——必考选择与计算** `Ch.05 S56–S67`
- **白话理解**：银行说年利率 12%、按月计息，这是**名义年利率（APR = 12%）**；其实每月按 1% 利滚利，一年下来不止 12%，真实的年化回报叫**有效年利率（EAR）**：
  $$\text{EAR} = \left(1 + \frac{\text{APR}}{m}\right)^m - 1$$
- **口算例题**：APR = 12%、按月复利（$m=12$）→ $\text{EAR} = (1 + 0.01)^{12} - 1 = 12.68\%$。按日或按季度复利同理，**计息越频繁，EAR 越高**。
- **做题铁律**：现金流按月给，折现率就用**月利率**；现金流按半年给，就用**半年利率**，期数也跟着乘 2！

---

### Chapter 06：利率与债券估值（Interest Rates and Bond Valuation）`Ch.06 S1–S59`

**1. 债券怎么定价？（核心计算大题）**
- 买一张债券 = 未来定期领**每期票息 $C$**（普通年金）+ 到期领回**面值 $F$**（通常为 \$1,000）：
  $$B = C \times \frac{1 - (1+r)^{-N}}{r} + \frac{F}{(1+r)^N}$$
- **头号考点——半年付息债券（Semiannual Bond）**：美国公司债默认**半年付息一次**！做题先把三项参数改掉：
  - 每期票息 $C = \text{年票息} / 2$
  - 每期折现率 $r = \text{YTM} / 2$（到期收益率除以 2）
  - 总期数 $N = \text{年数} \times 2$
  - 用计算器反求完 `I/Y` 后，**千万别忘 $\times 2$ 还原成年化到期收益率（YTM）**！
- **溢价 / 折价秒判**：市场利率（YTM）和债券价格**永远反着走**。票面利率 > YTM → **溢价债（Premium，$B > 1000$）**；票面利率 < YTM → **折价债（Discount，$B < 1000$）**。

**2. `★老师加页` 必看重点** `Ch.06 S20–S35`
- **价格风险 / 利率风险（Price Risk / Interest Rate Risk）**：市场利率上涨，手里旧债跌价。**期限越长、票面利率越低（零息债最极端）**，久期越长，对利率越敏感、跌得越狠。
- **再投资风险（Reinvestment Rate Risk）**：刚好相反！**期限越短、票面利率越高**（或含可赎回条款 Callable），你不断收到大笔票息要重新投资，万一市场利率下跌就很吃亏。
- **百分比报价（Quoted Price）**：债券报价 `102.5` 代表面值的 `102.5%`，也就是 \$1,025；注意区分**净价（Clean Price，不含应计利息）**与**全价（Dirty Price = 净价 + 应计利息）**。
- **免税市政债（Municipal Bond）税率无差别点**：市政债利息免联邦税，比较时用 $r_{\text{taxable}}(1 - t) = r_{\text{muni}}$。个人边际税率高于临界值 $t^*$ 就选市政债。

**3. 费雪效应（Fisher Effect）**
- 名义利率 $R$、真实利率 $r$、预期通胀率 $h$：$(1 + R) = (1 + r)(1 + h)$，快速估算 $R \approx r + h$。

---

### Chapter 07：股权市场与股票估值（Equity Markets and Stock Valuation）`Ch.07 S1–S52`

**1. 固定增长股利模型（DGM / Gordon Growth Model）**
- 买股票就是买它未来永远派发给你的股利：
  $$P_0 = \frac{D_1}{R - g} = \frac{D_0(1+g)}{R - g}$$
- **超级易错陷阱（$D_0$ vs. $D_1$）**：
  - 看到 *"just paid a dividend of \$2"*（**刚刚发完**）→ 这是 $D_0$，必须先乘 $(1+g)$ 算出 $D_1$！
  - 看到 *"will pay next year / expected dividend"*（**预计明年发放**）→ 已经是 $D_1$，直接代入别再乘！
- **反求必要报酬率 $R$**：$R = \underbrace{\frac{D_1}{P_0}}_{\text{股利收益率}} + \underbrace{g}_{\text{资本利得率}}$（即 Dividend Yield + Capital Gains Yield）。

**2. 两阶段非固定增长（Nonconstant / Supernormal Growth）— 超级热门大题！** `Ch.07 S18–S25`
- **白话步骤**（例如前 3 年高增长 20%，第 4 年起永续增长 5%）：
  1. 逐年手算前 3 年股利 $D_1, D_2, D_3$；
  2. 算第 4 年股利 $D_4 = D_3 \times (1 + g_{\text{永续}})$；
  3. 用固定增长公式算第 3 年末的「打包残值」：$P_3 = \frac{D_4}{R - g_{\text{永续}}}$（注意：$D_4$ 折出来的是 **$P_3$**，不是 $P_4$！）；
  4. 把 $D_1, D_2, (D_3 + P_3)$ 全部按 $(1+R)^t$ 折回今天相加就是 $P_0$！

**3. `★老师加页` 与股权常识**
- **公司间股利 70% 免税**：一家公司投资另一家公司的优先股或普通股，持股比例低于 20% 时所获股利可享受 70% 免税优惠，这是企业偏爱投资优先股的重要原因之一。
- **倍数估值法（Multiples Valuation）**：不发股利的公司可用市盈率倍数（$P_0 = \text{基准 P/E} \times \text{EPS}_1$）或市销率倍数（P/S，盈利为负时尤佳）估算。

---

### Chapter 08：净现值与其他投资准则（Net Present Value and Other Investment Criteria）`Ch.08 S1–S69`

| 方法 | 一句话判断规则 | 致命缺点 / 考试考点 |
| :--- | :--- | :--- |
| **净现值（NPV）** | **$\text{NPV} > 0$ 接受** | **绝对老大**！与其他任何方法结论冲突时，**永远以 NPV 为准**；Excel 用 `=NPV(r, CF1:CFn) + CF0` |
| **内部收益率（IRR）** | 常规项目 $\text{IRR} > R$ 接受 | ① 现金流多次变号会出现**多个 IRR**；② 互斥项目（规模或时间不同）会**误判** |
| **修正内部收益率（MIRR）** | $\text{MIRR} > R$ 接受 | 解决多 IRR 问题，考场注意 **3 种算法**（折现法 / 再投资法 / 组合法） |
| **获利指数（PI）** | $\text{PI} = \frac{\text{PV(流入)}}{|CF_0|} > 1$ 接受 | 适合**资金有限（资本配给 Capital Rationing）**时挑性价比最高组合，但互斥项目会误判 |
| **回收期（Payback Period）** | 回收期 < 目标年限 | 忽略货币时间价值 + 忽略回收期之后的现金流 |
| **平均会计收益率（AAR）** | 平均净利润 ÷ 平均账面价值 | 用会计利润而非现金流、忽略货币时间价值 |

- **交叉点利率（Crossover Rate）**：把两个互斥项目 A、B 的现金流逐年相减（$A - B$），算出该差额现金流的 **IRR** 就是交叉点！折现率低于交叉点时，NPV 和 IRR 的排序会打架。

---

### Chapter 11：风险与收益、资本市场线与 CAPM（Risk and Return）`Ch.11 S1–S49`

**1. 情景法算期望收益与方差**（经济好 / 一般 / 差各自给出概率 $p_i$）：
- 期望收益：$E(R) = \sum p_i R_i$
- 期望方差：$\sigma^2 = \sum p_i [R_i - E(R)]^2$（**注意：概率法绝对不除以 $n-1$**！只有 Ch.10 历史样本方差才除以 $T-1$！）

**2. 系统性风险（Systematic Risk）vs. 非系统性风险（Unsystematic Risk）— 分散化核心**
- **非系统性风险（公司特有风险）**：靠多买几只不同行业股票就能分散掉 → **市场不给额外补偿**！
- **系统性风险（市场风险，用 $\beta$ 衡量）**：整个大盘一起下跌的风险，分散不掉 → **决定股票预期回报的唯一风险**！

**3. 资本资产定价模型（CAPM）与证券市场线（SML）必考公式**
$$E(R_i) = R_f + \beta_i \times [E(R_m) - R_f]$$
- **头号文字陷阱**：
  - 题目给 *"Market Risk Premium = 7%"*（市场风险溢价）→ 这**已经是** $[E(R_m) - R_f] = 7\%$，直接乘 $\beta$，**千万别再减 $R_f$**！
  - 题目给 *"Expected return on the market = 10%"*（市场预期收益率）→ 这才是 $E(R_m)$，必须先减 $R_f$！
- **高估还是低估？**：算出来的 CAPM 理论回报叫「必要报酬率（应得回报）」。如果某只股票的**实际预期回报 > CAPM 理论回报**——落在 SML **上方**，说明回报超值 → **被低估（Undervalued），值得买入**！反之落在 SML 下方就是**被高估（Overvalued）**。

**4. `★老师加页` 两资产组合方差与资本市场线（CML）** `Ch.11 S22–S30`
- 组合方差：$\sigma_P^2 = w_A^2\sigma_A^2 + w_B^2\sigma_B^2 + 2w_Aw_B\rho_{AB}\sigma_A\sigma_B$（别忘最后**开根号**求标准差 $\sigma_P$！只要相关系数 $\rho < 1$ 就有分散化降风险效果）。
- **资本市场线（CML）vs. 证券市场线（SML）区别**：CML 横轴是**总风险 $\sigma$**（只适用于充分分散的有效组合）；SML 横轴是**系统性风险 $\beta$**（适用于所有单个股票和组合）。

---

## 三、A 级保分板块（财报现金流与比率，Ch.02–03 & Ch.10）

### Chapter 02：财务报表、税率与现金流恒等式（CFFA）`Ch.02 S18–S36`
- **白话理解**：公司资产产生的自由现金流（Cash Flow From Assets, CFFA），最终只能分给两拨人——**债权人（Creditors）**和**股东（Stockholders）**：
  $$\text{CFFA} = \text{OCF} - \text{NCS} - \Delta\text{NWC} = \text{CF to Creditors} + \text{CF to Stockholders}$$
  - **经营性现金流（OCF）**：$\text{OCF} = \text{EBIT} + \text{折旧} - \text{税}$（注意：折旧没真花现金要加回，利息不算在 OCF 里！）
  - **净资本支出（NCS）**：$\text{NCS} = \text{期末净固定资产} - \text{期初净固定资产} + \text{折旧}$
  - **净营运资本变动（$\Delta\text{NWC}$）**：$\Delta\text{NWC} = \text{期末(流动资产}-\text{流动负债)} - \text{期初(流动资产}-\text{流动负债)}$
  - **流向债权人的现金流（CF to Creditors）** $= \text{已付利息} - \text{净新增长期借款}$；**流向股东的现金流（CF to Stockholders）** $= \text{已付股利} - \text{净新增股权融资}$
- **平均税率（Average Tax Rate）vs. 边际税率（Marginal Tax Rate）**：多赚一块钱要交的税叫**边际税率**，做财务决策永远看边际税率。

### Chapter 03：杜邦分析与可持续增长率（DuPont & SGR）`Ch.03 S18–S38`
- **杜邦恒等式（DuPont Identity）**：$\text{ROE} = \text{PM} \times \text{TAT} \times \text{EM}$（净利润率 × 总资产周转率 × 权益乘数），把股东赚钱能力拆成「卖得贵不贵 × 卖得快不快 × 杠杆高不高」。
- **内部增长率（Internal Growth Rate, IGR）**——不借债、不发新股、全靠留存收益最多能长多快：$\frac{\text{ROA}\cdot b}{1 - \text{ROA}\cdot b}$。
- **可持续增长率（Sustainable Growth Rate, SGR）**——保持负债率不变、不发新股最多能长多快：$\frac{\text{ROE}\cdot b}{1 - \text{ROE}\cdot b}$（其中 $b = 1 - \text{股利支付率}$ 为留存比率）。

### Chapter 10：资本市场历史与有效市场假说（EMH）`Ch.10 S15–S40`
- **算术平均（Arithmetic Average）vs. 几何平均（Geometric Average）**：算术平均偏乐观，**几何平均 $R_G = [\prod(1+R_i)]^{1/T} - 1$** 反映真实复利增长率（短周期预测看算术，长周期看几何）。
- **有效市场假说三形态（Efficient Market Hypothesis, EMH）**：
  - **弱式有效（Weak Form）**：看历史 K 线与技术分析（Technical Analysis）没用——价格已反映所有历史价量行情。
  - **半强式有效（Semistrong Form）**：看公开财报、新闻与基本面分析（Fundamental Analysis）没用——价格已反映所有公开信息。
  - **强式有效（Strong Form）**：连内幕消息（Inside Information）都没用——现实市场通常达不到强式，大致处于弱式至半强式之间。
