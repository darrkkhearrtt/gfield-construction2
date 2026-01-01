import helmets from "@/assets/helmets.jpg";

const personnel = [
  { name: "Gerald Gyebi", role: "Managing Director", initials: "GG" },
  { name: "George Lamptey", role: "Chief Operations Officer", initials: "GL" },
  { name: "Philip Napari", role: "Chief Finance Officer", initials: "PN" },
  { name: "Elvis Baiden", role: "Quantity Surveyor", initials: "EB" },
];

const PersonnelSection = () => {
  return (
    <section className="relative bg-gfield-cream py-24 md:py-40 overflow-hidden">
      {/* Section number */}
      <div className="absolute top-24 right-6 md:right-10">
        <span className="font-display text-[10rem] md:text-[15rem] text-foreground/[0.03] leading-none select-none">
          04
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left - Image and title */}
          <div className="relative">
            <p className="subheading text-primary mb-4">Our Team</p>
            <h2 className="section-heading text-foreground mb-12">
              KEY<br />
              <span className="text-stroke text-foreground">PERSONNEL</span>
            </h2>

            <div className="relative">
              <div className="relative overflow-hidden rounded-sm">
                <img 
                  src={helmets}
                  alt="GField construction helmets"
                  className="w-full max-w-md object-contain"
                />
              </div>
              {/* Decorative line */}
              <div className="absolute -bottom-8 left-0 w-3/4 h-px bg-gradient-to-r from-primary to-transparent" />
            </div>
          </div>

          {/* Right - Personnel grid */}
          <div className="grid grid-cols-2 gap-6 md:gap-8 content-center">
            {personnel.map((person, index) => (
              <div 
                key={person.name}
                className="group relative bg-background p-6 md:p-8 rounded-sm hover-lift border border-transparent hover:border-primary/20 transition-all duration-300"
              >
                {/* Avatar placeholder */}
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                  <span className="font-display text-xl text-secondary-foreground group-hover:text-primary-foreground transition-colors">
                    {person.initials}
                  </span>
                </div>

                <h3 className="font-display text-xl md:text-2xl text-foreground mb-1">
                  {person.name}
                </h3>
                <p className="caption-text text-primary">
                  {person.role}
                </p>

                {/* Corner accent */}
                <div className="absolute bottom-0 right-0 w-8 h-8 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 right-0 w-16 h-16 bg-primary/10 -rotate-45 translate-x-1/2 translate-y-1/2" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonnelSection;
