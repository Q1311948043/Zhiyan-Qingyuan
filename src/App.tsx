/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Page, UserState, Course, ResearchProject, Goods } from './types';
import { COURSES, RESEARCH_PROJECTS, GOODS_LIST } from './data';
import { TopMiniBar } from './components/TopMiniBar';
import { Fuziniu } from './components/Fuziniu';
import { WisdomAndLearning } from './components/WisdomAndLearning';
import { ResearchAndCircle } from './components/ResearchAndCircle';
import { TourAndTrade } from './components/TourAndTrade';

// Icons for parent view and tabs
import { 
  Home, BookOpen, Compass, ClipboardList, User, 
  Search, Sparkles, Award, ShoppingBag, 
  RotateCcw, ChevronRight, HelpCircle, Heart, Star, CheckCircle
} from 'lucide-react';

export default function App() {
  // Global State Machine Routing
  const [activePage, setActivePage] = useState<Page>(Page.HOME);

  // Global User Stats representing dynamic accomplishments
  const [user, setUser] = useState<UserState>({
    name: '林小智',
    level: 3,
    points: 860,
    completedChapters: 23,
    totalChapters: 81,
    checkInDays: 15,
    stampsCount: 3,
    purchasedGoodsCount: 1,
    completedLabsCount: 1
  });

  const [unlockedStamps, setUnlockedStamps] = useState<string[]>(['清源山门', '天湖', '南台岩']);

  // Shared active data pointers
  const [selectedCourse, setSelectedCourse] = useState<Course>(COURSES[0]);
  const [selectedProject, setSelectedProject] = useState<ResearchProject>(RESEARCH_PROJECTS[0]);
  const [selectedGoods, setSelectedGoods] = useState<Goods>(GOODS_LIST[2]); // Default老君岩扩香石

  // Notification micro toast queue
  const [toast, setToast] = useState<string | null>(null);

  const addToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast(null);
    }, 2800);
  };

  const addPoints = (pts: number, reason: string) => {
    setUser(prev => ({
      ...prev,
      points: prev.points + pts,
    }));
    addToast(`⭐ 获得 +${pts} 积分 (${reason})`);
  };

  const updateCourseProgress = (courseId: string, progress: number) => {
    // Simulated course updater
    addToast('📚 课程学习进度已自动同步归档');
  };

  const resetUserProgress = () => {
    setUser({
      name: '林小智',
      level: 3,
      points: 860,
      completedChapters: 23,
      totalChapters: 81,
      checkInDays: 15,
      stampsCount: 3,
      purchasedGoodsCount: 1,
      completedLabsCount: 1
    });
    setUnlockedStamps(['清源山门', '天湖', '南台岩']);
    addToast('🔄 进度已全部重置');
  };

  // Safe navigation handler that checks title constraints
  const handleNavigate = (targetPage: Page) => {
    setActivePage(targetPage);
  };

  // Helper mapping Page codes to Chinese screen headers
  const getPageTitle = (page: Page): string => {
    switch (page) {
      case Page.HOME: return '智研清源 · 研学大本营';
      case Page.AI_RECOMMEND: return 'AI 智选推荐路线';
      case Page.PERSONAL_PATH: return '我的专属 7 天学习路线';
      case Page.COURSE_LIST: return '学者课程微课大厅';
      case Page.COURSE_DETAIL: return '道德经微课精讲';
      case Page.RESEARCH_LIST: return '精选文博研学营队';
      case Page.RESEARCH_OUTCOME: return '我的研考成果汇报手记';
      case Page.TOUR_MAP: return '清源山三维导游图';
      case Page.CHECK_IN: return '扫码打卡 · 清源印章册';
      case Page.CONFIRM_ORDER: return '确认文商非遗订单';
      case Page.RESEARCH_DETAIL: return '研学营大纲及亮点';
      case Page.CONFIRM_SIGNUP: return '填写研考学员报名表';
      case Page.PRE_TRAVEL_PREP: return '我的行前准备及气象';
      case Page.AI_TOUR_EXPLAIN: return '研景 AI 语音智能解说';
      case Page.RESEARCH_CIRCLE: return '学者学术互动圈';
      case Page.GOODS_DETAIL: return '老君非遗美学艺术周边';
      case Page.PAY_SUCCESS: return '非遗周边支付成功';
      case Page.MEMORIAL_CARD: return '智研清源结业纪念卡';
      case Page.MY_PROFILE: return '学者国学大本营';
      case Page.GROWTH_REPORT: return '智能五维成长分析报告';
      default: return '智研清源';
    }
  };

  // Safe navigation back handler
  const handleBack = () => {
    if (activePage === Page.HOME) return;
    
    // Back navigation mapping
    if ([Page.AI_RECOMMEND, Page.COURSE_LIST, Page.RESEARCH_LIST, Page.TOUR_MAP, Page.MY_PROFILE].includes(activePage)) {
      setActivePage(Page.HOME);
    } else if (activePage === Page.PERSONAL_PATH) {
      setActivePage(Page.AI_RECOMMEND);
    } else if (activePage === Page.COURSE_DETAIL) {
      setActivePage(Page.COURSE_LIST);
    } else if (activePage === Page.RESEARCH_DETAIL) {
      setActivePage(Page.RESEARCH_LIST);
    } else if (activePage === Page.CONFIRM_SIGNUP) {
      setActivePage(Page.RESEARCH_DETAIL);
    } else if (activePage === Page.PRE_TRAVEL_PREP) {
      setActivePage(Page.CONFIRM_SIGNUP);
    } else if (activePage === Page.CHECK_IN || activePage === Page.AI_TOUR_EXPLAIN) {
      setActivePage(Page.TOUR_MAP);
    } else if (activePage === Page.GOODS_DETAIL) {
      setActivePage(Page.HOME);
    } else if (activePage === Page.CONFIRM_ORDER) {
      setActivePage(Page.GOODS_DETAIL);
    } else if (activePage === Page.PAY_SUCCESS) {
      setActivePage(Page.CONFIRM_ORDER);
    } else if (activePage === Page.MEMORIAL_CARD) {
      setActivePage(Page.PAY_SUCCESS);
    } else if (activePage === Page.GROWTH_REPORT) {
      setActivePage(Page.MEMORIAL_CARD);
    } else {
      setActivePage(Page.HOME);
    }
  };

  // TabBar click handle
  const handleTabClick = (tabCode: string) => {
    if (tabCode === 'home') activePage !== Page.HOME && setActivePage(Page.HOME);
    if (tabCode === 'learn') activePage !== Page.COURSE_LIST && setActivePage(Page.COURSE_LIST);
    if (tabCode === 'research') activePage !== Page.RESEARCH_LIST && setActivePage(Page.RESEARCH_LIST);
    if (tabCode === 'tour') activePage !== Page.TOUR_MAP && setActivePage(Page.TOUR_MAP);
    if (tabCode === 'my') activePage !== Page.MY_PROFILE && setActivePage(Page.MY_PROFILE);
  };

  const isTabActive = (tabCode: string): boolean => {
    if (tabCode === 'home') return activePage === Page.HOME;
    if (tabCode === 'learn') return [Page.COURSE_LIST, Page.COURSE_DETAIL].includes(activePage);
    if (tabCode === 'research') return [Page.RESEARCH_LIST, Page.RESEARCH_DETAIL, Page.CONFIRM_SIGNUP, Page.PRE_TRAVEL_PREP, Page.RESEARCH_OUTCOME].includes(activePage);
    if (tabCode === 'tour') return [Page.TOUR_MAP, Page.CHECK_IN, Page.AI_TOUR_EXPLAIN].includes(activePage);
    if (tabCode === 'my') return [Page.MY_PROFILE, Page.GROWTH_REPORT, Page.MEMORIAL_CARD, Page.RESEARCH_CIRCLE].includes(activePage);
    return false;
  };

  return (
    <div className="min-h-screen bg-neutral-900 bg-[radial-gradient(#262626_1px,transparent_1px)] bg-[size:16px_16px] text-white flex flex-col justify-between select-none">
      
      {/* 🚀 Top Header Brand Title */}
      <header className="py-4 border-b border-zinc-800 bg-neutral-950/80 backdrop-blur-md sticky top-0 z-40 px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2.5">
          <span className="text-2xl font-black bg-[#B32323] text-white p-1 rounded-lg shadow-md font-serif select-none">清</span>
          <div>
            <h1 className="text-base font-black tracking-widest font-serif text-[#FAF7F2]">智研清源</h1>
            <p className="text-[10px] text-zinc-400 font-sans uppercase">Mt. Qingyuan Scholar Digital Ecosystem</p>
          </div>
        </div>

        <div className="hidden lg:flex items-center space-x-6 text-xs text-zinc-300">
          <div className="flex items-center space-x-1">
            <span className="w-2 h-2 rounded-full bg-[#B32323] inline-block animate-pulse"></span>
            <span>泉州海丝学纪</span>
          </div>
          <span className="text-zinc-600">|</span>
          <div className="flex items-center space-x-1.5 bg-zinc-850 px-2.5 py-1 rounded-md border border-zinc-800">
            <span>学力积分：</span>
            <span className="text-[#B32323] font-bold">{user.points} pts</span>
          </div>
        </div>
      </header>

      {/* ----------------- CORE INTERACTIVE GRID CONTAINER ----------------- */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 lg:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COMPONENT: The Simulated phone WeChat Framer Container (Take 5 cols on lg) */}
        <div className="col-span-1 lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[390px] aspect-[9/19.5] bg-[#FAF7F2] border-[8px] border-zinc-800 rounded-[38px] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col relative text-[#222222]">
            
            {/* Native Top Status Bar & Capsule header */}
            <TopMiniBar 
              title={getPageTitle(activePage)} 
              onBack={handleBack} 
              showBack={activePage !== Page.HOME} 
            />

            {/* Simulated Phone Scrollable Canvas Area */}
            <div className="flex-1 overflow-y-auto no-scrollbar pb-24 p-4 bg-rice-paper">
              
              {/* PAGE 1: 首页 */}
              {activePage === Page.HOME && (
                <div className="space-y-4 font-sans animate-fade-in">
                  
                  {/* Top Custom Search Bar mockup */}
                  <div className="relative flex items-center">
                    <Search className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" />
                    <input
                      type="text"
                      placeholder="搜索课程、研学、景点、文创学府"
                      className="w-full bg-white border border-[#E8DDD0] py-2 pl-9 pr-4 rounded-full text-xs text-[#222] focus:outline-none focus:border-[#B32323] placeholder-stone-400 text-[11px]"
                    />
                  </div>

                  {/* Majestic Mountain Banner background */}
                  <div className="bg-gradient-to-br from-[#B32323] to-[#8C1B1B] p-4 text-white rounded-2xl relative overflow-hidden shadow">
                    {/* Scenic outline vector background */}
                    <div className="absolute inset-0 opacity-15 pointer-events-none select-none">
                      <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
                        <path d="M0 90 L20 60 L40 85 L70 45 L100 90 Z" fill="#FFFFFF" />
                      </svg>
                    </div>
                    
                    <div className="relative z-10 space-y-1.5 max-w-[75%]">
                      <span className="text-[9px] bg-amber-400 text-black font-extrabold px-1.5 py-0.5 rounded tracking-wide uppercase">
                        一合大闭环
                      </span>
                      <h2 className="font-serif text-[17px] font-black tracking-wide leading-tight">
                        清源智者 慧学同行
                      </h2>
                      <p className="text-[10px] text-white/80 leading-relaxed font-sans">
                        “智、学、研、游、易”一体化数字老子问学大殿。
                      </p>
                    </div>

                    {/* Integrated mini character Fuziniu */}
                    <Fuziniu expression="welcome" size={50} className="absolute right-2 bottom-2 z-10" />

                    <div className="absolute text-[65px] font-bold text-white/[0.04] font-serif -right-2 -top-6 select-none pointer-events-none">
                      德
                    </div>
                  </div>

                  {/* 5 Function Entries Grid Icons */}
                  <div className="grid grid-cols-5 gap-1.5 text-center bg-white border border-[#E8DDD0] p-3 rounded-2xl shadow-sm">
                    {[
                      { label: '智选推荐', page: Page.AI_RECOMMEND, icon: '🧠' },
                      { label: '学习课程', page: Page.COURSE_LIST, icon: '📖' },
                      { label: '研学项目', page: Page.RESEARCH_LIST, icon: '🏕️' },
                      { label: '文旅导览', page: Page.TOUR_MAP, icon: '🗺️' },
                      { label: '文创优选', page: Page.GOODS_DETAIL, icon: '🗿' },
                    ].map((entry) => (
                      <button
                        key={entry.label}
                        onClick={() => handleNavigate(entry.page)}
                        id={`btn-shortcut-${entry.page}`}
                        aria-label={entry.label}
                        className="flex flex-col items-center hover:scale-105 active:scale-95 transition-transform"
                      >
                        <div className="w-10 h-10 rounded-full bg-[#FAF7F2] border border-[#E8DDD0] flex items-center justify-center text-lg shadow-sm">
                          {entry.icon}
                        </div>
                        <span className="text-[9px] font-bold text-[#444] mt-1.5 uppercase tracking-tighter truncate w-full">
                          {entry.label}
                        </span>
                      </button>
                    ))}
                  </div>

                  {/* Today recommended path shortcuts */}
                  <div className="space-y-2.5">
                    <h3 className="text-xs text-[#A48763] font-bold font-sans uppercase tracking-widest flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#B32323]" />
                      今日 AI 定制推荐
                    </h3>

                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div 
                        onClick={() => handleNavigate(Page.AI_RECOMMEND)}
                        className="bg-white border border-[#E8DDD0] p-2.5 rounded-xl hover:border-[#B32323] transition-all cursor-pointer flex flex-col justify-between min-h-[90px]"
                      >
                        <div>
                          <p className="font-bold text-[#222]">AI 定制路线</p>
                          <p className="text-[9.5px] text-[#777] mt-0.5">智能规划 个性推荐</p>
                        </div>
                        <span className="text-[9px] text-[#B32323] font-bold mt-1.5 block">去看看 ➔</span>
                      </div>

                      <div 
                        onClick={() => handleNavigate(Page.COURSE_LIST)}
                        className="bg-white border border-[#E8DDD0] p-2.5 rounded-xl hover:border-[#B32323] transition-all cursor-pointer flex flex-col justify-between min-h-[90px]"
                      >
                        <div>
                          <p className="font-bold text-[#222]">今日道德轻课</p>
                          <p className="text-[9.5px] text-[#777] mt-0.5">逐章精讲 每日一研</p>
                        </div>
                        <span className="text-[9px] text-[#B32323] font-bold mt-1.5 block">去听篇 ➔</span>
                      </div>

                      <div 
                        onClick={() => handleNavigate(Page.TOUR_MAP)}
                        className="bg-white border border-[#E8DDD0] p-2.5 rounded-xl hover:border-[#B32323] transition-all cursor-pointer flex flex-col justify-between min-h-[90px]"
                      >
                        <div>
                          <p className="font-bold text-[#222]">经典打卡线</p>
                          <p className="text-[9.5px] text-[#777] mt-0.5">老君天湖 经典寻迹</p>
                        </div>
                        <span className="text-[9px] text-[#B32323] font-bold mt-1.5 block">去寻踪 ➔</span>
                      </div>
                    </div>
                  </div>

                  {/* Hot camp activities */}
                  <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm space-y-3">
                    <h3 className="text-xs text-[#A48763] font-bold uppercase tracking-widest border-b border-[#FAF7F2] pb-1.5">
                      热门研学营推荐
                    </h3>

                    <div className="flex justify-between items-start border-b border-[#FAF7F2] pb-2.5">
                      <div className="space-y-0.5">
                        <span className="text-[9px] bg-[#B32323]/10 text-[#B32323] px-1 rounded font-bold">高校优选</span>
                        <h4 className="text-xs font-bold text-[#222]">清源山老子文化深度研学营</h4>
                        <p className="text-[10px] text-[#777]">时间：本期 06.01 开课 | 剩余14位</p>
                      </div>
                      <button 
                        onClick={() => {
                          setSelectedProject(RESEARCH_PROJECTS[0]);
                          handleNavigate(Page.RESEARCH_DETAIL);
                        }}
                        className="bg-[#B32323] text-white text-[10px] font-bold px-2.5 py-1 rounded"
                      >
                        报名中
                      </button>
                    </div>

                    <div className="flex justify-between items-start">
                      <div className="space-y-0.5">
                        <span className="text-[9px] bg-amber-600/10 text-amber-700 px-1 rounded font-bold">晨读打卡</span>
                        <h4 className="text-xs font-bold text-[#222]">老君尊雕像前静息晨读活动</h4>
                        <p className="text-[10px] text-[#777]">时间：每日 06:30 集合 | 伴书童牛</p>
                      </div>
                      <button 
                        onClick={() => {
                          setSelectedProject(RESEARCH_PROJECTS[1]);
                          handleNavigate(Page.RESEARCH_DETAIL);
                        }}
                        className="bg-[#777] text-white text-[10px] font-bold px-2.5 py-1 rounded"
                      >
                        进行中
                      </button>
                    </div>
                  </div>

                  {/* Current learning stats index */}
                  <div className="bg-[#FAF7F2] border border-[#E8DDD0] rounded-2xl p-4 relative overflow-hidden flex items-center justify-between shadow-inner">
                    <div className="space-y-1">
                      <h4 className="text-xs font-bold text-[#222]">我的学业修行进度</h4>
                      <div className="flex space-x-4 pt-1 text-[11px] text-[#555]">
                        <div>
                          <span>课程：</span>
                          <strong className="text-[#B32323]">已修23/81章</strong>
                        </div>
                        <div>
                          <span>集印：</span>
                          <strong className="text-[#B32323]">{unlockedStamps.length} 枚</strong>
                        </div>
                        <div>
                          <span>积分：</span>
                          <strong className="text-[#B32323]">{user.points} pts</strong>
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleNavigate(Page.MY_PROFILE)}
                      className="text-[9px] bg-stone-850 hover:bg-stone-800 text-white font-bold p-1 px-2 rounded"
                    >
                      查看 ➔
                    </button>
                  </div>
                </div>
              )}

              {/* Wisdom & Learning page modules (Pages 2, 3, 4, 5) */}
              <WisdomAndLearning
                activePage={activePage}
                onNavigate={handleNavigate}
                user={user}
                addPoints={addPoints}
                selectedCourse={selectedCourse}
                setSelectedCourse={setSelectedCourse}
                updateCourseProgress={updateCourseProgress}
                addToast={addToast}
              />

              {/* Research & Circle page modules (Pages 6, 7, 11, 12, 13, 15) */}
              <ResearchAndCircle
                activePage={activePage}
                onNavigate={handleNavigate}
                user={user}
                addPoints={addPoints}
                selectedProject={selectedProject}
                setSelectedProject={setSelectedProject}
                addToast={addToast}
              />

              {/* Tour & Trade page modules (Pages 8, 9, 10, 14, 16, 17, 18, 20) */}
              <TourAndTrade
                activePage={activePage}
                onNavigate={handleNavigate}
                user={user}
                addPoints={addPoints}
                selectedGoods={selectedGoods}
                setSelectedGoods={setSelectedGoods}
                unlockedStamps={unlockedStamps}
                setUnlockedStamps={setUnlockedStamps}
                addToast={addToast}
                resetUserProgress={resetUserProgress}
              />

              {/* PAGE 19: 我的 */}
              {activePage === Page.MY_PROFILE && (
                <div className="space-y-4 font-sans animate-fade-in">
                  
                  {/* Top scholar user profile */}
                  <div className="bg-[#B32323] rounded-2xl p-4 text-white flex items-center justify-between shadow-md relative overflow-hidden">
                    <div className="flex gap-3 items-center z-10">
                      <div className="w-12 h-12 rounded-full border-2 border-white/40 bg-zinc-100 flex items-center justify-center text-2xl select-none font-sans shadow-inner">
                        🎓
                      </div>
                      <div>
                        <h3 className="font-serif text-sm font-bold flex items-center gap-1.5">
                          {user.name}
                        </h3>
                        <p className="text-[10px] text-white/80 font-mono">等级：清源学友 Lv.{user.level}</p>
                        <p className="text-[9px] bg-white/20 text-white font-semibold px-1 rounded inline-block mt-0.5">
                          华东高校研学会常务组员
                        </p>
                      </div>
                    </div>

                    <Fuziniu expression="welcome" size={45} className="z-10" />

                    {/* background seal stamp */}
                    <div className="absolute text-[80px] font-bold text-white/[0.04] font-serif -right-4 -bottom-6 select-none pointer-events-none">
                      印
                    </div>
                  </div>

                  {/* Level Slider privileges */}
                  <div className="bg-[#FAF7F2] border border-[#E8DDD0] rounded-xl p-3.5 shadow-sm text-xs space-y-1">
                    <div className="flex justify-between items-center text-[#222]">
                      <span className="font-bold flex items-center gap-1">🎖️ 会员尊享权益卡</span>
                      <span className="text-[10px] text-[#B32323] font-bold">Lv.{user.level} 清源贤达</span>
                    </div>
                    <div className="w-full bg-[#E8DDD0] h-1 rounded-full overflow-hidden my-1">
                      <div className="bg-[#B32323] h-full" style={{ width: '65%' }}></div>
                    </div>
                    <p className="text-[9px] text-[#A48763] font-semibold">
                      再积得 116 积分升阶至 Lv.4，解锁老子高祖名碑贴印文创免费换购。
                    </p>
                  </div>

                  {/* Achievements Grid indicators */}
                  <div className="grid grid-cols-4 gap-2 bg-white border border-[#E8DDD0] p-3 rounded-xl text-center">
                    <div 
                      onClick={() => handleNavigate(Page.COURSE_LIST)}
                      className="cursor-pointer hover:bg-[#FAF7F2] p-1.5 rounded transition-all"
                    >
                      <div className="text-sm font-extrabold text-[#B32323] font-mono">{user.completedChapters}</div>
                      <div className="text-[8px] text-[#777] font-sans mt-0.5">已学课程</div>
                    </div>
                    <div 
                      onClick={() => handleNavigate(Page.RESEARCH_OUTCOME)}
                      className="cursor-pointer hover:bg-[#FAF7F2] p-1.5 rounded transition-all"
                    >
                      <div className="text-sm font-extrabold text-[#B32323] font-mono">1</div>
                      <div className="text-[8px] text-[#777] font-sans mt-0.5">完成研学</div>
                    </div>
                    <div 
                      onClick={() => handleNavigate(Page.CHECK_IN)}
                      className="cursor-pointer hover:bg-[#FAF7F2] p-1.5 rounded transition-all"
                    >
                      <div className="text-sm font-extrabold text-[#B32323] font-mono">{unlockedStamps.length}</div>
                      <div className="text-[8px] text-[#777] font-sans mt-0.5">打卡印点</div>
                    </div>
                    <div 
                      onClick={() => handleNavigate(Page.CONFIRM_ORDER)}
                      className="cursor-pointer hover:bg-[#FAF7F2] p-1.5 rounded transition-all"
                    >
                      <div className="text-sm font-extrabold text-[#B32323] font-mono">3</div>
                      <div className="text-[8px] text-[#777] font-sans mt-0.5">已购文创</div>
                    </div>
                  </div>

                  {/* Function lists rows Grid Menu */}
                  <div className="bg-white border border-[#E8DDD0] rounded-2xl p-1.5 shadow-sm divide-y divide-[#FAF7F2] text-xs">
                    {[
                      { icon: '🏕️', name: '我的研学项目课程', page: Page.RESEARCH_OUTCOME },
                      { icon: '📖', name: '我的课程修行记录', page: Page.COURSE_LIST },
                      { icon: '📸', name: '历次足记打卡照片墙', page: Page.RESEARCH_CIRCLE },
                      { icon: '📦', name: '我的非遗周边订单明细', page: Page.CONFIRM_ORDER },
                      { icon: '🔖', name: '优惠券及积分总计', page: Page.MY_PROFILE },
                      { icon: '📞', name: '紧急求救路线求援', page: Page.MY_PROFILE },
                    ].map((row, index) => (
                      <div
                        key={index}
                        onClick={() => handleNavigate(row.page)}
                        className="p-3 hover:bg-[#FAF7F2] flex justify-between items-center cursor-pointer transition-all rounded-lg"
                      >
                        <div className="flex items-center space-x-2 text-[#333]">
                          <span>{row.icon}</span>
                          <span className="font-semibold">{row.name}</span>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
                      </div>
                    ))}
                  </div>

                  {/* Coupons card */}
                  <div className="bg-gradient-to-r from-amber-600/10 to-amber-700/5 border border-dashed border-amber-600/30 p-3 rounded-xl flex justify-between items-center text-xs">
                    <div>
                      <span className="bg-amber-600 text-white font-bold text-[8px] px-1.5 py-0.5 rounded mr-1 inline-block">
                        文创专享
                      </span>
                      <p className="font-bold text-[#552f01] mt-1">满 100 元立抵减 10 元卷</p>
                      <p className="text-[9px] text-[#A48763] mt-0.5">有效期至 2025.06.30</p>
                    </div>

                    <button
                      onClick={() => {
                        addToast('🎟️ 优惠券自动锁定应用！前往选购扩香石周边吧');
                        handleNavigate(Page.GOODS_DETAIL);
                      }}
                      className="bg-black text-white text-[9px] font-bold px-2.5 py-1.5 rounded h-max"
                    >
                      去使用
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* Simulated WeChat Bottom TabBar Panel (Always visible in frame) */}
            <nav className="absolute bottom-0 inset-x-0 h-16 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#E8DDD0] grid grid-cols-5 gap-0.5 px-1 py-1 z-20">
              {[
                { code: 'home', label: '首页', icon: Home },
                { code: 'learn', label: '学习', icon: BookOpen },
                { code: 'research', label: '研学', icon: ClipboardList },
                { code: 'tour', label: '文旅', icon: Compass },
                { code: 'my', label: '我的', icon: User },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = isTabActive(tab.code);
                return (
                  <button
                    key={tab.code}
                    onClick={() => handleTabClick(tab.code)}
                    id={`btn-tab-${tab.code}`}
                    aria-label={tab.label}
                    className={`flex flex-col items-center justify-center transition-all ${
                      active ? 'text-[#B32323] scale-105' : 'text-[#777777] hover:text-[#444]'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${active ? 'stroke-[2.2]' : 'stroke-[1.8]'}`} />
                    <span className="text-[9px] font-bold mt-1 text-center font-sans tracking-wide">
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Simulated Micro Elegant Toast Alert */}
            {toast && (
              <div className="absolute top-20 inset-x-4 bg-black/85 backdrop-blur-md text-white text-[11px] p-2.5 rounded-xl shadow-lg border border-white/10 text-center font-semibold tracking-wide animate-bounce duration-500 z-50">
                {toast}
              </div>
            )}

          </div>
        </div>

        {/* RIGHT COMPONENT: Elegant "研学项目直通车" navigation shortcuts matrix (Takes 7 cols on lg) */}
        <div className="col-span-1 lg:col-span-7 bg-neutral-950/60 border border-zinc-800 p-5 rounded-3xl space-y-5 leading-relaxed">
          <div className="space-y-1">
            <h2 className="font-serif text-lg font-black tracking-wider text-amber-200">
              🧭 智研清源 · 20个高保真页面直通车 (Prototype Navigator)
            </h2>
            <p className="text-xs text-zinc-400">
              我们围绕老子经典文化，将<b>“智、学、研、游、易”</b>五个维度全面打通，支持点击对应按钮直接飞梭手机视图！
            </p>
          </div>

          <div className="space-y-4 text-xs">
            {/* Category 1: 智 & 首页 */}
            <div>
              <h3 className="font-bold text-zinc-300 uppercase tracking-widest mb-2 border-b border-zinc-800 pb-1 flex items-center gap-1">
                <span>🧠 【 “智” 】 ➔ 智能大本营与AI个性定制</span>
                <span className="text-[10px] text-amber-500 lowercase font-serif font-normal">Page 1, 2, 3</span>
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {[
                  { code: Page.HOME, name: '1. 首页 (智学研游)' },
                  { code: Page.AI_RECOMMEND, name: '2. AI智选推荐' },
                  { code: Page.PERSONAL_PATH, name: '3. 个人学习路径' },
                ].map((item) => (
                  <button
                    key={item.code}
                    onClick={() => handleNavigate(item.code)}
                    className={`p-2.5 rounded-xl border text-left font-semibold transition-all ${
                      activePage === item.code
                        ? 'bg-[#B32323] text-white border-[#B32323]'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-850'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Category 2: 学 */}
            <div>
              <h3 className="font-bold text-zinc-300 uppercase tracking-widest mb-2 border-b border-zinc-800 pb-1 flex items-center gap-1">
                <span>📖 【 “学” 】 ➔ 道德经典辅修微讲堂</span>
                <span className="text-[10px] text-amber-500 lowercase font-serif font-normal">Page 4, 5, 14</span>
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {[
                  { code: Page.COURSE_LIST, name: '4. 学习课程列表' },
                  { code: Page.COURSE_DETAIL, name: '5. 课程详情精讲' },
                  { code: Page.AI_TOUR_EXPLAIN, name: '14. AI导览讲解' },
                ].map((item) => (
                  <button
                    key={item.code}
                    onClick={() => handleNavigate(item.code)}
                    className={`p-2.5 rounded-xl border text-left font-semibold transition-all ${
                      activePage === item.code
                        ? 'bg-[#B32323] text-white border-[#B32323]'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-850'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Category 3: 研 */}
            <div>
              <h3 className="font-bold text-zinc-300 uppercase tracking-widest mb-2 border-b border-zinc-805 pb-1 flex items-center gap-1">
                <span>🏕️ 【 “研” 】 ➔ 研学活动报名及成果提交</span>
                <span className="text-[10px] text-amber-500 lowercase font-serif font-normal">Page 6, 7, 11, 12, 13, 15</span>
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {[
                  { code: Page.RESEARCH_LIST, name: '6. 研学项目列表' },
                  { code: Page.RESEARCH_DETAIL, name: '11. 研学项目详情' },
                  { code: Page.CONFIRM_SIGNUP, name: '12. 确认报名表单' },
                  { code: Page.PRE_TRAVEL_PREP, name: '13. 行前准备档案' },
                  { code: Page.RESEARCH_OUTCOME, name: '7. 研学成果成果' },
                  { code: Page.RESEARCH_CIRCLE, name: '15. 期班学者研学圈' },
                ].map((item) => (
                  <button
                    key={item.code}
                    onClick={() => handleNavigate(item.code)}
                    className={`p-2.5 rounded-xl border text-left font-semibold transition-all ${
                      activePage === item.code
                        ? 'bg-[#B32323] text-white border-[#B32323]'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-850'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Category 4: 游 */}
            <div>
              <h3 className="font-bold text-zinc-300 uppercase tracking-widest mb-2 border-b border-zinc-800 pb-1 flex items-center gap-1">
                <span>🧗 【 “游” 】 ➔ 景区行脚与打卡</span>
                <span className="text-[10px] text-amber-500 lowercase font-serif font-normal">Page 8, 9</span>
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {[
                  { code: Page.TOUR_MAP, name: '8. 文旅智能地图' },
                  { code: Page.CHECK_IN, name: '9. 扫码打卡印章' },
                ].map((item) => (
                  <button
                    key={item.code}
                    onClick={() => handleNavigate(item.code)}
                    className={`p-2.5 rounded-xl border text-left font-semibold transition-all ${
                      activePage === item.code
                        ? 'bg-[#B32323] text-white border-[#B32323]'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-850'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Category 5: 易 */}
            <div>
              <h3 className="font-bold text-zinc-300 uppercase tracking-widest mb-2 border-b border-zinc-800 pb-1 flex items-center gap-1">
                <span>🛍️ 【 “易” ”成果绩效】 ➔ 文化文创商城与终局发卡</span>
                <span className="text-[10px] text-amber-500 lowercase font-serif font-normal">Page 10, 16, 17, 18, 19, 20</span>
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {[
                  { code: Page.GOODS_DETAIL, name: '16. 散香周边详情' },
                  { code: Page.CONFIRM_ORDER, name: '10. 确认商品订单' },
                  { code: Page.PAY_SUCCESS, name: '17. 周边支付成功' },
                  { code: Page.MEMORIAL_CARD, name: '18. 纪念结业卡证书' },
                  { code: Page.GROWTH_REPORT, name: '20. 五维成长分析报告' },
                  { code: Page.MY_PROFILE, name: '19. 个人我的大本营' },
                ].map((item) => (
                  <button
                    key={item.code}
                    onClick={() => handleNavigate(item.code)}
                    className={`p-2.5 rounded-xl border text-left font-semibold transition-all ${
                      activePage === item.code
                        ? 'bg-[#B32323] text-white border-[#B32323]'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:bg-zinc-850'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-2xl flex items-center space-x-3.5">
            <Fuziniu expression="welcome" size={40} className="flex-shrink-0" />
            <div className="text-[11px] leading-relaxed text-zinc-400">
              <span className="font-semibold text-[#FAF7F2] block mb-0.5">💡 推荐交互浏览路线 (WeChat core path)</span>
              点击 <b>「1. 首页」</b> ➔ 点击 <b>「智选推荐」</b> ➔ 点击 <b>「生成完整计划」</b> ➔ 二级项 ➔ 点击 <b>「11. 研营详情」</b> 进行报名、打卡集章、换购周边、收获你的大满贯证书与五星成就！
            </div>
          </div>
        </div>

      </main>

      {/* 🏮 Page bottom fine credit stamp */}
      <footer className="py-6 border-t border-zinc-850 bg-neutral-950 text-center text-[10.5px] text-zinc-400 space-y-1.5 select-none pb-8">
        <p className="font-serif">— “ 泉州清源老子大统 · 同师同道 · 德荫千古 ” —</p>
        <p className="font-sans">© 2026 智研清源数字学术研学平台 · 福建商会非遗大殿联合守护</p>
      </footer>

    </div>
  );
}
