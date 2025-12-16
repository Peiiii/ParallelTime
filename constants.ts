
import { TimePoint } from './types';

export const TIMELINE_POINTS: TimePoint[] = [
  { year: -221, label: "公元前221", eraName: "秦灭六国" },
  { year: -44, label: "公元前44", eraName: "凯撒遇刺" },
  { year: 105, label: "公元105", eraName: "蔡伦造纸" },
  { year: 476, label: "公元476", eraName: "西罗马灭亡" },
  { year: 618, label: "公元618", eraName: "盛唐崛起" },
  { year: 751, label: "公元751", eraName: "怛罗斯之战" },
  { year: 1066, label: "公元1066", eraName: "诺曼征服" },
  { year: 1215, label: "公元1215", eraName: "大宪章" },
  { year: 1405, label: "公元1405", eraName: "郑和下西洋" },
  { year: 1453, label: "公元1453", eraName: "君士坦丁堡陷落" },
  { year: 1492, label: "公元1492", eraName: "哥伦布发现新大陆" },
  { year: 1582, label: "公元1582", eraName: "万历 / 伊丽莎白" },
  { year: 1776, label: "公元1776", eraName: "革命年代" },
  { year: 1840, label: "公元1840", eraName: "鸦片战争" },
  { year: 1911, label: "公元1911", eraName: "帝国的终结" },
  { year: 1945, label: "公元1945", eraName: "二战结束" },
  { year: 1969, label: "公元1969", eraName: "登月" },
  { year: 2008, label: "公元2008", eraName: "数字时代" },
];

export const INITIAL_DATA: Record<number, any> = {
  751: {
    year: 751,
    summary: "这一年，亚欧大陆的中心爆发了文明的碰撞，而远在重洋之外的美洲，玛雅文明正处于古典期的巅峰辉煌。",
    events: [
      {
        region: "唐帝国 (中国)",
        tag: "东亚",
        headline: "怛罗斯之战",
        description: "高仙芝率领的唐军与阿拔斯王朝（黑衣大食）在怛罗斯河畔遭遇。这不仅是两大帝国的军事交锋，更意外促成了造纸术的西传，改变了世界信息的传播方式。",
        culturalNote: "李白与杜甫的诗歌盛世",
        emoji: "⚔️",
        keywords: ["军事冲突", "造纸术西传"]
      },
      {
        region: "法兰克王国 (欧洲)",
        tag: "西欧",
        headline: "加洛林王朝建立",
        description: "矮子丕平在教皇支持下加冕为王，建立了加洛林王朝。这一事件巩固了教权与王权的联盟，为查理曼大帝统一西欧奠定了基础。",
        culturalNote: "修道院手抄本艺术兴起",
        emoji: "👑",
        keywords: ["王权更替", "教皇加冕"]
      },
      {
        region: "科潘城邦 (玛雅)",
        tag: "美洲",
        headline: "古典期巅峰",
        description: "在第十三任国王“十八兔”的治理后，科潘城邦处于艺术与建筑的鼎盛期。象形文字阶梯正在扩建，天文历法计算达到极高精度。",
        culturalNote: "神庙建筑与球赛祭祀",
        emoji: "🗿",
        keywords: ["玛雅艺术", "天文历法"]
      }
    ]
  }
};
