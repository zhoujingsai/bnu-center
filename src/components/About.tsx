import { motion } from "framer-motion";
import { CheckCircle2, Award, Users, BookOpen } from "lucide-react";

const About = () => {
  const stats = [
    { icon: Users, value: "55000+", label: "教博会参会人数" },
    { icon: BookOpen, value: "2400+", label: "创新成果展示" },
    { icon: Award, value: "10000+", label: "研学服务人次" },
  ];

  return (
    <section
      id="about"
      className="py-20 lg:py-32 bg-dark relative overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          {/* Image Composition */}
          <motion.div
            className="lg:w-1/2 relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative z-10 grid grid-cols-2 md:grid-cols-3 gap-4">
              {/* Column 1 */}
              <div className="space-y-4">
                <div className="glass-panel p-2 rounded-xl transform hover:scale-105 transition-transform duration-500 cursor-pointer">
                  <img
                    src="https://images.unsplash.com/photo-1564981797816-1043664bf78d?q=80&w=2874&auto=format&fit=crop"
                    alt="Students"
                    className="rounded-lg w-full h-40 object-cover"
                  />
                </div>
                <div className="glass-panel p-2 rounded-xl transform hover:scale-105 transition-transform duration-500 cursor-pointer">
                  <img
                    src="https://images.unsplash.com/photo-1591123120675-6f7f1aae0e5b?q=80&w=2938&auto=format&fit=crop"
                    alt="Library"
                    className="rounded-lg w-full h-64 object-cover"
                  />
                </div>
              </div>

              {/* Column 2 */}
              <div className="space-y-4 mt-8 md:mt-12">
                <div className="glass-panel p-2 rounded-xl transform hover:scale-105 transition-transform duration-500 cursor-pointer">
                  <img
                    src="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2940&auto=format&fit=crop"
                    alt="Classroom"
                    className="rounded-lg w-full h-40 object-cover"
                  />
                </div>
                <div className="relative h-40 rounded-xl overflow-hidden group cursor-pointer bg-white/5 backdrop-blur-sm">
                  {/* Static Border */}
                  <div className="absolute inset-0 rounded-xl border border-white/10 z-10" />

                  {/* Streaming Border */}
                  <motion.div
                    className="absolute inset-0 z-20 pointer-events-none rounded-xl"
                    style={{
                      padding: "1px",
                      background:
                        "linear-gradient(110deg, transparent 30%, rgba(250, 204, 21, 0.2) 45%, #FACC15 50%, rgba(250, 204, 21, 0.2) 55%, transparent 70%)",
                      backgroundSize: "200% 100%",
                      mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      WebkitMask:
                        "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                      maskComposite: "exclude",
                      WebkitMaskComposite: "xor",
                    }}
                    animate={{ backgroundPosition: ["-100% 0%", "200% 0%"] }}
                    transition={{
                      duration: 6,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />

                  <div className="relative h-full p-6 flex flex-col justify-center z-0">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
                    <div className="relative z-10 mb-1 group-hover:scale-110 transition-transform flex items-baseline">
                      <span className="text-6xl font-number font-bold text-primary tracking-tight">
                        120+
                      </span>
                      <span className="text-xl font-sans font-medium text-white/80 ml-1">
                        年
                      </span>
                    </div>
                    <span className="text-white/80 text-sm font-medium relative z-10">
                      名校积淀
                    </span>
                  </div>
                </div>
                <div className="glass-panel p-2 rounded-xl transform hover:scale-105 transition-transform duration-500 cursor-pointer">
                  <img
                    src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=2849&auto=format&fit=crop"
                    alt="Seminar"
                    className="rounded-lg w-full h-40 object-cover"
                  />
                </div>
              </div>

              {/* Column 3 (PC Only) */}
              <div className="space-y-4 mt-16 md:mt-24 hidden md:block">
                <div className="glass-panel p-2 rounded-xl transform hover:scale-105 transition-transform duration-500 cursor-pointer">
                  <img
                    src="https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2886&auto=format&fit=crop"
                    alt="Campus"
                    className="rounded-lg w-full h-56 object-cover"
                  />
                </div>
                <div className="glass-panel p-2 rounded-xl transform hover:scale-105 transition-transform duration-500 cursor-pointer">
                  <img
                    src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2940&auto=format&fit=crop"
                    alt="Architecture"
                    className="rounded-lg w-full h-48 object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/20 rounded-full blur-[80px]" />
            <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-accent/20 rounded-full blur-[80px]" />
          </motion.div>

          {/* Content */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-accent font-bold tracking-widest uppercase mb-4 text-sm">
              About Us
            </h2>
            <h3 className="text-4xl md:text-6xl font-display font-bold mb-8 text-white leading-tight">
              做扎根的教育
              <br />
              <span className="text-primary">人 · 爱 · 创新</span>
            </h3>

            <p className="text-lg text-white/60 mb-10 leading-relaxed font-light">
              北京师范大学教育集团（北京师大励耘教育科技发展集团有限公司）是北京师范大学服务地方基础教育的重要窗口和平台。我们致力于促进北师大教育科研成果的转化与应用，为地方基础教育改革与发展提供全方位支持和优质服务。
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {[
                "做中国基础教育生态的建设者和修复者",
                "促进北师大教育科研成果转化",
                "全方位支持地方基础教育改革",
                "提供优质的教育增值服务",
              ].map((feature, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="mt-1">
                    <CheckCircle2 className="w-5 h-5 text-accent drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
                  </div>
                  <span className="text-white/80 font-medium group-hover:text-white transition-colors">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            {/* Core Advantages */}
            <div className="mb-8 space-y-4">
              <h4 className="text-white font-bold text-lg border-l-4 border-primary pl-4">
                核心优势
              </h4>
              <div className="grid grid-cols-1 gap-3">
                <div className="bg-white/5 p-4 rounded-lg border border-white/5 hover:border-accent/30 transition-colors">
                  <h5 className="text-accent font-bold mb-1">立足顶级标准</h5>
                  <p className="text-white/60 text-sm">
                    依托北师大百年积淀，对标国际一流教育服务标准。
                  </p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg border border-white/5 hover:border-accent/30 transition-colors">
                  <h5 className="text-accent font-bold mb-1">立足自主研发</h5>
                  <p className="text-white/60 text-sm">
                    联合心理学部、教育学部等顶尖团队，研发具有自主知识产权的课程体系。
                  </p>
                </div>
                <div className="bg-white/5 p-4 rounded-lg border border-white/5 hover:border-accent/30 transition-colors">
                  <h5 className="text-accent font-bold mb-1">立足体系建设</h5>
                  <p className="text-white/60 text-sm">
                    构建“认证+共育+公益”三位一体的服务闭环，确保项目落地实效。
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-8 border-t border-white/10 pt-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="text-center lg:text-left group cursor-default"
                >
                  <div className="flex items-center justify-center lg:justify-start mb-3 text-white/40 group-hover:text-accent transition-colors">
                    <stat.icon className="w-8 h-8" />
                  </div>
                  <div className="text-3xl font-display font-bold text-white mb-1 group-hover:text-glow transition-all">
                    {stat.value}
                  </div>
                  <div className="text-sm text-white/40 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
