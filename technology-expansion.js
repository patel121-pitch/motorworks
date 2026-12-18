/* MOTORWORKS TECHNOLOGY EXPANSION
   Load after technologies.js and before app.js.
*/

const duplicateArchitectureIds = new Set([
  "inline_architecture", "flat_architecture", "v_architecture",
  "rotary_architecture", "radial_architecture", "opposed_piston",
  "w_architecture", "u_architecture", "h_architecture", "x_architecture",
  "gas_turbine"
]);

window.technologies = window.technologies.filter(
  t => !duplicateArchitectureIds.has(t.id)
);

const expandedTechnologies = [

  // VEHICLE ENGINEERING
  { id:"wagon", name:"Estate / Wagon Body Engineering", branch:"Vehicle Engineering", description:"Develop extended-roof passenger vehicles with increased cargo capacity.", cost:650000, months:3, requires:["sedan"], unlocks:"Wagon body style" },
  { id:"convertible", name:"Convertible Body Engineering", branch:"Vehicle Engineering", description:"Develop open-top body structures and reinforced roofless platforms.", cost:1400000, months:6, requires:["coupe","monocoque"], unlocks:"Convertible body style" },
  { id:"suv_body", name:"Utility Vehicle Body Engineering", branch:"Vehicle Engineering", description:"Develop taller, more versatile passenger-vehicle bodies.", cost:1800000, months:7, requires:["hatchback","suspension"], unlocks:"SUV body style" },
  { id:"sports_car_body", name:"Dedicated Sports-Car Structures", branch:"Vehicle Engineering", description:"Develop low-slung performance-focused vehicle structures.", cost:2200000, months:8, requires:["coupe","suspension"], unlocks:"Sports-car body style" },
  { id:"platform_modularity", name:"Modular Vehicle Platforms", branch:"Vehicle Engineering", description:"Develop shared platforms supporting several models and body styles.", cost:5200000, months:18, requires:["monocoque","precision"], unlocks:"Shared vehicle platforms" },
  { id:"lightweight_structure", name:"Lightweight Vehicle Structures", branch:"Vehicle Engineering", description:"Reduce vehicle mass through improved structural design.", cost:4800000, months:18, requires:["monocoque","aluminium"], unlocks:"Lightweight vehicle structures" },
  { id:"double_wishbone", name:"Independent Double-Wishbone Suspension", branch:"Vehicle Engineering", description:"Develop advanced independent suspension geometry.", cost:1800000, months:7, requires:["suspension"], unlocks:"Double-wishbone suspension" },
  { id:"multi_link", name:"Multi-Link Suspension", branch:"Vehicle Engineering", description:"Develop multi-link suspension for ride and handling refinement.", cost:3200000, months:10, requires:["double_wishbone"], unlocks:"Multi-link suspension" },
  { id:"air_suspension", name:"Air Suspension", branch:"Vehicle Engineering", description:"Develop adjustable ride-height systems.", cost:4200000, months:14, requires:["suspension","electronics"], unlocks:"Air suspension" },
  { id:"four_wheel_steering", name:"Four-Wheel Steering", branch:"Vehicle Engineering", description:"Develop rear-wheel steering systems.", cost:6800000, months:24, requires:["active_steering","electronics"], unlocks:"Four-wheel steering" },
  { id:"disc_brakes", name:"Disc Brake Engineering", branch:"Vehicle Engineering", description:"Develop disc braking systems.", cost:950000, months:4, requires:["precision"], unlocks:"Disc brake equipment" },
  { id:"ventilated_brakes", name:"Ventilated Brake Systems", branch:"Vehicle Engineering", description:"Improve brake heat management.", cost:2200000, months:8, requires:["disc_brakes"], unlocks:"Ventilated disc brakes" },
  { id:"performance_brakes", name:"High-Performance Brake Systems", branch:"Vehicle Engineering", description:"Develop larger and more capable braking packages.", cost:4800000, months:16, requires:["ventilated_brakes","advanced_materials"], unlocks:"Performance brake packages" },

  // INTERIOR MATERIALS
  { id:"basic_fabric_trim", name:"Automotive Fabric Upholstery", branch:"Interior Materials", description:"Develop durable woven-fabric seat and cabin coverings.", cost:180000, months:2, requires:["basic_i3"], unlocks:"Fabric upholstery" },
  { id:"vinyl_trim", name:"Vinyl Interior Materials", branch:"Interior Materials", description:"Develop synthetic interior coverings.", cost:250000, months:2, requires:["basic_fabric_trim"], unlocks:"Vinyl upholstery and trim" },
  { id:"leather_trim", name:"Leather Upholstery Craft", branch:"Interior Materials", description:"Develop cut, stitched and finished leather cabin materials.", cost:850000, months:4, requires:["basic_fabric_trim","precision"], unlocks:"Leather upholstery" },
  { id:"premium_leather", name:"Premium Leather Finishing", branch:"Interior Materials", description:"Improve leather selection, finishing and stitching.", cost:2400000, months:8, requires:["leather_trim","advanced_materials"], unlocks:"Premium leather and bespoke stitching" },
  { id:"wood_trim", name:"Decorative Wood Veneers", branch:"Interior Materials", description:"Develop finished wood veneers and decorative cabin trim.", cost:950000, months:5, requires:["precision"], unlocks:"Wood interior trim" },
  { id:"metal_trim", name:"Precision Metal Interior Trim", branch:"Interior Materials", description:"Develop finished metal controls and decorative components.", cost:1500000, months:6, requires:["precision","aluminium"], unlocks:"Metal interior trim" },
  { id:"composite_trim", name:"Advanced Composite Interior Trim", branch:"Interior Materials", description:"Develop lightweight composite cabin panels.", cost:3800000, months:12, requires:["composites","advanced_materials"], unlocks:"Composite interior trim" },

  // SEATING AND COMFORT
  { id:"adjustable_seats", name:"Multi-Position Adjustable Seats", branch:"Seating & Comfort", description:"Develop seats with adjustable positions and improved support.", cost:420000, months:3, requires:["basic_fabric_trim"], unlocks:"Adjustable seats" },
  { id:"lumbar_seats", name:"Lumbar Support Systems", branch:"Seating & Comfort", description:"Develop adjustable lumbar support.", cost:850000, months:4, requires:["adjustable_seats"], unlocks:"Adjustable lumbar support" },
  { id:"heated_seats", name:"Heated Seating Systems", branch:"Seating & Comfort", description:"Develop electrically heated seats.", cost:1500000, months:6, requires:["adjustable_seats","electronics"], unlocks:"Heated seats" },
  { id:"ventilated_seats", name:"Ventilated Seating Systems", branch:"Seating & Comfort", description:"Develop ventilated seats.", cost:2800000, months:9, requires:["heated_seats","electronics"], unlocks:"Ventilated seats" },
  { id:"power_seats", name:"Powered Seat Adjustment", branch:"Seating & Comfort", description:"Develop electrically operated seat adjustment.", cost:2200000, months:8, requires:["adjustable_seats","electronics"], unlocks:"Power-adjustable seats" },
  { id:"memory_seats", name:"Seat Memory Systems", branch:"Seating & Comfort", description:"Store and recall individual seating positions.", cost:3200000, months:10, requires:["power_seats","vehicle_networks"], unlocks:"Seat memory settings" },
  { id:"acoustic_insulation", name:"Advanced Cabin Sound Insulation", branch:"Seating & Comfort", description:"Reduce road, wind and mechanical noise entering the cabin.", cost:1800000, months:7, requires:["precision"], unlocks:"Enhanced cabin sound insulation" },
  { id:"ambient_lighting", name:"Configurable Cabin Lighting", branch:"Seating & Comfort", description:"Develop adjustable interior lighting.", cost:2600000, months:8, requires:["electronics"], unlocks:"Ambient lighting" },

  // CLIMATE AND INTERIOR ELECTRONICS
  { id:"basic_heater", name:"Passenger Cabin Heating", branch:"Climate & Controls", description:"Develop heating and ventilation for passenger cabins.", cost:220000, months:2, requires:["basic_i3"], unlocks:"Cabin heating" },
  { id:"air_conditioning", name:"Automotive Air Conditioning", branch:"Climate & Controls", description:"Develop compact vehicle air-conditioning systems.", cost:1200000, months:6, requires:["basic_heater"], unlocks:"Air conditioning" },
  { id:"automatic_climate", name:"Automatic Climate Control", branch:"Climate & Controls", description:"Develop automatic temperature regulation.", cost:2800000, months:10, requires:["air_conditioning","electronics"], unlocks:"Automatic climate control" },
  { id:"dual_zone_climate", name:"Multi-Zone Climate Control", branch:"Climate & Controls", description:"Allow separate climate settings for different cabin areas.", cost:4200000, months:14, requires:["automatic_climate","vehicle_networks"], unlocks:"Multi-zone climate control" },
  { id:"digital_instruments", name:"Digital Instrument Displays", branch:"Interior Electronics", description:"Develop electronic instrument displays.", cost:3500000, months:12, requires:["electronics"], unlocks:"Digital instrument displays" },
  { id:"touchscreen_infotainment", name:"Integrated Infotainment Systems", branch:"Interior Electronics", description:"Develop integrated audio and vehicle-information interfaces.", cost:5200000, months:16, requires:["digital_instruments","vehicle_networks"], unlocks:"Infotainment systems" },
  { id:"navigation_systems", name:"Satellite Navigation Systems", branch:"Interior Electronics", description:"Develop in-vehicle route guidance.", cost:6500000, months:20, requires:["touchscreen_infotainment","vehicle_networks"], unlocks:"Navigation systems" },
  { id:"premium_audio", name:"Premium Cabin Audio", branch:"Interior Electronics", description:"Develop higher-quality speakers and amplification.", cost:2800000, months:9, requires:["electronics","acoustic_insulation"], unlocks:"Premium audio systems" },

  // MANUFACTURING MACHINERY
  { id:"cnc_machining", name:"Computer Numerical Control Machining", branch:"Manufacturing Machinery", description:"Develop computer-controlled precision machining.", cost:3200000, months:12, requires:["machine_shop","electronics"], unlocks:"CNC machine tools" },
  { id:"industrial_pressing", name:"Industrial Pressing Equipment", branch:"Manufacturing Machinery", description:"Develop metal forming and body-panel pressing.", cost:2400000, months:9, requires:["machine_shop","precision"], unlocks:"Industrial body-panel presses" },
  { id:"foundry", name:"Foundry and Casting Operations", branch:"Manufacturing Machinery", description:"Establish in-house metal casting capability.", cost:2800000, months:12, requires:["machine_shop"], unlocks:"Foundry equipment" },
  { id:"paint_shop", name:"Automotive Paint Shop", branch:"Manufacturing Machinery", description:"Establish vehicle preparation, painting and finishing facilities.", cost:3800000, months:14, requires:["precision"], unlocks:"Dedicated paint shop" },

  // MANUFACTURING PROCESSES
  { id:"body_welding", name:"Advanced Body Welding", branch:"Manufacturing Processes", description:"Improve structural joining methods.", cost:2200000, months:9, requires:["precision","monocoque"], unlocks:"Advanced body welding" },
  { id:"assembly_line", name:"Moving Assembly Line", branch:"Manufacturing Processes", description:"Organise vehicle production into sequential assembly stages.", cost:4200000, months:16, requires:["automation","precision"], unlocks:"Moving assembly line" },
  { id:"modular_assembly", name:"Modular Assembly Methods", branch:"Manufacturing Processes", description:"Develop standardised subassemblies for multiple models.", cost:5200000, months:18, requires:["assembly_line","platform_modularity"], unlocks:"Modular assembly" },
  { id:"quality_control", name:"Factory Quality-Control Programme", branch:"Manufacturing Quality", description:"Introduce inspection, defect tracking and production standards.", cost:1400000, months:6, requires:["precision"], unlocks:"Factory quality control" },
  { id:"statistical_quality", name:"Statistical Process Control", branch:"Manufacturing Quality", description:"Use production data to identify variation and prevent defects.", cost:3800000, months:12, requires:["quality_control","electronics"], unlocks:"Statistical process control" },
  { id:"durability_testing", name:"Vehicle Durability Testing", branch:"Manufacturing Quality", description:"Develop endurance and reliability testing.", cost:2600000, months:10, requires:["quality_control","suspension"], unlocks:"Durability testing" },
  { id:"supplier_management", name:"Supplier Integration Systems", branch:"Manufacturing Processes", description:"Improve component delivery and supplier quality.", cost:3200000, months:12, requires:["quality_control","vehicle_networks"], unlocks:"Supplier management" },
  { id:"factory_expansion", name:"Factory Capacity Expansion", branch:"Factory Infrastructure", description:"Increase factory capacity through improved site planning.", cost:5500000, months:18, requires:["machine_shop","assembly_line"], unlocks:"Expanded factory capacity" },
  { id:"lean_manufacturing", name:"Lean Manufacturing Systems", branch:"Manufacturing Processes", description:"Reduce wasted movement and unnecessary production steps.", cost:4800000, months:16, requires:["assembly_line","statistical_quality"], unlocks:"Lean manufacturing" },
  { id:"flexible_manufacturing", name:"Flexible Manufacturing Systems", branch:"Manufacturing Machinery", description:"Develop equipment that can switch between compatible models.", cost:8500000, months:24, requires:["cnc_machining","robotic_assembly","modular_assembly"], unlocks:"Flexible multi-model production" }
];

