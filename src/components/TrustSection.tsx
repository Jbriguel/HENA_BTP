import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useI18n } from "@/lib/i18n";
import founder1 from "@/assets/founder-1.jpg";
import interior1 from "@/assets/interior-1.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.6 } }),
};

const TrustSection = () => {
  const { t } = useI18n();

  const stats = [
    { number: "5+", label: t.trust.years },
    { number: "150+", label: t.trust.units },
    { number: "100%", label: t.trust.hse },
    { number: "100%", label: t.trust.satisfaction },
  ];

  const awards = [
    { icon: Star, title: "Excellence HSE", desc: "Reconnue pour le strict respect des normes d'hygiène, de sécurité et de conformité environnementale sur tous les chantiers." },
    { icon: Star, title: "Qualité Construction", desc: "Finitions haut de gamme, matériaux premium et contrôle qualité rigoureux à chaque étape du projet." },
    { icon: Star, title: "Satisfaction Client", desc: "98% de nos clients recommandent HENA BTP pour leurs projets de construction et de rénovation." },
  ];

  return (
    <section className="py-24 lg:py-36 section-padding bg-background marble-gold-bg">
      <div className="section-container">
        {/* Section label */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex items-start gap-6 mb-20"
        >
          {/* <motion.span variants={fadeUp} custom={0} className="text-muted-foreground font-body text-sm">(01)</motion.span> */}
          <motion.span variants={fadeUp} custom={0} className="text-bordeaux font-body text-sm uppercase tracking-widest">{t.trust.tag}</motion.span>
        </motion.div>

        {/* Top: editorial intro */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid lg:grid-cols-2 gap-12 mb-24">
          <motion.p
            variants={fadeUp}
            custom={0}
            className="font-heading text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground leading-[1.15] italic"
          >
            {t.trust.foundersSub}
          </motion.p>
          <div className="flex flex-col justify-end">
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground font-body leading-relaxed mb-6 max-w-md">
              HENA BTP, membre du Groupe HSE, est née de la volonté de construire des ouvrages modernes et durables au Bénin, en alliant expertise technique et respect rigoureux des normes de sécurité.
            </motion.p>
            <motion.div variants={fadeUp} custom={2}>
              <Link to="/about" className="inline-flex items-center gap-2 text-bordeaux font-body text-sm tracking-wider uppercase hover:gap-3 transition-all">
                {t.project.learnMore} <ArrowUpRight size={16} />
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Awards + Image */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid lg:grid-cols-2 gap-6 mb-24">
          <div className="bg-card border border-border rounded-2xl p-8 lg:p-12 shadow-lg">
            <motion.h3 variants={fadeUp} custom={0} className="font-heading text-2xl font-bold text-foreground mb-8">
              {t.trust.title}
            </motion.h3>
            <div className="space-y-6">
              {awards.map((a, i) => (
                <motion.div key={a.title} variants={fadeUp} custom={i + 1} className={`flex gap-4 p-4 rounded-xl transition-all duration-300 hover:bg-bordeaux/5 ${i % 2 === 0 ? 'bg-foreground/5' : 'bg-background'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${i % 2 === 0 ? 'bg-bordeaux text-white' : 'bg-bordeaux/10 text-bordeaux'}`}>
                    <a.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-heading text-lg font-semibold text-foreground mb-1">{a.title}</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">{a.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <motion.div variants={fadeUp} custom={0} className="relative rounded-2xl overflow-hidden min-h-[360px] shadow-xl group">
            <img src={interior1} alt="Interior" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" width={1280} height={960} />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          </motion.div>
        </motion.div>

        {/* Stats row */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-border pt-12">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} variants={fadeUp} custom={i} className="text-center lg:text-left">
              <p className="stat-number mb-2">{stat.number}</p>
              <p className="text-muted-foreground font-body text-sm tracking-wider uppercase">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TrustSection;
