import { Package, Mail, Phone, Clock } from "lucide-react";
import { SiFacebook, SiX, SiLinkedin, SiInstagram } from "react-icons/si";

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Package className="w-6 h-6 text-primary" />
              <span className="font-bold text-lg">PackagePro</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Premium custom packaging solutions for brands of all sizes. Quality you can trust.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#categories" className="hover-elevate px-1 py-1 rounded inline-block">Categories</a></li>
              <li><a href="#portfolio" className="hover-elevate px-1 py-1 rounded inline-block">Portfolio</a></li>
              <li><a href="#process" className="hover-elevate px-1 py-1 rounded inline-block">Process</a></li>
              <li><a href="#faq" className="hover-elevate px-1 py-1 rounded inline-block">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2" data-testid="footer-email">
                <Mail className="w-4 h-4" />
                <a href="mailto:info@packagepro.com" className="hover-elevate px-1 py-1 rounded inline-block">
                  info@packagepro.com
                </a>
              </li>
              <li className="flex items-center gap-2" data-testid="footer-phone">
                <Phone className="w-4 h-4" />
                <a href="tel:+15550001234" className="hover-elevate px-1 py-1 rounded inline-block">
                  +1 (555) 000-1234
                </a>
              </li>
              <li className="flex items-center gap-2" data-testid="footer-hours">
                <Clock className="w-4 h-4" />
                <span>Mon-Fri: 9AM - 6PM EST</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Follow Us</h3>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover-elevate active-elevate-2"
                data-testid="social-facebook"
              >
                <SiFacebook className="w-5 h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover-elevate active-elevate-2"
                data-testid="social-twitter"
              >
                <SiX className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover-elevate active-elevate-2"
                data-testid="social-linkedin"
              >
                <SiLinkedin className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover-elevate active-elevate-2"
                data-testid="social-instagram"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} PackagePro. All rights reserved.</p>
        </div>
      </div>

      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "PackagePro",
          "description": "Custom packaging and box manufacturing solutions",
          "email": "info@packagepro.com",
          "telephone": "+1-555-000-1234",
          "address": {
            "@type": "PostalAddress",
            "addressCountry": "US"
          }
        })}
      </script>
    </footer>
  );
}
