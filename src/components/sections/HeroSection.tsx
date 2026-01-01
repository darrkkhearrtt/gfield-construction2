import heroWorker from "@/assets/hero-worker.jpg";
import { ArrowDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-background overflow-hidden">
      {/* Noise texture overlay */}
      <div className="absolute inset-0 noise-bg pointer-events-none" />
      
      {/* Large background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <h1 className="display-heading text-foreground/[0.03] whitespace-nowrap select-none">
          BUILD • CREATE • INSPIRE
        </h1>
      </div>

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-20 p-6 md:p-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full border-2 border-primary flex items-center justify-center">
              <span className="text-primary font-display text-xl">G</span>
            </div>
            <div className="hidden md:block">
              <p className="caption-text text-muted-foreground">Est. 2020</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <a href="#about" className="caption-text text-muted-foreground hover:text-foreground transition-colors">About</a>
            <a href="#expertise" className="caption-text text-muted-foreground hover:text-foreground transition-colors">Expertise</a>
            <a href="#process" className="caption-text text-muted-foreground hover:text-foreground transition-colors">Process</a>
            <a href="#contact" className="caption-text text-muted-foreground hover:text-foreground transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-2">
            <div className="w-8 h-px bg-primary" />
            <span className="font-display text-xl text-foreground">2025</span>
          </div>
        </div>
      </header>

      {/* Main content grid */}
      <div className="relative z-10 min-h-screen grid lg:grid-cols-2">
        {/* Left - Typography */}
        <div className="flex flex-col justify-center px-6 md:px-10 lg:px-16 pt-32 pb-16 lg:py-0">
          <div className="space-y-6">
            <div className="overflow-hidden">
              <p className="subheading text-primary animate-fade-up">Civil Engineering & Construction</p>
            </div>
            
            <div className="overflow-hidden">
              <h1 className="display-heading text-foreground animate-slide-reveal delay-200">
                GFIELD
              </h1>
            </div>
            
            <div className="overflow-hidden">
              <h1 className="display-heading text-stroke text-foreground animate-slide-reveal delay-300">
                CONSTRUCT
              </h1>
            </div>

            <div className="pt-8 animate-fade-up delay-500 opacity-0">
              <p className="body-text text-muted-foreground max-w-md">
                Building Ghana's infrastructure with precision, integrity, and a commitment to sustainable development.
              </p>
            </div>

            <div className="pt-4 animate-fade-up delay-600 opacity-0">
              <a 
                href="#about" 
                className="inline-flex items-center gap-3 group"
              >
                <span className="caption-text text-foreground group-hover:text-primary transition-colors">
                  Explore Our Work
                </span>
                <div className="w-10 h-10 rounded-full border border-border group-hover:border-primary group-hover:bg-primary flex items-center justify-center transition-all duration-300">
                  <ArrowDown className="w-4 h-4 text-foreground group-hover:text-primary-foreground transition-colors" />
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Right - Image */}
        <div className="relative lg:h-screen">
          <div className="absolute inset-0 lg:inset-y-0 lg:right-0 lg:left-auto lg:w-full">
            <div className="relative h-full w-full overflow-hidden">
              <img 
                src={heroWorker}
                alt="GField Construction worker with heavy machinery"
                className="w-full h-full object-cover animate-scale-in"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 image-overlay" />
              
              {/* Decorative elements */}
              <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 z-10">
                <div className="flex items-end gap-4">
                  <div className="w-px h-24 bg-primary-foreground/50" />
                  <div>
                    <p className="caption-text text-primary-foreground/70">Ashanti Region</p>
                    <p className="font-display text-3xl text-primary-foreground">Kumasi, GH</p>
                  </div>
                </div>
              </div>

              <div className="absolute top-1/2 right-8 -translate-y-1/2 hidden lg:block">
                <p className="caption-text text-primary-foreground/50 [writing-mode:vertical-lr] rotate-180">
                  Infrastructure Development
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 hidden md:block animate-float">
        <div className="flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-muted-foreground" />
          <p className="caption-text text-muted-foreground">Scroll</p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
