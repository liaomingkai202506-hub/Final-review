// 饮食规划、横琴/澳门分区采购清单与运动健身预留槽位默认配置。
// 针对 175cm / 75kg 泡芙型男生（低肌肉、高体脂、无虾过敏、完整厨房）。
import { daysBetween, shiftDate } from './dates.js';

export const SHOPPING_PREP_DATE = '2026-12-29'; // 采购备菜日（周二去横琴 & 澳门超市）
export const DIET_START_DATE = '2026-12-30';    // 食谱正式开跑第 1 天（周三）

export const DIET_PROFILE = {
  heightCm: 175,
  startWeightKg: 75,
  goalLabel: '温和减脂 · 保肌塑形',
  allergyNote: '无虾版 · 避开含贝类蚝油（改用香菇素蚝油）',
  kcalTarget: [1750, 1900],
  kcalGoal: 1820,
  proteinGoal: 138,
  carbsGoal: 180,
  fatGoal: 50,
  waterCupsGoal: 9, // 9 × 250ml = 2,250ml
  cupMl: 250,
};

export const MEAL_SLOTS = [
  { id: 'breakfast', label: '早餐', time: '08:00' },
  { id: 'lunch', label: '午餐', time: '12:30' },
  { id: 'snack', label: '下午加餐', time: '16:00' },
  { id: 'dinner', label: '晚餐', time: '18:30' },
];

export const WEEKDAY_NAMES = {
  1: '周一',
  2: '周二',
  3: '周三',
  4: '周四',
  5: '周五',
  6: '周六',
  7: '周日',
};

