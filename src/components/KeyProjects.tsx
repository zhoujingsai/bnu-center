import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  MessageSquare,
  PenTool,
  Cloud,
  ArrowUpRight,
} from "lucide-react";

const KeyProjects = () => {
  const [activeId, setActiveId] = useState<number | null>(0);

  const projects = [
    {
      id: 0,
      title: "教育管理者云端对话",
      subtitle: "Managers Dialogue",
      icon: Users,
      desc: "聚焦教育前沿，助力管理进阶。解码政策、优化机制，重塑教学、激发师能。",
      tags: ["教育战略", "治理创新"],
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2940&auto=format&fit=crop",
      color: "from-blue-500 to-blue-600",
    },
    {
      id: 1,
      title: "智慧班主任思享会",
      subtitle: "Class Teacher Forum",
      icon: MessageSquare,
      desc: "构建“专业成长-班级管理-家校沟通”能力培养体系，实现智慧型跨越。",
      tags: ["专业成长", "班级筑梦"],
      image:
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2940&auto=format&fit=crop",
      color: "from-purple-500 to-purple-600",
    },
    {
      id: 2,
      title: "学科教师发展共同体",
      subtitle: "Teachers Community",
      icon: PenTool,
      desc: "涵盖DeepSeek实践、中高考备考、课题研究等，理论与实践并重。",
      tags: ["AI教育工坊", "学科融创"],
      image:
        "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2940&auto=format&fit=crop",
      color: "from-emerald-500 to-emerald-600",
    },
    {
      id: 3,
      title: "EduLink 教育云链计划",
      subtitle: "Education Cloud Link",
      icon: Cloud,
      desc: "“数字+人文”双驱动，聚焦数字化角色重构与人机协同教学。",
      tags: ["AlSpark", "SoulLab"],
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2944&auto=format&fit=crop",
      color: "from-orange-500 to-orange-600",
    },
  ];

  return (
    <section
      id="projects"
      className="py-16 lg:py-24 bg-dark relative overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-accent font-bold tracking-widest uppercase text-xs">
              Strategic Initiatives
            </span>
            <h2 className="text-3xl md:text-5xl font-display font-bold mt-2 text-white">
              四大<span className="text-primary">共同体</span>建设
            </h2>
          </div>
          <p className="text-white/60 max-w-md text-sm leading-relaxed">
            聚焦管理智慧、教师成长、德育实践与数字素养四大维度，打造高质量教育生态圈
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 h-[1200px] lg:h-[600px]">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              layout
              onClick={() => setActiveId(project.id)}
              className={`relative rounded-xl overflow-hidden cursor-pointer transition-all duration-500 ease-out ${
                activeId === project.id
                  ? "lg:flex-[3] flex-[2]"
                  : "lg:flex-[1] flex-[1]"
              }`}
              onMouseEnter={() => setActiveId(project.id)}
              onViewportEnter={() => {
                if (window.innerWidth < 1024) {
                  setActiveId(project.id);
                }
              }}
            >
              {/* Background Image */}
              <img
                src={project.image}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-110"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-b ${
                  activeId === project.id
                    ? "from-dark/30 via-dark/60 to-dark/90"
                    : "from-dark/60 via-dark/80 to-dark"
                }`}
              />

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between">
                <div className="flex justify-between items-start">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center text-white shadow-lg`}
                  >
                    <project.icon className="w-6 h-6" />
                  </div>
                  <div
                    className={`w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white transition-opacity duration-300 ${
                      activeId === project.id ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                <div>
                  <div
                    className={`flex flex-wrap gap-2 mb-4 transition-all duration-300 ${
                      activeId === project.id
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4"
                    }`}
                  >
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs text-white font-medium border border-white/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3
                    className={`font-bold text-white mb-2 transition-all duration-300 ${
                      activeId === project.id
                        ? "text-2xl md:text-3xl"
                        : "text-xl"
                    }`}
                  >
                    {project.title}
                  </h3>

                  <AnimatePresence>
                    {activeId === project.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-white/80 text-sm leading-relaxed pb-4">
                          {project.desc}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {activeId !== project.id && (
                    <p className="text-white/40 text-xs uppercase tracking-wider mt-2">
                      {project.subtitle}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KeyProjects;
