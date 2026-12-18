// ======================================================
// MAIN GAME STATE
// ======================================================

const game = {
  company: "",
  country: "",
  cash: 25000000,
  month: 10,
  year: 1980,
  page: "overview",

  models: [],

  // BUSINESS & PRODUCTION
  factoryCapacity: 10,
  monthlyOverhead: 85000,
  productionHistory: [],
  monthlyReport: null,
  totalRevenue: 0,
  totalVehiclesSold: 0,
  totalVehiclesProduced: 0,
  inventoryValue: 0,

  // STARTING ENGINE
  engines: [
    {
      name: "MW 1.1 I3",
      architecture: "Inline",
      cylinders: 3,
      displacement: 1.1,
      cooling: "Water-cooled",
      fuel: "Carburettor",
      induction: "Naturally aspirated",
      head: "Basic OHV",
      block: "Cast iron",
      character: "Economy",
      horsepower: 48
    }
  ],

  // STARTING TECHNOLOGIES
  unlocked: [
    "basic_i3",
    "arch_inline",
    "cylinder_3",
    "cooling_water",
    "fuel_carb",
    "induction_na",
    "head_ohv",
    "block_iron",
    "sedan",
    "interior_basics"
  ],

  research: null,
  researchHistory: []
};


// ======================================================
// VEHICLE LAUNCH, PRODUCTION & SALES
// ======================================================

function launchVehicle(index) {
  const model = game.models[index];
  if (!model) return;

  if (model.launched) {
    alert("This vehicle has already been launched.");
    return;
  }

  const startingPrice =
    Number(model.suggestedPrice) ||
    Number(model.askingPrice) ||
    Number(model.retailPrice) ||
    0;

  if (startingPrice <= 0) {
    alert("This vehicle does not have a valid retail price.");
    return;
  }

  const confirmed = confirm(
    "Launch " + model.name + "?\n\n" +
    "Suggested retail price: " + money(startingPrice) +
    "\n\nOnce launched, this model can enter production."
  );

  if (!confirmed) return;

  model.launched = true;
  model.status = "Active";
  model.launchYear = game.year;
  model.askingPrice = startingPrice;

  navigate("production");
}


// Legacy implementation removed; consolidated implementation is defined at the end of this file.


function discontinueVehicle(index) {
  const model = game.models[index];
  if (!model) return;

  if (!confirm(
    "Discontinue " + model.name + "?\n\n" +
    "No more vehicles will be manufactured. " +
    "Existing inventory can still be sold."
  )) return;

  model.status = "Discontinued";
  model.launched = false;
  model.productionPlan = 0;

  navigate("production");
}


// ======================================================
// CUSTOMER DEMAND
// ======================================================

// Legacy implementation removed; consolidated implementation is defined at the end of this file.

// ======================================================

// Legacy implementation removed; consolidated implementation is defined at the end of this file.

// ======================================================

// Legacy implementation removed; consolidated implementation is defined at the end of this file.

// ======================================================

const technologies = window.technologies || [];
const branches = window.branches || [];

// OPENING SCREENS

function showScreen(screenId) {
  ["intro-screen", "creation-screen", "scenario-screen", "game-screen"]
    .forEach(id => document.getElementById(id).classList.add("hidden"));

  document.getElementById(screenId).classList.remove("hidden");
}

document.getElementById("new-game").addEventListener("click", () => {
  showScreen("creation-screen");
});

document.getElementById("back-intro").addEventListener("click", () => {
  showScreen("intro-screen");
});

document.getElementById("continue-creation").addEventListener("click", () => {
  const name = document.getElementById("company-name").value.trim();

  if (!name) {
    alert("Please enter a company name first.");
    return;
  }

  game.company = name;
  game.country = document.getElementById("company-country").value;
  showScreen("scenario-screen");
});

document.getElementById("back-creation").addEventListener("click", () => {
  showScreen("creation-screen");
});

document.getElementById("begin-company").addEventListener("click", () => {
  resetGameForNewCompany();
  document.getElementById("sidebar-company").textContent = game.company.toUpperCase();
  document.getElementById("company-heading").textContent = game.company.toUpperCase();

  showScreen("game-screen");
  navigate("overview");
});

// GENERAL HELPERS

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function money(amount) {
  return "$" + Math.round(amount).toLocaleString("en-US");
}

function researched(id) {
  return game.unlocked.includes(id);
}

function researchStatus(tech) {
  if (researched(tech.id)) return "researched";
  if (requirementsMet(tech)) return "available";
  return "locked";
}
// DASHBOARD
function overviewPage() {
  const activeModels = game.models.filter(model => model.launched);
  const activeCampaigns = game.marketingCampaigns.length;
  const payroll = getMonthlyPayroll();

  const latest = game.monthlyReport;

  return `
    <div class="management-hero">
      <div>
        <span class="management-eyebrow">
          CORPORATE HEADQUARTERS · ${game.year}
        </span>
        <h2>Welcome to ${escapeHTML(game.company)}.</h2>
        <p>
          Headquartered in ${escapeHTML(game.country)}.
          Your company is building its future in the automotive industry.
        </p>
      </div>
      <div class="management-hero-icon">M</div>
    </div>

    <div class="management-stats">
      <div><span>AVAILABLE CAPITAL</span><strong>${money(game.cash)}</strong></div>
      <div><span>COMPANY VALUATION</span><strong>${money(getCompanyValuation())}</strong></div>
      <div><span>EMPLOYEES</span><strong>${game.employees.length}</strong></div>
      <div><span>MONTHLY PAYROLL</span><strong>${money(payroll)}</strong></div>
    </div>

    <div class="management-columns">
      <div class="management-card">
        <span class="management-eyebrow">VEHICLE OPERATIONS</span>
        <h3>Automotive portfolio</h3>
        <div class="management-row"><span>Designed vehicles</span><strong>${game.models.length}</strong></div>
        <div class="management-row"><span>Launched models</span><strong>${activeModels.length}</strong></div>
        <div class="management-row"><span>Engine designs</span><strong>${game.engines.length}</strong></div>
        <div class="management-row"><span>Vehicles sold</span><strong>${game.totalVehiclesSold}</strong></div>
        <button class="secondary-button" onclick="navigate('workshop')">Open vehicle workshop</button>
      </div>

      <div class="management-card">
        <span class="management-eyebrow">INDUSTRIAL OPERATIONS</span>
        <h3>Production network</h3>
        <div class="management-row"><span>Factories</span><strong>${game.factories.length}</strong></div>
        <div class="management-row"><span>Monthly capacity</span><strong>${getTotalFactoryCapacity()}</strong></div>
        <div class="management-row"><span>Inventory</span><strong>${getTotalInventory()}</strong></div>
        <div class="management-row"><span>Inventory value</span><strong>${money(game.inventoryValue)}</strong></div>
        <button class="secondary-button" onclick="navigate('manufacturing')">Manage manufacturing</button>
      </div>
    </div>

    <div class="management-columns">
      <div class="management-card">
        <span class="management-eyebrow">COMMERCIAL PERFORMANCE</span>
        <h3>Brand & market</h3>
        <div class="management-row"><span>Brand reputation</span><strong>${Math.round(game.brandReputation)}/100</strong></div>
        <div class="management-row"><span>Brand awareness</span><strong>${Math.round(game.brandAwareness)}/100</strong></div>
        <div class="management-row"><span>Active campaigns</span><strong>${activeCampaigns}</strong></div>
        <button class="secondary-button" onclick="navigate('marketing')">Manage marketing</button>
      </div>

      <div class="management-card">
        <span class="management-eyebrow">ENGINEERING & IP</span>
        <h3>Technical assets</h3>
        <div class="management-row"><span>Patents</span><strong>${game.patents.length}</strong></div>
        <div class="management-row"><span>Licensing agreements</span><strong>${game.licensingContracts.filter(c => c.monthsRemaining > 0).length}</strong></div>
        <div class="management-row"><span>Licensing income</span><strong>${money(game.cumulativeLicensingIncome)}</strong></div>
        <button class="secondary-button" onclick="navigate('engineering')">Manage intellectual property</button>
      </div>
    </div>

    ${latest ? `
      <div class="management-card">
        <span class="management-eyebrow">LATEST BUSINESS REPORT</span>
        <h3>${latest.monthName}</h3>
        <div class="management-grid">
          <div><span>VEHICLES PRODUCED</span><strong>${latest.produced}</strong></div>
          <div><span>VEHICLES SOLD</span><strong>${latest.sold}</strong></div>
          <div><span>REVENUE</span><strong>${money(latest.revenue)}</strong></div>
          <div><span>LICENSING INCOME</span><strong>${money(latest.licensingRevenue || 0)}</strong></div>
          <div><span>PAYROLL</span><strong>${money(latest.payroll || 0)}</strong></div>
          <div><span>OPERATING RESULT</span><strong>${money(latest.net)}</strong></div>
        </div>
      </div>
    ` : `
      <div class="management-card">
        <span class="management-eyebrow">FIRST MONTH</span>
        <h3>Your company is ready to begin.</h3>
        <p>Develop your first vehicle, build your engineering team and establish your first commercial relationships.</p>
      </div>
    `}

    <h3 class="management-section-title">Company departments</h3>
    <div class="management-list">
      <div class="management-card">
        <h3>Finance & Treasury</h3>
        <p>Capital, company valuation, loans and financial records.</p>
        <button class="secondary-button" onclick="navigate('finance')">Open Finance →</button>
      </div>
      <div class="management-card">
        <h3>People & Organisation</h3>
        <p>Recruit specialists and build the teams behind your company.</p>
        <button class="secondary-button" onclick="navigate('employees')">Open Employees →</button>
      </div>
      <div class="management-card">
        <h3>Suppliers & Purchasing</h3>
        <p>Compare industrial partners and control component costs.</p>
        <button class="secondary-button" onclick="navigate('suppliers')">Open Suppliers →</button>
      </div>
      <div class="management-card">
        <h3>Market & Competitors</h3>
        <p>Understand customer groups and the competitive landscape.</p>
        <button class="secondary-button" onclick="navigate('market')">Open Market →</button>
      </div>
    </div>
  `;
}


  function workshopPage() {
  return vehicleWorkshopPage();
}


// ======================================================
// ENGINE DEVELOPMENT STUDIO
// ======================================================

const engineArchitectures = [
  { id: "arch_inline", name: "Inline", counts: [2, 3, 4, 5, 6, 8, 10, 12] },
  { id: "arch_v", name: "V-shaped", counts: [4, 6, 8, 10, 12, 16] },
  { id: "arch_flat", name: "Flat / Boxer", counts: [2, 4, 6, 8, 12] },
  { id: "arch_w", name: "W-shaped", counts: [8, 12, 16] },
  { id: "arch_u", name: "U-shaped", counts: [8, 12, 16] },
  { id: "arch_x", name: "X-shaped", counts: [12, 16] },
  { id: "arch_h", name: "H-shaped", counts: [8, 12, 16] },
  { id: "arch_rotary", name: "Rotary", counts: [1, 2, 3, 4] },
  { id: "arch_radial", name: "Radial", counts: [5, 7, 9, 14] },
  { id: "arch_opposed", name: "Opposed-piston", counts: [4, 6, 8, 12] },
  { id: "arch_turbine", name: "Gas turbine", counts: [1] }
];

let editingEngineIndex = null;

const engineOptions = {
  cooling: [
    ["cooling_water", "Water-cooled"],
    ["cooling_air", "Air-cooled"],
    ["cooling_oil", "Oil-cooled"],
    ["cooling_hybrid", "Combined air / oil / water"],
    ["cooling_advanced", "Advanced thermal management"]
  ],
  fuel: [
    ["fuel_carb", "Carburettor"],
    ["mechanical_injection", "Mechanical injection"],
    ["multi_point", "Multi-point injection"],
    ["direct_injection", "Direct injection"]
  ],
  induction: [
    ["induction_na", "Naturally aspirated"],
    ["turbo", "Turbocharged"],
    ["supercharger", "Supercharged"],
    ["twin_turbo", "Twin-turbocharged"]
  ],
  head: [
    ["head_ohv", "Basic OHV"],
    ["sohc", "SOHC"],
    ["dohc", "DOHC"],
    ["four_valve", "Four valves per cylinder"]
  ],
  block: [
    ["block_iron", "Cast iron"],
    ["aluminium", "Aluminium"],
    ["alloy", "Advanced alloy"],
    ["titanium", "Titanium components"],
    ["composites", "Composite components"]
  ]
};

function engineAvailableOptions(type) {
  return engineOptions[type].filter(option => researched(option[0]));
}

function engineSelectOptions(type, selectedValue) {
  const available = engineAvailableOptions(type);

  if (!available.length) {
    return `<option value="">No technology researched</option>`;
  }

  return available.map(option => `
    <option value="${option[1]}"
      ${selectedValue === option[1] ? "selected" : ""}>
      ${option[1]}
    </option>
  `).join("");
}

function getDisplacementLimit() {
  if (researched("huge_displacement")) return 8.5;
  if (researched("large_displacement")) return 4.5;
  if (researched("medium_displacement")) return 2.5;
  if (researched("small_displacement")) return 1.5;
  return 1.5;
}

function engineDisplacementOptions(selectedValue) {
  const limit = getDisplacementLimit();
  const values = [];

  for (let value = 0.5; value <= limit + 0.001; value += 0.1) {
    values.push(Number(value.toFixed(1)));
  }

  return values.map(value => `
    <option value="${value}"
      ${Number(selectedValue) === value ? "selected" : ""}>
            ${value.toFixed(1)} litres
    </option>
  `).join("");
}

function getAvailableArchitectures() {
  return engineArchitectures.filter(architecture =>
    researched(architecture.id)
  );
}

function getAvailableCylinderCounts(architectureId) {
  const architecture = engineArchitectures.find(a => a.id === architectureId);
  if (!architecture) return [];

  if (architectureId === "arch_rotary" ||
      architectureId === "arch_turbine") {
    return architecture.counts;
  }

  return architecture.counts.filter(count =>
    researched("cylinder_" + count)
  );
}

function updateEngineCylinderOptions() {
  const architectureSelect =
    document.getElementById("engine-architecture");
  const cylinderSelect =
    document.getElementById("engine-cylinders");

  if (!architectureSelect || !cylinderSelect) return;

  const architectureId = architectureSelect.value;
  const architecture = engineArchitectures.find(a => a.id === architectureId);
  const counts = getAvailableCylinderCounts(architectureId);

  if (!architecture || !counts.length) {
    cylinderSelect.innerHTML = `<option value="">No available configurations</option>`;
    updateEngineEstimate();
    return;
  }

  cylinderSelect.innerHTML = counts.map(count => {
    let label = count + " cylinders";

    if (architectureId === "arch_rotary") {
      label = count + (count === 1 ? " rotor" : " rotors");
    }

    if (architectureId === "arch_turbine") {
      label = "Turbine power unit";
    }

    return `<option value="${count}">${label}</option>`;
  }).join("");

  updateEngineEstimate();
}



  function calculateEngineDevelopmentCost() {
  const architectureId =
    document.getElementById("engine-architecture")?.value || "arch_inline";

  const cylinders =
    Number(document.getElementById("engine-cylinders")?.value || 3);

  const displacement =
    Number(document.getElementById("engine-displacement")?.value || 1.1);

  const induction = document.getElementById("engine-induction")?.value;
  const block = document.getElementById("engine-block")?.value;
  const cooling = document.getElementById("engine-cooling")?.value;
  const fuel = document.getElementById("engine-fuel")?.value;
  const head = document.getElementById("engine-head")?.value;
  const character = document.getElementById("engine-character")?.value;

  // Core engineering programme
  let cost = 1200000;

  // Engine size and construction
  cost += displacement * 450000;
  cost += Math.floor(displacement) * 175000;
  cost += cylinders * 120000;

  // Architecture complexity
  const architectureCosts = {
    arch_inline: 0,
    arch_v: 850000,
    arch_flat: 1100000,
    arch_w: 4500000,
    arch_u: 2800000,
    arch_x: 6500000,
    arch_h: 3800000,
    arch_rotary: 1600000,
    arch_radial: 1800000,
    arch_opposed: 2200000,
    arch_turbine: 8000000
  };

  cost += architectureCosts[architectureId] || 0;

  // Induction development and integration
  const inductionCosts = {
    "Naturally aspirated": 0,
    "Turbocharged": 2500000,
    "Supercharged": 2200000,
    "Twin-turbocharged": 5000000
  };

  cost += inductionCosts[induction] || 0;

  // Materials
  const materialCosts = {
    "Cast iron": 0,
    "Aluminium": 450000,
    "Advanced alloy": 1200000,
    "Titanium components": 3500000,
    "Composite components": 5000000
  };

  cost += materialCosts[block] || 0;

  // Cooling
  const coolingCosts = {
    "Water-cooled": 0,
    "Air-cooled": 150000,
    "Oil-cooled": 350000,
    "Combined air / oil / water": 650000,
    "Advanced thermal management": 1800000
  };

  cost += coolingCosts[cooling] || 0;

  // Fuel delivery
  const fuelCosts = {
    "Carburettor": 0,
    "Mechanical injection": 650000,
    "Multi-point injection": 1500000,
    "Direct injection": 3000000
  };

  cost += fuelCosts[fuel] || 0;

  // Cylinder head
  const headCosts = {
    "Basic OHV": 0,
    "SOHC": 350000,
    "DOHC": 850000,
    "Four valves per cylinder": 1600000
  };

  cost += headCosts[head] || 0;

  // Engineering and calibration programme
  const characterCosts = {
    "Economy": 0,
    "Balanced": 150000,
    "High torque": 250000,
    "High revving": 450000,
    "Luxury refinement": 550000,
    "Performance": 750000,
    "Motorsport": 1500000
  };

  cost += characterCosts[character] || 0;

  // Redesigning an existing family costs less than
  // creating a completely new engine family.
  if (editingEngineIndex !== null) {
    cost *= 0.55;
  }

  return Math.round(cost / 10000) * 10000;
}

  // Early engineering is less developed.


