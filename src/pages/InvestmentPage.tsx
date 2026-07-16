import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import WhyInvestSection from "@/components/WhyInvestSection";
import PaymentSection from "@/components/PaymentSection";
import ecoBg from "@/assets/eco-1.jpg";
import PageHero from "@/components/PageHero";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6 } }),
};

const InvestmentPage = () => {
  const { t } = useI18n();

  return (
    <div>
      <PageHero
        tag={t.nav.investment}
        title={t.investment.pageTitle}
        subtitle={t.investment.pageSub}
        image={ecoBg}
        imageAlt="Services HENA BTP"
        ctaLabel={t.hero.cta2}
        ctaTo="/contact"
      />

      <WhyInvestSection />

      {/* HSE Commitment */}
      <section className="py-24 lg:py-32 section-padding bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-bordeaux via-bordeaux-light to-transparent" />
        <div className="section-container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="max-w-3xl mx-auto text-center">
            <motion.div variants={fadeUp} custom={0} className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-bordeaux mb-6">
              <ShieldCheck className="w-8 h-8 text-white" />
            </motion.div>
            <motion.span variants={fadeUp} custom={0} className="text-bordeaux font-body text-sm uppercase tracking-[0.3em] block mb-4">
              {t.investment.securityTitle}
            </motion.span>
            <motion.h2 variants={fadeUp} custom={1} className="font-heading text-4xl md:text-4xl lg:text-5xl text-foreground mb-6">
              {t.investment.securityDesc}
            </motion.h2>
            <motion.div variants={fadeUp} custom={2}>
              <Link to="/contact" className="btn-gold inline-flex items-center gap-2">
                {t.hero.cta2}
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <PaymentSection />
    </div>
  );
};

export default InvestmentPage;
