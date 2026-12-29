# 微观经济学（Principles of Microeconomics）期末高频考点复习手册（官方词表对齐升级版）

> [!IMPORTANT]
> **最新官方范围更新（12/29 同步）**
> - 老师已把原 615 词总库精准压缩为 **100 个官方期末核心词（期中后 54 词 + 期中前 46 词）**，请优先对照 [**老师官方 100 词新范围与考点雷达**](micro-vocab.md) 锁定 4 大核心模型！
> - **已移出 100 词表、可降为低优先级扫读的内容**：Ch.6 三类行业 `LRS` 细分与易拉罐押金、Ch.7 `economic rent` / `price subsidy` / `engineering efficiency`、Ch.8《谢尔曼法》/《克莱顿法》/成本加成管制/网络经济、Ch.9 重复博弈 `tit-for-tat` 与选址模型、Ch.11 碳税/可交易许可细条（本手册仍保留精讲作大题延伸兜底）。
> - 本手册严格依据本课程 **第 1–9 章与第 11 章（Chapters 1–9 & 11，无第 10 章）** 课件体系及 **28 组官方符号表** 编写。

---

## 一、期末考情拆解与复习策略

### 1. 试卷结构与分值分布（总分 100 分）

| 题型 | 题量 | 分值占比 | 单题分值 | 高频命题来源 | 拿分核心要求 |
| :--- | :---: | :---: | :---: | :--- | :--- |
| **第一部分：选择题（Multiple Choice）** | 15 题 | 30% | 2 分/题 | 全范围 Ch. 1–9 & 11（偏重期中后概念辨析、法案/政策辨识与快速计算） | 精准区分易混术语（如需求 `demand` 与需求量 `quantity demanded`）、符号正负与单步判断 |
| **第二部分：简答题（Short Questions）** | 5 题 | 30% | 约 6 分/题 | 高频集中于 Ch. 6–9 & 11（少量结合 Ch. 3–5） | 写准**课件原版英文术语** + 讲清**作用机制/成立条件** + 配**简要图形或数字逻辑** |
| **第三部分：长问答 / 计算大题（Long Questions）** | 2 题 | 40% | 20 分/题 | 极高概率出自 **Ch. 6–7（竞争/效率/政府干预）、Ch. 8（垄断）、Ch. 9（博弈论）、Ch. 11（外部性）** | 多步骤综合计算 + 规范画图（标 `D′/S′`、`QPVT/QSOC` 等）+ 福利分析 + 政策解读 |

### 2. 全课程 10 章知识脉络全景图

```mermaid
flowchart LR
    A["基础思维工具：Ch.1 经济学思维 & Ch.2 比较优势"] --> B["市场运行基础：Ch.3 供需均衡 & Ch.4 弹性 & Ch.5 消费者选择"]
    B --> C["完全竞争与效率基准：Ch.6 竞争性供给 & Ch.7 看不见的手与政策干预"]
    C --> D["市场失灵（一）：Ch.8 垄断 / 寡头 / 垄断竞争"]
    C --> E["策略互动分析：Ch.9 博弈论与战略行为"]
    C --> F["市场失灵（二）：Ch.11 外部性、产权与环境"]
```

### 3. 各章复习投入优先级

| 优先级 | 章节 | 章节主题（中英对照） | 预测主要题型 |
| :---: | :---: | :--- | :--- |
| **S 级（必拿满）** | **Ch. 8** | 垄断、寡头与垄断竞争（Monopoly, Oligopoly, and Monopolistic Competition） | **20 分大题头号热门** + 简答 + 选择 |
| **S 级（必拿满）** | **Ch. 11** | 外部性、产权与环境（Externalities, Property Rights, and the Environment） | **20 分大题头号热门** + 简答 + 选择 |
| **S 级（必拿满）** | **Ch. 9** | 博弈与战略行为（Games and Strategic Behavior） | **20 分大题 / 6 分简答超级热门** + 选择 |
| **S 级（必拿满）** | **Ch. 7** | 效率、交换与看不见的手（Efficiency, Exchange, and the Invisible Hand in Action） | **20 分大题（价格管制/补贴/利润）** + 简答 + 选择 |
| **A 级（重核心）** | **Ch. 6** | 完全竞争供给（Perfectly Competitive Supply） | 20 分大题（常与 Ch. 7 联考）+ 成本表计算 + 停产简答 |
| **B 级（保基础）** | **Ch. 3 & Ch. 4** | 供给与需求 / 弹性（Supply and Demand / Elasticity） | 大量选择题 + 简答（总支出与弹性、税收、`ε = (P/Q)×(1/slope)`） |
| **B 级（保基础）** | **Ch. 1, 2, 5** | 像经济学家一样思考 / 比较优势 / 需求与消费者选择（Thinking Like an Economist / Comparative Advantage / Demand） | 选择题高频考点（机会成本、沉没成本、比较优势、理性支出规则） |

---

## 二、绝对重点章节深度精讲（期中后核心：Ch. 6, 7, 8, 9, 11）

---

### 第 6 章：完全竞争供给（Chapter 6: Perfectly Competitive Supply）

> **本章定位**：从厂商成本结构推出短期与长期供给曲线，是 Ch. 7 长期均衡和 Ch. 8 垄断对比的地基。常考**成本表计算、利润最大化产量决策、短期停产判断、三类行业长期供给曲线（`LRS`）**。

#### 1. 完全竞争市场特征与核心术语
- **完全竞争市场（perfectly competitive market）**四大条件：① **标准化同质产品（standardized products）**；② 众多买卖双方，单家企业**市场份额（market share）**极小、**无定价权（no control over price）**，是**价格接受者（price taker）**，面对水平（完全弹性）个体需求曲线 `P = MR`；③ **资源可流动（mobile resources）**且**自由进入与退出（free entry and exit）**；④ **买卖双方信息充分（informed buyers and sellers）**。
- **短期（short run）**与**长期（long run）**：短期内至少有一种**固定生产要素（fixed factor）**固定不变，例如机器对应**资本成本（capital cost）**或**固定成本（fixed cost，`FC`）**，可变投入如劳动对应**劳动成本（labor cost）**或**可变成本（variable cost，`VC`）**；长期内所有投入均可变，且企业可自由进出。
- **总成本（total cost，`TC`）** $= FC + VC$；**边际成本（marginal cost，`MC`）** $= \frac{\Delta TC}{\Delta Q}$；三个平均成本：平均固定成本 `AFC = FC / Q`、平均可变成本 `AVC = VC / Q`、平均总成本 `ATC = TC / Q`。
- **专业化收益（gains from specialization，低产量时分工使边际产出先升）** vs **报酬递减规律（Law of Diminishing Returns）**：因**拥挤效应（congestion）**等原因，在固定投入下不断增加可变投入最终会使边际产出下降，导致短期 `MC` 向上倾斜。
- **企业短期供给曲线（firm's supply curve）**：是 **`MC` 曲线位于最低平均可变成本（`minimum AVC`，即停产点 `shut-down point`）以上的部分**。**市场供给曲线（market supply curve）**为各企业个体供给曲线的**水平加总**。
- **长期供给曲线（long-run supply curve，`LRS`）**与三类行业（官方词表新增高频选择考点！）：
  - **成本不变行业（constant-cost industry）**：新企业以相同成本进入 → `LRS` **水平**（完全弹性）。
  - **成本递增行业（increasing-cost industry）**：行业扩张抬高**稀缺投入品（scarce inputs）**价格 → `LRS` **向上倾斜**。
  - **成本递减行业（decreasing-cost industry）**：行业扩张带来成本下降 → `LRS` **向下倾斜**。
  - 因此课件称**“供给规律”（"Law" of supply）**在短期一般向上倾斜，但长期 `LRS` 可以水平、向上或向下！
