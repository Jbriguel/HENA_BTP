import { motion } from "framer-motion";
import { TrendingUp, ShieldCheck, CreditCard, BarChart3 } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.6 } }),
};

const WhyInvestSection = () => {
  const { t } = useI18n();

  const reasons = [
    { icon: TrendingUp, title: t.whyInvest.roi, desc: t.whyInvest.roiDesc },
    { icon: BarChart3, title: t.whyInvest.market, desc: t.whyInvest.marketDesc },
    { icon: ShieldCheck, title: t.whyInvest.secure, desc: t.whyInvest.secureDesc },
    { icon: CreditCard, title: t.whyInvest.flexible, desc: t.whyInvest.flexibleDesc },
  ];

  return (
    <section className="py-24 lg:py-36 section-padding bg-background marble-gold-bg">
      <div className="section-container">
        {/* Section label */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex items-start gap-6 mb-10"
        >
          {/* <span className="text-muted-foreground font-body text-sm">(03)</span> */}
          <span className="text-bordeaux font-body text-sm uppercase tracking-widest">{t.whyInvest.tag}</span>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-16">
          <motion.h2 variants={fadeUp} custom={0} className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground italic leading-[1.15] max-w-3xl">
            {t.whyInvest.title}
          </motion.h2>
        </motion.div>

        {/* Horizontal feature strip */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              variants={fadeUp}
              custom={i}
              className="bg-card border border-border rounded-2xl p-6 hover:shadow-xl hover:shadow-bordeaux/10 hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden"
            >
              {/* Number badge */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-bordeaux/10 flex items-center justify-center text-bordeaux font-bold text-sm">
                0{i + 1}
              </div>
              
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-bordeaux/20 to-bordeaux/5 flex items-center justify-center mb-6 group-hover:bg-bordeaux transition-all duration-300">
                <r.icon className="w-6 h-6 text-bordeaux group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-3">{r.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyInvestSection;
