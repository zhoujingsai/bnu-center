import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 lg:py-32 bg-dark relative overflow-hidden"
    >
      {/* Background Accents */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] transform translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] transform -translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-accent font-bold tracking-widest uppercase text-sm">
              Get in Touch
            </span>
            <h2 className="text-5xl md:text-7xl font-display font-bold mt-4 mb-8 text-white">
              开启合作
              <br />
              <span className="text-white/50">新篇章</span>
            </h2>
            <p className="text-white/60 mb-12 text-xl font-light leading-relaxed">
              如果您有任何合作意向或咨询需求，请随时与我们联系。
              <br />
              我们的专业团队将在24小时内为您提供详细的解决方案。
            </p>

            <div className="space-y-8">
              <div className="flex items-center space-x-8 group cursor-pointer">
                <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white mb-1">
                    咨询电话
                  </h3>
                  <p className="text-white/60 group-hover:text-accent transition-colors text-lg">
                    010-58805051
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-8 group cursor-pointer">
                <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white mb-1">
                    电子邮箱
                  </h3>
                  <p className="text-white/60 group-hover:text-accent transition-colors text-lg">
                    bnujyjt@bnu.edu.cn
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-8 group cursor-pointer">
                <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white mb-1">地址</h3>
                  <p className="text-white/60 group-hover:text-accent transition-colors text-lg">
                    北京市海淀区文慧园北路10号北京师范大学南院综合楼三层
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-panel p-10 md:p-12 rounded-xl"
          >
            <h3 className="text-3xl font-display font-bold mb-8 text-white">
              在线留言
            </h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/40 uppercase tracking-wider">
                    姓名
                  </label>
                  <input
                    type="text"
                    className="w-full px-0 py-4 bg-transparent border-b border-white/20 focus:border-accent outline-none text-white placeholder-white/20 transition-all text-lg"
                    placeholder="您的姓名"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-white/40 uppercase tracking-wider">
                    电话
                  </label>
                  <input
                    type="tel"
                    className="w-full px-0 py-4 bg-transparent border-b border-white/20 focus:border-accent outline-none text-white placeholder-white/20 transition-all text-lg"
                    placeholder="您的联系方式"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-white/40 uppercase tracking-wider">
                  留言内容
                </label>
                <textarea
                  rows={4}
                  className="w-full px-0 py-4 bg-transparent border-b border-white/20 focus:border-accent outline-none text-white placeholder-white/20 transition-all resize-none text-lg"
                  placeholder="请输入您的需求..."
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-white text-dark font-bold py-5 rounded-full hover:bg-accent transition-all duration-300 flex items-center justify-center text-lg mt-4 group"
              >
                发送留言{" "}
                <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
