import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Package } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

interface HeaderProps {
  onGetQuoteClick?: () => void;
}

export default function Header({ onGetQuoteClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = [
    { name: "Mailer Boxes", description: "Custom shipping solutions" },
    { name: "Display Boxes", description: "Retail & presentation" },
    { name: "Eco-Friendly", description: "Sustainable packaging" },
    { name: "Food Boxes", description: "Safe food packaging" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-2" data-testid="logo">
            <Package className="w-8 h-8 text-primary" />
            <span className="font-bold text-xl">PackagePro</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger data-testid="nav-categories">Categories</NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                      {categories.map((category) => (
                        <NavigationMenuLink
                          key={category.name}
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none hover-elevate active-elevate-2"
                          data-testid={`category-${category.name.toLowerCase().replace(/\s/g, '-')}`}
                        >
                          <div className="text-sm font-medium leading-none">{category.name}</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            {category.description}
                          </p>
                        </NavigationMenuLink>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
            <a href="#portfolio" className="text-sm font-medium hover-elevate px-3 py-2 rounded-md" data-testid="nav-portfolio">
              Portfolio
            </a>
            <a href="#process" className="text-sm font-medium hover-elevate px-3 py-2 rounded-md" data-testid="nav-process">
              Process
            </a>
            <a href="#faq" className="text-sm font-medium hover-elevate px-3 py-2 rounded-md" data-testid="nav-faq">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <Button onClick={onGetQuoteClick} className="hidden md:flex" data-testid="button-get-quote-header">
              Get a Quote
            </Button>
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t" data-testid="mobile-menu">
            <nav className="flex flex-col gap-2">
              <a href="#categories" className="px-4 py-2 hover-elevate rounded-md">Categories</a>
              <a href="#portfolio" className="px-4 py-2 hover-elevate rounded-md">Portfolio</a>
              <a href="#process" className="px-4 py-2 hover-elevate rounded-md">Process</a>
              <a href="#faq" className="px-4 py-2 hover-elevate rounded-md">FAQ</a>
              <Button onClick={onGetQuoteClick} className="mt-2" data-testid="button-get-quote-mobile">
                Get a Quote
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
