import missionRoad from "@/assets/mission-road.jpg";

const coreValues = [
  { name: "Integrity", description: "We deliver what we promise, honestly and transparently." },
  { name: "Excellence", description: "We pursue quality in every project we undertake." },
  { name: "Safety", description: "We protect our workforce and the communities we serve." },
  { name: "Sustainability", description: "We build infrastructure that lasts." },
  { name: "Teamwork", description: "We work collaboratively for shared success." },
];

const MissionVisionSection = () => {
  return (
    <section className="relative bg-secondary text-secondary-foreground overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img 
          src={missionRoad}
          alt="Road construction in progress"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-secondary via-secondary/95 to-secondary" />
      </div>

      {/* Section number */}
      <div className="absolute top-24 right-6 md:right-10">
        <span className="font-display text-[10rem] md:text-[15rem] text-secondary-foreground/[0.03] leading-none select-none">
          02
        </span>
      </div>

      <div className="relative z-10 container mx-auto px-6 py-24 md:py-40">
        {/* Header */}
        <div className="mb-20 md:mb-32">
          <p className="subheading text-primary mb-4">Our Foundation</p>
          <h2 className="section-heading text-secondary-foreground">
            MISSION &<br />
            <span className="text-stroke-2 text-secondary-foreground">VISION</span>
          </h2>
        </div>

        {/* Mission and Vision cards */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 mb-20 md:mb-32">
          {/* Mission */}
          <div className="group relative">
            <div className="absolute -inset-px bg-gradient-to-b from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-sm" />
            <div className="relative bg-secondary-foreground/5 backdrop-blur-sm p-8 md:p-12 rounded-sm border border-secondary-foreground/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-px bg-primary" />
                <p className="caption-text text-primary">Mission</p>
              </div>
              <p className="text-xl md:text-2xl font-light leading-relaxed text-secondary-foreground/90">
                To design and deliver durable, high-quality road and civil works that enhance 
                accessibility and improve livelihoods across Ghana.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="group relative md:mt-16">
            <div className="absolute -inset-px bg-gradient-to-b from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-sm" />
            <div className="relative bg-secondary-foreground/5 backdrop-blur-sm p-8 md:p-12 rounded-sm border border-secondary-foreground/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-px bg-primary" />
                <p className="caption-text text-primary">Vision</p>
              </div>
              <p className="text-xl md:text-2xl font-light leading-relaxed text-secondary-foreground/90">
                To be Ghana's trusted leader in sustainable road and infrastructure development, 
                connecting communities and driving national progress through innovation, quality, 
                and integrity.
              </p>
            </div>
          </div>
        </div>

        {/* Core Values */}
        <div>
          <div className="flex items-center gap-4 mb-12">
            <div className="w-12 h-px bg-primary" />
            <p className="caption-text text-primary">Core Values</p>
          </div>

          <div className="grid md:grid-cols-5 gap-6">
            {coreValues.map((value, index) => (
              <div 
                key={value.name}
                className="group relative hover-lift"
              >
                <div className="mb-4">
                  <span className="font-display text-5xl text-primary/20 group-hover:text-primary/40 transition-colors">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-secondary-foreground mb-2">
                  {value.name}
                </h3>
                <p className="text-sm text-secondary-foreground/60 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVisionSection;
