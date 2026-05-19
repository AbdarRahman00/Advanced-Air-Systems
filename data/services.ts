export interface ServiceDetail {
  slug: string;
  title: string;
  headline: string;
  shortDesc: string;
  description: string;
  seoDescription: string;
  iconName: "Wrench" | "Compass" | "RotateCw" | "Calendar" | "Flame" | "Thermometer" | "Wind" | "Layers" | "Cpu" | "AlertTriangle" | "Building";
  benefits: string[];
  whyChooseUs: { title: string; desc: string }[];
  process: string[];
  faqs: { q: string; a: string }[];
  localCopy: string;
  relatedSlugs: string[];
}

export const servicesData: ServiceDetail[] = [
  {
    slug: "ac-repair",
    title: "AC Repair",
    headline: "Expert AC Repair Services in Sebring, FL",
    shortDesc: "Don't sweat out the Florida heat. Our certified technicians provide fast, honest, and reliable air conditioning repair services.",
    description: "At Advanced Air Systems, we understand that a broken air conditioner is more than a simple inconvenience in Sebring, Florida—it's an absolute emergency. When the temperature climbs, your home requires professional, prompt intervention. Our experienced, licensed technicians are equipped with state-of-the-art diagnostic tools to quickly identify the root cause of your AC breakdown and restore your cool air efficiently, with transparent upfront pricing and absolutely no hidden fees.",
    seoDescription: "Need fast, reliable AC repair in Sebring, FL? Advanced Air Systems offers 24/7 emergency service, expert diagnostics, and upfront honest pricing. Call today!",
    iconName: "Wrench",
    benefits: [
      "24/7 Emergency AC repair availability",
      "Expert diagnosis of all major brands (Carrier, Trane, Lennox, etc.)",
      "Fully stocked trucks for same-day repairs in most cases",
      "NATE-certified, background-checked technicians",
      "Flat-rate pricing with no surprise charges"
    ],
    whyChooseUs: [
      { title: "Rapid Local Response", desc: "Being based in Sebring allows our teams to reach your home in Highlands County quickly when your AC fails." },
      { title: "NATE-Certified Technicians", desc: "Our technicians have undergone rigorous industry training to repair any AC make or model correct the first time." },
      { title: "Honest Diagnostics", desc: "We only recommend repairs that are actually necessary, explaining your choices clearly without pressure." }
    ],
    process: [
      "Contact us to schedule a convenient appointment, or call for emergency HVAC support.",
      "A certified technician arrives in a fully-equipped service van to inspect your system.",
      "We run complete diagnostic checks on the compressor, coils, electrical relays, and thermostat.",
      "You receive an upfront, flat-rate repair quote before any work begins.",
      "We complete the repair, thoroughly test the unit, and clean up the work area."
    ],
    faqs: [
      { q: "How much does an AC diagnostic visit cost?", a: "We offer transparent flat-rate diagnostic fees. When we locate the issue, we'll explain the exact cost of parts and labor before initiating any repairs." },
      { q: "What are the common signs my AC needs repair?", a: "Common warning signs include warm air blowing from vents, weak airflow, strange squealing or grinding noises, frequent cycling, or an unexplained spike in your monthly utility bills." },
      { q: "Do you offer emergency AC repair on weekends?", a: "Yes! Advanced Air Systems offers 24/7 emergency services for dangerous heating and cooling situations, ensuring you never have to sleep in dangerous Florida heat." }
    ],
    localCopy: "From Highlands Hammock State Park to downtown Sebring and along Lake Jackson, we've kept local families cool and comfortable for years. We know Sebring's humid subtropical climate and the heavy strain it puts on residential air conditioning systems. Trust your neighbors at Advanced Air Systems for local excellence.",
    relatedSlugs: ["ac-replacement", "hvac-maintenance", "emergency-hvac-repair"]
  },
  {
    slug: "ac-installation",
    title: "AC Installation",
    headline: "Premium AC Installation & System Design in Sebring, FL",
    shortDesc: "Upgrade to maximum comfort and peak energy efficiency. We install premium, high-SEER cooling systems tailored to your home.",
    description: "Installing a new air conditioning system is a major investment in your home's value and your daily comfort. At Advanced Air Systems, we take a meticulous approach to AC installation. We don't just swap boxes; we calculate your home's exact cooling load, analyze ductwork integrity, and install state-of-the-art systems engineered to withstand Florida's relentless summer heat while slashing your electricity bills.",
    seoDescription: "Professional AC installation in Sebring, FL. Upgrade to high-efficiency cooling systems with Advanced Air Systems. Certified team, free install estimates.",
    iconName: "Compass",
    benefits: [
      "Precise load calculations for perfect system sizing",
      "High-efficiency SEER2 certified brands for reduced power bills",
      "Professional system design matching your home's layout",
      "Flexible financing options to fit your budget",
      "10-year parts warranty and outstanding workmanship guarantee"
    ],
    whyChooseUs: [
      { title: "Energy-Saving Designs", desc: "We focus on ultra-high-efficiency systems that dramatically lower monthly utility costs." },
      { title: "Flawless Workmanship", desc: "Our technicians strictly adhere to manufacturer specifications, ensuring long-term system life." },
      { title: "No-Obligation Free Estimates", desc: "Get a detailed layout and transparent pricing for your new system replacement with zero pressure." }
    ],
    process: [
      "Schedule a free in-home consultation with our installation specialists.",
      "We conduct a complete thermal load analysis of your property and review your budget goals.",
      "We provide multiple, customized HVAC options with details on energy savings and rebates.",
      "Our factory-trained team completes the install, carefully sealing connections and verifying airflow.",
      "We walk you through your new thermostat, register your warranty, and explain maintenance."
    ],
    faqs: [
      { q: "How long does a new AC installation take?", a: "Most residential installations are completed within a single day. We work quickly and cleanly to minimize any disruption to your routine, leaving your home spotless." },
      { q: "What is SEER2 and why does it matter?", a: "SEER2 stands for Seasonal Energy Efficiency Ratio 2. It measures cooling efficiency. A higher SEER2 rating means the system uses less electricity to cool your home, leading to lower monthly power bills." },
      { q: "Do you offer financing for new air conditioners?", a: "Yes, we partner with premium lenders to offer flexible financing options with approved credit, helping you get a comfortable home today while paying over time." }
    ],
    localCopy: "A brand-new system from Advanced Air Systems is engineered to fight Sebring's severe humidity. Whether you are building a new house near Avon Park or replacing an older system in Lake Placid, our high-SEER systems ensure total climate command.",
    relatedSlugs: ["ac-replacement", "thermostat-installation", "hvac-maintenance"]
  },
  {
    slug: "ac-replacement",
    title: "AC Replacement",
    headline: "Seamless AC Replacement Specialists in Sebring, FL",
    shortDesc: "Is your old AC constantly breaking down? Replace it with a modern, ultra-reliable cooling system that saves you money.",
    description: "If your air conditioner is more than 10 to 15 years old, frequently needs expensive repairs, or struggles to keep your home comfortable, it's time to consider a complete AC replacement. Advanced Air Systems makes the replacement process completely seamless. We will guide you from selecting the ideal high-efficiency system to final testing, ensuring your new unit operates at maximum efficiency from day one.",
    seoDescription: "Reliable AC replacement in Sebring, FL. Replace your old, inefficient air conditioner with a modern high-efficiency unit. Get a free estimate today!",
    iconName: "RotateCw",
    benefits: [
      "Substantial drop in monthly cooling costs with modern efficiency",
      "Elimination of expensive, recurring emergency repair bills",
      "Consistent temperatures and superb humidity control",
      "Peace of mind with comprehensive manufacturer warranties",
      "Whisper-quiet indoor and outdoor system operations"
    ],
    whyChooseUs: [
      { title: "Accurate Assessment", desc: "We evaluate whether a repair or replacement is truly your most cost-effective long-term option." },
      { title: "Turnkey Replacements", desc: "We handle everything including removing your old unit, updating pads, duct sealing, and code compliance." },
      { title: "Authorized Dealers", desc: "As authorized partners with leading brands, we pass exclusive pricing and warranties to you." }
    ],
    process: [
      "Request a free comfort assessment of your aging cooling unit.",
      "Receive a clear breakdown comparing repair costs against the long-term ROI of a new unit.",
      "Choose from our curated line of premium, high-durability cooling systems.",
      "Our professionals pull permits, extract the old equipment safely, and install the new system.",
      "Final commission testing is conducted to guarantee absolute airflow and efficiency standards."
    ],
    faqs: [
      { q: "Should I repair or replace my air conditioner?", a: "As a general rule, if your AC is over 10 years old and the cost of repairs exceeds 50% of the system's total value (or if it uses outdated R-22 refrigerant), replacing it is the smarter financial choice." },
      { q: "How much can I save on electricity bills with a new AC?", a: "Upgrading from an older, inefficient 10 SEER system to a modern 16+ SEER2 system can save you up to 30% to 50% on your monthly cooling costs." },
      { q: "Will you dispose of my old AC unit?", a: "Yes, our turnkey replacement service includes safe removal, eco-friendly refrigerant recovery, and complete recycling of your old equipment." }
    ],
    localCopy: "Living in Highlands County means relying on your AC for nearly ten months out of the year. Replacing an unreliable system ensures your family's safety and slashes your utility costs. Let Advanced Air Systems handle your replacement seamlessly.",
    relatedSlugs: ["ac-installation", "hvac-maintenance", "indoor-air-quality"]
  },
  {
    slug: "hvac-maintenance",
    title: "HVAC Maintenance",
    headline: "Preventative AC & Heating Tune-Ups in Sebring, FL",
    shortDesc: "Extend your system's life, prevent sudden breakdowns, and keep your power bills low with professional maintenance.",
    description: "Just like your car, your home's heating and air conditioning system requires regular maintenance to run smoothly, safely, and efficiently. Our comprehensive multi-point HVAC maintenance and tune-up services are designed to catch minor issues before they turn into costly mechanical failures, clean vital internal components for better air quality, and keep your system operating at peak energy efficiency.",
    seoDescription: "Affordable HVAC maintenance and AC tune-ups in Sebring, FL. Extend system lifespan, improve efficiency, and prevent breakdowns. Book a tune-up!",
    iconName: "Calendar",
    benefits: [
      "Significantly reduces the risk of sudden summer breakdowns",
      "Maximizes energy efficiency to lower monthly utility bills",
      "Extends the operational lifespan of your expensive HVAC system",
      "Maintains active manufacturer parts warranty compliance",
      "Improves indoor air filtration and overall home air quality"
    ],
    whyChooseUs: [
      { title: "Meticulous Checklists", desc: "We perform a true multi-point inspection, not a simple 5-minute visual sweep." },
      { title: "No-Breakdown Guarantee", desc: "If you have our maintenance tune-up, we stand behind our work to keep you running." },
      { title: "Priority Maintenance Plans", desc: "Our annual members enjoy discounted repairs, priority scheduling, and peace of mind." }
    ],
    process: [
      "Schedule your bi-annual or annual HVAC check-up online or by phone.",
      "A technician tests the system's startup, thermostat accuracy, and safety controls.",
      "We clean condenser coils, clean the drain line, inspect electrical links, and check levels.",
      "We inspect duct connections and air filter status for maximum air purity.",
      "You receive a comprehensive health report outlining all system metrics and recommendations."
    ],
    faqs: [
      { q: "How often should my HVAC system be serviced?", a: "We strongly recommend professional maintenance twice a year in Florida—once in the spring before the intense summer heat, and once in the fall before cooler nights." },
      { q: "Does maintenance keep my manufacturer warranty valid?", a: "Yes, almost all major manufacturers (like Carrier, Trane, and Rheem) require proof of regular professional maintenance to honor parts warranty claims." },
      { q: "What is included in an AC tune-up?", a: "Our service includes checking refrigerant levels, cleaning condensate lines, inspecting electrical connections, lubricating moving parts, cleaning condenser coils, testing thermostats, and assessing airflow." }
    ],
    localCopy: "Highlands County's dusty, humid conditions can quickly build up mold and dust inside your system. Regular maintenance from Advanced Air Systems keeps your equipment clean and running efficiently all year long.",
    relatedSlugs: ["ac-repair", "indoor-air-quality", "ductwork-services"]
  },
  {
    slug: "heating-repair",
    title: "Heating Repair",
    headline: "Fast Heating & Heat Pump Repairs in Sebring, FL",
    shortDesc: "When Florida's chilly winter nights hit, keep your home warm. We repair heat pumps, furnaces, and heating strips fast.",
    description: "Sebring, Florida is famous for its warm sun, but winter nights can drop surprisingly fast in Highlands County. If your heating system or heat pump fails to start, blows cold air, or smells like burning when you turn it on, call Advanced Air Systems. Our technicians are highly trained in all heating configurations, from heat pumps to electric strip heat, delivering prompt, safe, and reliable repairs.",
    seoDescription: "Reliable heating and heat pump repair in Sebring, FL. Fast response times, expert diagnostics, and safe repairs. Contact Advanced Air Systems today!",
    iconName: "Flame",
    benefits: [
      "Prompt response to restore comfortable warmth to your home",
      "Thorough safety checks to rule out electrical hazards",
      "Expertise in heat pumps, straight cool systems, and furnaces",
      "Transparent upfront pricing with zero hidden fees",
      "Complete system testing for optimal winter performance"
    ],
    whyChooseUs: [
      { title: "Heating Experts", desc: "Even though cooling is vital in Florida, our team is fully trained and certified in advanced heating systems." },
      { title: "Safety-First Approach", desc: "We thoroughly test emergency heating elements and connections to keep your home safe." },
      { title: "Fast Local Service", desc: "Our Sebring location guarantees rapid dispatch when a cold snap arrives." }
    ],
    process: [
      "Book your heating repair slot online or call us for rapid emergency service.",
      "We dispatch a certified heating technician to diagnose the heating malfunction.",
      "We inspect heating coils, heat pumps, fans, relays, and safety switches.",
      "We explain the diagnostic finding and give you a guaranteed flat-rate repair price.",
      "We complete the repair, perform a thorough safety test, and confirm heat output."
    ],
    faqs: [
      { q: "Why is my heater blowing cold air?", a: "This could be caused by a thermostat configuration issue, a clogged air filter restricting airflow, a failed compressor reversing valve in your heat pump, or burnt-out electric heating elements." },
      { q: "Is a burning smell normal when I turn on my heater?", a: "A slight burning smell is normal during the first winter startup as accumulated dust burns off the heating strips. However, a persistent, strong electrical burning smell warrants turning the unit off and calling us immediately." },
      { q: "Do you repair residential heat pumps?", a: "Yes! Heat pumps are the most common heating source in Florida, and our technicians are certified specialists in heat pump refrigeration cycles." }
    ],
    localCopy: "When winter temperatures dip in Highlands County, our team is ready to respond. From Avon Park to Lake Placid, we ensure your family stays warm during cold snaps with our prompt heating repair services.",
    relatedSlugs: ["heating-installation", "hvac-maintenance", "emergency-hvac-repair"]
  },
  {
    slug: "heating-installation",
    title: "Heating Installation",
    headline: "Professional Heating & Heat Pump Installation in Sebring, FL",
    shortDesc: "Equip your home with an energy-efficient heat pump or heating system. Expert sizing and clean installations.",
    description: "Whether you are building a new property or replacing an outdated, inefficient heating system, selecting the right equipment is critical. Advanced Air Systems specializes in designing and installing highly efficient, durable heat pumps and auxiliary heating systems that deliver cozy warmth during Sebring's winter snaps while maintaining optimal cooling during the summer. We ensure your new heater is perfectly sized and calibrated for total safety.",
    seoDescription: "Professional heating and heat pump installation in Sebring, FL. Energy-efficient systems, perfect load sizing, and free estimates. Call today!",
    iconName: "Thermometer",
    benefits: [
      "High-efficiency heat pumps providing year-round climate control",
      "Perfect system sizing ensuring safe and reliable heating",
      "Lower winter heating costs with advanced technology",
      "10-year warranty coverage on all new system installations",
      "Seamless integration with your existing air ducts"
    ],
    whyChooseUs: [
      { title: "Perfect Sizing", desc: "We ensure your heating unit fits your home's layout to prevent overheating or short-cycling." },
      { title: "Double Comfort", desc: "We install modern heat pumps that provide both maximum cooling in summer and efficient heating in winter." },
      { title: "Professional Standards", desc: "Every system is installed to meet strict Florida building codes and safety regulations." }
    ],
    process: [
      "Consult with our heating design experts to discuss your property's needs.",
      "Receive a detailed load calculation and recommendations for a new heat pump or heater.",
      "Get a clear, transparent installation estimate detailing costs and financing options.",
      "Our factory-trained crew completes the installation and configures the electrical elements.",
      "We test the heating cycle, emergency heat backup, and show you how to manage it."
    ],
    faqs: [
      { q: "What is the best heating system for a Florida home?", a: "For Sebring's climate, a electric heat pump is by far the most efficient and practical choice. It cools your home all summer and reverses its cycle to provide highly efficient heating during cold snaps." },
      { q: "How much does a new heating system cost?", a: "Cost varies based on size and efficiency ratings. We offer free in-home estimates and multiple system models to find the perfect match for your budget." },
      { q: "How long does a heating system last?", a: "With regular professional maintenance, a premium heat pump or heating system in Florida will reliably serve your home for 10 to 15 years." }
    ],
    localCopy: "Advanced Air Systems ensures Highlands County homeowners stay comfortable 365 days a year. Our top-tier heating systems provide the safety and warmth your family deserves during chilly winter evenings.",
    relatedSlugs: ["heating-repair", "ac-installation", "thermostat-installation"]
  },
  {
    slug: "indoor-air-quality",
    title: "Indoor Air Quality",
    headline: "Premium Indoor Air Quality Solutions in Sebring, FL",
    shortDesc: "Breathe cleaner, healthier air. We install UV lights, whole-house air purifiers, and advanced filtration systems.",
    description: "Did you know that the air inside your home can be up to five times more polluted than outdoor air? With tight modern home insulation, airborne particles like dust, pollen, pet dander, mold spores, bacteria, and viruses get trapped inside, circulating through your ductwork. Advanced Air Systems offers state-of-the-art indoor air quality (IAQ) testing and whole-house purification systems to ensure your family breathes clean air.",
    seoDescription: "Improve your home's air quality with whole-house purifiers, UV lights, and advanced filters from Advanced Air Systems in Sebring, FL. Breathe healthy!",
    iconName: "Wind",
    benefits: [
      "Dramatically reduces allergens, dust mites, and pet dander in your home",
      "Eliminates airborne mold spores, viruses, and bacteria inside the AC system",
      "Neutralizes household odors from cooking, pets, and cleaning chemicals",
      "Protects your HVAC system from dust buildup, boosting efficiency",
      "Provides relief for family members suffering from asthma or allergies"
    ],
    whyChooseUs: [
      { title: "Advanced Technology", desc: "We install medical-grade HEPA filters, UV-C germicidal lights, and active air purification systems like the REME HALO." },
      { title: "Custom IAQ Planning", desc: "We analyze your specific home conditions to recommend solutions that target your exact concerns." },
      { title: "Health & Wellness Focus", desc: "We are dedicated to helping local families breathe easier and live healthier lives." }
    ],
    process: [
      "Request an in-home air quality assessment from our indoor air specialists.",
      "We inspect your air handler, ductwork, filtration, and evaluate allergen sources.",
      "Receive a tailored recommendation ranging from simple media filters to advanced purifiers.",
      "We integrate the purification equipment directly into your existing HVAC air handler.",
      "We test the system to ensure it operates silently and cleans the air efficiently."
    ],
    faqs: [
      { q: "What is a REME HALO and how does it work?", a: "The REME HALO is a whole-home active air purifier installed in your supply ductwork. It produces ionized hydro-peroxide plasma that sweeps through your home, actively neutralizing mold, bacteria, viruses, and odors in the air and on surfaces." },
      { q: "How do UV lights help my air conditioning system?", a: "UV-C germicidal lights are installed near the AC evaporator coil. They continuously shine on the coil, sterilizing and preventing mold, algae, and bacterial growth on wet surfaces, which improves airflow and keeps air clean." },
      { q: "How often should I change my air filters?", a: "Standard 1-inch filters should be changed every 30 to 90 days depending on pets and allergies. High-capacity media filters can last from 6 months to a full year before requiring replacement." }
    ],
    localCopy: "Florida's high outdoor humidity fosters rapid mold growth inside dark, damp areas. By installing advanced germicidal UV lights and whole-home filtration in Sebring, we eliminate spores before they circulate through your rooms.",
    relatedSlugs: ["ductwork-services", "hvac-maintenance", "thermostat-installation"]
  },
  {
    slug: "ductwork-services",
    title: "Ductwork Services",
    headline: "Professional Duct Sealing & Repair in Sebring, FL",
    shortDesc: "Fix leaky ducts to improve comfort, eliminate hot spots, and lower your energy bills by up to 30%.",
    description: "Your ductwork is the circulatory system of your home's HVAC system. If your ducts are leaking, torn, collapsed, or poorly designed, your air conditioner has to work twice as hard to cool your rooms. This leads to high utility bills, hot and cold spots, and dusty air. Advanced Air Systems provides complete duct inspection, duct repair, sealing, and replacement to keep your air flowing efficiently.",
    seoDescription: "Leaky duct repair and sealing services in Sebring, FL. Boost AC efficiency, balance home temperatures, and improve air quality. Get an estimate!",
    iconName: "Layers",
    benefits: [
      "Saves up to 30% on monthly heating and cooling energy expenses",
      "Eliminates hot and cold spots for perfectly balanced room comfort",
      "Reduces dust, pollen, and attic insulation particles in your air",
      "Reduces strain on your AC compressor, extending its life",
      "Prevents humid attic air from leaking into your home"
    ],
    whyChooseUs: [
      { title: "Thermal Camera Inspections", desc: "We utilize thermal and pressure diagnostics to pinpoint hidden duct leaks behind drywall or in attics." },
      { title: "Aeroseal & Mastic Sealing", desc: "We use code-approved, durable sealing mastics and methods for permanent duct integrity." },
      { title: "Custom Duct Re-Designs", desc: "If your duct design is restricting airflow, we customize and balance it for maximum efficiency." }
    ],
    process: [
      "Schedule a comprehensive ductwork inspection and airflow pressure test.",
      "We locate tears, leaks, disconnected runs, and collapsed duct sections.",
      "Receive a clear photo-backed report and repair/sealing proposal.",
      "Our team seals leaky joints with mastic paste, repairs insulation, or installs replacement ducting.",
      "We perform final pressure testing to confirm air volume delivery is perfectly balanced."
    ],
    faqs: [
      { q: "How do I know if my ductwork has leaks?", a: "Signs of leaky ducts include uneven temperatures between rooms, high energy bills, excessive household dust, visual tears in attic ducts, or low airflow coming from your registers." },
      { q: "How much energy is lost through leaky ducts?", a: "According to the U.S. Department of Energy, the typical home loses 20% to 30% of its conditioned air through cracks, leaks, and poor connections in the ductwork." },
      { q: "How long does duct mastic sealing last?", a: "High-quality mastic sealing is extremely durable and designed to last for the entire lifespan of your duct system, typically 15 to 20 years." }
    ],
    localCopy: "Many older homes in Avon Park and Sebring have deteriorated fiberglass duct connections in hot attics. Advanced Air Systems repairs these connections, ensuring your cooled air reaches your rooms instead of being wasted in your attic.",
    relatedSlugs: ["indoor-air-quality", "hvac-maintenance", "ac-repair"]
  },
  {
    slug: "thermostat-installation",
    title: "Thermostat Installation",
    headline: "Smart Thermostat Installation & Setup in Sebring, FL",
    shortDesc: "Take absolute control of your home comfort and energy use. We install and configure smart, connected thermostats.",
    description: "The thermostat is the brain of your heating and air conditioning system. Upgrading from an outdated dial or basic digital thermostat to a modern smart thermostat is one of the easiest ways to optimize your comfort and save money. Advanced Air Systems installs and configures premium smart thermostats (like Nest, Ecobee, and Honeywell Home), giving you remote control from your phone and smart home integrations.",
    seoDescription: "Smart thermostat installation in Sebring, FL. Upgrade to Nest, Ecobee, or Honeywell for phone control and energy savings. Professional setup.",
    iconName: "Cpu",
    benefits: [
      "Remote temperature control from your smartphone, tablet, or laptop",
      "Custom weekly schedules that fit your family's routine",
      "Automatic energy-saving modes when your home is vacant",
      "Real-time system health reports and filter change alerts",
      "Voice control compatibility with Alexa, Google Home, and Apple HomeKit"
    ],
    whyChooseUs: [
      { title: "Expert Calibration", desc: "We ensure proper wiring connections, thermostat leveling, and sensor calibration." },
      { title: "User Training Included", desc: "We connect the device to your Wi-Fi, install the app on your phone, and show you exactly how to use it." },
      { title: "System Matching", desc: "We select the thermostat that matches your multi-stage heat pump or dehumidification system." }
    ],
    process: [
      "Select your preferred thermostat model or ask our team for recommendations.",
      "Our technician inspects your system wiring to ensure proper C-wire compatibility.",
      "We securely mount the new thermostat, hook up the wiring, and seal the wall opening.",
      "We power up the system, configure setup menus, and connect it to your home Wi-Fi.",
      "We walk you through scheduling and smartphone app operations so you feel confident."
    ],
    faqs: [
      { q: "What is a 'C-Wire' and why is it important?", a: "The 'C-wire' (common wire) provides continuous 24-volt electrical power to modern smart thermostats, keeping the color screens and Wi-Fi chips powered without draining backup batteries." },
      { q: "Can a smart thermostat really lower my utility bills?", a: "Yes! By utilizing smart scheduling and automatically adjusting the temperature when you are away at work or sleeping, you can save an average of 10% to 15% on cooling costs annually." },
      { q: "Can I control my thermostat when I'm away from home?", a: "Absolutely! Once connected to your home Wi-Fi, you can adjust settings, set schedules, and monitor temperature from anywhere in the world using a smartphone app." }
    ],
    localCopy: "Whether you are a seasonal resident leaving for the summer or a permanent resident in Sebring, a smart thermostat allows you to monitor your home's humidity and temperature from anywhere, giving you ultimate peace of mind.",
    relatedSlugs: ["ac-installation", "hvac-maintenance", "indoor-air-quality"]
  },
  {
    slug: "emergency-hvac-repair",
    title: "Emergency HVAC Repair",
    headline: "24/7 Emergency AC & Heating Repairs in Sebring, FL",
    shortDesc: "HVAC system down in the middle of a hot night? Call us for immediate, professional 24/7 emergency dispatch.",
    description: "Air conditioning breakdowns don't wait for convenient business hours. A failed AC system in the middle of a 90-degree Florida night isn't just uncomfortable—it can be a health risk, especially for seniors, children, and pets. Advanced Air Systems provides true 24/7 emergency HVAC repair services across Sebring and Highlands County. Our standby technicians are ready to dispatch immediately to get your cooling back online.",
    seoDescription: "24/7 Emergency AC and heating repair in Sebring, FL. Fast response times, upfront flat rates, and expert HVAC technicians. Call (863) 385-2665 now!",
    iconName: "AlertTriangle",
    benefits: [
      "True 24/7/365 emergency response dispatch standby teams",
      "Fast response times to protect your family's health and safety",
      "Technicians fully prepared to repair major HVAC failures on the spot",
      "Clear, upfront diagnostic pricing with no high-pressure sales",
      "Safe, code-compliant emergency repairs you can trust"
    ],
    whyChooseUs: [
      { title: "Always Open", desc: "We answer our phones live 24/7—no automated runarounds when you have an HVAC crisis." },
      { title: "Speed & Reliability", desc: "We prioritize urgent emergency calls to get help to your Highlands County home as quickly as possible." },
      { title: "Fully Stocked Mobile Vans", desc: "Our technicians arrive with replacement motors, capacitors, contactors, and refrigerants to solve most issues immediately." }
    ],
    process: [
      "Call our emergency line at (863) 385-2665 directly—our representatives are live.",
      "A standby certified HVAC technician is immediately dispatched to your location.",
      "We run rapid, safe diagnostics on your electrical and refrigeration components.",
      "You receive a clear, upfront flat-rate price to fix the issue on the spot.",
      "We complete the emergency repair, test system cooling capacity, and restore comfort."
    ],
    faqs: [
      { q: "What qualifies as an HVAC emergency?", a: "Any total cooling failure during hot summer months, severe heating failures during freezing winter snaps, active electrical sparking/burning smells, or issues affecting vulnerable individuals represent true emergencies." },
      { q: "Do you charge extra for after-hours emergency calls?", a: "We maintain transparent, flat-rate emergency diagnostic fees. We will explain all charges upfront before our technician is dispatched so there are no surprises." },
      { q: "How fast can you get to my home?", a: "As a local Sebring company, we pride ourselves on having the fastest response times in Highlands County, typically dispatching a technician within minutes of your call." }
    ],
    localCopy: "When your AC fails in the heat of July, minutes feel like hours. With technicians stationed right here in Sebring, Avon Park, and Lake Placid, Advanced Air Systems offers rapid response times in the region. Call us now!",
    relatedSlugs: ["ac-repair", "heating-repair", "hvac-maintenance"]
  },
  {
    slug: "commercial-hvac-services",
    title: "Commercial HVAC Services",
    headline: "Trusted Commercial HVAC Repair & Installation in Sebring",
    shortDesc: "Keep your business running comfortably. We provide expert commercial AC repair, maintenance, and installations.",
    description: "A comfortable indoor environment is essential for the success of your business. If your commercial rooftop AC unit fails, it can disrupt your operations, annoy customers, lower employee productivity, and even risk sensitive inventory. Advanced Air Systems provides top-tier commercial heating and cooling services for offices, retail stores, restaurants, medical centers, and light industrial properties in Sebring and Highlands County.",
    seoDescription: "Professional commercial HVAC services in Sebring, FL. Rapid commercial AC repair, preventative maintenance plans, and rooftop installs. Call today!",
    iconName: "Building",
    benefits: [
      "Expert servicing of commercial package units and rooftop systems",
      "Preventative maintenance programs to minimize business downtime",
      "Fast emergency repair dispatches to protect your operations",
      "High-efficiency commercial systems designed to lower overhead costs",
      "Code-compliant, licensed, and fully insured commercial team"
    ],
    whyChooseUs: [
      { title: "Business Priority Scheduling", desc: "We understand that down systems cost money. We prioritize commercial repair calls to minimize operational impact." },
      { title: "Experienced Commercial Techs", desc: "Our technicians are uniquely trained to work on commercial three-phase electrical systems, duct designs, and control systems." },
      { title: "Transparent Asset Reports", desc: "We provide comprehensive service reports, equipment histories, and capital planning budgets for facility managers." }
    ],
    process: [
      "Contact our commercial service desk to set up a site visit or request repairs.",
      "A commercial HVAC technician inspects the system, analyzing electrical, cooling, and controls.",
      "Receive a detailed diagnosis and written quote before any commercial repairs are initiated.",
      "We complete the work swiftly, respecting your employees, customers, and workspace cleanliness.",
      "We provide full system performance data, asset logging, and invoices for your business records."
    ],
    faqs: [
      { q: "What types of commercial properties do you service?", a: "We service a wide variety of properties, including retail stores, professional offices, banks, restaurants, strip malls, medical clinics, schools, and light commercial spaces." },
      { q: "Do you offer custom commercial maintenance contracts?", a: "Yes! We design custom commercial maintenance plans based on your facility's age, load, and critical requirements, extending life and cutting utility bills." },
      { q: "Can you install commercial rooftop package units?", a: "Yes! We specialize in the complete planning, code permitting, rigging, and installation of commercial rooftop packaged HVAC units ranging from 3 to 25 tons." }
    ],
    localCopy: "From local storefronts along US Hwy 27 in Sebring to professional corporate offices in Avon Park, Advanced Air Systems keeps Highlands County businesses comfortable, efficient, and profitable.",
    relatedSlugs: ["ac-repair", "ac-installation", "hvac-maintenance"]
  }
];
