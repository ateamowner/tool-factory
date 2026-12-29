/**
 * Worked examples, keyed by tool slug. Every number is reproduced by the
 * tool's own src/lib function in src/lib/examples.test.ts — never fabricate.
 * Tools without an entry render no "Worked examples" section.
 */
export type WorkedExample = {
  title: string;
  inputs: string;
  result: string;
  note?: string;
};

/**
 * Tools whose page content already ships its own worked-examples section
 * (content PRs #123 mm to inches, #124 future value, #126 percent off).
 * They get no second shell-level "Worked examples" block.
 */
export const PAGE_OWNED_EXAMPLES: readonly string[] = [
  "mm-to-inches-calculator",
  "future-value-calculator",
  "percent-off-calculator",
];

export const EXAMPLES: Record<string, WorkedExample[]> = {
  "401k-calculator": [
    {
      title: "Three years with a 50% match",
      inputs: "Age 30 to 33 · balance $10,000 · salary $60,000 · contribute 10% · 50% match up to 6% of salary · 4% return · 0% raise",
      result: "$36,571.06 projected · $18,000.00 employee · $5,400.00 employer · $3,171.06 growth",
      note: "Employee = $60,000 x 10% = $6,000. Match = min($6,000, $60,000 x 6% = $3,600) x 50% = $1,800. Added each year = $7,800. Year 1: ($10,000 + $7,800) x 1.04 = $18,512.00. Year 2: ($18,512.00 + $7,800) x 1.04 = $27,364.48. Year 3: ($27,364.48 + $7,800) x 1.04 = $36,571.06. Growth = $36,571.06 - $10,000 - $18,000 - $5,400 = $3,171.06.",
    },
    {
      title: "Three years with a 3% annual raise",
      inputs: "Age 45 to 48 · balance $50,000 · salary $80,000 · contribute 5% · 100% match up to 4% of salary · 6% return · 3% raise",
      result: "$84,555.52 projected · $12,363.60 employee · $9,890.88 employer · $12,301.04 growth",
      note: "Year 1: employee $80,000 x 5% = $4,000, match $80,000 x 4% x 100% = $3,200, ($50,000 + $7,200) x 1.06 = $60,632.00. Year 2: salary $80,000 x 1.03 = $82,400, employee $4,120, match $3,296, ($60,632.00 + $7,416) x 1.06 = $72,130.88. Year 3: salary $84,872, employee $4,243.60, match $3,394.88, ($72,130.88 + $7,638.48) x 1.06 = $84,555.52. Growth = $84,555.52 - $50,000 - $12,363.60 - $9,890.88 = $12,301.04.",
    },
    {
      title: "Two years capped at the 2027 IRS limits",
      inputs: "Age 59 to 61 · balance $200,000 · salary $200,000 · contribute $40,000 per year · 50% match up to 6% of salary · 4% return · 0% raise",
      result: "$304,564.00 projected · $71,250.00 employee · $12,000.00 employer · $21,314.00 growth",
      note: "Limits are 2027 IRS figures (IR-2026-136, Nov. 12, 2026). Match = $200,000 x 6% x 50% = $6,000. Year 1 (age 59): cap $25,500 + $8,500 = $34,000, ($200,000 + $34,000 + $6,000) x 1.04 = $249,600.00. Year 2 (age 60): cap $25,500 + $11,750 = $37,250, ($249,600 + $37,250 + $6,000) x 1.04 = $304,564.00. Growth = $304,564 - $200,000 - $71,250 - $12,000 = $21,314.00.",
    },
  ],
  "apy-calculator": [
    {
      title: "5% APR compounded monthly",
      inputs: "APR 5% · monthly compounding · starting balance $10,000",
      result: "APY 5.116% · interest $511.62 · balance $10,511.62",
      note: "Monthly rate = 0.05 / 12 = 0.0041666667. Growth factor = 1.0041666667^12 = 1.05116190. APY = 1.05116190 - 1 = 5.116%. Interest = $10,000 x 0.05116190 = $511.62. Balance = $10,000 + $511.62 = $10,511.62.",
    },
    {
      title: "6% APR compounded daily",
      inputs: "APR 6% · daily compounding (365) · starting balance $5,000",
      result: "APY 6.183% · interest $309.16 · balance $5,309.16",
      note: "Daily rate = 0.06 / 365 = 0.0001643836. Growth factor = 1.0001643836^365 = 1.06183131. APY = 1.06183131 - 1 = 6.183%. Interest = $5,000 x 0.06183131 = $309.16. Balance = $5,000 + $309.16 = $5,309.16.",
    },
    {
      title: "4% APR compounded quarterly",
      inputs: "APR 4% · quarterly compounding · starting balance $2,000",
      result: "APY 4.060% · interest $81.21 · balance $2,081.21",
      note: "Quarterly rate = 0.04 / 4 = 0.01. Growth factor = 1.01^4 = 1.04060401. APY = 1.04060401 - 1 = 4.060%. Interest = $2,000 x 0.04060401 = $81.21. Balance = $2,000 + $81.21 = $2,081.21.",
    },
  ],
  "npv-calculator": [
    {
      title: "Three later cash flows at 10%",
      inputs: "Discount rate 10% · cash flows -10000, 3000, 4000, 5000",
      result: "NPV -$210.37 · later cash flows worth $9,789.63 today",
      note: "Period 0 is -$10,000.00. Period 1: $3,000 / 1.10 = $2,727.27. Period 2: $4,000 / 1.21 = $3,305.79. Period 3: $5,000 / 1.331 = $3,756.57. NPV = -10,000 + 2,727.27 + 3,305.79 + 3,756.57 = -$210.37.",
    },
    {
      title: "Four equal cash flows at 8%",
      inputs: "Discount rate 8% · cash flows -5000, 2000, 2000, 2000, 2000",
      result: "NPV $1,624.25 · later cash flows worth $6,624.25 today",
      note: "Period 1: $2,000 / 1.08 = $1,851.85. Period 2: $2,000 / 1.08^2 = $1,714.68. Period 3: $2,000 / 1.08^3 = $1,587.66. Period 4: $2,000 / 1.08^4 = $1,470.06. NPV = -5,000 + 1,851.85 + 1,714.68 + 1,587.66 + 1,470.06 = $1,624.25.",
    },
    {
      title: "A later outflow at 12%",
      inputs: "Discount rate 12% · cash flows -20000, 8000, 8000, -2000, 9000",
      result: "NPV -$2,183.49 · later cash flows worth $17,816.51 today",
      note: "Period 1: $8,000 / 1.12 = $7,142.86. Period 2: $8,000 / 1.12^2 = $6,377.55. Period 3: -$2,000 / 1.12^3 = -$1,423.56. Period 4: $9,000 / 1.12^4 = $5,719.66. NPV = -20,000 + 7,142.86 + 6,377.55 - 1,423.56 + 5,719.66 = -$2,183.49.",
    },
  ],
  // ---- /home ----
  "cfm-calculator": [
    {
      title: "Bedroom at 6 air changes per hour",
      inputs: "12 × 10 ft room · 8 ft ceiling · 6 air changes per hour",
      result: "960 cu ft · 96 CFM · 163.11 m³/h",
      note: "Volume = 12 × 10 × 8 = 960 cu ft. CFM = 960 × 6 ÷ 60 = 96 CFM. 96 CFM × 0.028316846592 × 60 = 163.11 m³/h.",
    },
    {
      title: "Bathroom fan air changes",
      inputs: "8 × 5 ft bathroom · 8 ft ceiling · 50 CFM fan",
      result: "320 cu ft · 9.38 air changes per hour",
      note: "Volume = 8 × 5 × 8 = 320 cu ft. Air changes per hour = 50 × 60 ÷ 320 = 3,000 ÷ 320 = 9.375, about 9.38.",
    },
    {
      title: "Round and rectangular duct airflow",
      inputs: "6 in round duct at 700 ft/min · 12 × 8 in rectangular duct at 600 ft/min",
      result: "137.44 CFM round · 400 CFM rectangular",
      note: "Round: area = π × 3² = 28.27 sq in ÷ 144 = 0.1963 sq ft; 0.1963 × 700 = 137.44 CFM. Rectangular: 12 × 8 = 96 sq in ÷ 144 = 0.6667 sq ft; 0.6667 × 600 = 400 CFM.",
    },
  ],
  "flooring-calculator": [
    {
      title: "12 × 10 ft room with 10% waste",
      inputs: "12 × 10 ft · 10% waste · 20 sq ft per box",
      result: "120 sq ft · 132 sq ft with waste · 7 boxes",
      note: "Floor area = 12 × 10 = 120 sq ft. With waste = 120 × 1.10 = 132 sq ft. Boxes = 132 ÷ 20 = 6.6, rounded up to 7 boxes.",
    },
    {
      title: "Bedroom and hallway, two rooms",
      inputs: "Bedroom 15 × 12 ft · hallway 9 × 8 ft · 10% waste · 23.5 sq ft per box",
      result: "252 sq ft · 277.2 sq ft with waste · 12 boxes",
      note: "Bedroom = 15 × 12 = 180 sq ft. Hallway = 9 × 8 = 72 sq ft. Total = 180 + 72 = 252 sq ft. With waste = 252 × 1.10 = 277.2 sq ft. Boxes = 277.2 ÷ 23.5 = 11.8, rounded up to 12 boxes.",
    },
    {
      title: "Room measured in feet and inches",
      inputs: "14 ft 6 in × 11 ft 3 in · 15% waste · 25 sq ft per box",
      result: "163.125 sq ft · 187.59 sq ft with waste · 8 boxes",
      note: "14 ft 6 in = 14.5 ft and 11 ft 3 in = 11.25 ft. Floor area = 14.5 × 11.25 = 163.125 sq ft. With 15% waste = 163.125 × 1.15 = 187.59 sq ft. Boxes = 187.59 ÷ 25 = 7.5, rounded up to 8 boxes.",
    },
  ],
  "deck-calculator": [
    {
      title: "16 × 12 ft deck with a joist frame",
      inputs: "16 × 12 ft · 5.5 in boards, 0.25 in gap · 12 ft boards · joists 16 in on center · beams 6 ft apart · posts 8 ft apart · freestanding · no waste",
      result: "192 sq ft · 400.7 ft of board · 34 boards · 13 joists · 9 posts",
      note: "Board pitch = 5.5 + 0.25 = 5.75 in. Board length = 192 × 12 ÷ 5.75 = 400.7 ft. 400.7 ÷ 12 = 33.4, up to 34 boards. Joists: 16 × 12 = 192 in ÷ 16 = 12, plus 1 = 13. Beam lines: 12 ÷ 6 = 2, plus 1 = 3. Posts per beam: 16 ÷ 8 = 2, plus 1 = 3. 3 × 3 = 9 posts.",
    },
    {
      title: "300 sq ft deck from a known area",
      inputs: "300 sq ft · 5.5 in boards, 0.125 in gap · 16 ft boards · 10% waste",
      result: "640 ft of board · 40 boards · 44 with waste",
      note: "Board pitch = 5.5 + 0.125 = 5.625 in. Board length = 300 × 12 ÷ 5.625 = 640 ft. 640 ÷ 16 = 40 boards. With 10% waste: 640 × 1.10 = 704 ft, and 704 ÷ 16 = 44 boards.",
    },
    {
      title: "20 × 10 ft deck attached to a house",
      inputs: "20 × 10 ft · 5.5 in boards, 0.25 in gap · 16 ft boards · joists 12 in on center · beams 10 ft apart · posts 8 ft apart · ledger on the house · 5% waste",
      result: "200 sq ft · 21 joists · 1 beam line · 4 posts · 28 boards with waste",
      note: "Joists: 20 × 12 = 240 in ÷ 12 = 20, plus 1 = 21. Beam lines: 10 ÷ 10 = 1, plus 1 = 2, less 1 for the ledger = 1. Posts: 20 ÷ 8 = 2.5, up to 3, plus 1 = 4 on that beam. Boards: 200 × 12 ÷ 5.75 = 417.4 ft, × 1.05 = 438.3 ft, ÷ 16 = 27.4, up to 28.",
    },
  ],
  "fence-calculator": [
    {
      title: "Straight 100 ft run",
      inputs: "100 ft open run · 8 ft post spacing · 2 rails per section · no gates",
      result: "13 sections · 14 posts · 26 rails",
      note: "100 ÷ 8 = 12.5, rounded up to 13 sections. Open run: 13 + 1 = 14 posts. 13 × 2 = 26 rails.",
    },
    {
      title: "60 × 40 ft yard with one gate",
      inputs: "60 × 40 ft rectangle · one 4 ft gate · 8 ft post spacing · 2 rails",
      result: "25 sections · 26 posts · 50 rails",
      note: "Perimeter 2 × (60 + 40) = 200 ft. Less the gate: 200 − 4 = 196 ft. 196 ÷ 8 = 24.5, up to 25 sections. Closed loop: 25 posts + 1 for the gate = 26.",
    },
    {
      title: "Picket fence with a gate",
      inputs: "48 ft run · one 4 ft gate · 8 ft spacing · 3 rails · 5.5 in pickets, 0.5 in gap · 10% waste",
      result: "6 sections · 8 posts · 97 pickets",
      note: "48 − 4 = 44 ft. 44 ÷ 8 = 5.5, up to 6 sections. Posts: 6 + 1 + 1 gate = 8. Pickets: 44 × 12 ÷ (5.5 + 0.5) = 88, × 1.10 = 96.8, up to 97.",
    },
  ],

  // ---- /convert (all 9) ----
  "cubic-yard-calculator": [
    { title: "Mulch bed", inputs: "10 ft × 10 ft × 3 in deep", result: "0.9259 yd³ (25 ft³)", note: "25 ft³ ÷ 27 = 0.9259 yd³." },
    { title: "Bagged mix", inputs: "12 ft × 12 ft × 4 in, 0.6 ft³ bags", result: "1.7778 yd³ · 80 bags", note: "48 ft³ ÷ 0.6 ft³ per bag = 80 bags." },
    { title: "Post hole (cylinder)", inputs: "12 in diameter × 36 in deep", result: "0.0873 yd³ (2.3562 ft³)" },
  ],
  "watts-to-amps": [
    { title: "Space heater (AC single-phase)", inputs: "1,500 W · 120 V · PF 1", result: "12.5 A", note: "I = P ÷ (PF × V) = 1,500 ÷ 120." },
    { title: "12 V DC light", inputs: "60 W · 12 V DC", result: "5 A", note: "I = P ÷ V." },
    { title: "Three-phase motor (amps → watts)", inputs: "10 A · 480 V line-to-line · PF 0.9", result: "≈ 7,482 W", note: "P = √3 × 0.9 × 480 × 10." },
  ],
  "csv-to-excel": [
    { title: "Quoted comma stays in one cell", inputs: 'name,qty / "Smith, J",2 / Lee,5', result: "2 data rows, 2 columns", note: '"Smith, J" lands in a single cell.' },
    { title: "File name", inputs: "orders.csv", result: "orders.xlsx" },
  ],
  "json-to-csv": [
    { title: "Missing keys become blank cells", inputs: '[{"name":"Ana","age":31},{"name":"Ben","city":"Austin"}]', result: "name,age,city / Ana,31, / Ben,,Austin", note: "2 rows, 3 columns." },
    { title: "Quotes and commas are escaped", inputs: '[{"note":"Hello, \\"world\\""}]', result: 'note / "Hello, ""world"""', note: "RFC 4180 style quoting." },
    { title: "File name", inputs: "users.json", result: "users.csv" },
  ],
  "png-to-jpg": [
    { title: "File name", inputs: "logo.png", result: "logo.jpg", note: "Transparent areas get a white background." },
    { title: "JPEG quality", inputs: "Any PNG", result: "Quality 0.92" },
    { title: "Wrong file type", inputs: "photo.jpg (JPEG bytes)", result: "This file is not PNG. Choose a .png image." },
  ],
  "heic-to-png": [
    { title: "iPhone photo", inputs: "IMG_0042.HEIC", result: "IMG_0042.png" },
    { title: "HEIF extension", inputs: "beach.heif", result: "beach.png" },
    { title: "Too large", inputs: "A 60 MB .heic file", result: "This file is larger than 50 MB. Choose a smaller HEIC image." },
  ],
  "heic-to-pdf": [
    { title: "Landscape photo", inputs: "4032 × 3024 px", result: "792 × 594 pt page", note: "Longest side is capped at 792 pt (11 in)." },
    { title: "Small portrait image", inputs: "600 × 800 px", result: "594 × 792 pt page" },
    { title: "File name", inputs: "IMG_0042.HEIC", result: "IMG_0042.pdf" },
  ],
  "excel-to-pdf": [
    { title: "File name", inputs: "budget.xlsx", result: "budget.pdf" },
    { title: "Cell values", inputs: "1234.5 and TRUE", result: "1234.5 · TRUE", note: "Numbers and booleans print as text." },
    { title: "Page size", inputs: "Any sheet", result: "792 × 612 pt landscape, 36 pt margins" },
  ],
  // ---- Most used (non-convert) ----
  "percentage-calculator": [
    { title: "Percent of a number", inputs: "15% of 80", result: "12" },
    { title: "What percent", inputs: "45 is what % of 60", result: "75%" },
    { title: "Percent change", inputs: "From 50 to 65", result: "30% increase", note: "Difference 15 ÷ 50." },
  ],
  "date-calculator": [
    { title: "Days between dates", inputs: "2026-01-01 → 2026-12-25", result: "358 days (11 months, 24 days)", note: "End date not counted; 256 business days." },
    { title: "Add days", inputs: "2026-12-02 + 90 days", result: "2027-03-02 (Tuesday)" },
    { title: "Count the end day", inputs: "2026-03-01 → 2026-03-31, end included", result: "31 days · 22 business days" },
  ],
  "pay-raise-calculator": [
    { title: "5% raise on a salary", inputs: "$60,000/yr · 5%", result: "$63,000.00/yr (+$3,000.00)", note: "+$250.00 a month." },
    { title: "Hourly raise by amount", inputs: "$20.00/hr + $1.50 · 40 h/week", result: "$21.50/hr (7.5%)", note: "$44,720.00 a year at 52 weeks." },
    { title: "Reverse: what % was it?", inputs: "$52,000 → $55,000", result: "5.77% raise" },
  ],
  "time-card-calculator": [
    { title: "Week with overtime", inputs: "Mon–Fri 8:00–17:00, 30 min break, $20/hr", result: "42:30 (42.50 h) · $875.00 gross", note: "40 regular h + 2.50 OT h at 1.5×." },
    { title: "Overnight shift", inputs: "22:00–06:30, 30 min break", result: "8:00 (8.00 h)" },
  ],
};