function calculateEngineHorsepower() {
  const architectureId =
    document.getElementById("engine-architecture")?.value || "arch_inline";

  const cylinders =
    Number(document.getElementById("engine-cylinders")?.value || 3);

  const displacement =
    Number(document.getElementById("engine-displacement")?.value || 1.1);

  const induction = document.getElementById("engine-induction")?.value;
  const head = document.getElementById("engine-head")?.value;
  const character = document.getElementById("engine-character")?.value;
  const cooling = document.getElementById("engine-cooling")?.value;
  const fuel = document.getElementById("engine-fuel")?.value;
  const block = document.getElementById("engine-block")?.value;

  let hpPerLitre = 42;

  // Induction
  const inductionMultipliers = {
    "Naturally aspirated": 1,
    "Turbocharged": 1.32,
    "Supercharged": 1.25,
    "Twin-turbocharged": 1.52
  };

  hpPerLitre *= inductionMultipliers[induction] || 1;

  // Cylinder head
  const headMultipliers = {
    "Basic OHV": 1,
    "SOHC": 1.06,
    "DOHC": 1.12,
    "Four valves per cylinder": 1.19
  };

  hpPerLitre *= headMultipliers[head] || 1;
    // Fuel delivery
  const fuelMultipliers = {
    "Carburettor": 1,
    "Mechanical injection": 1.03,
    "Multi-point injection": 1.07,
    "Direct injection": 1.10
  };

  hpPerLitre *= fuelMultipliers[fuel] || 1;

  // Construction
  if (block === "Aluminium") hpPerLitre *= 1.02;
  if (block === "Advanced alloy") hpPerLitre *= 1.04;

  // Cooling
  if (cooling === "Air-cooled") hpPerLitre *= 0.96;
  if (cooling === "Advanced thermal management") hpPerLitre *= 1.04;

  // Engine character
  const characterMultipliers = {
    "Economy": 0.83,
    "Balanced": 1,
    "High torque": 0.98,
    "High revving": 1.13,
    "Luxury refinement": 0.96,
    "Performance": 1.16,
    "Motorsport": 1.22
  };

  hpPerLitre *= characterMultipliers[character] || 1;

  // Architecture
  if (architectureId === "arch_rotary") hpPerLitre *= 1.08;
  if (architectureId === "arch_turbine") hpPerLitre *= 1.35;

  // Cylinder configuration: modest tuning effect.
  if (cylinders <= 3) hpPerLitre *= 0.96;
  else if (cylinders === 4) hpPerLitre *= 1;
  else if (cylinders === 5) hpPerLitre *= 1.02;
  else if (cylinders === 6) hpPerLitre *= 1.04;
  else if (cylinders >= 8) hpPerLitre *= 1.06;

  // Historical technology limitations
  if (!researched("multi_point")) hpPerLitre *= 0.96;
  if (!researched("dohc")) hpPerLitre *= 0.96;

  return Math.max(1, Math.round(displacement * hpPerLitre));
}




function updateEngineEstimate() {
  const costElement = document.getElementById("engine-estimate");
  const hpElement = document.getElementById("engine-horsepower-estimate");

  if (costElement) {
    costElement.textContent =
      "Estimated development cost: " +
      money(calculateEngineDevelopmentCost());
  }

  if (hpElement) {
    hpElement.textContent =
      calculateEngineHorsepower() + " hp";
  }
}

function engineFormChanged() {
  updateEngineEstimate();
}

function resetEngineForm() {
  editingEngineIndex = null;
  navigate("engines");
}

function editEngine(index) {
  const engine = game.engines[index];
  if (!engine) return;

  editingEngineIndex = index;
  navigate("engines");
}

function duplicateEngine(index) {
  const engine = game.engines[index];
  if (!engine) return;

  editingEngineIndex = null;
  navigate("engines");

  document.getElementById("engine-name").value =
    engine.name + " Revised";

  const architectureSelect =
    document.getElementById("engine-architecture");

  if ([...architectureSelect.options].some(o => o.value === engine.architectureId)) {
    architectureSelect.value = engine.architectureId;
  }

  updateEngineCylinderOptions();

  document.getElementById("engine-cylinders").value = engine.cylinders;
  document.getElementById("engine-displacement").value = engine.displacement;

  const setIfAvailable = (id, value) => {
    const element = document.getElementById(id);
    if (element && [...element.options].some(o => o.value === value)) {
      element.value = value;
    }
  };

  setIfAvailable("engine-cooling", engine.cooling);
  setIfAvailable("engine-fuel", engine.fuel);
  setIfAvailable("engine-induction", engine.induction);
  setIfAvailable("engine-head", engine.head);
  setIfAvailable("engine-block", engine.block);
  setIfAvailable("engine-character", engine.character);

  updateEngineEstimate();
}

function createEngine() {
  const name = document.getElementById("engine-name").value.trim();
  const architectureId = document.getElementById("engine-architecture").value;
  const architecture = engineArchitectures.find(a => a.id === architectureId);

  const cylinders = Number(document.getElementById("engine-cylinders").value);
  const displacement = Number(document.getElementById("engine-displacement").value);

  if (!name) {
    alert("Give your engine a name first.");
    return;
  }

  if (!architecture || !researched(architectureId)) {
    alert("You haven't researched this architecture.");
    return;
  }

  if (!getAvailableCylinderCounts(architectureId).includes(cylinders)) {
    alert("You haven't researched this cylinder configuration.");
    return;
  }

  if (!Number.isFinite(displacement) ||
      displacement < 0.5 ||
      displacement > getDisplacementLimit()) {
    alert("That displacement is not available with your current research.");
    return;
  }

  let cost = calculateEngineDevelopmentCost();
  const engineeringDiscount = Math.min(0.20, getEmployeeSkill("Engineering") * 0.01);
  cost = Math.round(cost * (1 - engineeringDiscount));

  if (game.cash < cost) {
    alert("Your company cannot afford this development project. Required: " + money(cost));
    return;
  }

  const engine = {
    name,
    architecture: architecture.name,
    architectureId,
    cylinders,
    displacement,
    cooling: document.getElementById("engine-cooling").value,
    fuel: document.getElementById("engine-fuel").value,
    induction: document.getElementById("engine-induction").value,
    head: document.getElementById("engine-head").value,
    block: document.getElementById("engine-block").value,
    character: document.getElementById("engine-character").value,
    horsepower: calculateEngineHorsepower()
  };

  const action = editingEngineIndex === null ? "Develop" : "Redesign";
  const finalCost = cost;

  const confirmed = confirm(
    action + " " + name + "?\n\n" +
    engine.architecture + "\n" +
    cylinders + " cylinders / rotors\n" +
    displacement.toFixed(1) + " litres\n" +
    engine.cooling + "\n" +
    engine.fuel + "\n" +
    engine.induction + "\n\n" +
    "Estimated output: " + engine.horsepower + " hp\n" +
    "Development cost: " + money(finalCost)
  );

  if (!confirmed) return;

  game.cash -= finalCost;
  addLedgerEntry('Engineering', `${action} engine — ${name}`, -finalCost);

  if (editingEngineIndex === null) {
    game.engines.push(engine);
  } else {
    game.engines[editingEngineIndex] = engine;
  }

  editingEngineIndex = null;

  updateCash();
  navigate("engines");

  alert("Engine successfully added to your company library.");
}

function enginePage() {
  const editing = editingEngineIndex !== null
    ? game.engines[editingEngineIndex]
    : null;

  const architectures = getAvailableArchitectures();

  const selectedArchitecture =
    editing?.architectureId || architectures[0]?.id || "arch_inline";
      const selectedArchitectureData =
    engineArchitectures.find(a => a.id === selectedArchitecture);

  const availableCounts =
    getAvailableCylinderCounts(selectedArchitecture);

  const selectedCylinders =
    editing?.cylinders && availableCounts.includes(editing.cylinders)
      ? editing.cylinders
      : availableCounts[0];

  const displacementLimit = getDisplacementLimit();

  const selectedDisplacement =
    editing?.displacement && editing.displacement <= displacementLimit
      ? editing.displacement
      : Math.min(1.5, displacementLimit);

  const architectureMarkup = architectures.map(a => `
    <option value="${a.id}"
      ${selectedArchitecture === a.id ? "selected" : ""}>
      ${escapeHTML(a.name)}
    </option>
  `).join("");

  const libraryMarkup = game.engines.map((engine, index) => `
    <div class="engine-card">
      <div class="engine-card-top">
        <div>
          <div class="engine-eyebrow">ENGINE FAMILY ${String(index + 1).padStart(2, "0")}</div>
          <h3>${escapeHTML(engine.name)}</h3>
          <p>${escapeHTML(engine.architecture || engine.layout || "Unknown architecture")}</p>
        </div>
        <div class="engine-power">${engine.horsepower}<small>HP</small></div>
      </div>

      <div class="engine-spec-grid">
        <div><span>DISPLACEMENT</span><strong>${engine.displacement.toFixed(1)}L</strong></div>
        <div><span>CONFIGURATION</span><strong>${engine.cylinders || 3} cylinders</strong></div>
        <div><span>COOLING</span><strong>${escapeHTML(engine.cooling || "Unknown")}</strong></div>
        <div><span>INDUCTION</span><strong>${escapeHTML(engine.induction)}</strong></div>
      </div>

      <p class="engine-detail-line">
        ${escapeHTML(engine.fuel)} · ${escapeHTML(engine.head || "Basic head")} · ${escapeHTML(engine.block || "Cast iron")}
      </p>

      <div class="engine-card-actions">
        <button class="secondary-button" onclick="editEngine(${index})">Edit design</button>
        <button class="secondary-button" onclick="duplicateEngine(${index})">Duplicate</button>
      </div>
    </div>
  `).join("");

  return `
    <div class="engine-hero">
      <div>
        <div class="engine-eyebrow">POWERTRAIN DEPARTMENT · ${game.year}</div>
        <h2>Engine Development</h2>
        <p>From humble little three-cylinders to ambitious experimental powerplants. Build your company's engineering identity.</p>
      </div>
      <div class="engine-hero-symbol">⚙</div>
    </div>

    <div class="engine-dashboard-stats">
      <div><span>ENGINE FAMILIES</span><strong>${game.engines.length}</strong></div>
      <div><span>RESEARCHED TECHNOLOGIES</span><strong>${game.unlocked.length}</strong></div>
      <div><span>MAX DISPLACEMENT</span><strong>${displacementLimit.toFixed(1)}L</strong></div>
    </div>

    <div class="engine-section-heading">
      <div>
        <span class="engine-eyebrow">YOUR DESIGNS</span>
        <h3>Engine library</h3>
      </div>
      <span class="engine-count">${game.engines.length} saved</span>
    </div>

    <div class="engine-library">
      ${libraryMarkup}
    </div>

    <div class="engine-section-heading" id="engine-designer">
      <div>
        <span class="engine-eyebrow">ENGINEERING WORKSHOP</span>
        <h3>${editing ? "Modify engine family" : "Create a new engine"}</h3>
      </div>
      ${editing ? `<button class="secondary-button" onclick="resetEngineForm()">Cancel editing</button>` : ""}
    </div>

    <div class="engine-designer">
      <div class="engine-form">
        <div class="engine-form-intro">
          <h3>Design specification</h3>
          <p>Choose the ingredients of your next engine. Your research determines what's available.</p>
        </div>

        <label for="engine-name">ENGINE FAMILY NAME</label>
        <input id="engine-name" type="text"
          maxlength="42"
          placeholder="Example: MW 2.4 Boxer"
          value="${escapeHTML(editing ? editing.name : "")}">

        <div class="engine-form-grid">
          <div>
            <label for="engine-architecture">ARCHITECTURE</label>
            <select id="engine-architecture" onchange="updateEngineCylinderOptions()">
              ${architectureMarkup}
            </select>
          </div>

          <div>
            <label for="engine-cylinders">CYLINDER CONFIGURATION</label>
            <select id="engine-cylinders" onchange="engineFormChanged()">
              ${availableCounts.map(count => {
                let label = count + " cylinders";
                if (selectedArchitecture === "arch_rotary") label = count + (count === 1 ? " rotor" : " rotors");
                if (selectedArchitecture === "arch_turbine") label = "Turbine power unit";
                return `<option value="${count}" ${count === selectedCylinders ? "selected" : ""}>${label}</option>`;
              }).join("")}
            </select>
          </div>

          <div>
            <label for="engine-displacement">DISPLACEMENT</label>
            <select id="engine-displacement" onchange="engineFormChanged()">
              ${engineDisplacementOptions(selectedDisplacement)}
            </select>
          </div>

          <div>
            <label for="engine-cooling">COOLING SYSTEM</label>
            <select id="engine-cooling" onchange="engineFormChanged()">
              ${engineSelectOptions("cooling", editing?.cooling || "Water-cooled")}
            </select>
          </div>

          <div>
            <label for="engine-fuel">FUEL DELIVERY</label>
            <select id="engine-fuel" onchange="engineFormChanged()">
              ${engineSelectOptions("fuel", editing?.fuel || "Carburettor")}
            </select>
          </div>

          <div>
            <label for="engine-induction">INDUCTION</label>
            <select id="engine-induction" onchange="engineFormChanged()">
              ${engineSelectOptions("induction", editing?.induction || "Naturally aspirated")}
            </select>
          </div>

          <div>
            <label for="engine-head">CYLINDER HEAD</label>
            <select id="engine-head" onchange="engineFormChanged()">
              ${engineSelectOptions("head", editing?.head || "Basic OHV")}
            </select>
          </div>

          <div>
            <label for="engine-block">BLOCK CONSTRUCTION</label>
            <select id="engine-block" onchange="engineFormChanged()">
              ${engineSelectOptions("block", editing?.block || "Cast iron")}
            </select>
          </div>

          <div class="engine-full-field">
            <label for="engine-character">ENGINE CHARACTER</label>
            <select id="engine-character" onchange="engineFormChanged()">
              ${[
                "Economy",
                "Balanced",
                "High torque",
                "High revving",
                "Performance",
                "Luxury refinement",
                "Motorsport"
              ].map(value => `
                <option ${value === (editing?.character || "Balanced") ? "selected" : ""}>
                  ${value}
                </option>
              `).join("")}
            </select>
          </div>
        </div>

        <div class="engine-research-note">
          <strong>Research matters.</strong>
          <p>New layouts, cylinder counts, materials and technologies become available as your company develops its engineering capabilities.</p>
          <button class="text-button" onclick="navigate('technology')">Visit technology tree →</button>
        </div>
      </div>

      <div class="engine-preview">
        <div class="engine-eyebrow">LIVE ENGINE ESTIMATE</div>
        <div class="engine-preview-graphic">⚙</div>
        <div class="engine-preview-output">
          <strong id="engine-horsepower-estimate">-- hp</strong>
          <span>ESTIMATED POWER OUTPUT</span>
        </div>
        <div class="engine-preview-divider"></div>
        <div class="engine-preview-cost">
          <span>Development investment</span>
          <strong id="engine-estimate">$0</strong>
        </div>
        <p class="engine-preview-disclaimer">Estimates are based on your current engineering capabilities and selected specifications. Actual performance will depend on future development and production quality.</p>
        <button class="action-button engine-create-button" onclick="createEngine()">
          ${editing ? "Save redesigned engine" : "Develop engine family"}
        </button>
      </div>
    </div>
  `;
}
// ======================================================
// VEHICLE DESIGN STUDIO
// ======================================================

