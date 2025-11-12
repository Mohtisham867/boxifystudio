import { Card } from "@/components/ui/card";
import mailerBoxes from "@assets/generated_images/Mailer_boxes_product_photo_44bf4171.png";
import displayBoxes from "@assets/generated_images/Display_boxes_luxury_packaging_8526616f.png";
import ecoFriendly from "@assets/generated_images/Eco-friendly_packaging_boxes_e1915db9.png";
import foodBoxes from "@assets/generated_images/Food_packaging_boxes_fa429e2e.png";
import shippingBoxes from "@assets/generated_images/Shipping_boxes_with_branding_91ecfaae.png";
import giftBoxes from "@assets/generated_images/Gift_boxes_premium_style_0f63fa8c.png";
import customPrinted from "@assets/generated_images/Custom_printed_box_closeup_7c6b2b49.png";
import corrugated from "@assets/generated_images/Industrial_corrugated_boxes_5b43907f.png";

const categories = [
  { name: "Mailer Boxes", image: mailerBoxes, description: "Perfect for e-commerce shipping" },
  { name: "Display Boxes", image: displayBoxes, description: "Showcase products beautifully" },
  { name: "Eco-Friendly", image: ecoFriendly, description: "Sustainable packaging options" },
  { name: "Food Boxes", image: foodBoxes, description: "Safe & compliant food packaging" },
  { name: "Shipping Boxes", image: shippingBoxes, description: "Durable branded shipping" },
  { name: "Gift Boxes", image: giftBoxes, description: "Premium presentation boxes" },
  { name: "Custom Printed", image: customPrinted, description: "Fully customized designs" },
  { name: "Corrugated Boxes", image: corrugated, description: "Heavy-duty protection" },
];

export default function CategoriesGrid() {
  return (
    <section className="py-16 md:py-24 bg-background" id="categories">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4" data-testid="categories-heading">
            Explore Our Packaging Categories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From eco-friendly solutions to luxury packaging, we offer a complete range of custom box options
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Card
              key={category.name}
              className="group cursor-pointer overflow-hidden hover-elevate active-elevate-2 transition-all duration-300"
              data-testid={`category-card-${category.name.toLowerCase().replace(/\s/g, '-')}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4 text-white transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-sm">{category.description}</p>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg">{category.name}</h3>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