// 按 ISO 星期 1（周一）~ 7（周日）映射
export const WEEK_MEALS = {
  1: {
    theme: '绿叶优先 · 清爽开局',
    meals: {
      breakfast: {
        title: '燕麦低脂奶 + 双蛋',
        items: ['纯燕麦片 50g（生重）', '低脂纯牛奶 250ml', '水煮蛋或少油煎蛋 2个'],
        kcal: 440, protein: 28, carbs: 46, fat: 14,
        prep: '燕麦加牛奶微波 2 分钟或小锅煮 3 分钟即可，鸡蛋提前煮好更省事。',
      },
      lunch: {
        title: '嫩煎黑椒鸡胸 + 蒜蓉白灼生菜',
        items: ['杂粮饭 160g（熟重，约1平碗）', '鸡胸肉 180g（生重）', '生菜 250g（白灼淋少许生抽蒜末）'],
        kcal: 590, protein: 48, carbs: 58, fat: 14,
        prep: '鸡胸切片用生抽+黑胡椒+半勺淀粉+2勺水抓匀腌 10 分钟，喷薄油中大火快煎 3 分钟。',
      },
      snack: {
        title: '无糖酸奶 + 苹果',
        items: ['无糖酸奶（优先希腊风味）150g', '苹果 1个'],
        kcal: 190, protein: 12, carbs: 26, fat: 3,
        prep: '下午 4 点左右吃，防止晚饭饿过头暴食。',
      },
      dinner: {
        title: '菠菜豆腐瘦肉片汤 + 甜玉米',
        items: ['甜玉米 1根', '猪里脊 180g（生重，切薄片）', '北豆腐 150g + 菠菜 200g'],
        kcal: 540, protein: 48, carbs: 46, fat: 14,
        prep: '猪里脊加少许生抽、料酒、半勺淀粉抓匀；水开先下豆腐，再逐片滑入肉片和焯过水的菠菜，几乎零额外油。',
      },
    },
  },
  2: {
    theme: '瘦牛补铁 · 巴沙鱼轻晚餐',
    meals: {
      breakfast: {
        title: '全麦吐司滑蛋 + 无糖豆浆',
        items: ['全麦吐司 2片', '少油滑蛋 2个', '无糖豆浆 300ml', '黄瓜 半根'],
        kcal: 430, protein: 27, carbs: 46, fat: 13,
        prep: '鸡蛋加 2 勺水打散，不粘锅喷薄油小火推成嫩滑蛋，夹进吐司很香。',
      },
      lunch: {
        title: '彩椒炒瘦牛肉 + 蒜炒菜心',
        items: ['杂粮饭 160g（熟重）', '瘦牛肉（牛霖/牛腱）180g（生重）', '彩椒 1个 + 菜心 200g'],
        kcal: 620, protein: 46, carbs: 58, fat: 17,
        prep: '牛肉逆纹切薄片，生抽+黑胡椒+半勺淀粉腌 10 分钟，热锅快炒变色即出锅。',
      },
      snack: {
        title: '原味坚果 + 圣女果',
        items: ['原味杏仁/每日坚果 15g（一小把）', '圣女果 150g'],
        kcal: 160, protein: 5, carbs: 14, fat: 9,
        prep: '坚果补充优质脂肪，注意控制在一小把（约 10 颗杏仁）以内。',
      },
      dinner: {
        title: '蒜香煎巴沙鱼柳 + 荞麦面',
        items: ['干荞麦面 50g（生重）', '巴沙鱼柳 200g（生重）', '烫生菜 200g'],
        kcal: 510, protein: 42, carbs: 48, fat: 12,
        prep: '巴沙鱼解冻吸干水分，撒黑胡椒海盐和蒜末双面煎至微金黄；荞麦面煮 4 分钟拌减盐生抽和醋。',
      },
    },
  },
  3: {
    theme: '去皮鸡腿换口味 · 番茄滑肉汤',
    meals: {
      breakfast: {
        title: '燕麦无糖豆浆 + 双蛋',
        items: ['纯燕麦片 50g（生重）', '无糖豆浆 300ml', '水煮蛋 2个'],
        kcal: 420, protein: 28, carbs: 44, fat: 13,
        prep: '无糖豆浆粉冲开直接泡快熟燕麦，3 分钟搞定。',
      },
      lunch: {
        title: '蒜香煎去皮鸡腿肉 + 西兰花',
        items: ['杂粮饭 160g（熟重）', '去皮鸡腿肉 180g（生重）', '西兰花 200g（焯水或少油蒜炒）'],
        kcal: 610, protein: 44, carbs: 58, fat: 18,
        prep: '鸡腿肉去皮后比鸡胸嫩得多，生抽+素蚝油+黑胡椒腌好，小火煎出焦香。',
      },
      snack: {
        title: '无糖酸奶 + 苹果',
        items: ['无糖酸奶 150g', '苹果 1个'],
        kcal: 190, protein: 12, carbs: 26, fat: 3,
        prep: '可以把苹果切丁拌进无糖酸奶里，口感更好。',
      },
      dinner: {
        title: '番茄滑肉金针菇汤 + 烤/蒸红薯',
        items: ['红薯 150g', '猪里脊 150g（生重）+ 鸡蛋 1个', '番茄 1个 + 金针菇 100g'],
        kcal: 530, protein: 42, carbs: 54, fat: 13,
        prep: '少油把番茄炒出汁加水烧开，下金针菇、滑入腌好的肉片，最后淋入蛋液。',
      },
    },
  },
  4: {
    theme: '耐放菌菇上线 · 番茄酸汤鱼',
    meals: {
      breakfast: {
        title: '全麦吐司煎蛋 + 低脂牛奶',
        items: ['全麦吐司 2片', '少油煎蛋 2个', '低脂纯牛奶 250ml'],
        kcal: 440, protein: 28, carbs: 47, fat: 14,
        prep: '煎蛋喷一下油撒黑胡椒即可，不加沙拉酱和番茄酱。',
      },
      lunch: {
        title: '杏鲍菇青椒炒鸡胸',
        items: ['杂粮饭 160g（熟重）', '鸡胸肉 180g（生重）', '杏鲍菇 + 青椒 + 胡萝卜 共 200g'],
        kcal: 590, protein: 47, carbs: 60, fat: 13,
        prep: '杏鲍菇先干煸逼出水分再合炒，口感像肉一样弹牙。',
      },
      snack: {
        title: '原味坚果 + 圣女果',
        items: ['原味坚果 15g', '圣女果 150g'],
        kcal: 160, protein: 5, carbs: 14, fat: 9,
        prep: '复习/工作间隙的便携抗饿组合。',
      },
      dinner: {
        title: '番茄酸汤巴沙鱼豆腐 + 荞麦面',
        items: ['干荞麦面 50g（生重）', '巴沙鱼柳 200g + 北豆腐 150g', '番茄 1个 + 凉拌黄瓜木耳 150g'],
        kcal: 560, protein: 49, carbs: 50, fat: 14,
        prep: '番茄炒软加水煮沸放豆腐与鱼柳煮 5 分钟；黄瓜木耳淋 0 脂油醋汁。',
      },
    },
  },
  5: {
    theme: '高蛋白牛肉日 · 清爽快炒收尾',
    meals: {
      breakfast: {
        title: '燕麦低脂奶 + 双蛋',
        items: ['纯燕麦片 50g（生重）', '低脂纯牛奶 250ml', '水煮蛋 2个'],
        kcal: 440, protein: 28, carbs: 46, fat: 14,
        prep: '固定高效早餐模板，省心不费脑。',
      },
      lunch: {
        title: '瘦牛肉炒西兰花',
        items: ['杂粮饭 160g（熟重）', '瘦牛肉 180g（生重）', '西兰花 200g'],
        kcal: 610, protein: 46, carbs: 56, fat: 16,
        prep: '西兰花先沸水焯 1 分钟再下锅和滑炒好的牛肉合炒，用素蚝油+黑胡椒提味。',
      },
      snack: {
        title: '无糖酸奶 + 苹果',
        items: ['无糖酸奶 150g', '苹果 1个'],
        kcal: 190, protein: 12, carbs: 26, fat: 3,
        prep: '如果当天有运动，可以把酸奶换成 1 勺乳清蛋白粉。',
      },
      dinner: {
        title: '木耳胡萝卜炒猪里脊 + 裙带菜豆腐汤',
        items: ['甜玉米 1根', '猪里脊 180g（生重）', '泡发木耳/胡萝卜/黄瓜 200g + 裙带菜豆腐汤（豆腐 150g）'],
        kcal: 540, protein: 48, carbs: 48, fat: 14,
        prep: '干裙带菜提前温水泡 5 分钟，和豆腐块煮滚淋几滴香油/生抽即可。',
      },
    },
  },
  6: {
    theme: '周末换花样 · 荞麦面主餐',
    meals: {
      breakfast: {
        title: '全麦吐司滑蛋 + 无糖豆浆',
        items: ['全麦吐司 2片', '少油滑蛋 2个', '无糖豆浆 300ml'],
        kcal: 420, protein: 27, carbs: 44, fat: 13,
        prep: '周末可以慢慢吃，细嚼慢咽更有饱腹感。',
      },
      lunch: {
        title: '黑椒去皮鸡腿拌荞麦面',
        items: ['干荞麦面 70g（生重）', '去皮鸡腿肉 180g（生重）', '凉拌黄瓜番茄 200g（配 0 脂油醋汁）'],
        kcal: 620, protein: 44, carbs: 64, fat: 16,
        prep: '荞麦面煮好过凉白开更劲道，盖上现煎黑椒鸡腿肉丁和油醋汁黄瓜。',
      },
      snack: {
        title: '原味坚果 + 圣女果',
        items: ['原味坚果 15g', '圣女果 150g'],
        kcal: 160, protein: 5, carbs: 14, fat: 9,
        prep: '如果当天有复习或出门办事，带一小把坚果和圣女果最抗饿。',
      },
      dinner: {
        title: '蒜香煎巴沙鱼柳 + 杂粮饭',
        items: ['杂粮饭 100g（熟重，约大半碗）', '巴沙鱼柳 200g（生重）', '蒜炒金针菇彩椒 200g'],
        kcal: 510, protein: 42, carbs: 46, fat: 12,
        prep: '晚餐主食减量，鱼肉和菌菇提供足够饱腹感。',
      },
    },
  },
  7: {
    theme: '清库存备菜日 · 迎接新一周',
    meals: {
      breakfast: {
        title: '燕麦酸奶碗 + 双蛋',
        items: ['纯燕麦片 50g（生重）', '无糖酸奶 150g', '水煮蛋 2个'],
        kcal: 430, protein: 29, carbs: 42, fat: 13,
        prep: '燕麦用少量热水泡软后拌入无糖酸奶，顺手清理冰箱酸奶库存。',
      },
      lunch: {
        title: '葱爆/青椒瘦牛肉 + 焯水西兰花',
        items: ['杂粮饭 160g（熟重）', '瘦牛肉 180g（生重）', '青椒 + 西兰花 200g'],
        kcal: 610, protein: 46, carbs: 56, fat: 16,
        prep: '大火快炒青椒葱段和瘦牛肉，香气足且控油。',
      },
      snack: {
        title: '苹果（或乳清蛋白 1 勺）',
        items: ['苹果 1个', '（可选）乳清蛋白粉 1勺冲水'],
        kcal: 180, protein: 18, carbs: 22, fat: 1,
        prep: '本轮最后一天（周二），顺便安排新一轮横琴/澳门采购与分袋备菜。',
      },
      dinner: {
        title: '嫩煎鸡胸肉 + 番茄木耳豆腐汤',
        items: ['红薯 150g', '鸡胸肉 180g（生重）', '番茄 1个 + 豆腐 150g + 木耳少许'],
        kcal: 540, protein: 51, carbs: 52, fat: 12,
        prep: '把冰箱剩下的番茄、豆腐、木耳一锅煮汤，轻盈收官本周。',
      },
    },
  },
};

