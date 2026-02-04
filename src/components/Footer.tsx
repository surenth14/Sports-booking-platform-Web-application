import { Button } from "@/components/ui/button";
import { MapPin, Users, Trophy, Mail, Phone, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  const footerSections = [
    {
      title: "Platform",
      links: [
        { label: "Find Turfs", href: "#" },
        { label: "Join Teams", href: "#" },
        { label: "Tournaments", href: "#" },
        { label: "Corporate Packages", href: "#" }
      ]
    },
    {
      title: "For Owners",
      links: [
        { label: "List Your Turf", href: "#" },
        { label: "Owner Dashboard", href: "#" },
        { label: "Pricing Tools", href: "#" },
        { label: "Analytics", href: "#" }
      ]
    },
    {
      title: "Support",
      links: [
        { label: "Help Center", href: "#" },
        { label: "Contact Us", href: "#" },
        { label: "Safety Guidelines", href: "#" },
        { label: "Dispute Resolution", href: "#" }
      ]
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Privacy Policy", href: "#" },
        { label: "Terms of Service", href: "#" }
      ]
    }
  ];

  return (
    <footer className="bg-gradient-to-br from-primary-foreground to-muted text-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-10 h-10 bg-gradient-hero rounded-xl flex items-center justify-center">
                <span className="text-white font-bold">T</span>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-turf-green to-energy-orange bg-clip-text text-transparent">
                Turfics
              </span>
            </div>
            
            <p className="text-muted-foreground mb-6 max-w-sm">
              Revolutionizing sports booking with AI-powered matchmaking, real-time availability, 
              and secure blockchain payments.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-turf-green" />
                <span className="text-sm">hello@turfics.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-turf-green" />
                <span className="text-sm">+91 98765 43210</span>
              </div>
            </div>

            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="hover:bg-turf-green hover:text-white">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:bg-turf-green hover:text-white">
                <Twitter className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Links Sections */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="font-semibold text-foreground mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a 
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-turf-green transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="border-t border-border mt-16 pt-8">
          <div className="bg-gradient-hero rounded-2xl p-8 text-center text-white">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">
              Ready to Transform Your Game?
            </h3>
            <p className="text-lg mb-6 text-white/90">
              Join thousands of players who've already discovered the future of sports booking.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="lg" className="text-lg px-8 py-4 bg-white text-turf-green hover:bg-gray-100">
                <MapPin className="w-5 h-5 mr-2" />
                Download App
              </Button>
              <Button variant="outline" size="lg" className="text-lg px-8 py-4 border-white text-white hover:bg-white hover:text-turf-green">
                <Users className="w-5 h-5 mr-2" />
                List Your Turf
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Turfics. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-muted-foreground hover:text-turf-green transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-turf-green transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-turf-green transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;