const vehicleBodies = [
  { id: "sedan", name: "Sedan", research: "sedan", complexity: 1.0 },
  { id: "hatchback", name: "Hatchback", research: "hatchback", complexity: 0.9 },
    { id: "coupe", name: "Coupe", research: "coupe", complexity: 1.05 },
  { id: "wagon", name: "Estate / Wagon", research: "wagon", complexity: 1.1 },
  { id: "suv", name: "SUV", research: "suv", complexity: 1.35 },
  { id: "sports_car", name: "Sports Car", research: "sports_car", complexity: 1.5 },
  { id: "convertible", name: "Convertible", research: "convertible", complexity: 1.4 }
];

function availableVehicleBodies() {
  return vehicleBodies.filter(body => researched(body.research));
}

function vehicleSelectOptions(options, selected) {
  return options.map(option => `
    <option value="${option.value}"
      ${option.value === selected ? "selected" : ""}>
      ${option.label}
    </option>
  `).join("");
}

function vehicleResearchOptions() {
  const bodies = availableVehicleBodies();

  return bodies.map(body => `
    <option value="${body.id}">${escapeHTML(body.name)}</option>
  `).join("");
}

function vehicleEngineOptions(selectedId) {
  return game.engines.map((engine, index) => `
    <option value="${index}"
      ${Number(selectedId) === index ? "selected" : ""}>
      ${escapeHTML(engine.name)} · ${engine.horsepower} hp
    </option>
  `).join("");
}

function vehicleTransmissionOptions() {
  const options = [
    { value: "4-speed manual", label: "4-speed manual" }
  ];

  if (researched("five_speed")) {
    options.push({ value: "5-speed manual", label: "5-speed manual" });
  }

  if (researched("automatic")) {
    options.push({ value: "Automatic", label: "Automatic" });
  }

  if (researched("six_speed")) {
    options.push({ value: "6-speed manual", label: "6-speed manual" });
  }

  return options;
}

function vehicleDrivetrainOptions() {
  const options = [
    { value: "Front-wheel drive", label: "Front-wheel drive" },
    { value: "Rear-wheel drive", label: "Rear-wheel drive" }
  ];

  if (researched("awd")) {
    options.push({
      value: "All-wheel drive",
      label: "All-wheel drive"
    });
  }

  return options;
}

function vehicleWorkshopPage() {
  const bodies = availableVehicleBodies();

  if (!bodies.length) {
    return `
      <div class="welcome">
        <h3>Vehicle Workshop</h3>
        <p>Your company has not researched a vehicle body style yet.</p>
        <button class="action-button" onclick="navigate('technology')">
          Open Research & Development
        </button>
      </div>
    `;
  }

  const catalogue = game.models.map(model => `
    <div class="engine-card">
      <div class="engine-eyebrow">${escapeHTML(String(model.status || "Draft").toUpperCase())} · ${model.year}</div>
      <h3>${escapeHTML(model.name)}</h3>
      <p>${escapeHTML(model.body)} · ${escapeHTML(model.character)}</p>

      <div class="engine-spec-grid">
        <div><span>ENGINE</span><strong>${escapeHTML(model.engineName)}</strong></div>
        <div><span>POWER</span><strong>${model.horsepower} hp</strong></div>
        <div><span>UNIT COST</span><strong>${money(model.productionCost)}</strong></div>
        <div><span>RETAIL PRICE</span><strong>${money(model.suggestedPrice)}</strong></div>
      </div>

      <p class="engine-detail-line">
        ${escapeHTML(model.transmission)} · ${escapeHTML(model.drivetrain)} · ${escapeHTML(model.paint)}
      </p>
    </div>
  `).join("");

  return `
    <div class="welcome">
      <h3>Vehicle Workshop</h3>
      <p>Design, engineer and develop vehicles for your company.</p>
    </div>

    <div class="stats">
      <div class="stat-card">
        <span>DESIGNED VEHICLES</span>
        <strong>${game.models.length}</strong>
      </div>
      <div class="stat-card">
        <span>AVAILABLE ENGINES</span>
        <strong>${game.engines.length}</strong>
      </div>
      <div class="stat-card">
        <span>BODY STYLES</span>
        <strong>${bodies.length}</strong>
      </div>
    </div>

    <div class="workshop-layout">
      <div class="panel workshop-designer">
        <div class="engine-section-heading">
          <div>
            <span class="engine-eyebrow">NEW DEVELOPMENT PROGRAMME</span>
            <h3>Vehicle configuration</h3>
          </div>
        </div>

        <div class="workshop-section">
          <h4>01 — Vehicle identity</h4>

          <div class="form-grid">
            <label>
              Model name
              <input id="vehicle-name" type="text"
                placeholder="e.g. Model 100"
                oninput="updateVehicleEstimate()">
            </label>

            <label>
              Body style
              <select id="vehicle-body" onchange="updateVehicleEstimate()">
                ${vehicleResearchOptions()}
              </select>
            </label>

            <label>
              Vehicle size
              <select id="vehicle-size" onchange="updateVehicleEstimate()">
                <option>Compact</option>
                <option>Midsize</option>
                <option>Full-size</option>
                <option>Large luxury</option>
              </select>
            </label>

            <label>
              Vehicle character
              <select id="vehicle-character" onchange="updateVehicleEstimate()">
                <option>Economy</option>
                <option>Family</option>
                <option>Luxury</option>
                <option>Sport</option>
                <option>Performance</option>
                <option>Off-road</option>
              </select>
            </label>
          </div>
        </div>

        <details class="workshop-section" open>
          <summary>02 — Powertrain & drivetrain</summary>
          <div class="form-grid">
            <label>
              Engine
              <select id="vehicle-engine" onchange="updateVehicleEstimate()">
                ${vehicleEngineOptions(0)}
              </select>
            </label>

            <label>
              Transmission
              <select id="vehicle-transmission" onchange="updateVehicleEstimate()">
                ${vehicleTransmissionOptions()}
              </select>
            </label>

            <label>
              Drivetrain
              <select id="vehicle-drivetrain" onchange="updateVehicleEstimate()">
                ${vehicleDrivetrainOptions()}
              </select>
            </label>
          </div>
        </details>

        <details class="workshop-section">
          <summary>03 — Chassis & construction</summary>
          <div class="form-grid">
            <label>
              Body material
              <select id="vehicle-body-material" onchange="updateVehicleEstimate()">
                <option>Steel</option>
                ${researched("aluminium") ? '<option>Aluminium</option>' : ""}
                ${researched("composites") ? '<option>Composite</option>' : ""}
              </select>
            </label>

            <label>
              Suspension
              <select id="vehicle-suspension" onchange="updateVehicleEstimate()">
                              <option>Standard</option>
                <option>Comfort</option>
                <option>Sport</option>
                ${researched("air_suspension") ? '<option>Adaptive</option>' : ""}
              </select>
            </label>
          </div>
        </details>

        <details class="workshop-section">
          <summary>04 — Exterior & paint</summary>
          <div class="form-grid">
            <label>
              Paint finish
              <select id="vehicle-paint" onchange="updateVehicleEstimate()">
                <option>White</option>
                <option>Black</option>
                <option>Silver</option>
                <option>Grey</option>
                <option>Dark Blue</option>
                <option>Red</option>
                <option>British Green</option>
                <option>Brown</option>
                <option>Gold</option>
              </select>
            </label>

            <label>
              Wheels
              <select id="vehicle-wheels" onchange="updateVehicleEstimate()">
                <option>Steel wheels</option>
                <option>Basic alloys</option>
                <option>Sport alloys</option>
              </select>
            </label>
          </div>
        </details>

        <details class="workshop-section">
          <summary>05 — Interior & equipment</summary>
          <div class="form-grid">
            <label>
              Interior trim
              <select id="vehicle-interior" onchange="updateVehicleEstimate()">
                <option>Cloth</option>
                <option>Upgraded cloth</option>
                ${researched("vinyl_trim") ? '<option>Vinyl</option>' : ""}
                ${researched("leather_trim") ? '<option>Leather</option>' : ""}
              </select>
            </label>

            <label>
              Equipment level
              <select id="vehicle-equipment" onchange="updateVehicleEstimate()">
                <option>Basic</option>
                <option>Standard</option>
                <option>Comfort</option>
                <option>Luxury</option>
              </select>
            </label>
          </div>
        </details>

        <p class="workshop-note">
          More advanced materials, equipment and engineering options
          become available through research.
        </p>
      </div>

      <div class="workshop-estimate">
        <div class="panel">
          <span class="engine-eyebrow">LIVE PROGRAMME ESTIMATE</span>
          <h3>Development summary</h3>

          <div class="estimate-row">
            <span>Engine output</span>
            <strong id="vehicle-horsepower">—</strong>
          </div>

          <div class="estimate-row">
            <span>Development investment</span>
            <strong id="vehicle-development-cost">—</strong>
          </div>

          <div class="estimate-row">
            <span>Estimated unit cost</span>
            <strong id="vehicle-production-cost">—</strong>
          </div>

          <div class="estimate-row estimate-total">
            <span>Suggested retail price</span>
            <strong id="vehicle-retail-price">—</strong>
          </div>

          <button class="action-button workshop-create-button"
            onclick="createVehicle()">
            Begin vehicle development
          </button>

          <p class="workshop-note">
            Development investment is paid when the programme begins.
            Production is handled separately.
          </p>
        </div>
      </div>
    </div>

    <div class="engine-section-heading">
      <div>
        <span class="engine-eyebrow">COMPANY CATALOGUE</span>
        <h3>Designed vehicles</h3>
      </div>
      <span class="engine-count">${game.models.length} saved</span>
    </div>

    <div class="engine-library">
      ${catalogue || `
        <div class="panel">
          <h3>No vehicles designed yet</h3>
          <p>Your first vehicle programme will appear here.</p>
        </div>
      `}
    </div>
  `;
}


function getVehicleSpecifications() {
  const read = id => document.getElementById(id)?.value || "";

  const engineIndex = Number(read("vehicle-engine"));
  const engine = game.engines[engineIndex];

  const body = vehicleBodies.find(
    item => item.id === read("vehicle-body")
  );

  if (!engine || !body || !researched(body.research)) {
    return null;
  }

  return {
    name: read("vehicle-name").trim(),
    body,
    engine,
    engineIndex,
    transmission: read("vehicle-transmission"),
    drivetrain: read("vehicle-drivetrain"),
    size: read("vehicle-size"),
    character: read("vehicle-character"),
    bodyMaterial: read("vehicle-body-material"),
    suspension: read("vehicle-suspension"),
    paint: read("vehicle-paint"),
    interior: read("vehicle-interior"),
    wheels: read("vehicle-wheels"),
    equipment: read("vehicle-equipment")
  };
}

function calculateVehicleCostsWithoutStaffBonus(spec) {
  if (!spec) {
    return { development: 0, production: 0, retail: 0 };
  }

  // Base engineering and prototype programme
  let development = 3500000;

  development *= spec.body.complexity;

  const sizeDevelopment = {
    "Compact": 0,
    "Midsize": 500000,
    "Full-size": 1000000,
    "Large luxury": 1800000
  };

  development += sizeDevelopment[spec.size] || 0;

  // Integrating the selected engine and drivetrain
  development += 650000;

  if (spec.drivetrain === "Rear-wheel drive") {
    development += 350000;
  }

  if (spec.drivetrain === "All-wheel drive") {
    development += 1800000;
  }

  if (spec.transmission === "Automatic") {
    development += 650000;
  } else if (spec.transmission === "5-speed manual") {
    development += 300000;
  } else if (spec.transmission === "6-speed manual") {
    development += 650000;
  }

  const materialDevelopment = {
    "Steel": 0,
    "Aluminium": 900000,
    "Composite": 3500000
  };

  development += materialDevelopment[spec.bodyMaterial] || 0;

  const suspensionDevelopment = {
    "Standard": 0,
    "Comfort": 150000,
    "Sport": 250000,
    "Adaptive": 1800000
  };

  development += suspensionDevelopment[spec.suspension] || 0;

  const equipmentDevelopment = {
    "Basic": 0,
    "Standard": 200000,
    "Comfort": 550000,
    "Luxury": 1200000
  };
    development += equipmentDevelopment[spec.equipment] || 0;

  // Estimated factory cost for one vehicle
  let production = 6500;

  production += spec.engine.displacement * 1800;
  production += spec.engine.horsepower * 28;

  if (spec.body === vehicleBodies.find(b => b.id === "suv")) {
    production += 3500;
  }

  if (spec.drivetrain === "All-wheel drive") {
    production += 2200;
  }

  if (spec.transmission === "Automatic") {
    production += 900;
  }

  if (spec.bodyMaterial === "Aluminium") {
    production += 1800;
  }

  if (spec.bodyMaterial === "Composite") {
    production += 6500;
  }

  const interiorCosts = {
    "Cloth": 0,
    "Upgraded cloth": 250,
    "Vinyl": 150,
    "Leather": 1200
  };

  production += interiorCosts[spec.interior] || 0;

  const wheelCosts = {
    "Steel wheels": 0,
    "Basic alloys": 500,
    "Sport alloys": 950
  };

  production += wheelCosts[spec.wheels] || 0;

  const equipmentCosts = {
    "Basic": 0,
    "Standard": 450,
    "Comfort": 1200,
    "Luxury": 2600
  };

  production += equipmentCosts[spec.equipment] || 0;

  if (spec.suspension === "Adaptive") {
    production += 1800;
  }

  if (spec.character === "Luxury" || spec.character === "Performance") {
    production *= 1.12;
  }

  if (spec.character === "Off-road") {
    production *= 1.15;
  }

  // Retail pricing must leave room for overhead, reinvestment and growth.
  // Premium and performance models carry a slightly higher commercial margin.
  const retailMultiplier =
    spec.character === "Luxury" || spec.character === "Performance" ? 2.15 :
    spec.character === "Sport" || spec.character === "Off-road" ? 2.05 :
    2.00;
  const retail = Math.ceil((production * retailMultiplier) / 100) * 100;

  return {
    development: Math.round(development / 10000) * 10000,
    production: Math.round(production / 100) * 100,
    retail
  };
}

function updateVehicleEstimate() {
  const spec = getVehicleSpecifications();

  if (!spec) return;

  const costs = calculateVehicleCosts(spec);

  const hp = document.getElementById("vehicle-horsepower");
  const development = document.getElementById("vehicle-development-cost");
  const production = document.getElementById("vehicle-production-cost");
  const retail = document.getElementById("vehicle-retail-price");

  if (hp) hp.textContent = spec.engine.horsepower + " hp";
  if (development) development.textContent = money(costs.development);
  if (production) production.textContent = money(costs.production);
  if (retail) retail.textContent = money(costs.retail);
}


function createVehicle() {
  const spec = getVehicleSpecifications();

  if (!spec) {
    alert("Please select a valid body style and engine.");
    return;
  }

  if (!spec.name) {
    alert("Give your vehicle a model name first.");
    return;
  }

  if (game.models.some(model =>
    model.name.toLowerCase() === spec.name.toLowerCase()
  )) {
    alert("You already have a vehicle with that name.");
    return;
  }

  const costs = calculateVehicleCosts(spec);

  if (game.cash < costs.development) {
    alert(
      "Your company cannot afford this vehicle programme.\n\n" +
      "Required investment: " + money(costs.development) + "\n" +
      "Available capital: " + money(game.cash)
    );
    return;
  }

  const confirmed = confirm(
    "Begin development of " + spec.name + "?\n\n" +
    spec.body.name + "\n" +
    spec.engine.name + "\n" +
    spec.engine.horsepower + " hp\n" +
    spec.transmission + "\n" +
    spec.drivetrain + "\n\n" +
    "Development investment: " + money(costs.development) + "\n" +
    "Estimated production cost: " + money(costs.production) + "\n" +
    "Suggested retail price: " + money(costs.retail)
  );

  if (!confirmed) return;

  game.cash -= costs.development;
  addLedgerEntry('Engineering', `Vehicle development — ${spec.name}`, -costs.development);

  game.models.push({
    name: spec.name,
    body: spec.body.name,
    bodyId: spec.body.id,
    engineName: spec.engine.name,
    engineIndex: spec.engineIndex,
    horsepower: spec.engine.horsepower,
    transmission: spec.transmission,
    drivetrain: spec.drivetrain,
    size: spec.size,
    character: spec.character,
    bodyMaterial: spec.bodyMaterial,
    suspension: spec.suspension,
    paint: spec.paint,
    interior: spec.interior,
    wheels: spec.wheels,
    equipment: spec.equipment,

    developmentCost: costs.development,
    productionCost: costs.production,
    suggestedPrice: costs.retail,

    year: game.year,
    status: "Designed",
    launched: false,
    askingPrice: costs.retail,

    productionPlan: 0,
    inventory: 0,
    lifetimeProduced: 0,
    lifetimeSold: 0,
    monthlyRevenue: 0,
    lastMonthSold: 0,
    lastMonthProduced: 0
  });

  updateCash();
  navigate("workshop");

  alert(
    spec.name + " has been added to your vehicle catalogue.\n\n" +
    "Your design is complete. It is not yet in production."
  );
}

