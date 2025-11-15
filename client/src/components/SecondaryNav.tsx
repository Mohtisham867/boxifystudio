import { useState } from "react";
import MegaMenu from "./MegaMenu";

const navLinks = [
  { name: "Box by Industry", hasMegaMenu: true },
  { name: "Shapes & Styles", hasMegaMenu: false },
  { name: "Box by Materials", hasMegaMenu: false },
  { name: "Primary Packaging", hasMegaMenu: false },
  { name: "Packaging Hub", hasMegaMenu: false },
  { name: "Insights", hasMegaMenu: false },
];

export default function SecondaryNav() {
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);

  return (
    <div className="bg-background border-b relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-8 h-12">
          {navLinks.map((link) => (
            <div
              key={link.name}
              className="relative"
              onMouseEnter={() => link.hasMegaMenu && setActiveMegaMenu(link.name)}
              onMouseLeave={() => setActiveMegaMenu(null)}
            >
              <button
                className="text-sm font-medium hover-elevate px-3 py-2 rounded-md transition-all"
                data-testid={`nav-${link.name.toLowerCase().replace(/\s/g, '-')}`}
              >
                {link.name}
              </button>
              {link.hasMegaMenu && activeMegaMenu === link.name && (
                <MegaMenu onClose={() => setActiveMegaMenu(null)} />
              )}
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}
