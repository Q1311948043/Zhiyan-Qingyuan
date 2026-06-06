import React, { useState } from 'react';
import { Sparkles, ArrowRight, BookOpen, AlertCircle, Play, PlayCircle, Heart, Star, Send, Layers, HelpCircle, GraduationCap } from 'lucide-react';
import { Page, Course, UserState } from '../types';
import { Fuziniu } from './Fuziniu';
import { COURSES } from '../data';
import { CourseCard } from './CourseCard';

interface WisdomAndLearningProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
  user: UserState;
  addPoints: (points: number, reason: string) => void;
  selectedCourse: Course;
  setSelectedCourse: (course: Course) => void;
  updateCourseProgress: (courseId: string, progress: number) => void;
  addToast: (msg: string) => void;
}

export const WisdomAndLearning: React.FC<WisdomAndLearningProps> = ({
  activePage,
  onNavigate,
  user,
  addPoints,
  selectedCourse,
  setSelectedCourse,
  updateCourseProgress,
  addToast,
}) => {
  // Page 2 State (AI智选推荐)
  const [aiInput, setAiInput] = useState('我想安排一天的清源山老子文化行程，适合大学生，想兼顾学习、打卡和文创购买。');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(true);

  // Page 5 State (课程详情/测试)
  const [isPlaying, setIsPlaying] = useState(false);
  const [playProgress, setPlayProgress] = useState(40); // %
  const [courseQuizOpen, setCourseQuizOpen] = useState(false);
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);
  const [isQuizCorrect, setIsQuizCorrect] = useState<boolean | null>(null);

  // Page 4 State (今日答题)
  const [dailyQuizAnswer, setDailyQuizAnswer] = useState<string | null>(null);
  const [dailyQuizResult, setDailyQuizResult] = useState<boolean | null>(null);
  const [activeCourseTab, setActiveCourseTab] = useState('推荐');

  const handleGenerateAI = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGenerated(true);
      addToast('✨ 已为你匹配最佳的研学路径与文创好物');
    }, 1200);
  };

  const handleCourseQuizSubmit = (selectedOption: string) => {
    setQuizAnswer(selectedOption);
    const correct = selectedOption === 'A'; // A is 道
    setIsQuizCorrect(correct);
    if (correct) {
      addPoints(15, '答对课程《道德经》第一章测试题');
      addToast('🎉 答对测试！获得 15 积分');
      // Set progress to 100% or higher
      updateCourseProgress(selectedCourse.id, 100);
    } else {
      addToast('❌ 答错啦，再思考一下吧');
    }
  };

  const handleDailyQuizSubmit = (option: string) => {
    setDailyQuizAnswer(option);
    const isCorrect = option === 'B'; // 第八章
    setDailyQuizResult(isCorrect);
    if (isCorrect) {
      addPoints(10, '答对每日道德经答题');
      addToast('🎉 答对每日经典！获得 10 积分');
    } else {
      addToast('❌ 答错啦，可查看第8章“上善若水”');
    }
  };

  return (
    <div className="font-sans">
      {/* ----------------- PAGE 2: AI智选推荐 ----------------- */}
      {activePage === Page.AI_RECOMMEND && (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-[#B32323] to-[#8C1B1B] p-4 text-white rounded-2xl relative overflow-hidden shadow-md">
            <h3 className="font-serif text-base font-bold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#F3EFE6] animate-pulse" />
              AI 智能推荐系统
            </h3>
            <p className="text-[11px] text-white/80 mt-1 leading-relaxed">
              输入您的游玩时长、偏好。AI助手“夫子牛”将依据您的画像与学力，即时推导定制方案。
            </p>
          </div>

          {/* AI dialogue input */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm space-y-3">
            <label className="text-[11px] text-[#A48763] font-bold block">
              描述你的需求，AI为你定制清源之旅
            </label>
            <div className="relative">
              <textarea
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="请输入您的研学期望..."
                rows={3}
                className="w-full text-[12px] p-3 bg-[#FAF7F2] border border-[#E8DDD0] rounded-xl text-[#222] focus:outline-none focus:border-[#B32323] resize-none"
              />
              <button
                onClick={handleGenerateAI}
                disabled={isGenerating}
                className="absolute bottom-2.5 right-2.5 bg-[#B32323] hover:bg-[#971E1E] text-white p-1.5 rounded-lg transition-transform active:scale-95 disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Quick tags */}
            <div className="flex items-center gap-1.5 text-[11px]">
              <span className="text-[#777]">快捷标签：</span>
              {['学习型', '文化打卡', '轻松一日游'].map((label) => (
                <button
                  key={label}
                  onClick={() => {
                    setAiInput(`我是大一学生，下午有闲暇，想安排一次以“${label}”为调性的清源山旅程，并选购配套文创。`);
                    handleGenerateAI();
                  }}
                  className="px-2 py-1 bg-[#F3EFE6] hover:bg-[#E8DDD0] text-[#777] hover:text-[#222] rounded-md transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Teacher Cow Guide Bubble */}
          <div className="flex gap-2 p-3 bg-[#FCFAF5] border border-[#E8DDD0] rounded-xl items-start">
            <Fuziniu expression={isGenerating ? 'teach' : 'welcome'} size={38} className="flex-shrink-0" />
            <div className="text-[12px] leading-relaxed text-[#555] pt-0.5">
              {isGenerating ? (
                <div className="flex items-center gap-1.5 py-1 text-xs">
                  <span className="animate-bounce">●</span>
                  <span className="animate-bounce delay-150">●</span>
                  <span className="animate-bounce delay-300">●</span>
                  <span>夫子牛正在翻阅古籍，为你专属定制中...</span>
                </div>
              ) : (
                <p>
                  “你好呀！泉州清源山孕育了千年道家底蕴。根据你的期望，我为你量身规划了专属行程。请看下方推荐结果：”
                </p>
              )}
            </div>
          </div>

          {generated && !isGenerating && (
            <div className="space-y-4">
              {/* Timeline schedule */}
              <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm">
                <h4 className="text-sm font-bold text-[#222] mb-3 flex items-center gap-1.5 font-serif border-b border-[#FAF7F2] pb-2">
                  <Layers className="w-4 h-4 text-[#B32323]" />
                  今日专属定制路线
                </h4>
                
                <div className="relative pl-4 border-l border-[#E8DDD0] space-y-4 text-[12px] py-1.5">
                  <div className="relative">
                    <span className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full border border-[#B32323] bg-white flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B32323]" />
                    </span>
                    <div className="font-bold text-[#222]">
                      08:30 老君岩晨读
                    </div>
                    <div className="text-[#666] text-[11px] mt-0.5">清晨静心读经典，感受太极岩前空灵道意</div>
                  </div>

                  <div className="relative">
                    <span className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full border border-[#B32323] bg-white flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B32323]" />
                    </span>
                    <div className="font-bold text-[#222]">
                      10:00 《道德经》轻学堂
                    </div>
                    <div className="text-[#666] text-[11px] mt-0.5">30分钟微信趣味微型解说，极速感悟老子生平</div>
                  </div>

                  <div className="relative">
                    <span className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full border border-[#B32323] bg-white flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B32323]" />
                    </span>
                    <div className="font-bold text-[#222]">
                      14:00 清源山研学特展
                    </div>
                    <div className="text-[#666] text-[11px] mt-0.5">亲临老君岩后苑研学中心，深入考证宋代石刻</div>
                  </div>

                  <div className="relative">
                    <span className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full border border-[#B32323] bg-white flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B32323]" />
                    </span>
                    <div className="font-bold text-[#222]">
                      16:30 天游台打卡
                    </div>
                    <div className="text-[#666] text-[11px] mt-0.5">拾级而上至天游，眺望泉州辽阔古海丝，完成拍照打卡</div>
                  </div>

                  <div className="relative">
                    <span className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full border border-[#B32323] bg-white flex items-center justify-center">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B32323]" />
                    </span>
                    <div className="font-bold text-[#222]">
                      18:00 文创商店特惠选
                    </div>
                    <div className="text-[#666] text-[11px] mt-0.5">前往老君岩宿地文创中心，凭成长积分换购老子扩香石</div>
                  </div>
                </div>
              </div>

              {/* Recommended Courses & Activities */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-[#FAF7F2] border border-[#E8DDD0] rounded-xl p-3 flex flex-col justify-between">
                  <div>
                    <h5 className="text-[11px] text-[#A48763] font-bold">配对课程</h5>
                    <p className="text-[12px] font-bold text-[#222] mt-1">
                      道家思想与泉州
                    </p>
                    <p className="text-[10px] text-[#777] mt-0.5">8讲 | 150分钟精修</p>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedCourse(COURSES[2]);
                      onNavigate(Page.COURSE_DETAIL);
                    }}
                    className="text-left text-[11px] text-[#B32323] font-bold mt-2 flex items-center gap-1"
                  >
                    <span>去学习</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="bg-[#FAF7F2] border border-[#E8DDD0] rounded-xl p-3 flex flex-col justify-between">
                  <div>
                    <h5 className="text-[11px] text-[#A48763] font-bold">配对活动</h5>
                    <p className="text-[12px] font-bold text-[#222] mt-1">
                      青年半游半学一日营
                    </p>
                    <p className="text-[10px] text-[#777] mt-0.5">已有 36 人组阁报名</p>
                  </div>
                  <button
                    onClick={() => onNavigate(Page.RESEARCH_LIST)}
                    className="text-left text-[11px] text-[#B32323] font-bold mt-2 flex items-center gap-1"
                  >
                    <span>去报名</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Match creative gift shop */}
              <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm flex items-center justify-between">
                <div>
                  <h4 className="text-xs text-[#A48763] font-bold">匹配文创好物</h4>
                  <p className="text-[13px] font-bold text-[#222] mt-1">
                    老君岩扩香石 🌸
                  </p>
                  <p className="text-[11px] text-[#666] mt-0.5">
                    采用清源陶泥，手工精刻，檀香凝神
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[15px] font-bold text-[#B32323]">￥36.00</p>
                  <button
                    onClick={() => onNavigate(Page.GOODS_DETAIL)}
                    className="text-[10px] bg-black text-white px-2.5 py-1 rounded-md font-bold mt-1 inline-block"
                  >
                    去购买
                  </button>
                </div>
              </div>

              <button
                onClick={() => {
                  addToast('🌈 已生成个性化学习路径，祝研学愉快');
                  onNavigate(Page.PERSONAL_PATH);
                }}
                className="w-full bg-[#B32323] text-white hover:bg-[#971E1E] text-xs font-bold py-3 px-4 rounded-xl shadow-md transition-transform transform active:scale-95 text-center flex items-center justify-center gap-2"
              >
                <span>生成完整计划</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* ----------------- PAGE 3: 个性化学习路径 ----------------- */}
      {activePage === Page.PERSONAL_PATH && (
        <div className="space-y-4">
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm flex items-center gap-3">
            <Fuziniu expression="teach" size={45} className="flex-shrink-0" />
            <div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-sm text-[#222]">小智同学</h4>
                <span className="text-[9px] bg-[#B32323]/10 text-[#B32323] px-1 rounded">Lv.3 大学生</span>
              </div>
              <p className="text-[11px] text-[#777] mt-0.5">
                学习目标：了解老子道德经精髓并实境考证清源山
              </p>
              <p className="text-[10px] text-[#A48763] font-semibold mt-0.5">
                AI导师：泉小牛 (夫子牛已接入)
              </p>
            </div>
          </div>

          {/* 7 Days tracker */}
          <div className="bg-[#FAF7F2] border border-[#E8DDD0] p-4 rounded-2xl">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-[13px] font-bold text-[#222] font-serif">
                7天研学主修计划
              </h4>
              <span className="text-xs text-[#B32323] font-bold">已完成 32%</span>
            </div>

            <div className="grid grid-cols-7 gap-1 bg-[#FAF7F2]">
              {[
                { day: 'Day 1', task: '道德经导读', completed: true, active: false },
                { day: 'Day 2', task: '老子与清源', completed: true, active: false },
                { day: 'Day 3', task: '道家核心概念', completed: false, active: true },
                { day: 'Day 4', task: '老君岩解读', completed: false, active: false },
                { day: 'Day 5', task: '文化打卡准备', completed: false, active: false },
                { day: 'Day 6', task: '研学任务说明', completed: false, active: false },
                { day: 'Day 7', task: '成果整理研讨', completed: false, active: false },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`p-1.5 rounded-lg border text-center transition-all ${
                    item.completed
                      ? 'bg-[#B32323]/5 border-[#B32323]/30 text-[#B32323]'
                      : item.active
                      ? 'bg-[#B32323] border-[#B32323] text-white'
                      : 'bg-white border-[#E8DDD0] text-[#777]'
                  }`}
                >
                  <div className="text-[9px] font-bold font-mono">{item.day}</div>
                  <div className="text-[8px] mt-0.5 leading-tight truncate">{item.task.slice(0, 4)}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Today Tasks */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm space-y-3">
            <h4 className="text-[13px] font-bold text-[#222] border-b border-[#FAF7F2] pb-1.5 flex items-center justify-between">
              <span>今日主课学习任务</span>
              <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">
                今日宜：深思
              </span>
            </h4>

            <div className="space-y-3">
              <div className="flex justify-between items-start text-xs border-b border-[#FAF7F2] pb-2">
                <div className="space-y-0.5 pr-2">
                  <p className="font-bold text-[#222]">
                    1. 阅读并理解《老子与清源山》导学文章
                  </p>
                  <p className="text-[10px] text-[#777]">10分钟学习 | 已掌握</p>
                </div>
                <span className="text-emerald-600 font-semibold flex-shrink-0">已完成</span>
              </div>

              <div className="flex justify-between items-start text-xs border-b border-[#FAF7F2] pb-2">
                <div className="space-y-0.5 pr-2">
                  <p className="font-bold text-[#222]">
                    2. 观看微课视频：老君岩与道家万物观
                  </p>
                  <p className="text-[10px] text-[#777]">15分钟录播 | 待修完</p>
                </div>
                <button
                  onClick={() => {
                    setSelectedCourse(COURSES[2]);
                    onNavigate(Page.COURSE_DETAIL);
                  }}
                  className="text-[#B32323] font-semibold flex-shrink-0"
                >
                  去完成
                </button>
              </div>

              <div className="flex justify-between items-start text-xs">
                <div className="space-y-0.5 pr-2">
                  <p className="font-bold text-[#222]">
                    3. 撰写道法自然思考问答题
                  </p>
                  <p className="text-[10px] text-[#777]">完成即赏 10 积分奖励</p>
                </div>
                <button
                  onClick={() => {
                    setSelectedCourse(COURSES[0]);
                    onNavigate(Page.COURSE_DETAIL);
                  }}
                  className="text-[#B32323] font-semibold flex-shrink-0"
                >
                  去完成
                </button>
              </div>
            </div>
          </div>

          {/* Special Recommendation */}
          <div className="bg-[#B32323]/5 border border-[#B32323]/20 rounded-xl p-3 flex gap-3 items-center">
            <Fuziniu expression="praise" size={36} className="flex-shrink-0" />
            <div className="text-[11px] text-[#222] leading-relaxed">
              <span className="font-bold text-[#B32323] block">🚨 家长与学员提示：</span>
              明天 06.01 周六 9:00 将举行线下【清源山老子文化研学营】，集合地点在清源山售票大厅，千万不要缺席哦！
            </div>
          </div>

          <div className="text-center py-4 opacity-75 space-y-1">
            <h5 className="font-calligraphy text-lg text-[#B32323]">“ 智者不惑，清源致远 ”</h5>
            <p className="text-[10px] text-[#777]">每天感悟一点点，七天后遇见更有精神文化的自己</p>
          </div>
        </div>
      )}

      {/* ----------------- PAGE 4: 学习课程列表 ----------------- */}
      {activePage === Page.COURSE_LIST && (
        <div className="space-y-4">
          {/* Navigation Category Tabs */}
          <div className="flex items-center gap-1 border-b border-[#E8DDD0] pb-2 overflow-x-auto text-xs no-scrollbar">
            {['推荐', '经典', '视频', '音频', '专题'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveCourseTab(tab)}
                className={`px-3 py-1.5 rounded-full whitespace-nowrap transition-all font-semibold ${
                  activeCourseTab === tab
                    ? 'bg-[#B32323] text-white'
                    : 'bg-[#FAF7F2] text-[#777] hover:text-[#222]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Focus Course Banner */}
          <div className="bg-gradient-to-br from-[#B32323] via-[#8C1B1B] to-[#511010] p-4 text-white rounded-2xl relative overflow-hidden shadow-sm flex items-center justify-between">
            <div className="space-y-1 z-10 max-w-[70%]">
              <span className="text-[9px] bg-amber-400 text-black font-extrabold px-1.5 py-0.5 rounded tracking-wide uppercase">
                本周主修
              </span>
              <h3 className="font-serif text-sm font-semibold tracking-wide">
                《道德经》轻学计划
              </h3>
              <p className="text-[10px] text-white/80 leading-relaxed">
                每天晨读一章，搭配小牛智能讲堂，感悟生活哲学契机，提升思考维度。
              </p>
              <button
                onClick={() => {
                  setSelectedCourse(COURSES[0]);
                  onNavigate(Page.COURSE_DETAIL);
                }}
                className="bg-white/95 text-[#B32323] text-[9px] font-bold px-2.5 py-1 rounded inline-block mt-1 hover:bg-white active:scale-95 transition-transform"
              >
                继续学习
              </button>
            </div>
            
            <Fuziniu expression="teach" size={54} className="flex-shrink-0 z-10" />
            
            {/* Watermark design */}
            <div className="absolute text-[80px] font-bold text-white/[0.04] font-serif -right-4 -bottom-6 select-none pointer-events-none">
              道
            </div>
          </div>

          {/* Courses Listing */}
          <div className="space-y-3">
            <h4 className="text-xs text-[#A48763] font-bold flex items-center gap-1">
              <GraduationCap className="w-4 h-4 text-[#B32323]" />
              精选国学微课堂
            </h4>
            
            {COURSES.map((c) => (
              <CourseCard
                key={c.id}
                course={c}
                onSelect={(selected) => {
                  setSelectedCourse(selected);
                  onNavigate(Page.COURSE_DETAIL);
                }}
              />
            ))}
          </div>

          {/* Interactive Live Daily Quiz Module */}
          <div className="bg-[#FAF7F2] border border-[#E8DDD0] rounded-xl p-4 shadow-sm">
            <h4 className="font-serif text-[13px] font-bold text-[#B32323] mb-1">
              💡 经典每日小测问答
            </h4>
            <p className="text-[12px] text-[#333] mb-3 leading-relaxed">
              “上善若水，水善利万物而不争，处众人之所恶，故几于道。” 出自《道德经》第几章？
            </p>

            <div className="grid grid-cols-3 gap-2">
              {[
                { label: '第一章', value: 'A' },
                { label: '第八章', value: 'B' },
                { label: '第十二章', value: 'C' },
              ].map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleDailyQuizSubmit(opt.value)}
                  disabled={dailyQuizAnswer !== null}
                  className={`py-2 text-[11px] font-semibold rounded-lg border transition-all ${
                    dailyQuizAnswer === opt.value
                      ? dailyQuizResult
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'bg-rose-600 border-rose-600 text-white'
                      : 'bg-white border-[#E8DDD0] text-[#555] hover:bg-[#F3EFE6]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {dailyQuizAnswer && (
              <div className={`mt-3 p-2.5 rounded-lg text-[11px] ${
                dailyQuizResult ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'
              }`}>
                {dailyQuizResult ? (
                  <p>🎉 回答正确！利万物而不争，处众人之所恶，正是其道，获得 10 积分奖励！</p>
                ) : (
                  <p>❌ 答错啦，答案是第八章。常言“上善若水，水利万物而不争”。</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ----------------- PAGE 5: 课程详情 ----------------- */}
      {activePage === Page.COURSE_DETAIL && (
        <div className="space-y-4">
          {/* Simulated Video Player with full controls */}
          <div className="bg-black text-[#FAF7F2] rounded-2xl relative h-[190px] overflow-hidden group shadow-md flex flex-col justify-between">
            {/* Ink watercolor background mockup for video */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/80 z-0"></div>
            <div className="absolute inset-0 flex items-center justify-center opacity-30 select-none font-serif text-[40px] tracking-widest text-[#B32323]/55 z-0">
              道德真经
            </div>

            {/* Video overlay header */}
            <div className="p-3 z-10 flex justify-between items-center text-xs">
              <span className="bg-black/50 px-2 py-0.5 rounded text-[10px]">
                {selectedCourse.title}
              </span>
              <span className="text-[#A48763] font-semibold text-[10px]">王教授精讲</span>
            </div>

            {/* Simulated central Play button and Cow overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 space-y-1.5">
              <button
                onClick={() => {
                  setIsPlaying(!isPlaying);
                  addToast(isPlaying ? '⏸️ 视频已暂停' : '▶️ 正在播放课程音频微讲解');
                }}
                className="transform hover:scale-110 active:scale-95 transition-all text-[#B32323] drop-shadow-lg"
              >
                <PlayCircle className="w-12 h-12 fill-white hover:fill-[#FAF7F2] stroke-[1]" />
              </button>
              <span className="text-[10px] text-white/80 bg-black/40 px-2 py-0.5 rounded-full font-mono">
                {isPlaying ? '播放中 1.0x' : '已暂停'}
              </span>
            </div>

            {/* Video controls bottom panel */}
            <div className="p-2.5 z-10 bg-black/60 backdrop-blur-sm flex flex-col space-y-1 text-[10px] text-white">
              <div className="flex items-center justify-between text-[9px] text-[#aaa]">
                <span>已播放 08:32 / 21:15</span>
                <span>倍速 1.0X</span>
              </div>
              <div className="relative w-full bg-white/20 h-1 rounded-full cursor-pointer hover:h-1.5 transition-all">
                <div className="bg-[#B32323] h-full rounded-full" style={{ width: '40%' }}></div>
              </div>
            </div>
          </div>

          {/* Book Info Metadata */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm relative">
            <span className="text-[9px] bg-[#B32323]/10 text-[#B32323] px-1 rounded absolute top-4 right-4">
              推荐必读
            </span>
            <span className="text-[10px] text-[#A48763] font-semibold block uppercase">
              {selectedCourse.tag}
            </span>
            <h3 className="text-base font-bold text-[#222] mt-0.5">{selectedCourse.title}</h3>
            
            <p className="text-[12px] text-[#555] leading-relaxed mt-2.5 bg-[#FAF7F2] p-3 rounded-lg border border-[#FAF0E1]">
              <strong>核心概述：</strong>本章节全面阐发道的核心价值，揭露万物宇宙生长玄妙不可言说意涵。是理解老子道统不可错失的启蒙之作。
            </p>
          </div>

          {/* Course list (Chapters) */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm space-y-2.5">
            <h4 className="text-xs text-[#A48763] font-bold font-serif pb-1.5 border-b border-[#FAF7F2] flex justify-between items-center">
              <span>经典主课分章细课 (81章)</span>
              <span className="text-[10px] text-[#777]">1.2w 人研读过了</span>
            </h4>

            <div className="space-y-2">
              {[
                { num: '01', title: '第一章：道可道，非常道', duration: '22:15', status: '学习中', active: true },
                { num: '02', title: '第一章：名可名，非常名', duration: '18:45', status: '未解锁', active: false },
                { num: '03', title: '第二章：天下皆知美之为美', duration: '21:30', status: '未解锁', active: false },
                { num: '04', title: '第二章：善者不善，信者不信', duration: '19:50', status: '未解锁', active: false },
              ].map((chapter) => (
                <div
                  key={chapter.num}
                  className={`p-2.5 rounded-lg border text-xs flex justify-between items-center transition-all ${
                    chapter.active
                      ? 'bg-[#B32323]/5 border-[#B32323]/40 text-[#B32323]'
                      : 'bg-[#FAF7F2] border-[#E8DDD0] text-[#5s5s5s] opacity-75'
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-[10px] bg-[#E8DDD0]/50 px-1.5 py-0.5 rounded text-[#2c2c2c]">{chapter.num}</span>
                    <span className="font-semibold">{chapter.title}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-[10px]">
                    <span className="text-[#9CA3AF]">{chapter.duration}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold ${
                      chapter.active ? 'bg-[#B32323] text-white' : 'bg-[#E8DDD0] text-[#777]'
                    }`}>
                      {chapter.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chapters test interactiveness */}
          <div className="bg-[#FAF7F2] border border-[#E8DDD0] rounded-xl p-4 shadow-sm">
            <h4 className="text-xs font-serif font-bold text-[#B32323] mb-2 flex items-center gap-1">
              <HelpCircle className="w-4 h-4" />
              随堂章节极速测试
            </h4>
            
            <p className="text-[12px] text-[#222] mb-3 leading-relaxed">
              在道德经第一章中，“名可名，非常名”中的第二个“名”字通常指代什么意思？
            </p>

            <div className="space-y-2">
              {[
                { key: 'A', text: '“名”：代指概念、称谓或属性的名声。' },
                { key: 'B', text: '“名”：古代人用于区别社交圈的私有名讳。' },
                { key: 'C', text: '“名”：纯粹指代书写刻画所产生的文字碑记。' },
              ].map((opt) => (
                <button
                  key={opt.key}
                  disabled={quizAnswer !== null}
                  onClick={() => handleCourseQuizSubmit(opt.key)}
                  className={`w-full text-left p-2.5 rounded-lg border text-[11px] transition-all flex items-center gap-2 ${
                    quizAnswer === opt.key
                      ? isQuizCorrect
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold'
                        : 'bg-rose-50 border-rose-500 text-rose-800'
                      : 'bg-white border-[#E8DDD0] text-[#555] sm:hover:bg-[#FCFAF5]'
                  }`}
                >
                  <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${
                    quizAnswer === opt.key ? 'bg-[#B32323] text-white' : 'bg-[#FAF7F2] text-[#777]'
                  }`}>
                    {opt.key}
                  </span>
                  <span>{opt.text}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Bottom command bar */}
          <div className="flex border-t border-[#E8DDD0]/60 pt-3 gap-2">
            <button
              onClick={() => {
                addToast('❤️ 课程收藏成功');
              }}
              className="px-3 py-2 bg-white border border-[#E8DDD0] dark:border-zinc-800 rounded-lg text-[#555] text-xs font-bold transition-all hover:bg-[#F3EFE6]"
            >
              收藏
            </button>
            <button
              onClick={() => {
                const note = prompt('记录本章随堂心得(将同步入研学圈):', '道法自然、妙不可言。');
                if (note) {
                  addToast('📝 课程随堂笔记保存成功');
                }
              }}
              className="px-3 py-2 bg-white border border-[#E8DDD0] rounded-lg text-[#555] text-xs font-bold transition-all hover:bg-[#F3EFE6]"
            >
              笔记
            </button>
            <button
              onClick={() => {
                updateCourseProgress(selectedCourse.id, 100);
                addToast('🎉 已学完《道德经》本章，建议去往文旅导览景区实地打卡！');
                onNavigate(Page.TOUR_MAP);
              }}
              className="flex-1 bg-[#B32323] hover:bg-[#971E1E] text-white text-xs font-bold py-2 px-4 rounded-lg shadow-sm transition-transform active:scale-95 text-center flex items-center justify-center gap-1.5"
            >
              <span>我已听完，去实地打卡</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