export const SHOPPING_ITEMS = [
  // 横琴超市（干货 / 主食 / 调料，过关安全）
  { id: 'hq_oats', zone: 'hengqin', cat: '主食与干粮', name: '纯燕麦片（快熟原味）', qty: '1 袋（500g–1kg）', note: '看配料表只有燕麦，不买水果脆片，够吃 2–4 周' },
  { id: 'hq_rice', zone: 'hengqin', cat: '主食与干粮', name: '杂粮米 / 三色糙米', qty: '1 袋（1kg）', note: '与白米 1:1 混煮，够吃 2 周' },
  { id: 'hq_soba', zone: 'hengqin', cat: '主食与干粮', name: '干荞麦面（非油炸）', qty: '1 袋（400–500g）', note: '选荞麦粉排在配料表前两位的' },
  { id: 'hq_toast', zone: 'hengqin', cat: '主食与干粮', name: '全麦吐司（低糖低油）', qty: '1 袋（6–8 片）', note: '全麦粉尽量排第一位' },
  { id: 'hq_soymilk', zone: 'hengqin', cat: '干菜与补给', name: '无糖豆浆粉', qty: '1 袋', note: '比拎液体省重量，早餐冲泡快' },
  { id: 'hq_woodear', zone: 'hengqin', cat: '干菜与补给', name: '干黑木耳', qty: '1 小袋', note: '耐放不坏，泡发即可凉拌或炒肉' },
  { id: 'hq_wakame', zone: 'hengqin', cat: '干菜与补给', name: '干裙带菜', qty: '1 小袋', note: '丢进豆腐汤里 3 分钟搞定' },
  { id: 'hq_nuts', zone: 'hengqin', cat: '干菜与补给', name: '原味每日坚果 / 杏仁', qty: '1 袋（约 100g）', note: '选原味无盐无糖，别买油炸款' },
  { id: 'hq_starch', zone: 'hengqin', cat: '干菜与补给', name: '玉米淀粉', qty: '1 小袋', note: '腌瘦肉必备，少油炒也不柴' },
  { id: 'hq_whey', zone: 'hengqin', cat: '干菜与补给', name: '乳清蛋白粉（可选）', qty: '1 罐', note: '懒得做肉时 1 勺补 24g 蛋白；注意乳制品单次过关限重约 1kg' },
  { id: 'hq_soy', zone: 'hengqin', cat: '低卡调味（无海鲜）', name: '减盐生抽 + 料酒', qty: '各 1 瓶', note: '买一次够用 1–2 个月' },
  { id: 'hq_vegoyster', zone: 'hengqin', cat: '低卡调味（无海鲜）', name: '香菇素蚝油', qty: '1 瓶', note: '避开普通含贝类蚝油，虾过敏更安心' },
  { id: 'hq_pepper', zone: 'hengqin', cat: '低卡调味（无海鲜）', name: '黑胡椒海盐 + 蒜粉/辣椒粉', qty: '各 1 瓶', note: '煎肉提香不加热量' },
  { id: 'hq_vinegar', zone: 'hengqin', cat: '低卡调味（无海鲜）', name: '0 脂油醋汁', qty: '1 瓶', note: '拌生菜、黄瓜、木耳神器' },
  { id: 'hq_oil', zone: 'hengqin', cat: '低卡调味（无海鲜）', name: '喷雾橄榄油（或橄榄油+喷油壶）', qty: '1 瓶', note: '控油最直观的工具' },
  { id: 'hq_corn', zone: 'hengqin', cat: '根茎可选（注意总重≤5kg）', name: '甜玉米 / 真空玉米棒', qty: '2 根', note: '横琴顺手带或澳门买都行' },
  { id: 'hq_sweetpot', zone: 'hengqin', cat: '根茎可选（注意总重≤5kg）', name: '红薯', qty: '2 个（约 300–400g）', note: '耐放不坏，蒸烤皆可' },

  // 澳门本地超市（来来 / 新苗 / 百佳 / 泰丰 · 生鲜肉蛋奶菜）
  { id: 'mo_eggs', zone: 'macau', cat: '高蛋白肉蛋奶', name: '新鲜鸡蛋', qty: '20 个（2 盒）', note: '鲜蛋禁从内地携带，必须在澳门买' },
  { id: 'mo_chicken_b', zone: 'macau', cat: '高蛋白肉蛋奶', name: '鸡胸肉', qty: '600g', note: '够 3 顿，买回切片腌好分袋' },
  { id: 'mo_chicken_t', zone: 'macau', cat: '高蛋白肉蛋奶', name: '鸡腿肉 / 去骨鸡腿扒', qty: '400g', note: '回家去皮，够 2 顿，比鸡胸嫩很多' },
  { id: 'mo_pork', zone: 'macau', cat: '高蛋白肉蛋奶', name: '猪里脊 / 猪柳（纯瘦）', qty: '550g', note: '替代虾仁的高蛋白低脂主力，够 3 顿' },
  { id: 'mo_beef', zone: 'macau', cat: '高蛋白肉蛋奶', name: '瘦牛肉（牛霖/牛腱/瘦牛排）', qty: '600g', note: '避开肥牛卷，够 3 顿' },
  { id: 'mo_fish', zone: 'macau', cat: '高蛋白肉蛋奶', name: '冷冻巴沙鱼柳 / 龙利鱼柳', qty: '600g', note: '无刺好煎；若所有水产都不吃则换猪里脊/鸡腿肉' },
  { id: 'mo_tofu', zone: 'macau', cat: '高蛋白肉蛋奶', name: '北豆腐 / 嫩豆腐', qty: '2–3 盒（600–750g）', note: '煮汤补植物蛋白和钙' },
  { id: 'mo_milk', zone: 'macau', cat: '高蛋白肉蛋奶', name: '脱脂或低脂纯牛奶', qty: '1 L（1 大盒）', note: '刚好喝 3–4 天不浪费' },
  { id: 'mo_yogurt', zone: 'macau', cat: '高蛋白肉蛋奶', name: '无糖酸奶（优先希腊风味）', qty: '1 大桶（700g–1kg）', note: '看配料表无白砂糖，高蛋白更抗饿' },
  { id: 'mo_lettuce', zone: 'macau', cat: '绿叶菜（第 1–3 天先吃：周三至周五）', name: '生菜', qty: '2 颗', note: '先吃绿叶菜，避免放烂' },
  { id: 'mo_spinach', zone: 'macau', cat: '绿叶菜（第 1–3 天先吃：周三至周五）', name: '菠菜 + 菜心', qty: '各 1 把', note: '第 1 天（周三）煮汤、第 2 天（周四）蒜炒' },
  { id: 'mo_broccoli', zone: 'macau', cat: '耐放蔬菜（第 3–7 天吃：周五至下周二）', name: '西兰花', qty: '2 颗', note: '冰箱放一周不坏，饱腹感强' },
  { id: 'mo_tomato', zone: 'macau', cat: '耐放蔬菜（第 3–7 天吃：周五至下周二）', name: '番茄', qty: '5 个', note: '做酸汤鱼、滑肉汤、凉拌' },
  { id: 'mo_cucumber', zone: 'macau', cat: '耐放蔬菜（第 3–7 天吃：周五至下周二）', name: '黄瓜', qty: '3 根', note: '早餐搭配、凉拌、快炒' },
  { id: 'mo_pepper', zone: 'macau', cat: '耐放蔬菜（第 3–7 天吃：周五至下周二）', name: '彩椒 / 青椒', qty: '3 个', note: '炒牛肉、炒鸡胸提色提味' },
  { id: 'mo_carrot', zone: 'macau', cat: '耐放蔬菜（第 3–7 天吃：周五至下周二）', name: '胡萝卜', qty: '2 根', note: '耐放百搭' },
  { id: 'mo_mushroom', zone: 'macau', cat: '耐放蔬菜（第 3–7 天吃：周五至下周二）', name: '金针菇 + 杏鲍菇', qty: '金针菇 2 包 + 杏鲍菇 2 根', note: '增加咀嚼感与鲜味' },
  { id: 'mo_aromatics', zone: 'macau', cat: '葱姜蒜与水果', name: '大蒜 + 生姜 + 小葱', qty: '蒜 1–2 头、姜 1 块、葱 1 把', note: '完整厨房提香灵魂' },
  { id: 'mo_fruits', zone: 'macau', cat: '葱姜蒜与水果', name: '苹果 + 圣女果', qty: '苹果 4 个 + 圣女果 1 盒', note: '低 GI 水果，加餐抗饿' },
];

