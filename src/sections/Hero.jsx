import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=2000&auto=format&fit=crop" 
          alt="Cinematic Aviation Background" 
          className="w-full h-full object-cover object-center scale-105"
        />
        {/* Gradient overlays for cinematic depth */}
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent z-10"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-20 flex flex-col items-start w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="h-[1px] w-12 bg-green"></span>
            <span className="text-green uppercase tracking-[0.2em] text-sm font-semibold" style={{ fontFamily: 'neu' }}>
              Premium Flight Academy
            </span>
          </div>

          <h1 
            className="text-5xl md:text-7xl lg:text-8xl text-white leading-[1.1] mb-8"
            style={{ fontFamily: 'neu' }}
          >
            Command The <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">
              Skies.
            </span>
          </h1>

          <p 
            className="text-white/70 text-lg md:text-xl max-w-2xl mb-12 leading-relaxed"
            style={{ fontFamily: 'hell' }}
          >
            Experience world-class pilot training with cutting-edge simulators, a modern fleet, and airline-standard instruction. Your journey to the flight deck starts here.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Link 
              to="/programs"
              className="w-full sm:w-auto px-8 py-4 bg-green text-black font-medium rounded-sm flex items-center justify-center gap-3 hover:bg-white transition-all shadow-[0_0_20px_rgba(0,150,96,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] group"
              style={{ fontFamily: 'neu' }}
            >
              Explore Programs
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <button 
              className="w-full sm:w-auto px-8 py-4 border border-white/20 text-white rounded-sm flex items-center justify-center gap-3 hover:bg-white/10 transition-all group backdrop-blur-sm"
              style={{ fontFamily: 'neu' }}
            >
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-green group-hover:text-black transition-colors">
                <Play className="w-3.5 h-3.5 ml-0.5" />
              </div>
              Watch Showreel
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
      >
        <span className="text-white/50 text-xs tracking-widest uppercase" style={{ fontFamily: 'hell' }}>Scroll</span>
        <div className="w-[1px] h-12 bg-white/20 overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-full h-1/2 bg-green"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