// ======================================================
// CONNECTED PRODUCTION, SALES & COMPANY ECONOMY
// ======================================================

function setVehiclePrice(index) {
  const model = game.models[index];
  const input = document.getElementById("asking-price-" + index);

  if (!model || !input) return;

  const price = Math.round(Number(input.value));

  if (!Number.isFinite(price) || price <= 0) {
    alert("Enter a valid asking price.");
    return;
  }

  model.askingPrice = price;
  navigate("production");
}

function setProductionPlan(index) {
  const model = game.models[index];
  const input = document.getElementById("production-plan-" + index);

  if (!model || !input || !model.launched) return;

  const amount = Math.floor(Number(input.value));

  if (!Number.isFinite(amount) || amount < 0) {
    alert("Enter a valid production target.");
        return;
  }

  model.productionPlan = Math.min(amount, 10000);
  navigate("production");
}

// Superseded by the consolidated implementation at the end of this file.

// Superseded by the consolidated implementation at the end of this file.


// ------------------------------------------------------
// MONTHLY BUSINESS SIMULATION
// ------------------------------------------------------

// Superseded by the consolidated implementation at the end of this file.


// ======================================================
// UPDATED PRODUCTION PAGE
// ======================================================

function productionPage() {
  const activeModels = game.models.filter(
    model => model.status !== "Discontinued"
  );

  const catalogue = activeModels.map(model => {
    const index = game.models.indexOf(model);
    const demand = model.launched ? calculateVehicleDemand(model) : 0;

    return `
      <div class="management-card">
        <div class="management-card-heading">
          <div>
            <span class="management-eyebrow">
              ${model.launched ? "ACTIVE MODEL" : "AWAITING LAUNCH"}
              · ${model.year}
            </span>
            <h3>${escapeHTML(model.name)}</h3>
            <p>${escapeHTML(model.body)} · ${escapeHTML(model.character)}</p>
          </div>
          <strong>${model.horsepower} <small>HP</small></strong>
        </div>

        <div class="management-grid">
          <div><span>UNIT COST</span><strong>${money(model.productionCost)}</strong></div>
          <div><span>ASKING PRICE</span><strong>${money(model.askingPrice || model.suggestedPrice)}</strong></div>
          <div><span>INVENTORY</span><strong>${model.inventory || 0}</strong></div>
          <div><span>ESTIMATED DEMAND</span><strong>${demand} / MONTH</strong></div>
          <div><span>LIFETIME PRODUCED</span><strong>${model.lifetimeProduced || 0}</strong></div>
          <div><span>LIFETIME SOLD</span><strong>${model.lifetimeSold || 0}</strong></div>
        </div>

        <p class="management-description">
          Last month: ${model.lastMonthProduced || 0} produced ·
          ${model.lastMonthSold || 0} sold.
        </p>

        ${!model.launched ? `
          <button class="action-button" onclick="launchVehicle(${index})">
            Launch vehicle
          </button>
        ` : `
          <label>ASKING PRICE</label>
          <input id="asking-price-${index}" type="number" min="1" step="100"
            value="${model.askingPrice || model.suggestedPrice}">

          <button class="secondary-button" onclick="setVehiclePrice(${index})">
            Update asking price
          </button>

          <label>MONTHLY PRODUCTION TARGET</label>
          <input id="production-plan-${index}" type="number" min="0"
            value="${model.productionPlan || 0}">

          <button class="secondary-button" onclick="setProductionPlan(${index})">
            Save production target
          </button>

          <button class="secondary-button" onclick="discontinueVehicle(${index})">
            Discontinue model
          </button>
        `}
      </div>
    `;
  }).join("");

  const report = game.monthlyReport;

  return `
    <div class="management-hero">
      <div>
        <span class="management-eyebrow">VEHICLE OPERATIONS · ${game.year}</span>
        <h2>Production & Sales</h2>
        <p>Manage your model range, schedule production, sell inventory and monitor the commercial performance of every vehicle.</p>
      </div>
      <div class="management-hero-icon">▤</div>
    </div>

    <div class="management-stats">
      <div><span>FACTORY CAPACITY</span><strong>${getTotalFactoryCapacity()}</strong></div>
      <div><span>INVENTORY</span><strong>${getTotalInventory()}</strong></div>
      <div><span>LIFETIME SOLD</span><strong>${game.totalVehiclesSold || 0}</strong></div>
      <div><span>INVENTORY VALUE</span><strong>${money(game.inventoryValue || 0)}</strong></div>
    </div>

    <div class="management-card">
      <h3>Production planning</h3>
      <p>Your factories share capacity across all launched models. The starting garage can now support a small commercial launch, while expansions and new plants provide larger steps in output. Supplier reliability, maintenance, equipment, staffing and available cash still affect actual production. Unsold vehicles remain in inventory and can sell in later months.</p>
      <div class="management-row">
        <span>Total factory capacity</span>
        <strong>${getTotalFactoryCapacity()} vehicles/month</strong>
      </div>
      <div class="management-row">
        <span>Current supplier cost index</span>
        <strong>${Math.round(getSupplierCostMultiplier() * 100)}%</strong>
      </div>
      <div class="management-row">
        <span>Employee manufacturing skill</span>
        <strong>${getEmployeeSkill("Manufacturing")}</strong>
      </div>
      <button class="action-button" onclick="navigate('manufacturing')">
        Manage factories
      </button>
    </div>

    ${report ? `
      <div class="management-card">
        <span class="management-eyebrow">MONTHLY PERFORMANCE</span>
        <h3>${report.monthName}</h3>
        <div class="management-grid">
          <div><span>PRODUCED</span><strong>${report.produced}</strong></div>
          <div><span>SOLD</span><strong>${report.sold}</strong></div>
          <div><span>VEHICLE REVENUE</span><strong>${money(report.revenue)}</strong></div>
          <div><span>LICENSING INCOME</span><strong>${money(report.licensingRevenue || 0)}</strong></div>
          <div><span>PRODUCTION COST</span><strong>${money(report.manufacturingExpenses)}</strong></div>
          <div><span>OPERATING RESULT</span><strong>${money(report.net)}</strong></div>
        </div>
      </div>
    ` : ""}

    <h3 class="management-section-title">Vehicle production programmes</h3>
    <div class="management-list">
      ${catalogue || `
        <div class="management-empty">
          No vehicles have been developed yet. Start a programme in the Vehicle Workshop.
          <button class="action-button" onclick="navigate('workshop')">Open Vehicle Workshop</button>
        </div>
      `}
    </div>
  `;
}



// TECHNOLOGY TREE


function technologyPage() {
  const departments = window.technologyDepartments || [];

  return `
    <div class="page-intro">
      <h2>Research & Development</h2>
      <p>Select a department to explore its technologies and research projects.</p>
    </div>

    <div class="department-grid">
      ${departments.map(department => {
        const count = technologies.filter(tech =>
          (window.branches.find(b => b.name === tech.branch)?.department ||
           "vehicle") === department.id
        ).length;

        const completed = technologies.filter(tech =>
          (window.branches.find(b => b.name === tech.branch)?.department ||
           "vehicle") === department.id &&
          researched(tech.id)
        ).length;

        return `
          <div class="department-card" onclick="navigate('${department.id}Tech')">
            <div class="department-number">${department.icon}</div>
            <h3>${escapeHTML(department.name)}</h3>
            <p>${escapeHTML(department.description)}</p>
            <div class="department-progress">
              ${completed} / ${count} technologies researched
            </div>
            <span class="department-open">Explore Department →</span>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function departmentTechnologyPage(departmentId) {
  const departments = window.technologyDepartments || [];
  const department = departments.find(d => d.id === departmentId) || {
    id: departmentId,
    name: ({ powertrain: "Powertrain Technology", vehicle: "Vehicle Technology", interior: "Interior & Equipment", manufacturing: "Manufacturing Technology" })[departmentId] || "Technology Department",
    description: "Research and develop new industrial capabilities."
  };

  const departmentBranches = (branches || []).filter(
    branch => branch.department === departmentId
  );

  let html = `
    <div class="department-header">
      <h2>${escapeHTML(department.name)}</h2>
      <p>${escapeHTML(department.description)}</p>
    </div>
  `;

  if (game.research) {
    const activeTech = technologies.find(t => t.id === game.research.id);
        html += `
      <div class="active-research">
        <strong>Currently Researching:</strong>
        ${escapeHTML(activeTech ? activeTech.name : "Unknown Technology")}
        <span>${game.research.remaining} months remaining</span>
      </div>
    `;
  }

  html += `<div class="tech-branch-list">`;

  departmentBranches.forEach((branch, index) => {
    const branchTech = technologies.filter(
      tech => tech.branch === branch.name
    );

    const researchedCount = branchTech.filter(
      tech => researched(tech.id)
    ).length;

    html += `
      <details class="tech-branch" ${index === 0 ? "open" : ""}>
        <summary>
          <div class="branch-summary">
            <div>
              <strong>${escapeHTML(branch.name)}</strong>
              <small>${escapeHTML(branch.description || "")}</small>
            </div>
            <span>${researchedCount}/${branchTech.length} researched</span>
          </div>
        </summary>

        <div class="tech-card-grid">
    `;

    branchTech.forEach(tech => {
      const status = researchStatus(tech);

      let statusText = "Locked";
      if (status === "researched") statusText = "Researched";
      if (status === "available") statusText = "Available";
      if (game.research && game.research.id === tech.id) {
        statusText = "Researching";
      }

      const disabled =
        status !== "available" ||
        game.research !== null;

      html += `
        <div class="tech-card ${status}">
          <div class="tech-card-top">
            <strong>${escapeHTML(tech.name)}</strong>
            <span class="tech-status">${statusText}</span>
          </div>

          <p>${escapeHTML(tech.description || "Develop this technology for your company.")}</p>

          <div class="tech-card-info">
            <span>$${Number(tech.cost || 0).toLocaleString()}</span>
            <span>${tech.months || 1} months</span>
          </div>

          <button
            class="tech-research-button"
            onclick="startResearch('${tech.id}')"
            ${disabled ? "disabled" : ""}
          >
            ${status === "researched" ? "Completed" :
              status === "available" && !game.research ? "Research" :
              statusText}
          </button>
        </div>
      `;
    });

    html += `
        </div>
      </details>
    `;
  });

  html += `</div>`;

  return html;
}


// START RESEARCH

function startResearch(id) {
  const tech = technologies.find(t => t.id === id);

  if (!tech) return;
  if (researched(id)) return;
  if (!requirementsMet(tech)) return;
  if (game.research) {
    alert("You already have an active research project.");
    return;
  }

  if (game.cash < tech.cost) {
    alert("Your company does not have enough capital for this research project.");
    return;
  }

  const confirmed = confirm(
    `Begin research: ${tech.name}?\n\n` +
    `Research cost: ${money(tech.cost)}\n` +
    `Development time: ${tech.months} months\n\n` +
    `Unlocks: ${tech.unlocks}`
  );

  if (!confirmed) return;

  game.cash -= tech.cost;
  addLedgerEntry('Research', `Research programme — ${tech.name}`, -tech.cost);

  game.research = {
    id: tech.id,
    remaining: tech.months
  };

  updateCash();
  navigate("technology");
}

// CALENDAR AND RESEARCH PROGRESSION



function advanceMonth() {
  // Process the month that is ending before changing the date.
  processMonthlyOperations();

  game.month++;

  if (game.month > 12) {
    game.month = 1;
    game.year++;
  }

  if (game.research) {
  const researchBonus = Math.min(
  0.25,
  getEmployeeSkill("Research") * 0.025
);

game.research.remaining -= 1 + researchBonus;

    if (game.research.remaining <= 0) {
      const finished = technologies.find(
        t => t.id === game.research.id
      );

      if (finished) {
        game.unlocked.push(finished.id);
        game.researchHistory.push(finished.id);

        alert(
          "Research completed!\n\n" +
          finished.name + "\n\n" +
          "New capability unlocked: " + finished.unlocks
        );
      }

      game.research = null;
    }
  }

  updateDate();
  updateCash();
  navigate(game.page);
}



// NAVIGATION
// ======================================================
// COMPLETE GAME NAVIGATION
// ======================================================

const pages = {
  overview: {
    title: "Company Overview",
    render: overviewPage
  },

  finance: {
    title: "Finance & Treasury",
    render: financePage
  },

  employees: {
    title: "People & Organisation",
    render: employeesPage
  },

  workshop: {
    title: "Vehicle Workshop",
    render: workshopPage
  },

  engines: {
    title: "Engine Development",
    render: enginePage
  },

  technology: {
    title: "Research & Development",
    render: technologyPage
  },

  engineering: {
    title: "Engineering & Intellectual Property",
    render: engineeringPage
  },

  manufacturing: {
    title: "Manufacturing",
    render: manufacturingPage
  },

  suppliers: {
    title: "Suppliers & Purchasing",
    render: suppliersPage
  },

  production: {
    title: "Production & Sales",
    render: productionPage
  },

  marketing: {
    title: "Marketing & Sales",
    render: marketingPage
  },

  market: {
    title: "Market & Competitors",
    render: marketPage
  },

  saves: {
    title: "Save Manager",
    render: saveManagerPage
  },

  powertrainTech: {
    title: "Powertrain Technology",
    render: () => departmentTechnologyPage("powertrain")
  },

  vehicleTech: {
    title: "Vehicle Technology",
    render: () => departmentTechnologyPage("vehicle")
  },

  interiorTech: {
    title: "Interior Technology",
    render: () => departmentTechnologyPage("interior")
  },

  manufacturingTech: {
    title: "Manufacturing Technology",
    render: () => departmentTechnologyPage("manufacturing")
  }
};

function navigate(page) {
  if (!pages[page]) return;

  game.page = page;

  document.getElementById("page-title").textContent = pages[page].title;
  document.getElementById("page-content").innerHTML = pages[page].render();
 if (page === "engines") {
  updateEngineEstimate();
}

if (page === "workshop") {
  updateVehicleEstimate();
}

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.page === page);
  });

  updateCash();
}

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => navigate(button.dataset.page));
});

document.getElementById("advance").addEventListener("click", advanceMonth);
document.getElementById("open-saves").addEventListener("click", () => navigate("saves"));

// ======================================================
// EXTENDED COMPANY MANAGEMENT SYSTEMS
// ======================================================

