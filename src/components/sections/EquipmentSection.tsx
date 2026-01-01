import equipmentTruck from "@/assets/equipment-truck.jpg";
import excavator from "@/assets/excavator.jpg";

const equipmentCategories = [
  {
    title: "Heavy Machinery",
    items: ["Bulldozers", "Excavators", "Motor Graders", "Wheel Loaders", "Backhoe Loaders"]
  },
  {
    title: "Transport Fleet",
    items: ["Tipper Trucks", "Low-Bed Truck", "Water Tanker", "Service Van / Workshop Van"]
  },
  {
    title: "Compaction Equipment",
    items: ["Vibratory Compactor", "Plate Compactor"]
  },
  {
    title: "Bitumen Equipment",
    items: ["Bitumen Distributor (Sprayer)", "Chip Spreader", "Bitumen Boiler / Heater"]
  },
  {
    title: "Concrete Equipment",
    items: ["Concrete Mixer (400–500L) – 2 units", "Concrete Vibrators – 3 units", "Poker Vibrators – 2 units", "Water Pump and Hoses"]
  },
];

const EquipmentSection = () => {
  return (
    <section className="relative bg-secondary text-secondary-foreground py-24 md:py-40 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            transparent,
            transparent 2px,
            hsl(var(--secondary-foreground)) 2px,
            hsl(var(--secondary-foreground)) 4px
          )`
        }} />
      </div>

      {/* Section number */}
      <div className="absolute top-24 left-6 md:left-10">
        <span className="font-display text-[10rem] md:text-[15rem] text-secondary-foreground/[0.03] leading-none select-none">
          05
        </span>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-16 md:mb-24">
          <p className="subheading text-primary mb-4">Our Resources</p>
          <h2 className="section-heading text-secondary-foreground">
            EQUIPMENT &<br />
            <span className="text-stroke-2 text-secondary-foreground">CAPACITY</span>
          </h2>
        </div>

        {/* Image showcase */}
        <div className="grid md:grid-cols-2 gap-6 mb-16 md:mb-24">
          <div className="relative overflow-hidden rounded-sm group">
            <img 
              src={equipmentTruck}
              alt="GField branded tipper truck"
              className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p className="caption-text text-primary mb-1">Fleet</p>
              <p className="font-display text-2xl text-secondary-foreground">Transport Vehicles</p>
            </div>
          </div>
          
          <div className="relative overflow-hidden rounded-sm group">
            <img 
              src={excavator}
              alt="GField excavator"
              className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p className="caption-text text-primary mb-1">Heavy</p>
              <p className="font-display text-2xl text-secondary-foreground">Machinery</p>
            </div>
          </div>
        </div>

        {/* Equipment grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {equipmentCategories.map((category, index) => (
            <div 
              key={category.title}
              className="group"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-px bg-primary" />
                <h3 className="caption-text text-primary">{category.title}</h3>
              </div>
              <ul className="space-y-2">
                {category.items.map((item) => (
                  <li 
                    key={item}
                    className="body-text text-secondary-foreground/70 group-hover:text-secondary-foreground transition-colors pl-4 border-l border-secondary-foreground/10"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-16 pt-8 border-t border-secondary-foreground/10">
          <p className="body-text text-secondary-foreground/60 italic max-w-2xl">
            Our machinery is maintained regularly to ensure peak operational efficiency and 
            minimize downtime on project sites.
          </p>
        </div>
      </div>
    </section>
  );
};

export default EquipmentSection;
