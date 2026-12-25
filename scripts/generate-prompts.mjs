import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const categories = [
  {
    slug: "ai-writing",
    name: "AI写作",
    modelCycle: ["ChatGPT", "Claude", "DeepSeek"],
    scenarios: [
      ["小红书爆款种草文", "适合品牌种草、达人带货、产品冷启动", "以用户痛点、使用场景、结果对比三段式输出"],
      ["公众号深度文章提纲", "适合公众号运营、行业洞察、知识付费内容生产", "先生成结构，再补案例与金句"],
      ["短篇故事续写", "适合小说号、自媒体连载、IP 孵化", "要求人物动机清晰，结尾留悬念"],
      ["广告文案优化", "适合信息流广告、落地页、海报标题", "同时输出 10 个不同情绪方向版本"],
      ["简历经历润色", "适合求职简历、项目复盘、岗位竞聘", "按 STAR 框架重写经历"],
      ["演讲稿写作", "适合汇报演讲、路演发言、培训开场", "要求开头抓人，中段有逻辑，结尾可号召"],
      ["社群欢迎话术", "适合私域社群、知识星球、训练营", "语气亲切但不油腻，突出行动指令"],
      ["品牌故事撰写", "适合官网、招商手册、品牌升级", "强调创始背景、用户价值、品牌使命"],
      ["新闻稿生成", "适合新品发布、合作签约、活动总结", "结构符合媒体发布习惯"],
      ["论文摘要压缩", "适合学术写作、论文投稿、课题申报", "保留研究问题、方法、结果、结论"],
      ["视频口播稿", "适合知识账号、口播短视频、直播预热", "口语化、短句、节奏快"],
      ["客户见证案例写作", "适合 SaaS 官网、课程销售页、招商页", "按问题-方案-结果写出说服力"],
      ["课程介绍文案", "适合知识产品、训练营、线上课详情页", "输出用户收益与课程结构"],
      ["邮件营销文案", "适合活动召回、用户激活、促销转化", "标题和正文分别优化打开率与点击率"],
      ["新媒体标题生成", "适合公众号、头条、知乎、B站封面文案", "给出悬念型、数据型、冲突型多版本"],
      ["直播脚本串词", "适合直播带货、课程直播、访谈直播", "明确每 5 分钟一个互动点"],
      ["FAQ 知识库撰写", "适合产品帮助中心、客服FAQ、售后文档", "按高频问题优先级输出"],
      ["产品卖点整理", "适合产品说明书、详情页、招商手册", "把参数转译成用户能感知的利益点"],
      ["公关回应声明", "适合品牌舆情、用户投诉、官方回应", "保持克制、透明、可执行"],
      ["年度总结代写", "适合个人复盘、团队年报、述职材料", "结果导向，突出成长与下一步计划"],
    ],
  },
  {
    slug: "ai-office",
    name: "AI办公",
    modelCycle: ["DeepSeek", "ChatGPT", "Claude"],
    scenarios: [
      ["周报自动生成", "适合运营、产品、销售、项目管理周报输出", "按本周结果、问题、下周计划整理"],
      ["会议纪要整理", "适合部门例会、客户会议、复盘会议", "区分结论、待办、负责人、截止时间"],
      ["OKR 制定助手", "适合团队季度规划、目标拆解、绩效沟通", "要求目标可衡量、关键结果可跟进"],
      ["PPT 汇报大纲", "适合老板汇报、项目总结、年度复盘", "按照背景、动作、结果、建议展开"],
      ["Excel 数据解读", "适合运营分析、销售分析、财务快报", "将数字翻译成业务洞察与行动建议"],
      ["商务邮件回复", "适合客户沟通、合作推进、售后跟进", "语气专业、简洁、避免空话"],
      ["SOP 流程文档", "适合新员工培训、跨部门协同、客服流程", "输出步骤、标准、风险点、检查项"],
      ["项目排期规划", "适合产品研发、市场活动、内容生产", "拆解里程碑、资源需求和风险预案"],
      ["跨部门沟通纪要", "适合协调会议、需求对齐、资源申请", "强调共识与未决项"],
      ["绩效面谈提纲", "适合管理者 1 对 1、季度反馈、晋升沟通", "兼顾结果反馈与成长建议"],
      ["客户需求澄清清单", "适合售前咨询、定制开发、代理合作", "先问业务目标，再问约束条件"],
      ["招聘 JD 优化", "适合招聘岗位描述、人才画像梳理", "避免空泛要求，突出关键能力"],
      ["培训课件脚本", "适合内训、 onboarding、销售培训", "输出章节目标、讲解重点、互动问题"],
      ["竞品调研摘要", "适合产品调研、投标方案、战略汇报", "从功能、价格、渠道、用户评价对比"],
      ["制度公告起草", "适合人事通知、行政流程、审批制度", "确保措辞严谨、边界清晰"],
      ["合同风险提示", "适合商务合同初审、条款核对、风险沟通", "列出关注条款和谈判建议"],
      ["客服日报总结", "适合客服主管、售后负责人、运营经理", "识别高频问题和异常波动"],
      ["销售跟进计划", "适合线索管理、客户推进、成单预测", "按客户阶段输出下一步动作"],
      ["老板提问预判", "适合重大汇报、项目复盘、预算申请", "同时给出回答思路与备选数据"],
      ["行政活动方案", "适合团建、周年会、客户沙龙、线下活动", "兼顾流程、预算、风险与人员分工"],
    ],
  },
  {
    slug: "ai-learning",
    name: "AI学习",
    modelCycle: ["Claude", "DeepSeek", "ChatGPT"],
    scenarios: [
      ["错题分析教练", "适合中学、高考、考研错题整理", "先定位知识漏洞，再给纠错路径"],
      ["英语口语陪练", "适合日常英语、雅思口语、商务英语", "模拟对话并纠正表达"],
      ["数学题分步讲解", "适合中学数学、考研数学、竞赛基础", "要求从思路到步骤逐层解释"],
      ["论文选题助手", "适合本科论文、研究生论文、课题申报", "结合研究意义、创新点与可行性"],
      ["历史事件记忆卡", "适合中学历史、考公、教师资格证", "用时间线和因果链帮助记忆"],
      ["编程学习导师", "适合 Python、前端、数据分析入门", "先给概念，再给练习和纠错"],
      ["阅读理解拆解", "适合语文、英语、考研阅读", "拆出主旨、论点、证据、作者态度"],
      ["考试冲刺计划", "适合期末、四六级、考研、考公", "按天输出学习任务与复盘要求"],
      ["单词记忆方案", "适合四六级、考研、托福雅思", "采用场景联想和主动回忆"],
      ["课堂预习助手", "适合中小学、大学、职业考试", "先快速构建知识框架，再列难点"],
      ["面试题训练", "适合校招、考研复试、教师编面试", "一问一答并给点评标准"],
      ["逻辑题讲解", "适合公务员行测、管理类联考、思维训练", "强调排除法和条件转化"],
      ["文言文翻译", "适合中学语文、古诗文学习", "逐句翻译并解释关键词"],
      ["化学实验总结", "适合中学化学、实验报告、竞赛入门", "包含原理、步骤、现象、误差"],
      ["学习习惯诊断", "适合拖延、注意力差、计划执行弱人群", "结合行为原因给改进动作"],
      ["演讲答辩教练", "适合论文答辩、演讲比赛、路演", "模拟评委提问并给回答模板"],
      ["知识点类比解释", "适合抽象概念学习、跨学科理解", "用生活化类比降低理解门槛"],
      ["作文批改助手", "适合中高考作文、英语作文、留学文书", "指出问题后给重写建议"],
      ["实验设计思路", "适合科研入门、课程实验、课题作业", "帮助明确变量、假设和验证方式"],
      ["学习资料整理", "适合网课笔记、考试资料、论文文献", "按主题分类并提炼要点"],
    ],
  },
  {
    slug: "ai-short-video",
    name: "AI短视频",
    modelCycle: ["ChatGPT", "DeepSeek", "Claude"],
    scenarios: [
      ["抖音爆款脚本", "适合知识口播、带货短视频、引流短视频", "前三秒必须抓人，结尾带明确动作"],
      ["短视频选题库", "适合持续更新账号内容规划", "按账号定位生成 30 个可拍选题"],
      ["直播切片文案", "适合把长直播拆成高传播短内容", "突出观点冲突和高能片段"],
      ["口播开场钩子", "适合知识账号、测评账号、经验分享账号", "给出悬念型、反常识型、数据型开头"],
      ["短视频分镜脚本", "适合剧情号、知识号、产品展示", "每个镜头写清画面、台词、字幕"],
      ["评论区互动回复", "适合提升互动率与完播后评论氛围", "兼顾真实感和引导私信"],
      ["带货转化话术", "适合直播间和短视频挂车成交", "围绕痛点、证据、限时机制展开"],
      ["账号定位分析", "适合新号起盘、旧号转型、矩阵号规划", "结合人设、用户、变现方式评估"],
      ["封面标题生成", "适合抖音、快手、小红书封面文案", "短、狠、清楚，适合手机端阅读"],
      ["剧情反转脚本", "适合剧情号、职场号、情感号", "中段设伏笔，结尾反转但逻辑成立"],
      ["涨粉系列策划", "适合连续更新主题栏目", "一次生成 10 期主题与每期卖点"],
      ["视频复盘报告", "适合运营复盘和投流前优化", "从完播率、互动率、转粉率给建议"],
      ["热点借势脚本", "适合节日营销、社会热点、平台趋势跟进", "借势但不生硬蹭热度"],
      ["商品测评脚本", "适合3C、美妆、家居、母婴产品种草", "必须有使用前后差异和细节展示"],
      ["本地探店口播", "适合餐饮、本地生活、团购引流", "体现路线、价格、体验、避坑点"],
      ["知识动画文案", "适合动画科普、图文混剪、白板视频", "节奏紧凑，信息密度高"],
      ["私域引流短视频", "适合课程咨询、社群招募、服务转化", "结尾引导评论关键词或私信"],
      ["品牌人设脚本", "适合创始人 IP、专家 IP、店主 IP", "兼顾专业度与亲和力"],
      ["短视频拍摄清单", "适合单人创作者、小团队拍摄执行", "列设备、镜头、台词、B-roll 需求"],
      ["直播预热内容", "适合直播前一天和当天多条预热", "既要制造期待，也要说明福利"],
    ],
  },
  {
    slug: "ai-ecommerce",
    name: "AI电商",
    modelCycle: ["DeepSeek", "Claude", "ChatGPT"],
    scenarios: [
      ["淘宝标题优化", "适合淘宝、天猫商品搜索流量获取", "结合核心词、属性词、场景词重写"],
      ["详情页卖点提炼", "适合商品详情页、主图文案、落地页", "从参数转成用户收益和信任证据"],
      ["客服催付话术", "适合未付款订单召回与促单", "语气自然，不压迫用户"],
      ["差评挽回回复", "适合平台评论区和售后私聊", "先安抚情绪，再给解决路径"],
      ["活动报名方案", "适合大促、平台活动、店铺节奏规划", "包含报名逻辑、资源位和备货建议"],
      ["主图文案生成", "适合电商主图、短图、促销图", "一句话突出核心利益点"],
      ["A+ 页面文案", "适合亚马逊和跨境详情页", "强调功能、场景、对比、保障"],
      ["商品定价分析", "适合新品定价、活动价设置、利润测算", "综合竞品、成本、用户感知"],
      ["直播间排品脚本", "适合电商直播排品和节奏控制", "明确引流款、利润款、爆款顺序"],
      ["店铺诊断报告", "适合新店、老店增长停滞、接盘店铺", "从流量、点击、转化、复购分析"],
      ["搜索词拓展", "适合直通车、搜索优化、选词建库", "按成交意图对关键词分层"],
      ["客服快捷回复库", "适合高频咨询、售后、发货时效说明", "统一口径并保留温度"],
      ["促销活动话术", "适合 618、双11、年货节、店庆", "同时适配直播、详情页、客服话术"],
      ["跨境 Listing 优化", "适合亚马逊、Shopee、Lazada、独立站", "兼顾搜索可见性和本地化表达"],
      ["私域复购策略", "适合微信私域、会员群、老客复购", "围绕生命周期设计触达内容"],
      ["新品冷启动计划", "适合新链接起量、新店上新", "覆盖测款、投流、内容、评价沉淀"],
      ["竞品评论分析", "适合挖掘用户真实痛点和决策因素", "归纳好评点、差评点、机会点"],
      ["发货延迟解释", "适合大促爆单、缺货延期、物流异常", "降低投诉风险，提升理解度"],
      ["店铺会员权益设计", "适合会员体系、积分商城、老客运营", "设计分层权益和升级路径"],
      ["电商数据周报", "适合老板、运营主管、品牌负责人", "把数据变化翻译成经营动作"],
    ],
  },
];

