import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const testimonials = [
  { name: "Koffi Adjovi", location: "Cotonou, Bénin", text: "HENA BTP a construit notre villa à Fidjrossè. Travail impeccable, respect des délais et normes HSE scrupuleusement suivies. Je recommande vivement.", rating: 5 },
  { name: "Mariam Sossou", location: "Abomey-Calavi, Bénin", text: "L'équipe de HENA BTP a rénové notre bâtiment administratif avec un professionnalisme remarquable. La qualité des finitions dépasse nos attentes.", rating: 5 },
  { name: "Jean-Paul Hounkpatin", location: "Cotonou, Bénin", text: "Pour nos travaux de voirie, HENA BTP a su allier expertise technique et respect de l'environnement. Un partenaire de confiance pour tout projet BTP.", rating: 5 },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6 } }),
};

const TestimonialsSection = () => {
  const { t } = useI18n();

  return (
    <section className="py-24 lg:py-36 section-padding bg-background">
      <div className="section-container">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex items-start gap-6 mb-10"
        >
          {/* <span className="text-muted-foreground font-body text-sm">(05)</span> */}
          <span className="text-bordeaux font-body text-sm uppercase tracking-widest">{t.testimonials.tag}</span>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-16">
          <motion.h2 variants={fadeUp} custom={0} className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground italic leading-[1.15] max-w-3xl">
            {t.testimonials.title}
          </motion.h2>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-6">
          {testimonials.map((tm, i) => (
            <motion.div 
              key={tm.name} 
              variants={fadeUp} 
              custom={i} 
              className="p-8 rounded-2xl bg-card border border-border relative group hover:shadow-xl hover:shadow-bordeaux/10 hover:-translate-y-1 transition-all duration-300"
            >
              <Quote className="absolute top-6 right-6 w-10 h-10 text-bordeaux/10 group-hover:text-bordeaux/20 transition-colors" />
              
              <div className="flex gap-1 mb-5">
                {Array.from({ length: tm.rating }).map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-bordeaux text-bordeaux" />
                ))}
              </div>
              
              <p className="text-muted-foreground leading-relaxed mb-8 italic font-body text-sm">"{tm.text}"</p>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-bordeaux/20 to-bordeaux/5 flex items-center justify-center border border-bordeaux/20">
                  <span className="text-bordeaux font-bold text-lg">{tm.name.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-foreground">{tm.name}</p>
                  <p className="text-muted-foreground text-sm font-body">{tm.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
