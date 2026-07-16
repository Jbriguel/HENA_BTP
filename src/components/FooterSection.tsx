import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, Linkedin, Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";

const FooterSection = () => {
  const { t } = useI18n();

  const links = [
    { label: t.nav.home, to: "/" },
    { label: t.nav.about, to: "/about" },
    { label: t.nav.projects, to: "/projects" },
    { label: t.nav.investment, to: "/investment" },
    { label: t.nav.gallery, to: "/gallery" },
    { label: t.nav.contact, to: "/contact" },
  ];

  const socials = [
    { Icon: Facebook, href: "https://www.facebook.com/profile.php?id=61567980180924", label: "Facebook" },
    { Icon: Instagram, href: "https://www.instagram.com/henabtp/", label: "Instagram" },
  ];

  return (
    <footer className="bg-foreground text-background section-padding">

      {/* Main footer content */}
      <div className="section-container pt-16 pb-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand col */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-12 w-12 bg-white rounded-lg p-1.5 flex items-center justify-center shadow-sm">
                <img src="/images/1780764244612.png" alt="HENA BTP — Groupe HSE" className="h-full w-full object-contain" />
              </div>
              <div className="flex flex-col">
                <h3 className="font-heading text-xl font-bold text-background leading-tight">
                  HENA <span className="text-bordeaux">BTP</span>
                </h3>
                <p className="text-bordeaux text-[10px] tracking-[0.2em] uppercase font-semibold">Groupe HSE</p>
              </div>
            </div>
            <p className="text-background/60 text-sm leading-relaxed mb-8">{t.footer.desc}</p>
            <div className="flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-background/20 flex items-center justify-center text-background/50 hover:border-bordeaux hover:text-bordeaux transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation col */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-background/40 mb-6">{t.footer.links}</h4>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-background/60 hover:text-bordeaux text-sm transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-bordeaux transition-all duration-300" />
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact col */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-background/40 mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-bordeaux mt-0.5 flex-shrink-0" />
                <span className="text-background/60 text-sm">Godomey (Abomey-Calavi), face Pharmacie Houénoussou Gare — Bénin</span>
              </li>
              <li>
                <a href="tel:+2290155496155" className="flex items-center gap-3 text-background/60 hover:text-bordeaux text-sm transition-colors group">
                  <Phone className="w-4 h-4 text-bordeaux flex-shrink-0" />
                  +229 01 55 49 61 55
                </a>
              </li>
              <li>
                <a href="mailto:info@henabtp.com" className="flex items-center gap-3 text-background/60 hover:text-bordeaux text-sm transition-colors group">
                  <Mail className="w-4 h-4 text-bordeaux flex-shrink-0" />
                  info@henabtp.com
                </a>
              </li>
            </ul>
          </div>

          {/* CTA col */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.25em] text-background/40 mb-6">Devis gratuit</h4>
            <p className="text-background/60 text-sm leading-relaxed mb-6">
              Prêt à démarrer votre projet de construction au Bénin ?
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-bordeaux text-white text-xs font-bold tracking-widest uppercase px-6 py-3 rounded-sm hover:bg-bordeaux-light transition-colors duration-300 group"
            >
              Nous contacter
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="section-container">
        <div className="h-px bg-background/10" />
      </div>

      {/* Bottom bar */}
      <div className="section-container py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-background/30">
          <p>© {new Date().getFullYear()} HENA BTP, Groupe HSE. {t.footer.rights}</p>
          <p className="flex items-center gap-1.5">
            Conçu & développé par
            <span className="text-bordeaux font-semibold tracking-wide">Joseph DOSSOU-YOVO</span>
          </p>
        </div>
      </div>

    </footer>
  );
};

export default FooterSection;