const useSceneTemplates = [
  "当你需要快速产出可直接落地的内容时使用",
  "当你已经有基础信息，但需要 AI 帮你补全结构时使用",
  "当你希望不同模型给出更稳定结果时使用",
];

const methods = [
  "先补充你的目标用户、产品背景、输出渠道和限制条件，再整段发送提示词。",
  "第一次生成后，挑出你满意的方向，继续追加风格、长度、语气和禁用词要求。",
  "若要提高准确率，请补充真实素材、样例文本、数据口径或历史表现结果。",
];

const bestPractices = [
  "把业务目标写清楚，例如转化、获客、完播、报名、成交，不要只写“帮我写一篇”。",
  "给 AI 足够上下文，包括目标人群、产品价格带、渠道平台、品牌语气与禁区。",
  "要求 AI 先输出结构，再输出正文，通常比一次性生成更稳定。",
  "让 AI 提供 3 到 5 个不同角度版本，便于筛选而不是只拿一个答案。",
  "把真实案例、评论、用户反馈贴给 AI，生成内容会更接地气。",
  "最终上线前做人工校对，尤其是数据、承诺、行业合规与敏感表达。",
];

function buildPromptText(title, categoryName, scene, guidance, model) {
  return `你是一名资深${categoryName}顾问，同时熟悉中国大陆用户表达习惯、百度SEO基础逻辑与主流AI模型的输出特性。请围绕“${title}”这个任务，为我生成一份可直接执行的高质量结果。

请严格遵守以下要求：
1. 先明确目标：根据我提供的背景信息，判断任务目标、目标用户和核心转化动作。
2. 再搭建结构：先输出完整结构框架，再输出最终内容。
3. 语言要求：全部使用自然、专业、简体中文，避免空话、套话和泛泛而谈。
4. 场景要求：内容必须适合“${scene}”这个应用场景，并体现“${guidance}”。
5. 输出要求：至少给出3个不同版本，版本之间要有明显差异，例如风格、角度、情绪或呈现方式不同。
6. 可执行性：每个版本后补充“适用条件”“使用建议”“可能风险”。
7. 模型兼容：默认适配${model}，同时尽量保证在ChatGPT、Claude、DeepSeek中都能稳定使用。
8. 如果我提供了素材、数据、产品信息、用户画像，请优先吸收这些信息，不要凭空臆测。
9. 如果信息不足，请先输出“你还需要补充的信息清单”，再给一个可先用的基础版本。

我会补充的信息包括：
- 业务背景：
- 目标用户：
- 核心目标：
- 输出渠道：
- 风格要求：
- 禁用表达：
- 可参考素材：

请按以下格式输出：
一、任务理解
二、信息不足清单
三、执行框架
四、最终结果（版本1 / 版本2 / 版本3）
五、优化建议
六、下一轮追问模板`;
}

