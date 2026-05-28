const S = (name, rating = 4.8) => ({ name, avatar: '👤', rating, verified: Math.random() > 0.3, soldCount: Math.floor(Math.random() * 50) + 5 });

const SELLERS = {
  alice: S('书虫小王', 4.9),
  bob: S('二手书老张', 4.7),
  carol: S('爱书人小美', 4.8),
  dave: S('毕业生小李', 4.5),
  eve: S('考研上岸学姐', 4.9),
  frank: S('文学爱好者', 4.6),
  grace: S('旧书阁', 4.8),
  henry: S('码农转行卖书', 4.7),
};

const DEFAULT_BOOKS = [
  // ===== 文学 (6) =====
  { id: 1, title: '百年孤独', author: '加西亚·马尔克斯', isbn: '9787544253994', category: '文学', condition: '九成新', price: 25, originalPrice: 55, desc: '经典名著，几乎全新，无任何笔记和折痕。', contact: '微信: book_lover_01', date: '2026-05-20', seller: SELLERS.alice, status: 'available', publisher: '南海出版公司', pages: 360, edition: '2017年第二版', location: '北京海淀', images: [], favorites: 128 },
  { id: 2, title: '活着', author: '余华', isbn: '9787530215319', category: '文学', condition: '七成新', price: 12, originalPrice: 28, desc: '有少量阅读痕迹，封面稍有磨损。', contact: '手机: 13800001001', date: '2026-05-19', seller: SELLERS.bob, status: 'available', publisher: '北京十月文艺出版社', pages: 192, edition: '2017年新版', location: '上海浦东', images: [], favorites: 95 },
  { id: 3, title: '小王子', author: '安东尼·德·圣-埃克苏佩里', isbn: '9787020042494', category: '文学', condition: '全新', price: 18, originalPrice: 32, desc: '买重了，全新未拆封。', contact: '微信: littleprince_fan', date: '2026-05-22', seller: SELLERS.carol, status: 'available', publisher: '人民文学出版社', pages: 120, edition: '2015年', location: '广州天河', images: [], favorites: 210 },
  { id: 4, title: '三体', author: '刘慈欣', isbn: '9787536692930', category: '文学', condition: '九成新', price: 28, originalPrice: 48, desc: '科幻迷必入，几乎全新，附赠书签。', contact: '微信: scifi_reader', date: '2026-05-22', seller: SELLERS.dave, status: 'available', publisher: '重庆出版社', pages: 416, edition: '2008年', location: '成都武侯', images: [], favorites: 335 },
  { id: 5, title: '人间失格', author: '太宰治', isbn: '9787544270878', category: '文学', condition: '全新', price: 15, originalPrice: 25, desc: '全新未读，因已读电子版故出手。', contact: '微信: book_worm', date: '2026-05-21', seller: SELLERS.eve, status: 'available', publisher: '浙江文艺出版社', pages: 176, edition: '2020年', location: '南京鼓楼', images: [], favorites: 89 },
  { id: 6, title: '围城', author: '钱钟书', isbn: '9787020024759', category: '文学', condition: '七成新', price: 10, originalPrice: 22, desc: '钱钟书代表作，有些泛黄但不影响阅读。', contact: '微信: classic_reader', date: '2026-05-13', seller: SELLERS.frank, status: 'available', publisher: '人民文学出版社', pages: 359, edition: '1991年', location: '武汉珞珈', images: [], favorites: 156 },

  // ===== 社科 (3) =====
  { id: 7, title: '社会心理学', author: '戴维·迈尔斯', isbn: '9787115539267', category: '社科', condition: '九成新', price: 45, originalPrice: 89, desc: '心理学经典教材，纸质很好，仅翻阅过一遍。', contact: '手机: 13800001003', date: '2026-05-17', seller: SELLERS.grace, status: 'available', publisher: '人民邮电出版社', pages: 560, edition: '第十一版', location: '杭州西湖', images: [], favorites: 67 },
  { id: 8, title: '万历十五年', author: '黄仁宇', isbn: '9787108009821', category: '社科', condition: '全新', price: 20, originalPrice: 36, desc: '历史经典，塑封完好。', contact: '手机: 13800001007', date: '2026-05-22', seller: SELLERS.alice, status: 'available', publisher: '生活·读书·新知三联书店', pages: 320, edition: '2006年增订版', location: '北京海淀', images: [], favorites: 182 },
  { id: 9, title: '乡土中国', author: '费孝通', isbn: '9787100024761', category: '社科', condition: '八成新', price: 15, originalPrice: 28, desc: '社会学必读书目，有少量标注。', contact: '微信: social_reader', date: '2026-05-14', seller: SELLERS.henry, status: 'available', publisher: '商务印书馆', pages: 130, edition: '2019年', location: '深圳南山', images: [], favorites: 73 },

  // ===== 教材 (3) =====
  { id: 10, title: '高等数学（第七版）上册', author: '同济大学数学系', isbn: '9787040396638', category: '教材', condition: '五成新', price: 8, originalPrice: 46, desc: '教材用书，笔记较多，但内容完整无缺页。', contact: '手机: 13800001002', date: '2026-05-18', seller: SELLERS.dave, status: 'available', publisher: '高等教育出版社', pages: 392, edition: '第七版', location: '南京鼓楼', images: [], favorites: 15 },
  { id: 11, title: '线性代数', author: '同济大学数学系', isbn: '9787040569575', category: '教材', condition: '七成新', price: 10, originalPrice: 35, desc: '线性代数经典教材，部分习题有解答。', contact: '微信: math_student', date: '2026-05-12', seller: SELLERS.dave, status: 'available', publisher: '高等教育出版社', pages: 280, edition: '第六版', location: '南京鼓楼', images: [], favorites: 22 },
  { id: 12, title: '大学物理（上）', author: '张三慧', isbn: '9787302002217', category: '教材', condition: '六成新', price: 12, originalPrice: 42, desc: '理工科基础课教材，实验报告夹在书中。', contact: '手机: 13800001012', date: '2026-05-10', seller: SELLERS.henry, status: 'available', publisher: '清华大学出版社', pages: 450, edition: '第四版', location: '深圳南山', images: [], favorites: 10 },

  // ===== 计算机 (4) =====
  { id: 13, title: '数据结构与算法分析', author: 'Mark Allen Weiss', isbn: '9787111539230', category: '计算机', condition: '九成新', price: 35, originalPrice: 69, desc: '计算机专业必读书，重点章节有标注。', contact: '微信: cs_student', date: '2026-05-21', seller: SELLERS.henry, status: 'available', publisher: '机械工业出版社', pages: 520, edition: '原书第三版', location: '深圳南山', images: [], favorites: 45 },
  { id: 14, title: 'JavaScript高级程序设计', author: 'Matt Frisbie', isbn: '9787115545381', category: '计算机', condition: '八成新', price: 42, originalPrice: 99, desc: '前端必读，有些章节用荧光笔标注过重点。', contact: '微信: js_dev', date: '2026-05-21', seller: SELLERS.henry, status: 'available', publisher: '人民邮电出版社', pages: 850, edition: '第四版', location: '深圳南山', images: [], favorites: 120 },
  { id: 15, title: 'Python编程：从入门到实践', author: 'Eric Matthes', isbn: '9787115428028', category: '计算机', condition: '九成新', price: 38, originalPrice: 79, desc: 'Python入门神书，书角略有磨损。', contact: '微信: python_coder', date: '2026-05-20', seller: SELLERS.carol, status: 'available', publisher: '人民邮电出版社', pages: 476, edition: '第三版', location: '广州天河', images: [], favorites: 200 },
  { id: 16, title: '深入理解计算机系统', author: 'Randal E. Bryant', isbn: '9787111544937', category: '计算机', condition: '九成新', price: 55, originalPrice: 129, desc: 'CSAPP经典教材，几乎全新。', contact: '微信: cs_major', date: '2026-05-23', seller: SELLERS.dave, status: 'available', publisher: '机械工业出版社', pages: 1048, edition: '原书第三版', location: '成都武侯', images: [], favorites: 88 },

  // ===== 外语 (3) =====
  { id: 17, title: '新概念英语2', author: '亚历山大', isbn: '9787560013473', category: '外语', condition: '七成新', price: 10, originalPrice: 29, desc: '有笔记，课后练习部分已完成。', contact: '手机: 13800001004', date: '2026-05-16', seller: SELLERS.eve, status: 'available', publisher: '外语教学研究出版社', pages: 200, edition: '新版', location: '杭州西湖', images: [], favorites: 55 },
  { id: 18, title: '大学英语四级词汇', author: '新东方', isbn: '9787553630847', category: '外语', condition: '六成新', price: 5, originalPrice: 22, desc: '四六级备考法宝，已顺利通过故出售。', contact: '手机: 13800001006', date: '2026-05-14', seller: SELLERS.bob, status: 'available', publisher: '浙江教育出版社', pages: 320, edition: '2023版', location: '上海浦东', images: [], favorites: 33 },
  { id: 19, title: '新概念英语3', author: '亚历山大', isbn: '9787560013480', category: '外语', condition: '八成新', price: 12, originalPrice: 29, desc: '英语进阶教材，前10课有少量笔迹。', contact: '微信: english_learner', date: '2026-05-11', seller: SELLERS.eve, status: 'available', publisher: '外语教学研究出版社', pages: 220, edition: '新版', location: '杭州西湖', images: [], favorites: 42 },

  // ===== 生活 (3) =====
  { id: 20, title: '断舍离', author: '山下英子', isbn: '9787549571352', category: '生活', condition: '九成新', price: 16, originalPrice: 36, desc: '整理生活的好书，读完感觉很有收获。', contact: '微信: minimal_life', date: '2026-05-19', seller: SELLERS.carol, status: 'available', publisher: '广西科学技术出版社', pages: 214, edition: '2014年', location: '广州天河', images: [], favorites: 95 },
  { id: 21, title: '如何阅读一本书', author: '莫提默·J·艾德勒', isbn: '9787100040945', category: '生活', condition: '八五成新', price: 22, originalPrice: 46, desc: '阅读方法论经典，书边有少量笔记。', contact: '手机: 13800001015', date: '2026-05-08', seller: SELLERS.grace, status: 'available', publisher: '商务印书馆', pages: 376, edition: '2014年新版', location: '北京海淀', images: [], favorites: 110 },
  { id: 22, title: '烹饪的常识', author: '哈罗德·麦基', isbn: '9787550206276', category: '生活', condition: '全新', price: 45, originalPrice: 88, desc: '食物科学入门必读，买来没时间看。', contact: '微信: foodie_book', date: '2026-05-24', seller: SELLERS.alice, status: 'available', publisher: '北京联合出版公司', pages: 480, edition: '2020年', location: '北京海淀', images: [], favorites: 60 },

  // ===== 历史 (4) =====
  { id: 23, title: '人类简史', author: '尤瓦尔·赫拉利', isbn: '9787508647357', category: '历史', condition: '九成新', price: 35, originalPrice: 68, desc: '全球畅销历史读物，几乎全新。', contact: '微信: history_fan', date: '2026-05-22', seller: SELLERS.frank, status: 'available', publisher: '中信出版社', pages: 440, edition: '2017年第二版', location: '武汉珞珈', images: [], favorites: 290 },
  { id: 24, title: '全球通史', author: '斯塔夫里阿诺斯', isbn: '9787301109489', category: '历史', condition: '八成新', price: 42, originalPrice: 88, desc: '世界史经典教材，上册页边有标注。', contact: '手机: 13800001020', date: '2026-05-15', seller: SELLERS.alice, status: 'available', publisher: '北京大学出版社', pages: 624, edition: '第七版', location: '北京海淀', images: [], favorites: 135 },
  { id: 25, title: '明朝那些事儿（壹）', author: '当年明月', isbn: '9787801655986', category: '历史', condition: '七成新', price: 8, originalPrice: 24, desc: '趣味历史读物，一口气读完，封面略有磨损。', contact: '微信: ming_reader', date: '2026-05-09', seller: SELLERS.bob, status: 'available', publisher: '中国友谊出版公司', pages: 298, edition: '2009年', location: '上海浦东', images: [], favorites: 175 },
  { id: 26, title: '万历十五年', author: '黄仁宇', isbn: '9787108009821', category: '历史', condition: '九成新', price: 18, originalPrice: 36, desc: '角度独特的历史著作，附赠书签一枚。', contact: '手机: 13800001021', date: '2026-05-20', seller: SELLERS.grace, status: 'available', publisher: '生活·读书·新知三联书店', pages: 320, edition: '2006年', location: '北京海淀', images: [], favorites: 142 },

  // ===== 哲学 (3) =====
  { id: 27, title: '苏菲的世界', author: '乔斯坦·贾德', isbn: '9787506341271', category: '哲学', condition: '八成新', price: 20, originalPrice: 39, desc: '哲学入门小说，以故事讲哲学史，极好读。', contact: '微信: philosophy_fan', date: '2026-05-18', seller: SELLERS.carol, status: 'available', publisher: '作家出版社', pages: 536, edition: '2017年新版', location: '广州天河', images: [], favorites: 165 },
  { id: 28, title: '理想国', author: '柏拉图', isbn: '9787100017598', category: '哲学', condition: '九成新', price: 25, originalPrice: 45, desc: '西方哲学源头之作，商务印书馆经典译本。', contact: '手机: 13800001022', date: '2026-05-10', seller: SELLERS.grace, status: 'available', publisher: '商务印书馆', pages: 448, edition: '2012年', location: '北京海淀', images: [], favorites: 90 },
  { id: 29, title: '中国哲学简史', author: '冯友兰', isbn: '9787301215692', category: '哲学', condition: '全新', price: 30, originalPrice: 52, desc: '了解中国哲学的经典入门书，塑封完好。', contact: '微信: chinese_phil', date: '2026-05-23', seller: SELLERS.frank, status: 'available', publisher: '北京大学出版社', pages: 342, edition: '2018年', location: '武汉珞珈', images: [], favorites: 78 },

  // ===== 科学 (3) =====
  { id: 30, title: '时间简史', author: '斯蒂芬·霍金', isbn: '9787535732309', category: '科学', condition: '八成新', price: 22, originalPrice: 45, desc: '霍金经典科普著作，带你理解宇宙的奥秘。', contact: '手机: 13800001023', date: '2026-05-16', seller: SELLERS.henry, status: 'available', publisher: '湖南科学技术出版社', pages: 264, edition: '2014年增订版', location: '深圳南山', images: [], favorites: 205 },
  { id: 31, title: '物种起源', author: '达尔文', isbn: '9787301058413', category: '科学', condition: '九成新', price: 28, originalPrice: 55, desc: '进化论奠基之作，商务印书馆经典版。', contact: '微信: science_lover', date: '2026-05-12', seller: SELLERS.grace, status: 'available', publisher: '北京大学出版社', pages: 400, edition: '2016年', location: '北京海淀', images: [], favorites: 115 },
  { id: 32, title: '从一到无穷大', author: '乔治·伽莫夫', isbn: '9787030105341', category: '科学', condition: '七成新', price: 15, originalPrice: 35, desc: '科普经典，用通俗语言讲述数学和物理的奇妙。', contact: '手机: 13800001024', date: '2026-05-07', seller: SELLERS.dave, status: 'available', publisher: '科学出版社', pages: 312, edition: '2002年新版', location: '成都武侯', images: [], favorites: 85 },

  // ===== 经济 (4) =====
  { id: 33, title: '思考，快与慢', author: '丹尼尔·卡尼曼', isbn: '9787508633558', category: '经济', condition: '九成新', price: 35, originalPrice: 69, desc: '诺贝尔经济学奖得主著作，行为经济学必读。', contact: '微信: econ_reader', date: '2026-05-19', seller: SELLERS.alice, status: 'available', publisher: '中信出版社', pages: 424, edition: '2015年', location: '北京海淀', images: [], favorites: 188 },
  { id: 34, title: '穷查理宝典', author: '彼得·考夫曼', isbn: '9787208102324', category: '经济', condition: '全新', price: 48, originalPrice: 99, desc: '查理·芒格智慧箴言录，买来未拆封。', contact: '手机: 13800001025', date: '2026-05-24', seller: SELLERS.carol, status: 'available', publisher: '中信出版社', pages: 556, edition: '2016年', location: '广州天河', images: [], favorites: 260 },
  { id: 35, title: '经济学原理（微观经济学分册）', author: '曼昆', isbn: '9787301256909', category: '经济', condition: '八成新', price: 30, originalPrice: 72, desc: '全球最流行的经济学入门教材，逻辑清晰。', contact: '手机: 13800001005', date: '2026-05-15', seller: SELLERS.eve, status: 'available', publisher: '北京大学出版社', pages: 524, edition: '第七版', location: '杭州西湖', images: [], favorites: 132 },
  { id: 36, title: '国富论', author: '亚当·斯密', isbn: '9787100109745', category: '经济', condition: '八五成新', price: 38, originalPrice: 75, desc: '经济学开山之作，商务印书馆经典版。', contact: '微信: classical_econ', date: '2026-05-05', seller: SELLERS.frank, status: 'available', publisher: '商务印书馆', pages: 720, edition: '2015年', location: '武汉珞珈', images: [], favorites: 98 },

  // ===== 其他 (2) =====
  { id: 37, title: '天才在左 疯子在右', author: '高铭', isbn: '9787549225794', category: '其他', condition: '八成新', price: 18, originalPrice: 36, desc: '精神病人访谈实录，颠覆认知的奇书。', contact: '微信: curious_mind', date: '2026-05-17', seller: SELLERS.bob, status: 'available', publisher: '武汉大学出版社', pages: 280, edition: '2013年', location: '上海浦东', images: [], favorites: 310 },
  { id: 38, title: '蔡康永的说话之道', author: '蔡康永', isbn: '9787544251525', category: '其他', condition: '九成新', price: 15, originalPrice: 30, desc: '人际沟通技巧，轻松好读。', contact: '手机: 13800001026', date: '2026-05-13', seller: SELLERS.carol, status: 'available', publisher: '湖南文艺出版社', pages: 206, edition: '2014年', location: '广州天河', images: [], favorites: 145 },
];

export default DEFAULT_BOOKS;