- **生产者剩余（producer surplus）**：售价减去卖方保留价格（`MC`）之和；图形上为价格线下方、供给曲线上方的面积。

#### 2. 短期生产决策的“三段判定法”（极高频简答/大题）

面对给定市场价格 `P`，完全竞争企业在短期遵循以下步骤：
1. **先找候选产量**：沿 `MC` 上升段找到 **`P = MC`** 对应的**利润最大化产量（profit-maximizing output level）** `Q*`（离散表格选最后一个满足 `P ≥ MC` 的产量）。
2. **再做三段盈利/停产判定**：
   - **`P > ATC`**：**盈利企业（profitable firm）**，单位产量利润 $= P - ATC > 0$，继续生产 `Q*`。
   - **`AVC ≤ P < ATC`**：**亏损但短期继续生产**！收入覆盖全部 `VC` 后还能弥补部分 `FC`，亏损小于停产。
   - **`P < AVC`**：触发**停产条件（shut-down condition）**，即价格低于**停产点（shut-down point，`minimum AVC`）**，短期停产（`Q = 0`），亏损锁定为 `-FC`。
3. **关键陷阱**：短期内 `FC` 已发生，**`FC` 变动影响利润高低，但不改变短期利润最大化产量 `Q*`**（只要价格未跌破 `AVC`）。

#### 3. 课件经典案例速记
- **易拉罐回收（Can recycling）与容器押金 / 回收价（Container deposit / Redemption price）**：提高容器押金或回收价（`redemption price`）会增加回收供给；注意**最优回收量（optimal amount of recycling）**满足 `MB = MC`（把最后一个瓶子都回收成本过高），以此对比**规范陈述（normative statement，如“不应该有任何垃圾”）**。
- **瓶子生产（Bottle production）**：用离散员工数与产量演示**拥挤效应（congestion）**引起的报酬递减，并逐行计算 `VC, TC, MC, AVC, ATC` 与利润最大化。
- **疫情期间航空公司（Airlines during pandemic）**：亏损时只要单班机票收入覆盖燃油、机组等可变成本（`TR ≥ VC`，即 `P ≥ AVC`），继续执飞就比停飞亏得少。

#### 4. 示范计算（标准踩分写法）
> **例题**：某完全竞争奶茶杯厂的短期 `FC = $100`。当产量为 100 单位时，`VC = $240`，`MC = $3.00`，此时市场价格 `P = $3.00`。问该厂是否处于利润最大化产量？短期应该盈利生产、亏损续产还是停产？
> - **公式与代入**：
>   - 利润最大化条件：`P = MC`。当前 `P = $3.00 = MC`，满足边际条件。
>   - $AVC = \frac{VC}{Q} = \frac{\$240}{100} = \$2.40\text{/单位}$
>   - $TC = FC + VC = \$100 + \$240 = \$340$
>   - $ATC = \frac{TC}{Q} = \frac{\$340}{100} = \$3.40\text{/单位}$
>   - $\text{Profit} = TR - TC = (\$3.00 \times 100) - \$340 = -\$40$
> - **判定与解释**：由于 `AVC ($2.40) < P ($3.00) < ATC ($3.40)`，企业处于**亏损状态**（亏 `$40`），但**短期应继续生产 100 单位**。因为继续生产带来的 `$300` 收入覆盖了 `$240` 可变成本后，还剩 `$60` 用来抵消 `$100` 固定成本；若停产将直接亏损全部固定成本 `$100`。

---

### 第 7 章：效率、交换与看不见的手（Chapter 7: Efficiency, Exchange, and the Invisible Hand in Action）

> **本章定位**：**20 分大题和 6 分简答超级大户！** 四大必考点：① 三种利润与**经济租金（economic rent）**；② 价格两大功能与长期自由进入退出（`P = MC = minimum ATC`）；③ **帕累托效率（Pareto efficiency）** vs **工程效率（engineering efficiency）**与效率/公平权衡；④ 价格上限（取暖油案例，高收入 `R` 与低收入 `P`）、价格下限与价格补贴（面包案例与**世界价格 world price**）福利量化。

#### 1. 三种利润（Three kinds of profit）与经济租金（economic rent）

| 中文概念 | 英文原词 | 计算公式 | 关键理解 |
| :--- | :--- | :--- | :--- |
| **会计利润** | **accounting profit** | $TR - \text{explicit costs}$ | 仅扣直接货币支出（显性成本）；等于经济利润 + 正常利润 |
| **经济利润（超额利润）** | **economic profit** (`excess profit`) | $TR - \text{explicit costs} - \text{implicit costs}$ | 决定企业进出的真实**市场信号（signals）**；`< 0` 为**经济亏损（economic loss）** |
| **正常利润** | **normal profit** | $\text{Implicit costs} = \text{Accounting profit} - \text{Economic profit}$ | **自有投入（owned inputs）**的机会成本；**等于零经济利润，绝非亏损！** |

> [!WARNING]
> **两大高危辨析（官方词表重点！）**
> 1. **经济利润（economic profit）vs 经济租金（economic rent）**：在**自由进入与退出（free entry and exit）**下，竞争性行业的**经济利润（economic profit）**长期趋于**零经济利润（zero economic profit）**——即使出现**节约成本的创新（cost-saving innovation）**，因**信息免费可得（freely available information）**竞争者很快模仿，超额利润也只是暂时的；而**经济租金（economic rent）**是生产要素报酬超过其所有者保留价格的部分，若要素属于**不可复制投入（non-reproducible input，如独特才能、稀缺地段）**，竞争无法消除，**长期仍可保持正值**！
> 2. **两类进入壁垒（barrier to entry）**：**法律限制（legal constraints，如执照、专利、监管审批）** vs **实际因素（practical factors，如启动成本、网络效应、关键资源控制）**。