const publishedBase = new Date("2026-01-01T08:00:00+08:00").getTime();

const items = categories.flatMap((category, categoryIndex) =>
  category.scenarios.map(([title, scene, guidance], index) => {
    const slug = `${category.slug}-${String(index + 1).padStart(2, "0")}`;
    const model = category.modelCycle[index % category.modelCycle.length];
    const difficulty = index < 7 ? "入门" : index < 14 ? "进阶" : "专业";
    const modelText = [...new Set([model, "ChatGPT", "Claude", "DeepSeek"])].join("、");
    const tagBase = [
      category.name,
      model,
      title.replace(/(助手|生成|优化|写作|规划|脚本|文案|分析|总结|训练|整理)/g, ""),
      scene.includes("适合") ? scene.replace("适合", "").split("、")[0] : category.name,
    ]
      .map((tag) => tag.trim())
      .filter(Boolean);
    return {
      slug,
      title: `${title}提示词`,
      summary: `${title}场景专用中文提示词，适合${scene.replace("适合", "")}，支持${modelText}等模型快速落地。`,
      seoTitle: `${title}提示词 - ${category.name}高质量中文模板 | AI提示词库`,
      seoDescription: `免费查看${title}提示词模板，适用${scene.replace("适合", "")}。包含完整提示词、使用方法、案例、最佳实践，适合${model}与主流AI模型。`,
      category: {
        slug: category.slug,
        name: category.name,
      },
      tags: [...new Set([...tagBase, "中文提示词", "百度SEO", "效率提升"])].slice(0, 6),
      difficulty,
      model,
      useScene: scene,
      useCases: [
        scene,
        useSceneTemplates[index % useSceneTemplates.length],
        `尤其适合希望通过${model}提高效率的${category.name}用户`,
      ],
      prompt: buildPromptText(title, category.name, scene, guidance, model),
      instructions: [
        methods[index % methods.length],
        "把方括号内容替换成你的真实业务信息，不要直接裸用。",
        "生成后继续追问“请再给我 3 个更偏实战的版本”，通常能拿到更贴近业务的结果。",
      ],
      example: `示例：一家面向中国大陆市场的团队，需要完成“${title}”任务，希望输出结果能直接用于${scene.replace("适合", "")}。把产品卖点、目标人群、平台渠道和语气偏好告诉AI后，即可快速得到多版本结果。`,
      expectedResult: `预期效果：更快产出结构完整、表达自然、适配实际业务的${title}结果，减少从零起稿和反复修改成本。`,
      faq: [
        {
          question: `这个${title}提示词适合新手吗？`,
          answer: `适合。你只需要先补充目标、对象、渠道、风格四类基本信息，就能得到可用结果。`,
        },
        {
          question: "可以直接复制使用吗？",
          answer: "可以直接使用，但强烈建议替换成真实业务信息，否则输出会偏泛。"
        },
        {
          question: "适合哪些模型？",
          answer: `默认优先适配${model}，同时兼容 ChatGPT、Claude、DeepSeek 等常见大模型。`,
        },
      ],
      bestPractices: bestPractices.slice(index % 3, (index % 3) + 3),
      tier: index < 6 ? "free" : index < 14 ? "free" : "vip",
      popularity: 1000 - categoryIndex * 80 - index * 9,
      publishedAt: new Date(publishedBase + (categoryIndex * 20 + index) * 86400000).toISOString(),
    };
  }),
);

