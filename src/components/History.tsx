import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import {
  Calendar,
  Flag,
  Award,
  TrendingUp,
  Shield,
  Users,
  Map,
  Heart,
  LucideIcon,
} from "lucide-react";

interface Milestone {
  year: string;
  title: string;
  desc: string;
  icon: LucideIcon;
}

const HistoryItem = ({
  item,
  index,
  total,
  scrollYProgress,
}: {
  item: Milestone;
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
}) => {
  // Calculate threshold based on index (0 to 1 range)
  // We want the item to activate when the line reaches it.
  // Since items are evenly distributed, they are at 0, 0.25, 0.5, 0.75, 1.0
  const threshold = index / (total - 1);

  // Create transforms for animations
  // Activate slightly before the threshold to feel responsive, or exactly at threshold
  // Range: [start_fade, end_fade]
  // Using a small range around the threshold ensures smooth transition
  const inputRange = [threshold - 0.05, threshold];

  const opacity = useTransform(scrollYProgress, inputRange, [0.3, 1]);
  const xText = useTransform(scrollYProgress, inputRange, [-20, 0]);
  const xContent = useTransform(scrollYProgress, inputRange, [20, 0]);
  const y = useTransform(scrollYProgress, inputRange, [20, 0]);
  const blur = useTransform(scrollYProgress, inputRange, [
    "blur(1px)",
    "blur(0px)",
  ]);
  const scaleDot = useTransform(scrollYProgress, inputRange, [1, 1.2]);
  const colorDot = useTransform(scrollYProgress, inputRange, [
    "#333333",
    "#FACC15",
  ]);
  const borderColorDot = useTransform(scrollYProgress, inputRange, [
    "#555555",
    "#FACC15",
  ]);

  return (
    <motion.div className="relative">
      {/* Year (Left Side) */}
      <motion.div
        className="absolute -left-[100px] top-0 w-[60px] text-right"
        style={{ x: xText, opacity, y, filter: blur }}
      >
        <span className="text-accent font-bold font-mono text-lg block">
          {item.year}
        </span>
      </motion.div>

      {/* Dot (On the line) */}
      <motion.div
        className="absolute -left-[26px] top-1.5 w-3 h-3 rounded-full border-2 z-10"
        style={{
          backgroundColor: colorDot,
          borderColor: borderColorDot,
          scale: scaleDot,
        }}
      />

      {/* Content */}
      <motion.div
        className=""
        style={{ x: xContent, opacity, y, filter: blur }}
      >
        <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
        <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
      </motion.div>
    </motion.div>
  );
};

const History = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const height = useTransform(scrollYProgress, (v) => `${v * 100}%`);

  const milestones = [
    {
      year: "2003",
      title: "初心启航",
      desc: "北京京师教育培训中心成立，整合北师大百年积淀的丰厚教育资源，面向高等教育和基础教育领域提供专业服务。",
      icon: Flag,
    },
    {
      year: "2019",
      title: "战略重组",
      desc: "北京师范大学教育培训中心正式成立（6月10日），成为北师大直属的教育服务机构。同年发布声明，全面终止对外合作办学及培训代理业务，规范管理机制。",
      icon: Calendar,
    },
    {
      year: "2020",
      title: "品牌维权",
      desc: "实施“清尘计划”，累计处理侵权案件37起，清理非法合作机构12家，有效维护了北师大教育品牌权益。",
      icon: Award,
    },
    {
      year: "2022",
      title: "区域深耕",
      desc: "启动芜湖高新区“六年三步走”教育质量提升计划；启动“觉知班主任赋能计划”，引入国际先进教育理念。",
      icon: TrendingUp,
    },
    {
      year: "2025",
      title: "全面升级",
      desc: "推出“四大共同体”云端教研活动及EduLink教育云链计划，推动区域教育智慧提升与教师专业发展，迈向数字化转型新阶段。",
      icon: Calendar,
    },
  ];

  const stats = [
    { label: "覆盖省市", value: "30+", icon: Map },
    { label: "培育人才", value: "2W+", icon: Users },
    { label: "服务学校", value: "500+", icon: Award },
  ];

  return (
    <section className="py-16 lg:py-20 bg-dark relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column: History */}
          <div className="flex flex-col lg:h-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <span className="text-accent font-bold tracking-widest uppercase text-xs">
                Our History
              </span>
              <h2 className="text-3xl md:text-4xl font-display font-bold mt-2 text-white">
                发展<span className="text-primary">历程</span>
              </h2>
            </motion.div>

            <div
              ref={containerRef}
              className="relative pl-[100px] flex flex-col gap-12 lg:gap-0 lg:flex-1 lg:justify-between"
            >
              {/* Timeline Line Background */}
              <div className="absolute left-[80px] top-2 bottom-2 w-0.5 bg-white/10" />

              {/* Timeline Line Active (Lights up on scroll) */}
              <motion.div
                className="absolute left-[80px] top-2 w-0.5 bg-gradient-to-b from-accent via-primary to-accent origin-top"
                style={{ height }}
              />

              {milestones.map((item, index) => (
                <HistoryItem
                  key={index}
                  item={item}
                  index={index}
                  total={milestones.length}
                  scrollYProgress={scrollYProgress}
                />
              ))}
            </div>
          </div>

          {/* Right Column: Social Responsibility & Impact */}
          <div className="flex flex-col lg:h-full">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="h-full flex flex-col justify-between"
            >
              <div>
                <span className="text-accent font-bold tracking-widest uppercase text-xs">
                  Social Responsibility
                </span>
                <h2 className="text-3xl md:text-4xl font-display font-bold mt-2 text-white mb-8">
                  <span className="text-primary">责任</span>与
                  <span className="text-primary">担当</span>
                </h2>

                <p className="text-white/60 text-sm leading-relaxed mb-10">
                  作为北京师范大学直属的教育服务机构，我们始终坚持社会效益优先，
                  通过规范管理、公益普惠与品牌维权，构建风清气正的教育服务生态。
                </p>
              </div>

              <div>
                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-4 mb-10">
                  {stats.map((stat, idx) => (
                    <div
                      key={idx}
                      className="bg-white/5 rounded-xl p-4 text-center border border-white/5 hover:border-accent/30 transition-colors"
                    >
                      <stat.icon className="w-5 h-5 text-accent mx-auto mb-2" />
                      <div className="text-2xl font-bold text-white mb-1">
                        {stat.value}
                      </div>
                      <div className="text-xs text-white/40">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Feature Cards */}
                <div className="space-y-4">
                  <div className="bg-white/5 rounded-xl p-6 border border-white/5 flex items-start space-x-4 hover:bg-white/10 transition-colors">
                    <div className="p-2 bg-primary/20 rounded-lg text-primary flex-shrink-0">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">
                        清尘计划 · 品牌维权
                      </h4>
                      <p className="text-white/50 text-xs leading-relaxed">
                        累计处理侵权案件37起，清理非法合作机构12家，坚决维护北师大教育品牌声誉，保障合作方权益。
                      </p>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-xl p-6 border border-white/5 flex items-start space-x-4 hover:bg-white/10 transition-colors">
                    <div className="p-2 bg-accent/20 rounded-lg text-accent flex-shrink-0">
                      <Heart className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">
                        公益普惠 · 乡村振兴
                      </h4>
                      <p className="text-white/50 text-xs leading-relaxed">
                        开展“中华儿慈会起点工程”等公益项目，赋能乡村幼儿教师成长，推动优质教育资源向薄弱地区流动。
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default History;
