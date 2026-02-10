import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';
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

const Pricing = () => {
  return (
    <div className="bg-black min-h-screen text-white transition-colors duration-500">
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden border-b border-white/5">
         {/* Ambient Light */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial="hidden" animate="visible" variants={fadeInUp}
            className="max-w-4xl"
          >
            <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-bold tracking-widest uppercase text-sm">
                Pricing
                </span>
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.1] tracking-tighter">
              프리미엄<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-500">올인원 패키지</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/60 leading-relaxed font-medium max-w-3xl">
              단순 대행이 아닌, 성과를 만드는 파트너십.<br/>
              비즈니스 규모와 목표에 맞는 최적의 플랜을 제안합니다.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Grid */}
      <section className="py-32 relative">
        <div className="container mx-auto px-6 relative z-10">
          <div className="space-y-32">
            {/* Main Marketing */}
            <div>
              <motion.h3 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                className="text-4xl font-black text-white mb-12 flex items-center gap-4"
              >
                <div className="w-2 h-12 bg-blue-500 rounded-full" />
                유튜브 & 콘텐츠 마케팅
              </motion.h3>
              <motion.div 
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {[
                  { title: "유튜브 채널 육성 (Growth)", staff: "PM 1인 / 기획 1인 / 마케터 1인", period: "월 단위 계약", features: ["채널 정밀 진단 및 컨설팅", "알고리즘 최적화 기획", "콘텐츠 제작 및 업로드", "썸네일/제목 A/B 테스트", "월간 성과 분석 리포트", "댓글 관리 및 대댓글 소통"] },
                  { title: "성과 기반 기획 (Planning)", staff: "기획 팀장 1인 / 데이터 분석가 1인", period: "건당/월당", features: ["경쟁사 및 트렌드 분석", "조회수 보장형 기획안", "촬영 가이드라인 제공", "업로드 스케줄링", "키워드(SEO) 최적화"] },
                  { title: "퍼포먼스 편집 (Editing)", staff: "전문 에디터 1인 / 모션 디자이너 1인", period: "건당 제작", features: ["이탈률 방지 컷편집", "시선 유도 모션그래픽", "음원/자막 저작권 해결", "인트로/아웃트로 제작", "클릭률(CTR) 최적화 썸네일"] },
                ].map((pkg, i) => (
                  <motion.div 
                    key={i} 
                    variants={fadeInUp}
                    whileHover={{ y: -10 }}
                    className="group relative p-10 rounded-[2.5rem] bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-md overflow-hidden hover:border-blue-500/50 hover:shadow-[0_0_50px_-12px_rgba(59,130,246,0.3)] transition-all duration-500"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    <div className="relative z-10">
                        <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-300 transition-colors">{pkg.title}</h4>
                        <div className="text-sm text-white/60 mb-8 space-y-2 bg-white/5 p-4 rounded-2xl border border-white/5">
                        <p><span className="text-blue-400 font-bold">참여 인원:</span> {pkg.staff}</p>
                        <p><span className="text-blue-400 font-bold">계약 기간:</span> {pkg.period}</p>
                        </div>
                        <ul className="space-y-4">
                        {pkg.features.map((feat, j) => (
                            <li key={j} className="flex items-start gap-3 text-white/80 text-sm">
                            <CheckCircle2 size={18} className="text-blue-500 shrink-0 mt-0.5" />
                            {feat}
                            </li>
                        ))}
                        </ul>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Viral Marketing */}
            <div>
              <motion.h3 
                initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}
                className="text-4xl font-bold text-white mb-12 flex items-center gap-4"
              >
                <div className="w-2 h-12 bg-purple-500 rounded-full" />
                숏폼 & 바이럴 마케팅
              </motion.h3>
              <motion.div 
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {[
                  { title: "숏폼 바이럴 마스터", staff: "기획/제작/배포 원스톱", period: "월 8~12편", features: ["릴스/틱톡/쇼츠 트렌드 분석", "바이럴 챌린지 기획", "인플루언서 섭외 및 협업", "알고리즘 타겟팅 배포", "도달률/반응도 성과 보고"] },
                  { title: "인스타그램 브랜딩", staff: "브랜드 마케터 / 디자이너", period: "월 관리", features: ["브랜드 톤앤매너 정립", "피드/스토리 콘텐츠 제작", "프로필 최적화", "해시태그 유입 전략", "잠재 고객 인터랙션"] },
                  { title: "숏폼 제작 실속형", staff: "기획/편집", period: "건당 제작", features: ["트렌드 기반 컷편집", "음원 싱크 맞춤", "시선 고정 자막 효과", "고화질 렌더링"] },
                ].map((pkg, i) => (
                  <motion.div 
                    key={i} 
                    variants={fadeInUp}
                    whileHover={{ y: -10 }}
                    className="group relative p-10 rounded-[2.5rem] bg-gradient-to-b from-white/10 to-white/5 border border-white/10 backdrop-blur-md overflow-hidden hover:border-purple-500/50 hover:shadow-[0_0_50px_-12px_rgba(168,85,247,0.3)] transition-all duration-500"
                  >
                     <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                     <div className="relative z-10">
                        <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors">{pkg.title}</h4>
                        <div className="text-sm text-white/60 mb-8 space-y-2 bg-white/5 p-4 rounded-2xl border border-white/5">
                        <p><span className="text-purple-400 font-bold">참여 인원:</span> {pkg.staff}</p>
                        <p><span className="text-purple-400 font-bold">계약 기간:</span> {pkg.period}</p>
                        </div>
                        <ul className="space-y-4">
                        {pkg.features.map((feat, j) => (
                            <li key={j} className="flex items-start gap-3 text-white/80 text-sm">
                            <CheckCircle2 size={18} className="text-purple-500 shrink-0 mt-0.5" />
                            {feat}
                            </li>
                        ))}
                        </ul>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
