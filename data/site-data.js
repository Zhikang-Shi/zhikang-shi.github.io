/*
 * Homepage content / 主页内容
 *
 * Edit the text here, save, then refresh index.html. No build step.
 * 修改本文件并保存，刷新 index.html 即可预览。双语字段使用 { en, zh }。
 * profile.bio accepts **bold**. Use a blank line to start a new paragraph.
 * 在 profile.bio 中编辑个人简介，**文字** 会加粗，两个换行符可另起一段。
 *
 * Avatar / 头像：把照片放入 assets/avatar/，再将 profile.avatar 改为
 * "assets/avatar/photo.jpg". Paths are relative to index.html.
 * 留空或照片加载失败时自动显示 ZS 场景图。文件名请注意大小写。
 *
 * Links / 链接：把完整个人主页地址粘贴到 profile.links.googleScholar、
 * orcid 或 twitter 的引号中。cvPdf 也可填站内 PDF 路径，如 "assets/cv.pdf"。
 * Empty strings hide the corresponding buttons.
 *
 * New paper / 新增论文：复制 publications 中的一个完整对象，粘贴到数组开头。
 * Update title, authors, arxivId, year, venue, tags, teaser, summary, links
 * and citationKey. BibTeX is generated from those bibliographic fields.
 * 新缩略图放在 assets/papers/。不需要的 role 或链接可删除。标签自动进入筛选栏。
 * 英文姓名按发表顺序填写，也支持 { en, zh } 形式。BibTeX 采用英文姓名。
 * For links.video, an .mp4 or .webm in assets/videos/ opens in the page's player.
 * 外部视频页面（如 INHerit-SG 的 #teaser-video）作为普通链接打开。
 *
 * Optional sections / 可选栏目：honors 和 services 接受形如
 * { date: "YYYY.MM", title: { en: "...", zh: "..." } } 的条目。
 * Leave empty arrays to hide these sections. News supports an optional URL.
 */