function buildEcommercePromptItem(item, index) {
  const title = item.title.endsWith("提示词") ? item.title : `${item.title}提示词`;
  const publishedAt = new Date(Date.UTC(2026, 6, 27, 1, 0, 0) - index * 86400000).toISOString();
  const requiredInputsText = item.requiredInputs.join("、");
  const outputFormatText = item.outputFormat.join("、");
  const riskText = item.riskNotes.join("；");

  return {
    slug: `ecommerce-retail-${String(index + 1).padStart(2, "0")}`,
    title,
    summary: `${item.summary}，适合${item.targetUsers.join("、")}直接复制使用。`,
    seoTitle: `${title} - 电商运营高质量中文模板 | Agent站`,
    seoDescription: `免费查看${title}，覆盖${item.scene}，包含完整提示词、输入信息、输出格式、使用案例和风险提醒，适合${item.model}与主流AI模型。`,
    category: {
      slug: "ai-ecommerce",
      name: "AI电商",
    },
    tags: [...new Set([...item.tags, item.scene, "电商Prompt", "中文提示词"])].slice(0, 6),
    difficulty: item.difficulty,
    model: item.model,
    useScene: item.scene,
    useCases: [
      `适合${item.scene}`,
      `尤其适合${item.targetUsers.join("、")}`,
      `需要输入${requiredInputsText}时使用`,
    ],
    prompt: item.prompt,
    instructions: [
      `先准备这些信息：${requiredInputsText}。`,
      `把真实商品、店铺、价格、用户和平台规则填入提示词，不要让 AI 自行猜测。`,
      `按输出格式检查结果是否包含：${outputFormatText}。`,
    ],
    example: item.exampleUseCase,
    expectedResult: `预期效果：围绕${item.scene}快速得到可落地的电商运营方案，减少从零起稿和反复试错成本。`,
    faq: [
      {
        question: `这个${title}适合哪些人？`,
        answer: `适合${item.targetUsers.join("、")}。如果你已经有商品信息、平台和运营目标，可以直接套用。`,
      },
      {
        question: "使用前需要准备什么？",
        answer: `建议先准备：${requiredInputsText}。信息越真实，输出越接近可上线版本。`,
      },
      {
        question: "上线前要注意什么？",
        answer: `需要人工复核：${riskText}。涉及价格、功效、承诺和平台规则时尤其要谨慎。`,
      },
    ],
    bestPractices: [
      item.qualityReason,
      "让 AI 先做分析再输出最终文案，避免直接生成泛泛内容。",
      "发布前结合平台规则、商品真实参数和客服边界做人工复核。",
    ],
    tier: "free",
    popularity: 980 - index * 7,
    publishedAt,
  };
}

async function getPremiumEcommerceItems() {
  const sourcePath = resolve(process.cwd(), "content", "ecommerce-prompts.json");
  try {
    const source = JSON.parse(await readFile(sourcePath, "utf8"));
    if (!Array.isArray(source)) return [];
    return source.map(buildEcommercePromptItem);
  } catch (error) {
    if (error?.code === "ENOENT") return [];
    throw error;
  }
}

function buildEducationPromptItem(item, index) {
  const title = item.title.endsWith("提示词") ? item.title : `${item.title}提示词`;
  const promptText = Array.isArray(item.prompt) ? item.prompt.join("\n") : (item.prompt ?? buildEducationPromptText(item));
  const publishedAt = new Date(Date.UTC(2026, 6, 27, 2, 0, 0) - index * 86400000).toISOString();
  const requiredInputsText = item.requiredInputs.join("、");
  const outputFormatText = item.outputFormat.join("、");
  const riskText = item.riskNotes.join("；");

  return {
    slug: `education-training-${String(index + 1).padStart(2, "0")}`,
    title,
    summary: `${item.summary}，适合${item.targetUsers.join("、")}直接复制使用。`,
    seoTitle: `${title} - 教育培训高质量中文模板 | Agent站`,
    seoDescription: `免费查看${title}，覆盖${item.scene}，包含完整提示词、输入信息、输出格式、使用案例和风险提醒，适合${item.model}与主流AI模型。`,
    category: {
      slug: "ai-learning",
      name: "AI学习",
    },
    tags: [...new Set([...item.tags, item.scene, "教育培训Prompt", "中文提示词"])].slice(0, 6),
    difficulty: item.difficulty,
    model: item.model,
    useScene: item.scene,
    useCases: [
      `适合${item.scene}`,
      `尤其适合${item.targetUsers.join("、")}`,
      `需要输入${requiredInputsText}时使用`,
    ],
    prompt: promptText,
    instructions: [
      `先准备这些信息：${requiredInputsText}。`,
      "把真实课程、学员、教材、数据和交付边界填入提示词，不要让 AI 自行猜测。",
      `按输出格式检查结果是否包含：${outputFormatText}。`,
    ],
    example: item.exampleUseCase,
    expectedResult: `预期效果：围绕${item.scene}快速得到可落地的教育培训方案，减少从零起稿、备课和运营试错成本。`,
    faq: [
      {
        question: `这个${title}适合哪些人？`,
        answer: `适合${item.targetUsers.join("、")}。如果你已经有课程主题、学员情况和交付目标，可以直接套用。`,
      },
      {
        question: "使用前需要准备什么？",
        answer: `建议先准备：${requiredInputsText}。信息越真实，输出越接近可执行版本。`,
      },
      {
        question: "上线或交付前要注意什么？",
        answer: `需要人工复核：${riskText}。涉及未成年人、考试结果、隐私和招生承诺时尤其要谨慎。`,
      },
    ],
    bestPractices: [
      item.qualityReason,
      "让 AI 先做学员画像和目标拆解，再输出具体内容，避免只生成泛泛模板。",
      "正式交付前结合真实教材、课堂反馈、机构规则和合规边界做人工复核。",
    ],
    tier: "free",
    popularity: 990 - index * 7,
    publishedAt,
  };
}