const existingIds = new Set(window.technologies.map(t => t.id));

for (const tech of expandedTechnologies) {
  if (!existingIds.has(tech.id)) {
    window.technologies.push(tech);
  }
}

// Four player-facing departments.
const departmentByBranch = {
  "Cylinder Configurations":"powertrain",
  "Cooling Systems":"powertrain",
  "Engine Architecture":"powertrain",
  "Displacement":"powertrain",
  "Fuel Systems":"powertrain",
  "Induction":"powertrain",
  "Cylinder Heads":"powertrain",
  "Materials":"powertrain",
  "Transmissions":"powertrain",
  "Electric Propulsion":"powertrain",
  "Alternative Energy":"powertrain",
  "Advanced Materials":"powertrain",
  "Vehicle Engineering":"vehicle",
  "Chassis & Suspension":"vehicle",
  "Aerodynamics":"vehicle",
  "Safety Systems":"vehicle",
  "Interior Materials":"interior",
  "Seating & Comfort":"interior",
  "Climate & Controls":"interior",
  "Interior Electronics":"interior",
  "Manufacturing":"manufacturing",
  "Factory Infrastructure":"manufacturing",
  "Manufacturing Machinery":"manufacturing",
  "Manufacturing Processes":"manufacturing",
  "Manufacturing Quality":"manufacturing",
  "Electronics & Computing":"vehicle",
  "Experimental Transportation":"vehicle",
  "Aerospace Engineering":"powertrain"
};

