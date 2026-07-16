import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MessageCircle, Phone, Mail, MapPin } from "lucide-react";
import { z } from "zod";
import { useI18n } from "@/lib/i18n";

const contactSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  phone: z.string().trim().min(1).max(30),
  message: z.string().trim().min(1).max(2000),
});

const inputClass = (err?: string) =>
  `w-full bg-card border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-bordeaux/30 focus:border-bordeaux/60 transition-all ${err ? "border-red-400" : "border-border"}`;

const ContactSection = () => {
  const { t } = useI18n();
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = (k: string, v: string) => {
    setForm(p => ({ ...p, [k]: v }));
    setErrors(p => { const n = { ...p }; delete n[k]; return n; });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        fieldErrors[issue.path[0] as string] = t.contact.required;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/2290155496155?text=${encodeURIComponent("Bonjour HENA BTP, je souhaite demander un devis / étude pour mon projet de construction. Pouvez-vous me contacter ?")}`;

  const contactInfos = [
    { icon: Phone, label: "Téléphone", value: "+229 01 55 49 61 55", href: "tel:+2290155496155" },
    { icon: Mail, label: "Email", value: "info@henabtp.com", href: "mailto:info@henabtp.com" },
    { icon: MapPin, label: "Adresse", value: "Godomey (Abomey-Calavi), face Pharmacie Houénoussou Gare — Bénin", href: "" },
    { icon: MessageCircle, label: "WhatsApp", value: "Discutez en temps réel", href: whatsappUrl },
  ];

  return (
    <section className="py-20 lg:py-32 bg-background">
      <div className="section-container section-padding">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-bordeaux font-body text-sm uppercase tracking-widest">{t.contact.tag}</span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground italic leading-[1.15] max-w-2xl mt-3">
            {t.contact.title}
          </h2>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-0 rounded-2xl overflow-hidden border border-border shadow-2xl">

          {/* Left — dark info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="bg-foreground p-10 lg:p-14 flex flex-col justify-between"
          >
            <div>
              <p className="text-bordeaux text-xs uppercase tracking-widest font-semibold mb-4">Nous contacter</p>
              <h3 className="font-heading text-2xl lg:text-3xl font-bold text-background leading-snug mb-3">
                Parlons de votre <span className="text-bordeaux">projet</span>
              </h3>
              <p className="text-background/60 text-sm leading-relaxed mb-10">
                {t.contact.sub}
              </p>

              <div className="space-y-6">
                {contactInfos.map((info, i) => {
                  const Icon = info.icon;
                  const inner = (
                    <div className="flex items-center gap-4 group/item">
                      <div className="w-10 h-10 rounded-lg bg-bordeaux/10 border border-bordeaux/20 flex items-center justify-center flex-shrink-0 group-hover/item:bg-bordeaux group-hover/item:border-bordeaux transition-all duration-300">
                        <Icon className="w-4 h-4 text-bordeaux group-hover/item:text-background transition-colors duration-300" />
                      </div>
                      <div>
                        <p className="text-background/40 text-[10px] uppercase tracking-widest font-semibold">{info.label}</p>
                        <p className="text-background text-sm font-medium">{info.value}</p>
                      </div>
                    </div>
                  );
                  return info.href ? (
                    <a key={i} href={info.href} target={info.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="block">{inner}</a>
                  ) : (
                    <div key={i}>{inner}</div>
                  );
                })}
              </div>
            </div>

            {/* Bottom stats */}
            <div className="grid grid-cols-2 gap-4 mt-12 pt-10 border-t border-background/10">
              <div>
                <p className="text-bordeaux text-3xl font-extrabold font-heading">24h</p>
                <p className="text-background/50 text-xs uppercase tracking-wider mt-1">Délai de réponse</p>
              </div>
              <div>
                <p className="text-bordeaux text-3xl font-extrabold font-heading">150+</p>
                <p className="text-background/50 text-xs uppercase tracking-wider mt-1">Chantiers livrés</p>
              </div>
            </div>
          </motion.div>

          {/* Right — form panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="bg-card p-10 lg:p-14"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-20 h-20 rounded-full bg-bordeaux/10 border border-bordeaux/20 flex items-center justify-center mx-auto mb-6">
                  <Send className="w-8 h-8 text-bordeaux" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-2">{t.contact.thanks}</h3>
                <p className="text-muted-foreground text-sm mb-8">{t.contact.thanksSub}</p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", message: "" }); setErrors({}); }}
                  className="border border-border rounded-lg px-6 py-2.5 text-sm font-semibold text-foreground hover:bg-foreground/5 transition-colors"
                >
                  Nouveau message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="h-full flex flex-col gap-5">
                <div className="mb-2">
                  <h3 className="font-heading text-xl font-bold text-bordeaux">Envoyez-nous un message</h3>
                  <p className="text-muted-foreground text-sm mt-1">Tous les champs sont requis</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.contact.name}</label>
                    <input type="text" value={form.name} onChange={e => update("name", e.target.value)} placeholder={t.contact.namePlaceholder} className={inputClass(errors.name)} />
                    {errors.name && <span className="text-xs text-red-500">{errors.name}</span>}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.contact.phone}</label>
                    <input type="tel" value={form.phone} onChange={e => update("phone", e.target.value)} placeholder={t.contact.phonePlaceholder} className={inputClass(errors.phone)} />
                    {errors.phone && <span className="text-xs text-red-500">{errors.phone}</span>}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.contact.email}</label>
                  <input type="email" value={form.email} onChange={e => update("email", e.target.value)} placeholder={t.contact.emailPlaceholder} className={inputClass(errors.email)} />
                  {errors.email && <span className="text-xs text-red-500">{errors.email}</span>}
                </div>

                <div className="flex flex-col gap-1.5 flex-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{t.contact.message}</label>
                  <textarea value={form.message} onChange={e => update("message", e.target.value)} placeholder={t.contact.messagePlaceholder} rows={5} className={`${inputClass(errors.message)} resize-none flex-1`} />
                  {errors.message && <span className="text-xs text-red-500">{errors.message}</span>}
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-foreground text-background py-4 text-sm font-extrabold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-bordeaux hover:text-white transition-all duration-300 shadow-lg mt-auto"
                >
                  <Send className="w-4 h-4" /> {t.contact.send}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
