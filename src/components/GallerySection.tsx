import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import villa1 from "@/assets/villa-1.jpg";
import interior1 from "@/assets/interior-1.jpg";
import eco1 from "@/assets/eco-1.jpg";
import construction1 from "@/assets/construction-1.jpg";
import lifestyle1 from "@/assets/lifestyle-1.jpg";
import apartment1 from "@/assets/apartment-1.jpg";

const images = [
  { src: villa1, alt: "Villa moderne Fidjrossè", label: "Villa Moderne — Fidjrossè" },
  { src: interior1, alt: "Intérieur bâtiment", label: "Intérieur Bâtiment" },
  { src: lifestyle1, alt: "École primaire Abomey-Calavi", label: "École Primaire — Abomey-Calavi" },
  { src: eco1, alt: "Travaux publics", label: "Travaux Publics" },
  { src: apartment1, alt: "Immeuble de bureaux Cotonou", label: "Immeuble de Bureaux — Cotonou" },
  { src: construction1, alt: "Chantier en cours", label: "Chantier en cours" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.6 } }),
};

const GallerySection = () => {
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
          {/* <span className="text-muted-foreground font-body text-sm">(04)</span> */}
          <span className="text-bordeaux font-body text-sm uppercase tracking-widest">{t.gallery.tag}</span>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="mb-16">
          <motion.h2 variants={fadeUp} custom={0} className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground italic leading-[1.15] max-w-3xl">
            {t.gallery.title}
          </motion.h2>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, i) => (
            <motion.div
              key={img.label}
              variants={fadeUp}
              custom={i}
              className={`relative overflow-hidden rounded-xl group cursor-pointer ${i === 0 ? "col-span-2 lg:col-span-1 row-span-2" : ""}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                width={1280}
                height={960}
                className="w-full h-full object-cover min-h-[200px] md:min-h-[280px] group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end">
                <span className="p-5 text-white font-heading text-sm tracking-wider">
                  {img.label}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default GallerySection;