window.SITE_DATA = {
  profile: {
    name: { en: "Zhikang Shi", zh: "史志康" },
    university: { en: "Nanjing University", zh: "南京大学" },
    role: { en: "Ph.D. Student in Electronic Information", zh: "直博生（电子信息专业）" },
    affiliation: {
      en: "School of Intelligence Science and Technology, Nanjing University",
      zh: "南京大学 智能科学与技术学院"
    },
    location: { en: "Nanjing / Suzhou, China", zh: "中国 · 南京 / 苏州" },
    email: "zhikangshi75@gmail.com",
    avatar: "assets/avatar/photo.jpg",
    links: {
      github: "https://github.com/Zhikang-Shi",
      googleScholar: "", // Paste Google Scholar profile URL / 谷歌学术主页
      orcid: "",         // Paste ORCID profile URL / ORCID 主页
      cvPdf: "",         // Paste PDF URL or relative path / 简历 PDF 地址
      twitter: ""        // Paste Twitter/X profile URL / 社交主页
    },
    bio: {
      en: "I’m a first-year direct-track Ph.D. student in Electronic Information at Nanjing University’s School of Intelligence Science and Technology (2026–present), where I earned my B.S. in Intelligence Science and Technology (2022–2026).\n\nMy research focuses on **Vision-and-Language Navigation (VLN)** and **3D Scene Graphs (3DSG)**. I aim to build embodied agents that can maintain persistent spatial-semantic memory, reason across episodes, and perform complex retrieval in 3D environments.",
      zh: "史志康目前是南京大学智能科学与技术学院电子信息专业直博一年级学生（2026 年入学），此前于 2022–2026 年在南京大学智能科学与技术专业获本科学位。\n\n主要研究方向为**视觉语言导航（Vision-and-Language Navigation, VLN）**与**三维场景图（3D Scene Graphs, 3DSG）**，致力于构建具备长程空间语义记忆、跨回合推理与复杂三维场景检索能力的具身智能体。"
    }
  },
  interests: [
    {
      icon: "route",
      title: { en: "Vision-and-Language Navigation (VLN)", zh: "视觉语言导航" },
      description: { en: "Studying how embodied agents follow language instructions and reuse memory across navigation episodes.", zh: "研究具身智能体如何跟随语言指令，并在不同导航回合间复用记忆。" }
    },
    {
      icon: "layers",
      title: { en: "3D Scene Graphs (3DSG)", zh: "三维场景图" },
      description: { en: "Representing objects, regions, and their spatial relations for complex retrieval in 3D scenes.", zh: "对物体、区域及其空间关系进行建模，支持三维场景中的复杂检索。" }
    },
    {
      icon: "graph",
      title: { en: "Embodied Memory & Spatial Reasoning", zh: "具身记忆与空间推理" },
      description: { en: "Building persistent spatial-semantic memory so agents can reason from earlier observations.", zh: "构建持久的空间语义记忆，使智能体能基于以往的观测进行推理。" }
    }
  ],
  publications: [
    {
      title: "Mem-X: A Memory-Dependent Cross-Episode Benchmark for Vision-and-Language Navigation",
      authors: ["Zhikang Shi", "Yuk Tung Samuel Fang", "Hongyu Ding", "Zixuan Chen", "Yujin Wang", "Junhui Guo", "You Wu", "Jieqi Shi", "Jing Huo", "Yang Gao"],
      role: { en: "First Author", zh: "第一作者" },
      year: 2026, arxivId: "2611.27166", citationKey: "shi2026memx",
      venue: { en: "arXiv Preprint (arXiv:2611.27166), 2026 · Under Review", zh: "arXiv 预印本 (arXiv:2611.27166), 2026 · 在投" },
      tags: ["VLN", "Embodied Memory", "Benchmark"],
      teaser: "assets/papers/mem-x.png",
      summary: {
        en: "Introduces a session-based benchmark (2,071 episodes across 710 sessions in 34 scenes, including 1,204 strictly memory-dependent episodes across 3 evaluation levels) together with the modular MemBridge baseline to evaluate true cross-episode memory reuse in VLN agents.",
        zh: "提出面向跨回合记忆依赖的视觉语言导航基准（涵盖 34 个场景、710 个会话共 2,071 个回合，含三个难度层级）及模块化基线框架 MemBridge，系统评估导航智能体的跨回合空间记忆复用能力。"
      },
      links: {
        arxiv: "https://arxiv.org/abs/2611.27166",
        pdf: "https://arxiv.org/pdf/2611.27166",
        code: "https://github.com/Zhikang-Shi/Mem-X",
        dataset: "https://huggingface.co/datasets/KangThomas/Mem-X/tree/main",
        video: "assets/videos/mem-x.mp4"
      }
    },
    {
      title: "INHerit-SG: Incremental Hierarchical Semantic Scene Graphs for Complex Embodied Retrieval",
      authors: ["Yuk-Tung Samuel Fang", "Zhikang Shi", "Jiabin Qiu", "Zixuan Chen", "Jieqi Shi", "Hao Xu", "Jing Huo", "Yang Gao"],
      year: 2026, arxivId: "2602.12971", citationKey: "fang2026inheritsg",
      venue: { en: "arXiv Preprint (arXiv:2602.12971), 2026 · Under Review", zh: "arXiv 预印本 (arXiv:2602.12971), 2026 · 在投" },
      tags: ["3D Scene Graph", "Embodied Retrieval", "Benchmark"],
      teaser: "assets/papers/inherit-sg.png",
      summary: {
        en: "Proposes an asynchronous dual-stream framework that incrementally maintains a Floor–Room–Area–Object hierarchical semantic scene graph for complex embodied retrieval with negations and chained spatial constraints, alongside the HM3DSem-SQR benchmark.",
        zh: "提出异步双流增量式层次化语义三维场景图框架（楼层–房间–区域–物体四级结构）及 HM3DSem-SQR 基准，支持包含属性约束、逻辑否定与链式空间关系的复杂具身目标检索。"
      },
      links: {
        arxiv: "https://arxiv.org/abs/2602.12971",
        pdf: "https://arxiv.org/pdf/2602.12971",
        project: "https://fangyuktung.github.io/INHeritSG.github.io/",
        code: "https://github.com/NJU-R-L-Group-Embodied-Lab/INHerit-SG",
        video: "https://fangyuktung.github.io/INHeritSG.github.io/#teaser-video"
      }
    }
  ],
  education: [
    {
      date: { en: "2026.09 – Present", zh: "2026.09 – 至今" },
      institution: { en: "Nanjing University", zh: "南京大学" },
      degree: { en: "Ph.D. Student in Electronic Information (Direct Ph.D.)", zh: "电子信息专业，直博生" },
      school: { en: "School of Intelligence Science and Technology", zh: "智能科学与技术学院" }
    },
    {
      date: "2022.09 – 2026.06",
      institution: { en: "Nanjing University", zh: "南京大学" },
      degree: { en: "B.S. in Intelligence Science and Technology", zh: "智能科学与技术专业，工学学士（本科）" },
      school: { en: "School of Intelligence Science and Technology", zh: "智能科学与技术学院" }
    }
  ],
  news: [
    { date: "2026.11", title: { en: "Released **Mem-X**, a memory-dependent cross-episode VLN benchmark, on arXiv.", zh: "在 arXiv 发布跨回合记忆依赖视觉语言导航基准 **Mem-X**。" }, label: "arXiv:2611.27166", url: "https://arxiv.org/abs/2611.27166" },
    { date: "2026.09", title: { en: "Started Ph.D. study at the School of Intelligence Science and Technology, Nanjing University.", zh: "在南京大学智能科学与技术学院开始直博学习。" } },
    { date: "2026.06", title: { en: "Received a B.S. in Intelligence Science and Technology from Nanjing University.", zh: "获南京大学智能科学与技术专业本科学位。" } },
    { date: "2026.02", title: { en: "Released **INHerit-SG**, incremental hierarchical semantic scene graphs for complex embodied retrieval, on arXiv.", zh: "在 arXiv 发布面向复杂具身检索的增量式层次化语义场景图 **INHerit-SG**。" }, label: "arXiv:2602.12971", url: "https://arxiv.org/abs/2602.12971" }
  ],
  honors: [],
  services: []
};
