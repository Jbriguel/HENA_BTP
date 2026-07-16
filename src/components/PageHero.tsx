import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface PageHeroProps {
  tag: string;
  title: string;
  subtitle?: string;
  image: string;
  imageAlt?: string;
  ctaLabel?: string;
  ctaTo?: string;
}

const PageHero = ({ tag, title, subtitle, image, imageAlt = "", ctaLabel, ctaTo }: PageHeroProps) => {
  return (
    <section className="relative min-h-[65vh] lg:min-h-[72vh] flex flex-col justify-end overflow-hidden pt-20">
      <img
        src={image}
        alt={imageAlt}
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 page-hero-overlay" />

      {/* Gold accent line top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-bordeaux/50 to-transparent" />

      <div className="relative z-10 pb-16 lg:pb-24 section-padding section-container w-full">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-3 mb-5"
        >
          <div className="w-8 h-px bg-bordeaux" />
          <span className="text-bordeaux font-body text-xs tracking-[0.35em] uppercase">{tag}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.75 }}
          className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-5"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="text-white/60 font-body text-base md:text-lg max-w-2xl mb-8"
          >
            {subtitle}
          </motion.p>
        )}

        {ctaLabel && ctaTo && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Link to={ctaTo} className="btn-gold">
              {ctaLabel}
            </Link>
          </motion.div>
        )}
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2">
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-1.5 rounded-full bg-bordeaux"
          />
        </div>
      </motion.div>

      {/* Gold accent line bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-bordeaux/30 to-transparent" />
    </section>
  );
};

export default PageHero;
