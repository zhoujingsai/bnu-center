import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  BarChart3,
  School,
  Users,
  CheckCircle2,
} from "lucide-react";

const Cases = () => {
  const targetRef = useRef(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [xRange, setXRange] = useState(["0px", "0px"]);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  useEffect(() => {
    if (contentRef.current) {
      const calculateScroll = () => {
        if (window.innerWidth < 1024) {
          setXRange(["0px", "0px"]);
          return;
        }
        const width = contentRef.current?.scrollWidth || 0;
        const viewportWidth = window.innerWidth;
        // Calculate the exact distance needed to scroll to align the end of content with end of viewport
        // We subtract viewportWidth to stop exactly when the right edge hits the screen edge
        const finalX = -(width - viewportWidth);
        setXRange(["0px", `${finalX}px`]);
      };

      calculateScroll();
      window.addEventListener("resize", calculateScroll);
      return () => window.removeEventListener("resize", calculateScroll);
    }
  }, []);

  const x = useTransform(scrollYProgress, [0, 1], xRange);

  const categories = [
    {
      id: "intro",
      type: "header",
      title: "典型案例",
      subtitle: "Selected Cases",
      desc: "深耕教育一线，以专业力量推动区域与学校的内涵式发展",
    },
    {
      id: "help",
      title: "教育帮扶",
      subtitle: "Education Assistance",
      icon: MapPin,
      description:
        "聚焦中西部及边疆地区，通过“组团式”帮扶与精准支教，系统提升区域教育内涵发展能力。",
      color: "from-[#FF6B6B] to-[#EE5253]",
      image:
        "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=2946&auto=format&fit=crop",
      stats: "3年持续投入",
      subCases: [
        { name: "新疆伽师县“千日筑基”工程", tag: "深度帮扶" },
        { name: "凉山州“一村一幼”提升计划", tag: "学前教育" },
      ],
    },
    {
      id: "quality",
      title: "区域提质",
      subtitle: "Regional Quality Improvement",
      icon: BarChart3,
      description:
        "运用大数据监测与专家诊断，为区域教育提供科学的质量提升方案与实施路径。",
      color: "from-[#4834d4] to-[#686de0]",
      image:
        "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=2940&auto=format&fit=crop",
      stats: "全样本监测",
      subCases: [
        { name: "深圳市南山区教育质量监测", tag: "数据驱动" },
        { name: "陕西榆林骨干教师研修", tag: "师资建设" },
      ],
    },
    {
      id: "school",
      title: "学校发展",
      subtitle: "School Development",
      icon: School,
      description:
        "为学校提供从顶层设计、课程建设到课堂教学改革的全方位专业支持。",
      color: "from-[#6ab04c] to-[#badc58]",
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2940&auto=format&fit=crop",
      stats: "6所学校试点",
      subCases: [
        { name: "魏桥基础教育试点改革", tag: "企业办学" },
        { name: "北师大附中课程体系建设", tag: "课程改革" },
      ],
    },
    {
      id: "community",
      title: "共同体建设",
      subtitle: "Community Construction",
      icon: Users,
      description:
        "搭建高水平教育交流平台，汇聚全球教育智慧，共创教育美好未来。",
      color: "from-[#f0932b] to-[#ffbe76]",
      image:
        "https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=2940&auto=format&fit=crop",
      stats: "参会5.5万人次",
      subCases: [
        { name: "中国教育创新成果公益博览会", tag: "国际盛会" },
        { name: "未来教育家成长计划", tag: "人才培养" },
      ],
    },
  ];

  return (
    <section ref={targetRef} className="relative bg-dark lg:h-[300vh]">
      <div className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:overflow-hidden">
        <motion.div
          ref={contentRef}
          style={{ x }}
          className="flex flex-col gap-8 px-6 py-16 lg:flex-row lg:px-20 lg:py-0"
        >
          {categories.map((card) => {
            if (card.type === "header") {
              return (
                <div
                  key={card.id}
                  className="w-full lg:w-[400px] flex-shrink-0 flex flex-col justify-center"
                >
                  <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">
                    {card.subtitle}
                  </span>
                  <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
                    {card.title}
                  </h2>
                  <p className="text-white/60 text-lg md:text-xl font-light leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              );
            }
            return (
              <motion.div
                key={card.id}
                className="group relative h-[500px] lg:h-[750px] w-full lg:w-[500px] overflow-hidden rounded-xl bg-white/5 border border-white/10 flex-shrink-0"
                initial={{
                  opacity: 0.3,
                  filter: "saturate(0%) brightness(0.5)",
                }}
                whileInView={{
                  opacity: 1,
                  filter: "saturate(100%) brightness(1)",
                }}
                viewport={{ margin: "-10%", amount: 0.3 }}
                transition={{ duration: 0.5 }}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-transparent" />

                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg">
                      {card.icon && <card.icon className="w-6 h-6 text-white" />}
                    </div>
                    <h3 className="text-3xl font-bold text-white">
                      {card.title}
                    </h3>
                  </div>

                  <p className="text-white/50 text-sm uppercase tracking-wider mb-4">
                    {card.subtitle}
                  </p>

                  <p className="text-white/80 leading-relaxed mb-6">
                    {card.description}
                  </p>

                  {/* Sub Cases List */}
                  <div className="space-y-3 mb-6">
                    {card.subCases?.map((sub, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between bg-white/10 backdrop-blur-sm p-3 rounded-lg border border-white/5"
                      >
                        <div className="flex items-center space-x-3">
                          <CheckCircle2 className="w-4 h-4 text-accent" />
                          <span className="text-white text-sm font-medium">
                            {sub.name}
                          </span>
                        </div>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-white/10 text-white/60">
                          {sub.tag}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-6">
                    <span className="text-accent font-mono font-bold">
                      {card.stats}
                    </span>
                    <button className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-colors">
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Cases;