#### 2. 价格的两大功能与“看不见的手”长期调节机制
- **价格的配给功能（rationing function of price）**：短期内把稀缺商品分配给支付意愿最高（最看重它）的买家。
- **价格的配置功能（allocative function of price）**：长期内通过利润与亏损信号，把资源从**过度拥挤/亏损市场（overcrowded markets）**引向**供给不足/盈利市场（underserved markets）**，流向**最高价值用途（highest value use）**。
- **长期动态调整链条（6 分简答题必背模板）**：
  1. 初始长期均衡：**`P = MC = minimum ATC`**，所有企业实现**零经济利润（zero economic profit）**，仅赚取**正常利润（normal profit）**。
  2. 需求右移（$D \to D'$）→ **短期调整（short-run adjustments）**使价格上涨 → 现有企业 `P > ATC` 获得正**经济利润（economic profit）**。
  3. **自由进入（free entry）**吸引新企业进入 → 市场供给右移（$S \to S'$）→ 市场价格回落。
  4. 直到价格回到最低平均总成本（`minimum ATC`），**经济利润**再次归零，进入停止，达到新的**长期均衡（long-run equilibrium）**；在**成本不变行业（constant-cost industry）**中，长期价格回到原水平，行业总产量扩大。

#### 3. 效率概念辨析与政府干预福利分析（20 分大题高频核心）
- **市场效率（market efficiency）**的两大**效率条件（efficiency conditions）**：① 完全竞争；② **无成本或收益转嫁给第三方（no costs or benefits shifted）**，即无外部性、**私人回报等于社会回报（private return = social return）**。满足时，均衡结果实现**总剩余最大化（maximum total surplus，`CS + PS` 最大）**，即**社会最优结果（socially optimal outcome）**。
- **帕累托效率（Pareto efficiency）**：不可能在不损害另一方的情况下使某一方受益；**帕累托改进（Pareto improvement）**：至少使一方变好且无人变坏，即**双赢交易（win-win trade）**。
- **工程效率（engineering efficiency，实物投入的技术利用率）** ≠ **经济效率（economic efficiency，资源是否流向人们评价最高的用途）**。
- **效率与公平的权衡（efficiency and equity trade-offs）**：关注**基本需求（basic needs）**和**公平性（fairness）**属于公平目标；**有效率不等于公平**，改善公平的政策若扭曲价格可能损害效率。

| 政府干预政策 | 生效条件 | 市场失衡与隐藏代价 | 福利与 `DWL` 结论 | 课件典型案例与更优替代 |
| :--- | :--- | :--- | :--- | :--- |
| **价格上限（price ceiling）** | 设在均衡价下方 | **短缺 / 超额需求（shortage / excess demand）**；引发**排队（waiting in line）**等**非市场成本（non-market costs）**和**私下加价（side payments）** | 部分低价买到的消费者获益，但产生大量**流失剩余（lost surplus）**，净造成**无谓损失（deadweight loss，`DWL`）** | **取暖油价格上限（Heating oil price ceiling，图中 `R` 表示高收入买家、`P` 表示低收入买家）**：限价损伤效率；改用直接**收入转移（income transfers）**既帮穷人又不阻断价格机制！ |
| **价格下限（price floor）** | 设在均衡价上方 | **超额供给 / 过剩（excess supply）** | 实际成交受限于需求量，产生**无谓损失（deadweight loss，`DWL`）** | 最低工资 / 农产品保护价 |
| **价格补贴（price subsidy）** | 政府出资使买价低于市场价或**世界价格（world price）** | 交易量超过均衡有效率产量（过度消费） | **净收益（net benefit）** $= \Delta CS - \text{Government Losses} < 0$（消费者剩余增量小于政府损失），过度消费产生**无谓损失（deadweight loss，`DWL`）** | **面包补贴（Bread subsidy）**：政府买贵卖便宜造成的**政府损失（government losses）**大于消费者剩余增量，不如直接发钱（**收入转移，income transfers**） |

---

### 第 8 章：垄断、寡头与垄断竞争（Chapter 8: Monopoly, Oligopoly, and Monopolistic Competition）

> **本章定位**：**20 分计算+画图大题头号种子！** 重点吃透四大市场结构、**五大市场势力来源**、**`TC = F + M × Q` 规模经济模型**、垄断 `MR = MC` 定价（及**垄断者没有供给曲线**）、`DWL` 计算、价格歧视（**完美门槛 perfect hurdle** / **按身份区分 separation by identity**）以及**《谢尔曼法》/《克莱顿法》与自然垄断监管**。

#### 1. 四大市场结构（Market structure）对比表

| 市场类型 | 厂商数量 | 产品特征 | 进入壁垒 | 价格控制力 | 课件代表案例 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **完全竞争（perfect competition）** | 很多 | **标准化同质产品（standardized products）**，完全替代 | 无（自由进出） | **价格接受者（price taker）**，面对水平需求线 | 标准化农产品 |
| **垄断竞争（monopolistic competition）** | 很多 | **差异化产品（differentiated products）**，相近替代 | 低 | 弱**价格制定者（price setter）**，面对向下倾斜需求线 | 餐饮、零售、出版 |
| **寡头垄断（oligopoly）** | 少数大企业 | 相近或完全替代（竞争策略含**广告 advertising** 等） | 高 | 强**价格制定者（price setter）**，策略高度依存 | **无线通信服务（wireless service）**、航空 |
| **垄断（monopoly）** | 仅一家 | **独特产品（unique product）**，无相近替代品 | 极高 | 最强**价格制定者（price setter）** | **电力供应（electricity）** |

#### 2. 市场势力的五个来源（Five sources of market power）与规模经济模型
1. **对关键投入品的独家控制（Exclusive control over inputs）**；
2. **专利与版权（Patents and copyrights）**，激励**创新（innovation）**；
3. **政府许可证或特许经营权（Government licenses or franchises）**；
4. **规模经济（Economies of scale）** → 形成**自然垄断（natural monopoly）**。注意区分**规模报酬（returns to scale）**：**规模报酬不变（constant returns to scale，投入加倍产出恰好加倍）** vs **规模报酬递增（increasing returns to scale，产出增幅大于投入增幅）**。
   - **课件官方成本函数（必考计算！）**：很多高前期投入产品（软件、**电子游戏 video games**、电网）有高额**固定开发成本 / 启动成本（fixed development cost / start-up costs，`F`）**和低常数边际成本（**`M`**）：
     $$TC = F + M \times Q \quad \Longrightarrow \quad ATC = \frac{F}{Q} + M$$
     随着 $Q$ 增大，$AFC = F/Q$ 不断下降，导致 `ATC` 持续下降（即呈现**规模经济 economies of scale**），且 `ATC` 始终高于 `MC = M`！
5. **网络经济（Network economies）**：用户越多，产品对每位用户的价值越大（如游戏主机生态、社交平台）。

