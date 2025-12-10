import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Target,
  Users,
  Brain,
  Heart,
  Compass,
  Baby,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const Services = () => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileContentRef = useRef<HTMLDivElement>(null);
  const [mobileXRange, setMobileXRange] = useState(["0px", "0px"]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    if (mobileContentRef.current) {
      const calculateScroll = () => {
        const width = mobileContentRef.current?.scrollWidth || 0;
        const viewportWidth = window.innerWidth;
        const finalX = -(width - viewportWidth);
        setMobileXRange(["0px", `${finalX}px`]);
      };

      calculateScroll();
      window.addEventListener("resize", calculateScroll);
      return () => window.removeEventListener("resize", calculateScroll);
    }
  }, []);

  // Mobile horizontal scroll transform
  // We want the cards to slide horizontally as we scroll vertically
  // The container will be tall (e.g. 300vh) to allow for scroll distance
  // Use a less aggressive spring to smooth out the scroll
  const x = useTransform(scrollYProgress, [0, 1], mobileXRange, {
    clamp: false,
  });

  const services = [
    {
      id: 1,
      icon: Target,
      title: "区域教育改革",
      desc: "为地方教育部门提供战略咨询，推动区域教育质量整体提升。",
      longDesc:
        "依托北京师范大学深厚的教育理论积淀与专家资源，为区域教育行政部门及学校提供全方位的咨询与评估服务。包括区域教育生态诊断、学校发展战略规划、课程体系建设评估、教师队伍建设规划等。",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2940&auto=format&fit=crop",
      features: ["区域教育生态诊断", "学校发展战略规划", "课程体系建设评估"],
    },
    {
      id: 2,
      icon: Users,
      title: "学校发展支持",
      desc: "开展校长领导力研修、教师专业培训及心理健康教育课程开发。",
      longDesc:
        "构建“线上+线下”混合式研修模式，聚焦教师专业发展核心素养。提供包括新任教师规范化培训、骨干教师进阶培训、名师名校长领航工程在内的分层分类培训体系。",
      image:
        "https://images.unsplash.com/photo-1544531586-fde5298cdd40?q=80&w=2940&auto=format&fit=crop",
      features: ["骨干教师进阶培训", "名师名校长领航", "AI精准教研"],
    },
    {
      id: 3,
      icon: Brain,
      title: "教育数字化转型",
      desc: "推出EduLink计划，涉及AI课堂优化、教师心理支持等数字化创新。",
      longDesc:
        "面向国家重大战略需求，探索教育数字化转型新路径。通过EduLink计划，整合AI课堂优化工具、教师心理支持系统等数字化资源。推动“数字+人文”融合的课堂变革。",
      image:
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2940&auto=format&fit=crop",
      features: ["AI课堂优化", "教师心理支持", "数字化教育创新"],
    },
    {
      id: 4,
      icon: Heart,
      title: "家庭教育服务",
      desc: "构建“认证体系+共育体系+公益学堂”三位一体模式。",
      longDesc:
        "关注学生身心健康，构建学校、家庭、社会协同育人机制。提供家庭教育指导师认证、家校共育课程体系建设、公益家长学堂等服务。引入国际先进的家庭教育理念，结合本土化实践。",
      image:
        "https://images.unsplash.com/photo-1511895426328-dc8714191300?q=80&w=2940&auto=format&fit=crop",
      features: ["家庭教育认证体系", "家校共育体系", "京师家长学堂"],
    },
    {
      id: 5,
      icon: Compass,
      title: "研学实践教育",
      desc: "依托北师大资源，开展综合实践活动与各类主题研学旅行。",
      longDesc:
        "充分利用北京师范大学及合作区域的文化教育资源，设计跨学科、项目式、探究性的研学课程。涵盖人文历史、科学探索、自然生态、生涯规划等主题。",
      image:
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2940&auto=format&fit=crop",
      features: ["跨学科研学课程", "人文历史探索", "生涯规划指导"],
    },
    {
      id: 6,
      icon: Baby,
      title: "学前教育与托育",
      desc: "提供专业的学前教育与托育服务，呵护幼儿健康成长。",
      longDesc:
        "输出北师大优质学前教育理念与管理标准，提供幼儿园委托管理、品牌加盟、师资培训、课程资源导入等服务。关注0-3岁婴幼儿托育服务，建立科学的照护体系。",
      image:
        "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?q=80&w=2940&auto=format&fit=crop",
      features: ["幼儿园委托管理", "0-3岁托育服务", "科学照护体系"],
    },
  ];

  return (
    <section id="services" className="bg-dark relative">
      {/* Mobile Layout: Sticky Horizontal Scroll */}
      <div ref={containerRef} className="lg:hidden relative h-[300vh]">
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
          <div className="px-6 mb-8">
            <span className="text-accent font-bold tracking-widest uppercase text-sm">
              Our Services
            </span>
            <h2 className="text-4xl font-display font-bold mt-4 text-white">
              全方位教育
              <br />
              <motion.span
                initial={{ color: "rgba(255, 255, 255, 0.5)" }}
                whileInView={{ color: "#FACC15" }}
                viewport={{ once: false }}
                transition={{ duration: 0.5 }}
              >
                解决方案
              </motion.span>
            </h2>
          </div>

          <motion.div
            ref={mobileContentRef}
            style={{ x }}
            className="flex gap-6 px-6 w-max will-change-transform"
          >
            {services.map((service) => (
              <div
                key={service.id}
                className="w-[85vw] h-[60vh] bg-white/5 border border-white/10 rounded-xl overflow-hidden flex-shrink-0 flex flex-col"
              >
                <div className="h-[50%] overflow-hidden relative flex-shrink-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="p-2 bg-accent rounded-lg inline-block mb-2">
                      <service.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">
                      {service.title}
                    </h3>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-white/60 text-sm leading-relaxed mb-6 line-clamp-5">
                    {service.longDesc}
                  </p>
                  <div className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                        <span className="text-white/80 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* PC Layout: Modern Grid */}
      <div className="hidden lg:block py-32 container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-accent font-bold tracking-widest uppercase text-sm">
            Our Services
          </span>
          <h2 className="text-5xl font-display font-bold mt-4 text-white">
            全方位教育
            <motion.span
              initial={{ color: "rgba(255, 255, 255, 0.5)" }}
              whileInView={{ color: "#FACC15" }}
              viewport={{ once: false }}
              transition={{ duration: 0.5 }}
            >
              解决方案
            </motion.span>
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {services.map((service) => (
            <motion.div
              key={service.id}
              onMouseEnter={() => setHoveredId(service.id)}
              onMouseLeave={() => setHoveredId(null)}
              className="group relative h-[400px] rounded-xl overflow-hidden cursor-pointer border border-white/10 bg-white/5"
            >
              {/* Background Image (Always visible) */}
              <div className="absolute inset-0 transition-all duration-700">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Overlay: Dark by default, lighter on hover */}
                <div className="absolute inset-0 bg-dark/80 group-hover:bg-dark/40 transition-colors duration-700 backdrop-blur-[2px] group-hover:backdrop-blur-0" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between relative z-10">
                <div className="flex justify-between items-start">
                  <div
                    className={`p-3 rounded-xl transition-colors duration-300 ${
                      hoveredId === service.id
                        ? "bg-accent text-white"
                        : "bg-white/10 text-white/60"
                    }`}
                  >
                    <service.icon className="w-6 h-6" />
                  </div>
                  <ArrowRight
                    className={`w-6 h-6 text-white transition-all duration-300 ${
                      hoveredId === service.id
                        ? "opacity-100 translate-x-0"
                        : "opacity-0 -translate-x-4"
                    }`}
                  />
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:translate-y-0 transition-transform duration-300">
                    {service.title}
                  </h3>
                  <p
                    className={`text-white/60 text-sm leading-relaxed mb-6 transition-all duration-300 ${
                      hoveredId === service.id
                        ? "opacity-100 translate-y-0"
                        : "opacity-100"
                    }`}
                  >
                    {service.desc}
                  </p>

                  {/* Features List (Slides up on hover) */}
                  <div
                    className={`space-y-2 overflow-hidden transition-all duration-500 ${
                      hoveredId === service.id
                        ? "max-h-40 opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <CheckCircle2 className="w-4 h-4 text-accent" />
                        <span className="text-white/90 text-sm font-medium">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
