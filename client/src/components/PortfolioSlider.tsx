import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import portfolioImg from "@assets/generated_images/Portfolio_client_projects_showcase_185cb900.png";

const projects = [
  { id: 1, title: "Premium Cosmetics Packaging", client: "Beauty Brand Co.", image: portfolioImg },
  { id: 2, title: "Eco-Friendly Tech Boxes", client: "TechStart Inc.", image: portfolioImg },
  { id: 3, title: "Luxury Gift Box Collection", client: "Elite Gifts", image: portfolioImg },
  { id: 4, title: "Food Service Packaging", client: "Gourmet Foods", image: portfolioImg },
];

const testimonials = [
  { id: 1, name: "Sarah Johnson", company: "Beauty Brand Co.", text: "Outstanding quality and service. Our packaging stands out on the shelves!", rating: 5 },
  { id: 2, name: "Mike Chen", company: "TechStart Inc.", text: "Fast turnaround and excellent customer support. Highly recommend!", rating: 5 },
];

export default function PortfolioSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % projects.length);
  const prev = () => setCurrentIndex((curr) => (curr - 1 + projects.length) % projects.length);

  return (
    <section className="py-16 md:py-24 bg-card" id="portfolio">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="portfolio-heading">
            Our Work & Client Stories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See how we've helped brands create memorable packaging experiences
          </p>
        </div>

        <div className="relative mb-16">
          <div className="overflow-hidden rounded-xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {projects.map((project) => (
                <div key={project.id} className="min-w-full" data-testid={`portfolio-slide-${project.id}`}>
                  <Card className="overflow-hidden">
                    <div className="grid md:grid-cols-2 gap-0">
                      <div className="relative aspect-video md:aspect-auto">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-8 md:p-12 flex flex-col justify-center">
                        <h3 className="text-2xl md:text-3xl font-bold mb-4">{project.title}</h3>
                        <p className="text-muted-foreground mb-6">Client: {project.client}</p>
                        <p className="text-muted-foreground">
                          Custom packaging solution designed and manufactured to meet specific brand requirements and sustainability goals.
                        </p>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>

          <div className="absolute top-1/2 -translate-y-1/2 left-4 right-4 flex justify-between pointer-events-none">
            <Button
              size="icon"
              variant="secondary"
              className="pointer-events-auto"
              onClick={prev}
              data-testid="button-portfolio-prev"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              size="icon"
              variant="secondary"
              className="pointer-events-auto"
              onClick={next}
              data-testid="button-portfolio-next"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {projects.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? "bg-primary w-8" : "bg-muted"
                }`}
                onClick={() => setCurrentIndex(index)}
                data-testid={`portfolio-indicator-${index}`}
              />
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="p-6" data-testid={`testimonial-${testimonial.id}`}>
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-muted-foreground mb-4">"{testimonial.text}"</p>
              <div>
                <p className="font-semibold">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.company}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
