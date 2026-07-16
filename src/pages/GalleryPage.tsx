import { useI18n } from "@/lib/i18n";
import GallerySection from "@/components/GallerySection";
import apartmentBg from "@/assets/apartment-1.jpg";
import PageHero from "@/components/PageHero";

const GalleryPage = () => {
  const { t } = useI18n();

  return (
    <div>
      <PageHero
        tag={t.gallery.tag}
        title={t.gallery.title}
        image={apartmentBg}
        imageAlt="Galerie HENA BTP"
      />
      <GallerySection />
    </div>
  );
};

export default GalleryPage;
