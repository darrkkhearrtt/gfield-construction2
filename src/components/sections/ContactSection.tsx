import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import contactPillars from "@/assets/contact-pillars.jpg";

const ContactSection = () => {
  return (
    <section id="contact" className="relative bg-background overflow-hidden">
      {/* Top section with image */}
      <div className="container mx-auto px-6 py-24 md:py-40">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text */}
          <div>
            <p className="subheading text-primary mb-4">Get In Touch</p>
            <h2 className="section-heading text-foreground mb-8">
              LET'S BUILD<br />
              <span className="text-stroke text-foreground">TOGETHER</span>
            </h2>

            <p className="body-text text-muted-foreground max-w-md mb-12">
              Exceptional solutions that shape enduring spaces. Ready to discuss your next 
              infrastructure project? We're here to help.
            </p>

            {/* Contact info */}
            <div className="space-y-6">
              <a 
                href="tel:+233544603328"
                className="group flex items-center gap-4 hover:text-primary transition-colors"
              >
                <div className="w-12 h-12 rounded-full border border-border group-hover:border-primary group-hover:bg-primary flex items-center justify-center transition-all">
                  <Phone className="w-5 h-5 text-foreground group-hover:text-primary-foreground transition-colors" />
                </div>
                <div>
                  <p className="caption-text text-muted-foreground mb-1">Phone</p>
                  <p className="body-text text-foreground group-hover:text-primary transition-colors">+233 54 460 3328</p>
                </div>
              </a>

              <a 
                href="mailto:info@gfieldconstruction.com"
                className="group flex items-center gap-4 hover:text-primary transition-colors"
              >
                <div className="w-12 h-12 rounded-full border border-border group-hover:border-primary group-hover:bg-primary flex items-center justify-center transition-all">
                  <Mail className="w-5 h-5 text-foreground group-hover:text-primary-foreground transition-colors" />
                </div>
                <div>
                  <p className="caption-text text-muted-foreground mb-1">Email</p>
                  <p className="body-text text-foreground group-hover:text-primary transition-colors">info@gfieldconstruction.com</p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-foreground" />
                </div>
                <div>
                  <p className="caption-text text-muted-foreground mb-1">Location</p>
                  <p className="body-text text-foreground">Kwadaso, Kumasi, Ashanti Region</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-sm">
              <img 
                src={contactPillars}
                alt="Construction equipment"
                className="w-full aspect-square object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/50" />
            </div>
            
            {/* Floating card */}
            <div className="absolute -bottom-8 -left-8 bg-primary p-6 md:p-8 rounded-sm hidden md:block">
              <a 
                href="https://www.gfieldconstruction.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-center gap-3"
              >
                <span className="font-display text-xl text-primary-foreground">Visit Website</span>
                <ArrowUpRight className="w-5 h-5 text-primary-foreground group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-secondary py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full border border-primary flex items-center justify-center">
                <span className="text-primary font-display text-lg">G</span>
              </div>
              <div>
                <p className="font-display text-xl text-secondary-foreground">GFIELD</p>
                <p className="caption-text text-secondary-foreground/50">Construction</p>
              </div>
            </div>

            {/* Copyright */}
            <p className="caption-text text-secondary-foreground/50">
              © 2025 GField Construction Company Limited. All rights reserved.
            </p>

            {/* Social placeholder */}
            <div className="flex items-center gap-4">
              <div className="w-8 h-px bg-secondary-foreground/20" />
              <p className="caption-text text-secondary-foreground/50">Ghana</p>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default ContactSection;
