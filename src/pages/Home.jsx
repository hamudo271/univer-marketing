import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowRight, CheckCircle2, TrendingUp, Zap, Users, ShieldCheck, Clock, MonitorPlay, Video, Share2, Smartphone, Plus, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import TextReveal from '../components/common/TextReveal';

// --- Animation Variants ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const scaleOnHover = {
  hover: { 
    y: -10,
    transition: { duration: 0.3, ease: "easeOut" }
  }
};

// --- Components ---

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg-primary transition-colors duration-500 border-b border-border-primary">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center opacity-5 dark:opacity-20 mix-blend-overlay" />
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mb-8 inline-block px-6 py-2 rounded-full border border-accent-primary/30 bg-accent-primary/5 text-accent-primary font-bold tracking-widest uppercase text-sm"
        >
          Total Marketing Solution
        </motion.div>
        <h1 className="text-5xl md:text-8xl font-black text-text-primary mb-8 leading-[1.1] tracking-tighter">
          <TextReveal delay={0.4}>
            비즈니스 성장을 위한 <br />
          </TextReveal>
          <TextReveal delay={0.6}>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-500 dark:to-purple-500">크리에이티브 파트너.</span>
          </TextReveal>
        </h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto leading-relaxed font-medium mb-12"
        >
          단순 제작을 넘어, 기획부터 마케팅 성과까지 책임지는<br className="hidden md:block" />
          DCDcompany만의 올인원 솔루션을 경험하세요.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-5 bg-text-primary text-bg-primary rounded-full font-bold text-lg hover:bg-accent-primary hover:text-white transition-all duration-300 hover:scale-105 active:scale-95">
            Start Project <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