#### 3. 垄断定价、无供给曲线与无谓损失（20 分大题核心！）

> [!CAUTION]
> **垄断两大铁律（考场绝不踩雷）**
> 1. **绝对不要用 `P = MC` 求垄断产量！** 必须先令 **`MR = MC`** 求 $Q_M$，再代回**需求曲线**读 $P_M$！
> 2. **垄断者没有供给曲线（No supply curve for the monopolist）**：垄断者根据需求曲线同时决定价格和数量，因此在同一价格下并不存在唯一的供给量（不像完全竞争企业那样有 `P = MC` 对应唯一供给量）。

1. **为什么单一价格垄断者（single price）有 `MR < P`？**
   - 要多卖一单位，必须把之前能高价卖出的所有单位也一起降价。
   - **线性需求黄金技巧**：若反需求曲线为 $P = a - bQ$，则**边际收入曲线（marginal revenue curve）**与需求曲线**纵截距相同、斜率为两倍**：
     $$MR = a - 2bQ$$
2. **垄断利润与亏损（Monopoly profit and monopoly losses）**：
   - `P_M > ATC` → 经济利润（有壁垒时长期可维持，部分利润会按**公司税率 corporate tax rate** 缴税）；`P_M < ATC` → 经济亏损（垄断并不保证一定赚钱！）。
3. **看不见的手失效（Breakdown of the invisible hand）与无谓损失（deadweight loss，`DWL`）**：
   - **社会最优基准（socially optimal amount）**满足 $MC = MB$（即 $P = MC$），对应竞争均衡 $Q_C, P_C$。
   - 单一价格垄断下 $Q_M < Q_C$、$P_M > P_C$，产生无谓损失：
     $$DWL = \frac{1}{2} \times (P_M - MC(Q_M)) \times (Q_C - Q_M)$$

#### 4. 价格歧视（Price discrimination）细分机制
- **完全价格歧视（perfect price discrimination）**：对每位买者恰好收取其保留价格 → `MR = P`，产量扩至 $Q_C$，**`DWL = 0`**，但全部剩余归垄断者，即**效率（efficiency）**最大化、**公平分配（equity）**完全向卖方倾斜。
- **价格歧视门槛法（hurdle method of price discrimination）**：对**标牌价（list price）**不敏感者收高价，给愿意跨越门槛（如寄回**返利券 rebate / rebate coupon**、买平装本如**图书出版 book publishing**、提前订票）的价格敏感者提供**折扣（discount）**，形成**折扣价子市场（discounted price submarket）**。
  - **完美门槛（perfect hurdle）**：能完全分隔高低保留价买者，且不给跨门槛者增加额外成本。
  - **按身份区分（separation by identity）**：如学生票、儿童/老人折扣，无需买者付出额外门槛成本。
  - **核心效应**：门槛法扩大销量、增加总剩余、缩小无谓损失 `DWL`。

#### 5. 反垄断法与自然垄断监管（简答/选择超级高频！）
- **两部必记美国反垄断法（Antitrust laws，选择题高频辨析！）**：
  - **1890 年《谢尔曼法》（Sherman Act of 1890）**：宣布**合谋建立垄断（conspiracy to create a monopoly）**为非法。
  - **1914 年《克莱顿法》（Clayton Act of 1914）**：禁止会**严重削弱竞争**的交易，如今主要适用于**兼并与收购（mergers and acquisitions）**。
- **应对自然垄断的 5 种公共政策（Public policy）对比**：
  1. **政府所有并经营 / 国有自然垄断（Government ownership and operation / State-owned natural monopoly）**：可实行**边际成本定价（marginal cost pricing，即 `P = MC` 达社会最优）**，但因为 `MC < ATC` 会产生亏损，需用财政税收或**固定月费加使用费（fixed monthly fee plus usage fee）**弥补亏损；缺点是国企缺乏降本激励。
  2. **成本加成管制（Cost-plus regulation）**：允许企业按显性成本加一定**加成（markup，补偿自有资源机会成本）**定价；缺点是**行政成本（administrative cost，如审计账目）**高，且企业缺乏降低成本的动力。
  3. **独家承包 / 竞争性招标（Exclusive contracting / Competitive bids for natural monopoly services）**：政府通过竞标把独家经营权授予报价最低的企业。
  4. **拆分（Break up）**：把垄断企业拆成多家小企业——注意：对**自然垄断**来说，拆分会丧失**规模经济（economies of scale）**、推高平均成本，往往得不偿失！
  5. **不干预（Ignoring monopoly as a policy option）**：因为上述每种政府干预自身都有成本或扭曲，当干预成本超过垄断无谓损失时，有时干脆不干预反而是总剩余更高的选择。

---

### 第 9 章：博弈与战略行为（Chapter 9: Games and Strategic Behavior）

> **本章定位**：**性价比最高的大题/简答题章节！** 熟练掌握收益矩阵划线法、囚徒困境、重复博弈（**以牙还牙策略 tit-for-tat**）、序贯博弈树倒推（先发/后发优势）及承诺机制。

#### 1. 博弈基本要素与求解逻辑
- 三要素：**参与者（players）**、**策略（strategies，区别于具体节点上的行动 actions）**、**收益（payoffs，分对称收益 symmetric payoffs 与非对称收益 non-symmetric payoffs）**。
- **同时决策（simultaneous decisions）**用**收益矩阵（payoff matrix）**表示，默认假设**完全信息（complete information）**。
- **占优策略（dominant strategy）** vs **劣势策略（dominated strategy，拥有占优策略的参与者可选的其他任何策略）**。
- **纳什均衡（Nash equilibrium / equilibrium in a game）**：给定其他参与者策略，没有任何参与者能通过单方面偏离获利。**注意：即使没有占优策略，仍可能存在纳什均衡；且纳什均衡未必是联合最优结果（optimal outcome）！**

#### 2. 收益矩阵标准“固定对手划线法”
1. 固定 B 选第 1 列 → 圈出 A 收益最大的行；固定 B 选第 2 列 → 圈出 A 收益最大的行（若两列圈中同一行 → A 有**占优策略 dominant strategy**）。
2. 固定 A 选第 1 行 → 圈出 B 收益最大的列；固定 A 选第 2 行 → 圈出 B 收益最大的列。
3. **双方数字都被圈中**的格子 = **纳什均衡（Nash equilibrium）**！