Object.assign(game, {
  // FINANCE
  financeHistory: [],
  financeLedger: [],
  loans: [],
  totalBorrowed: 0,
  totalLoanRepayments: 0,

  // EMPLOYEES
  employees: [
    {
      id: 1,
      name: "Company Founder",
      role: "Founder",
      department: "Management",
      skill: 2,
      experience: 1,
      salary: 0,
      assignment: "Management"
    }
  ],
  nextEmployeeId: 2,

  // MANUFACTURING
  factories: [
    {
      id: 1,
      name: "Founder's Garage",
      type: "Workshop",
      capacity: 30,
      efficiency: 0.90,
      equipment: 1,
      maintenance: 100,
      investment: 0
    }
  ],
  factoryInvestment: 0,
  manufacturingEfficiency: 1,

  // SUPPLIERS
  suppliers: [
    {
      id: "continental_metals",
      name: "Continental Metals",
      country: "West Germany",
      specialty: "Steel & Aluminium",
      price: 1.00,
      quality: 1.00,
      reliability: 0.94
    },
    {
      id: "american_industrial",
      name: "American Industrial Supply",
      country: "United States",
      specialty: "General Components",
      price: 0.96,
      quality: 0.92,
      reliability: 0.91
    },
    {
      id: "nippon_precision",
      name: "Nippon Precision Works",
      country: "Japan",
      specialty: "Precision Components",
      price: 1.09,
      quality: 1.12,
      reliability: 0.97
    },
    {
      id: "british_materials",
      name: "British Materials Group",
      country: "United Kingdom",
      specialty: "Interior & Trim",
      price: 0.98,
      quality: 1.03,
      reliability: 0.90
    }
  ],

  supplierSelection: {
    steel: "continental_metals",
    components: "american_industrial",
    precision: "nippon_precision",
    interior: "british_materials"
  },

  supplierContracts: [],

  // MARKETING
  brandReputation: 20,
  brandAwareness: 5,
  marketReach: 1,
  marketingCampaigns: [],
  marketingBudget: 0,

  // MARKET
  marketSegments: [
    {
      id: "economy",
      name: "Economy Buyers",
      description: "Price-conscious customers looking for affordable, dependable transport.",
      interest: 1.25,
      priceSensitivity: 1.4,
      preferredCharacters: ["Economy", "Family"]
    },
    {
      id: "family",
      name: "Family Buyers",
      description: "Customers prioritising practicality, comfort and everyday usability.",
      interest: 1.15,
      priceSensitivity: 1.0,
      preferredCharacters: ["Family", "Economy"]
    },
    {
      id: "executive",
      name: "Executive Buyers",
            description: "Customers interested in refinement, equipment and prestige.",
      interest: 0.75,
      priceSensitivity: 0.75,
      preferredCharacters: ["Luxury"]
    },
    {
      id: "enthusiast",
      name: "Driving Enthusiasts",
      description: "Customers who value performance, engineering and distinctive vehicles.",
      interest: 0.70,
      priceSensitivity: 0.65,
      preferredCharacters: ["Sport", "Performance"]
    },
    {
      id: "utility",
      name: "Utility & Off-road Buyers",
      description: "Customers looking for capability, durability and versatility.",
      interest: 0.65,
      priceSensitivity: 0.90,
      preferredCharacters: ["Off-road"]
    }
  ],

  competitors: [
    {
      name: "Northstar Automotive",
      country: "United States",
      reputation: 62,
      strength: 1.15,
      priceLevel: 1.00,
      segment: "economy"
    },
    {
      name: "Rheinland Motor Company",
      country: "West Germany",
      reputation: 74,
      strength: 1.30,
      priceLevel: 1.20,
      segment: "executive"
    },
    {
      name: "Pacific Motors",
      country: "Japan",
      reputation: 68,
      strength: 1.25,
      priceLevel: 0.90,
      segment: "family"
    },
    {
      name: "Sterling Automotive",
      country: "United Kingdom",
      reputation: 70,
      strength: 0.90,
      priceLevel: 1.35,
      segment: "executive"
    }
  ],

  // ENGINEERING & INTELLECTUAL PROPERTY
  patents: [],
  licensingContracts: [],
  partnerships: [],
  nextContractId: 1,

  // COMPANY PERFORMANCE
  lastMonthBusinessReport: null,
  cumulativeMarketingSpend: 0,
  cumulativePayroll: 0,
  cumulativeLicensingIncome: 0
});

// ======================================================
// MOTORWORKS COMPLETE MANAGEMENT & ECONOMY REPAIR
// This final integration layer replaces incomplete legacy
// helpers while preserving the existing workshop/research UI.
// ======================================================

// ---------- Core compatibility and company helpers ----------
function requirementsMet(tech) {
  const requirements = Array.isArray(tech?.requires)
    ? tech.requires
    : Array.isArray(tech?.prerequisites) ? tech.prerequisites : [];
  return requirements.every(id => researched(id));
}

function getSupplier(id) {
  return (game.suppliers || []).find(s => s.id === id) || null;
}

function getSelectedSuppliers() {
  const selection = game.supplierSelection || {};
  const ids = [...new Set(Object.values(selection).filter(Boolean))];
  return ids.map(getSupplier).filter(Boolean);
}

function getSupplierCostMultiplier() {
  const suppliers = getSelectedSuppliers();
  if (!suppliers.length) return 1;
  return suppliers.reduce((sum, s) => sum + (Number(s.price) || 1), 0) / suppliers.length;
}

function getSupplierQualityMultiplier() {
  const suppliers = getSelectedSuppliers();
  if (!suppliers.length) return 1;
  return suppliers.reduce((sum, s) => sum + (Number(s.quality) || 1), 0) / suppliers.length;
}

function getSupplierReliability() {
  const suppliers = getSelectedSuppliers();
  if (!suppliers.length) return 0.9;
  return suppliers.reduce((sum, s) => {
    let value = Number(s.reliability);
    if (!Number.isFinite(value)) value = 0.9;
    if (value > 1) value /= 100;
    return sum + Math.max(0.5, Math.min(1, value));
  }, 0) / suppliers.length;
}

function getEmployeeSkill(department) {
  const employees = game.employees || [];
  const wanted = String(department || '').toLowerCase();
  return employees.reduce((total, employee) => {
    const assigned = String(employee.department || employee.assignment || '').toLowerCase();
    const role = String(employee.role || '').toLowerCase();
    const matches = wanted === 'engineering'
      ? /engineering|engineer|design/.test(assigned + ' ' + role)
      : wanted === 'research'
        ? /research|development|scientist/.test(assigned + ' ' + role)
        : wanted === 'manufacturing'
          ? /manufactur|production|factory/.test(assigned + ' ' + role)
          : wanted === 'marketing' || wanted === 'sales'
            ? /market|sales|commercial/.test(assigned + ' ' + role)
            : assigned.includes(wanted) || role.includes(wanted);
    return total + (matches ? Math.max(0, Number(employee.skill) || 0) : 0);
  }, 0);
}

function getMonthlyPayroll() {
  return (game.employees || []).reduce((sum, employee) =>
    sum + Math.max(0, Number(employee.salary) || 0), 0);
}

function getTotalFactoryCapacity() {
  const factories = game.factories || [];
  if (!factories.length) return Math.max(0, Number(game.factoryCapacity) || 0);
  return factories.reduce((sum, factory) =>
    sum + Math.max(0, Math.floor(Number(factory.capacity) || 0)), 0);
}

function getTotalInventory() {
  return (game.models || []).reduce((sum, model) =>
    sum + Math.max(0, Number(model.inventory) || 0), 0);
}

function getLoanBalance() {
  return (game.loans || []).reduce((sum, loan) => sum + Math.max(0, Number(loan.balance) || 0), 0);
}

function getCompanyValuation() {
  const assets = Math.max(0, Number(game.cash) || 0) +
    Math.max(0, Number(game.inventoryValue) || 0) +
    (game.factories || []).reduce((sum, f) => sum + Math.max(0, Number(f.investment) || 0), 0) * 0.75;
  const intangible = (game.engines || []).length * 180000 +
    (game.models || []).length * 250000 +
    (game.patents || []).length * 100000 +
    Math.max(0, Number(game.brandReputation) || 0) * 18000;
  return Math.max(0, Math.round(assets + intangible - getLoanBalance()));
}

function addLedgerEntry(category, description, amount) {
  if (!Array.isArray(game.financeLedger)) game.financeLedger = [];
  const value = Number(amount) || 0;
  game.financeLedger.unshift({
    month: game.month,
    year: game.year,
    category: String(category || 'General'),
    description: String(description || ''),
    amount: value,
    balance: Number(game.cash) || 0
  });
  if (game.financeLedger.length > 250) game.financeLedger.length = 250;
}

function managementNotice(message) {
  if (typeof alert === 'function') alert(message);
}

function managementNumber(id, fallback = 0) {
  const el = document.getElementById(id);
  const value = Number(el?.value);
  return Number.isFinite(value) ? value : fallback;
}

// ---------- Finance & treasury ----------
function financePage() {
  const ledger = game.financeLedger || [];
  const recent = ledger.slice(0, 12);
  const loans = game.loans || [];
  return `
    <div class="management-hero"><div><span class="management-eyebrow">CORPORATE FINANCE</span><h2>Finance & Treasury</h2><p>Manage liquidity, borrowing, operating performance and the financial history of the company.</p></div><div class="management-hero-icon">$</div></div>
    <div class="management-stats">
      <div><span>AVAILABLE CASH</span><strong>${money(game.cash)}</strong></div>
      <div><span>COMPANY VALUATION</span><strong>${money(getCompanyValuation())}</strong></div>
      <div><span>OUTSTANDING DEBT</span><strong>${money(getLoanBalance())}</strong></div>
      <div><span>MONTHLY PAYROLL</span><strong>${money(getMonthlyPayroll())}</strong></div>
    </div>
    <div class="management-columns">
      <section class="management-card"><h3>Company borrowing</h3><p>Loans provide capital now, but create monthly repayments and interest costs.</p>
        <label>LOAN AMOUNT</label><input id="loan-amount" type="number" min="10000" step="10000" value="1000000">
        <label>ANNUAL INTEREST RATE (%)</label><input id="loan-rate" type="number" min="1" max="40" step="0.5" value="9">
        <label>TERM (MONTHS)</label><select id="loan-term"><option value="24">24 months</option><option value="36" selected>36 months</option><option value="60">60 months</option><option value="84">84 months</option></select>
        <button class="action-button" onclick="takeCompanyLoan()">Arrange financing</button>
      </section>
      <section class="management-card"><h3>Financial position</h3>
        <div class="management-row"><span>Vehicle inventory</span><strong>${money(game.inventoryValue || 0)}</strong></div>
        <div class="management-row"><span>Total revenue</span><strong>${money(game.totalRevenue || 0)}</strong></div>
        <div class="management-row"><span>Latest-month production cash spend</span><strong>${money(game.monthlyReport?.manufacturingExpenses || 0)}</strong></div>
        <div class="management-row"><span>Latest-month cost of vehicles sold</span><strong>${money(game.monthlyReport?.costOfGoodsSold || 0)}</strong></div>
        <div class="management-row"><span>Licensing income</span><strong>${money(game.cumulativeLicensingIncome || 0)}</strong></div>
        <div class="management-row"><span>Cumulative payroll</span><strong>${money(game.cumulativePayroll || 0)}</strong></div>
        <div class="management-row"><span>Marketing expenditure</span><strong>${money(game.cumulativeMarketingSpend || 0)}</strong></div>
      </section>
          </div>
    <section class="management-card"><h3>Outstanding loans</h3>${loans.length ? loans.map(l => `<div class="management-row"><span>${escapeHTML(l.name)} · ${(Number(l.annualInterest) * 100).toFixed(1)}% APR</span><strong>${money(l.balance)} · ${l.monthsRemaining} months</strong></div>`).join('') : '<p>The company has no outstanding loans.</p>'}</section>
    <section class="management-card"><h3>Recent financial activity</h3>${recent.length ? recent.map(e => `<div class="management-row"><span>${e.month}/${e.year} · ${escapeHTML(e.category)} — ${escapeHTML(e.description)}</span><strong>${e.amount < 0 ? '−' : '+'}${money(Math.abs(e.amount))}</strong></div>`).join('') : '<p>No transactions recorded yet. Activity will appear after the first month.</p>'}</section>`;
}

function takeCompanyLoan() {
  const amount = Math.round(managementNumber('loan-amount'));
  const rate = managementNumber('loan-rate', 9) / 100;
  const months = Math.floor(managementNumber('loan-term', 36));
  if (amount < 10000 || amount > 50000000 || rate < 0.01 || rate > 0.4 || months < 12) {
    managementNotice('Enter a valid loan amount, interest rate and term.'); return;
  }
  if (!confirm(`Borrow ${money(amount)} at ${(rate * 100).toFixed(1)}% annual interest for ${months} months?`)) return;
  const monthlyRate = rate / 12;
  const payment = monthlyRate === 0 ? amount / months : amount * monthlyRate / (1 - Math.pow(1 + monthlyRate, -months));
  const loan = { id: game.nextLoanId++, name: `Business Loan ${game.nextLoanId - 1}`, originalAmount: amount, balance: amount, annualInterest: rate, monthlyPayment: Math.ceil(payment), monthsRemaining: months };
  game.loans.push(loan);
  game.cash += amount;
  game.totalBorrowed = (game.totalBorrowed || 0) + amount;
  addLedgerEntry('Financing', `Loan proceeds — ${loan.name}`, amount);
  updateCash(); navigate('finance');
}

// ---------- People & organisation ----------
const employeeRoles = [
  { role: 'Vehicle Engineer', department: 'Engineering', salary: 4200, skill: 2 },
  { role: 'Engine Engineer', department: 'Engineering', salary: 4600, skill: 2 },
  { role: 'Research Specialist', department: 'Research', salary: 3900, skill: 2 },
  { role: 'Production Manager', department: 'Manufacturing', salary: 3600, skill: 2 },
  { role: 'Factory Technician', department: 'Manufacturing', salary: 2500, skill: 1 },
  { role: 'Marketing Manager', department: 'Marketing', salary: 3400, skill: 2 },
  { role: 'Sales Manager', department: 'Sales', salary: 3200, skill: 2 }
];

function employeesPage() {
  const people = game.employees || [];
  return `<div class="management-hero"><div><span class="management-eyebrow">PEOPLE & ORGANISATION</span><h2>Build your team</h2><p>Specialists improve the departments they work in. Salaries are paid automatically each month.</p></div><div class="management-hero-icon">♙</div></div>
    <div class="management-stats"><div><span>EMPLOYEES</span><strong>${people.length}</strong></div><div><span>MONTHLY PAYROLL</span><strong>${money(getMonthlyPayroll())}</strong></div><div><span>ENGINEERING SKILL</span><strong>${getEmployeeSkill('Engineering').toFixed(1)}</strong></div><div><span>MANUFACTURING SKILL</span><strong>${getEmployeeSkill('Manufacturing').toFixed(1)}</strong></div></div>
    <section class="management-card"><h3>Recruit a specialist</h3><label>POSITION</label><select id="hire-role">${employeeRoles.map((r,i)=>`<option value="${i}">${r.role} · ${r.department} · ${money(r.salary)}/month</option>`).join('')}</select><label>EMPLOYEE NAME</label><input id="hire-name" type="text" maxlength="32" placeholder="Enter a name (optional)"><button class="action-button" onclick="hireEmployee()">Hire specialist</button></section>
    <section class="management-card"><h3>Current workforce</h3>${people.map(p=>`<div class="management-row"><span><strong>${escapeHTML(p.name)}</strong><br><small>${escapeHTML(p.role)} · ${escapeHTML(p.department)} · ${Number(p.experience || 0).toFixed(1)} years experience</small></span><span>Skill ${p.skill}/10<br>${money(p.salary)}/mo ${p.id === 1 ? '' : `<button class="secondary-button" onclick="dismissEmployee(${p.id})">Dismiss</button>`}</span></div>`).join('')}</section>`;
}

function hireEmployee() {
  const index = Math.floor(managementNumber('hire-role'));
  const role = employeeRoles[index];
  if (!role) return;
  if (game.employees.length >= 40) { managementNotice('Your organisation has reached its current hiring limit of 40 employees.'); return; }
  const name = document.getElementById('hire-name')?.value.trim() || `${role.role} ${game.nextEmployeeId}`;
  if (game.cash < role.salary * 3) { managementNotice('Keep at least three months of this employee’s salary in reserve before hiring.'); return; }
  if (!confirm(`Hire ${name} as ${role.role}?\nMonthly salary: ${money(role.salary)}`)) return;
  game.employees.push({ id: game.nextEmployeeId++, name, role: role.role, department: role.department, assignment: role.department, skill: role.skill, experience: 0, salary: role.salary });
  addLedgerEntry('Personnel', `Hired ${name}`, 0);
  navigate('employees');
}

function dismissEmployee(id) {
  const employee = game.employees.find(e => e.id === id);
  if (!employee || employee.id === 1) return;
  if (!confirm(`Dismiss ${employee.name}? Their monthly salary will no longer be paid.`)) return;
  game.employees = game.employees.filter(e => e.id !== id);
  navigate('employees');
}

