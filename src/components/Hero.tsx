import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

const Hero = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-dark">
      {/* Background Image with Focus Mask */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2370&auto=format&fit=crop')] bg-cover bg-center" />
        {/* Vignette / Focus Mask - Adjusted for new Deep Night Blue theme */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark/90 via-dark/40 to-dark/95 md:from-dark/80 md:via-dark/20 md:to-dark/90" />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="container mx-auto px-6 relative z-10 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <h1 className="font-display font-bold mb-8 leading-tight tracking-tighter text-white drop-shadow-2xl flex flex-col items-center gap-2">
            <span className="text-4xl md:text-6xl lg:text-7xl tracking-widest">
              北京师范大学
            </span>
            <span className="text-3xl md:text-4xl lg:text-5xl text-primary">
              教育培训中心
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-white/90 mb-4 max-w-3xl mx-auto font-light leading-relaxed drop-shadow-lg">
            做中国基础教育生态的建设者和修复者
          </p>
          <p className="text-sm md:text-base text-white/70 mb-12 max-w-2xl mx-auto font-light tracking-widest uppercase drop-shadow-md">
            To be the Builder and Restorer of China's Basic Education Ecology
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.a
              href="#about"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-4 bg-primary text-dark rounded-full font-bold text-lg overflow-hidden shadow-[0_0_20px_rgba(255,184,0,0.3)] hover:shadow-[0_0_30px_rgba(255,184,0,0.5)] transition-shadow cursor-pointer"
            >
              <span className="relative z-10 flex items-center">
                探索更多
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white mix-blend-overlay opacity-0 group-hover:opacity-20 transition-opacity" />
            </motion.a>
          </div>
        </motion.div>
      </motion.div>

      {/* Enhanced Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-0 right-0 flex flex-col items-center gap-2 cursor-pointer z-20"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1 }}
        onClick={() => {
          const aboutSection = document.getElementById("about");
          if (aboutSection) {
            aboutSection.scrollIntoView({ behavior: "smooth" });
          }
        }}
      >
        <span className="text-xs uppercase tracking-widest text-white/50 mb-2">
          向下滚动
        </span>
        <div className="w-[30px] h-[50px] rounded-full border-2 border-white/30 flex justify-center p-2 backdrop-blur-sm">
          <motion.div
            className="w-1.5 h-1.5 bg-primary rounded-full"
            animate={{
              y: [0, 24, 0],
              opacity: [1, 0, 0],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-white/30 mt-1" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