export const KITCHEN_RULES = [
  {
    title: '吃饭顺序：菜 → 肉蛋 → 主食',
    body: '先吃膳食纤维和蛋白质再吃碳水，显著减缓餐后血糖飙升，是减少内脏与腹部软脂肪最省力的习惯。',
  },
  {
    title: '嫩肉万能腌法（鸡胸 / 猪里脊 / 牛肉通用）',
    body: '切片后加 1 勺生抽 + 黑胡椒 + 半勺料酒 + 半勺玉米淀粉 + 2 勺清水抓匀腌 10 分钟。喷薄油中大火快炒变色立刻盛出，嫩滑不柴。',
  },
  {
    title: '采购日半小时备菜法（周二晚上做完省一半时间）',
    body: '肉买回来按 180g/份切好腌好分袋：第 1–3 天（周三至周五）吃的放冷藏，第 4–7 天吃的放冷冻（提前一晚移冷藏解冻）。杂粮饭一次煮 3 顿量分盒，15 分钟开饭。',
  },
  {
    title: '横琴过关红线备忘',
    body: '普通旅客严禁无证携带生肉、熟肉（含真空即食鸡胸）、鲜鸡蛋、鲜叶菜入澳；自用干货/奶制品等单日总重勿超 5kg。肉蛋奶菜直接在澳门本地超市买最省心。',
  },
];

