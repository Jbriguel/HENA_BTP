import { motion } from "framer-motion";
import { ArrowUpRight, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import { useI18n } from "@/lib/i18n";
import founder1 from "@/assets/founder-1.jpg";
import founder2 from "@/assets/founder-2.jpg";
import interior1 from "@/assets/interior-1.jpg";
import lifestyle1 from "@/assets/lifestyle-1.jpg";
import construction1 from "@/assets/construction-1.jpg";
import eco1 from "@/assets/eco-1.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.6 } }),
};

const team = [
  { name: "Ariane Zossou", role: "Directrice Générale", image: founder1, expertise: "Stratégie & Management" },
  { name: "Ezéckiel Dossou Houngbeme", role: "Contrôleur Principal", image: interior1, expertise: "Contrôle Qualité & HSE" },
  { name: "Alexandre Gnimahoue", role: "Directeur Technique", image: founder2, expertise: "Génie Civil & Bâtiment" },
  { name: "Koffi Adjolokoun", role: "Chef de Chantier", image: construction1, expertise: "Gros Œuvre & Bâtiment" },
  { name: "Mariam Adékambi", role: "Ingénieure Études", image: lifestyle1, expertise: "Études Techniques & Conception" },
  { name: "Benoît Sossou", role: "Responsable Travaux Publics", image: eco1, expertise: "Infrastructures & Assainissement" },
];

const AboutSection = () => {
  const { t } = useI18n();

  return (
    <section className="py-24 lg:py-36 section-padding bg-background relative overflow-hidden">
      {/* Decorative accent bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-bordeaux via-bordeaux-light to-transparent" />

      <div className="section-container">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span variants={fadeUp} custom={0} className="text-bordeaux font-body text-sm uppercase tracking-[0.3em] block mb-4">
            {t.trust.foundersTitle}
          </motion.span>
          <motion.h2 variants={fadeUp} custom={1} className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.1] mb-4">
            Des professionnels <span className="text-gold-gradient">passionnés</span>
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="text-muted-foreground font-body text-base md:text-lg max-w-xl mx-auto leading-relaxed">
            {t.trust.foundersSub}
          </motion.p>
        </motion.div>

        {/* Team marquee */}
        <div className="marquee-mask overflow-hidden">
          <div className="marquee-track gap-6">
            {[...team, ...team, ...team, ...team].map((member, i) => (
              <div
                key={`${member.name}-${i}`}
                className="group relative bg-card border border-border rounded-2xl overflow-hidden transition-all duration-500 hover:border-bordeaux/40 hover:shadow-2xl w-72 flex-shrink-0"
              >
                {/* Image */}
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    width={640}
                    height={800}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />

                  {/* Role badge floating on image */}
                  {/* <div className="absolute top-4 right-4 bg-bordeaux text-white px-3 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase shadow-lg">
                    {member.role}
                  </div> */}
                </div>

                {/* Content */}
                <div className="p-6">
                  <h4 className="font-heading text-xl font-bold text-foreground mb-1">{member.name}</h4>
                  <p className="text-bordeaux text-sm font-body font-medium mb-3">{member.expertise}</p>

                  {/* Divider */}
                  <div className="w-12 h-0.5 bg-bordeaux/30 mb-4 group-hover:w-full group-hover:bg-bordeaux transition-all duration-500" />

                  {/* Social link */}
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground text-xs uppercase tracking-wider">Groupe HSE</span>
                    <a
                      href="#"
                      aria-label={`LinkedIn ${member.name}`}
                      className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-bordeaux hover:text-bordeaux transition-all duration-300"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <Link
            to="/about"
            className="inline-flex items-center gap-2 text-bordeaux font-body text-sm tracking-wider uppercase hover:gap-3 transition-all"
          >
            {t.project.learnMore} <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