#### 3. 囚徒困境（Prisoner's dilemma）、卡特尔与重复博弈
- **定义**：双方都有占优策略，但双方都采取占优策略（**背叛，defect**）得到的收益，低于双方都采取劣势策略（**合作，cooperate**）的收益。
- **课件核心实例**：
  - **卡特尔（Cartel，如石油输出国组织 OPEC）**：成员通过**卡特尔协议（cartel agreement）**约定产量**配额（quotas）**以抬价增利，但该协议通常不是**具有法律强制力的协议（legally enforceable agreement）**，每个成员暗中超产**背叛（defection）**都是占优策略，导致卡特尔极易瓦解。
  - **香烟广告战 / 航空广告战（Cigarette advertising / Airlines advertising）**：双双投广告互相抵消客源，却因单方停投会丢市场而陷入广告战。
- **破解机制**：在**重复囚徒困境（repeated prisoner's dilemma）**中可采用**以牙还牙策略（tit-for-tat strategy，第一步合作，此后每步模仿对手上一步的做法）**，以**报复（retaliation）**威胁维持长期合作。

#### 4. 序贯博弈、先后发优势与承诺问题
- **行动时机（timing）**重要时，用**决策树 / 博弈树（decision tree / game tree）**描述**序贯决策（sequential decisions）**，从右向左（从**最终结果 final outcome** 倒推）用**逆向归纳法（backward induction）**求解。
- **先行者优势（first mover advantage，抢先行动锁定有利格局）** vs **后行者优势（last mover advantage）**：例如**垄断竞争与选址（monopolistic competition and location）**模型中，后进入者观察先手选址后直接开在旁边抢占半壁江山！
- **承诺问题（commitment problem）**：无法做出**可信威胁（credible threat，执行符合自身利益的威胁）**或**可信承诺（credible promise，履行符合自身利益的承诺）**而错失双赢合作。
  - 典型延伸：**监督问题（monitoring problem）**与**偷懒行为（shirking）**，例如餐厅服务员难以被老板时时监督 → 靠**回头客（repeat customers）**的小费制度约束。
- **两类解决工具**：
  1. **承诺机制（commitment device）**：通过**物质激励（material incentives，如合同违约金、押金）**改变未来违约成本；
  2. **偏好的策略作用（strategic role of preferences）**：**心理激励（psychological incentives，如诚实 honesty、同情 sympathy、慷慨 generosity，见远程办公信任案例 remote-office trust）**让承诺自动可信；但因**品格判断（character judgments）**并不完美，承诺问题永远不会完全消失。

---

### 第 11 章：外部性、产权与环境（Chapter 11: Externalities, Property Rights, and the Environment）

> **本章定位**：**20 分综合大题另一大王牌章节！** 熟练掌握课件全套符号、正/负外部性画图与 `DWL`、科斯定理、公地悲剧、地位军备竞赛及碳税 vs 可交易许可。

#### 1. 课件官方符号与正/负外部性全对比

> [!NOTE]
> **官方符号表（Abbreviations）精准对齐（Ch. 11）**：
> - 边际成本：`PMC`（私人边际成本 Private MC）、`SMC`（社会边际成本 Social MC）；外部成本：`XC`
> - 边际收益：`PMR` / `MBPVT`（私人边际收益 Private MR / MB）、`SMR` / `MBSOC`（社会边际收益 Social MR / MB）；外部收益：`XB`
> - 数量与损失：`QPVT`（私人均衡产量）、`QSOC`（社会最优产量）、`DWL`（无谓损失 Deadweight loss）

| 维度 | **外部成本 / 负外部性（external cost / negative externality，`XC`）** | **外部收益 / 正外部性（external benefit / positive externality，`XB`）** |
| :--- | :--- | :--- |
| **公式关系** | $SMC = PMC + XC$ | $MBSOC\ (SMR) = MBPVT\ (PMR) + XB$ |
| **曲线位置** | `SMC` 在 `PMC`（私人供给）**上方**（间距 = `XC`） | **社会需求（social demand，`MBSOC`）**在**私人需求（private demand，`MBPVT`）上方**（间距 = `XB`） |
| **私人均衡 vs 社会最优** | `QPVT`（`PMR = PMC`）> `QSOC`（`PMR = SMC`）→ **生产过多（overproduction）** | `QPVT`（`PMR = PMC`）< `QSOC`（`MBSOC = PMC`）→ **生产不足（underproduction）** |
| **价格矫正工具** | **从量税（per unit tax）**，令税前均衡移至税后均衡 `QSOC` | **从量补贴（per unit subsidy）**，使**补贴后需求（subsidized demand）**上移与社会需求重合 |
| **课件经典案例** | **河流污染（River pollution）**、**碳排放（carbon emissions）**与气候变化 | **养蜂授粉（Beekeeping）** |

- **负外部性的最优数量 / 最优污染量（optimal amount of a negative externality / optimal amount of pollution）**：几乎**从来不是零**！社会最优污染量满足减排边际收益 = 减排边际成本。

#### 2. 科斯定理（Coase Theorem）与法律补救
- **科斯定理（Coase Theorem）**：只要能够进行**无成本谈判（costless negotiation，即交易成本 transaction costs 为零或极低）**，且**产权（property rights，如排污权 right to pollute）**界定清晰，**私人协商方案（private solutions）**总能达成由成本最低一方实施调整的**最低成本解（least-cost solution，即有效率解 efficient solutions）**，不留**桌上的钞票（cash on the table，即未被利用的互利机会）**。
- **效率 vs 分配**：产权初始归属**不影响效率**（最终都达到同一有效率结果），但**决定谁付钱给谁（财富分配）**。
- 当涉及人数多导致**交易成本（transaction costs）**过高时，需要**集体行动（collective action）**与**针对外部性的法律补救（legal remedies for externalities，官方词表必记五例）**：
  - **分区法规（zoning laws）**：把工厂与住宅隔开
  - **日照法规（sunshine laws）**：限制楼高保护采光
  - **噪音管制（noise regulations）**
  - **排放标准（emission standards）**
  - **污染清理赔偿责任（liability for clean-up costs）**

#### 3. 公地悲剧（Tragedy of the commons）
- **定义**：对于免费使用的**共有资源 / 公地（commons / common property / communally owned resource）**，单个使用者忽略自身使用给他人造成的外部成本，往往会一直使用直到**边际收益（如公地放牛中的边际收入 marginal income）降为零**（个人只看平均收益而非边际收益），造成过度开采（**牧场公地放牛案例 cattle commons**）。
- **核心解法**：建立**私有产权（private ownership，所有者自行承担过度使用成本）**或**拍卖公地使用权（auctioning the right to use the commons，中标者按社会最优水平使用）**。

