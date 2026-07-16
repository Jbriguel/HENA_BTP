import { motion } from "framer-motion";
import { Banknote, CalendarClock, CreditCard, CheckCircle2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6 } }),
};

const PaymentSection = () => {
  const { t } = useI18n();

  const plans = [
    { icon: Banknote, title: t.payment.cash, desc: t.payment.cashDesc, highlight: t.payment.cashHighlight },
    { icon: CalendarClock, title: t.payment.installment, desc: t.payment.installmentDesc, highlight: t.payment.installmentHighlight },
    { icon: CreditCard, title: t.payment.monthly, desc: t.payment.monthlyDesc, highlight: t.payment.monthlyHighlight },
  ];

  return (
    <section className="py-20 lg:py-32 section-padding bg-background marble-gold-bg">
      <div className="section-container">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <motion.p variants={fadeUp} custom={0} className="text-bordeaux text-sm tracking-[0.3em] uppercase mb-4">{t.payment.tag}</motion.p>
          <motion.h2 variants={fadeUp} custom={1} className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">{t.payment.title}</motion.h2>
          <motion.div variants={fadeUp} custom={2} className="w-20 h-0.5 bg-bordeaux mx-auto" />
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-8">
          {plans.map((p, i) => (
            <motion.div key={p.title} variants={fadeUp} custom={i} className="card-luxury p-8 text-center relative">
              {/* <div className="absolute top-4 right-4 bg-bordeaux/10 text-bordeaux text-xs font-semibold px-3 py-1 rounded-full border border-bordeaux/20">
                {p.highlight}
              </div> */}
              <div className="w-16 h-16 rounded-full bg-bordeaux flex items-center justify-center mx-auto mb-6">
                <p.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-foreground mb-4">{p.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{p.desc}</p>
              <div className="mt-6 flex items-center justify-center gap-2 text-foreground text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-bordeaux" />
                {t.payment.contract}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PaymentSection;