// 运动健身预留槽位（周一 ~ 周日），默认标为预留/待激活，用户可随时点任意一天编辑或打卡
export const DEFAULT_FITNESS_SLOTS = {
  1: { title: '上肢推 / 拉训练（预留位）', type: 'reserved', duration: '35 min', note: '待饮食稳定后填入：俯卧撑/哑铃推举/划船等基础复合动作' },
  2: { title: '休息 / 餐后散步', type: 'rest', duration: '20 min', note: '轻活动促进消化，不给身体额外压力' },
  3: { title: '下肢与核心训练（预留位）', type: 'reserved', duration: '35 min', note: '待饮食稳定后填入：深蹲/弓步蹲/平板支撑，提升基础代谢' },
  4: { title: '休息 / 拉伸放松', type: 'rest', duration: '15 min', note: '久坐学习后拉伸肩颈与髋部' },
  5: { title: '全身复合训练（预留位）', type: 'reserved', duration: '35 min', note: '待饮食稳定后填入：拉背 + 卧推/俯卧撑 + 核心循环' },
  6: { title: '自由活动 / 户外快走', type: 'cardio', duration: '30 min', note: '结合周末采购顺便拉高日常步数（目标 8,000+ 步）' },
  7: { title: '完全休息与周复盘', type: 'rest', duration: '', note: '早起空腹记录体重与肚脐腰围变化' },
};