#### 4. 地位外部性（Positional externality）与控制协议
- **地位外部性（positional externality）**：当回报取决于**相对表现（relative performance）**而非绝对表现时，一人提高表现会降低对手的**预期回报（expected reward）**。
- 由此触发相互抵消的**地位军备竞赛（positional arms race）**，本质也是囚徒困境。
- **两类遏制手段（官方词表高频实例！）**：
  1. 正式的**控制协议（control agreement）**：禁用**类固醇（steroids）**、**竞选支出上限（campaign spending limits）**、**球队名单人数限制（roster limits）**、**仲裁协议（arbitration agreements，抑制诉讼军备竞赛）**、**法定幼儿园入学日期（mandatory kindergarten start dates，防家长刻意推迟入学抢占相对年龄优势）**。
  2. 非正式的**社会规范（social norms）**：**反书呆子规范（nerd norms）**、**时尚规范（fashion norms）**、**品位规范（norms of taste）**、**反虚荣规范（norms against vanity）**。

#### 5. 环保政策工具：污染税 / 碳税（Pollution tax / Carbon tax）vs 可交易许可证（Tradable permits）
- **成本最小化原则**：不同污染者的**污染减排边际成本（marginal cost of pollution abatement）**不同；只有当**所有污染者的边际减排成本相等**时，实现既定**污染目标（pollution target）**的总减排成本才最低。
- **两种价格激励工具（Price incentives）对比**：
  - **污染税 / 碳税（Pollution tax / Carbon tax）**：**设定排放的固定价格**；商品价格按其**碳足迹（carbon footprint）**成比例上升；减排成本低于税率的企业自主减排，高于税率者交税。
  - **可交易 / 拍卖排污许可证（Tradable permits / Auctioning pollution permits）**：**设定排放的固定总量上限（pollution target）**，由市场交易形成许可价格；低减排成本企业少买或卖出多余配额，同样使各企业边际减排成本相等，精准锁死总排污量。

---

## 三、期中前基础章节精炼速览（Ch. 1–5：保住选择分 & 跨章工具）

### 第 1 章：像经济学家一样思考（Chapter 1: Thinking Like an Economist）
- **三大原理**：**稀缺原理 / 天下没有免费午餐原理（Scarcity Principle / No-Free-Lunch Principle，根源是欲望无限而资源有限 boundless wants and limited resources）**、**成本收益原理（Cost-Benefit Principle，$MB \ge MC$，最大化经济剩余 economic surplus）**、**激励原理（Incentive Principle）**。
- **成本方向区分（词表高亮！）**：
  - **机会成本（opportunity cost）**是**向前看的前瞻性成本（forward-looking cost）**，仅算**最优 / 次优替代选择（best / next-best alternative）**，含**显性成本（explicit cost）+ 隐性成本（implicit cost）**；无标价成本可用**假想拍卖（hypothetical auction）**衡量。
  - **沉没成本（sunk cost）**是**向后看的回顾性成本（backward-looking cost）**，已花掉无法收回，决策时**必须忽略**。
- **三大决策误区（Three decision pitfalls）**：① 用比例而非绝对数额衡量（如步行进城 `walking to town` 省 `$10` 的案例）；② **忽视隐性成本（ignoring implicit costs）**；③ **未能边际思考（failure to think at the margin）**，混用**平均量（average）**与**边际量（marginal）**或错误计入**沉没成本（sunk cost）**。
- **经济模型（Economic model）**是对现实的**抽象表述（abstract representation）**，好坏看**预测能力（prediction）**而非面面俱到；**实证经济学（positive economics，预测“会怎样”）** vs **规范经济学（normative economics，判断“应怎样”）**；**微观经济学（microeconomics，单个市场）** vs **宏观经济学（macroeconomics，研究国内生产总值 `GDP`、通胀 `inflation`、失业 `unemployment`、赤字 `deficits`、货币政策 `monetary policy`）**。

### 第 2 章：比较优势（Chapter 2: Comparative Advantage）
- **绝对优势（absolute advantage，耗时更少/投入更少）** vs **比较优势（comparative advantage，机会成本更低）** → **比较优势原理（Principle of Comparative Advantage）**决定**专业化（specialization）**、**劳动分工（division of labor）**和**贸易收益（gains from trade）**：无贸易时消费只能等于生产，有贸易时消费可突破自身生产可能性曲线（`PPC`）。
- **比较优势的来源（sources of comparative advantage）**：**天赋（talent）**、**自然资源（natural resources）**、**文化或社会规范（cultures or societal norms）**、**语言（language）**、**制度（institutions，含法律框架 legal framework、金融市场 financial markets）**；另注意**市场规模（size of the market）**与**人口密度（population density）**制约专业化，避免**过度专业化（too much specialization）**。
- **生产可能性曲线（`PPC`，又称效率边界 efficiency frontier）**：**可实现点（attainable point，线上 = 有效率点 efficient point，线内 = 无效率点 inefficient point）** vs **不可实现点（unattainable point，线外）**；**负斜率（negative slope）**衡量机会成本。单个人的**个人曲线（individual PPC）**通常是直线，整体经济的**全经济曲线（economy-wide PPC）**因**机会成本递增原理 / 低垂果实原理（Principle of Increasing Opportunity Cost / Low-Hanging-Fruit Principle）**与**生产率递减（decreasing productivity）**而**向外凸出（bowed-out）**。
- **生产可能性曲线的移动（Shift in the PPC，体现动态经济 the dynamic economy）**：源于**人口增长（population growth）**、**资本投资（investment in capital）**、**知识增长（increases in knowledge）**、**技术进步（technical improvement）**；同等提高两种产品生产率称为**中性技术进步（neutral technical improvement）**。
- 贸易现实拓展：**收益分散与成本集中（dispersed benefits and concentrated costs，即贸易收益分散到千家万户、损失集中在少数行业，解释保护主义与关税 tariff 阻力）**、**外包（outsourcing）**及**外包的局限（limits to outsourcing，如需要现场服务、质量控制、复杂沟通）**。

### 第 3 章：供给与需求（Chapter 3: Supply and Demand）
- **三种资源配置方式**：**市场机制（the market，买卖双方通过价格信号 price as a signal 回答“生产什么、如何生产、为谁生产” `what, how, and for whom`）**、**中央计划（central planning）**、**混合经济（mixed economy）**。
- **两条曲线的双重解读（官方词表常考！）**：
  - **水平解读（Horizontal interpretation）**：从价格读到数量。
  - **垂直解读（Vertical interpretation）**：从数量读到价格——需求曲线高度 = **边际消费者（marginal consumer）**的**买方保留价格（buyer's reservation price）**；供给曲线高度 = **边际卖者（marginal seller）**的**卖方保留价格（seller's reservation price）**，即**市场边际成本曲线（market marginal cost curve）**。
