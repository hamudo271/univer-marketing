import React from 'react';
import { motion } from 'framer-motion';
import TextReveal from '../components/common/TextReveal';
import { ArrowUpRight, BookOpen } from 'lucide-react';

const Column = () => {
  const columns = [
    { id: 1, title: "2024년 마케팅 트렌드 분석 리포트", desc: "AI가 바꾸는 마케팅의 미래, 그리고 브랜드가 준비해야 할 생존 전략을 심도 있게 분석합니다.", date: "2024.03.20", category: "Trend" },
    { id: 2, title: "매출을 부르는 퍼포먼스 마케팅", desc: "ROAS 300% 달성을 위한 매체별 최적화 가이드라인과 성공 사례를 공유합니다.", date: "2024.03.15", category: "Performance" },
    { id: 3, title: "숏폼 바이럴, 터지는 공식", desc: "단순 조회수가 아닌, 실제 구매 전환으로 이어지는 숏폼 콘텐츠의 기획 방정식을 공개합니다.", date: "2024.03.10", category: "Viral" },
    { id: 4, title: "브랜딩이 전부다", desc: "지속 가능한 성장을 위한 브랜드 팬덤 구축 전략과 커뮤니티 매니지먼트 노하우.", date: "2024.03.05", category: "Branding" },
    { id: 5, title: "유튜브 알고리즘, 오해와 진실", desc: "카더라 통신에 속지 마세요. 데이터로 검증된 유튜브 상위 노출 전략을 정리했습니다.", date: "2024.02.28", category: "Youtube" },
    { id: 6, title: "검색 최적화(SEO) 마스터북", desc: "구글과 네이버 검색 결과 1페이지를 장악하는 SEO 글쓰기와 테크니컬 가이드.", date: "2024.02.20", category: "SEO" }
  ];

  return (
    <div className="bg-black min-h-screen text-white transition-colors duration-500">
      {/* Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden border-b border-white/5">
        {/* Ambient Light */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8"
          >
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 font-bold tracking-widest uppercase text-sm">
              News & Insight
            </span>
          </motion.div>
          <TextReveal>
            <h1 className="text-5xl md:text-8xl font-black text-white mb-8 leading-[1.1] tracking-tighter">
              Column
            </h1>
          </TextReveal>
          <TextReveal delay={0.2}>
            <p className="text-xl md:text-2xl text-white/60 max-w-2xl leading-relaxed font-medium">
              마케팅 트렌드와 인사이트를 공유합니다.<br/>
              성공하는 브랜드의 비밀을 확인하세요.
            </p>
          </TextReveal>
        </div>
      </section>

      {/* Grid Section */}
      <section className="relative py-20 bg-zinc-950">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {columns.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative flex flex-col h-full bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:bg-white/[0.07] hover:border-white/20 transition-all duration-300 backdrop-blur-sm"
              >
                <div className="p-8 flex flex-col h-full">
                   <div className="flex items-center justify-between mb-6">
                      <span className="inline-block px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest text-white/70 group-hover:bg-white/10 group-hover:text-white transition-colors">
                        {item.category}
                      </span>
                      <BookOpen size={20} className="text-white/20 group-hover:text-white/40 transition-colors" />
                   </div>
                   
                  <h3 className="text-2xl font-bold text-white mb-4 leading-tight group-hover:text-blue-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed mb-6 flex-grow">
                    {item.desc}
                  </p>
                  
                  <div className="pt-6 border-t border-white/5 flex items-center justify-between mt-auto">
                    <span className="text-sm text-white/40 font-mono">{item.date}</span>
                    <span className="flex items-center gap-2 text-sm font-bold text-white/60 group-hover:text-white group-hover:translate-x-1 transition-all">
                      Read Article <ArrowUpRight size={16} />
                    </span>
                  </div>
                </div>
                
                {/* Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Column;