export function dayTotals(cycleDay) {
  const day = WEEK_MEALS[cycleDay] || WEEK_MEALS[1];
  return MEAL_SLOTS.reduce(
    (acc, slot) => {
      const m = day.meals[slot.id];
      if (!m) return acc;
      acc.kcal += m.kcal;
      acc.protein += m.protein;
      acc.carbs += m.carbs;
      acc.fat += m.fat;
      return acc;
    },
    { kcal: 0, protein: 0, carbs: 0, fat: 0 }
  );
}

/**
 * 返回任意日期对应的食谱排期状态：
 * - 12/29 为采购日，12/30 起按每 7 天一轮（周三 第1天 ~ 下周二 第7天）循环。
 */
export function dietPlanForDate(date) {
  const diff = daysBetween(DIET_START_DATE, date);
  if (diff < 0) {
    return {
      started: false,
      isShopDay: date === SHOPPING_PREP_DATE,
      daysUntilStart: -diff,
      cycleDay: 1,
      weekIndex: 0,
      plan: WEEK_MEALS[1],
      totals: dayTotals(1),
    };
  }
  const cycleDay = (diff % 7) + 1;
  const weekIndex = Math.floor(diff / 7) + 1;
  return {
    started: true,
    isShopDay: false,
    daysUntilStart: 0,
    cycleDay,
    weekIndex,
    plan: WEEK_MEALS[cycleDay] || WEEK_MEALS[1],
    totals: dayTotals(cycleDay),
  };
}

/** 返回当前所处 7 天食谱周期的起始日（若尚未到 12/30，则返回 12/30） */
export function currentCycleStartDate(refDate) {
  const diff = daysBetween(DIET_START_DATE, refDate);
  if (diff < 0) return DIET_START_DATE;
  return shiftDate(DIET_START_DATE, Math.floor(diff / 7) * 7);
}
