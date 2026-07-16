import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useI18n } from "@/lib/i18n";
import villa1 from "@/assets/villa-1.jpg";
import apartment1 from "@/assets/apartment-1.jpg";
import eco1 from "@/assets/eco-1.jpg";
import heroBg from "@/assets/hero-bg.jpg";
import PageHero from "@/components/PageHero";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

type ProjectType = "all" | "villa" | "apartment" | "land";

const projects = [
  { id: "villa-fidjrosse", title: "Villa Moderne — Fidjrossè", type: "villa" as const, price: "Devis sur mesure", location: "Cotonou", image: villa1 },
  { id: "immeuble-cotonou", title: "Immeuble de Bureaux — Cotonou", type: "apartment" as const, price: "Devis sur mesure", location: "Cotonou", image: apartment1 },
  { id: "route-nationale", title: "Route Nationale — Travaux Publics", type: "land" as const, price: "Devis sur mesure", location: "Bénin", image: eco1 },
  { id: "ecole-abomey", title: "École Primaire — Abomey-Calavi", type: "apartment" as const, price: "Devis sur mesure", location: "Abomey-Calavi", image: villa1 },
  { id: "villa-standing", title: "Villa Haut Standing — Godomey", type: "villa" as const, price: "Devis sur mesure", location: "Abomey-Calavi", image: apartment1 },
  { id: "batiment-admin", title: "Bâtiment Administratif — Cotonou", type: "apartment" as const, price: "Devis sur mesure", location: "Cotonou", image: eco1 },
];

const ProjectsPage = () => {
  const { t } = useI18n();
  const [filter, setFilter] = useState<ProjectType>("all");

  const filters: { key: ProjectType; label: string }[] = [
    { key: "all", label: t.projects.filterAll },
    { key: "villa", label: t.projects.filterVilla },
    { key: "apartment", label: t.projects.filterApartment },
    { key: "land", label: t.projects.filterLand },
  ];

  const filtered = filter === "all" ? projects : projects.filter((p) => p.type === filter);

  return (
    <div>
      <PageHero
        tag={t.nav.projects}
        title={t.projects.pageTitle}
        subtitle={t.projects.pageSub}
        image={heroBg}
        imageAlt="Réalisations HENA BTP"
        ctaLabel={t.hero.cta2}
        ctaTo="/contact"
      />

      <section className="py-16 section-padding bg-background marble-gold-bg">
        <div className="section-container">
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-6 py-2 text-sm font-medium tracking-wider uppercase rounded-sm border transition-colors duration-300 ${
                  filter === f.key
                    ? "bg-bordeaux text-white border-bordeaux"
                    : "border-border text-muted-foreground hover:border-bordeaux hover:text-bordeaux"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project, i) => (
              <motion.div key={project.id + project.title} variants={fadeUp} custom={i}>
                <Link to={`/projects/${project.id}`} className="card-luxury block group">
                  <div className="relative h-56 overflow-hidden">
                    <img src={project.image} alt={project.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    {/* <div className="absolute top-4 left-4 bg-bordeaux px-3 py-1 rounded-sm">
                      <span className="text-primary-foreground text-xs font-semibold uppercase tracking-wider">
                        {project.type === "villa" ? "Villa" : project.type === "apartment" ? "Bâtiment" : "Travaux Publics"}
                      </span>
                    </div> */}
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-bold text-foreground mb-2 group-hover:text-bordeaux transition-colors">{project.title}</h3>
                    <p className="text-bordeaux font-heading text-lg font-semibold mb-1">{project.price}</p>
                    <p className="text-muted-foreground text-sm">{project.location}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ProjectsPage;