function buildEducationPromptText(item) {
  return `你是一名资深教育培训顾问，熟悉课程设计、教学交付、学员运营、学习反馈和招生合规。

任务：围绕“${item.scene}”，为我生成一份可直接执行的高质量方案。

请我先提供这些信息：
${item.requiredInputs.map((input) => `- ${input}：`).join("\n")}

生成要求：
1. 先判断目标、对象、现有基础和关键约束，不要直接套模板。
2. 方案必须适合${item.targetUsers.join("、")}使用，内容要具体、可执行、可检查。
3. 如果涉及学生、家长、未成年人、考试结果或课程招生，必须提醒合规和隐私边界。
4. 输出内容要能直接用于备课、运营、沟通或复盘，避免空话和泛泛建议。
5. 如果信息不足，请先列出需要补充的问题，再给一个可先用的基础版本。

请按以下格式输出：
${item.outputFormat.map((output, outputIndex) => `${outputIndex + 1}. ${output}`).join("\n")}

风险提醒：${item.riskNotes.join("；")}`;
}

async function getPremiumEducationItems() {
  const sourcePath = resolve(process.cwd(), "content", "education-prompts.json");
  try {
    const source = JSON.parse(await readFile(sourcePath, "utf8"));
    if (!Array.isArray(source)) return [];
    return source.map(buildEducationPromptItem);
  } catch (error) {
    if (error?.code === "ENOENT") return [];
    throw error;
  }
}

function buildEnterpriseOfficePromptItem(item, index) {
  const title = item.title.endsWith("提示词") ? item.title : `${item.title}提示词`;
  const publishedAt = new Date(Date.UTC(2026, 6, 27, 3, 0, 0) - index * 86400000).toISOString();
  const requiredInputsText = item.requiredInputs.join("、");
  const outputFormatText = item.outputFormat.join("、");
  const riskText = item.riskNotes.join("；");

  return {
    slug: `enterprise-office-${String(index + 1).padStart(2, "0")}`,
    title,
    summary: `${item.summary}，适合${item.targetUsers.join("、")}直接复制使用。`,
    seoTitle: `${title} - 企业办公高质量中文模板 | Agent站`,
    seoDescription: `免费查看${title}，覆盖${item.scene}，包含完整提示词、输入信息、输出格式、使用案例和风险提醒，适合${item.model}与主流AI模型。`,
    category: {
      slug: "ai-office",
      name: "AI办公",
    },
    tags: [...new Set([...item.tags, item.scene, "企业办公Prompt", "中文提示词"])].slice(0, 6),
    difficulty: item.difficulty,
    model: item.model,
    useScene: item.scene,
    useCases: [
      `适合${item.scene}`,
      `尤其适合${item.targetUsers.join("、")}`,
      `需要输入${requiredInputsText}时使用`,
    ],
    prompt: item.prompt ?? buildEnterpriseOfficePromptText(item),
    instructions: [
      `先准备这些信息：${requiredInputsText}。`,
      "把真实数据、业务背景、协作对象、公司制度和交付边界填入提示词，不要让 AI 自行猜测。",
      `按输出格式检查结果是否包含：${outputFormatText}。`,
    ],
    example: item.exampleUseCase,
    expectedResult: `预期效果：围绕${item.scene}快速得到可落地的企业办公方案，减少沟通、汇报、整理和协作试错成本。`,
    faq: [
      {
        question: `这个${title}适合哪些人？`,
        answer: `适合${item.targetUsers.join("、")}。如果你已经有真实业务背景、数据或原始资料，可以直接套用。`,
      },
      {
        question: "使用前需要准备什么？",
        answer: `建议先准备：${requiredInputsText}。信息越真实，输出越接近可执行版本。`,
      },
      {
        question: "正式发送或执行前要注意什么？",
        answer: `需要人工复核：${riskText}。涉及合同、财务、人事、客户和公司机密时尤其要谨慎。`,
      },
    ],
    bestPractices: [
      item.qualityReason,
      "让 AI 先做目标、对象和约束判断，再输出正式内容，避免只生成泛泛模板。",
      "正式发送或执行前结合公司制度、真实数据、审批流程和信息安全边界做人工复核。",
    ],
    tier: "free",
    popularity: 985 - index * 7,
    publishedAt,
  };
}

function buildEnterpriseOfficePromptText(item) {
  return `你是一名资深企业办公顾问，熟悉团队协作、项目管理、汇报写作、数据分析、流程标准化和商务沟通。

任务：围绕“${item.scene}”，为我生成一份可直接执行的高质量方案。

请我先提供这些信息：
${item.requiredInputs.map((input) => `- ${input}：`).join("\n")}

生成要求：
1. 先判断目标、对象、业务背景和关键限制，不要直接套模板。
2. 方案必须适合${item.targetUsers.join("、")}使用，内容要具体、清晰、可执行、可检查。
3. 涉及客户、合同、财务、人事、审批、公司机密或敏感数据时，必须提醒人工复核和脱敏。
4. 输出内容要能直接用于真实工作，包括汇报、沟通、执行、复盘或审批，不要写空话。
5. 如果信息不足，请先列出需要补充的问题，再给一个可先用的基础版本。

请按以下格式输出：
${item.outputFormat.map((output, outputIndex) => `${outputIndex + 1}. ${output}`).join("\n")}

风险提醒：${item.riskNotes.join("；")}`;
}

async function getPremiumEnterpriseOfficeItems() {
  const sourcePath = resolve(process.cwd(), "content", "enterprise-office-prompts.json");
  try {
    const source = JSON.parse(await readFile(sourcePath, "utf8"));
    if (!Array.isArray(source)) return [];
    return source.map(buildEnterpriseOfficePromptItem);
  } catch (error) {
    if (error?.code === "ENOENT") return [];
    throw error;
  }
}

