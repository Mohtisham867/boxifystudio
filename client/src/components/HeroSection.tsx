import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface HeroSectionProps {
  onGetQuoteClick?: () => void;
  onExploreClick?: () => void;
}

export default function HeroSection({ onGetQuoteClick, onExploreClick }: HeroSectionProps) {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight" data-testid="hero-headline">
                Custom Packaging Solutions for Your Brand
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground" data-testid="hero-subheadline">
                Premium quality boxes tailored to your specifications. From concept to delivery, we make your packaging vision a reality.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" onClick={onGetQuoteClick} className="text-base" data-testid="button-hero-quote">
                Get Instant Quote
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" onClick={onExploreClick} data-testid="button-hero-explore">
                Explore Products
              </Button>
            </div>
          </div>

          <div className="relative" data-testid="hero-3d-box">
            <div className="relative w-full aspect-square max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl"></div>
              <div className="relative w-full h-full flex items-center justify-center perspective-1000">
                <div className="w-64 h-64 transform-style-3d animate-[spin_20s_linear_infinite] hover:pause">
                  <div className="absolute inset-0 bg-card border-2 border-primary/20 rounded-xl shadow-xl flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-32 h-32 mx-auto bg-gradient-to-br from-primary to-primary/60 rounded-lg mb-4 flex items-center justify-center">
                        <span className="text-4xl font-bold text-primary-foreground">3D</span>
                      </div>
                      <p className="text-sm font-semibold text-muted-foreground">Interactive Box Preview</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
