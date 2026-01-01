import expertiseRollers from "@/assets/expertise-rollers.jpg";
import { ArrowRight } from "lucide-react";

const expertiseAreas = [
  {
    number: "01",
    title: "Feeder Road Construction",
    description: "Construction of rural access roads connecting farms, villages, and towns with earthworks, drainage systems, and surfacing."
  },
  {
    number: "02",
    title: "Urban Road Development",
    description: "Development of roads within towns and cities, including grading, paving, curb installation, and drainage works."
  },
  {
    number: "03",
    title: "Road Rehabilitation",
    description: "Improvement of deteriorated roads through reshaping, re-gravelling, re-sealing, or asphalt overlay."
  },
  {
    number: "04",
    title: "Drainage Systems",
    description: "Construction of culverts, side drains, and gutters to ensure effective water flow and protect road integrity."
  },
  {
    number: "05",
    title: "Project Partnerships",
    description: "Participation in larger contracts through Class A2B2 certification, offering support on urban and inter-urban projects."
  },
];

const ExpertiseSection = () => {
  return (
    <section id="expertise" className="relative bg-background py-24 md:py-40 overflow-hidden">
      {/* Section number */}
      <div className="absolute top-24 left-6 md:left-10">
        <span className="font-display text-[10rem] md:text-[15rem] text-foreground/[0.03] leading-none select-none">
          03
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16 md:mb-24">
          <div>
            <p className="subheading text-primary mb-4">What We Do</p>
            <h2 className="section-heading text-foreground">
              AREAS OF<br />
              <span className="text-stroke text-foreground">EXPERTISE</span>
            </h2>
          </div>
          
          <div className="lg:flex lg:items-end lg:justify-end">
            <div className="relative overflow-hidden rounded-sm max-w-sm">
              <img 
                src={expertiseRollers}
                alt="Road rollers in action"
                className="w-full aspect-square object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent" />
            </div>
          </div>
        </div>

        {/* Expertise list */}
        <div className="space-y-0">
          {expertiseAreas.map((area, index) => (
            <div 
              key={area.number}
              className="group border-t border-border last:border-b py-8 md:py-12 hover:bg-muted/30 transition-colors duration-300"
            >
              <div className="grid md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-1">
                  <span className="font-display text-4xl text-primary/30 group-hover:text-primary transition-colors">
                    {area.number}
                  </span>
                </div>
                
                <div className="md:col-span-4">
                  <h3 className="font-display text-2xl md:text-3xl text-foreground group-hover:text-primary transition-colors">
                    {area.title}
                  </h3>
                </div>
                
                <div className="md:col-span-6">
                  <p className="body-text text-muted-foreground">
                    {area.description}
                  </p>
                </div>
                
                <div className="md:col-span-1 flex justify-end">
                  <div className="w-10 h-10 rounded-full border border-border group-hover:border-primary group-hover:bg-primary flex items-center justify-center transition-all duration-300 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0">
                    <ArrowRight className="w-4 h-4 text-foreground group-hover:text-primary-foreground transition-colors" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpertiseSection;
