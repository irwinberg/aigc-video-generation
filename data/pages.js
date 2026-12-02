/* 课件内容，改字只改这个文件。PARTS 五个模块；MOD 三种练法（03 模型发展）；IND 行业四阶段（在 02 行业发展里）；PIPE 七步；PAGES 每一页 */
window.PARTS = [
  { id: 'a', name: '什么是视频' }, { id: 'w', name: 'AI 视频这三年' }, { id: 's', name: '视频三要素' }, { id: 't', name: 'AI 怎么做到的' },
  { id: 'l', name: '时长与算力' }, { id: 'm', name: '模型与工具' }, { id: 'd', name: '一条片子怎么做' }, { id: 'e', name: '看案例' }
];
window.MOD = [
  { k: 'duel', ch: '对抗', name: '造假师画一张，鉴定师只说像不像', tech: 'GAN', year: '2014' },
  { k: 'diff', ch: '扩散', name: '把照片弄花，让它修回来', tech: 'Diffusion', year: '2020' },
  { k: 'tok', ch: '自回归', name: '像接龙：看着前面的，猜下一块', tech: 'Autoregressive', year: '2021' }
];
window.PIPE = [
  { ic: '写', t: '写故事', ext: ['Gemini', 'Grok'], lib: ['「脚本」节点：输入一句话，生成剧本和分镜表', '「对话创作」：直接跟 AI 聊你想拍什么'], extD: ['故事还没想好、要来回改：先找 Gemini 或 Grok 聊', '聊定了，再把剧本贴进 LibTV'] },
  { ic: '人', t: '定角色', ext: ['Gemini'], lib: ['图片节点出定妆照，挑一张最满意的', '按「/」选「角色三视图」：正面、侧面、背面', '右键图片「创建主体」，以后每个镜头都用它'], extD: ['想改衣服、改表情又不想变脸：可以用 Gemini 改图'] },
  { ic: '镜', t: '画分镜', ext: ['Gemini'], lib: ['脚本节点：剧本自动拆成一格一格的分镜', '按「/」选「多机位九宫格」或「故事板」', '3D 导演台：摆好人站哪、镜头放哪'], extD: ['想先把分镜表列清楚：可以让 Gemini 帮你写'] },
  { ic: '图', t: '出图', ext: [], lib: ['每个镜头先出一张图', '模型挑一个：Seedream、LibNano、Midjourney', '不满意就改一个词再出，一次只改一处'], extD: ['一般不用出去，LibTV 里都有'] },
  { ic: '动', t: '让图动起来', ext: ['Veo', 'Grok'], lib: ['从图拉出视频节点，这张图就是第一帧', '模型挑一个：Seedance、可灵、MAGI-2', '点「运镜」：选镜头怎么动'], extD: ['Gemini 里的 Veo、Grok 也能出视频（要海外网络），当备选'] },
  { ic: '声', t: '配声音', ext: ['Suno'], lib: ['音频节点：从音色库挑声音，或者克隆自己的声音', '很多视频模型，画面和声音能一起出'], extD: ['做歌、做配乐：用 Suno', '找现成的音效：剪映的音效库'] },
  { ic: '剪', t: '剪成片', ext: ['剪映'], lib: ['视频节点「智能剪辑」：先粗剪成一条'], extD: ['精剪、加字幕、调色：用剪映'] }
];
(function () {
  const F = i => `assets/img/frames/f${String(i).padStart(2, '0')}.jpg`, FR = Array.from({ length: 12 }, (_, i) => F(i + 1));
  const AI = 'assets/img/ai.jpg', G = n => `assets/img/gal/${String(n).padStart(2, '0')}.jpg`, L = id => `assets/img/libtv/${id}.jpg`;
  const O = n => `assets/img/own/${n}.jpg`, A = n => `assets/img/art/${n}.jpg`, PV = n => `assets/img/prev/${n}.jpg`, E = n => `assets/media/evo/${n}.mp4`;
  const EJ = n => `assets/img/evo/${n}.jpg`, C = n => `assets/img/case0${n}.jpg`, OT1 = 'assets/img/frames/other1.jpg';
  const YU = 'assets/media/own/yu.mp4', O1 = G(10), O2 = G(12), OWN1 = '../../视频/国风视频/成片成片.mp4', OWN2 = '../../视频/人间共鸣/成片.mp4';
  const P = [], add = (part, sec, o) => P.push(Object.assign({ part, sec }, o));

  /* ========== 01 AI × 视频 ========== */
  const CAT = n => `assets/img/cat/${n}.jpg`, CW = n => `assets/img/cats/w${String(n).padStart(2, '0')}.jpg`;
  const CATS = Array.from({ length: 69 }, (_, i) => i).filter(i => i !== 6).map(CW);
  /* 00 讲师介绍（cover:true → 这一页算第 00 页，后面的页码不变） */
  add('a', '自我介绍', { bare: true, cover: true, viz: 'intro', title: '讲师介绍', opts: { photo: 'assets/img/teacher.jpg', name: '思敏', badge: 'AI 产品经理主讲老师', qr: 'assets/img/qr.png',
      past: [['巴奴', 'AI 业务线负责人'], ['百度', 'AI 产品负责人'], ['阿里', '设计专家']],
      now: ['高校特邀 AI 讲师', '「人人都是产品经理」认证作者', 'AI 领域自媒体博主'],
      social: [['xhs', '小红书', '思敏（AI 产品版）'], ['douyin', '抖音', '思敏']] },
    notes: ''});
  /* ========== v13c（2026-12-03）理论部分：按老师的 PPT 原型「AI 视频制作 · 第一节课（PPT 原型 + 逐页话术）」重排。notes = 原型逐页话术，第一行标原型页码 ========== */
  window.EL3 = [{ ch: '主体' }, { ch: '一致性' }, { ch: '镜头' }];
  const SM = n => `assets/img/sm/f${String(n).padStart(2, '0')}.jpg`, UN = n => `assets/img/unet/${n}.jpg`, LG = n => `assets/img/logos/${n}.png`;
  const AIF = Array.from({ length: 12 }, (_, i) => `assets/img/frames/ai${String(i + 1).padStart(2, '0')}.jpg`);
  /* 一、什么是视频 */
  add('a', '先看一段动画片', { title: '先看一段<em>动画片</em>', sub: '这部大家都看过吧？多少人的童年', viz: 'xiyou13',
    opts: { src: 'assets/media/xiyou.mp4', ph: '这里放《西游记》动画片段\n文件放到 assets/media/xiyou.mp4，刷新就会显示', lookT: '边看边找', lookSub: '', qs: ['他是怎么动的？', '动作是顺的，还是一顿一顿的？', '像不像皮影戏？'] },
    notes: ''});
  add('a', '视频 = 很多张图', { title: '视频 = 很多张图，<em>快速播放</em>', viz: 'strip13',
    opts: { examples: ['连环画', '皮影戏', '课本角的小人'], exLine: '翻得够快，就动起来', frames: [1, 3, 5, 7, 9, 11].map(SM) },
    foot: '帧、帧率', notes: ''});
  add('a', '拆开刚才的动画', { title: '拆开刚才的动画：一秒只画了 <em>12 张</em>', sub: '画得少，动作就一顿一顿的', viz: 'fps13',
    opts: { frames: Array.from({ length: 12 }, (_, i) => SM(i + 1)), fps: 8, fsteps: [
        { m: 'one', cap: '刚才那段动画里的半秒' }, { m: 'grid', cap: '拆开：<b>12 张</b>' },
        { m: 'pair', cap: '每两张<b>一模一样</b>：一秒只画了 12 张' }, { m: 'play', cap: '连起来放' } ] },
    foot: '帧', notes: ''});
  add('a', '1 秒能放多少张', { title: '1 秒钟，能放<em>多少张图</em>？', viz: 'density13',
    opts: { rows: [[24, '电影'], [60, '手机屏幕'], [144, '高刷屏'], [1000, '电竞屏']], foot: '图补得越多，<b>画面越顺</b>' },
    foot: '帧率', notes: ''});
  /* 二、AI 视频这三年 */
  add('w', '三年演进', { title: '三年，AI 视频<em>走到了哪</em>', sub: '进步的单位，从“年”变成了“月”', viz: 'evo13', opts: { src: 'assets/media/evo.mp4', years: [
      { t: 0, y: '2023', d: '面条糊到脸上，五官和手都看不清', img: EJ(1) }, { t: 8.2, y: '2024', d: '能好好把面吃进嘴里，画面连贯了', img: EJ(3) },
      { t: 16.2, y: '2025', d: '会说话：声音、表情、眼神都有了', img: EJ(6) }, { t: 27.9, y: '2026', d: '镜头跟着人走，真假难分', img: EJ(8) } ] },
    notes: ''});
  /* 三、视频三要素 */
  add('s', '离不开哪三样', { title: '一个视频，离不开<em>哪三样</em>东西？', viz: 'ask3q13',
    opts: { hints: ['先得有个角色', '前后得是同一个人', '谁在看他？'] },
    notes: ''});
  add('s', '视频三要素', { title: '视频<em>三要素</em>', viz: 'props13',
    opts: { items: [{ t: '主体', d: '画面里的“谁”', p: { k: 'cut', img: 'assets/img/yu/char_cut.png' } }, { t: '一致性', d: '前后是同一个', p: { k: 'film', img: 'assets/img/yu/char_front.jpg' } }, { t: '镜头', d: '从哪看、怎么动', p: { k: 'cam', img: 'assets/img/camera.webp' } }],
      foot: 'AI 要解决的，<b>还是这三件事</b>' },
    notes: ''});
  add('s', 'AI 各用什么来做', { title: '三件事，AI 各用<em>什么</em>来做', sub: '这一页可以拍下来', viz: 'table13',
    opts: { head: ['要素', '以前靠谁', 'AI 靠什么', '一句话'], hl: 2, rows: [['<span class="tbk"><img src="assets/img/yu/char_cut.png">主体</span>', '画师、摄影机', 'Diffusion（扩散）', '从一片雪花里“猜”出画面'], ['<span class="tbk"><i class="tbf"></i>一致性</span>', '动画师补画、定妆照', 'Transformer', '整段视频一起画，互相对照'], ['<span class="tbk"><img src="assets/img/camera.webp">镜头</span>', '摄影师运镜', '镜头控制', '把镜头路线直接告诉 AI']] },
    notes: ''});
  /* 四、AI 怎么做到的 */
  add('t', '① 主体 · Diffusion', { rail: ['EL3', 0], title: 'Diffusion · <em>练的时候</em>：撒雪花，让它猜', viz: 'noise2', opts: { img: CAT('p1'), badge: '练的时候', compact: true, steps: [
      { t: 0, say: '一张清楚的图' }, { t: 1, sub: 10, ms: 700, say: '一点点撒雪花' },
      { t: .75, ms: 900, say: '让它猜：撒了哪些？猜错就改' }, { t: .35, ms: 1200, say: '练几亿张，学会“擦雪花”' } ] },
    foot: '扩散模型 Diffusion：撒雪花叫“加噪”，擦雪花叫“去噪”', notes: ''});
  add('t', '① 主体 · Diffusion', { rail: ['EL3', 0], title: 'Diffusion · <em>画的时候</em>：从雪花里擦出图', viz: 'denoise2', opts: { img: CAT('p1'), badge: '画的时候', prompt: '「一只橘猫趴在窗台上」', soLabel: '记住', compact: true, steps: [
      { noise: 1, blur: 30, say: '纯雪花', short: '纯雪花' }, { noise: .6, blur: 18, say: '擦出轮廓', short: '轮廓' },
      { noise: .3, blur: 7, say: '看出来了', short: '看出来' }, { noise: 0, blur: 0, say: '擦几十遍：一张新图', short: '新图' } ], so: '主体：从雪花里<b>一步步猜</b>出来' },
    foot: '去噪', notes: ''});
  add('t', '① 主体 · Diffusion', { rail: ['EL3', 0], title: '小游戏：你来当一回 <em>AI</em>', sub: '每放一张，先猜', viz: 'guess13',
    opts: { img: 'assets/img/sm/pig.jpg', levels: [{ n: 1, b: 0, cap: '全是雪花' }, { n: .64, b: 14, cap: '有个影子' }, { n: .5, b: 6, cap: '出轮廓了' }, { n: 0, b: 0, cap: '揭晓' }],
      foot: '这就是 AI 画图：<b>从模糊里一步步猜</b>' },
    notes: ''});
  add('t', '② 一致性 · 两代画师', { rail: ['EL3', 1], title: '第一代画师 UNet：<em>一次只看一小块</em>', sub: '老本行：把画面一块块分清楚', viz: 'unet13',
    opts: { a: { t: '脑部影像', in: UN('ct_a'), out: UN('ct_b'), cap: '圈出出血的地方', sq: 1 }, b: { t: '路况识别', in: UN('road_in'), out: UN('road_out'), cap: '路、车、人，各一种颜色' },
      img: CAT('p1'), weak: ['一次只看一小块', '离得远的两块，联系不上'] },
    foot: 'UNet', notes: ''});
  add('t', '② 一致性 · 两代画师', { rail: ['EL3', 1], title: '让它画视频：<em>每一帧各猜各的</em>', sub: '单看都挺像，连起来就变形', viz: 'flicker',
    opts: { srcs: AIF, bad: [4, 8], fps: 5, soLabel: '所以', compact: true, steps: ['这一帧，眼睛在这儿', '下一帧，眼睛在那儿', '连起来：脸在抖'], so: 'Diffusion + UNet：<b>有主体，没一致性</b>' },
    foot: '帧间不一致、闪烁', notes: ''});
  add('t', '② 一致性 · 两代画师', { rail: ['EL3', 1], title: '第二代画师 Transformer：<em>全片一起看</em>', sub: '换了一个能看全片的画师', viz: 'tf13',
    opts: { words: ['扎马尾', '的', '女孩', '在', '唱歌'], img: CAT('p1'), frames: [CAT('f01'), CAT('f03'), CAT('f05'), CAT('f07'), CAT('f09'), CAT('f11')],
      h: ['写每个词，都看一遍整句话', '每一块，都看所有块', '画面连贯了'], tag: '2024.2 · Sora' },
    foot: 'DiT = Diffusion + Transformer', notes: ''});
  add('t', '② 一致性 · 两代画师', { rail: ['EL3', 1], title: '把整段视频<em>切成小方块</em>，一起擦', viz: 'block3d2', opts: { srcs: [CAT('f01'), CAT('f03'), CAT('f05'), CAT('f07'), CAT('f09'), CAT('f11')], tw: 50, th: 50, soLabel: '记住', compact: true,
      so: '换了一个<b>能看全片</b>的画师', steps: [
      { m: 'row', say: '以前：一帧一帧画' }, { m: 'stack', say: '整段摞成一块' }, { m: 'cut', say: '切成小方块' },
      { m: 'hl', say: '每一块都看得到其他块' }, { m: 'join', say: '前后对得上' } ] },
    foot: '时空切块', notes: ''});
  add('t', '② 一致性 · 两代画师', { rail: ['EL3', 1], title: '同一句话，生成两次，<em>是同一个人吗</em>？', viz: 'same13',
    opts: { items: [
        { t: '第 1 次', src: 'assets/media/same1.mp4', ph: '【视频占位】第 1 次生成\n放到 assets/media/same1.mp4', cap: '同一句话' },
        { t: '第 2 次', src: 'assets/media/same2.mp4', ph: '【视频占位】第 2 次生成\n放到 assets/media/same2.mp4', cap: '同一句话：换了个人' },
        { t: '加定妆照', ok: 1, src: 'assets/media/same3.mp4', ph: '【视频占位】加定妆照后生成\n放到 assets/media/same3.mp4', cap: '同一句话 + 定妆照：对上了' } ],
      so: '主角不变脸：<b>先给一张定妆照</b>' },
    foot: '参考图、主体', notes: ''});
  add('t', '③ 镜头', { rail: ['EL3', 2], title: '镜头：把<em>“怎么拍”</em>直接告诉 AI', viz: 'cam13',
    opts: { old: ['“镜头慢慢向左转半圈……”', '听得稀里糊涂，转着转着脸就变了'], now: ['每一帧：相机在哪、朝哪看', ['推近', '拉远', '环绕', '跟拍']],
      man: 'assets/img/yu/char_cut.png', cam: 'assets/img/camera.webp', mons: [['正面', 'assets/img/yu/v_front.jpg'], ['侧面', 'assets/img/yu/v_side.jpg'], ['背面', 'assets/img/yu/v_back.jpg']],
      foot: '装了<b>“运镜插件”</b>：镜头怎么晃，人还是那个人' },
    foot: '运镜、相机路线', notes: ''});
  add('t', '再加声音', { title: '再加声音：嘴一张，<em>声音刚好出来</em>', sub: '以前先出画面再配音，两边对不齐', viz: 'sound13',
    opts: { so: '要对口型：选<b>带声音的模型</b>' },
    foot: '音画同步', notes: ''});
  add('t', '谁来指挥', { title: 'AI 怎么<em>听懂</em>你的话', sub: '每画一小块，都回头查你的话', viz: 'listen13',
    opts: { img: CAT('p1'), how: ['每画一小块，都回头查你的话', '这一块是脸还是背景？', '该画成什么风格？', '哪个词最相关，就照哪个词画'], few: '一个女孩在唱歌', missing: ['长相', '衣服', '地点', '镜头'],
      clear: [['扎马尾的女孩', '谁'], ['，'], ['穿白衬衫', '穿什么'], ['，'], ['在小酒馆的舞台上', '在哪'], ['弹吉他唱歌', '做什么'], ['，'], ['镜头从远处慢慢推近', '镜头']], five: ['谁', '在哪', '穿什么', '做什么', '镜头怎么动'] },
    foot: '提示词', notes: ''});
  add('t', '回顾', { title: '回顾：三要素，<em>两代画师</em>', viz: 'recap13',
    opts: { items: [{ y: '2023', img: EJ(1), f: 'Diffusion + UNet', a: '有主体，没一致性', b: '' }, { y: '2024', img: EJ(3), f: 'Diffusion + Transformer', a: '能看全片，画面连贯', b: '' }, { y: '2025–2026', img: EJ(7), f: '再加镜头和声音', a: '镜头听话，声音对上', b: '' }],
      foot: '不用背，<b>知道有这么回事</b>就行' },
    notes: ''});
  /* 五、时长与算力 */
  add('l', '只能选 8 秒、10 秒', { title: '为什么只能选 <em>8 秒、10 秒</em>？', viz: 'why13',
    opts: { cols: [
        { lab: '问题', h: '只能选 8 秒、10 秒', chips: ['8 秒', '10 秒'], ps: ['想要 10 分钟？'], big: '不能。' },
        { lab: '一镜到底', h: '越长，越难不出错', ps: ['《战狼2》开场 · 《鸟人》'] },
        { lab: '老办法', h: '一段一段接', ps: ['1948《夺魂索》：偷偷换卷'], chain: 4 } ],
      foot: '做长视频，是<b>一段一段接</b>，不是一次生成' },
    notes: ''});
  add('l', '算一笔账', { title: '算一笔账：1 分钟要<em>“画”</em>多少张图？', viz: 'len13',
    opts: { total: ['1440 张图', '= 60 秒 × 24 帧'], graphs: [[10, '10 个人', '握手 45 次'], [20, '20 个人', '握手 190 次']],
      bars: [['长 1 倍', '×1', 1], ['长 2 倍', '×4', 4], ['长 10 倍', '×100', 100]], barCap: '', foot: '时间是问题，<b>电脑性能更是问题</b>' },
    foot: '计算量', notes: ''});
  /* 六、模型与工具 */
  add('m', '开源和闭源', { title: '谁的电脑在算？<em>开源</em> vs <em>闭源</em>', viz: 'oss13',
    opts: { open: { t: '开源', d: '下载到自己电脑上跑', ex: '例：通义万相 Wan、腾讯混元', cost: '✗ 家用电脑跑不动' },
      close: { t: '闭源', d: '公司机房替你算', ex: '例：可灵、Seedance、Muse、Grok', cost: '按次付费：买的是算力' }, foot: '像去网吧：<b>用人家的电脑，就得付网费</b>' },
    foot: '开源模型、闭源模型、算力', notes: ''});
  add('m', '主流闭源模型', { title: '主流闭源模型：<em>都是谁家的</em>？', viz: 'models13',
    opts: { head: ['模型', '公司', '你在哪儿用到它'], rows: [
        { k: 1, logo: LG('kling'), c: ['可灵', '快手', '可灵 App、网页版'] }, { k: 1, logo: LG('jimeng'), c: ['Seedance', '字节跳动', '即梦'] },
        { k: 2, logo: LG('muse'), c: ['Muse Video', 'Meta', 'Muse（Meta 的 AI 助手）'] }, { k: 2, logo: LG('grok'), c: ['Grok Imagine', 'xAI', 'Grok Bot'] },
        { k: 3, off: 1, c: ['Sora', 'OpenAI', '2026 年 3 月宣布关停'] } ],
      foot: '版本更新很快：<b>只记名字和公司</b>', map: '05 模型能力地图/index.html', mapLabel: '看全部模型', mapTitle: '模型能力地图：全部模型汇总' },
    notes: ''});
  add('m', '主流开源模型', { title: '主流开源模型：<em>免费下载</em>，但要好电脑', viz: 'models13',
    opts: { head: ['模型', '公司', '一句话'], rows: [
        { k: 1, c: ['海螺 H3', 'MiniMax', '动作自然；很多公司拿它改出自己的模型'] }, { k: 1, c: ['通义万相 Wan 2.2', '阿里', '老牌开源（最新的 3.0 要收费）'] },
        { k: 2, c: ['混元视频 1.5', '腾讯', '普通游戏显卡就能跑'] }, { k: 2, c: ['LTX-2.5', 'Lightricks（以色列）', '能出 4K，最长 20 秒'] } ],
      foot: '要一张好显卡、会折腾：<b>了解就行，课上不用</b>', map: '05 模型能力地图/index.html', mapLabel: '看全部模型', mapTitle: '模型能力地图：全部模型汇总' },
    notes: ''});
  add('m', '今天的工具 LibTV', { title: '今天的工具：<em>LibTV</em>', sub: '一张画布：脚本 → 分镜 → 成片', viz: 'libtv13',
    opts: { items: [['一个入口，多家模型'], ['不装软件，不伤电脑', 'ok'], ['要花积分：想清楚再点生成', 'no']],
      img: 'assets/img/libtv/1790167476909.jpg', cap: 'LibTV 画布界面' },
    notes: ''});
  add('m', '工具怎么选', { title: '工具怎么选', sub: '能在 LibTV 做的，都在 LibTV 做；做不了的，再找外面的', viz: 'shelf2', opts: {
      rows: [[{ k: 'libtv', name: 'LibTV · 主力', g: 1, main: true }, { k: 'gemini', name: 'Gemini', g: 2 }, { k: 'grok', name: 'Grok Bot', g: 2 }, { k: 'doubao', name: '豆包', g: 2 }],
             [{ k: 'jimeng', name: '即梦', g: 3 }, { k: 'kling', name: '可灵', g: 3 }, { k: 'muse', name: 'Muse', g: 3 }, { k: 'suno', name: 'Suno', g: 4 }, { k: 'jianying', name: '剪映', g: 5 }, { k: 'codex', name: 'Codex', g: 6 }]],
      groups: [{ t: 'LibTV', d: '主力' }, { t: '写故事', d: 'Gemini · Grok Bot · 豆包' }, { t: '备选出图出视频', d: '即梦 · 可灵' }, { t: '做歌', d: 'Suno' }, { t: '剪辑', d: '剪映' }, { t: '小工具', d: 'Codex' }] },
    notes: ''});
  add('m', '动手前记住四条', { title: '动手前，记住这<em>四条</em>', viz: 'rules13',
    opts: { items: [{ ic: '写', t: '提示词写清五样', d: '谁、在哪、穿什么、做什么、镜头怎么动', tag: '主体' }, { ic: '照', t: '主角先给定妆照', d: '每个镜头都用同一张', tag: '一致性' },
      { ic: '镜', t: '一条只写一个运镜', d: '或者直接选运镜按钮', tag: '镜头' }, { ic: '剪', t: '长片拆成一段段', d: '一段十来秒，最后剪到一起', tag: '时长' }] },
    notes: ''});
  add('m', '动手：注册 LibTV', { title: '注册 LibTV，<em>进入画布</em>', viz: 'signup13',
    opts: { time: '动手时间 · 10 分钟', steps: ['打开 libtv.com', '注册并登录', '新建项目，进入画布'], url: 'libtv.com', href: 'https://www.libtv.com/', foot: '能进到画布页面就算完成，<b>完成请举手</b>' },
    notes: ''});

  /* ========== 以下是 v12 之前的理论页（2026-12-03 按讲课稿 v2 停用，代码和素材都留着；要恢复，把 window.SPARE_PAGES 设成 true） ========== */
  if (window.SPARE_PAGES) {
  add('a', '开场', { title: '同一句话：<em>"威尔·史密斯吃面"</em>', sub: '两年半，AI 视频的进化', viz: 'evo', opts: { src: 'assets/media/evo.mp4', last: ['2026', '你还分得清\nAI 和实拍吗？'],
      marks: [[0.3, '2023.3', 'ModelScope'], [3.5, '2023.9', 'ComfyUI'], [8.2, '2024.4', 'Luma'], [11.3, '2024.6', '可灵'], [16.2, '2025.1', '可灵'], [20.8, '2025.5', 'Veo 3'], [24.0, '2025.10', 'Veo 3.1']] },
    notes: ''});
  add('a', 'AI × 视频', { title: '先把题目拆开：<em>AI × 视频</em>', sub: '三个问题，一个一个讲清楚', viz: 'axv', opts: { items: ['什么是视频', '什么是 AI', '什么是 AI 视频'] }, notes: ''});
  add('a', '什么是视频', { title: '什么是视频：一秒 <em>24 张</em>照片', sub: '一张张连着放，就动起来了', viz: 'frames', opts: { srcs: FR, playerAt: 2, fps: 6,
      start: { layout: 'stack', cap: '这是一段 3 秒的视频' }, steps: [{ layout: 'grid', cap: '拆开：就是这样一张张照片' }, { layout: 'grid', play: true, cap: '连着放，人就眨眼了' }] },
    foot: '一张叫一"帧"；一秒放几张，叫"帧率"', notes: ''});
  add('a', '什么是 AI', { title: '什么是 AI', viz: 'whatai5', opts: { robot: 'assets/img/robot.webp', skills: ['认得出猫', '听得懂话', '会画画、会拍视频'],
      data: [{ img: CW(1) }, { t: '一只橘猫<br>趴在窗台' }, { img: G(0) }, { img: CW(3) }, { img: EJ(1), v: 1 }, { img: CW(5) },
        { img: G(3) }, { img: CW(8) }, { t: '雪山脚下<br>一间木屋' }, { img: CW(10) }, { img: G(5) }, { img: EJ(4), v: 1 },
        { img: CW(12) }, { img: EJ(6), v: 1 }, { img: CW(14) }, { img: G(8) }, { t: '夕阳下的<br>海边灯塔' }, { img: CW(16) },
        { t: '热腾腾的<br>一碗面' }, { img: CW(18) }, { img: G(11) }, { img: CW(22) }, { img: C(7), v: 1 }, { img: CW(25) }] },
    notes: ''});
  add('a', '什么是 AI', { title: '以前靠人教，<em>AI 靠自己学</em>', viz: 'whatai6', opts: { robot: 'assets/img/robot.webp', odd: CW(20),
      rules: ['身上有毛', '两只尖耳朵', '有胡须'], cats: CATS.filter(c => c !== CW(20)).slice(0, 30) },
    notes: ''});
  add('a', '什么是 AI 视频', { title: '什么是 AI 视频：<em>说一句话</em>，它就画出来、动起来', sub: '说一句话 → 出一张图 → 让它动起来', viz: 'steps3c', opts: { robot: 'assets/img/robot.webp', prompt: '云海尽头一座宫殿，一个人坐在路上', img: 'assets/img/case05.jpg', video: 'assets/media/case05.mp4' },
    foot: '文生图、图生视频', notes: ''});
  add('a', '什么是 AI 视频', { title: '难的不是画一张，是<em>张张都对上</em>', sub: '人一会儿一个样，观众马上出戏', viz: 'frames', opts: { srcs: Array.from({ length: 12 }, (_, i) => `assets/img/frames/ai${String(i + 1).padStart(2, '0')}.jpg`), bad: [4, 8], playerAt: 2, fps: 6,
      start: { layout: 'grid', cap: '开场那段 2023 年的 AI "吃面"，拆开 12 张' }, steps: [{ layout: 'grid', bad: true, cap: '有两张：突然换了衣服、换了一张脸' }, { layout: 'grid', bad: true, play: true, cap: '连着放：人一闪一闪' }] },
    foot: '时间一致性', notes: ''});
  add('a', '今天讲什么', { title: '今天，讲四件事', viz: 'props4', opts: { items: [
      { prop: 'reel', n: '01', t: '行业发展', d: '这几年，AI 视频进步了多少', imgs: [EJ(1), EJ(4), EJ(7)], eps: ['2023', '2024', '2025'] },
      { prop: 'pola', n: '02', t: '模型发展', d: 'AI 是怎么学会画画、拍视频的', img: CAT('k2') },
      { prop: 'clap', n: '03', t: '一条片子怎么做', d: '七步，从一句话到一条成片', note: '一句话 → 一条成片' },
      { prop: 'cine', n: '04', t: '看案例', d: '好片子长什么样', img: O('guofeng') } ] }, notes: ''});

  /* ========== 02 行业发展 ========== */
  window.IND = [
    { ch: '萌芽', name: '萌芽期', years: '2017–2021', y0: 2017, y1: 2021, def: 'AI 只能改现成的画面：换脸、修老照片', mark: '换脸 App「ZAO」刷屏',
      nodes: [ { y: '2019', m: '换脸', say: '能把一张脸，换到另一个人身上', sec: 0, res: 0, snd: 0, tri: 'assets/img/swap.jpg' },
               { y: '2020', m: '老照片修复', say: '能把老照片变清楚、上颜色', sec: 0, res: 0, snd: 0, restore: O('李清照') } ],
      events: [['2017', '网上出现 AI 换脸视频'], ['2019', '换脸 App「ZAO」一夜刷屏'], ['2019', '网站"这个人不存在"：每刷新一次，出一张新脸']],
      rows: [['用什么做', '换脸 App、美颜滤镜'], ['拿来做什么', '换脸、老照片变清楚、上色'], ['在哪看到', '朋友圈、短视频，图个好玩']],
      keep: '好玩、猎奇；也第一次有人担心：换脸能骗人' },
    { ch: '爆发', name: '爆发期', years: '2022–2023', y0: 2022, y1: 2023, def: '一句话就能出图；视频还很鬼畜', mark: 'AI 画作拿了美术比赛一等奖',
      nodes: [ { y: '2022', m: 'Midjourney', img: A('opera'), say: 'AI 先学会了画图，还不会动', sec: 0, res: 0, snd: 0 },
               { y: '2023.3', m: 'ModelScope', vid: E(1), say: '能动了，但很鬼畜', sec: 2, res: 1, snd: 0 },
               { y: '2023.9', m: 'ComfyUI', vid: E(2), say: '稳了一点，还是不像真人', sec: 3, res: 2, snd: 0 } ],
      events: [['2022', 'Midjourney 开放：打字就出图'], ['2022', 'AI 画作《太空歌剧院》得奖，吵翻了'], ['2023', '妙鸭相机：9 块 9 拍 AI 写真'], ['2023', '"威尔·史密斯吃面"走红']],
      rows: [['用什么做', 'Midjourney、Stable Diffusion、妙鸭相机'], ['拿来做什么', '头像、写真、海报、插画'], ['在哪看到', '小红书、朋友圈；设计师开始拿它干活']],
      keep: '人人都能"画画"了，但还拍不了视频' },
    { ch: '破圈', name: '破圈期', years: '2024', y0: 2024, y1: 2024, def: 'AI 能拍几秒像样的镜头，全世界都看见了', mark: 'Sora 发布，震动好莱坞',
      nodes: [ { y: '2024.4', m: 'Luma', vid: E(3), say: '开始像"拍"出来的了', sec: 5, res: 3, snd: 0 },
               { y: '2024.6', m: '可灵', vid: E(4), say: '国产模型上线，动作连贯了', sec: 10, res: 4, snd: 0 } ],
      events: [['2024.2', 'Sora 预告：一分钟的视频，全世界都看呆了'], ['2024.2', '好莱坞有导演看完，叫停了影棚扩建'], ['2024.6', '可灵上线，即梦、海螺、Vidu 跟上'], ['2024', '短视频里 AI 特效刷屏，第一批 AI 短剧出现']],
      rows: [['用什么做', '可灵、即梦、海螺、Runway'], ['拿来做什么', '特效短视频、几秒的广告镜头'], ['在哪看到', '抖音、快手，刷着刷着就是 AI 做的']],
      keep: '能拍一个镜头，还拍不了一段戏' },
    { ch: '落地', name: '落地期', years: '2025–2026', y0: 2025, y1: 2026, def: '有声音、能讲故事，开始真正拿来做片子、做生意', mark: 'AI 漫剧成批上线',
      nodes: [ { y: '2025.1', m: '可灵', vid: E(5), say: '更清楚，细节更真', sec: 10, res: 4, snd: 0 },
               { y: '2025.5', m: 'Veo 3', vid: E(6), say: '第一次自带声音', sec: 8, res: 4, snd: 1 },
               { y: '2025.10', m: 'Veo 3.1', vid: E(7), say: '很难分清真假了', sec: 8, res: 4, snd: 1 },
               { y: '2026', m: '玉不琢不成器', vid: YU, say: '一个人，就能做完一条片子', sec: 30, res: 5, snd: 1 } ],
      events: [['2025.5', '视频开始自带声音和对白'], ['2025.9', 'Sora 2 带着一个 App 爆火，后来停了服务'], ['2025', 'AI 漫剧在短剧平台成批上线'], ['2026', '一站式画布；一次能拍 30 秒，价格大降']],
      rows: [['用什么做', '一站式画布（LibTV、即梦）'], ['拿来做什么', '漫剧、MV、广告、宣传片、科普'], ['在哪看到', '短剧平台、抖音；小店、个人都在用']],
      keep: '门槛从"要有剧组"，变成"会讲故事"' }
  ];
  add('b', '总览', { bare: true, viz: 'divider', title: '行业发展', opts: { no: '01', title: '行业发展', say: '看<b>外面</b>发生了什么：这几年，一个普通人能用 AI 做到什么。', prop: { k: 'reel', imgs: [EJ(1), EJ(4), EJ(7)], eps: ['2023', '2024', '2025'] },
    items: ['四个阶段：萌芽 → 爆发 → 破圈 → 落地', '每个阶段：当时真实的画面和水平', 'AI 视频能做什么', '看一条震撼的片子'] } });
  add('b', '四个阶段', { title: '四个阶段：<em>萌芽 → 爆发 → 破圈 → 落地</em>', viz: 'camera3', opts: { cx: 520, cam: 'assets/img/camera.webp', stages: [
      { name: '萌芽期', years: '2017–2021', mark: '2019 · 换脸 App 刷屏', frames: [{ vid: 'assets/media/stage/swap.mp4' }, { vid: 'assets/media/stage/restore.mp4' }] },
      { name: '爆发期', years: '2022–2023', mark: '2022 · AI 画作拿了美术奖', frames: [{ img: A('opera') }, { vid: E(1) }, { vid: E(2) }] },
      { name: '破圈期', years: '2024', mark: '2024 · Sora 震动好莱坞', frames: [{ vid: E(3) }, { vid: E(4) }] },
      { name: '落地期', years: '2025–2026', mark: '现在：一个人就能做完一条片子', frames: [{ vid: E(5) }, { vid: E(6) }, { vid: E(7) }, { vid: YU }] } ] },
    notes: ''});
  const ERA_NOTES = [];
  window.IND.forEach((s, i) => add('b', `阶段${'①②③④'[i]} ${s.name}`, { rail: ['IND', i], title: `${s.years}：<em>${s.name}</em>`, sub: s.def, viz: 'era', opts: { i },
    notes: ''}));
  const CC = window.CASES || [], CSAY = { '真人': '写实的人：短片、短剧、历史人物，几乎看不出是 AI', '动漫 / 二次元': '日漫、国漫画风，一个人就能做一部动画', '3D 动画': '皮克斯那样的 3D 动画，给家人、宠物做一支片子',
    '实拍 + AI 合成': '手机拍一段，再让 AI 加特效、换场景', 'MV / 音乐': '给一首歌配一支 MV', '国风奇观': '仙境、神兽、宫殿：实拍拍不出来的画面', '科普讲解': '把一个知识讲明白，画面全靠 AI',
    '广告 / 产品': '产品广告、公益短片，省掉一整个剧组', '漫剧': '漫画风的连续剧，一集一两分钟，按集更新', '萌宠 / 动物': '让猫狗当主角：旅行、赶集、抓龙虾' };
  const CORD = [...new Set(CC.map(x => x.cat))];
  add('b', 'AI 视频能做什么', { title: 'AI 视频能做什么？<em>已经到这个程度了</em>', sub: '抖音上的真实爆款，鼠标移到哪个，就播哪个', viz: 'cases2', opts: { cats: CORD.map(c => ({ name: c, say: CSAY[c] || '', subs: c === '真人' ? [...new Set(CC.filter(x => x.cat === c).map(x => x.sub).filter(Boolean))] : null, items: CC.filter(x => x.cat === c) })) },
    notes: ''});
  add('b', '看一条片子', { bare: true, viz: 'bigvideo', title: '看一条片子', opts: { src: 'assets/media/big_chulian.mp4', ph: '这里放一条震撼的 AI 视频\n（等你发来链接，下载后放进来）' }, notes: ''});
  add('b', '一句话', { bare: true, viz: 'state2', title: '行业发展 · 一句话', opts: { big: true, lines: ['完整剧组 → <em>会讲故事</em>'] } });

  /* ========== 03 模型发展 ========== */
  const FOR_YOU = '对你';
  add('c', '总览', { bare: true, viz: 'divider', title: '模型发展', opts: { no: '02', title: '模型发展', say: '看<b>里面</b>是怎么回事：AI 是怎么<b>练</b>出来的。懂了它怎么练，碰到怪事就知道怎么办。全程拿<b>一只小猫</b>举例。', prop: { k: 'pola', img: CAT('k2') },
    items: ['三种练法：对抗、扩散、自回归', '拍视频，又多了哪些问题', '实操用哪四个模型'] } });
  add('c', '先想一想', { title: '先想想：人是怎么学会画画的', sub: '拿"画一只小猫"来说', viz: 'learn5', opts: { items: [
      { k: 'many', t: '看很多画', d: '各种各样的猫，看得越多越好', imgs: CATS.slice(0, 48) },
      { k: 'img', t: '画完，对着照片改', d: '哪里不像，就改哪里', img: CAT('l2'), ref: CAT('l1'), draw: true },
      { k: 'img', t: '记住规律', d: '头是圆的、眼睛在哪、光从哪来', img: CAT('l3') },
      { k: 'img', t: '凭记忆画新的', d: '不看照片，也能画出新姿势', img: CAT('l4'), draw: true } ] },
    notes: ''});
  add('c', '先想一想', { title: 'AI 也一样，只是它的教材有<em>几十亿</em>张', sub: '每张图都配一段说明。所以你写提示词，也要像说明一样把画面写清楚', viz: 'datawall2', opts: { imgs: [CAT('k1')].concat(CATS), unit: '张图（每张配一段说明）',
      cap: '一只<em>橘色小猫</em>，<em>趴在木头窗台上</em>，看着窗外的<em>雪山</em>，<em>午后阳光</em>，毛很蓬松',
      steps: [{ n: 1, x: 'AI 的教材：一张图 + 一段说明' }, { n: 24, x: '一张一张地看' }, { n: 1176, x: '上千张，才刚刚开始' },
        { n: 5000000000, x: '一个点 = 100 万张。一秒看一张，不吃不睡要看 <b>158 年</b>' }, { big: '25 天', u: '那它是怎么看完的？', x: '不是一张张看：几百块显卡同时看，每秒几百张' }] },
    foot: '图文对', notes: ''});
  add('c', '三种练法', { title: '看完这么多图，<em>怎么练</em>？三种练法', sub: '区别只在一件事：怎么出题，怎么对答案', viz: 'mtl', opts: { gan: [CAT('g1'), CAT('g2'), CAT('g3'), CAT('g4')], cat: CAT('p1'), frames: [CAT('f01'), CAT('f03'), CAT('f05'), CAT('f07'), CAT('f09')], sq: CAT('sq1') },
    notes: ''});
  add('c', '① 对抗', { rail: ['MOD', 0], title: '对抗：<em>造假师 vs 鉴定师</em>', sub: '打个比方：造假师画一张，鉴定师只说像不像', viz: 'duel4', opts: { reals: [CW(9), CW(24)], steps: [
      { say: '造假师画假猫，鉴定师来验' },
      { say: '第 1 回：一团乱码', img: CAT('g1'), r: '第 1 回', v: 'no' },
      { say: '第 1000 回：糊成一片', img: CAT('g2'), r: '第 1,000 回', v: 'no' },
      { say: '第 10 万回：五官歪了', img: CAT('g3'), r: '第 100,000 回', v: 'no' },
      { say: '第 100 万回：真假难分', img: CAT('g4'), r: '第 1,000,000 回', v: 'ok' },
      { say: '专业叫法：生成器、判别器', img: CAT('g4'), r: '练成了', v: 'ok', terms: true } ] },
    foot: '生成对抗网络 GAN', notes: ''});
  add('c', '① 对抗', { rail: ['MOD', 0], title: '毛病：只会画一种，也<em>听不懂话</em>', sub: '它只学了"像不像"，没人教它"画什么"', viz: 'askgot2', opts: { ask: '画一只小狗', img: CAT('k3'), got: '还是一只猫', soLabel: FOR_YOU,
      steps: ['你说："画一只小狗"', '它画的：还是一只猫', '只会画学过的那一种，还很难练'], so: '了解就行：以前的换脸、修老照片用的就是它。它听不懂话，所以让位给了扩散' },
    notes: ''});
  add('c', '② 扩散', { rail: ['MOD', 1], title: '扩散：把照片<em>弄花</em>，让它修回来', sub: '打个比方：修老照片，修完对着原片看哪里错', viz: 'noise2', opts: { img: CAT('p1'), badge: '学的时候', steps: [
      { t: 0, say: '拿一张清楚的猫' }, { t: 1, sub: 10, ms: 700, say: '随便撒一层雪花', dir: '按一下 →，多撒一点雪花' },
      { t: .75, ms: 900, say: '让它猜：原来长什么样', dir: '猜完，拿原片对答案，改一点' }, { t: .35, ms: 1200, say: '轻的重的都练，几十亿张', dir: '拖上面的滑块，自己试一试' } ] },
    foot: '扩散模型 Diffusion：撒雪花叫"加噪"，修回来叫"去噪"', notes: ''});
  add('c', '② 扩散', { rail: ['MOD', 1], title: '用的时候：从<em>一屏雪花</em>里修出新图', sub: '打个比方：泼墨，墨泼得不一样，画出来就不一样', viz: 'denoise2', opts: { img: CAT('p1'), badge: '画的时候', prompt: '「一只橘猫趴在窗台上」', soLabel: FOR_YOU, steps: [
      { noise: 1, blur: 30, say: '泼一屏随机的雪花', short: '雪花' }, { noise: .6, blur: 18, say: '照着你的话，先擦出轮廓', short: '轮廓' },
      { noise: .3, blur: 7, say: '再擦出颜色', short: '颜色' }, { noise: 0, blur: 0, say: '最后擦出细节，放大成高清', short: '细节' } ], so: '雪花每次不一样：<b>多出几张挑</b>。它照着你的话擦：提示词要<b>写画面</b>' },
    foot: '随机种子 seed', notes: ''});
  add('c', '③ 自回归', { rail: ['MOD', 2], title: '自回归：<em>一块接一块</em>往下画', sub: '打个比方：成语接龙', viz: 'tokens4', opts: { img: CAT('sq1'), words: ['一', '只', '橘', '猫', '趴', '在', '窗台上'], cands: [['窗台上', '58%'], ['沙发上', '29%'], ['地上', '13%']],
      pills: ['听得懂复杂要求', '能聊着改图', '能接得长'] },
    foot: '自回归 Autoregressive（像接龙）', notes: ''});
  add('c', '③ 自回归', { rail: ['MOD', 2], title: '毛病：慢，<em>一步错步步错</em>', sub: '前面错一块，后面跟着歪', viz: 'drift2', opts: { img: CAT('sq3'), bad: 41, soLabel: FOR_YOU,
      steps: ['一块接一块，很顺', '第 41 块画错了', '后面越歪越多'], so: '视频接得太长会跑偏：<b>一个镜头别太长</b>。改图改走样了：<b>回到最满意的那版</b>重新改' },
    foot: '误差累积', notes: ''});
  add('c', '拍视频多了什么', { title: '拍视频的第一个问题：猫<em>一闪一闪</em>地变样', sub: '2023 年那批：每张只顾得上旁边几张，前后对不上', viz: 'flicker', opts: { srcs: [CAT('k3'), CAT('k3'), CAT('l1'), CAT('k3'), CAT('g4'), CAT('k3'), CAT('l1'), CAT('g4'), CAT('k3'), CAT('l1'), CAT('k3'), CAT('g4')], bad: [2, 4, 6, 7, 9, 11], fps: 5, soLabel: '怎么解决',
      steps: ['每张只顾得上旁边几张', '前后对不上：猫变样了', '连着放：一闪一闪'], caps: ['', '红框的几张：猫变样了', '开场"吃面"那条，就是这么鬼畜的'], so: '把<b>整段视频一起画</b>（下一页）' },
    foot: '帧间不一致、闪烁', notes: ''});
  add('c', '拍视频多了什么', { title: '解决：把<em>整段视频</em>切成小块，一起画', sub: '2024 年 Sora 开始。这不是新练法，是扩散拿来拍视频的做法', viz: 'block3d2', opts: { srcs: [CAT('f01'), CAT('f03'), CAT('f05'), CAT('f07'), CAT('f09'), CAT('f11')], tw: 50, th: 50, soLabel: FOR_YOU, so: '一个镜头里，猫基本不变样了。代价：<b>越长越贵</b>，所以按秒收费', steps: [
      { m: 'row', say: '以前：一张一张画' }, { m: 'stack', say: '现在：整段摞成一块' }, { m: 'cut', say: '切成很多小方块' },
      { m: 'hl', say: '每一块，都看得到前后的块' }, { m: 'join', say: '所以前后对得上' } ] },
    foot: '时空切块 + DiT', notes: ''});
  add('c', '拍视频多了什么', { title: '拍视频，还有这<em>三个</em>问题', sub: '现在都有办法了', viz: 'weird3', opts: { items: [
      { k: 'face', t: '换个镜头，猫就变样', imgs: [CAT('k3'), CAT('g4')], why: '每次生成都重新画，不记得上次画的是谁', fix: '先出一张定妆照，<b>创建主体</b>，每个镜头都带上它' },
      { k: 'mute', t: '只有画面，没有声音', why: '以前的模型只画画面', fix: '现在声音也<b>和画面一起擦出来</b>；台词写在引号里' },
      { k: 'len', t: '一次只能拍十几到三十秒', imgs: [CAT('f01'), CAT('f04'), CAT('f07'), CAT('f10')], why: '整段一起算，越长越贵', fix: '<b>拆成短镜头</b>再剪；有的模型（MAGI）一段段往后接' } ] },
    notes: ''});
  add('c', '用哪几个模型', { title: '实操用这<em>四个</em>模型', sub: '出图两个，出视频一个，出声音一个', viz: 'tickets', opts: { link: { href: '05 模型能力地图/index.html#pick', label: '想看更多模型怎么选？打开「模型能力地图」' }, groups: [
      { t: '出图', items: [['Seedream 5.5', '字节 · 即梦 · 扩散', '中文字、海报、国风最稳，便宜，日常主力'], ['GPT Image 2.6 Pro', 'OpenAI · 自回归', '最听得懂复杂要求，能一句句聊着改图；贵']] },
      { t: '出视频', items: [['MAGI-2', 'Sand.ai', '照片变视频全球第一；一次 30 秒、带声音；最多 20 份参考；一秒五毛']] },
      { t: '出声音', items: [['Seed Audio 1.5', '字节', '配音、音效、环境声，能看着视频配；LibTV 里一次最长 2 分钟']] } ] },
    notes: ''});
  add('c', '一句话', { bare: true, viz: 'state2', title: '模型发展 · 一句话', opts: { lines: ['三种练法，<em>分工合作</em>', '没有最强的模型，只有<em>最合适</em>的'] } });

  }

  /* ========== 04 一条片子怎么做 ========== */
  add('d', '总流程', { bare: true, viz: 'divider', title: '一条片子怎么做', opts: { no: '06', title: '一条片子怎么做', say: '从一句话到一条成片，分<b>七步</b>。例子都用我们自己做的《玉不琢不成器》。', prop: { k: 'clap' }, items: ['七步：每一步做出来的是什么', '一句话记住：一个人就是一个剧组'] } });
  const SD = [['先想清楚要拍什么', 'AI 写的剧本只是初稿，要一句句改。'], ['先给角色拍一张"证件照"', 'AI 没有记忆，每个镜头都给它看同一张"证件照"，人才不会变脸。'], ['先在纸上把片子拍一遍', '分镜就是施工图，改图比改视频便宜得多。'],
    ['每个镜头，先出一张满意的图', '图不满意就别急着做视频：一张图几分钱，视频按秒算钱。'], ['图管"长什么样"，视频只管"怎么动"', '视频那句话只写"怎么动"，图里已经有的长相不用再写。'], ['画面让人看懂，声音让人感动', '旁白要慢一点、有停顿；配乐垫在下面，不抢旁白。'], ['踩着声音的节奏，把镜头接起来', '舍得删：崩了的镜头直接剪掉。']];
  const YI = n => `assets/img/yu/${n}.jpg`, YT = '《藏在玉里的词语》';
  const SHOTS = [['s1', '大冰举着毛笔，头上浮出"王"字', '近景 · 10 秒'], ['s2', '雨里，卞和抱紧一块石头', '近景 · 10 秒'], ['s3', '石头裂开一道缝，透出光', '微距 · 10 秒'], ['s4', '一双手用小锯锯骨头', '近景 · 10 秒'],
    ['s5', '两只手各拿半块玉，断口对上', '微距 · 10 秒'], ['s6', '腰间两片玉佩，快要碰上', '微距 · 10 秒'], ['s7', '玉璧上一粒红褐色小斑', '微距 · 10 秒'], ['s8', '蔺相如把玉璧举过头顶', '仰拍 · 10 秒']];
  const STEP7 = [
    { k: 'script', one: '跟着一块石头，走完它变成玉的一生，路上捡起七个词。', docTitle: YT, lines: [['钩子', '你写的“王”字旁，其实是“玉”。只是后来，少写了那一点。'],
      ['理', '玉刚出山，裹着一层石皮，叫“璞”。卞和抱着这样一块石头，在山下哭了三天三夜，没人信它是宝。直到玉工看准纹路，顺着纹路把它剖开。这个动作，叫“理”。'],
      ['切磋 琢磨', '剖开只是开始。切、磋、琢、磨，是古人对付骨头、象牙、玉和石头的四道功夫。两个人较量手艺，叫“切磋”；一件事翻来覆去地想，叫“琢磨”。'], ['班', '再看“班”字：两边各一块玉，中间一把刀。']] },
    { k: 'char', front: YI('char_front'), three: YI('char_3v') },
    { k: 'board', docTitle: YT, shots: SHOTS.map(s => [YI(s[0]), s[1], s[2]]) },
    { k: 'img', imgs: ['s1', 's3', 's5', 's7', 's8'].map(YI) },
    { k: 'move', still: YI('move0'), video: 'assets/media/own/yu_move.mp4' },
    { k: 'sound', audio: 'assets/media/own/yu_audio.m4a' },
    { k: 'edit', video: YU, poster: YI('s1'), thumb: t => YI('t' + String(t).padStart(3, '0')) }];
  const S7N = [];
  window.PIPE.forEach((s, i) => add('d', '七步拆开', { title: `第 ${i + 1} 步：${s.t}`, sub: SD[i][0], viz: 'steps7', opts: Object.assign({ n: i + 1 }, STEP7[i]), notes: ''}));
  /* LibTV 收费页：2026-12-03 按要求去掉（第 37 页），要恢复把 window.SHOW_PRICE 设成 true */
  if (window.SHOW_PRICE) add('d', 'LibTV 怎么收费', { title: 'LibTV 怎么收费', sub: '按"积分"算：出一张图、出一段视频，都要花积分', viz: 'price2', opts: { img: 'assets/img/libtv_price.jpg', label: '每月会员', more: { img: 'assets/img/libtv_topup.jpg', label: '加油包：积分不够时加买' },
      src: '截图来自 LibTV 官网会员中心和积分超市（2026 年 12 月）。价格常有优惠和变动，开课前再看一眼' },
    notes: ''});
  add('d', '一句话', { bare: true, viz: 'state2', title: '片子怎么做 · 一句话', opts: { lines: ['七步走完，', '一个人就是<em>一个剧组</em>'] } });

  /* ========== 05 看案例 ========== */
  add('e', '画廊', { bare: true, viz: 'gallery', title: '看案例', opts: { inline: true },
    notes: ''});
  /* 自己的三个案例，各一页；素材在 案例资料/ 下面三个文件夹（文件夹名「案例一 xxx」里的 xxx 会显示在标题上） */
  const KT = window.KITS || [], ktName = (i) => { const m = String((KT[i] && KT[i].title) || '').match(/^案例[一二三四五六七八九十\d]+[\s·:：_-]*(.*)$/); return m ? m[1] : ''; };
  /* 案例 1：国风神话（自己的片子）。展示 → 拆解 → 制作步骤 1/2/3 */
  const C1 = (f) => `assets/case1/${f}`;
  const C1T = '案例 1：<em>国风神话</em>';
  add('e', '案例 1', { title: C1T, sub: '先完整看一遍：25 秒，5 个镜头', viz: 'cshow', opts: { video: C1('film.mp4'), poster: C1('shot_2.5.jpg'),
      meta: [['25', '秒'], ['5', '个镜头'], ['5', '秒一个镜头']],
      shots: [{ t: 0, name: '天宫', line: '上古神话 · 天地有灵', img: C1('shot_2.5.jpg') }, { t: 5.2, name: '伏羲', line: '伏羲一画开天地', img: C1('fuxi.jpg') },
        { t: 10.07, name: '女娲', line: '女娲炼石补苍穹', img: C1('shot_12.6.jpg') }, { t: 15.13, name: '神农', line: '神农尝草播嘉谷', img: C1('shot_17.6.jpg') },
        { t: 20.33, name: '敦煌飞天', line: '人间从此有春风', img: C1('shot_22.8.jpg') }] },
    notes: ''});
  add('e', '案例 1', { title: C1T, sub: '拆开看：好看在哪', viz: 'cbreak', opts: { items: [
      { t: '一个镜头<em>只讲一个神</em>', d: '一句吟诵配一个镜头，5 秒一切，节奏很稳', img: C1('shot_12.6.jpg') },
      { t: '像<em>电影剧照</em>，不像游戏图', d: '真皮肤、真丝绸，不要插画和游戏海报', img: C1('fuxi.jpg'), pos: '70% 30%' },
      { t: '光在人物<em>身后</em>', d: '太阳放在背后，给人勾一圈亮边', img: C1('shot_17.6.jpg') },
      { t: '镜头放低，<em>往上拍</em>', d: '人站在高处，看起来更高大', img: C1('shot_7.6.jpg') },
      { t: '镜头只做<em>一件事</em>', d: '极慢地推进或升起，不乱晃', img: C1('shot_2.5.jpg') },
      { t: '画面里<em>一直有东西在动</em>', d: '飘带、衣袖、云，至少一样在飘', img: C1('shot_22.8.jpg') }] },
    notes: ''});
  const C1N = ['写提示词出图', '看图倒推', '让图动起来'];
  add('e', '案例 1', { title: C1T, sub: '第 1 步：按格子写提示词，出一张图', viz: 'cstep', opts: { nav: C1N, n: 1, img: C1('fuxi.jpg'), cap: '出来的图：伏羲', label: '生图提示词',
      prompt: `【构图】16:9 横构图，低机位仰拍，全身人物，站在画面中间，头顶离画面上沿留出一点空间，人物占画面约四分之2；左侧留出天空和太阳光晕。
【人物】伏羲。一位三十多岁的东方男子，像古装电影的男主角，俊朗出尘，五官立体，剑眉，眼神深远平静，留修整的短须。身体侧向画面左侧，眼睛微闭，神情从容悲悯。乌黑长发半束，被风吹起。
【服饰】头戴小巧的金丝发冠。身穿月白与淡紫层叠的真丝宽袖长袍，衣缘有精细的金线八卦纹刺绣。一条极长的青碧色半透明飘带绕在身后，在空中蜿蜒飘舞。
【动作】右手垂在身侧，掌心向下，指尖有一点淡金色的光
【场景】远处是层层叠叠的云海和 淡淡的远山。天空中有大团层次丰富的积云。
【光线】太阳低垂在画面左侧，被薄云柔化成一大团暖白光晕；人物被侧逆光勾出一圈亮边，脸部被柔光照亮，是画面里最清楚、最暖的地方。
【色彩】整体是柔和的莫兰迪色：米白、暖灰、淡紫、灰青，低饱和但明亮通透。人物服饰稍浓一点：淡紫、月白、青碧、金。
【风格】真人实拍电影剧照质感，高级古装电影的服化道，真实的皮肤和真丝面料，浅景深，空气中有薄雾。
【不要】不要巨人，不要过曝，不要高饱和，不要乌云压顶，不要 CG 原画脸，不要游戏海报风，不要插画，不要任何文字。` },
    notes: ''});
  add('e', '案例 1', { title: C1T, sub: '第 2 步：反过来，看到喜欢的图，倒推它是怎么写的', viz: 'cstep', opts: { nav: C1N, n: 2, img: C1('feitian.jpg'), cap: '参考图：敦煌飞天',
      askTitle: '看图，按这几块拆', ask: [['构图', '横的还是竖的？镜头从哪儿拍？人占多大？'], ['人物', '是谁？什么样子、什么神情？'], ['服饰', '穿什么、戴什么？什么料子？'],
        ['动作', '手在做什么？'], ['场景', '远处有什么？近处有什么？'], ['光线', '光从哪来？哪里最亮？'], ['色彩', '主要是哪几种颜色？浓还是淡？'],
        ['风格', '像照片、像电影，还是像画？'], ['不要', '哪些是你不想要的？']] },
    notes: ''});
  add('e', '案例 1', { title: C1T, sub: '第 3 步：图放进去，只写"怎么动"', viz: 'cstep', opts: { nav: C1N, n: 3, video: C1('fuxi.mp4'), img: C1('fuxi.jpg'), cap: '出来的视频：伏羲（点画面播放，有声音）', label: '生视频提示词',
      prompt: `【全局】电影级画面，柔和的侧逆光，空气中有细微光尘；全程所有元素持续缓慢流动，没有静止画面；不要背景音乐，只保留自然环境声。
【运镜】镜头从低处极缓慢地上升，同时缓缓向前推进，前景的岩石边缘慢慢沉出画面，身后的云海逐渐展开。
【人物动作】前 3 秒人物静立远望；第 4 秒缓缓抬起右手向前伸出，掌心向上，指尖亮起一点淡金色的光；最后 2 秒目光缓缓转向镜头。
【环境动态】青碧飘带像流动的轻纱一样在身后盘旋；一束天光缓缓从左向右游走，扫过人物的衣袍；云海缓慢翻涌。
【声音】高空的风声，衣袍和飘带的簌簌声，远处低沉的回响。
【稳定】人物不说话，嘴唇闭合；脸、五官、手指保持稳定，不要变形；岩石结构不变；不要新增人物或物体；不要切镜头。` },
    notes: ''});
  /* 案例 2 / 3：用 skill 带着做。每个案例三页：先看成片 → 下载素材（kit1，素材在 案例资料/）→ 照着做（cflow） */
  const KF = (i, pre) => { const k = KT[i] || {}; const f = [].concat(k.files || [], k.images || []).find(x => String(x.name).indexOf(pre) === 0); return f ? { name: f.name, src: f.src } : null; };
  const KX = (i, pre) => { const t = ((KT[i] || {}).texts || []).find(x => String(x.name).indexOf(pre) === 0); return t ? String(t.text).trim() : ''; };
  const stepSkill = (i) => ({ t: '装上 skill', d: ['点下面的「下载」，拿到「AI视频制作包skill」压缩包，双击解压', '打开解压出来的文件夹：Mac 双击「安装_Mac.command」，Windows 双击「安装_Windows.bat」（Mac 拦住不让开，就右键它 → 打开）', '把 Codex 完全退出再打开，输入 /skills，列表里能看到 aigc-video-kit 就装好了'],
    dl: KF(i, 'AI视频制作包skill'), tip: '已经装过的同学跳过这一步。' });
  const stepWeb = (i, file, extra) => ({ t: '照网页一节一节做', d: [`双击打开 Codex 给的网页（${file}），从上往下做：开始前 → 人物 → 场景 → 道具 → 音频 → 分镜`, '「开始前」：把列出来的素材名，一个个建成画布上的图片节点；改名时点「复制名字」再粘贴，一个字都不能差',
      '人物、场景、道具：点「复制」，到 LibTV 的生图节点里粘贴、生成；音频：新建一个音频节点，整段贴进去，配音和配乐一次出来',
      '分镜：每一镜新建一个视频节点 → 选「参考图生视频」→ 接上卡片上列出的 @素材 → 粘贴提示词 → 时长按卡片上的秒数'].concat(extra || []),
    tip: '复制过的框会变绿，关掉再打开也记得做到哪了。' });
  const stepJoin = { t: '拼起来、做封面', d: ['按镜号把视频排好，音频铺在最下面（音频里已经带了配乐，不用再加音乐）', '对照网页最后的「出片前检查」看一遍，哪一镜不对，就回到那张卡片重新生成', '最后复制网页里的封面提示词，出一张封面'] };
  const stepHelp = (i, sample) => ({ t: '跟不上怎么办', d: ['Codex 没出网页，或者出的不对：直接下载下面的「成品样例」网页，照着它一格一格复制，一样能做出片子', '想改哪一句、哪一镜：直接告诉 Codex，它会在同一个网页里多出一版，顶部能切回旧版，不会丢', '某一镜生成失败：先重抽一次或换个模型；还不行，就把这一镜的动作写简单一点再试'],
    dl: KF(i, sample) });

  /* ---------- 案例 2：藏在玉里的词语（科普型） ---------- */
  const C2 = (f) => `assets/case2/${f}`;
  const C2T = '案例 2：<em>藏在玉里的词语</em>';
  add('e', '案例 2', { title: C2T, sub: '先完整看一遍：2 分钟，跟着一块石头捡起七个词', viz: 'cshow', opts: { vertical: true, video: 'assets/media/own/yu.mp4', poster: C2('ch0.jpg'),
      meta: [['131', '秒'], ['13', '个镜头'], ['7', '个词']],
      shots: [{ t: 0, name: '钩子', line: '"王"字旁，其实是"玉"', img: C2('ch0.jpg') }, { t: 12.9, name: '铺垫', line: '卞和抱着一块没人信的石头', img: C2('ch1.jpg') },
        { t: 22.5, name: '理', line: '顺着纹路剖开 → 道理、整理', img: C2('ch2.jpg') }, { t: 32.5, name: '切磋琢磨', line: '四道功夫 → 玉不琢，不成器', img: C2('ch3.jpg') },
        { t: 53.4, name: '班', line: '一块玉分两半 → 班级、航班', img: C2('ch4.jpg') }, { t: 65.5, name: '玲珑', line: '玉佩相碰的那一声', img: C2('ch5.jpg') },
        { t: 85.2, name: '瑕 · 完璧归赵', line: '蔺相如靠一个"瑕"字救回和氏璧', img: C2('ch6.jpg') }, { t: 114.8, name: '收束', line: '说的不只是玉，是人怎么成器', img: C2('ch7.jpg') }] },
    notes: ''});
  add('e', '案例 2', { title: C2T, sub: '第 0 步：先把要用的东西下载好', viz: 'kit1', opts: { only: 1 },
    notes: ''});
  add('e', '案例 2', { title: C2T, sub: '照着做：一步一步来，跟不上就看最后一步', viz: 'cflow', opts: { steps: [
      stepSkill(1),
      { t: '把大冰的照片放上画布', d: ['在 LibTV 新建一个画布', '新建一个图片节点，上传「大冰原始照片_1」（正面半身那张）', '把这个节点的名字改成「大冰原始照片」，一个字都不能差'],
        dl: KF(1, '大冰原始照片_1'), copy: { label: '节点名（复制后粘贴）', text: '大冰原始照片' } },
      { t: '练一次图生图：出定妆照', d: ['新建一个生图节点，把「大冰原始照片」接进去当参考图', '复制下面的提示词，粘贴进去，生成', '出来几张，挑一张最像的'],
        copy: { label: '大冰定妆照提示词', text: KX(1, '①') }, tip: '这一步是练手：玉这条片子里大冰穿战国古装，skill 生成的网页会再给一条古装定妆提示词，到时照网页做。参考图里的雪山、红椅子、吉他都写进了【不要】——定妆照只定人，环境留到分镜再加。' },
      { t: '对 Codex 说第一句话', d: ['打开 Codex，新建一个对话', '复制下面这句话发过去', '它会问三轮，每轮回一个数字就行：题材 → 故事 → 角色；拿不准就选标了（推荐）的那个', '问完它直接给你一个网页文件：藏在玉里的词语_制作包.html'],
        copy: { label: '发给 Codex', text: KX(1, '③') } },
      stepWeb(1, '藏在玉里的词语_制作包.html'),
      stepJoin,
      stepHelp(1, '成品样例') ] },
    notes: ''});

  /* ---------- 案例 3：大冰的小屋专访（专访型） ---------- */
  const C3 = (f) => `assets/case3/${f}`;
  const C3T = '案例 3：<em>大冰的小屋专访</em>';
  add('e', '案例 3', { title: C3T, sub: '先完整看一遍：大冰在小屋里，向挂账最久的李白收账', viz: 'cshow', opts: { video: C3('film.mp4'), poster: C3('poster.jpg'),
      meta: [['133', '秒'], ['22', '条视频'], ['3', '层反转']],
      shots: [{ t: 0, name: '冷开场', line: '这叫豪迈 / 这叫欠钱', img: C3('ch0.jpg') }, { t: 10.6, name: '开场', line: '欢迎来到小屋专访', img: C3('ch1.jpg') },
        { t: 21.8, name: '第一层 · 马', line: '主人何为言少钱', img: C3('ch2.jpg') }, { t: 57.8, name: '第二层 · 汪伦', line: '桃花潭水深千尺，深的是账', img: C3('ch3.jpg') },
        { t: 89, name: '第三层 · 反转', line: '一千年广告费，店归了李白', img: C3('ch4.jpg') }, { t: 109.2, name: '打八折', line: '以后你来喝酒，给你打八折', img: C3('ch5.jpg') },
        { t: 114.9, name: '温情', line: '失意的时候，总得有个地方坐一坐', img: C3('ch6.jpg') }, { t: 126.8, name: '彩蛋', line: '记汪伦账上', img: C3('ch7.jpg') }] },
    notes: ''});
  /* 案例 3 的「第 0 步 下载」页：2026-12-03 按要求去掉（原第 49 页），要恢复把 window.SHOW_KIT3 设成 true；下载都在「照着做」每一步里 */
  if (window.SHOW_KIT3) add('e', '案例 3', { title: C3T, sub: '第 0 步：先把要用的东西下载好', viz: 'kit1', opts: { only: 2 },
    notes: ''});
  add('e', '案例 3', { title: C3T, sub: '照着做：一步一步来，跟不上就看最后一步', viz: 'cflow', opts: { steps: [
      stepSkill(2),
      { t: '把照片和 logo 放上画布', d: ['在 LibTV 新建一个画布', '新建图片节点，上传「大冰原始照片_1」，名字改成「大冰原始照片」', '再新建一个图片节点，上传「大冰小屋logo」，名字改成「小屋logo」'],
        dl: [KF(2, '大冰原始照片_1'), KF(2, '大冰小屋logo')], copy: [{ label: '节点名 1', text: '大冰原始照片' }, { label: '节点名 2', text: '小屋logo' }] },
      { t: '图生图：出大冰定妆照', d: ['新建一个生图节点，把「大冰原始照片」接进去当参考图', '复制下面的提示词，粘贴进去，生成', '挑一张最像的，名字改成「大冰定妆」'],
        copy: { label: '大冰定妆照提示词', text: KX(2, '①') }, tip: '这条片子里大冰就穿他平时这身，所以这张定妆照后面直接用。' },
      { t: '出三视图', d: ['再新建一个生图节点，接上「大冰定妆」', '复制下面的提示词，生成', '名字改成「大冰」——后面分镜里写的 @大冰 就是这一张'],
        copy: { label: '三视图提示词', text: KX(2, '②') } },
      { t: '对 Codex 说第一句话', d: ['打开 Codex，新建一个对话，复制下面这句话发过去', '第一轮它给几个嘉宾（李白、苏轼、潘金莲……），回数字选一个', '第二轮选故事方案，第三轮确认角色；拿不准就选标了（推荐）的', '问完它直接给你一个网页文件：片名_制作包.html'],
        copy: { label: '发给 Codex', text: KX(2, '③') } },
      stepWeb(2, '片名_制作包.html', ['专访的分镜一条视频里会切好几个镜头：视频节点选支持多镜头的模型；选不到就把每个镜头单独生成 5 秒，剪的时候截短']),
      stepJoin,
      stepHelp(2, '成品样例') ] },
    notes: ''});
  window.PAGES = P;
})();

/* 部署版：备注全部清空 */
window.PAGES.forEach(function (x) { x.notes = ''; });
