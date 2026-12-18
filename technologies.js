window.technologies = [

  // INTERIOR & EQUIPMENT
{
    id: "interior_basics",
    name: "Basic Interior Engineering",
    branch: "Interior & Equipment",
    description: "Develop standardized interior layouts, trim panels and basic cabin construction.",
    cost: 180000,
    months: 2,
    requires: ["sedan"],
    unlocks: ["basic_interior"]
},
    {
  id: "interior_electronics",
  name: "Basic Interior Electronics",
  branch: "Interior & Equipment",
  description: "Develop basic electrical wiring, switches and electronic controls for cabin equipment.",
  cost: 350000,
  months: 4,
  requires: ["interior_basics"],
  unlocks: ["interior_electronics"]
},

    // UPHOLSTERY & MATERIALS
{
  id: "improved_fabrics",
  name: "Improved Cloth Fabrics",
  branch: "Interior & Equipment",
  description: "Develop more durable and comfortable cloth upholstery.",
  cost: 45000,
  months: 2,
  requires: ["interior_basics"],
  unlocks: ["improved_cloth"]
},
{
  id: "synthetic_upholstery",
  name: "Synthetic Upholstery",
  branch: "Interior & Equipment",
  description: "Develop durable synthetic interior fabrics.",
  cost: 120000,
  months: 3,
  requires: ["improved_fabrics"],
  unlocks: ["synthetic_fabric"]
},
{
  id: "premium_fabrics",
  name: "Premium Fabric Upholstery",
  branch: "Interior & Equipment",
  description: "Develop higher-quality fabrics and stitching.",
  cost: 280000,
  months: 4,
  requires: ["improved_fabrics"],
  unlocks: ["premium_fabric"]
},
{
  id: "velour_upholstery",
  name: "Velour Upholstery",
  branch: "Interior & Equipment",
  description: "Develop soft velour upholstery for more comfortable cabins.",
  cost: 180000,
  months: 3,
  requires: ["premium_fabrics"],
  unlocks: ["velour"]
},
{
  id: "vinyl_upholstery",
  name: "Vinyl Upholstery",
  branch: "Interior & Equipment",
  description: "Develop durable and easy-to-clean vinyl interiors.",
  cost: 95000,
  months: 2,
  requires: ["synthetic_upholstery"],
  unlocks: ["vinyl"]
},
{
  id: "leather_craft",
  name: "Leather Craftsmanship",
  branch: "Interior & Equipment",
  description: "Develop leather selection, treatment and upholstery techniques.",
  cost: 650000,
  months: 6,
  requires: ["premium_fabrics"],
  unlocks: ["leather_upholstery"]
},
{
  id: "premium_leather",
  name: "Premium Leather",
  branch: "Interior & Equipment",
  description: "Develop higher-grade leather finishes and advanced stitching.",
  cost: 1400000,
  months: 9,
  requires: ["leather_craft"],
  unlocks: ["premium_leather"]
},
{
  id: "advanced_interior_materials",
  name: "Advanced Interior Materials",
  branch: "Interior & Equipment",
  description: "Develop advanced composites and refined interior surfaces.",
  cost: 4200000,
  months: 15,
  requires: ["premium_leather"],
  unlocks: ["advanced_interior_materials"]
},
{
  id: "sustainable_materials",
  name: "Sustainable Interior Materials",
  branch: "Interior & Equipment",
  description: "Develop recycled and environmentally improved cabin materials.",
  cost: 6500000,
  months: 18,
  requires: ["advanced_interior_materials"],
  unlocks: ["sustainable_interiors"]
},
{
  id: "smart_interior_materials",
  name: "Smart Interior Materials",
  branch: "Interior & Equipment",
  description: "Research adaptive surfaces and materials with responsive properties.",
  cost: 18000000,
  months: 30,
  requires: ["sustainable_materials"],
  unlocks: ["smart_interiors"]
},

// SEATS & COMFORT

{
  id: "seat_engineering",
  name: "Improved Seat Construction",
  branch: "Interior & Equipment",
  description: "Improve seat cushioning, construction and passenger comfort.",
  cost: 75000,
  months: 2,
  requires: ["interior_basics"],
  unlocks: ["improved_seats"]
},
{
  id: "adjustable_seats",
  name: "Adjustable Seats",
  branch: "Interior & Equipment",
  description: "Develop adjustable front seats and reclining mechanisms.",
  cost: 160000,
  months: 3,
  requires: ["seat_engineering"],
  unlocks: ["adjustable_seats"]
},
{
  id: "lumbar_support",
  name: "Lumbar Support",
  branch: "Interior & Equipment",
  description: "Improve seating ergonomics with adjustable lumbar support.",
  cost: 350000,
  months: 4,
  requires: ["adjustable_seats"],
  unlocks: ["lumbar_support"]
},
{
  id: "heated_seats",
  name: "Heated Seats",
  branch: "Interior & Equipment",
  description: "Develop electrically heated seating systems.",
  cost: 750000,
  months: 5,
  requires: ["adjustable_seats", "interior_electronics"],
  unlocks: ["heated_seats"]
},
{
  id: "powered_seats",
  name: "Powered Seat Adjustment",
  branch: "Interior & Equipment",
  description: "Develop electrically controlled seat adjustment mechanisms.",
  cost: 950000,
  months: 6,
  requires: ["adjustable_seats", "interior_electronics"],
  unlocks: ["powered_seats"]
},
{
  id: "memory_seats",
  name: "Memory Seat Systems",
  branch: "Interior & Equipment",
  description: "Store and recall personalized seating positions.",
  cost: 1800000,
  months: 8,
  requires: ["powered_seats"],
  unlocks: ["memory_seats"]
},
{
  id: "ventilated_seats",
  name: "Ventilated Seats",
  branch: "Interior & Equipment",
  description: "Develop active seat ventilation systems.",
  cost: 2400000,
  months: 10,
  requires: ["powered_seats", "air_conditioning"],
  unlocks: ["ventilated_seats"]
},
{
  id: "massage_seats",
  name: "Massage Seating",
  branch: "Interior & Equipment",
  description: "Develop advanced comfort seating with inetegrated massage functions.",
  cost: 5500000,
  months: 15,
  requires: ["memory_seats", "ventilated_seats"],
  unlocks: ["massage_seats"]
},
{
  id: "adaptive_seating",
  name: "Adaptive Seating Systems",
  branch: "Interior & Equipment",
  description: "Research seating that automatically adjusts to occupants.",
  cost: 14000000,
  months: 24,
  requires: ["massage_seats", "smart_interior_materials"],
  unlocks: ["adaptive_seating"]
},

// CLIMATE & CABIN ENVIRONMENT

{
  id: "improved_heating",
  name: "Improved Heating Systems",
  branch: "Interior & Equipment",
  description: "Improve cabin heating efficiency and distribution.",
  cost: 85000,
  months: 2,
  requires: ["interior_basics"],
  unlocks: ["improved_heating"]
},
{
  id: "air_conditioning",
  name: "Air Conditioning",
  branch: "Interior & Equipment",
  description: "Develop integrated air conditioning systems.",
  cost: 550000,
  months: 5,
  requires: ["improved_heating"],
  unlocks: ["air_conditioning"]
},
{
  id: "climate_control",
  name: "Automatic Climate Control",
  branch: "Interior & Equipment",
  description: "Automatically regulate cabin temperature.",
  cost: 1400000,
  months: 8,
  requires: ["air_conditioning", "interior_electronics"],
  unlocks: ["automatic_climate"]
},
{
  id: "multi_zone_climate",
  name: "Multi-Zone Climate Control",
  branch: "Interior & Equipment",
  description: "Allow separate temperature settings for different cabin areas.",
  cost: 3200000,
  months: 12,
  requires: ["climate_control"],
  unlocks: ["multi_zone_climate"]
},
{
  id: "cabin_filtration",
  name: "Advanced Cabin Filtration",
  branch: "Interior & Equipment",
  description: "Improve cabin air filtration and particle removal.",
  cost: 4500000,
  months: 14,
  requires: ["air_conditioning"],
  unlocks: ["cabin_filtration"]
},
{
  id: "intelligent_climate",
  name: "Intelligent Climate Management",
  branch: "Interior & Equipment",
  description: "Develop automatic cabin environment optimization.",
  cost: 11000000,
  months: 22,
  requires: ["multi_zone_climate", "cabin_filtration"],
  unlocks: ["intelligent_climate"]
},

// INTERIOR DESIGN & REFINEMENT

{
  id: "improved_dashboard",
  name: "Improved Dashboard Construction",
  branch: "Interior & Equipment",
  description: "Improve dashboard design, construction and finish quality.",
  cost: 110000,
  months: 3,
  requires: ["interior_basics"],
  unlocks: ["improved_dashboard"]
},
{
  id: "wood_trim",
  name: "Wood Interior Trim",
  branch: "Interior & Equipment",
  description: "Introduce real wood trim and refined cabin finishes.",
  cost: 450000,
  months: 4,
  requires: ["improved_dashboard"],
  unlocks: ["wood_trim"]
},
{
  id: "metal_finishes",
  name: "Metal Interior Finishes",
  branch: "Interior & Equipment",
  description: "Develop brushed metal and precision-finished interior details.",
  cost: 850000,
  months: 6,
  requires: ["improved_dashboard"],
  unlocks: ["metal_finishes"]
},
{
  id: "soft_touch",
  name: "Soft-Touch Surfaces",
  branch: "Interior & Equipment",
  description: "Develop refined soft-touch dashboard and door materials.",
  cost: 1200000,
  months: 7,
  requires: ["improved_dashboard"],
  unlocks: ["soft_touch"]
},
{
  id: "cabin_insulation",
  name: "Advanced Cabin Insulation",
  branch: "Interior & Equipment",
  description: "Reduce road noise, vibration and unwanted cabin sound.",
  cost: 1100000,
  months: 6,
  requires: ["improved_dashboard"],
  unlocks: ["sound_insulation"]
},
{
  id: "ambient_lighting",
  name: "Ambient Interior Lighting",
  branch: "Interior & Equipment",
  description: "Develop integrated adjustable cabin lighting.",
  cost: 1900000,
  months: 8,
  requires: ["interior_electronics"],
  unlocks: ["ambient_lighting"]
},
{
  id: "noise_cancellation",
  name: "Active Noise Cancellation",
  branch: "Interior & Equipment",
  description: "Use electronic systems to reduce unwanted cabin noise.",
  cost: 7500000,
  months: 16,
  requires: ["cabin_insulation", "interior_electronics"],
  unlocks: ["active_noise_cancellation"]
},
{
  id: "luxury_cabin",
  name: "Luxury Cabin Engineering",
  branch: "Interior & Equipment",
  description: "Integrate advanced materials, comfort and refinement into luxury interiors.",
  cost: 12500000,
  months: 24,
  requires: ["premium_leather", "cabin_insulation", "wood_trim", "ambient_lighting"],
  unlocks: ["luxury_interior"]
},

// ELECTRONICS & ENTERTAINMENT

{
  id: "improved_radio",
  name: "Improved Radio Systems",
  branch: "Interior & Equipment",
  description: "Develop improved radio receivers and cabin audio equipment.",
  cost: 95000,
  months: 2,
  requires: ["interior_basics"],
  unlocks: ["improved_radio"]
},
{
  id: "cassette_audio",
  name: "Cassette Audio Systems",
  branch: "Interior & Equipment",
  description: "Introduce integrated cassette playback systems.",
  cost: 180000,
  months: 3,
  requires: ["improved_radio"],
  unlocks: ["cassette_audio"]
},
{
  id: "premium_audio",
  name: "Premium Audio Systems",
  branch: "Interior & Equipment",
  description: "Develop improved speakers, amplifiers and sound quality.",
  cost: 1100000,
  months: 6,
  requires: ["improved_radio"],
  unlocks: ["premium_audio"]
},
{
  id: "cd_audio",
  name: "CD Audio Systems",
  branch: "Interior & Equipment",
  description: "Develop integrated compact disc audio systems.",
  cost: 750000,
  months: 5,
  requires: ["cassette_audio", "premium_audio"],
  unlocks: ["cd_audio"]
},
{
  id: "trip_computer",
  name: "Onboard Trip Computer",
  branch: "Interior & Equipment",
  description: "Display fuel economy, distance and vehicle information.",
  cost: 1400000,
  months: 7,
  requires: ["interior_electronics"],
  unlocks: ["trip_computer"]
},
{
  id: "digital_displays",
  name: "Digital Instrument Displays",
  branch: "Interior & Equipment",
  description: "Develop electronic instrument clusters and digital gauges.",
  cost: 3500000,
  months: 12,
  requires: ["trip_computer"],
  unlocks: ["digital_displays"]
},
{
  id: "navigation",
  name: "Navigation Systems",
  branch: "Interior & Equipment",
  description: "Develop integrated electronic navigation systems.",
  cost: 4200000,
  months: 14,
  requires: ["digital_displays"],
  unlocks: ["navigation"]
},
{
  id: "touchscreen",
  name: "Touchscreen Infotainment",
  branch: "Interior & Equipment",
  description: "Develop integrated touchscreen controls and media systems.",
  cost: 6500000,
  months: 18,
  requires: ["digital_displays", "navigation"],
  unlocks: ["touchscreen"]
},
{
  id: "smartphone_integration",
  name: "Smartphone Integration",
  branch: "Interior & Equipment",
  description: "Connect personal devices with vehicle infotainment systems.",
  cost: 4500000,
  months: 12,
  requires: ["touchscreen"],
  unlocks: ["smartphone_integration"]
},
{
  id: "voice_interfaces",
  name: "Voice-Controlled Interfaces",
  branch: "Interior & Equipment",
  description: "Develop voice-operated cabin controls and information systems.",
  cost: 8500000,
  months: 20,
  requires: ["touchscreen"],
  unlocks: ["voice_control"]
},
{
  id: "digital_cockpit",
  name: "Advanced Digital Cockpit",
  branch: "Interior & Equipment",
  description: "Integrate displays, vehicle information and infotainment into a unified interface.",
  cost: 15000000,
  months: 24,
  requires: ["smartphone_integration", "voice_interfaces"],
  unlocks: ["digital_cockpit"]
},
{
  id: "augmented_displays",
  name: "Augmented-Reality Displays",
  branch: "Interior & Equipment",
  description: "Research augmented information projected into the driver's field of view.",
  cost: 28000000,
  months: 36,
  requires: ["digital_cockpit"],
  unlocks: ["augmented_displays"]
},
{
  id: "ai_cabin",
  name: "AI Cabin Assistant",
  branch: "Interior & Equipment",
  description: "Develop intelligent cabin assistance and personalized interfaces.",
  cost: 42000000,
  months: 48,
  requires: ["digital_cockpit", "voice_interfaces"],
  unlocks: ["ai_cabin"]
},

// CONVENIENCE & LUXURY EQUIPMENT

{
  id: "electric_windows",
  name: "Electric Windows",
  branch: "Interior & Equipment",
  description: "Develop electrically operated window systems.",
  cost: 180000,
  months: 3,
  requires: ["interior_electronics"],
  unlocks: ["electric_windows"]
},
{
  id: "central_locking",
  name: "Central Locking",
  branch: "Interior & Equipment",
  description: "Develop centralized door locking systems.",
  cost: 220000,
  months: 3,
  requires: ["interior_electronics"],
  unlocks: ["central_locking"]
},
{
  id: "electric_mirrors",
  name: "Electric Mirror Adjustment",
  branch: "Interior & Equipment",
  description: "Develop electrically adjustable exterior mirrors.",
  cost: 260000,
  months: 3,
  requires: ["interior_electronics"],
  unlocks: ["electric_mirrors"]
},
{
  id: "cruise_control",
  name: "Cruise Control",
  branch: "Interior & Equipment",
  description: "Develop automatic vehicle speed maintenance.",
  cost: 650000,
  months: 5,
  requires: ["interior_electronics"],
  unlocks: ["cruise_control"]
},
{
  id: "automatic_lights",
  name: "Automatic Lighting Controls",
  branch: "Interior & Equipment",
  description: "Develop automatic headlight and lighting controls.",
  cost: 950000,
  months: 6,
  requires: ["interior_electronics"],
  unlocks: ["automatic_lights"]
},
{
  id: "keyless_entry",
  name: "Keyless Entry",
  branch: "Interior & Equipment",
  description: "Develop remote and proximity-based vehicle access.",
  cost: 2400000,
  months: 10,
  requires: ["central_locking"],
  unlocks: ["keyless_entry"]
},
{
  id: "push_button_start",
  name: "Push-Button Start",
  branch: "Interior & Equipment",
  description: "Develop electronic engine starting and key recognition.",
  cost: 3200000,
  months: 12,
  requires: ["keyless_entry"],
  unlocks: ["push_button_start"]
},
{
  id: "power_tailgate",
  name: "Powered Tailgate",
  branch: "Interior & Equipment",
  description: "Develop electrically operated rear access systems.",
  cost: 2800000,
  months: 10,
  requires: ["interior_electronics"],
  unlocks: ["power_tailgate"]
},
{
  id: "rear_entertainment",
  name: "Rear-Seat Entertainment",
  branch: "Interior & Equipment",
  description: "Develop integrated entertainment systems for rear passengers.",
  cost: 6500000,
  months: 16,
  requires: ["digital_displays", "premium_audio"],
  unlocks: ["rear_entertainment"]
},
{
  id: "executive_rear_seats",
  name: "Executive Rear-Seat Package",
  branch: "Interior & Equipment",
  description: "Develop premium rear seating, controls and passenger amenities.",
  cost: 9500000,
  months: 20,
  requires: ["powered_seats", "premium_leather", "rear_entertainment"],
  unlocks: ["executive_rear_seats"]
},
{
  id: "cabin_personalization",
  name: "Advanced Cabin Personalization",
  branch: "Interior & Equipment",
  description: "Allow extensive customization of cabin settings, lighting and comfort.",
  cost: 22000000,
  months: 30,
  requires: ["digital_cockpit", "luxury_cabin"],
  unlocks: ["cabin_personalization"]
}
  ,

  


  // CYLINDER CONFIGURATIONS

  {
    id: "cylinder_2",
    name: "Twin-Cylinder Engineering",
    branch: "Cylinder Configurations",
    description: "Develop engines using two cylinders.",
    cost: 250000,
    months: 3,
    requires: ["basic_i3"],
    unlocks: "2-cylinder engine designs"
  },
  {
    id: "cylinder_4",
    name: "Four-Cylinder Engineering",
    branch: "Cylinder Configurations",
    description: "Develop four-cylinder engine designs.",
    cost: 450000,
    months: 4,
    requires: ["basic_i3"],
    unlocks: "4-cylinder engine designs"
  },
  {
    id: "cylinder_5",
    name: "Five-Cylinder Engineering",
    branch: "Cylinder Configurations",
    description: "Develop five-cylinder engine designs.",
    cost: 850000,
    months: 6,
    requires: ["cylinder_4"],
    unlocks: "5-cylinder engine designs"
  },
  {
    id: "cylinder_6",
    name: "Six-Cylinder Engineering",
    branch: "Cylinder Configurations",
    description: "Develop six-cylinder engine designs.",
    cost: 1100000,
    months: 8,
    requires: ["cylinder_4"],
    unlocks: "6-cylinder engine designs"
  },
  {
    id: "cylinder_8",
    name: "Eight-Cylinder Engineering",
    branch: "Cylinder Configurations",
    description: "Develop eight-cylinder engine designs.",
    cost: 1800000,
    months: 12,
    requires: ["cylinder_6"],
    unlocks: "8-cylinder engine designs"
  },
  {
    id: "cylinder_10",
    name: "Ten-Cylinder Engineering",
    branch: "Cylinder Configurations",
    description: "Develop ten-cylinder engine designs.",
    cost: 3500000,
    months: 18,
    requires: ["cylinder_8"],
    unlocks: "10-cylinder engine designs"
  },
  {
    id: "cylinder_12",
    name: "Twelve-Cylinder Engineering",
    branch: "Cylinder Configurations",
    description: "Develop twelve-cylinder engine designs.",
    cost: 5000000,
    months: 24,
    requires: ["cylinder_10"],
    unlocks: "12-cylinder engine designs"
  },
  {
    id: "cylinder_16",
    name: "Sixteen-Cylinder Engineering",
    branch: "Cylinder Configurations",
    description: "Develop sixteen-cylinder engine designs.",
    cost: 8500000,
    months: 36,
    requires: ["cylinder_12"],
    unlocks: "16-cylinder engine designs"
  },

  // ENGINE ARCHITECTURES — FIRST GROUP

  {
    id: "inline_architecture",
    name: "Inline Engine Architecture",
    branch: "Engine Architecture",
    description: "Develop engines with cylinders arranged in a single straight bank.",
    cost: 150000,
    months: 3,
    requires: ["basic_i3"],
    unlocks: "Inline engine layouts"
  },
  {
    id: "flat_architecture",
    name: "Flat / Boxer Architecture",
    branch: "Engine Architecture",
    description: "Develop horizontally opposed engine layouts.",
    cost: 1800000,
    months: 8,
    requires: ["cylinder_4"],
    unlocks: "Flat and boxer engine layouts"
  },
  {
    id: "v_architecture",
    name: "V Engine Architecture",
    branch: "Engine Architecture",
    description: "Develop engines with cylinders arranged in multiple angled banks.",
    cost: 2200000,
    months: 10,
    requires: ["cylinder_4"],
    unlocks: "V-shaped engine layouts"
  },
  {
    id: "rotary_architecture",
    name: "Rotary Engine Architecture",
    branch: "Engine Architecture",
    description: "Develop rotary combustion engine designs.",
    cost: 1500000,
    months: 12,
    requires: ["basic_i3"],
    unlocks: "Rotary engine designs"
  },
  {
    id: "radial_architecture",
    name: "Radial Engine Architecture",
    branch: "Engine Architecture",
    description: "Develop engines with cylinders arranged around a central crankshaft.",
    cost: 1200000,
    months: 16,
    requires: ["cylinder_5"],
    unlocks: "Radial engine designs"
  },
  {
    id: "opposed_piston",
    name: "Opposed-Piston Architecture",
    branch: "Engine Architecture",
    description: "Research an alternative piston arrangement.",
    cost: 3000000,
    months: 24,
    requires: ["cylinder_4"],
    unlocks: "Opposed-piston engine designs"
  },
  {
    id: "w_architecture",
    name: "W Engine Architecture",
    branch: "Engine Architecture",
    description: "Develop complex multi-bank engine layouts.",
    cost: 8500000,
    months: 30,
    requires: ["v_architecture", "cylinder_8"],
    unlocks: "W-shaped engine layouts"
  },
  {
    id: "u_architecture",
    name: "U Engine Architecture",
    branch: "Engine Architecture",
    description: "Explore paired-bank experimental engine layouts.",
    cost: 6500000,
    months: 24,
    requires: ["v_architecture", "cylinder_8"],
    unlocks: "U-shaped experimental engines"
  },
  {
    id: "h_architecture",
    name: "H Engine Architecture",
    branch: "Engine Architecture",
    description: "Explore horizontally arranged multi-bank engines.",
    cost: 9500000,
    months: 36,
    requires: ["flat_architecture", "v_architecture"],
    unlocks: "H-shaped experimental engines"
  },
  {
    id: "x_architecture",
    name: "X Engine Architecture",
    branch: "Engine Architecture",
    description: "Research unusual intersecting multi-bank layouts.",
    cost: 15000000,
    months: 48,
    requires: ["w_architecture", "cylinder_12"],
    unlocks: "X-shaped experimental engines"
  },
  {
    id: "gas_turbine",
    name: "Gas Turbine Architecture",
    branch: "Engine Architecture",
    description: "Explore turbine-based vehicle propulsion.",
    cost: 18000000,
    months: 42,
    requires: ["advanced_materials", "electronics"],
    unlocks: "Gas turbine propulsion"
  },

  // ENGINE ARCHITECTURES — SECOND GROUP

  {
    id: "arch_inline",
    name: "Inline Engine Architecture",
    branch: "Engine Architecture",
    description: "Develop conventional inline cylinder arrangements.",
    cost: 0,
    months: 2,
    requires: ["basic_i3"],
    unlocks: "Inline engine designs"
  },
  {
    id: "arch_v",
    name: "V Engine Architecture",
    branch: "Engine Architecture",
    description: "Develop engines with cylinders arranged in V formations.",
    cost: 2200000,
    months: 10,
    requires: ["cylinder_4"],
    unlocks: "V-shaped engines"
  },
  {
    id: "arch_flat",
    name: "Flat / Boxer Architecture",
    branch: "Engine Architecture",
    description: "Develop horizontally opposed engine arrangements.",
    cost: 1800000,
    months: 9,
    requires: ["cylinder_4"],
    unlocks: "Flat and boxer engines"
  },
  {
    id: "arch_w",
    name: "W Engine Architecture",
    branch: "Engine Architecture",
    description: "Research complex multi-bank engine arrangements.",
    cost: 8500000,
    months: 30,
    requires: ["arch_v", "cylinder_8"],
    unlocks: "W-shaped engines"
  },
  {
    id: "arch_u",
    name: "U Engine Architecture",
    branch: "Engine Architecture",
    description: "Research paired multi-bank experimental layouts.",
    cost: 6500000,
    months: 24,
    requires: ["arch_v", "cylinder_8"],
    unlocks: "U-shaped experimental engines"
  },
  {
    id: "arch_x",
    name: "X Engine Architecture",
    branch: "Engine Architecture",
    description: "Explore unusual intersecting multi-bank arrangements.",
    cost: 15000000,
    months: 48,
    requires: ["arch_w", "cylinder_12"],
    unlocks: "X-shaped experimental engines"
  },
  {
    id: "arch_h",
    name: "H Engine Architecture",
    branch: "Engine Architecture",
    description: "Develop complex horizontally arranged multi-bank engines.",
    cost: 9500000,
    months: 36,
    requires: ["arch_flat", "arch_v"],
    unlocks: "H-shaped experimental engines"
  },
  {
    id: "arch_rotary",
    name: "Rotary Engine Architecture",
    branch: "Engine Architecture",
    description: "Research rotary combustion engine designs.",
    cost: 1500000,
    months: 12,
    requires: ["basic_i3"],
    unlocks: "Rotary engine designs"
  },
  {
    id: "arch_radial",
    name: "Radial Engine Architecture",
    branch: "Engine Architecture",
    description: "Develop radial cylinder arrangements.",
    cost: 1200000,
    months: 16,
    requires: ["cylinder_5"],
    unlocks: "Radial engines"
  },
  {
    id: "arch_opposed",
    name: "Opposed-Piston Architecture",
    branch: "Engine Architecture",
    description: "Research engines using opposing pistons.",
    cost: 3000000,
    months: 24,
    requires: ["cylinder_4"],
    unlocks: "Opposed-piston engines"
  },
  {
    id: "arch_turbine",
    name: "Gas Turbine Architecture",
    branch: "Engine Architecture",
    description: "Explore turbine-based vehicle propulsion.",
    cost: 18000000,
    months: 42,
    requires: ["advanced_materials", "electronics"],
    unlocks: "Gas turbine propulsion"
  },

  // COOLING SYSTEMS

  {
    id: "cooling_air",
    name: "Air-Cooling Engineering",
    branch: "Cooling Systems",
    description: "Develop air-cooled combustion engine designs.",
    cost: 350000,
    months: 6,
    requires: ["basic_i3"],
    unlocks: "Air-cooled engines"
  },
  {
    id: "cooling_oil",
    name: "Advanced Oil Cooling",
    branch: "Cooling Systems",
    description: "Develop dedicated oil cooling systems.",
    cost: 650000,
    months: 8,
    requires: ["cooling_air"],
    unlocks: "Advanced oil cooling"
  },
  {
    id: "cooling_hybrid",
    name: "Combined Cooling Systems",
    branch: "Cooling Systems",
    description: "Develop combined air, oil and liquid cooling arrangements.",
    cost: 1800000,
    months: 16,
    requires: ["cooling_air", "cooling_oil"],
    unlocks: "Combined cooling systems"
  },
  {
    id: "cooling_advanced",
    name: "Advanced Thermal Management",
    branch: "Cooling Systems",
    description: "Improve temperature management in demanding engines.",
    cost: 4500000,
    months: 30,
    requires: ["cooling_hybrid", "electronics"],
    unlocks: "Advanced engine thermal management"
  },

  // ENGINE CONSTRUCTION

  {
    id: "head_ohv",
    name: "Basic Valve Engineering",
    branch: "Cylinder Heads",
    description: "Develop basic overhead-valve engine designs.",
    cost: 0,
    months: 2,
    requires: ["basic_i3"],
    unlocks: "Basic OHV cylinder heads"
  },
  {
    id: "block_iron",
    name: "Cast Iron Engine Construction",
    branch: "Materials",
    description: "Develop conventional cast iron engine blocks.",
    cost: 0,
    months: 2,
    requires: ["basic_i3"],
    unlocks: "Cast iron engine blocks"
  },
  {
    id: "fuel_carb",
    name: "Carburettor Engineering",
    branch: "Fuel Systems",
    description: "Develop different carburettor-based fuel delivery systems.",
    cost: 0,
    months: 2,
    requires: ["basic_i3"],
    unlocks: "Carburettor systems"
  },
  {
    id: "induction_na",
    name: "Naturally Aspirated Engineering",
    branch: "Induction",
    description: "Develop naturally aspirated engine configurations.",
    cost: 0,
    months: 2,
    requires: ["basic_i3"],
    unlocks: "Naturally aspirated engines"
  },

  // DISPLACEMENT

  {
    id: "small_displacement",
    name: "Expanded Small-Engine Engineering",
    branch: "Displacement",
    description: "Improve cylinder dimensions and basic engine sizing.",
    cost: 250000,
    months: 2,
    requires: ["basic_i3"],
    unlocks: "Engine displacement up to 1.5L"
  },
  {
    id: "medium_displacement",
    name: "Medium Displacement Engineering",
    branch: "Displacement",
    description: "Develop larger cylinder bores and longer strokes.",
    cost: 650000,
    months: 3,
    requires: ["small_displacement", "cylinder_4"],
    unlocks: "Engine displacement up to 2.5L"
  },
  {
    id: "large_displacement",
    name: "Large Displacement Engineering",
    branch: "Displacement",
    description: "Develop larger engines with more demanding construction.",
    cost: 1600000,
    months: 5,
    requires: ["medium_displacement"],
    unlocks: "Engine displacement up to 4.5L"
  },
  {
    id: "huge_displacement",
    name: "High Displacement Engineering",
    branch: "Displacement",
    description: "Advanced engineering for large-capacity engines.",
    cost: 3500000,
    months: 7,
    requires: ["large_displacement"],
    unlocks: "Engine displacement up to 8.5L"
  },

  // FUEL SYSTEMS

  {
    id: "mechanical_injection",
    name: "Mechanical Fuel Injection",
    branch: "Fuel Systems",
    description: "Develop more controlled fuel delivery than basic carburettors.",
    cost: 1200000,
    months: 3,
    requires: ["basic_i3"],
    unlocks: "Mechanical fuel injection"
  },
  {
    id: "multi_point",
    name: "Multi-Point Fuel Injection",
    branch: "Fuel Systems",
    description: "Improve fuel metering with individual injector delivery.",
    cost: 2800000,
    months: 4,
    requires: ["mechanical_injection"],
    unlocks: "Multi-point fuel injection"
  },
  {
    id: "direct_injection",
    name: "Direct Fuel Injection",
    branch: "Fuel Systems",
    description: "Develop advanced fuel delivery directly into the combustion chamber.",
    cost: 6500000,
    months: 7,
    requires: ["multi_point"],
    unlocks: "Direct fuel injection"
  },

  // INDUCTION

  {
    id: "turbo",
    name: "Turbocharging",
    branch: "Induction",
    description: "Unlock turbocharged engine development.",
    cost: 3500000,
    months: 4,
    requires: ["mechanical_injection"],
    unlocks: "Turbocharged engines"
  },
  {
    id: "supercharger",
    name: "Supercharger Engineering",
    branch: "Induction",
    description: "Develop mechanically driven forced-induction systems.",
    cost: 2800000,
    months: 4,
    requires: ["mechanical_injection"],
    unlocks: "Supercharged engines"
  },
  {
    id: "twin_turbo",
    name: "Twin-Turbo Systems",
    branch: "Induction",
    description: "Research more advanced multi-turbo arrangements.",
    cost: 7500000,
    months: 6,
    requires: ["turbo", "multi_point"],
    unlocks: "Twin-turbocharged engines"
  },

  // CYLINDER HEADS

  {
    id: "sohc",
    name: "Single Overhead Camshaft",
    branch: "Cylinder Heads",
    description: "Develop overhead-cam cylinder-head construction.",
    cost: 850000,
    months: 3,
    requires: ["cylinder_4"],
    unlocks: "SOHC cylinder heads"
  },
  {
    id: "dohc",
    name: "Double Overhead Camshaft",
    branch: "Cylinder Heads",
    description: "Develop more advanced dual-cam cylinder heads.",
    cost: 2500000,
    months: 5,
    requires: ["sohc"],
    unlocks: "DOHC cylinder heads"
  },
  {
    id: "four_valve",
    name: "Four-Valve Cylinder Heads",
    branch: "Cylinder Heads",
    description: "Unlock four-valve-per-cylinder configurations.",
    cost: 4500000,
    months: 6,
    requires: ["dohc"],
    unlocks: "Four-valve cylinder heads"
  },

  // MATERIALS

  {
    id: "aluminium",
    name: "Aluminium Engine Blocks",
    branch: "Materials",
    description: "Develop lighter engine-block construction.",
    cost: 750000,
    months: 3,
    requires: ["small_displacement"],
    unlocks: "Aluminium engine blocks"
  },
  {
    id: "alloy",
    name: "Advanced Engine Alloys",
    branch: "Materials",
    description: "Research improved alloys for demanding engine applications.",
    cost: 2200000,
    months: 5,
    requires: ["aluminium", "large_displacement"],
    unlocks: "Advanced engine alloys"
  },

  // TRANSMISSIONS

  {
    id: "five_speed",
    name: "Five-Speed Manual Transmission",
    branch: "Transmissions",
    description: "Develop a wider-ratio manual gearbox.",
    cost: 650000,
    months: 2,
    requires: ["basic_i3"],
    unlocks: "Five-speed manual gearbox"
  },
  {
    id: "automatic",
    name: "Automatic Transmission",
    branch: "Transmissions",
    description: "Develop basic automatic transmission technology.",
    cost: 2500000,
    months: 4,
    requires: ["five_speed"],
    unlocks: "Automatic transmission"
  },
  {
    id: "six_speed",
    name: "Six-Speed Manual Transmission",
    branch: "Transmissions",
    description: "Develop a more closely spaced manual gearbox.",
    cost: 4500000,
    months: 5,
    requires: ["five_speed", "dohc"],
    unlocks: "Six-speed manual gearbox"
  },

  // CHASSIS & SUSPENSION

  {
    id: "monocoque",
    name: "Monocoque Construction",
    branch: "Chassis & Suspension",
    description: "Develop integrated body and structural platforms.",
    cost: 4500000,
    months: 18,
    requires: ["precision", "sedan"],
    unlocks: "Monocoque vehicle platforms"
  },
  {
    id: "adaptive_suspension",
    name: "Adaptive Suspension",
    branch: "Chassis & Suspension",
    description: "Develop electronically adjustable suspension systems.",
    cost: 6500000,
    months: 30,
    requires: ["suspension", "monocoque"],
    unlocks: "Adaptive suspension"
  },
  {
    id: "active_steering",
    name: "Active Steering",
    branch: "Chassis & Suspension",
    description: "Research steering systems that adapt to driving conditions.",
    cost: 9500000,
    months: 36,
    requires: ["adaptive_suspension"],
    unlocks: "Active steering"
  },
  {
    id: "carbon_chassis",
    name: "Carbon Composite Chassis",
    branch: "Chassis & Suspension",
    description: "Develop extremely lightweight structural platforms.",
    cost: 18000000,
    months: 60,
    requires: ["monocoque", "composites"],
    unlocks: "Carbon composite chassis"
  },

  // AERODYNAMICS

  {
    id: "wind_tunnel",
    name: "Wind Tunnel Research",
    branch: "Aerodynamics",
    description: "Build the knowledge needed to test vehicle airflow.",
    cost: 3500000,
    months: 24,
    requires: ["precision"],
    unlocks: "Wind tunnel development"
  },
  {
    id: "active_aero",
    name: "Active Aerodynamics",
    branch: "Aerodynamics",
    description: "Develop adjustable aerodynamic components.",
    cost: 6500000,
    months: 36,
    requires: ["wind_tunnel"],
    unlocks: "Active aerodynamic systems"
  },
  {
    id: "ground_effect",
    name: "Ground Effect Engineering",
    branch: "Aerodynamics",
    description: "Research underbody airflow and ground-effect vehicle designs.",
    cost: 9500000,
    months: 48,
    requires: ["active_aero"],
    unlocks: "Ground-effect aerodynamics"
  },
  {
    id: "adaptive_body",
    name: "Adaptive Bodywork",
    branch: "Aerodynamics",
    description: "Develop body panels that can change aerodynamic configuration.",
    cost: 18000000,
    months: 60,
    requires: ["ground_effect", "electronics"],
    unlocks: "Adaptive aerodynamic bodywork"
  },

  // ELECTRONICS & COMPUTING

  {
    id: "electronic_ignition",
    name: "Electronic Ignition",
    branch: "Electronics & Computing",
    description: "Replace basic mechanical ignition control with electronic systems.",
    cost: 1500000,
    months: 14,
    requires: ["mechanical_injection"],
    unlocks: "Electronic ignition"
  },
  {
    id: "electronics",
    name: "Automotive Electronics",
    branch: "Electronics & Computing",
    description: "Develop electronic control systems for vehicle functions.",
    cost: 3500000,
    months: 26,
    requires: ["electronic_ignition"],
    unlocks: "Automotive electronic systems"
  },
  {
    id: "ecu",
    name: "Engine Control Units",
    branch: "Electronics & Computing",
    description: "Develop programmable engine management computers.",
    cost: 6500000,
    months: 32,
    requires: ["electronics", "direct_injection"],
    unlocks: "Programmable engine management"
  },
  {
    id: "vehicle_networks",
    name: "Vehicle Computer Networks",
    branch: "Electronics & Computing",
    description: "Connect vehicle systems through integrated computer networks.",
    cost: 12000000,
    months: 48,
    requires: ["ecu"],
    unlocks: "Integrated vehicle computer networks"
  },
  {
    id: "artificial_intelligence",
    name: "Automotive Artificial Intelligence",
    branch: "Electronics & Computing",
    description: "Research intelligent systems for vehicle operation and assistance.",
    cost: 35000000,
    months: 72,
    requires: ["vehicle_networks"],
    unlocks: "Automotive AI systems"
  },
  {
    id: "autonomous_driving",
    name: "Autonomous Vehicle Systems",
    branch: "Electronics & Computing",
    description: "Develop vehicles capable of navigating with limited human input.",
    cost: 55000000,
    months: 84,
    requires: ["artificial_intelligence"],
    unlocks: "Autonomous driving"
  },

  // ELECTRIC PROPULSION

  {
    id: "electric_motor",
    name: "Electric Motor Development",
    branch: "Electric Propulsion",
    description: "Develop electric traction motors for road vehicles.",
    cost: 3500000,
    months: 30,
    requires: ["electronics"],
    unlocks: "Electric vehicle motors"
  },
  {
    id: "advanced_batteries",
    name: "Advanced Battery Engineering",
    branch: "Electric Propulsion",
    description: "Improve energy density, durability and battery performance.",
    cost: 8500000,
    months: 42,
    requires: ["electric_motor"],
    unlocks: "Advanced battery systems"
  },
  {
    id: "hybrid_systems",
    name: "Hybrid Powertrain Engineering",
    branch: "Electric Propulsion",
    description: "Combine combustion engines and electric propulsion.",
    cost: 12000000,
    months: 48,
    requires: ["electric_motor", "ecu"],
    unlocks: "Hybrid powertrains"
  },
  {
    id: "solid_state",
    name: "Solid-State Batteries",
    branch: "Electric Propulsion",
    description: "Research next-generation solid electrolyte battery systems.",
    cost: 45000000,
    months: 84,
    requires: ["advanced_batteries", "advanced_materials"],
    unlocks: "Solid-state battery systems"
  },

  // ALTERNATIVE ENERGY

  {
    id: "hydrogen_combustion",
    name: "Hydrogen Combustion",
    branch: "Alternative Energy",
    description: "Research hydrogen as an alternative combustion-engine fuel.",
    cost: 12000000,
    months: 54,
    requires: ["direct_injection", "advanced_materials"],
    unlocks: "Hydrogen combustion engines"
  },
  {
    id: "fuel_cells",
    name: "Hydrogen Fuel Cells",
    branch: "Alternative Energy",
    description: "Develop systems that convert hydrogen into electrical energy.",
    cost: 22000000,
    months: 66,
    requires: ["electric_motor", "advanced_materials"],
    unlocks: "Hydrogen fuel-cell propulsion"
  },
  {
    id: "synthetic_fuels",
    name: "Synthetic Fuel Research",
    branch: "Alternative Energy",
    description: "Develop alternative liquid fuels for combustion engines.",
    cost: 18000000,
    months: 60,
    requires: ["fuel_cells"],
    unlocks: "Synthetic fuel technology"
  },

  // SAFETY SYSTEMS

  {
    id: "crumple_zones",
    name: "Crumple Zone Engineering",
    branch: "Safety Systems",
    description: "Develop structural systems designed to manage crash energy.",
    cost: 1500000,
    months: 14,
    requires: ["monocoque"],
    unlocks: "Advanced crash structures"
  },
  {
    id: "abs",
    name: "Anti-Lock Braking Systems",
    branch: "Safety Systems",
    description: "Develop braking systems that help prevent wheel lockup.",
    cost: 2800000,
    months: 22,
    requires: ["electronics"],
    unlocks: "ABS"
  },
  {
    id: "airbags",
    name: "Airbag Systems",
    branch: "Safety Systems",
    description: "Develop supplemental occupant protection systems.",
    cost: 4500000,
    months: 28,
    requires: ["crumple_zones", "electronics"],
    unlocks: "Airbag systems"
  },
  {
    id: "collision_avoidance",
    name: "Collision Avoidance Systems",
    branch: "Safety Systems",
    description: "Develop sensors and computers that identify potential hazards.",
    cost: 18000000,
    months: 54,
    requires: ["abs", "vehicle_networks"],
    unlocks: "Collision avoidance technology"
  },

  // FACTORY INFRASTRUCTURE

  {
    id: "machine_shop",
    name: "Industrial Machine Shop",
    branch: "Factory Infrastructure",
    description: "Develop a dedicated facility for precision component production.",
    cost: 1800000,
    months: 20,
    requires: ["precision"],
    unlocks: "Industrial machine shop"
  },
  {
    id: "engine_factory",
    name: "Dedicated Engine Factory",
    branch: "Factory Infrastructure",
    description: "Develop specialised facilities for engine manufacturing.",
    cost: 6500000,
    months: 36,
    requires: ["machine_shop", "automation"],
    unlocks: "Dedicated engine production facility"
  },
  {
    id: "robotic_assembly",
    name: "Robotic Assembly Systems",
    branch: "Factory Infrastructure",
    description: "Introduce industrial robots into vehicle assembly.",
    cost: 12000000,
    months: 54,
    requires: ["automation", "electronics"],
    unlocks: "Robotic vehicle assembly"
  },
  {
    id: "mega_factory",
    name: "Large-Scale Industrial Complex",
    branch: "Factory Infrastructure",
    description: "Develop a high-capacity integrated manufacturing complex.",
    cost: 35000000,
    months: 84,
    requires: ["engine_factory", "robotic_assembly"],
    unlocks: "Large-scale industrial complex"
  },

  // ADVANCED MATERIALS

  {
    id: "advanced_materials",
    name: "Advanced Materials Laboratory",
    branch: "Advanced Materials",
    description: "Establish research into high-performance industrial materials.",
    cost: 8500000,
    months: 48,
    requires: ["alloy", "aluminium"],
    unlocks: "Advanced materials research"
  },
  {
    id: "titanium",
    name: "Titanium Engineering",
    branch: "Advanced Materials",
    description: "Develop lightweight, high-strength titanium components.",
    cost: 12000000,
    months: 60,
    requires: ["advanced_materials"],
    unlocks: "Titanium components"
  },
  {
    id: "composites",
    name: "Carbon Composite Engineering",
    branch: "Advanced Materials",
    description: "Develop advanced carbon-fibre structural components.",
    cost: 18000000,
    months: 66,
    requires: ["advanced_materials"],
    unlocks: "Carbon composite construction"
  },
  {
    id: "smart_materials",
    name: "Smart Materials Research",
    branch: "Advanced Materials",
    description: "Explore materials that change properties in response to their environment.",
    cost: 45000000,
    months: 96,
    requires: ["titanium", "composites"],
    unlocks: "Experimental smart materials"
  },

  // EXPERIMENTAL TRANSPORTATION

  {
    id: "magnetic_systems",
    name: "Magnetic Propulsion Research",
    branch: "Experimental Transportation",
    description: "Investigate magnetic propulsion and contactless movement systems.",
    cost: 25000000,
    months: 96,
    requires: ["electric_motor", "advanced_materials"],
    unlocks: "Experimental magnetic propulsion"
  },
  {
    id: "maglev",
    name: "Magnetic Levitation Vehicles",
    branch: "Experimental Transportation",
    description: "Develop experimental vehicles that use magnetic levitation.",
    cost: 75000000,
    months: 120,
    requires: ["magnetic_systems", "smart_materials"],
    unlocks: "Magnetic levitation vehicle prototypes"
  },
  {
    id: "high_speed_transport",
    name: "High-Speed Ground Transportation",
    branch: "Experimental Transportation",
    description: "Research specialised high-speed transport platforms.",
    cost: 100000000,
    months: 132,
    requires: ["maglev", "artificial_intelligence"],
    unlocks: "High-speed experimental transport"
  },

  // AEROSPACE ENGINEERING

  {
    id: "rocket_propulsion",
    name: "Rocket Propulsion Research",
    branch: "Aerospace Engineering",
    description: "Establish an experimental aerospace propulsion programme.",
    cost: 35000000,
    months: 108,
    requires: ["advanced_materials", "electronics"],
    unlocks: "Experimental rocket propulsion research"
  },
  {
    id: "thermal_protection",
    name: "Advanced Thermal Protection",
    branch: "Aerospace Engineering",
    description: "Research materials and structures for extreme temperatures.",
    cost: 55000000,
    months: 120,
    requires: ["rocket_propulsion", "smart_materials"],
    unlocks: "Advanced thermal protection systems"
  },
  {
    id: "rocket_assisted",
    name: "Rocket-Assisted Transportation",
    branch: "Aerospace Engineering",
    description: "Investigate experimental rocket-assisted transport concepts.",
    cost: 100000000,
    months: 144,
    requires: ["rocket_propulsion", "thermal_protection"],
    unlocks: "Rocket-assisted experimental prototypes"
  },

  // VEHICLE ENGINEERING

  {
    id: "sedan",
    name: "Sedan Body Engineering",
    branch: "Vehicle Engineering",
    description: "Unlock conventional four-door sedan development.",
    cost: 0,
    months: 2,
    requires: ["basic_i3"],
    unlocks: "Sedan body style"
  },
  {
    id: "hatchback",
    name: "Hatchback Body Engineering",
    branch: "Vehicle Engineering",
    description: "Develop compact hatchback vehicle structures.",
    cost: 450000,
    months: 2,
    requires: ["sedan"],
    unlocks: "Hatchback body style"
  },
  {
    id: "coupe",
    name: "Coupe Body Engineering",
    branch: "Vehicle Engineering",
    description: "Unlock two-door coupe vehicle development.",
    cost: 850000,
    months: 3,
    requires: ["sedan"],
    unlocks: "Coupe body style"
  },
  {
    id: "suspension",
    name: "Advanced Suspension Engineering",
    branch: "Vehicle Engineering",
    description: "Improve vehicle handling and suspension development.",
    cost: 1200000,
    months: 4,
    requires: ["sedan"],
    unlocks: "Advanced suspension design"
  },

  // MANUFACTURING

  {
    id: "precision",
    name: "Precision Manufacturing",
    branch: "Manufacturing",
    description: "Improve manufacturing consistency and component quality.",
    cost: 650000,
    months: 3,
    requires: ["basic_i3"],
    unlocks: "Improved manufacturing quality"
  },
  {
    id: "automation",
    name: "Industrial Automation",
    branch: "Manufacturing",
    description: "Develop automated production processes.",
    cost: 3500000,
    months: 5,
    requires: ["precision"],
    unlocks: "Industrial production automation"
  }
];


