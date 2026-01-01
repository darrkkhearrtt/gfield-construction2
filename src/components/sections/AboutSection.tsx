import aboutTruck from "@/assets/about-truck.jpg";

const stats = [
  { value: "A2B2", label: "Certification Class" },
  { value: "20M", label: "GHS Contract Limit" },
  { value: "1.25M", label: "USD Equivalent" },
];

const AboutSection = () => {
  return (
    <section id="about" className="relative bg-background py-24 md:py-40">
      {/* Section number */}
      <div className="absolute top-24 left-6 md:left-10">
        <span className="font-display text-[10rem] md:text-[15rem] text-foreground/[0.03] leading-none select-none">
          01
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 mb-16 md:mb-24">
          <div>
            <p className="subheading text-primary mb-4">Who We Are</p>
            <h2 className="section-heading text-foreground">
              ABOUT<br />
              <span className="text-stroke text-foreground">GFIELD</span>
            </h2>
          </div>
          
          <div className="flex items-end">
            <p className="body-text text-muted-foreground max-w-lg">
              GField Construction is a Ghanaian-owned civil engineering and construction company 
              specializing in road and infrastructure development. We primarily provide road 
              construction services to the Government of Ghana.
            </p>
          </div>
        </div>

        {/* Image and content grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Image */}
          <div className="lg:col-span-7 relative">
            <div className="relative overflow-hidden rounded-sm">
              <img 
                src={aboutTruck}
                alt="GField Construction truck"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent" />
            </div>
            
            {/* Floating accent */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary rounded-sm hidden md:block" />
            <div className="absolute -bottom-3 -right-3 w-32 h-32 border border-primary rounded-sm hidden md:block" />
          </div>

          {/* Content */}
          <div className="lg:col-span-5 lg:pl-8">
            <div className="space-y-8">
              <p className="body-text text-foreground leading-relaxed">
                Our expertise spans feeder roads, urban roads, drainage systems, and small-to-medium 
                bridge structures, with a focus on delivering durable, cost-effective, and 
                environmentally responsible infrastructure.
              </p>

              <p className="body-text text-muted-foreground">
                We are located in Kwadaso, Kumasi in the Ashanti Region, working under the supervision 
                of the Department of Feeder Roads and the Ministry of Roads and Highways.
              </p>

              <div className="pt-8 border-t border-border">
                <p className="caption-text text-primary mb-6">Our Certification</p>
                <div className="grid grid-cols-3 gap-4">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center lg:text-left">
                      <p className="font-display text-3xl md:text-4xl text-foreground">{stat.value}</p>
                      <p className="caption-text text-muted-foreground mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