// ---------- Manufacturing ----------
function manufacturingPage() {
  const factories = game.factories || [];
  return `<div class="management-hero"><div><span class="management-eyebrow">INDUSTRIAL OPERATIONS</span><h2>Manufacturing</h2><p>Expand capacity, maintain facilities and invest in better equipment. Capacity is shared by all active vehicle programmes.</p></div><div class="management-hero-icon">▦</div></div>
    <div class="management-stats"><div><span>FACTORIES</span><strong>${factories.length}</strong></div><div><span>MONTHLY CAPACITY</span><strong>${getTotalFactoryCapacity()}</strong></div><div><span>FACTORY EFFICIENCY</span><strong>${Math.round((factories.reduce((s,f)=>s+(Number(f.efficiency)||0),0)/Math.max(1,factories.length))*100)}%</strong></div><div><span>MANUFACTURING SKILL</span><strong>${getEmployeeSkill('Manufacturing').toFixed(1)}</strong></div></div>
    ${factories.map(f=>`<section class="management-card"><h3>${escapeHTML(f.name)}</h3><div class="management-row"><span>Capacity</span><strong>${f.capacity} vehicles/month</strong></div><div class="management-row"><span>Efficiency</span><strong>${Math.round(f.efficiency*100)}%</strong></div><div class="management-row"><span>Equipment level</span><strong>${f.equipment}</strong></div><div class="management-row"><span>Maintenance condition</span><strong>${f.maintenance}%</strong></div><button class="secondary-button" onclick="upgradeFactoryEquipment(${f.id})">Upgrade equipment · ${money(750000 * f.equipment)}</button><button class="secondary-button" onclick="maintainFactory(${f.id})">Perform maintenance · ${money(50000 + f.capacity*1500)}</button></section>`).join('')}
    <section class="management-card"><h3>Industrial expansion</h3><p>Build another small factory to increase capacity. Expansion requires a substantial investment and adds ongoing overhead.</p><button class="action-button" onclick="buildFactory()">Build factory · ${money(5000000)}</button><button class="secondary-button" onclick="expandFactory()">Expand existing factory · ${money(2500000)}</button></section>`;
}

function upgradeFactoryEquipment(id) {
  const f = game.factories.find(x=>x.id===id); if (!f) return;
  const cost = 750000 * Math.max(1, Number(f.equipment)||1);
  if (game.cash < cost) { managementNotice('Insufficient funds for this equipment upgrade.'); return; }
  if (!confirm(`Upgrade equipment at ${f.name} for ${money(cost)}?`)) return;
  game.cash -= cost; f.equipment = (f.equipment||1)+1; f.efficiency = Math.min(1.25, (Number(f.efficiency)||0.75)+0.08); f.investment = (f.investment||0)+cost;
  addLedgerEntry('Capital investment', `Equipment upgrade — ${f.name}`, -cost); updateCash(); navigate('manufacturing');
}

function maintainFactory(id) {
  const f = game.factories.find(x=>x.id===id); if (!f) return;
  const cost = 50000 + f.capacity*1500;
  if (game.cash < cost) { managementNotice('Insufficient funds for factory maintenance.'); return; }
  game.cash -= cost; f.maintenance = 100; f.efficiency = Math.min(1.25, (Number(f.efficiency)||0.75)+0.03);
  addLedgerEntry('Maintenance', `Factory maintenance — ${f.name}`, -cost); updateCash(); navigate('manufacturing');
}

function buildFactory() {
  const cost = 5000000;
  if (game.cash < cost) { managementNotice('Insufficient funds to build another factory.'); return; }
  if (game.factories.length >= 8) { managementNotice('The company has reached its current limit of eight factories.'); return; }
  if (!confirm(`Build a new small factory for ${money(cost)}? It adds 25 vehicles/month capacity and ${money(30000)} monthly overhead.`)) return;
  const id = Math.max(0,...game.factories.map(f=>f.id))+1;
  game.cash -= cost; game.factories.push({id,name:`Motorworks Plant ${id}`,type:'Assembly Plant',capacity:25,efficiency:0.82,equipment:1,maintenance:100,investment:cost});
  game.factoryInvestment += cost; game.monthlyOverhead += 30000; game.factoryCapacity = getTotalFactoryCapacity();
  addLedgerEntry('Capital investment', `New factory — Plant ${id}`, -cost); updateCash(); navigate('manufacturing');
}

// ---------- Suppliers & purchasing ----------
function suppliersPage() {
  const slots = [{id:'steel',label:'Metals & structural materials'},{id:'components',label:'General components'},{id:'precision',label:'Precision engineering'},{id:'interior',label:'Interior & trim'}];
  return `<div class="management-hero"><div><span class="management-eyebrow">PURCHASING & SUPPLY CHAIN</span><h2>Suppliers</h2><p>Choose industrial partners by balancing cost, quality and reliability. Supplier performance influences manufacturing cost, output and customer perception.</p></div><div class="management-hero-icon">⌁</div></div>
    <div class="management-stats"><div><span>AVERAGE COST INDEX</span><strong>${Math.round(getSupplierCostMultiplier()*100)}%</strong></div><div><span>AVERAGE QUALITY</span><strong>${getSupplierQualityMultiplier().toFixed(2)}×</strong></div><div><span>SUPPLY RELIABILITY</span><strong>${Math.round(getSupplierReliability()*100)}%</strong></div><div><span>AVAILABLE PARTNERS</span><strong>${game.suppliers.length}</strong></div></div>
    <section class="management-card"><h3>Supplier assignments</h3>${slots.map(slot=>`<div class="management-row"><label>${slot.label}</label><select onchange="selectSupplier('${slot.id}',this.value)">${game.suppliers.map(s=>`<option value="${s.id}" ${game.supplierSelection[slot.id]===s.id?'selected':''}>${escapeHTML(s.name)} · ${Math.round(s.price*100)}% cost</option>`).join('')}</select></div>`).join('')}</section>
    <section class="management-card"><h3>Supplier directory</h3>${game.suppliers.map(s=>`<div class="management-row"><span><strong>${escapeHTML(s.name)}</strong><br><small>${escapeHTML(s.country)} · ${escapeHTML(s.specialty)}</small></span><span>Cost ${Math.round(s.price*100)}%<br>Quality ${s.quality.toFixed(2)}× · Reliability ${Math.round(s.reliability*100)}%</span></div>`).join('')}</section>`;
}

function selectSupplier(category, supplierId) {
  if (!game.supplierSelection || !['steel','components','precision','interior'].includes(category) || !getSupplier(supplierId)) return;
  game.supplierSelection[category] = supplierId;
  navigate('suppliers');
}

// ---------- Marketing & sales ----------
function marketingPage() {
  const campaigns = game.marketingCampaigns || [];
  return `<div class="management-hero"><div><span class="management-eyebrow">BRAND & COMMERCIAL STRATEGY</span><h2>Marketing & Sales</h2><p>Build awareness, improve market reach and target the customers most likely to buy your vehicles. Campaigns run for three months.</p></div><div class="management-hero-icon">◉</div></div>
    <div class="management-stats"><div><span>BRAND REPUTATION</span><strong>${Math.round(game.brandReputation)}/100</strong></div><div><span>BRAND AWARENESS</span><strong>${Math.round(game.brandAwareness)}/100</strong></div><div><span>MARKET REACH</span><strong>${Number(game.marketReach).toFixed(2)}×</strong></div><div><span>MONTHLY PAYROLL</span><strong>${money(getMonthlyPayroll())}</strong></div></div>
    <section class="management-card"><h3>Launch advertising campaign</h3><label>CUSTOMER SEGMENT</label><select id="campaign-segment">${game.marketSegments.map(s=>`<option value="${s.id}">${escapeHTML(s.name)}</option>`).join('')}</select><label>MONTHLY BUDGET</label><select id="campaign-budget"><option value="10000">${money(10000)} · Local promotion</option><option value="25000" selected>${money(25000)} · Regional campaign</option><option value="50000">${money(50000)} · National campaign</option><option value="100000">${money(100000)} · Major launch campaign</option></select><button class="action-button" onclick="startMarketingCampaign()">Start 3-month campaign</button></section>
    <section class="management-card"><h3>Active campaigns</h3>${campaigns.length ? campaigns.map(c=>`<div class="management-row"><span>${escapeHTML(c.name)} · ${money(c.budget)}/month</span><strong>${c.monthsRemaining} months remaining</strong></div>`).join('') : '<p>No active campaigns. Advertising is optional but can help new models find customers.</p>'}</section>
    <section class="management-card"><h3>Commercial network</h3><div class="management-row"><span>Current dealership reach</span><strong>${Number(game.marketReach).toFixed(2)}×</strong></div><button class="secondary-button" onclick="expandSalesNetwork()">Expand sales network · ${money(500000)}</button></section>`;
}

function startMarketingCampaign() {
  const segmentId = document.getElementById('campaign-segment')?.value;
  const segment = game.marketSegments.find(s=>s.id===segmentId);
  const budget = managementNumber('campaign-budget',25000);
  if (!segment || budget < 10000) return;
  if (game.cash < budget*3) { managementNotice('Keep at least the full three-month campaign budget available before committing.'); return; }
  if (!confirm(`Run a campaign for ${segment.name}?\n${money(budget)} per month for three months.`)) return;
  game.marketingCampaigns.push({id:Date.now(),name:`${segment.name} campaign`,segment:segment.id,budget,monthsRemaining:3,awarenessGain:budget/10000});
  navigate('marketing');
}

function expandSalesNetwork() {
  const cost = 500000;
  if (game.cash < cost) { managementNotice('Insufficient funds to expand the sales network.'); return; }
  if (game.marketReach >= 2.5) { managementNotice('Your current sales network is already extensive.'); return; }
  if (!confirm(`Invest ${money(cost)} in additional dealers and distribution?`)) return;
  game.cash -= cost; game.marketReach = Math.min(2.5, game.marketReach+0.15); game.dealerships = (game.dealerships||1)+1;
  addLedgerEntry('Commercial investment','Dealership and distribution expansion',-cost); updateCash(); navigate('marketing');
}

// ---------- Market & competitors ----------
function marketPage() {
  const focus = game.marketFocus || 'general';
  return `<div class="management-hero"><div><span class="management-eyebrow">INDUSTRY INTELLIGENCE</span><h2>Market & Competitors</h2><p>Customer segments have different priorities and price sensitivity. Choose a strategic focus and position your vehicles accordingly.</p></div><div class="management-hero-icon">◎</div></div>
    <section class="management-card"><h3>Company market strategy</h3><label>PRIMARY MARKET FOCUS</label><select id="market-focus"><option value="general" ${focus==='general'?'selected':''}>Broad market</option>${game.marketSegments.map(s=>`<option value="${s.id}" ${focus===s.id?'selected':''}>${escapeHTML(s.name)}</option>`).join('')}</select><button class="action-button" onclick="setMarketFocus()">Set market focus</button></section>
    <section class="management-card"><h3>Customer segments</h3>${game.marketSegments.map(s=>`<div class="management-row"><span><strong>${escapeHTML(s.name)}</strong><br><small>${escapeHTML(s.description)}</small><br><small>Interested in: ${escapeHTML((s.preferredCharacters || []).join(', '))}</small></span><strong>${Math.round(s.interest*100)} index</strong></div>`).join('')}</section>
    <section class="management-card"><h3>Competitor landscape</h3>${game.competitors.map(c=>`<div class="management-row"><span><strong>${escapeHTML(c.name)}</strong><br><small>${escapeHTML(c.country || 'International')} · ${escapeHTML(c.segment)}</small></span><span>Reputation ${Math.round(c.reputation || 50)}/100<br>Strength ${Number(c.strength).toFixed(2)}× · Price ${Number(c.priceLevel).toFixed(2)}×</span></div>`).join('')}</section>
    <section class="management-card"><h3>Your market position</h3><div class="management-row"><span>Active vehicle models</span><strong>${game.models.filter(m=>m.launched && m.status==='Active').length}</strong></div><div class="management-row"><span>Vehicles sold to date</span><strong>${game.totalVehiclesSold}</strong></div><div class="management-row"><span>Brand reputation</span><strong>${Math.round(game.brandReputation)}/100</strong></div></section>`;
}

function setMarketFocus() {
  const value = document.getElementById('market-focus')?.value || 'general';
  game.marketFocus = value;
  navigate('market');
}

// ---------- Engineering & intellectual property ----------
function engineeringPage() {
  const contracts = game.licensingContracts || [];
  const patents = game.patents || [];
  return `<div class="management-hero"><div><span class="management-eyebrow">ENGINEERING & INTELLECTUAL PROPERTY</span><h2>Engineering assets</h2><p>Your engines and technical inventions are company assets. License designs for recurring royalties or protect important inventions with patents.</p></div><div class="management-hero-icon">⚙</div></div>
    <div class="management-stats"><div><span>ENGINE DESIGNS</span><strong>${game.engines.length}</strong></div><div><span>PATENTS</span><strong>${patents.length}</strong></div><div><span>ACTIVE LICENSES</span><strong>${contracts.filter(c=>c.monthsRemaining>0).length}</strong></div><div><span>LIFETIME ROYALTIES</span><strong>${money(game.cumulativeLicensingIncome||0)}</strong></div></div>
    <section class="management-card"><h3>License an engine design</h3><p>Offer another manufacturer permission to use one of your engine designs. This creates monthly royalty income for the agreed term.</p><label>ENGINE DESIGN</label><select id="license-engine">${game.engines.map((e,i)=>`<option value="${i}">${escapeHTML(e.name)} · ${e.horsepower} hp</option>`).join('')}</select><label>ROYALTY RATE</label><select id="license-royalty"><option value="3">3% · Easier to attract a licensee</option><option value="5" selected>5% · Balanced agreement</option><option value="8">8% · Premium terms</option></select><label>ESTIMATED MONTHLY UNITS</label><select id="license-units"><option value="5">5 units</option><option value="15" selected>15 units</option><option value="30">30 units</option><option value="60">60 units</option></select><label>CONTRACT LENGTH</label><select id="license-term"><option value="24">2 years</option><option value="36" selected>3 years</option><option value="60">5 years</option></select><button class="action-button" onclick="createEngineLicense()">Offer licensing agreement</button></section>
    <section class="management-card"><h3>Register an engineering patent</h3><label>INVENTION / TECHNOLOGY NAME</label><input id="patent-name" maxlength="60" placeholder="Describe your invention"><label>PROTECTION COST</label><strong>${money(150000)}</strong><button class="secondary-button" onclick="registerEnginePatent()">Register patent</button><p>Patents are an intellectual-property record in this version; licensing individual patented technologies can be expanded later.</p></section>
    <section class="management-card"><h3>Engine licensing agreements</h3>${contracts.length ? contracts.map(c=>`<div class="management-row"><span><strong>${escapeHTML(c.engineName)}</strong><br><small>${c.royalty}% royalty · ${c.monthlyUnits} estimated units/month</small></span><strong>${c.monthsRemaining} months · ${c.status||'Active'}</strong></div>`).join('') : '<p>No licensing agreements yet.</p>'}</section>
    <section class="management-card"><h3>Registered patents</h3>${patents.length ? patents.map(p=>`<div class="management-row"><span>${escapeHTML(p.name)}</span><strong>${p.year}</strong></div>`).join('') : '<p>No patents registered.</p>'}</section>`;
}

function createEngineLicense() {
  const index = Math.floor(managementNumber('license-engine'));
  const engine = game.engines[index];
  const royalty = managementNumber('license-royalty',5);
  const units = managementNumber('license-units',15);
  const months = managementNumber('license-term',36);
  if (!engine || royalty < 1 || royalty > 15 || units < 1) return;
  if (game.licensingContracts.some(c=>c.engineName===engine.name && c.monthsRemaining>0)) { managementNotice('This engine already has an active licensing agreement.'); return; }
  if (!confirm(`Offer ${engine.name} for licensing?\nRoyalty: ${royalty}%\nEstimated licensee volume: ${units} units/month\nTerm: ${months} months.`)) return;
  game.licensingContracts.push({id:game.nextContractId++,engineName:engine.name,royalty,monthlyUnits:units,monthsRemaining:months,status:'Active'});
  navigate('engineering');
}

function registerEnginePatent() {
  const name = document.getElementById('patent-name')?.value.trim();
  const cost = 150000;
  if (!name) { managementNotice('Enter the name of the invention you want to register.'); return; }
  if (game.patents.some(p=>p.name.toLowerCase()===name.toLowerCase())) { managementNotice('That invention is already registered.'); return; }
  if (game.cash < cost) { managementNotice('Insufficient funds to register this patent.'); return; }
  if (!confirm(`Register patent “${name}” for ${money(cost)}?`)) return;
  game.cash -= cost; game.patents.push({id:game.patents.length+1,name,year:game.year});
  addLedgerEntry('Intellectual property',`Patent registration — ${name}`,-cost); updateCash(); navigate('engineering');
}

