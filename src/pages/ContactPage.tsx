import { useI18n } from "@/lib/i18n";
import ContactSection from "@/components/ContactSection";
import interiorBg from "@/assets/interior-1.jpg";
import PageHero from "@/components/PageHero";

const ContactPage = () => {
  const { t } = useI18n();

  return (
    <div>
      <PageHero
        tag={t.contact.tag}
        title={t.contact.title}
        subtitle={t.contact.sub}
        image={interiorBg}
        imageAlt="Contactez HENA BTP"
      />
      <ContactSection />
    </div>
  );
};

export default ContactPage;
