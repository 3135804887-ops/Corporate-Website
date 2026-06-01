import {
  BarChart3,
  BookOpenCheck,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Code2,
  FileText,
  Handshake,
  Layers3,
  MessageSquareText,
  PanelsTopLeft,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Store,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type IconContent = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export const navItems = [
  { label: "服务范围", href: "#services" },
  { label: "适合客户", href: "#clients" },
  { label: "合作流程", href: "#process" },
  { label: "预算参考", href: "#pricing" },
  { label: "常见问题", href: "#faq" },
];

export const hero = {
  eyebrow: "面向小企业、工作室和个人品牌",
  title: "先把业务流程讲清楚，再把软件稳稳做出来",
  description:
    "清序软件服务工作室提供官网、小程序、后台系统和流程自动化开发。我们从需求梳理开始，把模糊想法整理成功能清单、交付范围和阶段计划，适合从第一个项目开始逐步完善。",
  primaryCta: "预约一次需求梳理",
  secondaryCta: "查看服务范围",
  notes: ["不承诺万能，只承诺清楚沟通和稳定交付", "源码、部署和维护说明可按约定交付"],
};

export const trustSignals: IconContent[] = [
  {
    icon: ClipboardList,
    title: "需求先行",
    text: "先确认业务流程、使用角色和交付边界，再讨论开发方式和报价。",
  },
  {
    icon: Layers3,
    title: "分阶段交付",
    text: "把项目拆成原型、开发、验收、上线和维护，减少一次性投入的不确定性。",
  },
  {
    icon: BookOpenCheck,
    title: "交接清楚",
    text: "可提供源码、部署记录、账号清单和维护说明，方便后续接手和迭代。",
  },
];

export const services = [
  {
    icon: PanelsTopLeft,
    title: "官网与品牌网站",
    fit: "适合需要清楚展示服务、案例、价格范围和联系方式的商家或个人品牌。",
    deliverables: ["页面结构与文案梳理", "响应式网页开发", "基础 SEO 与表单接入"],
    clarify: "会先确认页面数量、内容素材、是否需要多语言、是否需要后台更新。",
  },
  {
    icon: CalendarCheck,
    title: "预约、订单与会员小程序",
    fit: "适合培训、门店、服务预约、活动报名、会员管理等需要线上流程的业务。",
    deliverables: ["用户端页面", "订单或预约流程", "基础管理后台"],
    clarify: "会先确认角色权限、支付方式、通知方式、退款和异常流程。",
  },
  {
    icon: BarChart3,
    title: "内部管理后台",
    fit: "适合仍依赖 Excel、微信群、手工登记的团队，把重复记录整理成可查询流程。",
    deliverables: ["数据表设计", "录入与查询页面", "权限和统计视图"],
    clarify: "会先确认数据来源、审批流程、导入导出格式和人员权限。",
  },
  {
    icon: ServerCog,
    title: "自动化与 AI 工具",
    fit: "适合文档处理、知识库问答、客服初筛、表格整理等重复但有明确规则的场景。",
    deliverables: ["流程拆解", "工具接入", "可维护的使用说明"],
    clarify: "会先确认数据安全边界、人工复核节点、成本上限和失败处理方式。",
  },
];

export const suitableClients: IconContent[] = [
  {
    icon: Store,
    title: "业务已经在线下跑通",
    text: "你知道客户是谁、服务怎么交付，只是缺少一个清楚的线上入口或管理工具。",
  },
  {
    icon: MessageSquareText,
    title: "需求还没完全想清楚",
    text: "可以先做需求梳理，把想法、流程、页面和预算拆出来，再判断是否值得开发。",
  },
  {
    icon: Wrench,
    title: "想从小项目开始",
    text: "先做官网、表单、预约或一个小后台，等业务确认后再逐步增加功能。",
  },
  {
    icon: Handshake,
    title: "重视长期维护",
    text: "上线不是结束，后续修改、备份、账号交接和异常处理都需要提前说清楚。",
  },
];

export const cases = [
  {
    label: "模拟案例",
    title: "本地课程工作室预约小程序",
    problem: "学员预约和请假都在微信里沟通，老师需要反复查聊天记录。",
    approach: "先梳理课程、老师、课时、请假和补课规则，再做学员端预约和后台确认。",
    output: "可交付预约流程、基础后台、通知配置说明和后续课时统计迭代清单。",
  },
  {
    label: "示例场景",
    title: "传统门店库存与销售记录后台",
    problem: "库存记录分散在 Excel 和纸质单据，月底统计耗时且容易漏项。",
    approach: "先确认商品、入库、出库、盘点和导出规则，第一阶段只做高频记录。",
    output: "可交付录入后台、查询筛选、Excel 导入导出和部署维护说明。",
  },
  {
    label: "Demo project",
    title: "个人品牌服务官网",
    problem: "客户只能从朋友圈了解服务，报价范围、服务边界和合作步骤不清楚。",
    approach: "先整理服务分类、适合对象、交付内容和常见问题，再设计移动端优先页面。",
    output: "可交付官网页面、联系表单、基础 SEO 配置和内容更新建议。",
  },
];

export const process = [
  {
    title: "需求梳理",
    text: "了解业务背景、目标用户、现有流程和最担心的问题，整理初步功能清单。",
  },
  {
    title: "范围确认",
    text: "明确本阶段做什么、不做什么、验收标准是什么，并给出预算参考。",
  },
  {
    title: "原型与内容",
    text: "用页面结构、流程图或简单原型确认体验，避免开发后才发现方向不对。",
  },
  {
    title: "开发与阶段演示",
    text: "按模块推进，阶段性演示可运行页面，及时调整细节但控制范围变化。",
  },
  {
    title: "上线与维护",
    text: "完成部署、账号交接、维护说明和后续迭代建议，让项目能继续被使用。",
  },
];

export const pricing = [
  {
    title: "需求梳理与方案整理",
    range: "¥1,000 - ¥3,000 起",
    detail: "适合需求还不清楚、想先确认功能清单和预算边界的项目。",
  },
  {
    title: "官网 / 品牌网站",
    range: "¥5,000 - ¥20,000 起",
    detail: "受页面数量、文案深度、设计要求、表单和后台更新需求影响。",
  },
  {
    title: "小程序 / 后台系统",
    range: "¥20,000 起按范围评估",
    detail: "受角色权限、业务流程、支付通知、数据导入导出和维护要求影响。",
  },
];

export const faq = [
  {
    question: "需求还没想清楚，可以先聊吗？",
    answer:
      "可以。更建议先做一次需求梳理，把业务目标、用户角色、流程和预算范围说清楚，再判断是否进入开发。",
  },
  {
    question: "报价为什么不能一开始就固定？",
    answer:
      "软件价格主要取决于功能范围、页面数量、数据结构、第三方接入和维护责任。先确认范围，报价才对双方公平。",
  },
  {
    question: "后期修改和维护怎么算？",
    answer:
      "小修改、功能新增、故障处理和服务器维护会分开说明。项目上线前会确认维护周期、响应方式和不包含的事项。",
  },
  {
    question: "源码和部署资料能交付吗？",
    answer:
      "可以按项目约定交付源码、部署说明、账号清单和维护记录。涉及第三方账号时，会提前说明归属和管理方式。",
  },
  {
    question: "能不能先做一个很小的版本？",
    answer:
      "可以，而且很多项目都适合这样开始。先做最关键的入口或流程，确认能被真实使用，再决定下一阶段投入。",
  },
];

export const footerLinks = [
  { label: "服务范围", href: "#services" },
  { label: "合作流程", href: "#process" },
  { label: "预算参考", href: "#pricing" },
  { label: "准备沟通信息", href: "#contact" },
];

export const contactChecklist = [
  { icon: FileText, text: "目前业务怎么运转" },
  { icon: CheckCircle2, text: "希望先解决哪个具体问题" },
  { icon: ShieldCheck, text: "预算范围和期望上线时间" },
  { icon: Code2, text: "是否已有域名、服务器或素材" },
  { icon: Sparkles, text: "后续是否需要维护和迭代" },
];