// ---------- Corrected demand model ----------
function calculateVehicleDemand(model) {
  if (!model) return 0;
  const segments = game.marketSegments || [];
  const preferred = segments.filter(s=>(s.preferredCharacters||[]).includes(model.character));
  const focus = game.marketFocus || 'general';
  let segmentFactor = preferred.length ? Math.max(...preferred.map(s=>Number(s.interest)||1)) : 0.85;
  if (focus !== 'general') {
    const selected = segments.find(s=>s.id===focus);
    if (selected) segmentFactor *= (selected.preferredCharacters||[]).includes(model.character) ? 1.25 : 0.78;
  }
  // A viable new manufacturer needs a real customer pool; modifiers below
  // still determine how much of that market each individual model captures.
  let demand = 30 * segmentFactor;
  const bodyFactors = { 'Sedan':1.05,'Hatchback':1.12,'Estate / Wagon':1.02,'SUV':1.08,'Sports Car':0.72,'Coupe':0.82,'Convertible':0.70 };
  const characterFactors = { Economy:1.18,Family:1.12,Luxury:0.82,Sport:0.88,Performance:0.82,'Off-road':0.9 };
  demand *= bodyFactors[model.body] || 1;
  demand *= characterFactors[model.character] || 1;
  const suggested = Math.max(1,Number(model.suggestedPrice)||1);
  const priceRatio = Math.max(0,Number(model.askingPrice||suggested))/suggested;
  const priceSensitivity = preferred.length ? Math.max(...preferred.map(s=>Number(s.priceSensitivity)||1)) : 1;
  demand *= Math.max(0.25, 1 - Math.max(0,priceRatio-1)*0.9*priceSensitivity + Math.max(0,1-priceRatio)*0.35);
  demand *= 0.75 + (Number(game.brandReputation)||20)/160;
  demand *= 0.85 + (Number(game.brandAwareness)||5)/180;
  demand *= Math.max(0.6,Number(game.marketReach)||1);
  demand *= 0.9 + getSupplierQualityMultiplier()*0.1;
  const activeCampaigns = (game.marketingCampaigns||[]).filter(c=>c.monthsRemaining>0 && (!preferred.length || preferred.some(s=>s.id===c.segment)));
  demand *= 1 + Math.min(0.35,activeCampaigns.reduce((sum,c)=>sum+(Number(c.awarenessGain)||0)*0.018,0));
  const competition = (game.competitors||[]).filter(c=>!c.segment || preferred.some(s=>s.id===c.segment) || c.segment===model.character);
  const pressure = competition.reduce((sum,c)=>sum+Math.max(0,Number(c.strength)||1),0);
  demand *= Math.max(0.65,1-pressure*0.025);
  const age = Math.max(0,game.year-(Number(model.launchYear||model.year)||game.year));
  if (age>5) demand*=0.92;
  if (age>9) demand*=0.82;
  if (age>14) demand*=0.72;
  demand *= 1 + Math.min(0.18,(getEmployeeSkill('Marketing')+getEmployeeSkill('Sales'))*0.012);
  return Math.max(0,Math.round(demand));
}

// ---------- Corrected factory expansion ----------
function expandFactory() {
  const factory = (game.factories||[])[0];
  if (!factory) { buildFactory(); return; }
  const cost = 2500000;
  if (game.cash < cost) { managementNotice('Your company cannot afford this factory expansion.'); return; }
  if (!confirm(`Expand ${factory.name}?\nInvestment: ${money(cost)}\nAdditional capacity: 20 vehicles/month.`)) return;
  game.cash -= cost; factory.capacity += 20; factory.investment = (factory.investment||0)+cost;
  game.factoryInvestment = (game.factoryInvestment||0)+cost; game.factoryCapacity = getTotalFactoryCapacity();
  addLedgerEntry('Capital investment','Factory capacity expansion',-cost); updateCash(); navigate('manufacturing');
}

// ---------- Corrected monthly simulation ----------
function processMonthlyOperations() {
  const report = { month:game.month,year:game.year,produced:0,sold:0,revenue:0,licensingRevenue:0,manufacturingExpenses:0,costOfGoodsSold:0,overhead:Number(game.monthlyOverhead)||0,payroll:getMonthlyPayroll(),marketing:0,loanPayments:0,loanInterest:0,net:0 };
  (game.models||[]).forEach(m=>{m.lastMonthProduced=0;m.lastMonthSold=0;m.monthlyRevenue=0;});
  const factories = game.factories || [];
  let capacity = getTotalFactoryCapacity();
  const avgEfficiency = factories.length ? factories.reduce((s,f)=>s+Math.max(0.5,Number(f.efficiency)||0.75),0)/factories.length : 1;
  const equipmentBonus = factories.length ? factories.reduce((s,f)=>s+Math.max(1,Number(f.equipment)||1),0)/factories.length : 1;
  const maintenanceFactor = factories.length ? factories.reduce((s,f)=>s+Math.max(0.55,Math.min(1,Number(f.maintenance??100)/100)),0)/factories.length : 1;
  const skillBonus = Math.min(0.2,getEmployeeSkill('Manufacturing')*0.015);
  capacity = Math.max(0,Math.floor(capacity*getSupplierReliability()*maintenanceFactor));
  const productionEfficiency = Math.max(0.65,Math.min(1.45,avgEfficiency + skillBonus + (equipmentBonus-1)*0.035));
  const supplierCost = getSupplierCostMultiplier();
  // Share constrained factory output fairly across active models. The old
  // sequential allocation let the first model in the catalogue consume all
  // available capacity before later models received anything.
  const productionCandidates = (game.models||[]).filter(model =>
    model.launched && model.status!=='Discontinued' &&
    Math.max(0,Math.floor(Number(model.productionPlan)||0))>0 &&
    Math.max(0,Number(model.productionCost)||0)>0
  ).map(model => ({
    model,
    remaining: Math.max(0,Math.floor(Number(model.productionPlan)||0)),
    unitCost: Math.max(1,Math.round(Number(model.productionCost)*supplierCost/productionEfficiency))
  }));

  while (capacity>0 && productionCandidates.some(candidate => candidate.remaining>0)) {
    let producedThisPass = false;
    for (const candidate of productionCandidates) {
      if (capacity<=0) break;
      if (candidate.remaining<=0 || game.cash<candidate.unitCost) continue;
      const model = candidate.model;
      const previousStock = Math.max(0,Number(model.inventory)||0);
      const previousUnitCost = Math.max(0,Number(model.inventoryUnitCost||model.lastProductionUnitCost||model.productionCost)||candidate.unitCost);
      game.cash -= candidate.unitCost;
      report.manufacturingExpenses += candidate.unitCost;
      model.inventoryUnitCost = previousStock>0
        ? ((previousStock*previousUnitCost)+candidate.unitCost)/(previousStock+1)
        : candidate.unitCost;
      model.inventory = previousStock+1;
      model.lifetimeProduced = (Number(model.lifetimeProduced)||0)+1;
      model.lastMonthProduced = (Number(model.lastMonthProduced)||0)+1;
      model.lastProductionUnitCost = candidate.unitCost;
      candidate.remaining--;
      report.produced++;
      capacity--;
      producedThisPass = true;
    }
    // Prevent an endless loop if no remaining model can be financed.
    if (!producedThisPass) break;
  }
  for (const model of game.models) {
    const stock = Math.max(0,Number(model.inventory)||0);
    if (!stock) continue;
    const sold = Math.min(stock,calculateVehicleDemand(model));
    const price = Math.max(0,Number(model.askingPrice||model.suggestedPrice)||0);
    const sales = sold*price;
    const inventoryUnitCost = Math.max(0,Number(model.inventoryUnitCost||model.lastProductionUnitCost||model.productionCost)||0);
    report.costOfGoodsSold += sold * inventoryUnitCost;
    model.inventory = stock-sold;
    model.lifetimeSold = (Number(model.lifetimeSold)||0)+sold;
    model.lastMonthSold = sold; model.monthlyRevenue = sales;
    report.sold += sold; report.revenue += sales;
  }
  for (const contract of (game.licensingContracts||[])) {
    if (contract.monthsRemaining<=0) continue;
    const engine = game.engines.find(e=>e.name===contract.engineName);
    if (!engine) continue;
    const unitValue = Math.max(1000,(Number(engine.horsepower)||0)*180);
    report.licensingRevenue += Math.max(0,Number(contract.monthlyUnits)||0)*unitValue*Math.max(0,Number(contract.royalty)||0)/100;
    contract.monthsRemaining--;
    if (contract.monthsRemaining<=0) contract.status='Expired';
  }
  for (const campaign of (game.marketingCampaigns||[])) {
    if (campaign.monthsRemaining<=0) continue;
    report.marketing += Math.max(0,Number(campaign.budget)||0);
    campaign.monthsRemaining--;
    game.brandAwareness = Math.min(100,(Number(game.brandAwareness)||0)+(Number(campaign.awarenessGain)||0)*0.10);
  }
  game.marketingCampaigns = (game.marketingCampaigns||[]).filter(c=>c.monthsRemaining>0);
  for (const loan of (game.loans||[])) {
    if (loan.balance<=0) continue;
    const interest = loan.balance*(Number(loan.annualInterest)||0)/12;
    const payment = Math.min(loan.balance+interest,Math.max(0,Number(loan.monthlyPayment)||0));
    const principal = Math.max(0,payment-interest);
    report.loanInterest += interest; report.loanPayments += payment;
    loan.balance = Math.max(0,loan.balance-principal); loan.monthsRemaining--;
  }
  game.loans = (game.loans||[]).filter(l=>l.balance>0.5);
  const totalRevenue = report.revenue+report.licensingRevenue;
  // Profit recognises the cost of units sold, not the cost of all units produced.
  // Cash still paid the full manufacturing bill when production occurred.
  report.net = totalRevenue-report.costOfGoodsSold-report.overhead-report.payroll-report.marketing-report.loanInterest;
  game.cash += report.revenue+report.licensingRevenue-report.overhead-report.payroll-report.marketing-report.loanPayments;
  game.totalRevenue = (Number(game.totalRevenue)||0)+report.revenue;
  game.totalVehiclesSold = (Number(game.totalVehiclesSold)||0)+report.sold;
  game.totalVehiclesProduced = (Number(game.totalVehiclesProduced)||0)+report.produced;
  game.cumulativePayroll = (Number(game.cumulativePayroll)||0)+report.payroll;
  game.cumulativeMarketingSpend = (Number(game.cumulativeMarketingSpend)||0)+report.marketing;
  game.cumulativeLicensingIncome = (Number(game.cumulativeLicensingIncome)||0)+report.licensingRevenue;
  game.brandReputation = Math.max(5,Math.min(100,(Number(game.brandReputation)||20)+(report.sold>0?Math.min(0.25,report.sold*0.01):-0.03)));
  game.brandAwareness = Math.max(0,(Number(game.brandAwareness)||0)-0.05);
  (game.employees||[]).forEach(e=>{e.experience=(Number(e.experience)||0)+1/12;});
  game.inventoryValue = game.models.reduce((sum,m)=>sum+(Number(m.inventory)||0)*(Number(m.inventoryUnitCost||m.lastProductionUnitCost||m.productionCost)||0),0);
  report.monthName = new Date(game.year,game.month-1).toLocaleString('en-US',{month:'long',year:'numeric'});
  game.monthlyReport = { produced:report.produced,sold:report.sold,revenue:report.revenue,licensingRevenue:report.licensingRevenue,productionExpenses:report.manufacturingExpenses,manufacturingExpenses:report.manufacturingExpenses,costOfGoodsSold:report.costOfGoodsSold,overhead:report.overhead,payroll:report.payroll,marketing:report.marketing,loanPayments:report.loanPayments,loanInterest:report.loanInterest,operatingProfit:report.net,net:report.net,monthName:report.monthName };
  game.lastMonthBusinessReport = report;
  game.productionHistory.push({month:game.month,year:game.year,...game.monthlyReport});
  if (game.productionHistory.length>120) game.productionHistory.shift();
  addLedgerEntry('Sales','Vehicle sales',report.revenue);
  if(report.licensingRevenue) addLedgerEntry('Licensing','Engine royalties',report.licensingRevenue);
  if(report.manufacturingExpenses) addLedgerEntry('Manufacturing','Vehicle production cash spend',-report.manufacturingExpenses);
  if(report.overhead) addLedgerEntry('Operating expenses','Company overhead',-report.overhead);
  if(report.payroll) addLedgerEntry('Payroll','Employee salaries',-report.payroll);
  if(report.marketing) addLedgerEntry('Marketing','Advertising campaigns',-report.marketing);
  if(report.loanPayments) addLedgerEntry('Financing','Loan repayments',-report.loanPayments);
  return report;
}

// ---------- Safe UI refresh ----------
function updateCash() {
  const el = document.getElementById('cash');
  if (el) el.textContent = money(game.cash);
}

function updateDate() {
  const el = document.getElementById('game-date');
  if (el) el.textContent = new Date(game.year,game.month-1).toLocaleString('en-US',{month:'long',year:'numeric'}).toUpperCase();
}

// Keep the legacy single-factory capacity field synchronised.
game.factoryCapacity = getTotalFactoryCapacity();
if (!Array.isArray(game.financeLedger)) game.financeLedger = [];
if (!Array.isArray(game.financeHistory)) game.financeHistory = [];
if (!game.marketFocus) game.marketFocus = 'general';

// Apply the engineering team's development-efficiency bonus to vehicle programmes.
function calculateVehicleCosts(spec) {
  const costs = calculateVehicleCostsWithoutStaffBonus(spec);
  if (!spec || !costs || !costs.development) return costs;
  const discount = Math.min(0.20, getEmployeeSkill('Engineering') * 0.01);
  return { ...costs, development: Math.round(costs.development * (1 - discount) / 10000) * 10000 };
}

game.nextLoanId = Math.max(1, Number(game.nextLoanId) || 1);
game.nextEmployeeId = Math.max(2, Number(game.nextEmployeeId) || 2);

// ======================================================
// LOCAL SAVE SYSTEM
// ======================================================

const MOTORWORKS_SAVE_KEY = "motorworks_local_saves_v1";
const MOTORWORKS_SAVE_BACKUP_KEY = "motorworks_local_saves_backup_v1";
const MOTORWORKS_SAVE_VERSION = 3;
const MOTORWORKS_MANUAL_SLOTS = 5;
const MOTORWORKS_NEW_GAME_TEMPLATE = JSON.parse(JSON.stringify(game));

function resetGameForNewCompany() {
  const companyName = game.company;
  const country = game.country;
  Object.keys(game).forEach(key => delete game[key]);
  Object.assign(game, JSON.parse(JSON.stringify(MOTORWORKS_NEW_GAME_TEMPLATE)));
  game.company = companyName;
  game.country = country;
  game.page = "overview";
}

function getSaveStore() {
  const emptyStore = {
    version: MOTORWORKS_SAVE_VERSION,
    autosave: null,
    slots: Array.from({ length: MOTORWORKS_MANUAL_SLOTS }, (_, index) => ({
      id: index + 1,
      name: `Save Slot ${index + 1}`,
      savedAt: null,
      data: null
    }))
  };

  const normalizeStore = parsed => {
    if (!parsed || typeof parsed !== "object" || !Array.isArray(parsed.slots)) {
      throw new Error("The save index is not valid.");
    }
    const slots = emptyStore.slots.map((slot, index) => {
      const existing = parsed.slots.find(item => Number(item.id) === index + 1);
      if (!existing || !isValidMotorworksSave(existing.data)) return slot;
      return { ...slot, ...existing, id: index + 1 };
    });
    const autosave = isValidMotorworksSave(parsed.autosave) ? parsed.autosave : null;
    return { version: MOTORWORKS_SAVE_VERSION, autosave, slots };
  };

  try {
    const raw = localStorage.getItem(MOTORWORKS_SAVE_KEY);
    if (raw) return normalizeStore(JSON.parse(raw));
  } catch (error) {
    console.error("Primary Motorworks save index is damaged; checking its backup.", error);
  }

  try {
    const backup = localStorage.getItem(MOTORWORKS_SAVE_BACKUP_KEY);
    if (backup) {
      const recovered = normalizeStore(JSON.parse(backup));
      console.warn("Motorworks recovered the previous save index from its backup.");
      try { localStorage.setItem(MOTORWORKS_SAVE_KEY, JSON.stringify(recovered)); } catch (_) {}
      return recovered;
    }
  } catch (error) {
    console.error("Motorworks save backup is also unavailable:", error);
  }

  return emptyStore;
}

function writeSaveStore(store) {
  const serialized = JSON.stringify(store);
  try {
    const previous = localStorage.getItem(MOTORWORKS_SAVE_KEY);
    if (previous) {
      try {
        localStorage.setItem(MOTORWORKS_SAVE_BACKUP_KEY, previous);
      } catch (backupError) {
        // A full backup area should not prevent the primary save from being attempted.
        console.warn("Motorworks could not refresh its secondary save backup:", backupError);
      }
    }
    localStorage.setItem(MOTORWORKS_SAVE_KEY, serialized);
    return true;
  } catch (error) {
    console.error("Could not write Motorworks saves:", error);
    alert("Motorworks could not save to this browser. Your browser storage may be full or unavailable. Export a backup if possible.");
    return false;
  }
}