const Marquee = () => {
  const clients = ['Samsung', 'LG', 'Hyundai', 'SK', 'Naver', 'Kakao', 'Coupang', 'Woowa Bros', 'Toss', 'Krafton'];
  return (
    <div className="py-8 bg-black text-white overflow-hidden border-y border-white/10">
      <motion.div 
        className="flex whitespace-nowrap gap-20"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
      >
        {[...clients, ...clients, ...clients].map((client, i) => (
          <span key={i} className="text-3xl font-bold text-white/30 uppercase tracking-tighter hover:text-white transition-colors cursor-default">
            {client}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

const SecretsSection = () => {
  const secrets = [
    { title: "철저한 시장 분석 (Market Fit)", desc: "감으로 만드는 콘텐츠는 실패합니다. 경쟁사 분석과 타겟 오디언스 니즈 파악을 통해 '터질 수밖에 없는' 기획을 설계합니다." },
    { title: "데이터 기반 의사결정 (Data Driven)", desc: "모든 크리에이티브는 데이터에서 출발합니다. 시청 지속 시간, 이탈 구간, 클릭률(CTR) 데이터를 분석하여 성과를 최적화합니다." },
    { title: "전환율 최적화 (Conversion)", desc: "단순 조회수뿐만 아니라, 실제 구매와 문의로 이어지는 '전환(Conversion)'에 집중합니다. 비즈니스 성장이 우리의 유일한 목표입니다." }
  ];

  return (
    <section className="relative py-40 bg-black text-white overflow-hidden">
       {/* Ambient Light */}
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          className="mb-24 flex flex-col items-center text-center"
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 font-bold tracking-widest uppercase text-sm">
              Core Competency
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
            성공하는 브랜드의<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-500">숨겨진 마케팅 공식</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {secrets.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative p-10 rounded-[2.5rem] bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-md overflow-hidden hover:border-blue-500/50 hover:shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)] transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-white/10 to-transparent border border-white/20 backdrop-blur-xl flex items-center justify-center mb-8 shadow-[0_8px_32px_rgba(0,0,0,0.3)] group-hover:scale-110 transition-transform duration-500 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]">
                   <div className="text-blue-400">
                     <CheckCircle2 size={32} />
                   </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-200 transition-colors">
                  {item.title}
                </h3>
                <p className="text-white/60 leading-relaxed group-hover:text-white/80 transition-colors">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const GrowthStepsSection = () => {
  return (
    <section className="relative py-40 bg-zinc-950 text-white overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6 relative z-10">
         <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          className="mb-24 text-center"
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 font-bold tracking-widest uppercase text-sm">
              Growth Strategy
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6">
            확실한 성장을 위한<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">5단계 로드맵</span>
          </h2>
        </motion.div>

        <div className="space-y-8">
          {[
            {
              step: "Step 1",
              title: "시장 진단 및 경쟁사 저격",
              desc: [
                "경쟁사의 성공/실패 요인 정밀 분석",
                "블루오션 키워드 발굴 및 포지셔닝",
                "타겟 오디언스 페르소나 정의"
              ]
            },
            {
              step: "Step 2",
              title: "퍼널(Funnel) 설계",
              desc: [
                "노출(Impression) -> 유입(Click) -> 전환(Conversion) 구조 설계",
                "이탈률을 최소화하는 후킹(Hooking) 요소 배치",
                "고객 여정(Customer Journey)에 맞춘 콘텐츠 로드맵"
              ]
            },
            {
              step: "Step 3",
              title: "크리에이티브 제작",
              desc: [
                "단순 영상미가 아닌 '소구점'을 타격하는 콘텐츠 제작",
                "카피라이팅 심리학 적용",
                "브랜드 아이덴티티를 강화하는 톤앤매너 구축"
              ]
            },
            {
              step: "Step 4",
              title: "성과 분석 및 최적화 (PDCA)",
              desc: [
                "A/B 테스트를 통한 성과 검증",
                "데이터 기반의 지속적인 콘텐츠 디벨롭",
                "ROAS(광고 수익률) 극대화 전략 실행"
              ]
            },
            {
               step: "Step 5",
               title: "스케일업 (Scale-Up)",
               desc: [
                 "검증된 위너(Winner) 콘텐츠의 매체 확장",
                 "브랜드 팬덤 구축 및 커뮤니티화",
                 "지속 가능한 자동화 마케팅 시스템 구축"
               ]
             }
          ].map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm hover:border-purple-500/50 transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center p-8 md:p-12 gap-8">
                <div className="shrink-0 flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-white/10 to-transparent border border-white/20 shadow-inner backdrop-blur-xl group-hover:scale-110 transition-transform duration-500 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                   <span className="font-bold text-xl text-transparent bg-clip-text bg-gradient-to-br from-purple-400 to-pink-400">{item.step}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 group-hover:text-purple-300 transition-colors">{item.title}</h3>
                  <ul className="space-y-2">
                    {item.desc.map((line, i) => (
                      <li key={i} className="flex items-start gap-3 text-white/60 text-lg group-hover:text-white/80 transition-colors">
                        <span className="w-1.5 h-1.5 bg-purple-500 rounded-full mt-2.5 shrink-0 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
                        {line}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const SafetySection = () => {
  return (
    <section className="relative py-40 bg-black text-white overflow-hidden">
      {/* Ambient Background Light */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
          className="mb-24 text-center"
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-bold tracking-widest uppercase text-sm">
              Risk Free System
            </span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
            불확실한 마케팅,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">확실한 안전장치</span>는 필수입니다.
          </h2>
          <p className="text-white/60 text-xl leading-relaxed max-w-2xl mx-auto">
            "돈만 쓰고 효과가 없으면 어떡하지?"라는 걱정, DCDcompany이 지워드립니다.<br />
            말로만 하는 약속이 아닌, <span className="text-white font-bold underline decoration-blue-500/50 underline-offset-4">계약서에 명시된 책임 조항</span>으로 증명합니다.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Card 1 */}
          <motion.div 
            variants={fadeInUp} 
            whileHover={{ y: -10 }} 
            className="group relative p-12 rounded-[2.5rem] bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-md overflow-hidden transition-all duration-500 hover:border-blue-500/50 hover:shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-white/10 to-transparent border border-white/20 backdrop-blur-xl flex items-center justify-center mb-8 shadow-[0_8px_32px_rgba(0,0,0,0.3)] group-hover:scale-110 transition-transform duration-500 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.4)]">
                <ShieldCheck size={48} className="text-blue-400 drop-shadow-[0_0_15px_rgba(96,165,250,0.6)]" />
              </div>
              <h3 className="text-3xl font-bold mb-4 flex items-center gap-3">
                목표 미달성 시 
                <span className="text-blue-400">무상 추가 집행</span>
              </h3>
              <p className="text-white/60 text-lg leading-relaxed">
                자신이 없으면 시작하지도 않습니다. <br/>
                사전에 협의된 KPI(조회수, 도달률, 전환 등)에 미치지 못한다면,
                목표를 달성할 때까지 <span className="text-white font-bold">기간과 비용 상관없이 책임을 다해 추가 마케팅</span>을 진행합니다.
              </p>
            </div>
          </motion.div>
          
          {/* Card 2 */}
          <motion.div 
            variants={fadeInUp} 
            whileHover={{ y: -10 }} 
            className="group relative p-12 rounded-[2.5rem] bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-md overflow-hidden transition-all duration-500 hover:border-purple-500/50 hover:shadow-[0_0_50px_-12px_rgba(168,85,247,0.3)]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-white/10 to-transparent border border-white/20 backdrop-blur-xl flex items-center justify-center mb-8 shadow-[0_8px_32px_rgba(0,0,0,0.3)] group-hover:scale-110 transition-transform duration-500 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                <Users size={48} className="text-purple-400 drop-shadow-[0_0_15px_rgba(192,132,252,0.6)]" />
              </div>
              <h3 className="text-3xl font-bold mb-4 flex items-center gap-3">
                소통의 부재 없는 
                <span className="text-purple-400">'진짜' 전담팀</span>
              </h3>
              <p className="text-white/60 text-lg leading-relaxed">
                공장형 대행사의 기계적인 답변에 지치셨나요? <br/>
                DCDcompany은 단순 CS 직원이 아닌, 프로젝트 성격을 가장 잘 이해하는
                <span className="text-white font-bold"> 전담 PM과 디렉터가 배정</span>되어 긴급 이슈에도 즉각 대응하며 매일 성과를 공유합니다.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const steps = [
    { step: "01", title: "마케팅 문의 및 진단", desc: "현재 브랜드 상황과 마케팅 목표를 정밀 진단합니다." },
    { step: "02", title: "전략 제안 (Proposal)", desc: "경쟁사 분석을 기반으로 최적의 마케팅 전략을 수립하여 제안합니다." },
    { step: "03", title: "계약 및 킥오프", desc: "전담팀을 배정하고 구체적인 실행 로드맵을 확정합니다." },
    { step: "04", title: "콘텐츠 기획/제작", desc: "소구점이 명확한 고퀄리티 크리에이티브를 제작합니다." },
    { step: "05", title: "캠페인 실행 (On-Air)", desc: "타겟 오디언스에게 최적화된 채널로 콘텐츠를 배포합니다." },
    { step: "06", title: "성과 분석 (Analytics)", desc: "데이터 트래킹을 통해 성과를 분석하고 리포트를 제공합니다." },
    { step: "07", title: "인사이트 도출 및 최적화", desc: "분석 결과를 토대로 다음 캠페인의 효율을 극대화합니다." }
  ];

  return (
    <section className="relative py-40 bg-black text-white overflow-hidden border-t border-white/5">
       {/* Ambient Light */}
       <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-24">
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
             className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 font-bold tracking-widest uppercase text-sm">
              Workflow
            </span>
          </motion.div>
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="text-4xl md:text-6xl font-black"
          >
            성공을 만드는<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">7단계 프로세스</span>
          </motion.h2>
        </div>
        
        <div className="relative border-l-2 border-white/10 ml-6 md:ml-0 md:border-l-0 md:border-t-2 md:grid md:grid-cols-4 lg:grid-cols-7">
          {steps.map((item, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative pl-12 md:pl-0 md:pt-12 pb-12 md:pb-0 group"
            >
              {/* Dot for timeline */}
              <div className="absolute left-[-9px] top-0 md:left-0 md:top-[-9px] w-[16px] h-[16px] rounded-full bg-zinc-800 border-4 border-black group-hover:bg-emerald-500 transition-colors duration-300 z-10 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
              
              <div className="pr-6 md:pr-4">
                 <div className="text-4xl font-black text-white/10 mb-4 group-hover:text-emerald-500/50 transition-colors duration-300">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-emerald-400 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed group-hover:text-white/80 transition-colors duration-300">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PricingSection = () => {
  const marketingPackages = [
    { title: "유튜브 채널 운영 대행 (Full Care)", staff: "총괄 PD / 기획자 / 촬영 / 편집 / 디자인", period: "월 단위 계약", features: ["채널 브랜딩 및 방향성 기획", "콘텐츠 정기 업로드 및 채널 관리", "전문 촬영팀 및 스튜디오 지원", "알고리즘 최적화(SEO) 및 성과 분석", "커뮤니티/댓글 소통 관리"] },
    { title: "프리미엄 기획/컨설팅 (Planning)", staff: "시니어 기획자 / 데이터 분석가", period: "프로젝트 단위", features: ["경쟁사 심층 분석 및 벤치마킹", "타겟 오디언스 분석 및 페르소나 설정", "조회수 보장형 기획안 및 스크립트", "썸네일/제목 A/B 테스트 전략", "월간 성과 리포트 및 인사이트 제공"] },
    { title: "고퀄리티 영상 제작 (Production)", staff: "전문 촬영팀 / 편집 / 모션그래픽", period: "건당 제작", features: ["시네마틱/예능형 등 모든 장르 소화", "몰입도를 높이는 전문 편집 기술", "상업용 라이선스 음원/자막/폰트 사용", "기업 홍보/제품 리뷰/스케치 영상 등", "수정 및 피드백 반영 시스템"] },
  ];

  const viralPackages = [
    { title: "숏폼 바이럴 마케팅 (Short-form)", staff: "기획 / 촬영 / 편집 / 바이럴 마케터", period: "월 8~12편 (협의)", features: ["릴스/틱톡/쇼츠 트렌드 분석 기반 제작", "후킹 요소 및 전환 유도 장치 설계", "인플루언서 섭외 및 콜라보레이션", "알고리즘 타겟팅 배포 및 확산 유도", "도달/조회수/전환 성과 분석"] },
    { title: "인스타그램 브랜딩 (Instagram)", staff: "브랜드 마케터 / 전문 디자이너", period: "월 관리", features: ["브랜드 톤앤매너 정립 및 피드 디자인", "카드뉴스/릴스 등 다양한 포맷 제작", "스토리/하이라이트 관리 및 고객 소통", "프로필 최적화 및 해시태그 전략", "잠재 고객 유입 및 팔로워 증대"] },
    { title: "퍼포먼스 광고 집행 (Ads)", staff: "퍼포먼스 마케터 / 소재 디자이너", period: "캠페인 단위", features: ["타겟 오디언스 설정 및 미디어 믹스", "고효율 광고 소재(영상/이미지) 제작", "메타/유튜브/구글/네이버 광고 집행", "실시간 성과 모니터링 및 예산 최적화", "ROAS 극대화 및 리타겟팅 전략"] },
  ];

  return (
    <section className="py-32 bg-bg-primary border-b border-border-primary">
      <div className="container mx-auto px-6">
        <div className="mb-24 text-center">
          <motion.span 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="inline-block px-4 py-1.5 rounded-full border border-accent-primary/30 bg-accent-primary/5 text-accent-primary font-bold tracking-widest uppercase text-sm mb-6"
          >
            Premium Solutions
          </motion.span>
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="text-4xl md:text-7xl font-black text-text-primary mb-8"
          >
            마케팅 올인원 솔루션
          </motion.h2>
          <motion.p 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="text-xl text-text-secondary max-w-2xl mx-auto"
          >
            "단순 대행이 아닙니다."<br/>
            비즈니스 성장의 파트너로서, <span className="text-accent-primary font-bold">확실한 성과</span>를 약속합니다.
          </motion.p>
        </div>

        <div className="space-y-32">
          {/* Main Marketing */}
          <div>
            <motion.div 
               initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
               className="flex items-center gap-4 mb-12"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <MonitorPlay className="text-white" size={24} />
              </div>
              <h3 className="text-3xl font-bold text-text-primary">
                유튜브 & 콘텐츠 마케팅
              </h3>
            </motion.div>
            
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {marketingPackages.map((pkg, i) => (
                <motion.div 
                  key={i} 
                  variants={fadeInUp}
                  whileHover={{ y: -10, transition: { duration: 0.3 } }}
                  className="group relative flex flex-col h-full bg-white/5 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 hover:border-blue-500/50 hover:shadow-[0_0_40px_-10px_rgba(59,130,246,0.2)] transition-all duration-500"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  <div className="relative z-10 flex-1">
                    <h4 className="text-2xl font-bold text-text-primary mb-6 leading-tight min-h-[64px] flex items-center">
                      {pkg.title}
                    </h4>
                    
                    <div className="flex flex-wrap gap-2 mb-8">
                       <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold border border-blue-500/20">
                         {pkg.period}
                       </span>
                       <span className="px-3 py-1 rounded-full bg-white/5 text-text-secondary text-xs border border-white/10">
                         {pkg.staff}
                       </span>
                    </div>

                    <ul className="space-y-4 mb-10">
                      {pkg.features.map((feat, j) => (
                        <li key={j} className="flex items-start gap-3 text-text-secondary text-sm leading-relaxed group-hover:text-text-primary transition-colors">
                          <div className="shrink-0 w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center mt-0.5">
                            <CheckCircle2 size={12} className="text-blue-400" />
                          </div>
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-auto">
                    <Link to="/contact" className="block w-full py-4 rounded-xl bg-white/5 border border-white/10 text-center font-bold text-text-primary hover:bg-blue-600 hover:border-blue-500 hover:text-white transition-all duration-300">
                      상담 신청하기
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Viral Marketing */}
          <div>
            <motion.div 
               initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
               className="flex items-center gap-4 mb-12"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center shadow-lg shadow-purple-500/20">
                <Smartphone className="text-white" size={24} />
              </div>
              <h3 className="text-3xl font-bold text-text-primary">
                숏폼 & 바이럴 마케팅
              </h3>
            </motion.div>

            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {viralPackages.map((pkg, i) => (
                <motion.div 
                  key={i} 
                  variants={fadeInUp}
                  whileHover={{ y: -10, transition: { duration: 0.3 } }}
                  className="group relative flex flex-col h-full bg-white/5 backdrop-blur-xl p-8 rounded-[2.5rem] border border-white/10 hover:border-purple-500/50 hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.2)] transition-all duration-500"
                >
                   <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div className="relative z-10 flex-1">
                    <h4 className="text-2xl font-bold text-text-primary mb-6 leading-tight min-h-[64px] flex items-center">
                      {pkg.title}
                    </h4>
                    
                     <div className="flex flex-wrap gap-2 mb-8">
                       <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-bold border border-purple-500/20">
                         {pkg.period}
                       </span>
                       <span className="px-3 py-1 rounded-full bg-white/5 text-text-secondary text-xs border border-white/10">
                         {pkg.staff}
                       </span>
                    </div>

                    <ul className="space-y-4 mb-10">
                      {pkg.features.map((feat, j) => (
                        <li key={j} className="flex items-start gap-3 text-text-secondary text-sm leading-relaxed group-hover:text-text-primary transition-colors">
                           <div className="shrink-0 w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center mt-0.5">
                            <CheckCircle2 size={12} className="text-purple-400" />
                          </div>
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-auto">
                    <Link to="/contact" className="block w-full py-4 rounded-xl bg-white/5 border border-white/10 text-center font-bold text-text-primary hover:bg-purple-600 hover:border-purple-500 hover:text-white transition-all duration-300">
                      상담 신청하기
                    </Link>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const faqs = [
    { q: "마케팅 성과가 나오지 않으면 어떡하나요?", a: "저희는 데이터 기반으로 움직입니다. 사전 협의된 KPI(노출, 유입, 전환 등)를 달성하지 못할 경우, 목표 달성 시까지 추가 과금 없이 보강 마케팅을 진행하거나 원인을 분석하여 새로운 전략을 제안합니다. 단순 제작 납품이 아닌, 파트너로서 책임을 다합니다." },
    { q: "작업 절차는 어떻게 되나요?", a: "총 6단계의 체계적인 프로세스로 진행됩니다.\n1. [문의/진단]\n2. [전략 제안 및 견적]\n3. [계약 및 킥오프]\n4. [콘텐츠 기획/제작]\n5. [캠페인 집행 (On-Air)]\n6. [성과 분석 리포트 및 최적화]" },
    { q: "계약 기간과 소요 시간은 어떻게 되나요?", a: "단건 프로젝트의 경우 기획부터 제작까지 약 2~3주가 소요되며, 월 단위 마케팅 대행은 최소 3개월 계약을 권장합니다. 초기 1개월은 브랜드 분석 및 테스트 기간, 2~3개월 차부터 본격적인 성과가 발생하기 때문입니다." },
    { q: "광고 집행 중 수정이나 소재 교체는 가능한가요?", a: "네, 가능합니다. 퍼포먼스 마케팅의 핵심은 '테스트 앤 최적화'입니다. 캠페인 라이브 후 데이터를 모니터링하며, 효율이 저조한 소재는 빠르게 교체하고 타겟팅을 수정하여 ROAS(광고 수익률)를 극대화합니다." },
    { q: "어떤 마케팅 서비스가 있나요?", a: "크게 세 가지입니다.\n- 유튜브/브랜딩 채널 육성 (기획+제작+운영)\n- 숏폼/바이럴 마케팅 (릴스, 틱톡 챌린지 및 인플루언서 협업)\n- 퍼포먼스 마케팅 (광고 소재 제작 및 매체 집행, 성과 최적화)\n고객사의 상황에 맞춰 맞춤형 플랜을 제안드립니다." },
    { q: "특정 조회수나 구독자를 보장하나요?", a: "\"무조건 10만 보장\" 같은 허위 약속은 하지 않습니다. 하지만 철저한 시장 분석과 타겟팅을 통해 '유효 고객'을 모으는 데 집중합니다. 지금까지 진행한 프로젝트 평균 데이터를 바탕으로 예상 도달 범위와 전환 성과를 시뮬레이션하여 공유드립니다." },
    { q: "저작권 문제는 없나요?", a: "DCDcompany에서 제작하는 모든 콘텐츠(이미지, 폰트, 음원)는 상업적 이용이 가능한 라이선스를 확보하여 제작됩니다. 추후 광고 집행이나 2차 활용에 법적 문제가 전혀 발생하지 않도록 철저히 관리합니다." },
    { q: "비용은 어느 정도인가요?", a: "마케팅 예산과 목표 범위에 따라 다릅니다. 예산에 맞춰 가장 효율적인 미디어 믹스와 제작 편수를 제안드리니, 문의 폼을 작성해 주시면 상세 견적서를 전달드리겠습니다." }
  ];

  return (
    <section className="py-32 bg-bg-secondary">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-20 text-center">
          <motion.span 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="text-accent-primary font-bold tracking-widest uppercase block mb-4"
          >
            Q&A
          </motion.span>
          <motion.h2 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
            className="text-4xl md:text-6xl font-black text-text-primary"
          >
            자주 묻는 질문
          </motion.h2>
        </div>
        
        <div className="border-t border-border-primary">
          {faqs.map((item, index) => (
            <motion.div 
              key={index} 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              className="border-b border-border-primary last:border-none"
            >
              <button 
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full py-8 flex justify-between items-center text-left group"
              >
                <span className="text-xl font-bold text-text-primary group-hover:text-accent-primary transition-colors">
                  {item.q}
                </span>
                <span className={`p-2 rounded-full border border-border-primary transition-colors ${openIndex === index ? 'bg-accent-primary text-white border-accent-primary' : 'group-hover:bg-black/5 dark:group-hover:bg-white/5 text-text-primary'}`}>
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-lg text-text-secondary leading-relaxed pl-4 border-l-2 border-accent-primary ml-2 whitespace-pre-line">
                      {item.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Home = () => {
  return (
    <div className="bg-bg-primary min-h-screen transition-colors duration-500">
      <HeroSection />
      <Marquee />
      <SecretsSection />
      <GrowthStepsSection />
      <SafetySection />
      <ProcessSection />
      <PricingSection />
      <FAQSection />
    </div>
  );
};

export default Home;