function buildMarketingBrandPromptItem(item, index) {
  const title = item.title.endsWith("提示词") ? item.title : `${item.title}提示词`;
  const publishedAt = new Date(Date.UTC(2026, 6, 28, 0, 0, 0) - index * 86400000).toISOString();
  const requiredInputsText = item.requiredInputs.join("、");
  const outputFormatText = item.outputFormat.join("、");
  const riskText = item.riskNotes.join("；");

  return {
    slug: `marketing-brand-${String(index + 1).padStart(2, "0")}`,
    title,
    summary: `${item.summary}，适合${item.targetUsers.join("、")}直接复制使用。`,
    seoTitle: `${title} - 品牌营销高质量中文模板 | Agent站`,
    seoDescription: `免费查看${title}，覆盖${item.scene}，包含完整提示词、输入信息、输出格式、使用案例和风险提醒，适合${item.model}与主流AI模型。`,
    category: {
      slug: "ai-marketing",
      name: "AI营销",
    },
    tags: [...new Set([...item.tags, item.scene, "品牌营销Prompt", "中文提示词"])].slice(0, 6),
    difficulty: item.difficulty,
    model: item.model,
    useScene: item.scene,
    useCases: [
      `适合${item.scene}`,
      `尤其适合${item.targetUsers.join("、")}`,
      `需要输入${requiredInputsText}时使用`,
    ],
    prompt: buildMarketingBrandPromptText(item),
    instructions: [
      `先准备这些信息：${requiredInputsText}。`,
      "把真实品牌信息、市场数据、目标用户、资源和合规边界填入提示词，不要让 AI 自行猜测。",
      `按输出格式检查结果是否包含：${outputFormatText}。`,
    ],
    example: item.exampleUseCase,
    expectedResult: `预期效果：围绕${item.scene}快速得到可落地的品牌营销方案，减少从零策划和反复修改的成本。`,
    faq: [
      {
        question: `这个${title}适合哪些人？`,
        answer: `适合${item.targetUsers.join("、")}。如果你已经有品牌背景、市场数据和执行资源，可以直接套用。`,
      },
      {
        question: "使用前需要准备什么？",
        answer: `建议先准备：${requiredInputsText}。信息越真实，输出越接近可执行版本。`,
      },
      {
        question: "发布或执行前要注意什么？",
        answer: `需要人工复核：${riskText}。涉及品牌对外承诺、广告法、知识产权和用户数据时尤其要谨慎。`,
      },
    ],
    bestPractices: [
      item.qualityReason,
      "让 AI 先做品牌洞察和目标拆解，再输出具体方案，避免只生成泛泛模板。",
      "正式发布前结合品牌调性、广告法规、平台规则和法务边界做人工复核。",
    ],
    tier: "free",
    popularity: 980 - index * 7,
    publishedAt,
  };
}

function buildMarketingBrandPromptText(item) {
  return `你是一名资深品牌营销顾问，熟悉品牌定位、广告文案、活动策划、社交媒体传播、用户洞察和增长策略。

任务：围绕"${item.scene}"，为我生成一份可直接执行的高质量品牌营销方案。

请我先提供这些信息：
${item.requiredInputs.map((input) => `- ${input}：`).join("\n")}

生成要求：
1. 先判断目标、用户、市场环境和关键限制，不要直接套模板。
2. 方案必须适合${item.targetUsers.join("、")}使用，内容要具体、清晰、可执行、可衡量。
3. 涉及品牌对外承诺、广告法规、知识产权、用户数据和竞品对比时，必须提醒合规和人工复核。
4. 输出内容要能直接用于品牌工作的真实场景，包括决策、执行、沟通或复盘，不要写空话。
5. 如果信息不足，请先列出需要补充的问题，再给一个可先用的基础版本。

请按以下格式输出：
${item.outputFormat.map((output, outputIndex) => `${outputIndex + 1}. ${output}`).join("\n")}

风险提醒：${item.riskNotes.join("；")}`;
}

async function getPremiumMarketingBrandItems() {
  const sourcePath = resolve(process.cwd(), "content", "marketing-brand-prompts.json");
  try {
    const source = JSON.parse(await readFile(sourcePath, "utf8"));
    if (!Array.isArray(source)) return [];
    return source.map(buildMarketingBrandPromptItem);
  } catch (error) {
    if (error?.code === "ENOENT") return [];
    throw error;
  }
}

function buildContentMediaPromptItem(item, index) {
  const title = item.title.endsWith("提示词") ? item.title : `${item.title}提示词`;
  const publishedAt = new Date(Date.UTC(2026, 6, 28, 1, 0, 0) - index * 86400000).toISOString();
  const requiredInputsText = item.requiredInputs.join("、");
  const outputFormatText = item.outputFormat.join("、");
  const riskText = item.riskNotes.join("；");

  return {
    slug: `content-media-${String(index + 1).padStart(2, "0")}`,
    title,
    summary: `${item.summary}，适合${item.targetUsers.join("、")}直接复制使用。`,
    seoTitle: `${title} - 自媒体内容高质量中文模板 | Agent站`,
    seoDescription: `免费查看${title}，覆盖${item.scene}，包含完整提示词、输入信息、输出格式、使用案例和风险提醒，适合${item.model}与主流AI模型。`,
    category: {
      slug: "ai-writing",
      name: "AI写作",
    },
    tags: [...new Set([...item.tags, item.scene, "自媒体Prompt", "中文提示词"])].slice(0, 6),
    difficulty: item.difficulty,
    model: item.model,
    useScene: item.scene,
    useCases: [
      `适合${item.scene}`,
      `尤其适合${item.targetUsers.join("、")}`,
      `需要输入${requiredInputsText}时使用`,
    ],
    prompt: buildContentMediaPromptText(item),
    instructions: [
      `先准备这些信息：${requiredInputsText}。`,
      "把真实账号数据、平台规则、内容目标和用户画像填入提示词，不要让 AI 自行猜测。",
      `按输出格式检查结果是否包含：${outputFormatText}。`,
    ],
    example: item.exampleUseCase,
    expectedResult: `预期效果：围绕${item.scene}快速得到可落地的自媒体内容方案，减少从零策划和反复修改的成本。`,
    faq: [
      {
        question: `这个${title}适合哪些人？`,
        answer: `适合${item.targetUsers.join("、")}。如果你已经有账号背景、内容数据和运营目标，可以直接套用。`,
      },
      {
        question: "使用前需要准备什么？",
        answer: `建议先准备：${requiredInputsText}。信息越真实，输出越接近可执行版本。`,
      },
      {
        question: "发布或执行前要注意什么？",
        answer: `需要人工复核：${riskText}。涉及平台规则、对外承诺、用户隐私和账号安全时尤其要谨慎。`,
      },
    ],
    bestPractices: [
      item.qualityReason,
      "让 AI 先做账号分析和目标拆解，再输出具体内容，避免只生成泛泛模板。",
      "正式发布前结合平台规则、内容调性、用户反馈和合规边界做人工复核。",
    ],
    tier: "free",
    popularity: 975 - index * 7,
    publishedAt,
  };
}

