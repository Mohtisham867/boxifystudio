import { Tag, Sparkles, Truck } from "lucide-react";

export default function PromoBar() {
  return (
    <div className="bg-primary text-primary-foreground py-2 px-4 overflow-hidden relative">
      <div className="flex animate-scroll whitespace-nowrap">
        <div className="flex items-center gap-12 px-6">
          <span className="font-medium text-sm flex items-center gap-2">
            <Tag className="w-4 h-4" />
            Limited Time Offer: Get 20% OFF on all custom box orders over 1000 units!
          </span>
          <span className="font-medium text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Free Design Consultation • Fast Turnaround • Premium Quality Guaranteed
          </span>
          <span className="font-medium text-sm flex items-center gap-2">
            <Truck className="w-4 h-4" />
            Free Shipping on Orders Over $500 • Same-Day Quote Response
          </span>
        </div>
        <div className="flex items-center gap-12 px-6">
          <span className="font-medium text-sm flex items-center gap-2">
            <Tag className="w-4 h-4" />
            Limited Time Offer: Get 20% OFF on all custom box orders over 1000 units!
          </span>
          <span className="font-medium text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            Free Design Consultation • Fast Turnaround • Premium Quality Guaranteed
          </span>
          <span className="font-medium text-sm flex items-center gap-2">
            <Truck className="w-4 h-4" />
            Free Shipping on Orders Over $500 • Same-Day Quote Response
          </span>
        </div>
      </div>
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
      `}</style>
    </div>
  );
}