function makeGameSnapshot() {
  return JSON.parse(JSON.stringify(game));
}

function createSaveRecord(name) {
  return {
    format: "MOTORWORKS_SAVE",
    version: MOTORWORKS_SAVE_VERSION,
    savedAt: new Date().toISOString(),
    company: game.company || "Unnamed Company",
    date: { month: game.month, year: game.year },
    data: makeGameSnapshot()
  };
}

function isValidMotorworksSave(record) {
  if (!record || typeof record !== "object" || Array.isArray(record)) return false;
  if (record.format !== "MOTORWORKS_SAVE" || !record.data || typeof record.data !== "object" || Array.isArray(record.data)) return false;
  const version = Number(record.version || 1);
  if (!Number.isInteger(version) || version < 1 || version > MOTORWORKS_SAVE_VERSION) return false;

  const data = record.data;
  const optionalArrayFields = [
    "platforms", "researchHistory", "productionHistory", "financeHistory", "financeLedger",
    "loans", "employees", "suppliers", "supplierContracts", "marketingCampaigns",
    "marketSegments", "competitors", "licensingContracts", "patents", "factories"
  ];
  if (optionalArrayFields.some(key => data[key] !== undefined && !Array.isArray(data[key]))) return false;
  if (data.supplierSelection !== undefined && (!data.supplierSelection || typeof data.supplierSelection !== "object" || Array.isArray(data.supplierSelection))) return false;
  const month = Number(data.month);
  const year = Number(data.year);
  const cash = Number(data.cash);
  return (
    typeof data.company === "string" && data.company.trim().length > 0 &&
    Number.isInteger(month) && month >= 1 && month <= 12 &&
    Number.isInteger(year) && year >= 1980 && year <= 9999 &&
    Number.isFinite(cash) && cash >= -1e12 && cash <= 1e15 &&
    Array.isArray(data.models) && Array.isArray(data.engines) && Array.isArray(data.unlocked)
  );
}

function saveAutosave() {
  if (!game.company) return false;

  const store = getSaveStore();
  store.autosave = createSaveRecord("Autosave");
  const success = writeSaveStore(store);
  if (success) showSaveStatus("Autosaved");
  return success;
}

function saveToSlot(slotId) {
  const slot = Number(slotId);
  if (!Number.isInteger(slot) || slot < 1 || slot > MOTORWORKS_MANUAL_SLOTS) return;

  const store = getSaveStore();
  const target = store.slots.find(item => item.id === slot);
  if (!target) return;

  if (target.data && !confirm(`Overwrite "${target.name}" with your current company?`)) return;

  const record = createSaveRecord(target.name);
  target.data = record;
  target.savedAt = record.savedAt;

  if (writeSaveStore(store)) {
    showSaveStatus(`Saved to ${target.name}`);
    navigate("saves");
  }
}

function loadSaveRecord(record, sourceName) {
  if (!isValidMotorworksSave(record)) {
    alert("This save is damaged or uses an unsupported format.");
    return;
  }

  if (!confirm(`Load "${record.company}" from ${sourceName}?\n\nYour current unsaved progress will be replaced.`)) return;

  try {
    const restored = JSON.parse(JSON.stringify(record.data));
    Object.keys(game).forEach(key => delete game[key]);
    Object.assign(game, restored);

    // Add safe defaults for fields introduced in later game versions.
    const defaults = {
      models: [],
      engines: [],
      platforms: [],
      unlocked: [],
      researchHistory: [],
      productionHistory: [],
      financeHistory: [],
      financeLedger: [],
      loans: [],
      employees: [],
      suppliers: [],
      supplierContracts: [],
      marketingCampaigns: [],
      marketSegments: [],
      competitors: [],
      licensingContracts: [],
      patents: [],
      factories: [],
      supplierSelection: { steel: null, components: null, precision: null, interior: null },
      month: 10,
      year: 1980,
      cash: 25000000,
      page: "overview"
    };

    Object.entries(defaults).forEach(([key, value]) => {
      if (game[key] === undefined || game[key] === null) {
        game[key] = Array.isArray(value) ? [...value] : value;
      }
    });

    // Version 3 economy migration: improve the untouched starter garage and
    // refresh legacy suggested prices without overwriting player-set prices.
    if (Number(record.version || 1) < 3) {
      const starterFactory = (game.factories || []).find(factory =>
        factory.name === "Founder's Garage" &&
        Number(factory.capacity) === 10 &&
        Number(factory.investment || 0) === 0
      );
      if (starterFactory) {
        starterFactory.capacity = 30;
        starterFactory.efficiency = Math.max(0.90, Number(starterFactory.efficiency) || 0);
      }

      (game.models || []).forEach(model => {
        const productionCost = Math.max(0, Number(model.productionCost) || 0);
        if (!productionCost) return;
        const oldSuggested = Number(model.suggestedPrice) || 0;
        const multiplier = model.character === "Luxury" || model.character === "Performance" ? 2.15 :
          model.character === "Sport" || model.character === "Off-road" ? 2.05 : 2.00;
        const newSuggested = Math.ceil((productionCost * multiplier) / 100) * 100;
        const currentAsking = Number(model.askingPrice) || oldSuggested;
        if (!currentAsking || Math.abs(currentAsking - oldSuggested) < 1) {
          model.askingPrice = newSuggested;
        }
        model.suggestedPrice = newSuggested;
      });
    }

    game.page = "overview";
    game.platforms = Array.isArray(game.platforms) ? game.platforms : [];
    game.nextLoanId = Math.max(1, Number(game.nextLoanId) || 1, ...(game.loans || []).map(loan => (Number(loan.id) || 0) + 1));
    game.nextEmployeeId = Math.max(2, Number(game.nextEmployeeId) || 2, ...(game.employees || []).map(employee => (Number(employee.id) || 1) + 1));
    const sidebarCompany = document.getElementById("sidebar-company");
    const companyHeading = document.getElementById("company-heading");
    const companyNameInput = document.getElementById("company-name");
    const companyCountryInput = document.getElementById("company-country");
    if (sidebarCompany) sidebarCompany.textContent = String(game.company || "").toUpperCase();
    if (companyHeading) companyHeading.textContent = String(game.company || "").toUpperCase();
    if (companyNameInput) companyNameInput.value = game.company || "";
    if (companyCountryInput) companyCountryInput.value = game.country || "United States";

    updateCash();
    updateDate();
    showScreen("game-screen");
    navigate("overview");
    saveAutosave();
  } catch (error) {
    console.error("Could not load Motorworks save:", error);
    alert("Motorworks could not load this save. The save file may be incomplete or incompatible.");
  }
}

function loadManualSave(slotId) {
  const store = getSaveStore();
  const slot = store.slots.find(item => item.id === Number(slotId));
  if (!slot || !slot.data) return;
  loadSaveRecord(slot.data, slot.name);
}

function renameSaveSlot(slotId) {
  const store = getSaveStore();
  const slot = store.slots.find(item => item.id === Number(slotId));
  if (!slot || !slot.data) return;

  const newName = prompt("Enter a name for this save:", slot.name);
  if (newName === null) return;

  const cleanName = newName.trim().slice(0, 40);
  if (!cleanName) {
    alert("Save names cannot be empty.");
    return;
  }

  slot.name = cleanName;
  slot.data.saveName = cleanName;
  if (writeSaveStore(store)) navigate("saves");
}

function deleteSaveSlot(slotId) {
  const store = getSaveStore();
  const slot = store.slots.find(item => item.id === Number(slotId));
  if (!slot || !slot.data) return;

  if (!confirm(`Delete "${slot.name}" permanently from this browser?`)) return;

  slot.data = null;
  slot.savedAt = null;
  slot.name = `Save Slot ${slot.id}`;
  if (writeSaveStore(store)) navigate("saves");
}

function exportSave(slotId) {
  const store = getSaveStore();
  const slot = store.slots.find(item => item.id === Number(slotId));
  if (!slot || !slot.data) return;
  downloadSaveRecord(slot.data, slot.name);
}

function exportAutosave() {
  const store = getSaveStore();
  if (!store.autosave) {
    alert("There is no autosave to export yet.");
    return;
  }
  downloadSaveRecord(store.autosave, "Motorworks Autosave");
}

function downloadSaveRecord(record, label) {
  const blob = new Blob([JSON.stringify(record, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const safeName = String(label || "Motorworks Save").replace(/[^a-z0-9-_ ]/gi, "").trim().replace(/\s+/g, "-");
  link.href = url;
  link.download = `${safeName || "Motorworks-Save"}.motorworks.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function importSaveFile(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    alert("That save file is larger than Motorworks' 5 MB import limit.");
    input.value = "";
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const record = JSON.parse(String(reader.result || ""));
      if (!isValidMotorworksSave(record)) {
        alert("That file is not a valid Motorworks save.");
        input.value = "";
        return;
      }

      const store = getSaveStore();
      const emptySlot = store.slots.find(slot => !slot.data);
      if (!emptySlot) {
        alert("All five save slots are full. Delete a slot before importing this save.");
        input.value = "";
        return;
      }

      const suggested = `${record.company || "Imported Company"} · ${record.date?.year || ""}`;
      const name = prompt("Name this imported save:", suggested);
      if (name === null) {
        input.value = "";
        return;
      }

      emptySlot.name = name.trim().slice(0, 40) || `Save Slot ${emptySlot.id}`;
      emptySlot.data = record;
      emptySlot.savedAt = record.savedAt || new Date().toISOString();

      if (writeSaveStore(store)) {
        alert("Save imported successfully.");
        navigate("saves");
      }
    } catch (error) {
      console.error("Could not import Motorworks save:", error);
      alert("Motorworks could not read that file. Make sure it is an unmodified .json save export.");
    }
    input.value = "";
  };
  reader.onerror = () => {
    alert("Motorworks could not read that file.");
    input.value = "";
  };
  reader.readAsText(file);
}

function formatSaveDate(value) {
  if (!value) return "Never saved";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Unknown date";
  return date.toLocaleString();
}

function showSaveStatus(message) {
  const status = document.getElementById("save-status");
  if (status) status.textContent = message;
}

function saveManagerPage() {
  const store = getSaveStore();
  const autosaveMarkup = store.autosave
    ? `<div class="save-slot-card autosave-card">
        <div class="save-slot-info"><span class="management-eyebrow">AUTOMATIC BACKUP</span><h3>${escapeSaveText(store.autosave.company || "Autosave")}</h3><p>${escapeSaveText(formatSaveDate(store.autosave.savedAt))} · ${escapeSaveText(formatGameDate(store.autosave.date))}</p></div>
        <div class="save-slot-actions">
          <button class="action-button" onclick="loadSaveRecord(getSaveStore().autosave, 'Autosave')">Load autosave</button>
          <button class="secondary-button" onclick="exportAutosave()">Export</button>
        </div>
      </div>`
    : `<div class="save-slot-card autosave-card"><div class="save-slot-info"><span class="management-eyebrow">AUTOMATIC BACKUP</span><h3>No autosave yet</h3><p>Your company will be saved automatically as you play.</p></div></div>`;

  const slotsMarkup = store.slots.map(slot => {
    if (!slot.data) {
      return `<div class="save-slot-card empty-save-slot">
        <div class="save-slot-info"><span class="management-eyebrow">MANUAL SAVE · SLOT ${slot.id}</span><h3>Empty slot</h3><p>Keep a separate checkpoint for this company.</p></div>
        <button class="action-button" onclick="saveToSlot(${slot.id})">Save current company</button>
      </div>`;
    }

    return `<div class="save-slot-card">
      <div class="save-slot-info"><span class="management-eyebrow">MANUAL SAVE · SLOT ${slot.id}</span><h3>${escapeSaveText(slot.name)}</h3><p>${escapeSaveText(slot.data.company || "Unknown company")} · ${escapeSaveText(formatGameDate(slot.data.date))}</p><small>Saved ${escapeSaveText(formatSaveDate(slot.savedAt))}</small></div>
      <div class="save-slot-actions">
        <button class="action-button" onclick="loadManualSave(${slot.id})">Load</button>
        <button class="secondary-button" onclick="saveToSlot(${slot.id})">Overwrite</button>
        <button class="secondary-button" onclick="renameSaveSlot(${slot.id})">Rename</button>
        <button class="secondary-button" onclick="exportSave(${slot.id})">Export</button>
        <button class="danger-button" onclick="deleteSaveSlot(${slot.id})">Delete</button>
      </div>
    </div>`;
  }).join("");

  return `<div class="management-hero"><div><span class="management-eyebrow">LOCAL DATA · THIS BROWSER</span><h2>Your company, safely stored.</h2><p>Motorworks saves your progress on this device. Manual slots let you keep checkpoints, while autosave protects your latest progress.</p></div><div class="management-hero-icon">▣</div></div>
    <div class="save-manager-toolbar"><div><span class="management-eyebrow">SAVE STATUS</span><strong id="save-status">Local autosave is enabled</strong></div><div class="save-import-export"><label class="action-button import-save-label" for="save-import-file">Import save</label><input id="save-import-file" type="file" accept=".json,.motorworks.json,application/json" onchange="importSaveFile(this)"><button class="secondary-button" onclick="exportAutosave()">Export autosave</button></div></div>
    <section class="management-card"><h3>Automatic save</h3>${autosaveMarkup}</section>
    <section class="management-card"><h3>Manual save slots</h3><div class="save-slot-list">${slotsMarkup}</div></section>
    <p class="save-privacy-note">Save files stay in this browser's local storage unless you export them. Clearing browser data can erase local saves, so export important companies as a backup.</p>`;
}

function escapeSaveText(value) {
  return escapeHTML(value);
}

function formatGameDate(date) {
  if (!date || !date.month || !date.year) return "Unknown date";
  return new Date(Number(date.year), Number(date.month) - 1).toLocaleString("en-US", {
    month: "long", year: "numeric"
  });
}

// Autosave after committed page actions and after the calendar advances.
const originalMotorworksNavigate = navigate;
navigate = function(page) {
  originalMotorworksNavigate(page);
  if (game.company && page !== "saves") saveAutosave();
};

const originalMotorworksAdvanceMonth = advanceMonth;
advanceMonth = function() {
  originalMotorworksAdvanceMonth();
  if (game.company) saveAutosave();
};

// Save when the player leaves or refreshes the game page.
window.addEventListener("pagehide", () => {
  if (game.company) saveAutosave();
});

// Restore the most recent autosave from the intro screen when one exists.
(function offerContinueFromAutosave() {
  const store = getSaveStore();
  if (!store.autosave || !isValidMotorworksSave(store.autosave)) return;

  const introContent = document.querySelector(".intro-content");
  if (!introContent || document.getElementById("continue-saved-game")) return;

  const button = document.createElement("button");
  button.className = "secondary-button continue-saved-button";
  button.id = "continue-saved-game";
  button.textContent = `Continue ${store.autosave.company || "saved company"} →`;
  button.addEventListener("click", () => loadSaveRecord(store.autosave, "Autosave"));
  const newGameButton = document.getElementById("new-game");
  newGameButton.insertAdjacentElement("afterend", button);
})();


// ======================================================
// ACTION-BASED AUTOSAVE COVERAGE
// ======================================================

// Save immediately after successful state-changing gameplay actions, not only
// when the player changes pages or advances the calendar.
(function installMotorworksAutosaveWrappers() {
  const actionNames = [
    "launchVehicle",
    "discontinueVehicle",
    "createEngine",
    "createVehicle",
    "setVehiclePrice",
    "setProductionPlan",
    "startResearch",
    "takeCompanyLoan",
    "hireEmployee",
    "dismissEmployee",
    "upgradeFactoryEquipment",
    "maintainFactory",
    "buildFactory",
    "selectSupplier",
    "startMarketingCampaign",
    "expandSalesNetwork",
    "setMarketFocus",
    "createEngineLicense",
    "registerEnginePatent",
    "expandFactory"
  ];

  actionNames.forEach(actionName => {
    const originalAction = window[actionName];
    if (typeof originalAction !== "function" || originalAction.__motorworksAutosaveWrapped) return;

    const wrappedAction = function(...args) {
      const result = originalAction.apply(this, args);
      Promise.resolve().then(() => {
        if (game.company) saveAutosave();
      });
      return result;
    };

    wrappedAction.__motorworksAutosaveWrapped = true;
    window[actionName] = wrappedAction;
  });
})();