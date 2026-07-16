import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const url = `https://wa.me/2290155496155?text=${encodeURIComponent("Bonjour HENA BTP, je souhaite demander un devis / étude pour mon projet de construction. Pouvez-vous me contacter ?")}`;

  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="whatsapp-float" aria-label="WhatsApp">
      <MessageCircle className="w-7 h-7 text-white" />
    </a>
  );
};

export default WhatsAppButton;