for (const branch of window.branches) {
  branch.department = departmentByBranch[branch.name] || "vehicle";
}

const newBranches = [
  { name:"Interior Materials", description:"Upholstery, trim, cabin materials and finishing.", icon:"22", department:"interior" },
  { name:"Seating & Comfort", description:"Seat adjustment, heating, ventilation and passenger comfort.", icon:"23", department:"interior" },
  { name:"Climate & Controls", description:"Heating, air conditioning and cabin climate systems.", icon:"24", department:"interior" },
  { name:"Interior Electronics", description:"Displays, infotainment, navigation and audio.", icon:"25", department:"interior" },
  { name:"Manufacturing Machinery", description:"Machine tools, presses, foundries and factory equipment.", icon:"26", department:"manufacturing" },
  { name:"Manufacturing Processes", description:"Assembly methods, suppliers and production efficiency.", icon:"27", department:"manufacturing" },
  { name:"Manufacturing Quality", description:"Inspection, quality assurance and durability testing.", icon:"28", department:"manufacturing" }
];

const existingBranchNames = new Set(window.branches.map(b => b.name));

for (const branch of newBranches) {
  if (!existingBranchNames.has(branch.name)) {
    window.branches.push(branch);
  }
}

window.technologyDepartments = [
  { id:"powertrain", name:"Powertrain Technology", description:"Engines, architecture, fuel, cooling, transmissions and electric propulsion.", icon:"01" },
  { id:"vehicle", name:"Vehicle Technology", description:"Body styles, platforms, chassis, suspension, steering, safety and aerodynamics.", icon:"02" },
  { id:"interior", name:"Interior Technology", description:"Seats, upholstery, materials, climate, displays and passenger comfort.", icon:"03" },
  { id:"manufacturing", name:"Manufacturing Technology", description:"Machinery, production methods, automation, quality and factory capacity.", icon:"04" }
];