function buildContentMediaPromptText(item) {
  return `你是一名资深自媒体运营顾问，熟悉公众号、小红书、抖音、B站、快手、视频号等主流内容平台，擅长账号定位、内容策划、文案写作、涨粉策略和流量变现。

任务：围绕"${item.scene}"，为我生成一份可直接执行的高质量自媒体内容方案。

请我先提供这些信息：
${item.requiredInputs.map((input) => `- ${input}：`).join("\n")}

生成要求：
1. 先判断平台特性、目标用户、内容方向和关键限制，不要直接套模板。
2. 方案必须适合${item.targetUsers.join("、")}使用，内容要具体、清晰、可执行、可衡量。
3. 涉及平台规则、对外承诺、用户隐私、品牌声誉和商业变现时，必须提醒合规和人工复核。
4. 输出内容要能直接用于自媒体工作的真实场景，包括创作、发布、运营、复盘或变现，不要写空话。
5. 如果信息不足，请先列出需要补充的问题，再给一个可先用的基础版本。

请按以下格式输出：
${item.outputFormat.map((output, outputIndex) => `${outputIndex + 1}. ${output}`).join("\n")}

风险提醒：${item.riskNotes.join("；")}`;
}

async function getPremiumContentMediaItems() {
  const sourcePath = resolve(process.cwd(), "content", "content-media-prompts.json");
  try {
    const source = JSON.parse(await readFile(sourcePath, "utf8"));
    if (!Array.isArray(source)) return [];
    return source.map(buildContentMediaPromptItem);
  } catch (error) {
    if (error?.code === "ENOENT") return [];
    throw error;
  }
}

function buildSalesCrmPromptItem(item, index) {
  const title = item.title.endsWith("提示词") ? item.title : `${item.title}提示词`;
  const publishedAt = new Date(Date.UTC(2026, 6, 28, 2, 0, 0) - index * 86400000).toISOString();
  const requiredInputsText = item.requiredInputs.join("、");
  const outputFormatText = item.outputFormat.join("、");
  const riskText = item.riskNotes.join("；");

  return {
    slug: `sales-crm-${String(index + 1).padStart(2, "0")}`,
    title,
    summary: `${item.summary}，适合${item.targetUsers.join("、")}直接复制使用。`,
    seoTitle: `${title} - 销售获客高质量中文模板 | Agent站`,
    seoDescription: `免费查看${title}，覆盖${item.scene}，包含完整提示词、输入信息、输出格式、使用案例和风险提醒，适合${item.model}与主流AI模型。`,
    category: {
      slug: "ai-marketing",
      name: "AI营销",
    },
    tags: [...new Set([...item.tags, item.scene, "销售获客Prompt", "中文提示词"])].slice(0, 6),
    difficulty: item.difficulty,
    model: item.model,
    useScene: item.scene,
    useCases: [
      `适合${item.scene}`,
      `尤其适合${item.targetUsers.join("、")}`,
      `需要输入${requiredInputsText}时使用`,
    ],
    prompt: buildSalesCrmPromptText(item),
    instructions: [
      `先准备这些信息：${requiredInputsText}。`,
      "把真实客户背景、线索来源、沟通记录、报价边界和合规要求填入提示词，不要让 AI 自行猜测。",
      `按输出格式检查结果是否包含：${outputFormatText}。`,
    ],
    example: item.exampleUseCase,
    expectedResult: `预期效果：围绕${item.scene}快速得到可落地的销售获客方案，减少线索浪费、跟进失误和成交沟通成本。`,
    faq: [
      {
        question: `这个${title}适合哪些人？`,
        answer: `适合${item.targetUsers.join("、")}。如果你已经有客户信息、沟通记录和成交目标，可以直接套用。`,
      },
      {
        question: "使用前需要准备什么？",
        answer: `建议先准备：${requiredInputsText}。信息越真实，输出越接近可执行版本。`,
      },
      {
        question: "正式发送给客户前要注意什么？",
        answer: `需要人工复核：${riskText}。涉及价格、合同、收益承诺、客户隐私和外部传播时尤其要谨慎。`,
      },
    ],
    bestPractices: [
      item.qualityReason,
      "让 AI 先判断客户阶段、真实痛点和下一步目标，再输出具体话术或方案。",
      "正式发送前结合客户原话、公司权限、合同边界和数据合规要求做人工复核。",
    ],
    tier: "free",
    popularity: 970 - index * 7,
    publishedAt,
  };
}

function buildSalesCrmPromptText(item) {
  return `你是一名资深销售获客顾问，熟悉 B2B 销售、私域转化、CRM 管理、顾问式成交、渠道合作和客户跟进。

任务：围绕"${item.scene}"，为我生成一份可直接执行的高质量销售获客方案。

请我先提供这些信息：
${item.requiredInputs.map((input) => `- ${input}：`).join("\n")}

生成要求：
1. 先判断客户阶段、客户真实需求、成交目标和关键限制，不要直接套模板。
2. 方案必须适合${item.targetUsers.join("、")}使用，内容要具体、清晰、可执行、可复盘。
3. 涉及价格、合同、付款、收益承诺、客户隐私、竞品对比和外部传播时，必须提醒合规和人工复核。
4. 输出内容要能直接用于真实销售工作，包括触达、诊断、报价、跟进、成交、复盘或团队管理，不要写空话。
5. 如果信息不足，请先列出需要补充的问题，再给一个可先用的基础版本。

请按以下格式输出：
${item.outputFormat.map((output, outputIndex) => `${outputIndex + 1}. ${output}`).join("\n")}

风险提醒：${item.riskNotes.join("；")}`;
}

