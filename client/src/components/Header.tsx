import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Menu, X, Package, Search } from "lucide-react";

interface HeaderProps {
  onGetQuoteClick?: () => void;
}

export default function Header({ onGetQuoteClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Search query:", searchQuery);
  };

  return (
    <header className="sticky top-0 z-50 bg-background border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2 flex-shrink-0" data-testid="logo">
            <Package className="w-8 h-8 text-primary" />
            <span className="font-bold text-xl">PackagePro</span>
          </div>

          {/* Search Bar - Center */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-2xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search for boxes by industry, material, or style..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-4 w-full"
                data-testid="input-search"
              />
            </div>
          </form>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4 flex-shrink-0">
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

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t" data-testid="mobile-menu">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search boxes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 w-full"
                />
              </div>
            </form>
            <nav className="flex flex-col gap-2">
              <a href="#box-by-industry" className="px-4 py-2 hover-elevate rounded-md">Box by Industry</a>
              <a href="#shapes-styles" className="px-4 py-2 hover-elevate rounded-md">Shapes & Styles</a>
              <a href="#materials" className="px-4 py-2 hover-elevate rounded-md">Box by Materials</a>
              <a href="#primary-packaging" className="px-4 py-2 hover-elevate rounded-md">Primary Packaging</a>
              <a href="#packaging-hub" className="px-4 py-2 hover-elevate rounded-md">Packaging Hub</a>
              <a href="#insights" className="px-4 py-2 hover-elevate rounded-md">Insights</a>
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
