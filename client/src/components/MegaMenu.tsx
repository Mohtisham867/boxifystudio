import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import apparelIcon from "@assets/generated_images/Mailer_boxes_product_photo_44bf4171.png";
import cosmeticIcon from "@assets/generated_images/Display_boxes_luxury_packaging_8526616f.png";
import foodIcon from "@assets/generated_images/Food_packaging_boxes_fa429e2e.png";
import giftIcon from "@assets/generated_images/Gift_boxes_premium_style_0f63fa8c.png";

interface MegaMenuProps {
  onClose: () => void;
}

const categories = [
  { name: "Apparel Boxes", icon: apparelIcon, description: "Custom clothing packaging" },
  { name: "Automotive Boxes", icon: apparelIcon, description: "Parts & accessories packaging" },
  { name: "Candle Boxes", icon: cosmeticIcon, description: "Premium candle packaging" },
  { name: "Cosmetic Boxes", icon: cosmeticIcon, description: "Beauty product packaging" },
  { name: "Display Boxes", icon: cosmeticIcon, description: "Retail display solutions" },
  { name: "Food & Beverage", icon: foodIcon, description: "Safe food packaging" },
  { name: "Gift Boxes", icon: giftIcon, description: "Special occasion packaging" },
  { name: "Jewelry Boxes", icon: giftIcon, description: "Luxury jewelry packaging" },
  { name: "Mailer Boxes", icon: apparelIcon, description: "E-commerce shipping boxes" },
  { name: "Pharma Boxes", icon: cosmeticIcon, description: "Medical packaging solutions" },
  { name: "Retail Boxes", icon: apparelIcon, description: "Point-of-sale packaging" },
  { name: "Subscription Boxes", icon: giftIcon, description: "Monthly box programs" },
  { name: "Tech Boxes", icon: apparelIcon, description: "Electronics packaging" },
  { name: "Toy Boxes", icon: giftIcon, description: "Children's product packaging" },
  { name: "Wedding Boxes", icon: giftIcon, description: "Event & celebration packaging" },
  { name: "CBD Boxes", icon: cosmeticIcon, description: "Cannabis product packaging" },
];

export default function MegaMenu({ onClose }: MegaMenuProps) {
  const columns = 4;
  const itemsPerColumn = Math.ceil(categories.length / columns);

  return (
    <div 
      className="absolute left-0 right-0 top-full z-50 shadow-xl"
      onMouseLeave={onClose}
      data-testid="mega-menu"
    >
      <div className="bg-background border-b border-x">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-5 gap-0">
            {/* Custom Solutions Panel - LEFT SIDE */}
            <div className="col-span-1 bg-card border-r p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-3">Custom Solutions</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  Discover our complete range of packaging options tailored to your industry needs
                </p>
              </div>
              <Button className="w-full" data-testid="button-view-all-categories">
                View All Categories
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            {/* Category Links - 4 COLUMNS */}
            <div className="col-span-4 grid grid-cols-4 gap-0">
              {Array.from({ length: columns }).map((_, colIndex) => {
                const startIdx = colIndex * itemsPerColumn;
                const endIdx = Math.min(startIdx + itemsPerColumn, categories.length);
                const columnCategories = categories.slice(startIdx, endIdx);

                return (
                  <div key={colIndex} className="border-r last:border-r-0 p-6">
                    <div className="space-y-2">
                      {columnCategories.map((category, idx) => (
                        <a
                          key={category.name}
                          href={`#${category.name.toLowerCase().replace(/\s/g, '-')}`}
                          className="block group hover-elevate active-elevate-2 rounded-md p-3 transition-all"
                          data-testid={`mega-menu-${category.name.toLowerCase().replace(/\s/g, '-')}`}
                        >
                          <div className="flex items-start gap-3">
                            <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 border">
                              <img
                                src={category.icon}
                                alt={category.name}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="font-semibold text-sm mb-1 group-hover:text-primary transition-colors">
                                {category.name}
                              </div>
                              <div className="text-xs text-muted-foreground line-clamp-2">
                                {category.description}
                              </div>
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
