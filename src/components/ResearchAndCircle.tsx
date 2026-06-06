import React, { useState } from 'react';
import { Calendar, MapPin, User, Users, Check, Upload, Trash2, ShieldAlert, Navigation, CloudRain, Star, Heart, ThumbsUp, MessageSquare, Share2, Sparkles, Send } from 'lucide-react';
import { Page, ResearchProject, UserState } from '../types';
import { Fuziniu } from './Fuziniu';
import { RESEARCH_PROJECTS, SOCIAL_POSTS } from '../data';
import { ProjectCard } from './ProjectCard';

interface ResearchAndCircleProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
  user: UserState;
  addPoints: (points: number, reason: string) => void;
  selectedProject: ResearchProject;
  setSelectedProject: (project: ResearchProject) => void;
  addToast: (msg: string) => void;
}

export const ResearchAndCircle: React.FC<ResearchAndCircleProps> = ({
  activePage,
  onNavigate,
  user,
  addPoints,
  selectedProject,
  setSelectedProject,
  addToast,
}) => {
  // Page 7 State: 研学成果
  const [reportNote, setReportNote] = useState('今天我们在清源山老君岩体验了临碑和道德经常读。老君岩庞大而慈祥的石像给我们留下了极为震撼的印象，正如老子所提倡的“大音希声，大象无形”，古人在坚石中雕凿出了柔和、开阔与宁静，让人深受启发...');
  const [images, setImages] = useState<string[]>([
    'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=200', // landscape book aesthetic
    'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=200'  // art aesthetic
  ]);
  const [outcomeProgress, setOutcomeProgress] = useState(78); // %

  // Page 12 State: 确认报名
  const [signupName, setSignupName] = useState('林小智');
  const [signupSchool, setSignupSchool] = useState('华侨大学');
  const [signupPhone, setSignupPhone] = useState('138 8888 8888');
  const [emergencyPhone, setEmergencyPhone] = useState('139 6666 6666');
  const [emergencyName, setEmergencyName] = useState('林爸爸');
  const [emergencyRelation, setEmergencyRelation] = useState('父亲');
  const [selectedDateIdx, setSelectedDateIdx] = useState(0);
  const [includeInsurance, setIncludeInsurance] = useState(true);
  const [hasAgreed, setHasAgreed] = useState(true);

  // Page 13 State: 行前准备 checklist
  const [prepTasks, setPrepTasks] = useState([
    { id: 'p1', title: '完成经典预习微课专题（0/5）', done: false },
    { id: 'p2', title: '下载清源山数字研学手册（0/1）', done: false },
    { id: 'p3', title: '如实填写学员健康筛查信息', done: true },
    { id: 'p4', title: '加入华东高校学者交流交流群', done: false },
  ]);

  // Page 15 State: 研学圈 posts and interactions
  const [posts, setPosts] = useState(SOCIAL_POSTS);
  const [commentInput, setCommentInput] = useState('');
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);

  const handleSimulateUpload = () => {
    // Simulated upload appended instantly
    const demoImages = [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=200',
      'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&q=80&w=200'
    ];
    const newImg = demoImages[Math.floor(Math.random() * demoImages.length)];
    if (images.length >= 9) {
      addToast('⚠️ 最多支持上传9张打卡成果照片哦');
      return;
    }
    setImages([...images, newImg]);
    addToast('📸 成功模拟打卡成果照片上传');
  };

  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, idx) => idx !== index));
    addToast('🗑️ 写真照片已移除');
  };

  const handleCheckPrepTask = (taskId: string) => {
    setPrepTasks(prepTasks.map(t => {
      if (t.id === taskId) {
        const after = !t.done;
        if (after) addToast('✅ 事项标注为：已准备好');
        return { ...t, done: after };
      }
      return t;
    }));
  };

  const handleToggleLike = (postId: string) => {
    setPosts(posts.map(p => {
      if (p.id === postId) {
        const isLiked = !p.isLiked;
        addToast(isLiked ? '❤️ 点赞成功' : '💔 点赞取消');
        return {
          ...p,
          isLiked,
          likes: isLiked ? p.likes + 1 : p.likes - 1
        };
      }
      return p;
    }));
  };

  const handleAddComment = (postId: string) => {
    if (!commentInput.trim()) {
      addToast('⚠️ 请先输入评论内容');
      return;
    }
    setPosts(posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [...p.comments, { author: '林小智 (本尊)', text: commentInput }]
        };
      }
      return p;
    }));
    setCommentInput('');
    setActiveCommentPostId(null);
    addToast('💬 评论发表成功');
  };

  return (
    <div className="font-sans">
      {/* ----------------- PAGE 6: 研学项目列表 ----------------- */}
      {activePage === Page.RESEARCH_LIST && (
        <div className="space-y-4">
          {/* Main camp showcase */}
          <div className="relative rounded-2xl overflow-hidden border border-[#E8DDD0] shadow-sm">
            <div className="bg-[#B32323] p-4 text-white">
              <span className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded font-black tracking-wider uppercase mb-1 inline-block">
                暑期国学主题推荐
              </span>
              <h3 className="font-serif text-[15px] font-bold">
                清源山老子文化深度研学活动
              </h3>
              <p className="text-[11px] text-white/80 mt-1 leading-relaxed">
                2天1夜。实地探论清源老君、云雾茗说、抄经辨理、经典答辩，全面提升个人文化修养。
              </p>
            </div>
            <div className="bg-[#FCFAF5] p-3 flex justify-between items-center border-t border-[#E8DDD0]/55">
              <span className="text-[11px] text-[#A48763] font-bold">高校生、中学生团队特别优选</span>
              <button
                onClick={() => {
                  setSelectedProject(RESEARCH_PROJECTS[0]);
                  onNavigate(Page.RESEARCH_DETAIL);
                }}
                className="bg-[#B32323] text-white text-[11px] font-bold px-3 py-1 pb-1.5 rounded-lg active:scale-95 transition-transform"
              >
                查看路线详情
              </button>
            </div>
          </div>

          {/* AI recommendations helper */}
          <div className="bg-gradient-to-r from-[#A48763] to-[#B79A73] p-3 rounded-xl text-white flex justify-between items-center shadow-inner">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-200 animate-pulse" />
              <div className="text-[11px]">
                <p className="font-bold">觉得挑选费事？</p>
                <p className="opacity-90">AI依据你的学段、时间深度自动配对</p>
              </div>
            </div>
            <button
              onClick={() => onNavigate(Page.AI_RECOMMEND)}
              className="bg-white text-[#A48763] text-[9px] font-bold px-2 py-1 rounded"
            >
              一键去配对
            </button>
          </div>

          {/* Project List */}
          <div className="space-y-3.5">
            <h4 className="text-xs text-[#A48763] font-bold uppercase tracking-wide">
              全部精选研学项目 ({RESEARCH_PROJECTS.length})
            </h4>

            {RESEARCH_PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={(p) => {
                  setSelectedProject(p);
                  onNavigate(Page.RESEARCH_DETAIL);
                }}
              />
            ))}
          </div>

          {/* standard 4-step framework banner */}
          <div className="bg-[#FAF7F2] border border-[#E8DDD0] rounded-xl p-3 text-center text-[11px] text-[#777] uppercase font-bold grid grid-cols-4 gap-1">
            <div>
              <div className="text-[#B32323] text-sm">1.</div>
              <div>报名入局</div>
            </div>
            <div>
              <div className="text-[#B32323] text-sm">2.</div>
              <div>行前导学</div>
            </div>
            <div>
              <div className="text-[#B32323] text-sm">3.</div>
              <div>实地研考</div>
            </div>
            <div>
              <div className="text-[#B32323] text-sm">4.</div>
              <div>成果收获</div>
            </div>
          </div>
        </div>
      )}

      {/* ----------------- PAGE 7: 研学成果 ----------------- */}
      {activePage === Page.RESEARCH_OUTCOME && (
        <div className="space-y-4">
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm">
            <span className="text-[9px] bg-[#B32323] text-white px-1.5 py-0.5 rounded font-mono float-right">
              进行中
            </span>
            <span className="text-[10px] text-[#A48763] font-bold block uppercase">
              当前进行项目
            </span>
            <h3 className="text-sm font-bold text-[#222] mt-0.5">清源山老子文化研学营</h3>
            <p className="text-[12px] text-[#777] mt-1">
              研学周期：2025.06.01 - 2025.06.02 (余 {user.checkInDays} 天打卡)
            </p>

            <div className="space-y-1.5 mt-3">
              <div className="flex justify-between text-[11px] text-[#555]">
                <span>我的研学核心任务完成度</span>
                <span className="font-bold">{outcomeProgress}%</span>
              </div>
              <div className="w-full bg-[#E8DDD0] h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#B32323] h-full" style={{ width: `${outcomeProgress}%` }} />
              </div>
            </div>
          </div>

          {/* Completed checklist status */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm space-y-2 text-xs">
            <h4 className="font-bold text-[#222]">研学考核事项核对（4项）：</h4>
            
            <div className="flex items-center justify-between text-[#555] border-b border-[#FAF7F2] pb-1.5">
              <span>完成老君岩宋代造像观察笔记</span>
              <span className="text-emerald-600 font-bold">已完成</span>
            </div>
            <div className="flex items-center justify-between text-[#555] border-b border-[#FAF7F2] pb-1.5">
              <span>在天湖、舍利塔上传现场足迹</span>
              <span className="text-emerald-600 font-bold">已完成</span>
            </div>
            <div className="flex items-center justify-between text-[#555] border-b border-[#FAF7F2] pb-1.5">
              <span>提交不少于300字的研学体悟</span>
              <span className="text-amber-600 font-bold">编辑中</span>
            </div>
            <div className="flex items-center justify-between text-[#555]">
              <span>参与班组汇报及成果答辩</span>
              <span className="text-[#999]">待答辩</span>
            </div>
          </div>

          {/*成果提交：照片上传 */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm space-y-3">
            <div className="flex justify-between items-center">
              <h4 className="text-xs text-[#A48763] font-bold">
                上传九宫打卡照片 ({images.length}/9)
              </h4>
              <button
                onClick={handleSimulateUpload}
                className="text-[11px] text-[#B32323] font-bold flex items-center gap-1 hover:underline"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>点我模拟上传</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {images.map((url, index) => (
                <div key={index} className="relative aspect-square bg-[#FAF7F2] rounded-xl overflow-hidden group">
                  <img src={url} alt="Outcome thumbnail" className="w-full h-full object-cover" />
                  <button
                    onClick={() => handleRemoveImage(index)}
                    className="absolute top-1.5 right-1.5 bg-black/60 hover:bg-[#B32323] text-white p-1 rounded-full transition-colors"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
              
              {images.length < 9 && (
                <button
                  onClick={handleSimulateUpload}
                  className="aspect-square bg-[#FAF7F2] border border-dashed border-[#E8DDD0] hover:border-[#B32323] rounded-xl flex flex-col items-center justify-center p-2 text-center text-[#999] transition-all hover:bg-[#F3EFE6]"
                >
                  <Upload className="w-5 h-5 text-[#A48763] stroke-[1.5]" />
                  <span className="text-[9px] mt-1">继续上传</span>
                </button>
              )}
            </div>
          </div>

          {/* 心得输入 */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm space-y-2">
            <label className="text-xs text-[#A48763] font-bold block">
              我的研学主观心得（字数需＞100）：
            </label>
            <textarea
              value={reportNote}
              onChange={(e) => setReportNote(e.target.value)}
              rows={4}
              className="w-full p-3 text-[12px] bg-[#FAF7F2] border border-[#E8DDD0] rounded-xl focus:outline-none focus:border-[#B32323] leading-relaxed text-[#222]"
            />
            <div className="text-right text-[10px] text-[#A48763]">
              字数计：{reportNote.length} 字 (符合100字考核要求)
            </div>
          </div>

          {/* 导师点评 */}
          <div className="bg-[#FAF7F2] border border-[#E8DDD0] p-4 rounded-xl relative">
            <span className="absolute -top-2.5 left-4 bg-[#A48763] text-white text-[9px] font-bold px-2 py-0.5 rounded shadow">
              导师考评区
            </span>
            <div className="flex items-center space-x-2.5 mb-2 mt-1">
              <span className="w-7 h-7 rounded-full bg-[#B79A73] text-white flex items-center justify-center font-bold text-xs">
                陈
              </span>
              <div>
                <span className="text-xs font-bold text-[#222]">陈以远 导师</span>
                <span className="text-[9px] bg-[#A48763]/20 text-[#A48763] px-1 rounded ml-1.5 font-semibold">
                  总顾问老师
                </span>
              </div>
            </div>
            <p className="text-[11.5px] text-[#555] leading-relaxed">
              “林小智同学在本次老子数字营活动中表现十分惹眼。对老子‘上善若水’的思考极具个人的大学生独特视野，观察日志也很精湛。再接再厉，准备好答辩微展示即可结业！”
            </p>
            <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-[#E8DDD0]/50 text-xs text-[#555]">
              <span>考研考评分数：<strong className="text-[#B32323] text-sm">92 分</strong></span>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                等候口述答辩中
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              setOutcomeProgress(100);
              addPoints(50, '提交清源山研学成果考核报告');
              addToast('🎓 研学报告考评已过，纪念卡与成长报告已同步生成！');
              onNavigate(Page.MEMORIAL_CARD);
            }}
            className="w-full bg-[#B32323] text-white hover:bg-[#971E1E] text-xs font-bold py-3 px-4 rounded-xl shadow-md transition-transform transform active:scale-95 text-center"
          >
            我已被批阅，点击进入结营发卡
          </button>
        </div>
      )}

      {/* ----------------- PAGE 11: 研学项目详情 ----------------- */}
      {activePage === Page.RESEARCH_DETAIL && (
        <div className="space-y-4">
          {/* Banner image place holder */}
          <div className="h-[180px] bg-gradient-to-b from-[#6b1e1e] to-[#222] rounded-2xl relative overflow-hidden flex flex-col justify-end p-4 text-white">
            <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>
            {/* SVG decorative ink peaks */}
            <div className="absolute inset-0 opacity-15 pointer-events-none">
              <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
                <path d="M0 80 Q25 40 50 70 T100 60 L100 100 L0 100 Z" fill="#D3C5B1" />
              </svg>
            </div>
            <div className="z-10 space-y-1">
              <span className="text-[9px] bg-[#FAF7F2] text-[#B32323] font-bold px-1.5 py-0.5 rounded uppercase">
                {selectedProject.tags.join(' / ')}
              </span>
              <h3 className="font-serif text-base font-bold leading-normal">
                {selectedProject.title}
              </h3>
              <p className="text-[11px] text-[#FAF7F2]/80 font-mono">
                清源峰林 · 老君问心 · 泉州海丝研习营
              </p>
            </div>
          </div>

          {/* Details list widget */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm space-y-3 text-xs text-[#444]">
            <h4 className="text-sm font-bold text-[#222] border-b border-[#FAF7F2] pb-1.5 font-serif">
              研学基本档案
            </h4>

            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-[#A48763] shrink-0" />
              <span><strong>活动时长：</strong>2天1宿（本期06月01日开营）</span>
            </div>

            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-[#A48763] shrink-0" />
              <span><strong>研学地点：</strong>福建省泉州市清源山自然艺术研学中心</span>
            </div>

            <div className="flex items-center space-x-2">
              <User className="w-4 h-4 text-[#A48763] shrink-0" />
              <span><strong>授课导师：</strong>{selectedProject.mentor}</span>
            </div>

            <div className="flex items-center space-x-2 border-t border-[#FAF7F2] pt-2">
              <Users className="w-4 h-4 text-[#A48763] shrink-0" />
              <span>
                <strong>名额招揽：</strong>
                本期余 <strong className="text-[#B32323]">{selectedProject.slotsLeft}</strong> 个名额 (共 {selectedProject.slotsTotal} 人)
              </span>
            </div>
          </div>

          {/* Timeline schedule detailing Day 1 / Day 2 */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm">
            <h4 className="text-sm font-bold text-[#222] font-serif border-b border-[#FAF7F2] pb-2 mb-3">
              📅 详细时程大纲规划
            </h4>

            <div className="space-y-4 text-xs font-sans">
              <div>
                <dt className="font-bold text-[#B32323] uppercase mb-1.5">DAY 1：经典入局与道法自然</dt>
                <dd className="pl-3 border-l border-[#B32323]/30 space-y-2 text-[#555]">
                  <p><strong>09:00 - 10:00</strong> 研学中心开营破冰：自我引介与经典诵读起步</p>
                  <p><strong>10:00 - 12:00</strong> 实地考察：老君尊岩前，看名匠风度感悟道法自然</p>
                  <p><strong>14:00 - 16:30</strong> 经典抄写：清茶一盏，云雾茗学馆抄录道德经第八章</p>
                </dd>
              </div>

              <div>
                <dt className="font-bold text-[#B32323] uppercase mb-1.5">DAY 2：海丝考证与考核收获</dt>
                <dd className="pl-3 border-l border-[#B32323]/30 space-y-2 text-[#555]">
                  <p><strong>08:30 - 11:30</strong> 自然探索：行脚天游，俯视泉州老航线的港口</p>
                  <p><strong>14:00 - 15:30</strong> 小组汇报展示：在舍利塔大殿前汇报，老师考评</p>
                  <p><strong>15:30 - 16:30</strong> 结营仪式：领取夫子牛纪念卡，完成积分盘点</p>
                </dd>
              </div>
            </div>
          </div>

          {/* Fee Inclusions and Guidelines */}
          <div className="bg-[#FCFAF5] border border-[#E8DDD0] rounded-xl p-4 text-xs text-[#555] space-y-2">
            <h5 className="font-bold text-[#222] flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-[#B32323]" />
              研学报名须知
            </h5>
            <p><strong>费用包含：</strong>老君岩景区入场门票、高级导师授课服务折、定制茶茗、一宿星空宿、双天餐饭及夫子小册等物料。</p>
            <p><strong>适合学员：</strong>8至22周岁大中小学生或古风人文有志行商者。</p>
          </div>

          {/* Bottom booking actions */}
          <div className="flex border-t border-[#E8DDD0]/50 pt-3 justify-between items-center">
            <div className="text-left">
              <span className="text-[10px] text-[#777] block text-left">立即抢位享特惠</span>
              <strong className="text-base text-[#B32323]">￥{selectedProject.price}.00</strong>
            </div>
            
            <button
              onClick={() => onNavigate(Page.CONFIRM_SIGNUP)}
              className="bg-[#B32323] hover:bg-[#971E1E] text-white text-xs font-extrabold py-2.5 px-6 rounded-lg transition-transform active:scale-95"
            >
              立即报名活动
            </button>
          </div>
        </div>
      )}

      {/* ----------------- PAGE 12: 确认报名 ----------------- */}
      {activePage === Page.CONFIRM_SIGNUP && (
        <div className="space-y-4">
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-[10px] text-[#A48763] font-bold block uppercase">
                报名研学活动
              </span>
              <h5 className="font-bold text-[#222] font-serif leading-tight">
                {selectedProject.title}
              </h5>
              <p className="text-[11px] text-[#777] mt-1">
                2天1晚 研学基地 · 游客中心一号集合
              </p>
            </div>
          </div>

          {/* Form edit section */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm space-y-3.5 text-xs text-[#333]">
            <h4 className="text-[13px] font-bold text-[#222] border-b border-[#FAF7F2] pb-1.5 font-serif">
              填写学员报名表
            </h4>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] text-[#A48763] font-bold block mb-1">
                  学员真实姓名
                </label>
                <input
                  type="text"
                  value={signupName}
                  onChange={(e) => setSignupName(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E8DDD0] p-2 rounded-lg text-[#222] focus:outline-none focus:border-[#B32323]"
                />
              </div>

              <div>
                <label className="text-[10px] text-[#A48763] font-bold block mb-1">
                  在读学校或机构
                </label>
                <input
                  type="text"
                  value={signupSchool}
                  onChange={(e) => setSignupSchool(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E8DDD0] p-2 rounded-lg text-[#222] focus:outline-none focus:border-[#B32323]"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] text-[#A48763] font-bold block mb-1">
                绑定手机号 (用于导师连线)
              </label>
              <input
                type="text"
                value={signupPhone}
                onChange={(e) => setSignupPhone(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-[#E8DDD0] p-2 rounded-lg text-[#222] focus:outline-none focus:border-[#B32323]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 border-t border-[#FAF7F2] pt-3">
              <div>
                <label className="text-[10px] text-[#A48763] font-bold block mb-1">
                  紧急联系人姓名
                </label>
                <input
                  type="text"
                  value={emergencyName}
                  onChange={(e) => setEmergencyName(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E8DDD0] p-2 rounded-lg text-[#222] focus:outline-none focus:border-[#B32323]"
                />
              </div>

              <div>
                <label className="text-[10px] text-[#A48763] font-bold block mb-1">
                  与学员关系
                </label>
                <select
                  value={emergencyRelation}
                  onChange={(e) => setEmergencyRelation(e.target.value)}
                  className="w-full bg-[#FAF7F2] border border-[#E8DDD0] p-2 rounded-lg text-[#222] focus:outline-none focus:border-[#B32323]"
                >
                  <option value="父亲">父亲</option>
                  <option value="母亲">母亲</option>
                  <option value="本人">本人</option>
                  <option value="其他监护人">其他</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[10px] text-[#A48763] font-bold block mb-1">
                紧急人电话
              </label>
              <input
                type="text"
                value={emergencyPhone}
                onChange={(e) => setEmergencyPhone(e.target.value)}
                className="w-full bg-[#FAF7F2] border border-[#E8DDD0] p-2 rounded-lg text-[#222] focus:outline-none focus:border-[#B32323]"
              />
            </div>
          </div>

          {/* Date Selector */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm space-y-2 text-xs">
            <h4 className="font-bold text-[#222]">挑选研学开营日期：</h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                { date: '06月01日 (周日)', desc: '第一期营队立享', price: selectedProject.price },
                { date: '06月08日 (周一)', desc: '考据周六观察任务', price: selectedProject.price },
              ].map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedDateIdx(idx)}
                  className={`p-2 rounded-lg border text-left flex flex-col transition-all ${
                    selectedDateIdx === idx
                      ? 'border-[#B32323] bg-[#B32323]/5 text-[#B32323] font-bold'
                      : 'border-[#E8DDD0] bg-white text-[#555]'
                  }`}
                >
                  <span className="text-[11px]">{item.date}</span>
                  <span className="text-[9px] opacity-75">{item.desc}</span>
                  <span className="text-[10px] mt-1 font-bold">￥{item.price}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Insurance Checklist Checkbox */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm flex items-center justify-between text-xs">
            <div className="space-y-0.5">
              <span className="font-bold text-[#222] block">研学营意外保险 (2天保额)</span>
              <span className="text-[10px] text-[#777]">为青少年研脚提供高达50万元的全额特保</span>
            </div>
            
            <button
              onClick={() => setIncludeInsurance(!includeInsurance)}
              className={`w-10 h-6 rounded-full transition-colors flex items-center p-0.5 ${
                includeInsurance ? 'bg-[#B32323]' : 'bg-[#E8DDD0]'
              }`}
            >
              <span className={`w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform ${
                includeInsurance ? 'translate-x-4' : 'translate-x-0'
              }`} />
            </button>
          </div>

          {/* Financial details listing */}
          <div className="bg-[#FAF7F2] border border-[#E8DDD0] rounded-xl p-4 text-xs space-y-2 text-[#555]">
            <div className="flex justify-between">
              <span>研学活动学杂费</span>
              <span>￥{selectedProject.price}.00</span>
            </div>
            <div className="flex justify-between">
              <span>研学保险险资费</span>
              <span>{includeInsurance ? '￥10.00' : '￥0.00'}</span>
            </div>
            <div className="flex justify-between text-[#B32323] font-bold border-t border-[#FAF7F2] pt-2">
              <span>需缴纳总费用</span>
              <span>￥{selectedProject.price + (includeInsurance ? 10 : 0)}.00</span>
            </div>
          </div>

          {/* Terms checklist */}
          <div className="flex items-start space-x-2 p-1 text-[11px] text-[#666]">
            <input
              type="checkbox"
              id="chk-terms"
              checked={hasAgreed}
              onChange={() => setHasAgreed(!hasAgreed)}
              className="mt-0.5 rounded text-[#B32323]"
            />
            <label htmlFor="chk-terms" className="leading-tight">
              我已核对学员身体健康声明，同意研学基地所拟定的{' '}
              <span className="text-[#B32323] underline cursor-pointer">《研学游安全服务协议》</span>
            </label>
          </div>

          <button
            disabled={!hasAgreed}
            onClick={() => {
              addToast('🎉 研学活动报名锁定成功！请配合行前预习手册。');
              onNavigate(Page.PRE_TRAVEL_PREP);
            }}
            className="w-full bg-[#B32323] hover:bg-[#971E1E] text-white text-xs font-extrabold py-3 px-4 rounded-xl shadow-md transition-transform transform active:scale-95 text-center flex items-center justify-center gap-1.5 disabled:opacity-50"
          >
            <span>确定支付并锁定报名</span>
          </button>
        </div>
      )}

      {/* ----------------- PAGE 13: 行前准备 ----------------- */}
      {activePage === Page.PRE_TRAVEL_PREP && (
        <div className="space-y-4">
          {/* Confirmed ticker box */}
          <div className="bg-gradient-to-r from-emerald-700 to-teal-800 p-4 rounded-2xl text-white relative overflow-hidden shadow-sm flex justify-between items-center">
            <div className="space-y-1 z-10">
              <span className="text-[9px] bg-white text-emerald-800 font-bold px-1.5 py-0.5 rounded tracking-wide uppercase">
                报名注册完成
              </span>
              <h3 className="font-serif text-sm font-bold">
                恭喜，清源山研考通道已开绿灯！
              </h3>
              <p className="text-[11px] text-white/90">
                开营倒挂：<strong>3 天 14 小时之后举行</strong>
              </p>
              <p className="text-[10px] text-zinc-100 font-medium">
                集合：06月01日 08:30 泉州清源山游客售票服务大厅
              </p>
            </div>
            
            <Fuziniu expression="praise" size={48} className="flex-shrink-0 z-10" />
          </div>

          {/* Meteorology widgets with real advice */}
          <div className="bg-white border border-[#E8DDD0] p-4 rounded-2xl shadow-sm text-xs text-[#555] space-y-2.5">
            <h4 className="font-bold text-[#222] font-serif border-b border-[#FAF7F2] pb-1.5 flex items-center gap-1">
              <CloudRain className="w-4 h-4 text-[#A48763]" />
              清源景区预报气象与提醒
            </h4>

            <div className="grid grid-cols-3 gap-2 text-center py-1">
              <div className="bg-[#FAF7F2] p-2 rounded-lg border border-[#E8DDD0]">
                <div className="text-[#A48763] text-[9px]">日最高气温</div>
                <div className="text-[#2)2] font-bold text-base">28°C</div>
                <div className="text-[9px]">舒适温区</div>
              </div>
              <div className="bg-[#FAF7F2] p-2 rounded-lg border border-[#E8DDD0]">
                <div className="text-[#A48763] text-[9px]">景区天气调</div>
                <div className="text-[#222] font-bold text-base">多云常舒</div>
                <div className="text-[9px]">微风和煦</div>
              </div>
              <div className="bg-[#FAF7F2] p-2 rounded-lg border border-[#E8DDD0]">
                <div className="text-[#A48763] text-[9px]">紫外线指数</div>
                <div className="text-[#222] font-bold text-base">中等偏高</div>
                <div className="text-[9px]">宜带防晒</div>
              </div>
            </div>
            <p className="text-[10.5px] leading-relaxed text-[#777]">
              <strong>夫子牛户外温馨嘱：</strong>清源山为山岭山地石阶较多，请确保为学员配置抓地防滑跑鞋；备妥保温温杯与雨伞！
            </p>
          </div>

          {/* Interactive Checklist Actions targeting completion */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm space-y-3">
            <h4 className="text-[13px] font-bold text-[#222] font-serif border-b border-[#FAF7F2] pb-1.5">
              📋 研营行前辅学预习待结 ({prepTasks.filter(t => t.done).length}/4)
            </h4>

            <div className="space-y-3">
              {prepTasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => handleSimulateUpload()}
                  className="flex justify-between items-center text-xs border-b border-[#FAF7F2] pb-2 cursor-pointer group"
                >
                  <div className="flex items-center space-x-2">
                    <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      task.done ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-[#E8DDD0]'
                    }`}>
                      {task.done && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                    </span>
                    <span className={task.done ? 'line-through text-[#999]' : 'text-[#333] group-hover:text-[#B32323] transition-colors'}>
                      {task.title}
                    </span>
                  </div>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCheckPrepTask(task.id);
                    }}
                    className={`text-[9px] font-bold px-2 py-1 rounded transition-all ${
                      task.done ? 'bg-emerald-50 text-emerald-700' : 'bg-[#B32323]/10 text-[#B32323] hover:bg-[#B32323]/20'
                    }`}
                  >
                    {task.done ? '完成核对' : '去完成'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Downloads PDFs helper */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm space-y-2">
            <h4 className="text-[12px] text-[#A48763] font-bold block">附随PDF古册离线下载</h4>
            <div className="flex justify-between items-center text-xs bg-[#FAF7F2] p-2.5 rounded-lg">
              <div>
                <p className="font-bold text-[#222]">2025版徐霞客足述清源考据.pdf</p>
                <p className="text-[9px] text-[#777]">大小 2.45MB | 全数字插图版</p>
              </div>
              <button
                onClick={() => addToast('📥 PDF下载任务已在浏览器后台建立...')}
                className="text-[10px] bg-black text-white px-2.5 py-1.5 rounded font-bold"
              >
                下载
              </button>
            </div>
          </div>

          <button
            onClick={() => {
              addToast('🛣️ 旅行已经就绪！导师已为你呼叫研学圈群策。');
              onNavigate(Page.TOUR_MAP);
            }}
            className="w-full bg-[#B32323] text-white hover:bg-[#971E1E] text-xs font-bold py-3 px-4 rounded-xl shadow-md transition-transform transform active:scale-95 text-center flex items-center justify-center gap-2"
          >
            <span>我已准备好，去景区导览地图</span>
          </button>
        </div>
      )}

      {/* ----------------- PAGE 15: 研学圈 ----------------- */}
      {activePage === Page.RESEARCH_CIRCLE && (
        <div className="space-y-4">
          {/* Header group metadata */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm flex justify-between items-center relative overflow-hidden">
            <div>
              <span className="text-[10px] bg-[#A48763] text-white px-1.5 py-0.5 rounded font-bold uppercase">
                本季研学小班
              </span>
              <h3 className="font-serif text-sm font-semibold text-[#222] mt-1">
                华东学者第十六研学小组
              </h3>
              <p className="text-[11px] text-[#777]">
                同乘成员：32 名同组学员 (华美相伴)
              </p>
            </div>
            <button
              onClick={() => {
                addToast('📂 班级研组文献资料包正在加载中...');
              }}
              className="text-xs bg-[#FAF7F2] hover:bg-[#E8DDD0] border border-[#E8DDD0] px-3 py-1.5 rounded-lg text-[#555] font-semibold flex-shrink-0"
            >
              小组资料
            </button>
          </div>

          {/* Social posting stream cards */}
          <div className="space-y-4">
            <h4 className="text-[11px] text-[#A48763] font-bold tracking-widest uppercase pb-1.5 border-b border-[#FAF7F2]">
              学圈同侪体悟分享
            </h4>

            {posts.map((post) => (
              <div key={post.id} className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm space-y-3">
                {/* Header author info */}
                <div className="flex justify-between items-start">
                  <div className="flex gap-2.5 items-center">
                    <span className="text-xl bg-[#FCFAF5] border border-[#FAF0E1] w-8 h-8 rounded-full flex items-center justify-center select-none font-sans">
                      {post.avatar}
                    </span>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-[#222]">{post.author}</span>
                        <span className="text-[8px] bg-[#B32323]/10 text-[#B32323] px-1 rounded">
                          {post.role}
                        </span>
                      </div>
                      <span className="text-[9px] text-[#9CA3AF] font-mono">{post.time}</span>
                    </div>
                  </div>
                  
                  <span className="text-[9px] text-[#A48763] bg-[#A48763]/5 px-2 py-0.5 rounded border border-[#E8DDD0]/50 flex items-center gap-1 font-semibold">
                    📍 {post.spot}
                  </span>
                </div>

                {/* Post body */}
                <p className="text-[#333] text-[12px] leading-relaxed">
                  {post.content}
                </p>

                {/* Sub-tags */}
                <div className="flex gap-1.5 flex-wrap">
                  {post.tags.map(t => (
                    <span key={t} className="text-[9px] text-[#B32323] bg-[#B32323]/5 px-2 py-0.5 rounded-full font-semibold">
                      #{t}
                    </span>
                  ))}
                </div>

                {/* Photo grid inside circles if any */}
                {post.id === 'p1' && (
                  <div className="grid grid-cols-2 gap-2 rounded-xl overflow-hidden aspect-[16/9]">
                    <img
                      src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=300"
                      alt="Chinese mountain scroll"
                      className="w-full h-full object-cover"
                    />
                    <img
                      src="https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&q=80&w=300"
                      alt="Calligraphy text scroll"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {/* Interactions actions bar */}
                <div className="flex items-center justify-between border-t border-[#FAF7F2] pt-2.5 text-xs text-[#777] font-medium">
                  <div className="flex space-x-4">
                    <button
                      onClick={() => handleToggleLike(post.id)}
                      className={`flex items-center space-x-1.5 transition-colors ${
                        post.isLiked ? 'text-[#B32323]' : 'hover:text-[#222]'
                      }`}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${post.isLiked && 'fill-[#B32323] text-none'}`} />
                      <span>{post.likes}</span>
                    </button>
                    
                    <button
                      onClick={() => {
                        setActiveCommentPostId(activeCommentPostId === post.id ? null : post.id);
                      }}
                      className="flex items-center space-x-1.5 hover:text-[#222] transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{post.comments.length}</span>
                    </button>
                  </div>

                  <button
                    onClick={() => addToast('🔗 分享链接已生成，可复制发送至微信好友')}
                    className="flex items-center space-x-1 hover:text-[#222]"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>分享</span>
                  </button>
                </div>

                {/* Comment sub-list if exists */}
                {post.comments.length > 0 && (
                  <div className="bg-[#FAF7F2] rounded-xl p-3 space-y-2 mt-2 text-[11px] border border-[#FAF0E1]">
                    {post.comments.map((comment, index) => (
                      <div key={index} className="border-b border-[#FAF7F2] last:border-0 pb-1.5 last:pb-0">
                        <strong className="text-[#333]">{comment.author}：</strong>
                        <span className="text-[#555]">{comment.text}</span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Active comment text area */}
                {activeCommentPostId === post.id && (
                  <div className="flex items-center gap-2 mt-2 border-t border-[#FAF7F2] pt-2">
                    <input
                      type="text"
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      placeholder="畅谈你的学术看法..."
                      className="flex-1 bg-[#FAF7F2] text-xs px-2.5 py-1.5 rounded-lg border border-[#E8DDD0]"
                    />
                    <button
                      onClick={() => handleAddComment(post.id)}
                      className="bg-black text-white px-3 py-1.5 rounded-lg text-[10px] font-bold"
                    >
                      提交评论
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Quick upload card floating overlay */}
          <div className="bg-gradient-to-r from-[#B32323] to-[#8C1B1B] text-white p-4 rounded-2xl flex items-center justify-between text-xs shadow">
            <div>
              <p className="font-bold font-serif">记录你此刻的震撼吧！</p>
              <p className="opacity-80 mt-0.5">随时一键分享你的清源观察和登山足记迹</p>
            </div>
            <button
              onClick={() => {
                const comment = prompt('撰写我的学思日志体悟心得:');
                if (comment) {
                  const newPost = {
                    id: 'p_custom_' + Date.now(),
                    author: '林小智 (本尊)',
                    role: '组员',
                    avatar: '🎓',
                    time: '刚刚',
                    content: comment,
                    spot: '清源山 · 研学基地',
                    tags: ['随行手记', '新思路'],
                    likes: 0,
                    comments: [],
                    isLiked: false
                  };
                  setPosts([newPost, ...posts]);
                  addToast('🌈 日志发表成功，感谢你对优秀老子文化的分享！');
                }
              }}
              className="bg-white text-[#B32323] px-3.5 py-2 rounded-lg font-bold shrink-0 hover:bg-zinc-100 transition-colors"
            >
              发布新日志 📝
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
