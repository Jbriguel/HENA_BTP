import { motion } from "framer-motion";
import { Eye, Target, Heart, Shield, Building2, MapPin, Users, ShieldCheck, Linkedin } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import founder1 from "@/assets/founder-1.jpg";
import founder2 from "@/assets/founder-2.jpg";
import interior1 from "@/assets/interior-1.jpg";
import lifestyleBg from "@/assets/lifestyle-1.jpg";
import construction1 from "@/assets/construction-1.jpg";
import eco1 from "@/assets/eco-1.jpg";
import PageHero from "@/components/PageHero";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6 } }),
};

const AboutPage = () => {
  const { t } = useI18n();

  const values = [
    { icon: Eye, title: t.about.vision, desc: t.about.visionDesc },
    { icon: Target, title: t.about.mission, desc: t.about.missionDesc },
    { icon: Heart, title: t.about.story, desc: t.about.storyDesc },
  ];

  const stats = [
    { icon: Shield, number: "5+", label: t.trust.years },
    { icon: Building2, number: "150+", label: t.trust.units },
    { icon: ShieldCheck, number: "100%", label: t.trust.hse },
    { icon: Users, number: "100%", label: t.trust.satisfaction },
  ];

  const founders = [
    { name: "Ariane Zossou", role: "Directrice Générale", image: founder1, expertise: "Stratégie & Management" },
    { name: "Ezéckiel Dossou Houngbeme", role: "Contrôleur Principal", image: interior1, expertise: "Contrôle Qualité & HSE" },
    { name: "Alexandre Gnimahoue", role: "Directeur Technique", image: founder2, expertise: "Génie Civil & Bâtiment" },
    { name: "Koffi Adjolokoun", role: "Chef de Chantier", image: construction1, expertise: "Gros Œuvre & Bâtiment" },
    { name: "Mariam Adékambi", role: "Ingénieure Études", image: lifestyleBg, expertise: "Études Techniques & Conception" },
    { name: "Benoît Sossou", role: "Responsable Travaux Publics", image: eco1, expertise: "Infrastructures & Assainissement" },
  ];

  return (
    <div>
      <PageHero
        tag={t.about.tag}
        title={t.about.title}
        subtitle={t.about.storyDesc}
        image={lifestyleBg}
        imageAlt="HENA BTP — À propos"
      />

      {/* Values */}
      <section className="py-20 section-padding bg-background marble-gold-bg">
        <div className="section-container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div key={v.title} variants={fadeUp} custom={i} className="card-luxury p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-bordeaux flex items-center justify-center mx-auto mb-6">
                  <v.icon className="w-7 h-7 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-4">{v.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 section-padding bg-background">
        <div className="section-container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} variants={fadeUp} custom={i} className="text-center">
                <stat.icon className="w-8 h-8 text-bordeaux mx-auto mb-4" />
                <p className="stat-number mb-2">{stat.number}</p>
                <p className="text-muted-foreground font-body text-sm tracking-wider uppercase">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 section-padding bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-bordeaux via-bordeaux-light to-transparent" />
        <div className="section-container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
            <motion.span variants={fadeUp} custom={0} className="text-bordeaux font-body text-sm uppercase tracking-[0.3em] block mb-4">{t.trust.foundersTitle}</motion.span>
            <motion.h2 variants={fadeUp} custom={1} className="font-heading text-4xl md:text-5xl font-bold text-foreground leading-[1.1] mb-4">
              Des professionnels <span className="text-gold-gradient">passionnés</span>
            </motion.h2>
            <motion.p variants={fadeUp} custom={2} className="text-muted-foreground font-body text-base md:text-lg max-w-xl mx-auto leading-relaxed">{t.trust.foundersSub}</motion.p>
          </motion.div>
          <div className="marquee-mask overflow-hidden">
            <div className="marquee-track gap-6">
              {[...founders, ...founders, ...founders, ...founders].map((f, i) => (
                <div
                  key={`${f.name}-${i}`}
                  className="group relative bg-card border border-border rounded-2xl overflow-hidden transition-all duration-500 hover:border-bordeaux/40 hover:shadow-2xl w-72 flex-shrink-0"
                >
                  <div className="relative h-72 overflow-hidden">
                    <img src={f.image} alt={f.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" width={640} height={800} />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                    {/* <div className="absolute top-4 right-4 bg-bordeaux text-white px-3 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase shadow-lg">
                      {f.role}
                    </div> */}
                  </div>
                  <div className="p-6">
                    <h4 className="font-heading text-xl font-bold text-foreground mb-1">{f.name}</h4>
                    <p className="text-bordeaux text-sm font-body font-medium mb-3">{f.expertise}</p>
                    <div className="w-12 h-0.5 bg-bordeaux/30 mb-4 group-hover:w-full group-hover:bg-bordeaux transition-all duration-500" />
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground text-xs uppercase tracking-wider">Groupe HSE</span>
                      <a href="#" aria-label={`LinkedIn ${f.name}`} className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:border-bordeaux hover:text-bordeaux transition-all duration-300">
                        <Linkedin className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
