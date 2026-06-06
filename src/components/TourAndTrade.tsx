import React, { useState, useEffect } from 'react';
import { Volume2, Award, QrCode, ShieldAlert, ShoppingBag, ShoppingCart, Check, Heart, Star, Sparkles, Navigation, Clock, CreditCard, ChevronRight, Share2, Save } from 'lucide-react';
import { Page, UserState, Goods } from '../types';
import { Fuziniu } from './Fuziniu';
import { MapInteractive } from './MapInteractive';
import { GOODS_LIST, MAP_SPOTS } from '../data';

interface TourAndTradeProps {
  activePage: Page;
  onNavigate: (page: Page) => void;
  user: UserState;
  addPoints: (points: number, reason: string) => void;
  selectedGoods: Goods;
  setSelectedGoods: (goods: Goods) => void;
  unlockedStamps: string[];
  setUnlockedStamps: (stamps: string[]) => void;
  addToast: (msg: string) => void;
  resetUserProgress: () => void;
}

export const TourAndTrade: React.FC<TourAndTradeProps> = ({
  activePage,
  onNavigate,
  user,
  addPoints,
  selectedGoods,
  setSelectedGoods,
  unlockedStamps,
  setUnlockedStamps,
  addToast,
  resetUserProgress,
}) => {
  // Page 9 State: 打卡任务
  const [activeCheckInSpot, setActiveCheckInSpot] = useState('老君岩');
  const [scannerOpen, setScannerOpen] = useState(false);
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'success'>('idle');
  const [stamps, setStamps] = useState<string[]>(unlockedStamps);

  // Page 14 State: AI导览讲解
  const [explainSpot, setExplainSpot] = useState('老君岩');
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(35); // 0-100%
  const [audioSeconds, setAudioSeconds] = useState(206); // 3m 26s
  const [audioQuizAnswer, setAudioQuizAnswer] = useState<string | null>(null);

  // Page 16 State: 商品详情 configurations
  const [goodsSpec, setGoodsSpec] = useState('单个装');
  const [goodsScent, setGoodsScent] = useState('檀香');
  const [goodsCount, setGoodsCount] = useState(1);

  // Page 10 State: 确认订单 computations
  const [pointsDeductionActive, setPointsDeductionActive] = useState(true);

  // Simulate audio player timing
  useEffect(() => {
    let interval: any = null;
    if (audioPlaying) {
      interval = setInterval(() => {
        setAudioSeconds((prev) => {
          if (prev >= 520) {
            setAudioPlaying(false);
            return 520;
          }
          return prev + 1;
        });
        setAudioProgress((prev) => (prev >= 100 ? 100 : prev + 0.5));
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [audioPlaying]);

  useEffect(() => {
    setUnlockedStamps(stamps);
  }, [stamps]);

  const handleStartScanner = () => {
    setScannerOpen(true);
    setScanState('scanning');
    setTimeout(() => {
      setScanState('success');
      setTimeout(() => {
        setScannerOpen(false);
        setScanState('idle');
        
        // Add stamp if not earned is key
        if (!stamps.includes(activeCheckInSpot)) {
          const updated = [...stamps, activeCheckInSpot];
          setStamps(updated);
          addPoints(50, `在清源山景区【${activeCheckInSpot}】打卡点扫码成功`);
          addToast(`🎉 扫码打卡成功！获得 50 积分并解锁【${activeCheckInSpot}】电子章`);
        } else {
          addToast(`📸 扫码打卡完成！你之前已经集过【${activeCheckInSpot}】的电子章了哦`);
        }
      }, 1000);
    }, 1800);
  };

  const handleAudioQuizSubmit = (option: string) => {
    setAudioQuizAnswer(option);
    if (option === 'C') { // C is 老子像
      addPoints(10, '答对老君岩知识随堂小问答');
      addToast('🎉 答对知识测试！获得 10 积分奖励');
    } else {
      addToast('❌ 答错了，请参考讲解内容重新听一下哦');
    }
  };

  const formatAudioTime = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const secs = sec % 60;
    return `${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Pricing computations for Page 10
  const originalTotalPrice = 152; // 38% reduction toggle
  const discountCoupon = 10;
  const pointsOffsetVal = pointsDeductionActive ? 18 : 0;
  const finalPrice = originalTotalPrice - discountCoupon - pointsOffsetVal;

  return (
    <div className="font-sans">
      {/* ----------------- PAGE 8: 文旅导览 ----------------- */}
      {activePage === Page.TOUR_MAP && (
        <div className="space-y-4">
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm relative">
            <span className="text-[9px] bg-emerald-600 text-white px-1.5 py-0.5 rounded font-mono float-right">
              运营中
            </span>
            <span className="text-[10px] text-[#A48763] font-bold block uppercase">
              清源山游学地图
            </span>
            <h3 className="text-base font-bold text-[#222] font-serif mt-0.5">清源智者 · 慧学导览</h3>
            <p className="text-[11.5px] text-[#777] mt-1 leading-snug">
              泉州丰泽区清源山 ➔ 开放时段：06:00 - 18:30 (景区客服 0595-22776775)
            </p>
          </div>

          {/* Interactive Landscape map component */}
          <MapInteractive
            onStartAudioTour={(spotName) => {
              setExplainSpot(spotName);
              setAudioPlaying(true);
              addToast(`🎤 正在开启【${spotName}】智能AI讲解音频`);
              onNavigate(Page.AI_TOUR_EXPLAIN);
            }}
            onGoCheckIn={(spotName) => {
              setActiveCheckInSpot(spotName);
              addToast(`🎯 引导至【${spotName}】实地打卡任务点`);
              onNavigate(Page.CHECK_IN);
            }}
            onStartRoute={(routeName) => {
              addToast(`🗺️ 景区游学路径变更为：${routeName}`);
            }}
          />

          {/* Guide rule details */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm text-xs text-[#555] space-y-2">
            <h4 className="font-bold text-[#222] font-serif">游学安全准则：</h4>
            <ul className="list-disc pl-4 space-y-1 text-[#666] leading-relaxed">
              <li>清源山多古道和绿阶，请严格遵照安全辅道攀登游玩，避开险峰。</li>
              <li>老君造像是宋代国家级历史文物瑰宝，请爱护文物，严禁踩踏或涂写。</li>
              <li>如遇暴风雨气温骤降，可打卡小程序中的研学求助联系导师电话。</li>
            </ul>
          </div>
        </div>
      )}

      {/* ----------------- PAGE 9: 打卡任务 ----------------- */}
      {activePage === Page.CHECK_IN && (
        <div className="space-y-4">
          {/* Active spot detail */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[9px] bg-[#B32323] text-white px-1.5 py-0.5 rounded font-bold font-mono">
                第 4/5 关景点打卡
              </span>
              <h3 className="text-sm font-bold text-[#222] mt-1">{activeCheckInSpot}</h3>
              <p className="text-[11px] text-[#777]">
                老君造像是闽南地区现存最具开阔智慧代表的千年石壁奇迹。
              </p>
            </div>
          </div>

          {/* Simulated QR scanner action wrapper */}
          <div className="bg-black text-white rounded-2xl p-6 text-center border border-zinc-800 relative overflow-hidden flex flex-col items-center justify-center min-h-[220px]">
            {scannerOpen ? (
              <div className="space-y-4 z-10 w-full flex flex-col items-center">
                <div className="w-32 h-32 border-2 border-dashed border-[#B32323] rounded-lg relative flex items-center justify-center animate-pulse">
                  <div className="absolute inset-x-2 top-0 h-[2px] bg-[#B32323] animate-bounce shadow"></div>
                  <QrCode className="w-16 h-16 text-[#A48763]" />
                </div>
                
                <p className="text-xs text-[#A48763] font-bold animate-pulse">
                  {scanState === 'scanning' ? '📷 AI摄像头正在锁定打卡牌二维码...' : '🎉 二维码信息识别完毕'}
                </p>
              </div>
            ) : (
              <div className="space-y-4 z-10 w-full flex flex-col items-center justify-center">
                <button
                  onClick={handleStartScanner}
                  className="w-16 h-16 bg-[#B32323] hover:bg-[#971E1E] rounded-full flex items-center justify-center shadow-lg transform active:scale-95 transition-all text-white"
                >
                  <QrCode className="w-8 h-8" />
                </button>
                <div>
                  <h4 className="text-xs font-bold font-serif">请确认学员在景点打卡立柱前</h4>
                  <p className="text-[10px] text-zinc-400 mt-1">
                    点击此键，模拟唤起手机摄像头进行扫描打卡。
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Stamp collections card */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm space-y-3">
            <div className="flex justify-between items-center pb-1.5 border-b border-[#FAF7F2]">
              <h4 className="text-xs text-[#A48763] font-bold uppercase tracking-wide">
                清源研学电子印章专册
              </h4>
              <span className="text-[10px] text-[#B32323] font-bold">
                已集：{stamps.length} 枚
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2 pt-1 text-center font-sans">
              {[
                { name: '清源山门', icon: '⛩️' },
                { name: '老君岩', icon: '🗿' },
                { name: '天湖', icon: '🌊' },
                { name: '弥陀岩', icon: '⛰️' },
                { name: '南台岩', icon: '🛕' },
              ].map((st) => {
                const acquired = stamps.includes(st.name) || st.name === '清源山门' || st.name === '南台岩';
                return (
                  <div key={st.name} className="flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center border text-base relative ${
                      acquired
                        ? 'border-[#B32323] bg-[#B32323]/5 text-black'
                        : 'border-[#E8DDD0] bg-zinc-50 opacity-40 text-stone-300'
                    }`}>
                      {acquired && (
                        <span className="absolute -bottom-1 -right-1 text-[8px] bg-[#B32323] text-white p-0.5 rounded-full leading-none font-bold">
                          ✓
                        </span>
                      )}
                      <span>{st.icon}</span>
                    </div>
                    <span className="text-[8px] text-[#444] font-medium mt-1 uppercase tracking-tighter truncate w-full">
                      {st.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Companion advice Cow */}
          <div className="bg-[#FAF7F2] border border-[#E8DDD0] p-3 rounded-xl flex gap-3 text-xs leading-relaxed text-[#555]">
            <Fuziniu expression="guide" size={36} className="flex-shrink-0" />
            <p>
              “哇！真厉害！扫码成功即可激活 <strong>+50</strong> 国学成长积分。集齐全部印章还能额外兑换我的定制联名纪念卡和成长成绩单噢！”
            </p>
          </div>

          <button
            onClick={() => {
              addToast('🎯 正在行进至天湖大坝，注意脚下安全');
              onNavigate(Page.TOUR_MAP);
            }}
            className="w-full bg-[#B32323] hover:bg-[#971E1E] text-white text-xs font-bold py-3 px-4 rounded-xl shadow transition-transform transform active:scale-95 text-center flex items-center justify-center gap-1.5"
          >
            <span>返回地图，寻找下一站：天湖</span>
          </button>
        </div>
      )}

      {/* ----------------- PAGE 14: AI导览讲解 ----------------- */}
      {activePage === Page.AI_TOUR_EXPLAIN && (
        <div className="space-y-4">
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm text-center space-y-3 relative overflow-hidden">
            <span className="text-[10px] text-[#A48763] font-bold block bg-[#FAF7F2] w-max mx-auto px-2 py-0.5 rounded border border-[#E8DDD0]/60">
              正在实地听讲解 🎙️
            </span>
            <Fuziniu expression="teach" size={70} className="mx-auto" />
            <h3 className="font-serif text-base font-bold text-[#222]">
              {explainSpot} · AI智能语音说原籍
            </h3>

            {/* Audio waveforms lines */}
            <div className="flex justify-center items-center gap-1.5 py-2.5 h-12">
              {[15, 30, 24, 45, 12, 38, 20, 34, 42, 16, 28, 44, 22].map((height, i) => (
                <span
                  key={i}
                  className="w-1 bg-[#B32323] rounded-full transition-all duration-300"
                  style={{
                    height: audioPlaying ? `${height}px` : '4px',
                    opacity: audioPlaying ? 1 : 0.4,
                  }}
                />
              ))}
            </div>

            {/* Progress lines */}
            <div className="space-y-1">
              <div className="relative w-full bg-[#E8DDD0] h-1 rounded-full cursor-pointer overflow-hidden">
                <div className="bg-[#B32323] h-full" style={{ width: `${audioProgress}%` }}></div>
              </div>
              <div className="flex justify-between text-[9px] text-[#888] font-mono select-none">
                <span>{formatAudioTime(audioSeconds)}</span>
                <span>全程 08:40</span>
              </div>
            </div>

            {/* Control action buttons */}
            <div className="flex items-center justify-center gap-4 pt-1">
              <button
                onClick={() => {
                  setAudioSeconds(Math.max(0, audioSeconds - 15));
                  setAudioProgress(Math.max(0, audioProgress - 3));
                  addToast('⏪ 音频已后退 15 秒');
                }}
                className="text-xs bg-[#FAF7F2] border border-[#E8DDD0] px-3 py-1.5 rounded-lg font-bold"
              >
                退15秒
              </button>
              <button
                onClick={() => {
                  setAudioPlaying(!audioPlaying);
                  addToast(audioPlaying ? '⏸️ 已暂停 AI 语音讲解' : '▶️ 正在播放 AI 语音讲解');
                }}
                className="bg-[#B32323] hover:bg-[#971E1E] text-white text-xs font-bold px-6 py-2 rounded-full shadow-md"
              >
                {audioPlaying ? '暂停' : '播 放'}
              </button>
              <button
                onClick={() => {
                  setAudioSeconds(Math.min(520, audioSeconds + 15));
                  setAudioProgress(Math.min(100, audioProgress + 3));
                  addToast('⏩ 音频已快进 15 秒');
                }}
                className="text-xs bg-[#FAF7F2] border border-[#E8DDD0] px-3 py-1.5 rounded-lg font-bold"
              >
                进15秒
              </button>
            </div>
          </div>

          {/* Detail explanation texts */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm text-xs text-[#555] space-y-2 leading-relaxed">
            <h4 className="font-bold text-[#222] font-serif flex items-center justify-between border-b border-[#FAF7F2] pb-1.5">
              <span>经典讲义释文摘录</span>
              <span className="text-[10px] text-[#A48763] font-bold">宋代文化雕凿</span>
            </h4>
            <p>
              老君岩是清源山自然风景区的道冠核心。石像席地端居，面容刻画得极为丰满睿智，嘴角微含一抹看破红尘、笑而不语的绝妙淡然。
            </p>
            <p>
              历经一千多年的自然风化磨砺，老子的体态线条依然显得极为流动畅达，可以说是中国“道法自然、抱朴守一”道家朴素生态真谛的巍峨不朽见证！
            </p>
          </div>

          {/* Quick Quiz checking comprehension */}
          <div className="bg-[#FAF7F2] border border-[#E8DDD0] rounded-xl p-4 shadow-sm text-xs">
            <h4 className="font-bold text-[#B32323] font-serif mb-2">💡 听讲快闪小问答</h4>
            <p className="text-[#222] leading-relaxed mb-3">
              在唐宋经典考据中，老君岩巨雕像全身采用的是何种原材质石块整体开凿雕磨而成的？
            </p>

            <div className="space-y-2">
              {[
                { key: 'A', text: '天然花岗岩原生山体整岩，借坡度造型。' },
                { key: 'B', text: '由九江青石拼砌拼接雕塑，严防风化。' },
                { key: 'C', text: '由纯汉白玉玉髓历经皇家巧匠精雕而成。' },
              ].map((opt) => (
                <button
                  key={opt.key}
                  disabled={audioQuizAnswer !== null}
                  onClick={() => handleAudioQuizSubmit(opt.key)}
                  className={`w-full text-left p-2.5 rounded-lg border text-[11px] transition-all flex items-center gap-2 ${
                    audioQuizAnswer === opt.key
                      ? opt.key === 'A'
                        ? 'bg-emerald-50 border-emerald-500 text-emerald-800 font-bold'
                        : 'bg-rose-50 border-rose-500 text-rose-800'
                      : 'bg-white border-[#E8DDD0] text-[#555]'
                  }`}
                >
                  <span className="font-mono text-[10px] font-bold">{opt.key}</span>
                  <span>{opt.text}</span>
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => {
              addToast('🎯 行行重行行，向着天湖大坝行军！');
              onNavigate(Page.TOUR_MAP);
            }}
            className="w-full bg-[#B32323] hover:bg-[#971E1E] text-white text-xs font-bold py-3 px-4 rounded-xl shadow text-center"
          >
            返回景区地图，找寻天湖打卡点
          </button>
        </div>
      )}

      {/* ----------------- PAGE 16: 商品详情 ----------------- */}
      {activePage === Page.GOODS_DETAIL && (
        <div className="space-y-4">
          {/* Carousel image banner */}
          <div className="h-[200px] bg-gradient-to-b from-[#A48763]/20 via-[#FAF7F2] to-[#E8DDD0] rounded-2xl relative overflow-hidden flex flex-col justify-end p-4">
            {/* Visual aesthetic setup for essential stone */}
            <div className="absolute inset-x-0 top-6 flex items-center justify-center font-serif text-[48px] text-[#A48763]/10 tracking-widest select-none pointer-events-none">
              道家散香
            </div>
            
            <div className="mx-auto w-24 h-24 bg-white/40 border border-[#E8DDD0] rounded-2xl flex items-center justify-center text-4xl shadow-inner animate-pulse mb-6 select-none">
              🗿
            </div>

            <div className="flex justify-between items-center z-10 text-xs">
              <span className="bg-black/80 text-white px-2 py-0.5 rounded text-[10px]">
                老君岩艺术原坯散香石
              </span>
              <span className="text-[#B32323] font-bold uppercase text-[10px]">热销 268 盒</span>
            </div>
          </div>

          {/* Goods details config cards */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm text-xs space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[10px] bg-[#B32323]/10 text-[#B32323] font-bold px-1.5 py-0.5 rounded tracking-wider uppercase mb-1 inline-block">
                  老字联名非遗文创
                </span>
                <h3 className="font-serif text-sm font-bold text-[#222]">
                  {selectedGoods.name}
                </h3>
                <p className="text-[11px] text-[#777] mt-0.5">
                  精选清源研磨陶红土、手工非遗修面，檀香静息，福佑长伴。
                </p>
              </div>
              
              <div className="text-right flex-shrink-0">
                <span className="text-lg font-black text-[#B32323] block">
                  ￥{selectedGoods.price}.00
                </span>
                <span className="text-[9px] text-[#A48763] font-bold">成长积分可抵扣</span>
              </div>
            </div>

            {/* Selector spec layout */}
            <div className="border-t border-[#FAF7F2] pt-3 space-y-2.5">
              <div>
                <span className="text-[10px] text-[#A48763] font-bold block mb-1">
                  选择礼盒包装规格：
                </span>
                <div className="flex gap-2">
                  {['单个装', '双件结伴礼盒装'].map((spec) => (
                    <button
                      key={spec}
                      onClick={() => setGoodsSpec(spec)}
                      className={`px-3 py-1.5 rounded-lg border text-[11px] font-bold transition-all ${
                        goodsSpec === spec
                          ? 'border-[#B32323] bg-[#B32323]/5 text-[#B32323]'
                          : 'border-[#E8DDD0] bg-white text-[#555]'
                      }`}
                    >
                      {spec}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[10px] text-[#A48763] font-bold block mb-1">
                  挑选配送天然香精：
                </span>
                <div className="flex gap-2">
                  {['檀香', '茉莉香', '高山古茗'].map((scent) => (
                    <button
                      key={scent}
                      onClick={() => setGoodsScent(scent)}
                      className={`px-3 py-1.5 rounded-lg border text-[11px] font-bold transition-all ${
                        goodsScent === scent
                          ? 'border-[#B32323] bg-[#B32323]/5 text-[#B32323]'
                          : 'border-[#E8DDD0] bg-white text-[#555]'
                      }`}
                    >
                      {scent}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Customer Reviews and parameters */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm text-xs space-y-3">
            <h4 className="font-serif font-bold text-[#222]">
              📜 非遗文论阐述与寓意
            </h4>
            <p className="text-[#666] leading-relaxed">
              老君岩造像是道家文化的宏阔象征。扩香石外型借鉴宋刻，将古朴山石质地与中国传统香道合二为一，宁息思虑。
            </p>

            <div className="border-t border-[#FAF7F2] pt-3">
              <span className="text-[10px] text-[#A48763] font-bold block mb-2">
                学员好评：
              </span>
              <div className="space-y-2">
                <div className="p-2.5 bg-[#FAF7F2] rounded-lg border border-[#E8DDD0]/40 text-[11px]">
                  <p className="font-bold text-[#333]">清风明月（华大研友）：</p>
                  <p className="text-[#555] mt-0.5 mt-0.5">“真的很精致，滴上几滴檀香放在宿舍书桌前，读道德经心里瞬间沉静下来，设计得太棒了。”</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom fixed shopping actions */}
          <div className="flex border-t border-[#E8DDD0]/50 pt-3 gap-2">
            <button
              onClick={() => addToast('❤️ 文创好物已加入您的心愿收藏')}
              className="px-4 py-2 border border-[#E8DDD0] text-zinc-600 rounded-lg text-xs font-bold font-sans hover:bg-[#F3EFE6]"
            >
              收藏
            </button>
            <button
              onClick={() => {
                addToast('🛒 已将老君原石扩香石置入非遗购物车！');
                onNavigate(Page.CONFIRM_ORDER);
              }}
              className="px-4 py-2 bg-black text-white hover:bg-zinc-800 rounded-lg text-xs font-bold"
            >
              加入购物车
            </button>
            <button
              onClick={() => onNavigate(Page.CONFIRM_ORDER)}
              className="flex-1 bg-[#B32323] hover:bg-[#971E1E] text-white text-xs font-bold py-2 px-4 rounded-lg shadow-sm transition-transform active:scale-95 text-center flex items-center justify-center gap-1.5"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>立即购买 (用积分抵扣)</span>
            </button>
          </div>
        </div>
      )}

      {/* ----------------- PAGE 10: 确认订单 ----------------- */}
      {activePage === Page.CONFIRM_ORDER && (
        <div className="space-y-4">
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm text-xs space-y-3">
            <h4 className="text-[13px] font-bold text-[#222] font-serif border-b border-[#FAF7F2] pb-1.5 flex items-center gap-1.5 text-[#B32323]">
              <ShoppingBag className="w-4 h-4" />
              智研清源非遗文创官方旗舰店
            </h4>

            {/* List the selected goods info */}
            <div className="flex gap-3 text-xs leading-normal pb-3 border-b border-[#FAF7F2]">
              <span className="text-3xl bg-[#FCFAF5] border border-[#FAF0E1] w-12 h-12 rounded-xl flex items-center justify-center select-none shrink-0 font-sans">
                🗿
              </span>
              <div>
                <h5 className="font-bold text-[#222]">{selectedGoods.name}</h5>
                <p className="text-[10px] text-[#777] mt-0.5">规格：{goodsSpec} / 檀香天然香精配</p>
                <div className="flex justify-between items-center mt-1.5">
                  <span className="text-[#B32323] font-bold">￥{selectedGoods.price}.00</span>
                  <span className="text-[10px] text-[#999] font-mono">数量 x 1</span>
                </div>
              </div>
            </div>

            {/* List secondary goods for checkout to look authentic and matches the original list of Page 10 */}
            <div className="flex gap-3 text-xs leading-normal pb-3 border-b border-[#FAF7F2] opacity-75">
              <span className="text-3xl bg-[#FCFAF5] border border-[#FAF0E1] w-12 h-12 rounded-xl flex items-center justify-center select-none shrink-0 font-sans">
                🐂
              </span>
              <div>
                <h5 className="font-bold text-[#222]">泉小牛 · 夫子牛联名国学手办</h5>
                <p className="text-[10px] text-[#777] mt-0.5">规格：朱砂红学者定制外包款</p>
                <div className="flex justify-between items-center mt-1.5">
                  <span className="text-[#B32323] font-bold">￥68.00</span>
                  <span className="text-[10px] text-[#999] font-mono">数量 x 1</span>
                </div>
              </div>
            </div>

            {/* Delivery address card */}
            <div className="pt-2 text-xs space-y-1 text-[#555]">
              <span className="text-[10px] text-[#A48763] font-bold block">
                收货人及景区宿地地址：
              </span>
              <p className="font-bold text-[#222]">林小智 (138 8888 8888)</p>
              <p className="text-[11px] text-[#777]">福建省泉州市丰泽区清源山门风景区游客服务中心宿馆一号阁</p>
            </div>
          </div>

          {/* Toggle of points deduction */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm flex items-center justify-between text-xs">
            <div className="space-y-0.5">
              <span className="font-bold text-[#222] block">
                消耗积分进行抵扣：
              </span>
              <p className="text-[10px] text-[#777]">
                当前可用积分为 <strong>860分</strong>，可全额抵减 <strong>￥18.00</strong>
              </p>
            </div>

            <button
              onClick={() => {
                setPointsDeductionActive(!pointsDeductionActive);
                addToast(pointsDeductionActive ? '❌ 积分抵扣已取消' : '🎉 已抵扣 18 元');
              }}
              className={`w-10 h-6 rounded-full transition-colors flex items-center p-0.5 ${
                pointsDeductionActive ? 'bg-[#B32323]' : 'bg-[#E8DDD0]'
              }`}
            >
              <span className={`w-5 h-5 bg-white rounded-full shadow-sm transform transition-transform ${
                pointsDeductionActive ? 'translate-x-4' : 'translate-x-0'
              }`} />
            </button>
          </div>

          {/* Pricing detail computation */}
          <div className="bg-[#FAF7F2] border border-[#E8DDD0] rounded-xl p-4 text-xs space-y-2 text-[#555]">
            <div className="flex justify-between">
              <span>商品金额总计</span>
              <span>￥{originalTotalPrice}.00</span>
            </div>
            <div className="flex justify-between">
              <span>新学员特享优惠券</span>
              <span>-￥10.00</span>
            </div>
            <div className="flex justify-between">
              <span>国学积分抵扣项</span>
              <span>-￥{pointsOffsetVal}.00</span>
            </div>
            <div className="flex justify-between text-[#B32323] font-bold border-t border-[#FAF7F2] pt-2">
              <span>实付金额</span>
              <span>￥{finalPrice}.00</span>
            </div>
          </div>

          {/* Submit order */}
          <button
            onClick={() => {
              addPoints(124, '购买清源山老君造像非遗周边扩香石等');
              addToast('💳 微信支付模拟完毕，订单支付成功！');
              onNavigate(Page.PAY_SUCCESS);
            }}
            className="w-full bg-[#B32323] text-white hover:bg-[#971E1E] text-xs font-extrabold py-3 px-4 rounded-xl shadow transition-transform transform active:scale-95 text-center"
          >
            确认提交并微信支付 ￥{finalPrice}.00
          </button>
        </div>
      )}

      {/* ----------------- PAGE 17: 支付成功 ----------------- */}
      {activePage === Page.PAY_SUCCESS && (
        <div className="space-y-4">
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-6 text-center shadow-sm relative overflow-hidden">
            <span className="text-4xl bg-emerald-500 text-white rounded-full p-2 w-14 h-14 mx-auto flex items-center justify-center shadow select-none animate-bounce mb-3">
              ✓
            </span>
            <h3 className="font-serif text-base font-bold text-[#222]">
              非遗周边特惠订单支付成功！
            </h3>
            <p className="text-[11.5px] text-[#777] mt-1 pr-1.5 leading-relaxed">
              感谢你支持弘扬道家思想，非遗同道，智学同行。
            </p>

            <div className="bg-[#FAF7F2] p-3 rounded-lg text-left text-[11px] text-[#555] space-y-1.5 mt-4 border border-[#E8DDD0]">
              <div className="flex justify-between">
                <span>订单账单编号：</span>
                <span className="font-mono text-[#222]">QY20250602171017392</span>
              </div>
              <div className="flex justify-between">
                <span>共收获国学积分：</span>
                <span className="font-bold text-[#B32323]">+124 积分</span>
              </div>
            </div>
          </div>

          {/* Unlocked memorial cards launchers */}
          <div className="bg-gradient-to-br from-[#B32323] to-[#7E1111] text-white p-4 rounded-2xl shadow-md border border-[#FAF7F2]/20 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="text-[9px] bg-amber-400 text-[#222] font-extrabold px-1.5 py-0.5 rounded tracking-wide font-mono">
                研学大礼包通牒
              </span>
              <h4 className="font-serif text-sm font-bold">已解锁结业名著联名纪念卡</h4>
              <p className="text-[11px] text-white/80">记录你的清源修养足迹，生成五维成长报告</p>
            </div>
            
            <button
              onClick={() => onNavigate(Page.MEMORIAL_CARD)}
              className="bg-white text-[#B32323] text-xs font-black px-3.5 py-2 rounded-lg hover:bg-[#FAF7F2] active:scale-95 transition-transform"
            >
              查看
            </button>
          </div>

          {/* Simple controls buttons */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <button
              onClick={() => onNavigate(Page.MY_PROFILE)}
              className="py-3 bg-white border border-[#E8DDD0] hover:bg-[#FAF7F2] rounded-xl font-bold text-center text-[#555]"
            >
              查看我的订单
            </button>
            <button
              onClick={() => onNavigate(Page.HOME)}
              className="py-3 bg-[#B32323] text-white hover:bg-[#971E1E] rounded-xl font-bold text-center"
            >
              回到研学首页
            </button>
          </div>
        </div>
      )}

      {/* ----------------- PAGE 18: 联名纪念卡 ----------------- */}
      {activePage === Page.MEMORIAL_CARD && (
        <div className="space-y-4">
          {/* Scroll design with calligraphic fonts and styles */}
          <div className="bg-[#FCFAF5] border-[3px] border-double border-[#A48763] rounded-2xl p-5 shadow-lg relative overflow-hidden text-center select-none font-serif text-[#222] min-h-[300px] bg-rice-paper">
            {/* Ink watermark background */}
            <div className="absolute text-[120px] font-black text-[#A48763]/[0.05] -bottom-10 right-4 font-serif pointer-events-none select-none">
              道
            </div>

            <div className="flex justify-between items-center mb-3">
              <span className="w-10 h-[1.5px] bg-[#A48763]/50"></span>
              <span className="text-[11px] font-bold text-[#A48763] uppercase tracking-widest leading-loose">
                智研清源 × 清源山老子文研社
              </span>
              <span className="w-10 h-[1.5px] bg-[#A48763]/50"></span>
            </div>

            <h3 className="font-semibold text-lg text-[#B32323] tracking-wider my-3 font-serif">
              老子国学之旅研学结业纪念卡
            </h3>

            {/* Red decorative seal */}
            <div className="absolute top-10 right-8 w-14 h-14 rounded-full border border-[#B32323] flex items-center justify-center font-bold text-[8px] text-[#B32323] opacity-35 rotate-3 pointer-events-none select-none uppercase font-serif">
              清源山<br />印玺证
            </div>

            <div className="text-left text-xs leading-relaxed space-y-3 font-sans my-4 px-1 text-[#3c3c3c]">
              <p>
                研学尊学员：<strong>林小智（华侨大学学者）</strong>
              </p>
              <p className="text-justify indent-6 text-[12px] text-[#444]">
                于 2025 年 06 月 02 日圆满达成清源山国学经典研学训练营全部修习与现场打卡考核任务，学分结业盘点合格，特颁布此联名证书，以资纪念！
              </p>
            </div>

            {/* Achievement bullet box */}
            <div className="grid grid-cols-4 gap-1.5 py-3 border-t border-b border-[#E8DDD0]/60 my-4 text-center font-sans">
              <div className="bg-white/80 p-1.5 rounded border border-[#E8DDD0]/50">
                <div className="text-[10px] text-[#888]">完成必修</div>
                <div className="text-xs font-extrabold text-[#B32323]">03 门课程</div>
              </div>
              <div className="bg-white/80 p-1.5 rounded border border-[#E8DDD0]/50">
                <div className="text-[10px] text-[#888]">观察写实</div>
                <div className="text-xs font-extrabold text-[#B32323]">92 分点评</div>
              </div>
              <div className="bg-white/80 p-1.5 rounded border border-[#E8DDD0]/50">
                <div className="text-[10px] text-[#888]">扫码集章</div>
                <div className="text-xs font-extrabold text-[#B32323]">05 经典印</div>
              </div>
              <div className="bg-white/80 p-1.5 rounded border border-[#E8DDD0]/50">
                <div className="text-[10px] text-[#888]">积分回馈</div>
                <div className="text-xs font-extrabold text-[#B32323]">{user.points} 积分</div>
              </div>
            </div>

            <p className="font-calligraphy text-base text-[#B32323] my-4 tracking-widest italic font-bold">
              “ 上善若水，润物无声。愿你怀揣经典智慧，继续美好人生！”
            </p>
          </div>

          {/* Option handles */}
          <div className="grid grid-cols-3 gap-2.5 text-xs text-[#555] font-bold">
            <button
              onClick={() => addToast('📸 纪念卡卡张图片已成功保存至您的本地相册。')}
              className="py-2.5 bg-white border border-[#E8DDD0] rounded-xl text-center flex items-center justify-center gap-1 hover:bg-[#F3EFE6]"
            >
              <Save className="w-3.5 h-3.5" />
              <span>保存相册</span>
            </button>
            <button
              onClick={() => addToast('📲 已生成结业卡分享二维码小卡张，随时分享至微信好友')}
              className="py-2.5 bg-white border border-[#E8DDD0] rounded-xl text-center flex items-center justify-center gap-1 hover:bg-[#F3EFE6]"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>分享好友</span>
            </button>
            <button
              onClick={() => {
                addToast('📊 正在开启数字成果可视化五维报告');
                onNavigate(Page.GROWTH_REPORT);
              }}
              className="col-span-1 py-1.5 bg-[#B32323] text-white hover:bg-[#971E1E] rounded-xl text-center flex items-center justify-center gap-1 shadow-sm"
            >
              <span>查看成长报告</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* ----------------- PAGE 20: 成长报告 ----------------- */}
      {activePage === Page.GROWTH_REPORT && (
        <div className="space-y-4">
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm text-center relative overflow-hidden">
            <Fuziniu expression="praise" size={60} className="mx-auto" />
            <h3 className="font-serif text-base font-bold text-[#222] mt-1.5">
              林小智同学数字研学结业报告
            </h3>
            <p className="text-[11.5px] text-[#777] leading-relaxed mt-0.5">
              在【清源山老子文化研习营】中，你达成了智、学、研、游、易五轴闭环！
            </p>
          </div>

          {/* Growth 5 axis score widgets */}
          <div className="bg-white border border-[#E8DDD0] rounded-2xl p-4 shadow-sm space-y-3 text-xs">
            <h4 className="font-serif font-bold text-[#222] border-b border-[#FAF7F2] pb-1.5">
              📊 「智、学、研、游、易」研学核心五维解析
            </h4>

            <div className="space-y-3 font-sans">
              <div>
                <div className="flex justify-between font-bold text-[#222] mb-1">
                  <span className="flex items-center gap-1">🧠 ① 智 ➔ AI智能规划推荐</span>
                  <span className="text-[#B32323]">完成1次 · 超越96% 研友</span>
                </div>
                <div className="w-full bg-[#E8DDD0] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#B32323] h-full" style={{ width: '90%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-bold text-[#222] mb-1">
                  <span className="flex items-center gap-1">📖 ② 学 ➔ 道德经81章主修</span>
                  <span className="text-[#B32323]">已学23节 · 观看286分钟</span>
                </div>
                <div className="w-full bg-[#E8DDD0] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#B32323] h-full" style={{ width: '85%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-bold text-[#222] mb-1">
                  <span className="flex items-center gap-1">🔬 ③ 研 ➔ 研学营实地成果说</span>
                  <span className="text-[#B32323]">总评分92分 · 表现优秀</span>
                </div>
                <div className="w-full bg-[#E8DDD0] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#B32323] h-full" style={{ width: '92%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-bold text-[#222] mb-1">
                  <span className="flex items-center gap-1">🧗 ④ 游 ➔ 景点打卡与行路</span>
                  <span className="text-[#B32323]">完成5处 · 步行累计6.2公里</span>
                </div>
                <div className="w-full bg-[#E8DDD0] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#B32323] h-full" style={{ width: '95%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between font-bold text-[#222] mb-1">
                  <span className="flex items-center gap-1">🛍️ ⑤ 易 ➔ 非遗周边文创加持</span>
                  <span className="text-[#B32323]">购买周边3件 · 全积分抵减</span>
                </div>
                <div className="w-full bg-[#E8DDD0] h-1.5 rounded-full overflow-hidden">
                  <div className="bg-[#B32323] h-full" style={{ width: '80%' }}></div>
                </div>
              </div>
            </div>
            
            <div className="bg-[#FAF7F2] p-3 rounded-lg border border-[#FAF0E1] text-[11px] text-[#555] leading-relaxed mt-2">
              <strong>结业成长综述：</strong>林小智学员完成了从线上AI智选推荐辅修到线下探秘研考并在学圈分享，最后凭着积分换购无上周边。实现了完美的『智学研游易一体化大闭环』，学力突飞猛涨！
            </div>
          </div>

          {/* Next advice recommend */}
          <div className="bg-[#FAF7F2] border border-[#E8DDD0] p-4 rounded-xl relative space-y-2 text-xs">
            <span className="absolute -top-2 px-1.5 bg-[#A48763] text-white rounded font-bold text-[9px] left-4">
              向你进阶推荐
            </span>
            <span className="text-[10px] text-[#A48763] font-bold block">解锁下一阶段深度课程</span>
            <p className="font-bold text-[#222] text-sm">
              闽南高道传统名刹深度考究营 (3天2晚)
            </p>
            <p className="text-[#555] text-[12px]">
              深入探访老道真武庙，拓碑铭印章，学制海洋茶饮包，探寻海心道学智慧。
            </p>
            <button
              onClick={() => {
                addToast('🚀 进阶海洋道营报名通道正在为你排期中...');
              }}
              className="text-[#B32323] font-bold block text-xs cursor-pointer"
            >
              立即咨询进阶营名额及章程 ➔
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <button
              onClick={() => {
                resetUserProgress();
                addToast('⚙️ 已重置研学大本营测试进度，可以重新体验啦！');
                onNavigate(Page.HOME);
              }}
              className="py-3 bg-white border border-[#E8DDD0] rounded-xl font-bold text-center text-[#777] hover:bg-[#FAF7F2] active:scale-95 transition-all"
            >
              模拟环境重置
            </button>
            <button
              onClick={() => onNavigate(Page.HOME)}
              className="py-3 bg-[#B32323] text-white hover:bg-[#971E1E] rounded-xl font-bold text-center active:scale-95 transition-all"
            >
              返回大本营
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
