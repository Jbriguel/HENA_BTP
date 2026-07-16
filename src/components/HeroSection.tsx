import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import heroBg from "@/assets/hero-bg.jpg";
import villa1 from "@/assets/villa-1.jpg";

const WHATSAPP_URL = `https://wa.me/2290155496155?text=${encodeURIComponent("Bonjour HENA BTP, je souhaite demander un devis / étude pour mon projet de construction. Pouvez-vous me contacter ?")}`;

const tags = ["Construction Moderne", "Qualité Premium", "Normes HSE", "Travaux Publics"];

const HeroSection = () => {
  const { t } = useI18n();

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">
      <img
        src={heroBg}
        alt="HENA BTP construction site in Benin"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 hero-overlay" />

      <div className="relative z-10 flex-1 flex flex-col justify-end pb-12 lg:pb-20 section-padding section-container w-full pt-28">
        <div className="grid lg:grid-cols-2 gap-12 items-end">
          {/* Left: Headline */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-1.5 rounded-full border border-foreground/20 text-foreground/80 text-xs tracking-wider font-body"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6"
            >
              {t.hero.headline1}
              <br />
              <span className="text-gold-gradient">{t.hero.headline2}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="text-white/60 font-body text-base md:text-lg max-w-md mb-8"
            >
              {t.hero.sub}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link to="/contact" className="btn-gold">
                {t.hero.cta1}
              </Link>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-outline-gold inline-flex items-center gap-2">
                <MessageCircle size={18} />
                {t.hero.cta2}
              </a>
            </motion.div>
          </div>

          {/* Right: Featured card with floating animation */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="hidden lg:block relative"
          >
            {/* Gold accent bar */}
            <motion.div
              className="absolute w-[85%] h-[75%] bg-bordeaux/20 rounded-2xl -rotate-3 z-0"
              style={{
                boxShadow: '0 20px 25px -5px rgba(139, 26, 43, 0.2), 0 10px 10px -5px rgba(139, 26, 43, 0.1)'
              }}
              animate={{
                rotate: [-3, -2, -3],
              }}
              transition={{
                duration: 6,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "reverse"
              }}
            />

            {/* Main card */}
            <motion.div
              className="relative z-10 rounded-2xl overflow-hidden group cursor-pointer shadow-2xl"
              whileHover={{ 
                scale: 1.02,
                y: -8,
                transition: { duration: 0.3 }
              }}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 5,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "reverse"
              }}
            >
              <img
                src={villa1}
                alt="Villa premium"
                className="w-full h-80 object-cover"
                width={640}
                height={480}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
              
              {/* Floating badge */}
              <motion.div
                className="absolute top-4 left-4 bg-bordeaux text-white px-4 py-2 rounded-full text-xs font-bold tracking-wider"
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 3,
                  ease: "easeInOut",
                  repeat: Infinity,
                  repeatType: "reverse"
                }}
              >
                CHANTIER PHARE
              </motion.div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <p className="text-bordeaux text-xs tracking-widest uppercase mb-2 font-semibold">Fidjrossè</p>
                    <p className="text-white font-heading text-2xl font-bold mb-1">Villa Moderne</p>
                    <p className="text-white/70 text-sm">Cotonou — Devis sur mesure</p>
                  </div>
                  <Link
                    to="/projects/villa-fidjrosse"
                    className="w-14 h-14 rounded-full bg-bordeaux flex items-center justify-center text-white hover:scale-110 transition-transform shadow-lg"
                  >
                    <ArrowUpRight size={24} />
                  </Link>
                </div>

                {/* Features badges */}
                <div className="flex gap-2 flex-wrap">
                  <span className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-white/80 text-xs">Haut standing</span>
                  <span className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-white/80 text-xs">350m²</span>
                  <span className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-white/80 text-xs">Normes HSE</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 lg:left-8 lg:translate-x-0"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 rounded-full bg-bordeaux"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
