/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Page {
  HOME = 'home',                               // 1. 首页
  AI_RECOMMEND = 'ai_recommend',               // 2. AI智选推荐
  PERSONAL_PATH = 'personal_path',             // 3. 个性化学习路径
  COURSE_LIST = 'course_list',                 // 4. 学习课程列表
  COURSE_DETAIL = 'course_detail',             // 5. 课程详情
  RESEARCH_LIST = 'research_list',             // 6. 研学项目列表
  RESEARCH_OUTCOME = 'research_outcome',       // 7. 研学成果
  TOUR_MAP = 'tour_map',                       // 8. 文旅导览
  CHECK_IN = 'check_in',                       // 9. 打卡任务
  CONFIRM_ORDER = 'confirm_order',             // 10. 确认订单
  RESEARCH_DETAIL = 'research_detail',         // 11. 研学项目详情
  CONFIRM_SIGNUP = 'confirm_signup',           // 12. 确认报名
  PRE_TRAVEL_PREP = 'pre_travel_prep',         // 13. 行前准备
  AI_TOUR_EXPLAIN = 'ai_tour_explain',         // 14. AI导览讲解
  RESEARCH_CIRCLE = 'research_circle',         // 15. 研学圈
  GOODS_DETAIL = 'goods_detail',               // 16. 商品详情
  PAY_SUCCESS = 'pay_success',                 // 17. 支付成功
  MEMORIAL_CARD = 'memorial_card',             // 18. 联名纪念卡
  MY_PROFILE = 'my_profile',                   // 19. 我的
  GROWTH_REPORT = 'growth_report',             // 20. 成长报告
}

export interface UserState {
  name: string;
  level: number;
  points: number;
  completedChapters: number;
  totalChapters: number;
  checkInDays: number;
  stampsCount: number;
  purchasedGoodsCount: number;
  completedLabsCount: number;
}

export interface Course {
  id: string;
  title: string;
  tag: string;
  desc: string;
  progress: number;
}

export interface ResearchProject {
  id: string;
  title: string;
  tags: string[];
  desc: string;
  time: string;
  location: string;
  price: number;
  mentor: string;
  slotsLeft: number;
  slotsTotal: number;
}

export interface Goods {
  id: string;
  name: string;
  price: number;
  img: string;
  desc: string;
  rating: number;
  sales: number;
}
