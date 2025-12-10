import { MapPin, Phone, Mail, Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer
      id="contact"
      className="bg-dark text-white/60 py-8 md:py-12 border-t border-white/5 relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 md:mb-12">
          {/* Brand Column */}
          <div className="col-span-1 lg:col-span-1">
            <div className="flex flex-row items-baseline gap-2 mb-4">
              <span className="text-lg font-display font-bold text-white">
                北京师范大学
              </span>
              <span className="text-sm text-white/60 font-light">
                教育培训中心
              </span>
            </div>
            <p className="text-xs font-light leading-relaxed text-white/60 mb-4">
              做扎根的教育 · 人·爱·创新
              <br />
              做中国基础教育生态的建设者和修复者
            </p>
            <div className="flex space-x-4">
              {/* Social Icons Placeholder */}
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-dark transition-all duration-300"
              >
                <span className="font-bold text-[10px]">WX</span>
              </a>
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-dark transition-all duration-300"
              >
                <span className="font-bold text-[10px]">WB</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="hidden md:block">
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">
              快速导航
            </h4>
            <ul className="flex flex-row gap-6 text-xs md:flex-col md:space-y-2">
              <li>
                <a
                  href="#about"
                  className="hover:text-accent transition-colors flex items-center"
                >
                  <span className="w-1 h-1 bg-primary rounded-full mr-2 opacity-0 hover:opacity-100 transition-opacity"></span>
                  关于我们
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-accent transition-colors flex items-center"
                >
                  <span className="w-1 h-1 bg-primary rounded-full mr-2 opacity-0 hover:opacity-100 transition-opacity"></span>
                  课程服务
                </a>
              </li>
              <li>
                <a
                  href="#cases"
                  className="hover:text-accent transition-colors flex items-center"
                >
                  <span className="w-1 h-1 bg-primary rounded-full mr-2 opacity-0 hover:opacity-100 transition-opacity"></span>
                  成果案例
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-bold mb-4 uppercase tracking-wider text-xs">
              联系方式
            </h4>
            <div className="grid grid-cols-2 gap-x-2 gap-y-4 text-xs">
              <div className="flex items-start space-x-3 group cursor-pointer">
                <Phone className="w-4 h-4 text-primary mt-0.5 group-hover:text-white transition-colors flex-shrink-0" />
                <div>
                  <span className="block text-white mb-0.5">电话</span>
                  <p className="text-white/60 group-hover:text-white/80 transition-colors">
                    010-58805051
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 group cursor-pointer">
                <Mail className="w-4 h-4 text-primary mt-0.5 group-hover:text-white transition-colors flex-shrink-0" />
                <div>
                  <span className="block text-white mb-0.5">邮箱</span>
                  <p className="text-white/60 group-hover:text-white/80 transition-colors break-all">
                    bnujyjt@bnu.edu.cn
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 group cursor-pointer">
                <Globe className="w-4 h-4 text-primary mt-0.5 group-hover:text-white transition-colors flex-shrink-0" />
                <div>
                  <span className="block text-white mb-0.5">官网</span>
                  <p className="text-white/60 group-hover:text-white/80 transition-colors">
                    www.bnu.edu.cn
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 group cursor-pointer">
                <MapPin className="w-4 h-4 text-primary mt-0.5 group-hover:text-white transition-colors flex-shrink-0" />
                <div>
                  <span className="block text-white mb-0.5">地址</span>
                  <p className="text-white/60 group-hover:text-white/80 transition-colors">
                    北京市海淀区文慧园北路10号
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-light text-white/30">
          <p>
            &copy; {new Date().getFullYear()} 北京师范大学教育培训中心 版权所有
            | 京ICP备10031106号
          </p>
          <div className="flex space-x-4 mt-2 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">
              隐私政策
            </a>
            <a href="#" className="hover:text-white transition-colors">
              服务条款
            </a>
            <a href="#" className="hover:text-white transition-colors">
              网站地图
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
