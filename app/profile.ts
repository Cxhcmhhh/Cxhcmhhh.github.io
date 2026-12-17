export type ProfileLink = {
  label: string;
  href: string;
};

export type Education = {
  period: string;
  degree: string;
  school: string;
  institute?: string;
  detail?: string;
  current?: boolean;
};

export type PublicationLink = {
  label:
    | "Paper"
    | "arXiv"
    | "Code"
    | "Project Page"
    | "BibTeX"
    | "Slides";
  href: string;
};

export type Publication = {
  year: string;
  title: string;
  authors: string;
  venue: string;
  note?: string;
  links?: PublicationLink[];
};

export type ServiceGroup = {
  category: string;
  categoryEn: string;
  entries: {
    role: string;
    course?: string;
    organization?: string;
    years: string;
  }[];
};

/*
 * 这是整站唯一需要经常编辑的文件。
 * 请把方括号中的文字替换为真实信息，并在资料补全后把 isDraft 改为 false。
 * publications 与 services 下方都附有可复制的示例结构。
 */
export const profile = {
  isDraft: false,
  nameZh: "蔡鑫豪",
  nameEn: "Xinhao Cai",
  initials: "YN",
  photo: "profile.jpeg",
  email: "Email: xinhao DOT cai AT stu DOT pku DOT edu DOT cn",
  roleZh: "Ph.D. Student in Intelligent Science and Technology",
  roleEn: "Ph.D. Student in Intelligent Science and Technology",
  affiliationZh: "Wangxuan Institute of Computer Technology, Peking University",
  affiliationEn: "Wangxuan Institute of Computer Technology, Peking University",
  institutionUrl: "https://www.wict.pku.edu.cn/",
  bio: [
    "I am currently a Ph.D. student in Intelligent Science and Technology at the Wangxuan Institute of Computer Technology, Peking University, advised by Dr. Yang Liu. I received my B.S. degree in Computer Science and Technology from Peking University in 2025.",
    "My research interests include generative modeling, multimodal learning, and computer graphics, with a particular focus on multimodal-conditioned human motion generation.",
    "I am a reader of Dostoevsky, Joyce, and Faulkner, and I am also interested in modernist and postmodern literature, like the works of Thomas Pynchon and Don DeLillo.",
  ],
  links: [] as ProfileLink[],
  education: [
    {
      period: "2025 — Present",
      degree: "Ph.D. in Intelligent Science and Technology",
      school: "Peking University",
      institute: "WICT",
      detail: "",
      current: true,
    },
    {
      period: "2021 — 2025",

      degree: "B.S. in Computer Science and Technology",

      school: "Peking University",

      institute: "EECS",

      detail: "",

      current: false,
    },
  ] as Education[],
  publications: [
    {
      year: "2027",
      title: "From Motion Space to Perception Space: Rendering-Domain Reinforcement Learning for Text-to-Motion Generation",
      authors:
        "Xinhao Cai, Minghang Zheng, Xuanlin Ren, Qianqian Tang, Yang Liu",
      venue: "AAAI Conference on Artificial Intelligence (AAAI)",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2612.26893" },
        {
          label: "Project Page",
          href: "https://cxhcmhhh.github.io/FromMotionToPerceptionProject/",
        },
        { label: "Code", href: "https://github.com/oceanflowlab/MotionToPerception" },
        { label: "BibTeX", href: "bibtex/motiontoperception.bib" },
      ],
    },
    {
      year: "2027",
      title: "Beyond the Beat: Integrating Lyrics and Music for Emotion and Semantic Aware Dance Generation",
      authors:
        "Xinhao Cai, Minghang Zheng, Xin Jin, Song-Chun Zhu, Yang Liu",
      venue: "AAAI Conference on Artificial Intelligence (AAAI)",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2612.26953" },
        {
          label: "Project Page",
          href: "https://cxhcmhhh.github.io/BeyondTheBeatProject/",
        },
        { label: "Code", href: "https://github.com/oceanflowlab/BeyondTheBeat" },
        { label: "BibTeX", href: "bibtex/beyondthebeat.bib" },
      ],
    },
    {
      year: "2026",
      title: "Music-to-Dance Generation via Atomic Movements",
      authors:
        "Xinhao Cai, Yixuan Sun, Minghang Zheng, Qingchao Chen, Xin Jin, Song-Chun Zhu, Yang Liu",
      venue: "European Conference on Computer Vision (ECCV)",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2607.13978" },
        {
          label: "Project Page",
          href: "https://cxhcmhhh.github.io/AtomicDanceProject/",
        },
        { label: "Code", href: "https://github.com/oceanflowlab/AtomicDance" },
        { label: "BibTeX", href: "bibtex/atomicdance.bib" },
      ],
    },
    {
      year: "2025",
      title:
        "InteractMove: Text-Controlled Human-Object Interaction Generation in 3D Scenes with Movable Objects",
      authors: "Xinhao Cai, Minghang Zheng, Xin Jin, Yang Liu",
      venue: "ACM International Conference on Multimedia (ACM MM)",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2509.23612" },
        {
          label: "Project Page",
          href: "https://cxhcmhhh.github.io/InteractMoveProject/",
        },
        { label: "Code", href: "https://github.com/Cxhcmhhh/InteractMove" },
        { label: "BibTeX", href: "bibtex/interactmove.bib" },
      ],
    },
    {
      year: "2024",
      title:
        "Training-free Video Temporal Grounding using Large-scale Pre-trained Models",
      authors:
        "Minghang Zheng, Xinhao Cai, Qingchao Chen, Yuxin Peng, Yang Liu",
      venue: "European Conference on Computer Vision (ECCV)",
      links: [
        { label: "arXiv", href: "https://arxiv.org/abs/2408.16219" },
        {
          label: "Project Page",
          href: "https://minghangz.github.io/publication/tfvtg/",
        },
        { label: "Code", href: "https://github.com/minghangz/TFVTG" },
        { label: "BibTeX", href: "bibtex/tfvtg.bib" },
      ],
    },
  ] as Publication[],
  services: [
    // {
    //   category: "审稿服务",
    //   categoryEn: "Reviewing",
    //   entries: [
    //     {
    //       role: "Reviewer",
    //       organization: "会议或期刊名称",
    //       years: "2025–2026",
    //     },
    //   ],
    // },
    {
      category: "Teaching",

      entries: [
         {
           role: "TA for",
           course: "Introduction to Computer Systems",
           years: "2026 Fall",
         },
         {
           role: "TA for",
           course: "Multimodal Learning",
           years: "2026 Fall",
         },{
           role: "TA for",
           course: "Introduction to Computer Systems",
           years: "2025 Fall",
         },
         {
           role: "TA for",
           course: "Introduction to Computer Systems",
           years: "2024 Fall",
         },
         
       ],
    },
  ] as ServiceGroup[],
  footerLinks: [
    // Fill in your GitHub profile URL, for example: https://github.com/username
    { label: "GitHub", href: "https://github.com/Cxhcmhhh" },
  ] as ProfileLink[],
  lastUpdated: "2026.12",
};