- **核心区分**：自身价格变化 → **需求量/供给量的变化（change in quantity demanded / supplied）**，表现为**沿曲线移动（movement along the curve）**；非自身价格的**外生冲击（exogenous shock）**或**需求移动因素（demand shifters）** → **需求/供给曲线整体平移（shift in demand / supply，$D \to D'$，$S \to S'$）**。
- **供需移动四规则（Four rules of supply and demand shifts）** + 双曲线同时移动产生**确定与不确定结果（determinate and indeterminate outcomes）**，即价格与数量必有一项确定、一项不确定。
- **第 3 章税收与剩余（来自官方符号表 `Abbreviations` 与词表！）**：
  - **单位税（tax per unit）** $= P_b - P_s$（买方付价减去卖方实得价）；**税收收入（tax revenue）** $= \text{tax per unit} \times Q$，它属于买卖双方向政府的**转移支付（transfer）**，不直接算无谓损失，真正损失是交易量萎缩造成的**无谓损失（deadweight loss，`DWL`）**！
- **效率原理（Efficiency Principle）**、**均衡原理 / 桌上无钞票原理（Equilibrium Principle / No-Cash-on-the-Table Principle）**与**“对个人聪明、对全体愚蠢”（smart for one, dumb for all）**：存在外部性（如**污染成本 pollution cost**）时，个人核算与社会核算分离，需要**集体行动（collective action）**。

### 第 4 章：弹性（Chapter 4: Elasticity）
- **官方符号与核心公式**：用 **`ε`（希腊字母 epsilon）** 表示价格弹性；直线曲线上任一点的**点弹性（point elasticity）**必记公式：
  $$\varepsilon = \frac{\%\Delta Q}{\%\Delta P} = \frac{P}{Q} \times \frac{1}{\text{slope}}$$
  需求自身价格弹性取**绝对值（absolute value）**分类：`>1` **富有弹性（elastic）**、`<1` **缺乏弹性（inelastic）**、`=1` **单位弹性（unit elastic）**；同一点上**越平坦越有弹性，越陡峭越无弹性**。
- **直线需求曲线与总支出（`TE`）**：上半段**富有弹性（elastic）**，涨价使 `TE` 降；**中点（midpoint）**处为**单位弹性（unit elastic）**，实现**中点总收入最大（revenue maximised at the midpoint）**；下半段**缺乏弹性（inelastic）**，涨价使 `TE` 升。
- **需求弹性三大决定因素**：**替代可能性（substitution possibilities，有无相近替代品 close substitutes）**、**预算占比（budget share）**、**时间跨度（time）**。经典案例：**香烟税（cigarette tax，青少年弹性更大）**、**奢侈品税（luxury tax，游艇弹性大导致税收远低于预期）**、**糖税（sugar tax，健康目标希望富有弹性，增收目标希望缺乏弹性）**、**缉毒执法与盗窃率（drug enforcement & theft）**、**澳科大附近的奶茶店（bubble tea near MUST）**。
- **交叉与收入弹性（必须保留正负号！）**：交叉弹性 `>0` 为**替代品（substitutes）**、`<0` 为**互补品（complements）**；收入弹性 `>0` 为**正常品（normal good）**，其中 `>1` 为**奢侈品（luxury）**，`<0` 为**劣等品（inferior good）**。
- **供给价格弹性（Price elasticity of supply）三大进阶考点（官方词表新增！）**：
  1. 四大决定因素：**投入灵活性（input flexibility）**、**投入品流动性（mobility of inputs）**、**生产替代投入品的能力（ability to produce substitute inputs）**、**时间（time）**；单一无替代投入造成**供给瓶颈（supply bottleneck）**或**独特投入（unique inputs）**会使供给缺乏弹性；**固定供给（fixed supply，如曼哈顿土地）**为垂直完全无弹性；**固定比例生产（constant proportions of production）**且投入价不变时呈水平完全有弹性。
  2. **直线供给曲线截距速判法**：正纵截距 → $\varepsilon > 1$；过原点（零截距）→ $\varepsilon = 1$；负纵截距 → $\varepsilon < 1$！
  3. **带转折点的劳动供给曲线（labour supply curve with a turning point）**：低工资段**替代效应占主导（substitution effect dominates）**，向上倾斜；高工资段**收入效应占主导（income effect dominates）**，买得起更多闲暇，向后弯曲！

### 第 5 章：需求与消费者选择（Chapter 5: Demand）
- **必需品需求（Needs，维持生存 subsistence 所需）** vs **欲望（wants，取决于价格）**；构成需求须同时**愿意且有能力支付（willing and able to pay）**。
- **需求规律（Law of demand）**与**显性成本 + 隐性成本（explicit costs + implicit costs）**：隐性成本含**时间成本 / 时间的机会成本 / 排队成本（time cost / opportunity cost of time / waiting in line）**，即使是**免费物品（free goods）**也有时间成本，且高收入者**时间价值（value of time）**更高。
- **效用（Utility，单位为效用单位 utils）**、**总效用（total utility）**、**边际效用（marginal utility，`MU`）**与**边际效用递减规律（Law of Diminishing Marginal Utility）**；注：官方词表特别提示课件某页曾写作 `Law of Diminishing Marginal Returns`，语境实指边际效用递减。
- **理性支出规则（Rational Spending Rule，课件经典例题“莎拉的均衡” `Sarah's equilibrium`：`MUC/PC = MUV/PV`）**：固定预算内使所有商品的**每美元边际效用（marginal utility per dollar，`MU/P`）**相等，达到**最优消费组合（optimal combination）**。
- **名义价格（Nominal price，绝对货币标价）** vs **实际价格（real price，剔除通胀 inflation 后的相对价格）**。
- **不可分商品（Indivisible goods，如电影票）**呈现**阶梯形需求曲线（stair-step demand curve）**；**市场需求曲线（market demand curve）** = 个人需求曲线**水平加总**（相同个人需求时直接乘以人数）；**总消费者剩余（total consumer surplus）** = 需求曲线下、价格线上的面积。

---

## 四、三大题型考场实战与避坑指南

### 1. 选择题（15 题 / 30%）十大高危术语避坑清单

