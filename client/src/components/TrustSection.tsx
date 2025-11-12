import { Card } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Award, Leaf, Headphones, ThumbsUp, Package } from "lucide-react";

const badges = [
  { icon: Award, title: "Quality Assurance", description: "ISO certified" },
  { icon: Leaf, title: "Eco-Friendly", description: "Sustainable materials" },
  { icon: ThumbsUp, title: "100% Guarantee", description: "Satisfaction guaranteed" },
  { icon: Headphones, title: "24/7 Support", description: "Always here to help" },
];

const faqs = [
  {
    question: "What materials do you use for custom boxes?",
    answer: "We offer cardboard, kraft paper, corrugated board, and specialty materials. All materials are high-quality and can be customized to your needs.",
  },
  {
    question: "What is the minimum order quantity?",
    answer: "Our minimum order is 100 units, but we can accommodate larger orders of any size. Volume discounts are available.",
  },
  {
    question: "How long does production take?",
    answer: "Standard production time is 7-14 business days after design approval. Rush orders are available for an additional fee.",
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, we ship worldwide. Shipping costs and delivery times vary by location. Contact us for a shipping quote.",
  },
  {
    question: "Can I see samples before ordering?",
    answer: "Absolutely! We offer sample kits and can create prototypes for approval before full production begins.",
  },
  {
    question: "What printing options are available?",
    answer: "We offer digital printing, offset printing, and specialty finishes including embossing, foil stamping, and spot UV.",
  },
  {
    question: "How do I get started with a custom order?",
    answer: "Simply fill out our quote form above or contact our team directly. We'll guide you through the entire process.",
  },
  {
    question: "What file formats do you accept for designs?",
    answer: "We accept PDF, AI, PSD, PNG, and JPG files. Our design team can also help create artwork if needed.",
  },
];

export default function TrustSection() {
  return (
    <section className="py-16 md:py-24 bg-background" id="faq">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {badges.map((badge, index) => {
            const Icon = badge.icon;
            return (
              <Card
                key={badge.title}
                className="p-6 text-center hover-elevate"
                data-testid={`trust-badge-${index}`}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-bold mb-1">{badge.title}</h3>
                <p className="text-sm text-muted-foreground">{badge.description}</p>
              </Card>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6" data-testid="faq-heading">
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="space-y-2">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} data-testid={`faq-${index}`}>
                  <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div>
            <Card className="p-8 sticky top-24">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <Package className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-center mb-4">Request a Sample Kit</h3>
              <p className="text-muted-foreground text-center mb-6">
                See and feel the quality of our packaging materials before placing your order
              </p>
              <Button className="w-full" size="lg" data-testid="button-request-sample">
                Request Free Sample
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-4">
                * Sample kits include various materials, finishes, and box styles
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
