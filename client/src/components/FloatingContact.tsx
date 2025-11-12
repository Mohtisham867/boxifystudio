import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, X } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50" data-testid="floating-contact-widget">
      {isOpen && (
        <div className="mb-4 bg-card border rounded-lg shadow-lg p-4 w-64">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Contact Us</h3>
            <button onClick={() => setIsOpen(false)} data-testid="button-close-contact">
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-2">
            <a
              href="tel:+15550001234"
              className="flex items-center gap-3 p-3 rounded-md hover-elevate active-elevate-2"
              data-testid="link-phone"
            >
              <Phone className="w-5 h-5 text-primary" />
              <div>
                <p className="text-sm font-medium">Call Us</p>
                <p className="text-xs text-muted-foreground">+1 (555) 000-1234</p>
              </div>
            </a>
            <a
              href="https://wa.me/15550001234"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-3 rounded-md hover-elevate active-elevate-2"
              data-testid="link-whatsapp"
            >
              <SiWhatsapp className="w-5 h-5 text-green-500" />
              <div>
                <p className="text-sm font-medium">WhatsApp</p>
                <p className="text-xs text-muted-foreground">Chat with us</p>
              </div>
            </a>
          </div>
        </div>
      )}

      <Button
        size="icon"
        className="w-14 h-14 rounded-full shadow-lg"
        onClick={() => setIsOpen(!isOpen)}
        data-testid="button-toggle-contact"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </Button>
    </div>
  );
}