| 易混词对 | 正确区分要点 |
| :--- | :--- |
| 需求（`demand`）vs 需求量（`quantity demanded`） | 前者是整条曲线，非自身价格因素导致**整条曲线平移（shift，$D \to D'$）**；后者是特定价格下一点，自身价格变动导致**沿曲线移动（movement along）** |
| 供给（`supply`）vs 供给量（`quantity supplied`） | 同上；也别把水平解读与垂直解读搞混 |
| 超额供给 / 过剩（`excess supply`）vs 生产者剩余（`producer surplus`） | 前者是过剩数量（$Q_s - Q_d$）；后者是卖方货币剩余面积（售价 − 保留价） |
| 超额需求 / 短缺（`excess demand`）vs 消费者剩余（`consumer surplus`） | 前者是短缺数量（$Q_d - Q_s$）；后者是买方货币剩余面积（保留价 − 实付价），绝非企业收入 |
| 会计利润（`accounting profit`）vs 经济利润（`economic profit`）vs 正常利润（`normal profit`） | 会计利润 = 经济利润 + 正常利润；正常利润 = **隐性成本（implicit costs）**，**绝不是亏损** |
| 经济利润（`economic profit`）vs 经济租金（`economic rent`） | 自由进出下长期**经济利润（economic profit）**趋于 0；不可复制投入的**经济租金（economic rent）**长期可为正 |
| 机会成本（`opportunity cost`）vs 沉没成本（`sunk cost`） | 前者是**向前看的前瞻性成本（forward-looking cost）**，决定下一步选择；后者是**向后看的回顾性成本（backward-looking cost）**，必须忽略 |
| 价格接受者（`price taker`）vs 价格制定者（`price setter`） | 完全竞争是**价格接受者（price taker，`P = MR`）**；垄断、寡头、垄断竞争是**价格制定者（price setter，`MR < P`）**，且垄断**没有供给曲线** |
| 1890 年《谢尔曼法》（`Sherman Act`）vs 1914 年《克莱顿法》（`Clayton Act`） | 《谢尔曼法》禁止**合谋建立垄断**；《克莱顿法》禁止**削弱竞争的兼并与收购** |
| 负外部性（`negative externality`，`XC`）vs 正外部性（`positive externality`，`XB`） | 负外部性 `SMC = PMC + XC` → 过度生产（`QPVT > QSOC`），用**从量税（per unit tax）**矫正；正外部性 `MBSOC = MBPVT + XB` → 生产不足（`QPVT < QSOC`），用**从量补贴（per unit subsidy）**矫正 |

### 2. 简答题（5 题 / 30%，每题 6 分）四步模板与高频押题

**四步踩分结构**：① 写出准确英文术语与定义（1–2 分）→ ② 展开机制、公式或成立条件（2–3 分）→ ③ 配迷你草图或课件实例（1 分）→ ④ 明确结论（1 分）。

**十大最可能命中的 6 分简答母题**：
1. 为什么完全竞争企业在亏损时短期仍可能继续生产？什么条件下必须停产？（Ch. 6）
2. 解释**成本不变行业（constant-cost industry）**、**成本递增行业（increasing-cost industry）**、**成本递减行业（decreasing-cost industry）**下的长期供给曲线（`LRS`）为何形状不同。（Ch. 6）
3. 区分三种利润，并说明为什么自由进出与信息透明会让**节约成本创新（cost-saving innovation）**带来的经济利润归零，而**经济租金（economic rent）**却能长期存在。（Ch. 7）
4. 区分**经济效率（economic efficiency）**与**工程效率（engineering efficiency）**；为什么对取暖油实行**价格上限（price ceiling）**或对面包实行**价格补贴（price subsidy）**会造成无谓损失 `DWL`，而**收入转移（income transfers）**更有效率？（Ch. 7）
5. 为什么垄断者**没有供给曲线**、且其边际收入 `MR` 低于价格 `P`？用 `TC = F + M × Q` 解释何为**自然垄断（natural monopoly）**。（Ch. 8）
6. 对比自然垄断的监管方式——**国有经营（state-owned）**配合**固定月费加使用费（fixed monthly fee plus usage fee）**、**成本加成管制（cost-plus regulation）**、**独家承包（exclusive contracting）**、**拆分（break up）**、**不干预（ignoring monopoly）**——各自的优缺点。（Ch. 8）
7. 解释**价格歧视门槛法（hurdle method）**与**完全价格歧视（perfect price discrimination）**对产量、`CS`、`PS` 和 `DWL` 的不同影响。（Ch. 8）
8. 为什么**卡特尔（cartel，如 OPEC）**协议不稳定？**重复囚徒困境（repeated prisoner's dilemma）**中的**以牙还牙策略（tit-for-tat）**，以及**承诺机制（commitment device）**与**心理激励（psychological incentives）**如何缓解囚徒困境与承诺问题？（Ch. 9）
9. 陈述**科斯定理（Coase Theorem，区分效率与财富分配）**，说明何种情况下需要**分区法规（zoning laws）**、**排放标准（emission standards）**等法律补救。（Ch. 11）
10. 为什么最优污染量不是零？对比**碳税（carbon tax）**与**可交易许可证（tradable permits）**如何通过使各企业的**污染减排边际成本（marginal cost of pollution abatement）**相等来实现最低成本减排。（Ch. 11）

### 3. 长问答/计算大题（2 题 / 40%，每题 20 分）五大核心母题预测

1. **母题一：完全竞争成本表 + 短期停产 + 长期进出动态（Ch. 6 + Ch. 7）**
   - 典型拆问：补全成本表 → `P = MC` 求最优产量与利润 → 价格下跌时的停产判断（`P < AVC`）→ 长期市场进入退出与 `P = MC = minimum ATC` 均衡。
2. **母题二：供需方程 + 税收 / 价格上限 / 下限 / 补贴福利量化（Ch. 3 + Ch. 7）**
   - 典型拆问：求原均衡 $P^*, Q^*$ 与 `CS, PS` → 施加**价格上限（price ceiling）**或**价格补贴（price subsidy，含世界价格 world price）**后的新交易量 → 计算新 `CS, PS`、**政府财政损失（government losses）**或**税收收入（tax revenue）**与 `DWL` → 评价效率与公平，并比较**收入转移（income transfers）**替代方案。
3. **母题三：线性需求垄断企业定价、利润、`DWL` 与价格歧视（Ch. 8）**
   - 典型拆问：由线性需求写 `MR` → 结合 `TC = F + M × Q` 或给定 `MC`，令 `MR = MC` 求 $Q_M, P_M$ 与利润 → 对比竞争基准 $Q_C, P_C$ → 计算 `CS, PS, DWL` 并画图 → 讨论**完全价格歧视（perfect price discrimination）**或**门槛法（hurdle method）**后的产量与总剩余变化。
4. **母题四：博弈论双人收益矩阵 + 重复博弈 + 序贯决策树（Ch. 9）**
   - 典型拆问：识别三要素 → 找双方**占优/劣势策略（dominant / dominated strategy）**与**纳什均衡（Nash equilibrium）** → 判定**囚徒困境（prisoner's dilemma）** → 改为**序贯决策（sequential decisions）**画**决策树（decision tree）**倒推，检验**先/后行者优势（first / last mover advantage）**及**可信威胁与承诺机制（credible threat / commitment device）**。
5. **母题五：外部性（排污/养蜂）量化 + 科斯谈判 + 排污税/可交易许可（Ch. 11）**
   - 典型拆问：用 `PMC/SMC` 或 `MBPVT/MBSOC` 求 `QPVT` vs `QSOC` → 画图并算 `DWL` → 求所需**从量税（per unit tax）**或**从量补贴（per unit subsidy）** → 给定多企业减排边际成本表，对比统一标准 vs 排污税 / **拍卖可交易排污许可（auctioning tradable permits）**的总减排成本节约。
