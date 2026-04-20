import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Zap, BarChart3, ArrowRight, Heart, Award, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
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

const Company = () => {
  return (
    <div className="bg-bg-primary min-h-screen transition-colors duration-500 text-text-primary">
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden border-b border-border-primary">
         {/* Ambient Light */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial="hidden" animate="visible" variants={fadeInUp}
            className="max-w-4xl"
          >
            <div className="inline-block px-4 py-1.5 rounded-full border border-accent-primary/30 bg-accent-primary/5 mb-8">
                <span className="text-accent-primary font-bold tracking-widest uppercase text-sm">
                About Us
                </span>
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-text-primary mb-8 leading-[1.1] tracking-tighter">
              데이터로 증명하는<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">성장 파트너.</span>
            </h1>
            <p className="text-xl md:text-2xl text-text-secondary leading-relaxed font-medium max-w-3xl">
              DCDcompany 미디어는 감에 의존하는 마케팅을 하지 않습니다.<br className="hidden md:block" />
              철저한 데이터 분석과 크리에이티브 전략으로, 비즈니스의 확실한 성장을 만들어냅니다.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="relative py-32 bg-bg-secondary border-t border-border-primary">
        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-20">
             <h2 className="text-4xl md:text-6xl font-black text-text-primary mb-4">Why DCDcompany?</h2>
             <p className="text-xl text-text-secondary">우리가 일하는 방식</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="group p-10 rounded-[2.5rem] bg-bg-primary border border-border-primary hover:border-blue-500/50 transition-all duration-300 hover:shadow-[0_0_40px_-10px_rgba(59,130,246,0.1)]"
            >
              <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-8 border border-blue-500/20 group-hover:scale-110 transition-transform duration-300">
                  <BarChart3 size={32} className="text-blue-500"/>
              </div>
              <h3 className="text-3xl font-bold text-text-primary mb-4">01. Data Driven</h3>
              <p className="text-lg text-text-secondary leading-relaxed">
                <strong className="text-text-primary block mb-2">숫자가 말해줍니다.</strong>
                우리는 '느낌'이 아닌 '지표'를 믿습니다. 노출 수, 클릭률(CTR), 전환율(ROAS) 등 
                모든성과를 데이터로 트래킹하고 분석하여, 실패 없는 승리 공식을 찾아냅니다.
              </p>
            </motion.div>

            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
              className="group p-10 rounded-[2.5rem] bg-bg-primary border border-border-primary hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_40px_-10px_rgba(168,85,247,0.1)]"
            >
               <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-8 border border-purple-500/20 group-hover:scale-110 transition-transform duration-300">
                  <Target size={32} className="text-purple-500"/>
              </div>
              <h3 className="text-3xl font-bold text-text-primary mb-4">02. ROI Focused</h3>
              <p className="text-lg text-text-secondary leading-relaxed">
                <strong className="text-text-primary block mb-2">비용이 아닌 투자입니다.</strong>
                마케팅 비용은 반드시 1원 이상의 이익으로 돌아와야 합니다.
                단순 조회수가 아닌, 실제 구매와 문의로 이어지는 '유효 전환'에 모든 역량을 집중합니다.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="relative py-32 bg-bg-primary border-t border-border-primary overflow-hidden">
        {/* Ambient Light */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
             initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
             className="max-w-4xl mb-20 relative"
          >
            <div className="absolute -left-12 -top-12 text-[120px] text-text-primary/5 font-serif leading-none">"</div>
            <h2 className="text-4xl md:text-6xl font-black text-text-primary mb-6 relative z-10">단순 대행사가 아닙니다.<br/>우리는 '팀'입니다.</h2>
            <p className="text-xl text-text-secondary leading-relaxed relative z-10">
              클라이언트의 성공이 곧 우리의 성공입니다.<br />
              외부 업체처럼 일하지 않고, 내부 팀처럼 치열하게 고민합니다.
              가장 가까운 곳에서 함께 성장하는 파트너가 되겠습니다.
            </p>
          </motion.div>
        </div>
      </section>

      {/* DCDcompany System Section */}
      <section className="relative py-32 bg-bg-secondary border-t border-border-primary">
        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-20 text-center">
            <span className="text-accent-primary font-bold tracking-widest uppercase block mb-4">DCDcompany System</span>
            <h2 className="text-4xl md:text-6xl font-black text-text-primary mb-6">성공을 만드는 체계적인 시스템</h2>
            <p className="text-xl text-text-secondary">DCDcompany 미디어는 각 분야 전문가들이 유기적으로 연결되어 최상의 성과를 만들어냅니다.</p>
          </div>
          
          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-emerald-500/20 -translate-y-1/2 z-0" />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
               {[
                 { 
                   step: "01",
                   icon: <Zap size={32} />, 
                   title: "Strategy Lab", 
                   subtitle: "전략 기획 및 분석",
                   desc: ["시장/경쟁사 심층 분석", "타겟 페르소나 설정", "차별화 전략 도출"], 
                   color: "text-blue-400", 
                   bg: "bg-blue-400/10", 
                   border: "border-blue-400/20" 
                 },
                 { 
                   step: "02",
                   icon: <Sparkles size={32} />, 
                   title: "Creative Studio", 
                   subtitle: "콘텐츠 제작",
                   desc: ["트렌디한 기획/구성", "고퀄리티 촬영/편집", "후킹한 썸네일/카피"], 
                   color: "text-purple-400", 
                   bg: "bg-purple-400/10", 
                   border: "border-purple-400/20" 
                 },
                 { 
                   step: "03",
                   icon: <BarChart3 size={32} />, 
                   title: "Performance Ctr", 
                   subtitle: "광고 집행 및 최적화",
                   desc: ["미디어 믹스 설계", "A/B 테스트 집행", "ROAS 데이터 분석"], 
                   color: "text-pink-400", 
                   bg: "bg-pink-400/10", 
                   border: "border-pink-400/20" 
                 },
                 { 
                   step: "04",
                   icon: <Users size={32} />, 
                   title: "Growth Mgmt", 
                   subtitle: "채널 성장 관리",
                   desc: ["커뮤니티 소통/관리", "팬덤 빌딩 전략", "지속적인 성과 리포팅"], 
                   color: "text-emerald-400", 
                   bg: "bg-emerald-400/10", 
                   border: "border-emerald-400/20" 
                 },
               ].map((system, index) => (
                 <motion.div 
                   key={index}
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   viewport={{ once: true }}
                   transition={{ delay: index * 0.2 }}
                   className="group relative bg-bg-primary p-8 rounded-[2rem] border border-border-primary hover:border-accent-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl h-full flex flex-col"
                 >
                   <div className="absolute -top-6 left-8 bg-bg-secondary px-4 py-1 rounded-full border border-border-primary text-sm font-bold text-text-secondary">
                      STEP {system.step}
                   </div>
                   
                   <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${system.bg} ${system.color} ${system.border} border group-hover:scale-110 transition-transform duration-300`}>
                     {system.icon}
                   </div>
                   
                   <h3 className="text-2xl font-bold text-text-primary mb-1">{system.title}</h3>
                   <p className="text-accent-primary text-sm font-bold mb-6">{system.subtitle}</p>
                   
                   <ul className="space-y-3 mt-auto">
                      {system.desc.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-text-secondary text-sm">
                          <div className={`w-1.5 h-1.5 rounded-full ${system.color.replace('text-', 'bg-')}`} />
                          {item}
                        </li>
                      ))}
                   </ul>
                 </motion.div>
               ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-32 bg-bg-primary border-t border-border-primary">
        <div className="container mx-auto px-6 text-center">
           <h2 className="text-4xl md:text-6xl font-black text-text-primary mb-8">준비되셨나요?<br/>이제 성장할 시간입니다.</h2>
           <p className="text-xl text-text-secondary mb-12">DCDcompany 미디어와 함께라면 가능합니다.</p>
           <Link to="/contact" className="inline-flex items-center gap-3 px-10 py-5 bg-text-primary text-bg-primary rounded-full font-bold text-lg hover:bg-accent-primary hover:text-white transition-all duration-300 hover:scale-105">
             무료 컨설팅 신청하기 <ArrowRight size={20} />
           </Link>
        </div>
      </section>
    </div>
  );
};

export default Company;
