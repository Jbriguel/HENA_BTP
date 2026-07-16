import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Shield, Sun, Droplets, Wifi, CheckCircle2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import villa1 from "@/assets/villa-1.jpg";
import interior1 from "@/assets/interior-1.jpg";
import eco1 from "@/assets/eco-1.jpg";
import apartment1 from "@/assets/apartment-1.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6 } }),
};

const ProjectDetailPage = () => {
  const { t } = useI18n();

  const benefits = [
    { icon: Shield, title: t.project.secure, desc: t.project.secureSub },
    { icon: Sun, title: t.project.eco, desc: t.project.ecoSub },
    { icon: Droplets, title: t.project.water, desc: t.project.waterSub },
    { icon: Wifi, title: t.project.modern, desc: t.project.modernSub },
  ];

  const galleryImages = [villa1, interior1, eco1, apartment1];

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <img src={villa1} alt="Villa Moderne Fidjrossè" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 h-full flex items-center justify-center section-padding">
          <div className="text-center">
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-bordeaux text-sm tracking-[0.3em] uppercase mb-4">
              {t.project.tag}
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="font-heading text-5xl md:text-7xl font-bold text-white">
              Villa Moderne — Fidjrossè
            </motion.h1>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 section-padding bg-background">
        <div className="section-container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {benefits.map((b, i) => (
              <motion.div key={b.title} variants={fadeUp} custom={i} className="card-luxury p-6 text-center">
                <div className="w-14 h-14 rounded-full bg-bordeaux flex items-center justify-center mx-auto mb-4">
                  <b.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h4 className="font-heading text-lg font-semibold text-foreground mb-2">{b.title}</h4>
                <p className="text-muted-foreground text-sm">{b.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* Pricing */}
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            {[
              { title: t.project.villa, price: t.project.villaPrice, features: ["Haut standing", "Architecture moderne", "Jardin", "Garage", "Normes HSE"] },
              { title: t.project.apartment, price: t.project.apartmentPrice, features: ["Bureaux modernes", "Sécurité 24/7", "Parking", "Finitions premium", "Assainissement intégré"] },
            ].map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2 }} className="card-luxury p-8">
                <h3 className="font-heading text-2xl font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-bordeaux font-heading text-xl font-semibold mb-6">{item.price}</p>
                <ul className="space-y-3 mb-8">
                  {item.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-muted-foreground text-sm">
                      <CheckCircle2 className="w-4 h-4 text-bordeaux flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="btn-gold w-full text-xs">{t.project.reserve}</Link>
              </motion.div>
            ))}
          </div>

          {/* Gallery */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {galleryImages.map((img, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="rounded-lg overflow-hidden">
                <img src={img} alt={`Gallery ${i + 1}`} loading="lazy" className="w-full h-48 object-cover hover:scale-105 transition-transform duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 section-padding bg-background">
        <div className="section-container text-center">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">{t.contact.title}</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="btn-gold">{t.project.reserve}</Link>
            <a href="https://wa.me/2290155496155?text=%20Bonjour%20HENA%20BTP%2C%20je%20souhaite%20demander%20un%20devis%20%2F%20%C3%A9tude%20pour%20mon%20projet%20de%20construction.%20Pouvez-vous%20me%20contacter%20%3F" target="_blank" rel="noopener noreferrer" className="btn-outline-gold">{t.contact.whatsapp}</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProjectDetailPage;
