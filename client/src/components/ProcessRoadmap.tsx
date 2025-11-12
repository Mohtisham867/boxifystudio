import { MessageSquare, Palette, Factory, Truck } from "lucide-react";
import { Card } from "@/components/ui/card";

const steps = [
  {
    icon: MessageSquare,
    title: "Consultation",
    description: "Discuss your needs, specifications, and design vision with our expert team",
    timeline: "1-2 days",
  },
  {
    icon: Palette,
    title: "Design",
    description: "Our designers create mockups and prototypes for your approval",
    timeline: "3-5 days",
  },
  {
    icon: Factory,
    title: "Production",
    description: "Your boxes are manufactured with precision and quality control",
    timeline: "7-14 days",
  },
  {
    icon: Truck,
    title: "Delivery",
    description: "Fast shipping to your location with tracking information",
    timeline: "2-5 days",
  },
];

export default function ProcessRoadmap() {
  return (
    <section className="py-16 md:py-24 bg-background" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="process-heading">
            Our Simple Process
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From initial consultation to final delivery, we make custom packaging easy
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card
                key={step.title}
                className="relative p-6 hover-elevate transition-all duration-300"
                data-testid={`process-step-${index + 1}`}
              >
                <div className="mb-4">
                  <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <div className="absolute top-6 left-6 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground mb-4">{step.description}</p>
                <div className="text-sm font-semibold text-primary">
                  Timeline: {step.timeline}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
