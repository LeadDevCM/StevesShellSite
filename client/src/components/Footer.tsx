import { MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary border-t border-primary-border" id="contact">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-primary-foreground mb-4" data-testid="text-footer-about-title">
              About Steve's Shell
            </h3>
            <p className="text-primary-foreground/90" data-testid="text-footer-about">
              Your trusted local Shell gas station, serving the community with quality fuel and friendly service.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-bold text-primary-foreground mb-4" data-testid="text-footer-quick-links-title">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
                  data-testid="link-footer-services"
                >
                  Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' })}
                  className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
                  data-testid="link-footer-location"
                >
                  Location
                </button>
              </li>
              <li>
                <a 
                  href="https://www.shell.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
                  data-testid="link-footer-shell"
                >
                  Shell.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-primary-foreground mb-4" data-testid="text-footer-contact-title">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-primary-foreground/90 mt-0.5 flex-shrink-0" />
                <span className="text-primary-foreground/90" data-testid="text-footer-address">
                  123 Main Street<br />Your City, ST 12345
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-primary-foreground/90 flex-shrink-0" />
                <a 
                  href="tel:+15551234567" 
                  className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
                  data-testid="link-footer-phone"
                >
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-primary-foreground/90 flex-shrink-0" />
                <a 
                  href="mailto:info@stevesshell.com" 
                  className="text-primary-foreground/90 hover:text-primary-foreground transition-colors"
                  data-testid="link-footer-email"
                >
                  info@stevesshell.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center">
          <p className="text-primary-foreground/80 text-sm" data-testid="text-footer-copyright">
            © {new Date().getFullYear()} Steve's Shell. Shell and the Shell Pecten are registered trademarks of Shell Trademark Management B.V.
          </p>
        </div>
      </div>
    </footer>
  );
}