window.branches = [
  // POWERTRAIN
  { name: "Cylinder Configurations", description: "Research different cylinder counts and arrangements.", icon: "20", department: "powertrain" },
  { name: "Cooling Systems", description: "Air, oil, liquid and advanced engine cooling.", icon: "21", department: "powertrain" },
  { name: "Engine Architecture", description: "Cylinder counts, layouts and engine construction.", icon: "01", department: "powertrain" },
  { name: "Displacement", description: "Cylinder dimensions, bore, stroke and engine capacity.", icon: "02", department: "powertrain" },
  { name: "Fuel Systems", description: "Fuel delivery, injection and combustion control.", icon: "03", department: "powertrain" },
  { name: "Induction", description: "Naturally aspirated and forced-induction engines.", icon: "04", department: "powertrain" },
  { name: "Cylinder Heads", description: "Camshafts, valves and cylinder-head design.", icon: "05", department: "powertrain" },
  { name: "Materials", description: "Engine construction materials and alloys.", icon: "06", department: "powertrain" },
  { name: "Transmissions", description: "Manual and automatic gearbox development.", icon: "07", department: "powertrain" },
  { name: "Electric Propulsion", description: "Electric motors, batteries, power electronics and hybrid systems.", icon: "13", department: "powertrain" },
  { name: "Alternative Energy", description: "Hydrogen, fuel cells, synthetic fuels and future energy systems.", icon: "14", department: "powertrain" },

  // VEHICLE ENGINEERING
  { name: "Vehicle Engineering", description: "Body structures, vehicle types and chassis.", icon: "08", department: "vehicle" },
  { name: "Chassis & Suspension", description: "Steering, handling, suspension and advanced vehicle structures.", icon: "10", department: "vehicle" },
  { name: "Aerodynamics", description: "Airflow, active aerodynamics and experimental flight-inspired systems.", icon: "11", department: "vehicle" },
  { name: "Electronics & Computing", description: "Vehicle computers, sensors, software and artificial intelligence.", icon: "12", department: "vehicle" },
  { name: "Safety Systems", description: "Occupant protection, crash prevention and autonomous safety.", icon: "15", department: "vehicle" },
  { name: "Experimental Transportation", description: "Magnetic levitation, unconventional vehicles and high-speed transport.", icon: "18", department: "vehicle" },
  { name: "Aerospace Engineering", description: "Rocket systems, high-altitude engineering and space-related research.", icon: "19", department: "vehicle" },

  // INTERIOR
  { name: "Interior & Equipment", description: "Upholstery, seating, cabin comfort, materials and interior technology.", icon: "22", department: "interior" },

  // MANUFACTURING
  { name: "Manufacturing", description: "Production methods, quality and automation.", icon: "09", department: "manufacturing" },
  { name: "Factory Infrastructure", description: "Factory buildings, machinery, robotics and industrial expansion.", icon: "16", department: "manufacturing" },
  { name: "Advanced Materials", description: "Titanium, carbon composites, smart materials and experimental structures.", icon: "17", department: "manufacturing" }
];
