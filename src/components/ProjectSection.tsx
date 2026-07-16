import { motion } from "framer-motion";
import { ArrowUpRight, Building2, HardHat, Hammer, Layers, ShieldCheck, ClipboardCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { useI18n } from "@/lib/i18n";
import villa1 from "@/assets/villa-1.jpg";
import apartment1 from "@/assets/apartment-1.jpg";
import eco1 from "@/assets/eco-1.jpg";
import interior1 from "@/assets/interior-1.jpg";
import lifestyle1 from "@/assets/lifestyle-1.jpg";
import construction1 from "@/assets/construction-1.jpg";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const services = [
  { icon: Building2, img: villa1, titleKey: "s1Title", descKey: "s1Desc", span: "col-span-2 row-span-2" },
  { icon: ClipboardCheck, img: interior1, titleKey: "s2Title", descKey: "s2Desc", span: "" },
  { icon: HardHat, img: eco1, titleKey: "s3Title", descKey: "s3Desc", span: "" },
  { icon: Layers, img: apartment1, titleKey: "s4Title", descKey: "s4Desc", span: "" },
  { icon: Hammer, img: lifestyle1, titleKey: "s5Title", descKey: "s5Desc", span: "" },
  { icon: ShieldCheck, img: construction1, titleKey: "s6Title", descKey: "s6Desc", span: "" },
];

const ProjectSection = () => {
  const { t } = useI18n();

  return (
    <section className="py-24 lg:py-36 section-padding bg-background">
      <div className="section-container">
        {/* Section label */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex items-start gap-6 mb-10"
        >
          <span className="text-bordeaux font-body text-sm uppercase tracking-widest">{t.services.tag}</span>
        </motion.div>

        {/* Heading */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid lg:grid-cols-2 gap-8 mb-16">
          <motion.h2 variants={fadeUp} custom={0} className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground italic leading-[1.15]">
            {t.services.title}
          </motion.h2>
          <div className="flex flex-col justify-end">
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground font-body leading-relaxed max-w-md">
              {t.services.sub}
            </motion.p>
          </div>
        </motion.div>

        {/* Services grid */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((s, i) => (
            <motion.div
              key={s.titleKey}
              variants={fadeUp}
              custom={i}
              className={`relative rounded-xl overflow-hidden group cursor-pointer ${s.span} min-h-[220px] md:min-h-[280px]`}
            >
              <img
                src={s.img}
                alt={t.services[s.titleKey as keyof typeof t.services] as string}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                width={800}
                height={600}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-transparent" />

              {/* Icon badge */}
              <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-bordeaux/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                <s.icon className="w-4 h-4 text-white" />
              </div>

              {/* Bottom label + arrow */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <h4 className="text-white font-heading text-base font-semibold mb-1 truncate">{t.services[s.titleKey as keyof typeof t.services] as string}</h4>
                  <p className="text-white/60 text-xs leading-snug line-clamp-2 hidden group-hover:block transition-all duration-300">{t.services[s.descKey as keyof typeof t.services] as string}</p>
                </div>
                <Link
                  to="/investment"
                  className="w-10 h-10 rounded-full bg-bordeaux flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:scale-110 flex-shrink-0"
                >
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectSection;
