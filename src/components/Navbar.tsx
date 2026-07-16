import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { t, lang, setLang } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  const navLinks = [
    { label: t.nav.home, to: "/" },
    { label: t.nav.about, to: "/about" },
    { label: t.nav.projects, to: "/projects" },
    { label: t.nav.investment, to: "/investment" },
    { label: t.nav.gallery, to: "/gallery" },
    { label: t.nav.contact, to: "/contact" },
  ];

  const isActive = (to: string) => location.pathname === to;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      scrolled ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm" : "bg-background/80 backdrop-blur-sm"
    }`}>
      <div className={`section-padding section-container flex items-center justify-between transition-all duration-300 ${
        scrolled ? "h-16" : "h-20"
      }`}>
        <Link to="/" className="flex items-center gap-3">
          <div className="h-14 w-14  rounded-lg p-1 flex items-center justify-center shadow-sm">
            <img src="/images/1780764244612.png" alt="HENA BTP — Groupe HSE" className="h-full w-full object-contain" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-lg font-bold text-foreground tracking-wide leading-tight">HENA <span className="text-bordeaux">BTP</span></span>
            <span className="text-[10px] text-muted-foreground tracking-[0.2em] uppercase">Groupe HSE</span>
          </div>
        </Link>

        <div className="hidden lg:flex items-center gap-2 xl:gap-4">
          {navLinks.map((link) => (
            <div key={link.to} className="flex flex-col">
              <Link
                to={link.to}
                className={`text-xs font-medium tracking-wider uppercase transition-colors duration-300 py-2 ${
                  isActive(link.to) ? "text-bordeaux font-bold" : "text-foreground hover:text-bordeaux"
                }`}
              >
                {link.label}
              </Link>
              <div
                className={`h-[2px] mt-[-4px] transition-all duration-300 ${
                  isActive(link.to) ? "w-full bg-bordeaux" : "w-0 bg-bordeaux"
                }`}
              />
            </div>
          ))}

          <div className="w-px h-6 bg-border mx-2" />

          <button
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            className="text-xs font-bold tracking-wider border border-border px-3 py-1.5 rounded-sm text-foreground hover:text-bordeaux hover:border-bordeaux transition-colors"
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>

          <button
            onClick={toggleTheme}
            className="p-2 text-foreground hover:text-bordeaux transition-colors"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <Link to="/contact" className="btn-gold text-xs px-4 xl:px-6 py-2.5">
            {t.nav.requestQuote}
          </Link>
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={() => setLang(lang === "fr" ? "en" : "fr")}
            className="text-xs font-bold tracking-wider border border-border px-2 py-1 rounded-sm text-muted-foreground"
          >
            {lang === "fr" ? "EN" : "FR"}
          </button>
          <button onClick={toggleTheme} className="p-1.5 text-muted-foreground">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setOpen(!open)} className="text-foreground">
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background/95 backdrop-blur-md border-t border-border"
          >
            <div className="section-padding py-8 flex flex-col gap-2">
              {navLinks.map((link) => (
                <div key={link.to} className="flex flex-col">
                  <Link
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={`text-sm font-medium tracking-wider uppercase transition-colors duration-300 py-3 ${
                      isActive(link.to) ? "text-bordeaux font-bold" : "text-foreground hover:text-bordeaux"
                    }`}
                  >
                    {link.label}
                  </Link>
                  <div
                    className={`h-[2px] mt-[-8px] transition-all duration-300 ${
                      isActive(link.to) ? "w-full bg-bordeaux" : "w-0 bg-bordeaux"
                    }`}
                  />
                </div>
              ))}
              <div className="pt-4 mt-4 border-t border-border">
                <Link to="/contact" onClick={() => setOpen(false)} className="btn-gold text-xs w-full text-center py-3">
                  {t.nav.requestQuote}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
