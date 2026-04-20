import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Video, MonitorPlay, Share2, Smartphone, CheckCircle2, ArrowRight, Plus, Minus, AlertCircle, Lightbulb } from 'lucide-react';
import TextReveal from '../components/common/TextReveal';

// Animation Variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }
};
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
};

const ServiceHero = () => {
  return (
    <section className="relative pt-40 pb-32 overflow-hidden bg-black text-white">
      {/* Ambient Light */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-bold tracking-widest uppercase text-sm">
              Our Strategy
            </span>
          </motion.div>
          
          <TextReveal>
            <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.1] tracking-tighter">
              기획부터 성과까지 <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">All-in-One Marketing</span>
            </h1>
          </TextReveal>
          
          <TextReveal delay={0.2}>
            <p className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto leading-relaxed font-medium">
              브랜디드 콘텐츠, 바이럴, 퍼포먼스 마케팅을 하나로.<br />
              DCDcompany은 단순 대행을 넘어 브랜드의 성장을 함께 만듭니다.
            </p>
          </TextReveal>
        </div>
      </div>
    </section>
  );
};

const FailureAnalysisSection = () => {
  const reasons = [
    { title: "타겟팅이 없는 노출", desc: "누구에게 보여줄지 모르는 콘텐츠는 아무에게도 도달하지 않습니다. 정밀한 타겟 페르소나 설정이 없는 마케팅은 예산 낭비입니다." },
    { title: "전환(Conversion) 설계 부재", desc: "단순히 조회수만 높은 것은 의미가 없습니다. 고객을 설득하고 구매 버튼을 누르게 만드는 '장치'가 콘텐츠 안에 숨겨져 있어야 합니다." },
    { title: "데이터 없는 감(Feeling)", desc: "데이터 분석 없는 마케팅은 도박입니다. 클릭률(CTR), 이탈률, 전환율 데이터를 기반으로 끊임없이 최적화해야 합니다." },
    { title: "일관성 없는 브랜딩", desc: "채널마다 다른 목소리를 내면 고객은 혼란스럽습니다. 하나의 통일된 메시지와 톤앤매너로 브랜드 팬덤을 구축해야 합니다." }
  ];

  return (
    <section className="relative py-40 bg-zinc-950 text-white overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-24 text-center">
          <span className="text-red-500 font-bold tracking-widest uppercase block mb-4">Problem</span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">마케팅이 실패하는 이유</h2>
          <p className="text-xl text-white/60">왜 돈을 써도 성과가 나지 않을까요? 원인은 명확합니다.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => (
            <motion.div 
              key={index}
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} transition={{ delay: index * 0.1 }}
              className="group p-10 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-sm hover:bg-white/[0.07] hover:border-red-500/50 transition-all duration-300"
            >
              <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mb-8 border border-red-500/20 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                <AlertCircle size={32} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-red-400 transition-colors">{reason.title}</h3>
              <p className="text-white/60 leading-relaxed text-lg">{reason.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PrinciplesSection = () => {
  const principles = [
    { num: "01", title: "전략 (Strategy First)", desc: "무작정 만들지 않습니다. 경쟁사 분석, 키워드 추출, 소구점 도출 등 철저한 '전략'이 선행되어야 합니다." },
    { num: "02", title: "몰입 (Immersion)", desc: "1초 만에 고객의 시선을 사로잡는 강력한 후킹(Hooking)과 스토리텔링으로 브랜드 메시지에 몰입하게 만듭니다." },
    { num: "03", title: "확산 (Viral Loop)", desc: "공유하고 싶게 만드는 콘텐츠 파워로 알고리즘의 선택을 받고, 자연스러운 오가닉(Organic) 확산을 유도합니다." },
    { num: "04", title: "전환 (Action)", desc: "재미로 끝나지 않습니다. 고객의 마음을 움직여 문의, 가입, 구매라는 실질적인 '행동'을 이끌어냅니다." }
  ];

  return (
    <section className="relative py-40 bg-black text-white overflow-hidden border-t border-white/5">
      {/* Ambient Light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="mb-24 text-center">
          <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 font-bold tracking-widest uppercase text-sm">
              Principles
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-6">성공을 부르는 4가지 원칙</h2>
          <p className="text-xl text-white/60">DCDcompany은 이 4가지 원칙을 지키며 비즈니스를 성장시킵니다.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          {principles.map((item, index) => (
            <motion.div 
              key={index}
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="group relative p-10 rounded-[2.5rem] bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-md overflow-hidden hover:border-indigo-500/50 hover:shadow-[0_0_50px_-12px_rgba(99,102,241,0.3)] transition-all duration-500"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                 <span className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white/20 to-transparent group-hover:from-indigo-400 group-hover:to-indigo-600 transition-all duration-500 block mb-6">
                  {item.num}
                </span>
                <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-indigo-300 transition-colors">{item.title}</h3>
                <p className="text-lg text-white/60 leading-relaxed font-medium group-hover:text-white/80 transition-colors">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const steps = [
    { step: "01", title: "목표 설정 (KPI)", desc: "브랜드가 달성하고자 하는 정량적/정성적 목표를 명확히 정의합니다." },
    { step: "02", title: "타겟 분석 (Persona)", desc: "누구에게 팔 것인가? 고객의 성향, 니즈, 페인포인트를 분석합니다." },
    { step: "03", title: "채널 전략 수립", desc: "유튜브, 인스타그램, 틱톡 등 타겟에 맞는 최적의 채널 믹스를 제안합니다." },
    { step: "04", title: "킬러 콘텐츠 기획", desc: "시장 반응을 이끌어낼 수 있는 핵심 콘텐츠를 기획하고 설계합니다." },
    { step: "05", title: "제작 및 실행", desc: "기획 의도를 100% 구현하는 고퀄리티 콘텐츠를 제작하고 배포합니다." },
    { step: "06", title: "성과 측정 및 보고", desc: "데이터 분석 툴을 활용하여 캠페인 성과를 측정하고 리포팅합니다." },
    { step: "07", title: "그로스 최적화", desc: "데이터 인사이트를 바탕으로 지속적인 성장을 위한 개선점을 도출합니다." },
    { step: "08", title: "스케일업", desc: "성공 모델을 확산하여 브랜드의 폭발적인 성장을 견인합니다." }
  ];

  return (
    <section className="relative py-40 bg-zinc-950 text-white overflow-hidden border-t border-white/5">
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
            체계적인<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">마케팅 프로세스</span>
          </motion.h2>
        </div>
        
        <div className="border-t-2 border-white/10">
          {steps.map((item, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group border-b border-white/10 hover:bg-white/5 transition-all duration-300"
            >
              <div className="py-12 flex flex-col md:flex-row md:items-center gap-8 md:gap-24 px-4 md:px-8">
                <div className="text-5xl md:text-7xl font-black text-white/5 group-hover:text-emerald-500/20 transition-all duration-300 w-24 shrink-0 leading-none">
                  {item.step}
                </div>
                <div className="flex-1 relative z-10">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-lg text-white/60 leading-relaxed font-medium group-hover:text-white/80 transition-colors duration-300">
                    {item.desc}
                  </p>
                </div>
                <div className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-x-4 group-hover:translate-x-0">
                    <ArrowRight className="text-emerald-500 w-8 h-8" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Service = () => {
  return (
    <div className="bg-black min-h-screen text-white">
      <ServiceHero />
      <FailureAnalysisSection />
      <PrinciplesSection />
      <ProcessSection />
    </div>
  );
};

export default Service;