async function getPremiumSalesCrmItems() {
  const sourcePath = resolve(process.cwd(), "content", "sales-crm-prompts.json");
  try {
    const source = JSON.parse(await readFile(sourcePath, "utf8"));
    if (!Array.isArray(source)) return [];
    return source.map(buildSalesCrmPromptItem);
  } catch (error) {
    if (error?.code === "ENOENT") return [];
    throw error;
  }
}

function buildCustomerServiceAfterSalesPromptItem(item, index) {
  const title = item.title.endsWith("提示词") ? item.title : `${item.title}提示词`;
  const publishedAt = new Date(Date.UTC(2026, 6, 28, 3, 0, 0) - index * 86400000).toISOString();
  const requiredInputsText = item.requiredInputs.join("、");
  const outputFormatText = item.outputFormat.join("、");
  const riskText = item.riskNotes.join("；");

  return {
    slug: `customer-service-after-sales-${String(index + 1).padStart(2, "0")}`,
    title,
    summary: `${item.summary}，适合${item.targetUsers.join("、")}直接复制使用。`,
    seoTitle: `${title} - 客服售后高质量中文模板 | Agent站`,
    seoDescription: `免费查看${title}，覆盖${item.scene}，包含完整提示词、输入信息、输出格式、使用案例和风险提醒，适合${item.model}与主流AI模型。`,
    category: {
      slug: "ai-customer-service",
      name: "AI客服",
    },
    tags: [...new Set([...item.tags, item.scene, "客服售后Prompt", "中文提示词"])].slice(0, 6),
    difficulty: item.difficulty,
    model: item.model,
    useScene: item.scene,
    useCases: [
      `适合${item.scene}`,
      `尤其适合${item.targetUsers.join("、")}`,
      `需要输入${requiredInputsText}时使用`,
    ],
    prompt: buildCustomerServiceAfterSalesPromptText(item),
    instructions: [
      `先准备这些信息：${requiredInputsText}。`,
      "把真实客户原话、订单状态、服务规则、可授权方案和风险边界填入提示词，不要让 AI 自行猜测。",
      `按输出格式检查结果是否包含：${outputFormatText}。`,
    ],
    example: item.exampleUseCase,
    expectedResult: `预期效果：围绕${item.scene}快速得到可落地的客服售后方案，减少重复解释、投诉升级和服务返工成本。`,
    faq: [
      {
        question: `这个${title}适合哪些人？`,
        answer: `适合${item.targetUsers.join("、")}。如果你已经有客户原话、订单信息和处理规则，可以直接套用。`,
      },
      {
        question: "使用前需要准备什么？",
        answer: `建议先准备：${requiredInputsText}。信息越真实，输出越接近可直接发送给客户的版本。`,
      },
      {
        question: "正式回复客户前要注意什么？",
        answer: `需要人工复核：${riskText}。涉及退款、付款、隐私、投诉、合同和技术安全时尤其要谨慎。`,
      },
    ],
    bestPractices: [
      item.qualityReason,
      "让 AI 先判断客户情绪、问题类型和处理权限，再输出正式回复或 SOP。",
      "正式发送前结合订单事实、平台规则、售后政策和客户隐私要求做人工复核。",
    ],
    tier: "free",
    popularity: 965 - index * 7,
    publishedAt,
  };
}

function buildCustomerServiceAfterSalesPromptText(item) {
  return `你是一名资深客服售后顾问，熟悉售前答疑、售后处理、投诉安抚、退款规则、客服质检、知识库、AI客服机器人和服务自动化。

任务：围绕"${item.scene}"，为我生成一份可直接执行的高质量客服售后方案。

请我先提供这些信息：
${item.requiredInputs.map((input) => `- ${input}：`).join("\n")}

生成要求：
1. 先判断客户情绪、问题类型、订单状态、处理权限和风险等级，不要直接套模板。
2. 方案必须适合${item.targetUsers.join("、")}使用，内容要具体、礼貌、清楚、可执行、可复盘。
3. 涉及退款、付款核对、隐私资料、平台投诉、合同条款、技术安全和公开回应时，必须提醒合规和人工复核。
4. 输出内容要能直接用于真实客服工作，包括回复客户、整理工单、升级处理、沉淀知识库或优化服务流程，不要写空话。
5. 如果信息不足，请先列出需要补充的问题，再给一个可先用的基础版本。

请按以下格式输出：
${item.outputFormat.map((output, outputIndex) => `${outputIndex + 1}. ${output}`).join("\n")}

风险提醒：${item.riskNotes.join("；")}`;
}

async function getPremiumCustomerServiceAfterSalesItems() {
  const sourcePath = resolve(process.cwd(), "content", "customer-service-after-sales-prompts.json");
  try {
    const source = JSON.parse(await readFile(sourcePath, "utf8"));
    if (!Array.isArray(source)) return [];
    return source.map(buildCustomerServiceAfterSalesPromptItem);
  } catch (error) {
    if (error?.code === "ENOENT") return [];
    throw error;
  }
}

const premiumEnterpriseOfficeItems = await getPremiumEnterpriseOfficeItems();
const premiumEducationItems = await getPremiumEducationItems();
const premiumEcommerceItems = await getPremiumEcommerceItems();
const premiumContentMediaItems = await getPremiumContentMediaItems();
const premiumMarketingBrandItems = await getPremiumMarketingBrandItems();
const premiumSalesCrmItems = await getPremiumSalesCrmItems();
const premiumCustomerServiceAfterSalesItems = await getPremiumCustomerServiceAfterSalesItems();
const outputItems = [
  ...premiumEnterpriseOfficeItems,
  ...premiumEducationItems,
  ...premiumEcommerceItems,
  ...premiumMarketingBrandItems,
  ...premiumSalesCrmItems,
  ...premiumCustomerServiceAfterSalesItems,
  ...premiumContentMediaItems,
  ...items,
];

const outputPath = resolve(process.cwd(), "content", "prompts.json");
await mkdir(resolve(process.cwd(), "content"), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(outputItems, null, 2)}\n`, "utf8");
console.log(`Generated ${outputItems.length} prompts at ${outputPath}`);
