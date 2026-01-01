const processSteps = [
  {
    number: "01",
    title: "Consultations",
    description: "Detailed consultations to understand client vision, site conditions, challenges, and project goals."
  },
  {
    number: "02",
    title: "Planning & Design",
    description: "Comprehensive project planning including design reviews, resource allocation, and safety considerations."
  },
  {
    number: "03",
    title: "Mobilization",
    description: "Deploying equipment, materials, and personnel. Site clearing, surveying, and material testing."
  },
  {
    number: "04",
    title: "Construction",
    description: "Delivering works aligned with Ministry of Roads and Highways standards with strict quality control."
  },
  {
    number: "05",
    title: "Monitoring & QA",
    description: "Continuous progress monitoring and quality assurance checks against engineering standards."
  },
  {
    number: "06",
    title: "Handover",
    description: "Final inspections with clients and engineers, plus maintenance support for long-term performance."
  },
];

const ProcessSection = () => {
  return (
    <section id="process" className="relative bg-background py-24 md:py-40 overflow-hidden">
      {/* Section number */}
      <div className="absolute top-24 right-6 md:right-10">
        <span className="font-display text-[10rem] md:text-[15rem] text-foreground/[0.03] leading-none select-none">
          06
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <p className="subheading text-primary mb-4">How We Work</p>
          <h2 className="section-heading text-foreground">
            OUR <span className="text-stroke text-foreground">PROCESS</span>
          </h2>
        </div>

        {/* Process timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />

          <div className="space-y-12 md:space-y-0">
            {processSteps.map((step, index) => (
              <div 
                key={step.number}
                className={`relative md:grid md:grid-cols-2 md:gap-16 ${
                  index % 2 === 0 ? '' : 'md:direction-rtl'
                }`}
              >
                {/* Content */}
                <div className={`${index % 2 === 0 ? 'md:text-right md:pr-16' : 'md:text-left md:pl-16 md:col-start-2'}`}>
                  <div className={`group relative bg-muted/30 p-8 rounded-sm hover:bg-muted/50 transition-colors ${
                    index % 2 === 0 ? 'md:mr-0' : 'md:ml-0'
                  }`}>
                    {/* Number badge */}
                    <div className={`absolute top-8 ${index % 2 === 0 ? 'md:-right-24' : 'md:-left-24'} hidden md:flex`}>
                      <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center z-10">
                        <span className="font-display text-lg text-primary-foreground">{step.number}</span>
                      </div>
                    </div>

                    {/* Mobile number */}
                    <span className="font-display text-5xl text-primary/20 md:hidden mb-4 block">
                      {step.number}
                    </span>

                    <h3 className="font-display text-2xl md:text-3xl text-foreground mb-3 group-hover:text-primary transition-colors">
                      {step.title}
                    </h3>
                    <p className="body-text text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>

                {/* Empty space for alternating layout */}
                {index % 2 === 0 && <div className="hidden md:block" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
