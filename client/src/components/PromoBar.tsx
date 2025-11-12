import { Truck, Zap, Shield } from "lucide-react";

export default function PromoBar() {
  return (
    <div className="bg-primary text-primary-foreground py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-8 flex-wrap text-sm">
        <div className="flex items-center gap-2" data-testid="promo-free-shipping">
          <Truck className="w-4 h-4" />
          <span className="font-medium">Free Shipping</span>
        </div>
        <div className="flex items-center gap-2" data-testid="promo-instant-quote">
          <Zap className="w-4 h-4" />
          <span className="font-medium">Instant Quote</span>
        </div>
        <div className="flex items-center gap-2" data-testid="promo-guarantee">
          <Shield className="w-4 h-4" />
          <span className="font-medium">Satisfaction Guaranteed</span>
        </div>
      </div>
    </div>
  );
}
