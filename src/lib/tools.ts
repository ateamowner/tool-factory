export type CategoryId = "finance" | "seo" | "dev" | "convert" | "home" | "math";

export type Tool = {
  keyword: string;
  aliases: string[];
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  category: CategoryId;
  description: string;
  summary: string;
  cta: "Calculate" | "Copy URL" | "Generate" | "Convert" | "Decode" | "Validate" | "Format";
};

export const CATEGORIES: Record<
  CategoryId,
  { id: CategoryId; name: string; href: string; description: string }
> = {
  finance: {
    id: "finance",
    name: "Finance",
    href: "/finance",
    description:
      "Client-side calculators and checkers for investing and personal finance, including an ROI calculator, a future value calculator, a rule of 72 calculator, a HELOC calculator, a pay raise calculator, a credit card payoff calculator, a dividend calculator, a discount calculator, a percent off calculator, a CD rate calculator, a markup calculator, a straight line depreciation calculator, a purchasing power calculator, a balance transfer calculator, a student loan refinance calculator, a break even sales calculator, a bottleneck calculator, an overtime calculator, an APR calculator, a monthly budget template, a prorated rent calculator for move-in and move-out, a cap rate calculator for rental NOI, a net worth calculator for assets minus debts, a debt payoff calculator comparing avalanche and snowball, a present value calculator for discounting a future amount, an NPV calculator for a cash-flow series, an APY calculator for converting an APR and compounding frequency into annual percentage yield, a Roth IRA calculator for projecting a retirement balance from contributions and return, and a VAT number validator. Your numbers stay in the browser.",
  },
  seo: {
    id: "seo",
    name: "SEO",
    href: "/seo",
    description:
      "Campaign, crawl, and structured-data tools for marketers, including a CPM calculator. Build tracking URLs, robots.txt files, check JSON-LD schema markup, calculate cost per mille, and look up domain age without sending pasted WHOIS to a server.",
  },
  dev: {
    id: "dev",
    name: "Developer",
    href: "/dev",
    description:
      "Small developer utilities that run locally in your browser: a JSON formatter and validator, a Unix timestamp converter for seconds and milliseconds, UUID generation, JWT decoding, cron expressions, a SQL formatter, an XML formatter that validates with line-numbered errors, and an HTML formatter that beautifies or minifies markup.",
  },
  convert: {
    id: "convert",
    name: "Convert",
    href: "/convert",
    description:
      "Client-side converters for files, length, volume, and tabular data. Convert CSV to Excel or JSON to CSV in the browser, calculate cubic yards from length, width, and depth, convert millimeters to inches with the exact 25.4 mm = 1 inch formula, convert watts to amps (and amps to watts) for DC, single-phase, and three-phase circuits, plus spreadsheets and images. Nothing is uploaded.",
  },
  home: {
    id: "home",
    name: "Household",
    href: "/home",
    description:
      "Household calculators that run in the browser, including a square footage calculator for rooms and shapes, a drywall calculator for sheets and joint compound, an insulation calculator for R-value, batts, rolls and blown-in bags, a sod calculator for rolls and pallets, a flooring calculator for floor area, waste, and boxes, a CFM calculator for airflow, air changes, and duct velocity, a fence calculator for posts, rails, and pickets, a deck calculator for boards, joists, beams, and posts, a tile calculator for tiles and boxes, a wallpaper calculator for rolls with pattern repeat, a BTU calculator for room heating and cooling and AC unit size, a stair calculator for steps, risers and stringers, a roofing calculator for area, squares, and waste, and a roof pitch calculator for pitch, angle, and slope, and a voltage drop calculator for wire size. Soft-wash mix, area, siding, and roof-streak tools are educational, not a service booking, a bid, or a chemical spec.",
  },
  math: {
    id: "math",
    name: "Math",
    href: "/math",
    description:
      "Free math calculators that run in your browser: a ratio calculator that simplifies ratios to lowest terms, a proportion calculator that solves A / B = C / D, a GCF calculator that finds the greatest common factor with steps, a factoring calculator for prime factorization and all factors, a slope calculator that finds slope from two points, a Pythagorean theorem calculator that solves any side of a right triangle with steps, a standard deviation calculator for sample and population data, a standard form calculator for Ax + By = C, a volume calculator for cubes, prisms, cylinders, spheres, cones and pyramids, an IQR calculator for quartiles, the interquartile range and outliers, a mean median mode calculator that also gives the range, a system of equations calculator that solves 2x2 and 3x3 systems by substitution and elimination, a percentage calculator for percents of numbers and percent change, a long division calculator that shows every step with remainders and decimals, an LCM calculator that finds the least common multiple with steps, a quadratic formula calculator that solves ax² + bx + c = 0 with real or complex roots, a square root calculator that simplifies radicals and finds cube roots, a log calculator for log base 10, natural log (ln), custom bases and antilogs with change of base steps, a p-value calculator for z, t and chi-square tests with a significance check, a confidence interval calculator for a mean or proportion at 90%, 95% or 99%, a scientific notation calculator that converts numbers and does math in scientific and E notation, an exponent calculator for negative and fractional powers that solves for a missing base or exponent, a rounding calculator that rounds to decimal places or the nearest 10, 100 or 1,000 with half up, banker's, ceiling and floor modes, a significant figures calculator that counts sig figs and rounds to any number of significant figures, a circumference calculator that solves radius, diameter, circumference and area of a circle, and a GPA calculator for semester and cumulative GPA with honors and AP weighting. Nothing is uploaded.",
  },
};

export const TOOLS: Tool[] = [
  {
    keyword: "stock average calculator",
    aliases: [],
    slug: "stock-average-calculator",
    href: "/finance/stock-average-calculator",
    title: "Stock Average Calculator",
    shortTitle: "Stock Average Calculator",
    category: "finance",
    description:
      "Weighted average cost, total shares, break-even price, and unrealized P/L from multiple lots.",
    summary:
      "Add share lots, optional fees, and a current price to see average cost and profit or loss.",
    cta: "Calculate",
  },
  {
    keyword: "paycheck calculator hourly",
    aliases: ["hourly paycheck calculator", "hourly pay calculator"],
    slug: "paycheck-calculator-hourly",
    href: "/finance/paycheck-calculator-hourly",
    title: "Paycheck Calculator Hourly",
    shortTitle: "Paycheck Calculator Hourly",
    category: "finance",
    description:
      "Gross pay per paycheck from an hourly rate or salary: weekly, biweekly, semimonthly, or monthly.",
    summary:
      "Enter hourly rate or salary, hours per week, and pay frequency to see gross weekly, monthly, and annual pay.",
    cta: "Calculate",
  },
  {
    keyword: "emergency fund calculator",
    aliases: ["emergency savings calculator", "how much emergency fund"],
    slug: "emergency-fund-calculator",
    href: "/finance/emergency-fund-calculator",
    title: "Emergency Fund Calculator",
    shortTitle: "Emergency Fund Calculator",
    category: "finance",
    description:
      "Target emergency savings from monthly essential expenses, plus the gap and months to fully fund.",
    summary:
      "Enter monthly expenses, a 3–12 month target, current savings, and an optional contribution.",
    cta: "Calculate",
  },
  {
    keyword: "mortgage recast calculator",
    aliases: ["recast mortgage calculator"],
    slug: "mortgage-recast-calculator",
    href: "/finance/mortgage-recast-calculator",
    title: "Mortgage Recast Calculator",
    shortTitle: "Mortgage Recast Calculator",
    category: "finance",
    description:
      "New monthly payment, payment drop, and interest savings after a lump-sum recast, same remaining term, not a refinance.",
    summary:
      "Enter remaining balance, rate, remaining term, and a lump-sum principal payment to see the recast payment.",
    cta: "Calculate",
  },
  {
    keyword: "refinance calculator auto loan",
    aliases: ["auto refinance calculator", "car loan refinance calculator"],
    slug: "auto-loan-refinance-calculator",
    href: "/finance/auto-loan-refinance-calculator",
    title: "Refinance Calculator Auto Loan",
    shortTitle: "Refinance Calculator Auto Loan",
    category: "finance",
    description:
      "Current vs new monthly payment, interest, fee break-even, and total cost for an auto loan refinance, all in the browser.",
    summary:
      "Enter current balance, rate, remaining term, new rate, and new term. Optional fees and extra payment.",
    cta: "Calculate",
  },
  {
    keyword: "real estate commission calculator",
    aliases: ["realtor commission calculator", "home sale commission calculator"],
    slug: "real-estate-commission-calculator",
    href: "/finance/real-estate-commission-calculator",
    title: "Real Estate Commission Calculator",
    shortTitle: "Real Estate Commission Calculator",
    category: "finance",
    description:
      "Total commission, listing-side and buyer-side dollars, and seller net proceeds from a home sale, all in the browser.",
    summary:
      "Enter sale price and commission rate. Optional listing/buyer split and extra fees or concessions.",
    cta: "Calculate",
  },
  {
    keyword: "credit utilization calculator",
    aliases: [
      "credit utilization ratio calculator",
      "credit card utilization calculator",
    ],
    slug: "credit-utilization-calculator",
    href: "/finance/credit-utilization-calculator",
    title: "Credit Utilization Calculator",
    shortTitle: "Credit Utilization Calculator",
    category: "finance",
    description:
      "Overall credit utilization %, available credit, per-card ratios, and dollars to pay to reach a target, all in the browser.",
    summary:
      "Enter total or per-card limits and balances, plus an optional target utilization, to see the ratio and paydown amount.",
    cta: "Calculate",
  },
  {
    keyword: "403b calculator",
    aliases: ["403b contribution calculator", "403 b calculator"],
    slug: "403b-calculator",
    href: "/finance/403b-calculator",
    title: "403b Calculator",
    shortTitle: "403b Calculator",
    category: "finance",
    description:
      "Employee contributions, optional employer match, and projected 403(b) balance at retirement, all in the browser.",
    summary:
      "Enter age, salary, contribution percent or dollars, optional match, and return to see a retirement projection.",
    cta: "Calculate",
  },
  {
    keyword: "monthly budget template",
    aliases: ["monthly budget planner", "budget template monthly", "monthly budget"],
    slug: "monthly-budget-template",
    href: "/finance/monthly-budget-template",
    title: "Monthly Budget Template",
    shortTitle: "Monthly Budget Template",
    category: "finance",
    description:
      "Monthly income and expense lines with totals, leftover surplus or deficit, and savings rate, all in the browser.",
    summary:
      "Add income and category expenses to see totals, remaining cash, and an optional savings rate.",
    cta: "Calculate",
  },
  {
    keyword: "vat number validator",
    aliases: ["vat number checker", "eu vat validator", "vat checker"],
    slug: "vat-number-validator",
    href: "/finance/vat-number-validator",
    title: "VAT Number Validator",
    shortTitle: "VAT Number Validator",
    category: "finance",
    description:
      "VAT number validator and VAT number checker for EU (and legacy GB) IDs, format, country, and check digits in the browser. Not a VIES lookup.",
    summary:
      "Paste a VAT ID with or without a country prefix to check format and public check digits. Nothing is uploaded.",
    cta: "Validate",
  },
  {
    keyword: "break even sales calculator",
    aliases: ["break even calculator", "break-even point calculator"],
    slug: "break-even-sales-calculator",
    href: "/finance/break-even-sales-calculator",
    title: "Break Even Sales Calculator",
    shortTitle: "Break Even Sales Calculator",
    category: "finance",
    description:
      "Break-even units, sales revenue, and contribution margin from fixed costs, variable cost, and price, optional target profit. All in the browser.",
    summary:
      "Enter fixed costs, variable cost per unit, and price. Optional target profit shows units and sales to hit that profit.",
    cta: "Calculate",
  },
  {
    keyword: "bottleneck calculator",
    aliases: [
      "theory of constraints calculator",
      "throughput calculator",
      "constraint calculator",
    ],
    slug: "bottleneck-calculator",
    href: "/finance/bottleneck-calculator",
    title: "Bottleneck Calculator",
    shortTitle: "Bottleneck Calculator",
    category: "finance",
    description:
      "Bottleneck step, system throughput, and utilization % from each step’s capacity (Theory of Constraints), all in the browser.",
    summary:
      "Add process steps and units per period. The lowest capacity is the bottleneck and sets throughput.",
    cta: "Calculate",
  },
  {
    keyword: "time card calculator",
    aliases: ["timecard calculator", "time sheet calculator", "work hours calculator"],
    slug: "time-card-calculator",
    href: "/finance/time-card-calculator",
    title: "Time Card Calculator",
    shortTitle: "Time Card Calculator",
    category: "finance",
    description:
      "Total a week of start and end times with unpaid breaks in h:mm and decimal hours, split overtime after 40 hours, and estimate gross pay, all in the browser.",
    summary:
      "Enter clock-in, clock-out, and break minutes for each day to total weekly hours, overtime, and optional gross pay.",
    cta: "Calculate",
  },
  {
    keyword: "date calculator",
    aliases: ["days between dates calculator", "day counter", "add days to date calculator"],
    slug: "date-calculator",
    href: "/finance/date-calculator",
    title: "Date Calculator",
    shortTitle: "Date Calculator",
    category: "finance",
    description:
      "Count the days between two dates, or add and subtract days, weeks, months, and years from any date, all in the browser.",
    summary:
      "Pick two dates to see days, weeks, weekdays, and years-months-days between them, or move a date forward or back.",
    cta: "Calculate",
  },
  {
    keyword: "amortization calculator",
    aliases: ["loan amortization calculator", "amortization schedule calculator", "mortgage amortization calculator"],
    slug: "amortization-calculator",
    href: "/finance/amortization-calculator",
    title: "Amortization Calculator",
    shortTitle: "Amortization Calculator",
    category: "finance",
    description:
      "Monthly payment, total interest, and a full monthly or yearly amortization schedule for any fixed-rate loan, with optional extra payments, all in the browser.",
    summary:
      "Enter loan amount, rate, and term to see the monthly payment and how each payment splits between principal and interest.",
    cta: "Calculate",
  },
  {
    keyword: "tip calculator",
    aliases: ["gratuity calculator", "tip split calculator", "bill split calculator"],
    slug: "tip-calculator",
    href: "/finance/tip-calculator",
    title: "Tip Calculator",
    shortTitle: "Tip Calculator",
    category: "finance",
    description:
      "Tip amount, total with tip, and per-person split from a bill and a 15%, 18%, 20%, 25%, or custom tip, optional round up, all in the browser.",
    summary:
      "Enter the bill, pick a tip percentage, and set the number of people to see the tip, total, and each person's share.",
    cta: "Calculate",
  },
  {
    keyword: "overtime calculator",
    aliases: [
      "overtime pay calculator",
      "time and a half calculator",
      "ot calculator",
    ],
    slug: "overtime-calculator",
    href: "/finance/overtime-calculator",
    title: "Overtime Calculator",
    shortTitle: "Overtime Calculator",
    category: "finance",
    description:
      "Regular pay, overtime pay, and total gross from hourly rate, regular/OT hours or total hours with a weekly threshold, default 1.5×, all in the browser.",
    summary:
      "Enter hourly rate, hours (split or total with a 40-hour threshold), and OT multiplier to see regular, OT, and total pay.",
    cta: "Calculate",
  },
  {
    keyword: "apr calculator",
    aliases: [
      "loan apr calculator",
      "annual percentage rate calculator",
    ],
    slug: "apr-calculator",
    href: "/finance/apr-calculator",
    title: "APR Calculator",
    shortTitle: "APR Calculator",
    category: "finance",
    description:
      "Monthly payment, estimated APR, total interest, and total cost for a fixed installment loan, optional upfront fees reduce net proceeds, all in the browser.",
    summary:
      "Enter loan amount, nominal rate, term, and optional fees to see payment, APR, and total cost.",
    cta: "Calculate",
  },
  {
    keyword: "student loan refinance calculator",
    aliases: ["student loan refinancing calculator", "refinance student loan calculator"],
    slug: "student-loan-refinance-calculator",
    href: "/finance/student-loan-refinance-calculator",
    title: "Student Loan Refinance Calculator",
    shortTitle: "Student Loan Refinance Calculator",
    category: "finance",
    description:
      "Current vs new monthly payment, total interest, estimated savings vs the current loan, and fee break-even for a student loan refinance, all in the browser.",
    summary:
      "Enter current balance, rate, remaining term, new rate, and new term. Optional fees show break-even months.",
    cta: "Calculate",
  },
  {
    keyword: "balance transfer calculator",
    aliases: [
      "credit card balance transfer calculator",
      "balance transfer fee calculator",
    ],
    slug: "balance-transfer-calculator",
    href: "/finance/balance-transfer-calculator",
    title: "Balance Transfer Calculator",
    shortTitle: "Balance Transfer Calculator",
    category: "finance",
    description:
      "Stay-put vs promo APR payoff, transfer fee, months to pay off, total interest, and estimated savings for a credit card balance transfer, all in the browser.",
    summary:
      "Enter current balance, APR, and payment, plus the transfer fee, promo APR, promo length, and go-to APR.",
    cta: "Calculate",
  },
  {
    keyword: "purchasing power calculator",
    aliases: [
      "inflation purchasing power calculator",
      "buying power calculator",
    ],
    slug: "purchasing-power-calculator",
    href: "/finance/purchasing-power-calculator",
    title: "Purchasing Power Calculator",
    shortTitle: "Purchasing Power Calculator",
    category: "finance",
    description:
      "Equivalent buying power across years, % change in purchasing power, and a plain-language inflation summary, average rate or CPI indexes, all in the browser.",
    summary:
      "Enter an amount, start and end year or a year span, plus an inflation rate or CPI indexes to see equivalent purchasing power.",
    cta: "Calculate",
  },
  {
    keyword: "straight line depreciation calculator",
    aliases: [
      "straight-line depreciation calculator",
      "sl depreciation",
    ],
    slug: "straight-line-depreciation-calculator",
    href: "/finance/straight-line-depreciation-calculator",
    title: "Straight Line Depreciation Calculator",
    shortTitle: "Straight Line Depreciation",
    category: "finance",
    description:
      "Annual straight-line expense, depreciable basis, optional monthly (annual ÷ 12), and a year-by-year book-value schedule, all in the browser.",
    summary:
      "Enter asset cost, salvage, and useful life. Optional first-year fraction or placed-in-service date.",
    cta: "Calculate",
  },
  {
    keyword: "cd rate calculator",
    aliases: [],
    slug: "cd-rate-calculator",
    href: "/finance/cd-rate-calculator",
    title: "CD Rate Calculator",
    shortTitle: "CD Rate Calculator",
    category: "finance",
    description:
      "Ending balance, interest earned, APY or interest rate, and a year-by-year schedule from deposit, term, and compounding, all in the browser.",
    summary:
      "Enter deposit, APY or interest rate, term in months or years, and compounding to see maturity value and interest.",
    cta: "Calculate",
  },
  {
    keyword: "markup calculator",
    aliases: [],
    slug: "markup-calculator",
    href: "/finance/markup-calculator",
    title: "Markup Calculator",
    shortTitle: "Markup Calculator",
    category: "finance",
    description:
      "Selling price, profit dollars, markup %, and margin % from cost plus markup percent or selling price, all in the browser.",
    summary:
      "Enter cost and markup %, selling price, or a desired margin % to see price, profit, and the other percent.",
    cta: "Calculate",
  },
  {
    keyword: "margin calculator",
    aliases: ["gross margin calculator", "profit margin calculator", "margin percentage calculator"],
    slug: "margin-calculator",
    href: "/finance/margin-calculator",
    title: "Margin Calculator",
    shortTitle: "Margin Calculator",
    category: "finance",
    description:
      "Gross margin %, profit dollars, and markup % from cost and selling price, or the selling price for a target margin, all in the browser.",
    summary:
      "Enter cost and selling price, or cost and a target margin %, to see margin, price, profit, and markup.",
    cta: "Calculate",
  },
  {
    keyword: "simple interest calculator",
    aliases: ["simple interest formula calculator", "calculate simple interest", "simple interest loan calculator"],
    slug: "simple-interest-calculator",
    href: "/finance/simple-interest-calculator",
    title: "Simple Interest Calculator",
    shortTitle: "Simple Interest Calculator",
    category: "finance",
    description:
      "Simple interest and total amount from principal, annual rate, and a term in days, months, or years using I = P × r × t, all in the browser.",
    summary:
      "Enter principal, annual rate, and a term in days, months, or years to see interest and the total amount.",
    cta: "Calculate",
  },
  {
    keyword: "percent off calculator",
    aliases: ["percentage off calculator", "percent discount calculator"],
    slug: "percent-off-calculator",
    href: "/finance/percent-off-calculator",
    title: "Percent Off Calculator",
    shortTitle: "Percent Off Calculator",
    category: "finance",
    description:
      "Discount amount, sale price, and percent off from original price plus percent off, sale price, or dollars off, all in the browser.",
    summary:
      "Enter original price and percent off, sale price, or dollars off to see the discount and final price.",
    cta: "Calculate",
  },
  {
    keyword: "discount calculator",
    aliases: ["stacked discount calculator", "successive discount calculator"],
    slug: "discount-calculator",
    href: "/finance/discount-calculator",
    title: "Discount Calculator",
    shortTitle: "Discount Calculator",
    category: "finance",
    description:
      "Sale price, discount dollars, and discount % from list price plus % or $ off, plus reverse (sale + % → original) and stacked/successive percent discounts. All in the browser.",
    summary:
      "Enter list price and discount % or dollars, reverse from a sale price, or stack two percent discounts for the combined effective %.",
    cta: "Calculate",
  },
  {
    keyword: "future value calculator",
    aliases: ["fv calculator", "future value of investment calculator"],
    slug: "future-value-calculator",
    href: "/finance/future-value-calculator",
    title: "Future Value Calculator",
    shortTitle: "Future Value Calculator",
    category: "finance",
    description:
      "Future value, total contributions, and interest earned from an initial investment, optional deposits, annual rate, and compounding, all in the browser.",
    summary:
      "Enter present value, optional periodic contribution, annual interest rate, compounding frequency, and years to see future value.",
    cta: "Calculate",
  },
  {
    keyword: "roi calculator",
    aliases: ["return on investment calculator", "investment roi calculator"],
    slug: "roi-calculator",
    href: "/finance/roi-calculator",
    title: "ROI Calculator",
    shortTitle: "ROI Calculator",
    category: "finance",
    description:
      "ROI %, net profit, and final value from an initial investment plus ending value or gain, all in the browser.",
    summary:
      "Enter initial investment and final value (or net profit) to see return on investment percent and gain.",
    cta: "Calculate",
  },
  {
    keyword: "utm builder",
    aliases: ["utm generator", "utm maker", "utm link builder"],
    slug: "utm-builder",
    href: "/seo/utm-builder",
    title: "UTM Builder",
    shortTitle: "UTM Builder",
    category: "seo",
    description:
      "UTM generator, maker, and link builder for campaign URLs, including bulk CSV, all in the browser.",
    summary:
      "Add utm_source, medium, campaign, and optional fields, or generate a batch from CSV.",
    cta: "Copy URL",
  },
  {
    keyword: "robots.txt builder",
    aliases: ["robot.txt generator", "robots.txt generator", "robots txt builder"],
    slug: "robots-txt-builder",
    href: "/seo/robots-txt-builder",
    title: "Robots.txt Builder",
    shortTitle: "Robots.txt Builder",
    category: "seo",
    description:
      "Robots.txt builder and robot.txt generator for allow/disallow rules, user-agent groups, sitemap URLs, and AI crawler extras.",
    summary:
      "Write user-agent groups, allow or disallow paths, add a sitemap, then copy or download robots.txt.",
    cta: "Generate",
  },
  {
    keyword: "schema markup validator",
    aliases: ["schema checker", "json-ld validator", "jsonld validator"],
    slug: "schema-markup-validator",
    href: "/seo/schema-markup-validator",
    title: "Schema Markup Validator",
    shortTitle: "Schema Markup Validator",
    category: "seo",
    description:
      "Schema markup validator and schema checker for JSON-LD, detect @context and @type, flag common errors, and pretty-print in the browser.",
    summary:
      "Paste JSON-LD or a script tag, validate structure, then copy a pretty-printed document.",
    cta: "Validate",
  },
  {
    keyword: "domain age checker",
    aliases: [
      "check domain age",
      "website age checker",
      "domain age lookup",
      "whois age checker",
    ],
    slug: "domain-age-checker",
    href: "/seo/domain-age-checker",
    title: "Domain Age Checker",
    shortTitle: "Domain Age Checker",
    category: "seo",
    description:
      "Domain age checker for registration date, age in years/months/days, registrar, and expiration, public RDAP in the browser, or paste WHOIS. Nothing uploaded.",
    summary:
      "Enter a domain to query public RDAP, or paste WHOIS/RDAP text to parse creation and expiry dates locally.",
    cta: "Validate",
  },
  {
    keyword: "cpm calculator",
    aliases: ["cost per mille calculator", "cost per thousand calculator"],
    slug: "cpm-calculator",
    href: "/seo/cpm-calculator",
    title: "CPM Calculator",
    shortTitle: "CPM Calculator",
    category: "seo",
    description:
      "CPM calculator for cost per 1,000 impressions: solve CPM, cost, or impressions, plus CPC and CTR, all in the browser.",
    summary:
      "Enter cost and impressions to see CPM, or switch modes to solve cost, impressions, or CPM from CPC and CTR.",
    cta: "Calculate",
  },
  {
    keyword: "uuid generator",
    aliases: ["online guid generator"],
    slug: "uuid-generator",
    href: "/dev/uuid-generator",
    title: "UUID Generator",
    shortTitle: "UUID Generator",
    category: "dev",
    description:
      "Generate UUID v4 and UUID v7 (also used as an online GUID generator) with bulk copy.",
    summary: "Create one or many RFC 9562 UUIDs with Web Crypto. Copy one or copy all.",
    cta: "Generate",
  },
  {
    keyword: "jwt decoder",
    aliases: ["jwt token decoder"],
    slug: "jwt-decoder",
    href: "/dev/jwt-decoder",
    title: "JWT Decoder",
    shortTitle: "JWT Decoder",
    category: "dev",
    description:
      "Decode a JWT header and payload to readable JSON in the browser. No signature check, nothing uploaded.",
    summary:
      "Paste a JWT token to base64url-decode the header and claims. Decoding is not verification.",
    cta: "Decode",
  },
  {
    keyword: "cron expression generator",
    aliases: ["cron generator", "cron maker", "crontab generator"],
    slug: "cron-expression-generator",
    href: "/dev/cron-expression-generator",
    title: "Cron Expression Generator",
    shortTitle: "Cron Expression Generator",
    category: "dev",
    description:
      "Build a standard 5-field cron expression with presets, a human-readable summary, and upcoming run times, all in the browser.",
    summary:
      "Pick minute, hour, day, month, and weekday fields or a preset, then copy the expression.",
    cta: "Generate",
  },
  {
    keyword: "sql formatter",
    aliases: [],
    slug: "sql-formatter",
    href: "/dev/sql-formatter",
    title: "SQL Formatter",
    shortTitle: "SQL Formatter",
    category: "dev",
    description:
      "Pretty-print SQL with indentation and uppercase keywords in the browser. Copy the formatted query. Nothing uploaded.",
    summary:
      "Paste a query to format SELECT, JOIN, and nested subqueries, then copy the result.",
    cta: "Format",
  },
  {
    keyword: "json formatter",
    aliases: [],
    slug: "json-formatter",
    href: "/dev/json-formatter",
    title: "JSON Formatter",
    shortTitle: "JSON Formatter",
    category: "dev",
    description:
      "Validate and pretty-print JSON in the browser with 2 or 4 spaces or tabs, minify, or sort keys. Copy or download. Nothing uploaded.",
    summary:
      "Paste JSON to validate it, pretty-print or minify it, then copy or download the result.",
    cta: "Format",
  },
  {
    keyword: "xml formatter",
    aliases: ["xml beautifier", "xml validator", "xml pretty print", "format xml online"],
    slug: "xml-formatter",
    href: "/dev/xml-formatter",
    title: "XML Formatter",
    shortTitle: "XML Formatter",
    category: "dev",
    description:
      "Validate, pretty-print, and minify XML in the browser with line-numbered errors. Copy or download. Nothing uploaded.",
    summary:
      "Paste XML to validate it, pretty-print or minify it, then copy or download the result.",
    cta: "Format",
  },
  {
    keyword: "html formatter",
    aliases: ["html beautifier", "html pretty print", "format html online", "html minifier"],
    slug: "html-formatter",
    href: "/dev/html-formatter",
    title: "HTML Formatter",
    shortTitle: "HTML Formatter",
    category: "dev",
    description:
      "Beautify or minify HTML in the browser with 2 or 4 spaces or tabs. Copy or download. Nothing uploaded.",
    summary:
      "Paste HTML to beautify or minify it, then copy or download the result.",
    cta: "Format",
  },
  {
    keyword: "unix timestamp converter",
    aliases: ["epoch converter", "unix time converter", "unix epoch converter", "epoch timestamp converter"],
    slug: "unix-timestamp-converter",
    href: "/dev/unix-timestamp-converter",
    title: "Unix Timestamp Converter",
    shortTitle: "Unix Timestamp Converter",
    category: "dev",
    description:
      "Convert Unix time in seconds or milliseconds to UTC and local dates, or turn a date into a timestamp. Live current Unix time. Nothing uploaded.",
    summary:
      "Paste a timestamp or pick a date to convert both ways in UTC or local time, then copy the result.",
    cta: "Convert",
  },
  {
    keyword: "heic to png converter",
    aliases: ["heic to png", "heif to png", "heic converter"],
    slug: "heic-to-png",
    href: "/convert/heic-to-png",
    title: "HEIC to PNG Converter",
    shortTitle: "HEIC to PNG Converter",
    category: "convert",
    description:
      "Convert HEIC and HEIF photos to PNG in the browser. Batch convert, then download. Files never leave the device.",
    summary:
      "Select one or more .heic or .heif files and download PNG copies. Decoding stays in your browser.",
    cta: "Convert",
  },
  {
    keyword: "heic to pdf converter",
    aliases: ["heic to pdf", "heif to pdf", "heic pdf converter"],
    slug: "heic-to-pdf",
    href: "/convert/heic-to-pdf",
    title: "HEIC to PDF Converter",
    shortTitle: "HEIC to PDF Converter",
    category: "convert",
    description:
      "Convert HEIC and HEIF photos to PDF in the browser. Batch convert, then download. Files never leave the device.",
    summary:
      "Select one or more .heic or .heif files and download a one-page PDF for each. Decoding stays in your browser.",
    cta: "Convert",
  },
  {
    keyword: "excel to pdf converter",
    aliases: ["excel to pdf", "xlsx to pdf", "xls to pdf"],
    slug: "excel-to-pdf",
    href: "/convert/excel-to-pdf",
    title: "Excel to PDF Converter",
    shortTitle: "Excel to PDF Converter",
    category: "convert",
    description:
      "Convert Excel .xlsx and .xls spreadsheets to PDF in the browser. Batch convert, then download. Files never leave the device.",
    summary:
      "Select one or more .xlsx or .xls files and download a table PDF for each workbook. Parsing stays in your browser.",
    cta: "Convert",
  },
  {
    keyword: "csv to excel",
    aliases: [
      "csv to excel converter",
      "convert csv to excel",
      "csv to xlsx",
    ],
    slug: "csv-to-excel",
    href: "/convert/csv-to-excel",
    title: "CSV to Excel Converter",
    shortTitle: "CSV to Excel",
    category: "convert",
    description:
      "Convert CSV to Excel (.xlsx) in the browser. Paste or open a .csv file, then download a spreadsheet. Nothing is uploaded.",
    summary:
      "Paste CSV or choose a .csv file to get Excel columns, a preview, and an .xlsx download. Parsing stays in your browser.",
    cta: "Convert",
  },
  {
    keyword: "json to csv",
    aliases: [
      "json to csv converter",
      "convert json to csv",
      "json2csv",
    ],
    slug: "json-to-csv",
    href: "/convert/json-to-csv",
    title: "JSON to CSV Converter",
    shortTitle: "JSON to CSV",
    category: "convert",
    description:
      "Convert JSON arrays and objects to CSV in the browser. Paste or open a .json file, then copy or download. Nothing is uploaded.",
    summary:
      "Paste JSON or choose a .json file to get CSV columns, a preview, and a download. Parsing stays in your browser.",
    cta: "Convert",
  },
  {
    keyword: "png to jpg",
    aliases: ["png to jpg converter", "convert png to jpg"],
    slug: "png-to-jpg",
    href: "/convert/png-to-jpg",
    title: "PNG to JPG Converter",
    shortTitle: "PNG to JPG Converter",
    category: "convert",
    description:
      "Convert PNG images to JPG in the browser. Batch convert, then download. Files never leave the device.",
    summary:
      "Select one or more .png files and download JPG copies. Encoding stays in your browser.",
    cta: "Convert",
  },
  {
    keyword: "mm to inches calculator",
    aliases: ["mm to inches", "millimeters to inches", "mm to in converter"],
    slug: "mm-to-inches-calculator",
    href: "/convert/mm-to-inches-calculator",
    title: "Mm to Inches Calculator",
    shortTitle: "Mm to Inches",
    category: "convert",
    description:
      "Convert millimeters to inches (and inches back to mm) with the exact 1 inch = 25.4 mm formula, decimal and fractional inches, all in the browser.",
    summary:
      "Enter millimeters or inches to see the other unit, plus a nearest 1/64 inch fraction. Nothing is uploaded.",
    cta: "Convert",
  },
  {
    keyword: "watts to amps",
    aliases: ["watts to amps calculator", "amps to watts", "amps to watts calculator", "convert watts to amps", "watts to amps converter"],
    slug: "watts-to-amps",
    href: "/convert/watts-to-amps",
    title: "Watts to Amps Calculator",
    shortTitle: "Watts to Amps",
    category: "convert",
    description:
      "Convert watts to amps or amps to watts for DC, AC single phase, and AC three phase with voltage and power factor. Shows the formula used.",
    summary:
      "Enter watts or amps, volts, and power factor to get the other value for DC, 1-phase, or 3-phase. Nothing is uploaded.",
    cta: "Convert",
  },
  {
    keyword: "cubic yard calculator",
    aliases: ["cubic yards calculator", "mulch calculator", "gravel calculator"],
    slug: "cubic-yard-calculator",
    href: "/convert/cubic-yard-calculator",
    title: "Cubic Yard Calculator",
    shortTitle: "Cubic Yard Calculator",
    category: "convert",
    description:
      "Cubic yards and cubic feet from length × width × depth (or a cylinder) in feet or inches, mulch, gravel, concrete, soil, and sand, all in the browser.",
    summary:
      "Enter rectangle or cylinder dimensions in feet or inches. Optional bag count. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "soft wash mix calculator",
    aliases: [
      "softwash mix calculator",
      "house wash mix calculator",
      "bleach wash calculator",
    ],
    slug: "soft-wash-mix-calculator",
    href: "/home/soft-wash-mix-calculator",
    title: "Soft Wash Mix Calculator",
    shortTitle: "Soft Wash Mix Calculator",
    category: "home",
    description:
      "Educational gallons of mix, bleach, water, and surfactant from surface, square feet, and soil, then request a local quote.",
    summary:
      "Pick siding, roof, concrete, or fence, enter square feet or L×W, and see a typical pro-range SH mix. Optional quote form after results.",
    cta: "Calculate",
  },
  {
    keyword: "house sq ft estimator",
    aliases: [
      "house square footage estimator",
      "wall square footage calculator",
      "roof square footage estimator",
    ],
    slug: "house-sq-ft-estimator",
    href: "/home/house-sq-ft-estimator",
    title: "House Sq-Ft Estimator",
    shortTitle: "House Sq-Ft Estimator",
    category: "home",
    description:
      "Educational wall or roof square feet from L×W or footprint, 1–2 stories, and an optional roof pitch bump, then request a local quote.",
    summary:
      "Toggle walls vs roof, enter length × width or footprint, and see an envelope estimate. Optional quote form after results.",
    cta: "Calculate",
  },
  {
    keyword: "vinyl siding cleanability",
    aliases: [
      "vinyl siding cleaner checker",
      "siding cleanability checker",
      "vinyl siding wash checker",
    ],
    slug: "vinyl-siding-cleanability",
    href: "/home/vinyl-siding-cleanability",
    title: "Vinyl Siding Cleanability Checker",
    shortTitle: "Vinyl Siding Cleanability",
    category: "home",
    description:
      "Educational good / caution / skip soft-wash fit from siding type, soil, age, and shade, then request a local quote.",
    summary:
      "Choose vinyl, fiber cement, wood, or other, plus soil and shade, for a short educational fit score. Optional quote form after results.",
    cta: "Calculate",
  },
  {
    keyword: "roof algae severity",
    aliases: ["roof algae quiz", "roof streak quiz", "roof algae checker"],
    slug: "roof-algae-severity",
    href: "/home/roof-algae-severity",
    title: "Roof Algae Severity Quiz",
    shortTitle: "Roof Algae Severity Quiz",
    category: "home",
    description:
      "Educational 1–4 streak score from coverage, roof age, trees, and north face, plus a typical soft-wash candidate note, not a diagnosis.",
    summary:
      "Describe streak coverage and shade factors for a 1–4 appearance score. Optional quote form after results.",
    cta: "Calculate",
  },
  {
    keyword: "roofing calculator",
    aliases: ["roof square calculator", "roofing squares calculator"],
    slug: "roofing-calculator",
    href: "/home/roofing-calculator",
    title: "Roofing Calculator",
    shortTitle: "Roofing Calculator",
    category: "home",
    description:
      "Roof surface area, roofing squares, and squares with waste from length × width or plan area, plus an optional pitch factor. Optional price per square stays blank.",
    summary:
      "Enter roof length and width or a plan area, an optional pitch, and waste. One square is 100 sq ft. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "roof pitch calculator",
    aliases: ["roof pitch", "pitch of a roof calculator", "roof slope calculator", "rafter length calculator"],
    slug: "roof-pitch-calculator",
    href: "/home/roof-pitch-calculator",
    title: "Roof Pitch Calculator",
    shortTitle: "Roof Pitch Calculator",
    category: "home",
    description:
      "Enter rise and run to get roof pitch (x/12), angle in degrees, slope percent, and the rafter multiplier. Runs in your browser.",
    summary:
      "Enter rise and run in the same unit. See pitch per 12, angle, slope percent, and rafter length. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "voltage drop calculator",
    aliases: ["voltage drop", "wire voltage drop calculator", "wire size voltage drop calculator", "awg voltage drop calculator"],
    slug: "voltage-drop-calculator",
    href: "/home/voltage-drop-calculator",
    title: "Voltage Drop Calculator",
    shortTitle: "Voltage Drop Calculator",
    category: "home",
    description:
      "Enter wire material, AWG, length, amps, voltage, and phase to get volts dropped, percent drop, voltage at load, and the smallest AWG under 3%. Uses NEC Table 8.",
    summary:
      "Check copper or aluminum wire voltage drop against the 3% guideline. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "concrete calculator",
    aliases: ["concrete slab calculator", "cubic yards of concrete calculator", "concrete bag calculator"],
    slug: "concrete-calculator",
    href: "/home/concrete-calculator",
    title: "Concrete Calculator",
    shortTitle: "Concrete Calculator",
    category: "home",
    description:
      "Concrete volume in cubic yards and cubic feet for slabs, patios, footings, and round columns, plus waste and 40, 60, and 80 lb bag counts.",
    summary:
      "Enter slab length, width, and thickness or a column diameter and height. Get cubic yards and bags. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "square footage calculator",
    aliases: ["sq ft calculator", "square feet calculator", "area calculator"],
    slug: "square-footage-calculator",
    href: "/home/square-footage-calculator",
    title: "Square Footage Calculator",
    shortTitle: "Square Footage Calculator",
    category: "home",
    description:
      "Square feet for rectangles, L-shaped rooms, triangles, and circles from feet and inches, with multiple rooms summed and sq yd and sq m conversions.",
    summary:
      "Pick a shape, enter feet and inches, and add rooms. Optional waste percent. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "insulation calculator",
    aliases: ["attic insulation calculator", "r value calculator", "blown in insulation calculator", "how much insulation do i need"],
    slug: "insulation-calculator",
    href: "/home/insulation-calculator",
    title: "Insulation Calculator",
    shortTitle: "Insulation Calculator",
    category: "home",
    description:
      "R-value target by climate zone, then batts, rolls, or bags of blown-in insulation for attics, cathedral ceilings, walls, and floors, minus what you already have.",
    summary:
      "Enter square footage and climate zone. Get R-value, depth, and batts, rolls, or bags. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "drywall calculator",
    aliases: ["drywall sheet calculator", "sheetrock calculator", "how much drywall do i need"],
    slug: "drywall-calculator",
    href: "/home/drywall-calculator",
    title: "Drywall Calculator",
    shortTitle: "Drywall Calculator",
    category: "home",
    description:
      "Drywall sheets for walls and ceilings in 4 × 8, 4 × 10, or 4 × 12 sizes, minus doors and windows, plus joint compound, tape, and screws.",
    summary:
      "Enter room length, width, and wall height. Get sheets, mud, tape, and screws. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "wallpaper calculator",
    aliases: ["how much wallpaper do i need", "wallpaper roll calculator"],
    slug: "wallpaper-calculator",
    href: "/home/wallpaper-calculator",
    title: "Wallpaper Calculator",
    shortTitle: "Wallpaper Calculator",
    category: "home",
    description:
      "Wallpaper rolls for a room in feet or meters, minus doors and windows, with roll size, pattern repeat, and waste percent.",
    summary:
      "Enter room length, width, and wall height. Get rolls, strips, and strip length. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "sod calculator",
    aliases: ["how much sod do i need", "sod pallet calculator", "sod square footage calculator"],
    slug: "sod-calculator",
    href: "/home/sod-calculator",
    title: "Sod Calculator",
    shortTitle: "Sod Calculator",
    category: "home",
    description:
      "Square feet, rolls, and pallets of sod from lawn length and width or total area, with a waste percent and editable roll and pallet sizes.",
    summary:
      "Enter lawn size and waste percent. Get square feet, rolls, and pallets. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "fence calculator",
    aliases: ["how many fence posts do i need", "fence post calculator", "fence picket calculator"],
    slug: "fence-calculator",
    href: "/home/fence-calculator",
    title: "Fence Calculator",
    shortTitle: "Fence Calculator",
    category: "home",
    description:
      "Fence posts, sections, rails, and pickets from fence length or a rectangle, gates, post spacing, and a waste percent.",
    summary:
      "Enter fence length, gates, and post spacing. Get posts, sections, rails, and pickets. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "deck calculator",
    aliases: ["how many deck boards do i need", "decking calculator", "deck board calculator"],
    slug: "deck-calculator",
    href: "/home/deck-calculator",
    title: "Deck Calculator",
    shortTitle: "Deck Calculator",
    category: "home",
    description:
      "Deck boards, joists, beams, and posts from deck size, board width and gap, joist spacing, and a waste percent.",
    summary:
      "Enter deck size, board width and gap, and joist spacing. Get boards, joists, beams, and posts. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "cfm calculator",
    aliases: ["cubic feet per minute calculator", "cfm calculation", "air changes per hour calculator", "duct cfm calculator"],
    slug: "cfm-calculator",
    href: "/home/cfm-calculator",
    title: "CFM Calculator",
    shortTitle: "CFM Calculator",
    category: "home",
    description:
      "Airflow in CFM from room size and air changes per hour, air changes from fan CFM, and duct CFM or air velocity from round or rectangular duct size.",
    summary:
      "Enter room size and air changes, or duct size and air speed. Get CFM, air changes, and duct velocity. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "flooring calculator",
    aliases: ["how much flooring do i need", "floor calculator", "laminate flooring calculator", "flooring square footage calculator"],
    slug: "flooring-calculator",
    href: "/home/flooring-calculator",
    title: "Flooring Calculator",
    shortTitle: "Flooring Calculator",
    category: "home",
    description:
      "Floor area, area with waste, and boxes of flooring for one or more rooms from length and width in feet and inches, a waste percent, and square feet per box.",
    summary:
      "Enter room length and width and a waste percent. Get floor area, area with waste, and boxes. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "tile calculator",
    aliases: ["how many tiles do i need", "floor tile calculator", "tile square footage calculator"],
    slug: "tile-calculator",
    href: "/home/tile-calculator",
    title: "Tile Calculator",
    shortTitle: "Tile Calculator",
    category: "home",
    description:
      "Tiles and boxes needed for a floor, wall, or backsplash from area or length and width, tile size, grout gap, and a waste percent.",
    summary:
      "Enter area, tile size, grout gap, and waste. Get tiles and boxes. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "ratio calculator",
    aliases: ["simplify ratio calculator", "ratio simplifier", "equivalent ratio calculator"],
    slug: "ratio-calculator",
    href: "/math/ratio-calculator",
    title: "Ratio Calculator",
    shortTitle: "Ratio Calculator",
    category: "math",
    description:
      "Simplify a ratio to lowest terms or solve a missing value in A : B = C : D, with 1 : n, decimal, and percentage forms.",
    summary:
      "Enter two numbers to simplify, or three of A, B, C, D to solve the fourth. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "proportion calculator",
    aliases: ["proportions calculator", "solve proportion calculator", "cross multiplication calculator"],
    slug: "proportion-calculator",
    href: "/math/proportion-calculator",
    title: "Proportion Calculator",
    shortTitle: "Proportion Calculator",
    category: "math",
    description:
      "Solve a proportion A / B = C / D for the missing value, or check if two ratios are proportional with cross products and the scale factor.",
    summary:
      "Enter three of A, B, C, D to solve the fourth, or all four to check. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "gcf calculator",
    aliases: ["greatest common factor calculator", "gcd calculator", "hcf calculator"],
    slug: "gcf-calculator",
    href: "/math/gcf-calculator",
    title: "GCF Calculator",
    shortTitle: "GCF Calculator",
    category: "math",
    description:
      "Find the greatest common factor (GCD/HCF) of 2 to 20 whole numbers with prime factorization, Euclidean algorithm steps, common factors, and the LCM.",
    summary:
      "Enter whole numbers separated by commas or spaces. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "factoring calculator",
    aliases: ["factor calculator", "prime factorization calculator", "factorization calculator"],
    slug: "factoring-calculator",
    href: "/math/factoring-calculator",
    title: "Factoring Calculator",
    shortTitle: "Factoring Calculator",
    category: "math",
    description:
      "Find the prime factorization of a whole number, list every positive factor, see the factor count, and tell whether the number is prime or composite.",
    summary:
      "Enter a positive whole number. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "pythagorean theorem calculator",
    aliases: ["pythagorean calculator", "pythagoras calculator", "hypotenuse calculator", "right triangle calculator", "a2 b2 c2 calculator"],
    slug: "pythagorean-theorem-calculator",
    href: "/math/pythagorean-theorem-calculator",
    title: "Pythagorean Theorem Calculator",
    shortTitle: "Pythagorean Theorem",
    category: "math",
    description:
      "Solve for the hypotenuse or a missing leg of a right triangle with a² + b² = c², see the steps, and check whether three sides make a right triangle.",
    summary:
      "Pick the side to solve for and enter the other two. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "slope calculator",
    aliases: ["slope from two points calculator", "find slope calculator", "rise over run calculator"],
    slug: "slope-calculator",
    href: "/math/slope-calculator",
    title: "Slope Calculator",
    shortTitle: "Slope Calculator",
    category: "math",
    description:
      "Find the slope from two points with rise over run, angle in degrees, y-intercept, and point-slope form. Handles vertical and horizontal lines.",
    summary:
      "Enter (x1, y1) and (x2, y2). Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "standard deviation calculator",
    aliases: ["sample standard deviation calculator", "population standard deviation calculator", "variance calculator"],
    slug: "standard-deviation-calculator",
    href: "/math/standard-deviation-calculator",
    title: "Standard Deviation Calculator",
    shortTitle: "Standard Deviation Calculator",
    category: "math",
    description:
      "Find sample and population standard deviation, variance, mean, sum, and count from a list of numbers, with step-by-step work.",
    summary:
      "Paste numbers separated by commas, spaces, or new lines. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "percentage calculator",
    aliases: ["percent calculator", "percentage increase calculator", "percent change calculator"],
    slug: "percentage-calculator",
    href: "/math/percentage-calculator",
    title: "Percentage Calculator",
    shortTitle: "Percentage Calculator",
    category: "math",
    description:
      "Find X% of Y, what percent X is of Y, and the percent increase or decrease from X to Y, with step-by-step work.",
    summary:
      "Pick a mode and enter two numbers. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "long division calculator",
    aliases: ["long division calculator with remainders", "long division calculator with decimals", "long division solver"],
    slug: "long-division-calculator",
    href: "/math/long-division-calculator",
    title: "Long Division Calculator",
    shortTitle: "Long Division Calculator",
    category: "math",
    description:
      "Divide two numbers with every long division step shown: quotient and remainder, the decimal answer, and repeating decimals.",
    summary:
      "Enter a dividend and a divisor. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "lcm calculator",
    aliases: ["least common multiple calculator", "lowest common multiple calculator", "lcm finder"],
    slug: "lcm-calculator",
    href: "/math/lcm-calculator",
    title: "LCM Calculator",
    shortTitle: "LCM Calculator",
    category: "math",
    description:
      "Find the least common multiple of 2 to 20 whole numbers with prime factorization, GCF method steps, and listed multiples.",
    summary:
      "Enter whole numbers separated by commas or spaces. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "quadratic formula calculator",
    aliases: ["quadratic equation calculator", "quadratic equation solver", "discriminant calculator"],
    slug: "quadratic-formula-calculator",
    href: "/math/quadratic-formula-calculator",
    title: "Quadratic Formula Calculator",
    shortTitle: "Quadratic Formula Calculator",
    category: "math",
    description:
      "Solve ax² + bx + c = 0 with the discriminant shown step by step, real or complex roots, and the parabola's vertex and axis of symmetry.",
    summary:
      "Enter a, b, and c. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "square root calculator",
    aliases: ["simplify square root calculator", "simplest radical form calculator", "cube root calculator"],
    slug: "square-root-calculator",
    href: "/math/square-root-calculator",
    title: "Square Root Calculator",
    shortTitle: "Square Root Calculator",
    category: "math",
    description:
      "Find a square root as a decimal and a simplified radical (√72 = 6√2), flag perfect squares, switch to cube roots, and get imaginary answers for negatives.",
    summary:
      "Enter any number. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "scientific notation calculator",
    aliases: ["scientific notation converter", "standard form to scientific notation calculator", "e notation calculator"],
    slug: "scientific-notation-calculator",
    href: "/math/scientific-notation-calculator",
    title: "Scientific Notation Calculator",
    shortTitle: "Scientific Notation Calculator",
    category: "math",
    description:
      "Convert numbers to scientific notation (123,000 = 1.23 × 10⁵) and back, see E notation, and add, subtract, multiply or divide in scientific notation with steps.",
    summary:
      "Enter any number or two numbers to combine. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "interquartile range calculator",
    aliases: ["iqr calculator", "quartile calculator", "calculate quartiles", "five number summary calculator", "outlier calculator"],
    slug: "iqr-calculator",
    href: "/math/iqr-calculator",
    title: "IQR Calculator",
    shortTitle: "IQR Calculator",
    category: "math",
    description:
      "Find Q1, the median, Q3, the interquartile range, the five-number summary and outliers for any list of numbers.",
    summary:
      "Paste your numbers and pick a quartile method. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "confidence interval calculator",
    aliases: ["confidence interval for a mean calculator", "confidence interval for a proportion calculator", "95 confidence interval calculator", "margin of error calculator"],
    slug: "confidence-interval-calculator",
    href: "/math/confidence-interval-calculator",
    title: "Confidence Interval Calculator",
    shortTitle: "Confidence Interval Calculator",
    category: "math",
    description:
      "Find a confidence interval for a mean (z or t) or a proportion at 90%, 95%, 99% or a custom level, with the margin of error and critical value.",
    summary:
      "Choose mean or proportion, enter your sample statistics and a confidence level. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "volume calculator",
    aliases: ["volume of a cylinder calculator", "volume of a sphere calculator", "cone volume calculator", "rectangular prism volume calculator", "cube volume calculator", "pyramid volume calculator"],
    slug: "volume-calculator",
    href: "/math/volume-calculator",
    title: "Volume Calculator",
    shortTitle: "Volume Calculator",
    category: "math",
    description:
      "Find the volume of a cube, rectangular prism, cylinder, sphere, cone or pyramid in mm, cm, m, in, ft or yd, with liters, gallons and cubic yards.",
    summary:
      "Pick a shape and a unit, then enter the dimensions. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "standard form calculator",
    aliases: ["standard form of a linear equation calculator", "slope intercept to standard form calculator", "point slope to standard form calculator", "ax+by=c calculator", "standard form to scientific notation"],
    slug: "standard-form-calculator",
    href: "/math/standard-form-calculator",
    title: "Standard Form Calculator",
    shortTitle: "Standard Form Calculator",
    category: "math",
    description:
      "Convert slope-intercept or point-slope form to standard form Ax + By = C with steps, or write a number as a × 10ⁿ.",
    summary:
      "Enter a slope and intercept or a point. Nothing is uploaded.",
    cta: "Convert",
  },
  {
    keyword: "p value calculator",
    aliases: ["p-value calculator", "p value from z score", "p value from t score", "p value from chi square", "z score to p value calculator"],
    slug: "p-value-calculator",
    href: "/math/p-value-calculator",
    title: "P-Value Calculator",
    shortTitle: "P-Value Calculator",
    category: "math",
    description:
      "Get the p-value from a z score, t score or chi-square statistic, one-tailed or two-tailed, with a significance check against alpha.",
    summary:
      "Pick a test, enter the statistic and alpha. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "log calculator",
    aliases: ["logarithm calculator", "natural log calculator", "ln calculator", "antilog calculator", "log base calculator"],
    slug: "log-calculator",
    href: "/math/log-calculator",
    title: "Log Calculator",
    shortTitle: "Log Calculator",
    category: "math",
    description:
      "Find log base 10, natural log (ln), any custom base and the antilog, with change of base steps written out.",
    summary:
      "Enter a number and a base, or switch to antilog. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "exponent calculator",
    aliases: ["power calculator", "exponents calculator", "fractional exponent calculator", "negative exponent calculator"],
    slug: "exponent-calculator",
    href: "/math/exponent-calculator",
    title: "Exponent Calculator",
    shortTitle: "Exponent Calculator",
    category: "math",
    description:
      "Raise any number to a power (2¹⁰ = 1,024), including negative, decimal and fractional exponents, see huge answers in scientific notation, and solve for a missing base or exponent.",
    summary:
      "Enter a base and an exponent. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "rounding calculator",
    aliases: ["round to the nearest calculator", "decimal rounding calculator", "round to 2 decimal places calculator", "bankers rounding calculator"],
    slug: "rounding-calculator",
    href: "/math/rounding-calculator",
    title: "Rounding Calculator",
    shortTitle: "Rounding Calculator",
    category: "math",
    description:
      "Round any number to N decimal places or to the nearest whole number, 10, 100 or 1,000 using half up, half even (banker's), always up or always down, with steps.",
    summary:
      "Enter a number and pick where to round. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "significant figures calculator",
    aliases: ["sig fig calculator", "sig fig counter", "significant figures counter", "round to significant figures calculator"],
    slug: "significant-figures-calculator",
    href: "/math/significant-figures-calculator",
    title: "Significant Figures Calculator",
    shortTitle: "Sig Fig Calculator",
    category: "math",
    description:
      "Count significant figures in any number, see which zeros count, and round to N sig figs. Handles trailing zeros, decimals and scientific notation, with steps.",
    summary:
      "Enter a number to count or round its sig figs. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "btu calculator",
    aliases: ["ac btu calculator", "room btu calculator", "air conditioner size calculator", "heating btu calculator"],
    slug: "btu-calculator",
    href: "/home/btu-calculator",
    title: "BTU Calculator",
    shortTitle: "BTU Calculator",
    category: "home",
    description:
      "Cooling and heating BTUs for a room from its size, adjusted for ceiling height, sun exposure, people and a kitchen, with a suggested standard AC unit size.",
    summary:
      "Enter room length and width or square feet, then sun, people and ceiling height. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "stair calculator",
    aliases: ["stair stringer calculator", "stair rise and run calculator", "step calculator", "stairs calculator"],
    slug: "stair-calculator",
    href: "/home/stair-calculator",
    title: "Stair Calculator",
    shortTitle: "Stair Calculator",
    category: "home",
    description:
      "Number of steps, riser height, tread depth, total run, stringer length and stair angle from total rise, with typical residential limit checks.",
    summary:
      "Enter total rise, max riser height and tread depth. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "circumference calculator",
    aliases: ["circumference of a circle calculator", "radius calculator", "diameter calculator", "circle circumference calculator"],
    slug: "circumference-calculator",
    href: "/math/circumference-calculator",
    title: "Circumference Calculator",
    shortTitle: "Circumference Calculator",
    category: "math",
    description:
      "Solve a circle's radius, diameter, circumference or area from any one of them, in terms of π and as decimals, with units and formulas.",
    summary:
      "Pick what you know, enter it and choose a unit. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "rule of 72 calculator",
    aliases: ["rule of seventy two calculator", "doubling time calculator", "rule of 72 investment calculator"],
    slug: "rule-of-72-calculator",
    href: "/finance/rule-of-72-calculator",
    title: "Rule of 72 Calculator",
    shortTitle: "Rule of 72 Calculator",
    category: "finance",
    description:
      "Years to double from a rate, or the rate to double in N years, with Rule of 72 estimates beside exact compound answers plus Rules of 70 and 69.3, all in the browser.",
    summary:
      "Enter an annual rate or years to double. See Rule of 72, 70, and 69.3 estimates next to the exact compound answer.",
    cta: "Calculate",
  },
  {
    keyword: "heloc calculator",
    aliases: ["home equity line of credit calculator", "heloc payment calculator", "home equity credit line calculator"],
    slug: "heloc-calculator",
    href: "/finance/heloc-calculator",
    title: "HELOC Calculator",
    shortTitle: "HELOC Calculator",
    category: "finance",
    description:
      "Interest-only draw payment, fully amortizing repayment payment, payment jump, LTV/CLTV, max HELOC from equity, and optional extra payments, all in the browser.",
    summary:
      "Enter home value, mortgage, HELOC limit, drawn amount, APR, and draw/repayment years to see both phase payments and LTV/CLTV.",
    cta: "Calculate",
  },
  {
    keyword: "pay raise calculator",
    aliases: ["raise calculator", "salary increase calculator", "pay increase calculator", "raise percentage calculator"],
    slug: "pay-raise-calculator",
    href: "/finance/pay-raise-calculator",
    title: "Pay Raise Calculator",
    shortTitle: "Pay Raise Calculator",
    category: "finance",
    description:
      "Raise as a percent or dollar amount, or the raise percent between old and new pay, for hourly or salary, with new pay per hour, week, month, and year, all in the browser.",
    summary:
      "Enter current pay and a raise, or old and new pay. See the raise percent and the new pay and difference per hour, week, month, and year.",
    cta: "Calculate",
  },
  {
    keyword: "credit card payoff calculator",
    aliases: ["credit card payment calculator", "credit card debt payoff calculator", "pay off credit card calculator", "credit card interest payoff calculator"],
    slug: "credit-card-payoff-calculator",
    href: "/finance/credit-card-payoff-calculator",
    title: "Credit Card Payoff Calculator",
    shortTitle: "Credit Card Payoff Calculator",
    category: "finance",
    description:
      "Months to pay off a card from a fixed payment, or the payment needed to be debt-free by a target date, with total interest, total paid, and a warning when the payment doesn't cover interest, all in the browser.",
    summary:
      "Enter balance, APR, and a monthly payment or target months. See the payoff time or payment, total interest, and total paid.",
    cta: "Calculate",
  },
  {
    keyword: "dividend calculator",
    aliases: ["dividend income calculator", "dividend yield calculator", "dividend reinvestment calculator", "drip calculator"],
    slug: "dividend-calculator",
    href: "/finance/dividend-calculator",
    title: "Dividend Calculator",
    shortTitle: "Dividend Calculator",
    category: "finance",
    description:
      "Annual and per-payout dividend income from shares or an amount invested, plus a DRIP projection with optional dividend and price growth, all in the browser.",
    summary:
      "Enter shares or amount, price, and dividend or yield. See income per year and payout, and a year-by-year DRIP projection.",
    cta: "Calculate",
  },
  {
    keyword: "prorated rent calculator",
    aliases: ["prorated rent"],
    slug: "prorated-rent-calculator",
    href: "/finance/prorated-rent-calculator",
    title: "Prorated Rent Calculator",
    shortTitle: "Prorated Rent Calculator",
    category: "finance",
    description:
      "Calculate prorated rent for a move-in or move-out by actual days in the month, a 30-day month, or 365 days a year.",
    summary:
      "Enter monthly rent and a move-in or move-out date. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "cap rate calculator",
    aliases: ["capitalization rate calculator", "cap rate formula", "noi calculator"],
    slug: "cap-rate-calculator",
    href: "/finance/cap-rate-calculator",
    title: "Cap Rate Calculator",
    shortTitle: "Cap Rate Calculator",
    category: "finance",
    description:
      "Calculate NOI and the capitalization rate of a rental property from value, rent, vacancy, and expenses, plus the value implied by a target cap rate.",
    summary:
      "Enter price, rent, vacancy, and expenses. Get NOI and cap rate. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "net worth calculator",
    aliases: ["net worth", "personal net worth calculator", "assets and liabilities calculator"],
    slug: "net-worth-calculator",
    href: "/finance/net-worth-calculator",
    title: "Net Worth Calculator",
    shortTitle: "Net Worth Calculator",
    category: "finance",
    description:
      "Add cash, investments, retirement, home, and vehicles, subtract mortgage, loans, and credit cards, and see net worth and your asset-to-debt ratio.",
    summary:
      "Enter what you own and what you owe. Get net worth and asset-to-debt ratio. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "debt payoff calculator",
    aliases: ["debt payoff", "debt snowball calculator", "debt avalanche calculator", "debt snowball vs avalanche"],
    slug: "debt-payoff-calculator",
    href: "/finance/debt-payoff-calculator",
    title: "Debt Payoff Calculator",
    shortTitle: "Debt Payoff Calculator",
    category: "finance",
    description:
      "Enter several debts with balance, APR, and minimum payment plus an extra monthly payment. Compare avalanche vs snowball payoff dates, total interest, and the month-by-month schedule.",
    summary:
      "Compare avalanche and snowball payoff for multiple debts. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "roth ira calculator",
    aliases: ["roth ira growth calculator", "roth ira retirement calculator", "roth calculator"],
    slug: "roth-ira-calculator",
    href: "/finance/roth-ira-calculator",
    title: "Roth IRA Calculator",
    shortTitle: "Roth IRA Calculator",
    category: "finance",
    description:
      "Project a Roth IRA balance from your current balance, annual contribution, ages, and expected return, with total contributions, growth, and a year-by-year breakdown.",
    summary:
      "Enter your balance, annual contribution, ages, and return to see a projected Roth IRA balance.",
    cta: "Calculate",
  },
  {
    keyword: "apy calculator",
    aliases: ["annual percentage yield calculator", "apr to apy calculator", "apy calculation"],
    slug: "apy-calculator",
    href: "/finance/apy-calculator",
    title: "APY Calculator",
    shortTitle: "APY Calculator",
    category: "finance",
    description:
      "Convert an APR and a compounding frequency into APY, with the formula steps and optional one-year interest.",
    summary:
      "Enter an APR and compounding frequency to see APY and optional one-year interest.",
    cta: "Calculate",
  },
  {
    keyword: "present value calculator",
    aliases: ["pv calculator", "present value of a future sum calculator", "discount future value calculator"],
    slug: "present-value-calculator",
    href: "/finance/present-value-calculator",
    title: "Present Value Calculator",
    shortTitle: "Present Value Calculator",
    category: "finance",
    description:
      "Present value of a future amount plus optional periodic payments from a discount rate, years, and compounding, with the formula and steps, all in the browser.",
    summary:
      "Enter a future amount, discount rate, years, compounding, and optional payment to see what it is worth today.",
    cta: "Calculate",
  },
  {
    keyword: "npv calculator",
    aliases: ["net present value calculator", "npv calculation", "net present value"],
    slug: "npv-calculator",
    href: "/finance/npv-calculator",
    title: "NPV Calculator",
    shortTitle: "NPV Calculator",
    category: "finance",
    description:
      "Net present value of a cash-flow series from a discount rate, with the present value of each period, including period 0.",
    summary:
      "Enter a discount rate and a cash-flow series to see net present value and each period's present value.",
    cta: "Calculate",
  },
  {
    keyword: "gpa calculator",
    aliases: ["gpa calc", "college gpa calculator", "weighted gpa calculator", "cumulative gpa calculator"],
    slug: "gpa-calculator",
    href: "/math/gpa-calculator",
    title: "GPA Calculator",
    shortTitle: "GPA Calculator",
    category: "math",
    description:
      "Calculate semester and cumulative GPA on the 4.0 scale from letter grades and credit hours, with honors and AP weighting.",
    summary:
      "Enter grades and credits. Get semester and cumulative GPA. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "mean median mode calculator",
    aliases: ["mean median mode range calculator", "median calculator", "mode calculator", "average calculator"],
    slug: "mean-median-mode-calculator",
    href: "/math/mean-median-mode-calculator",
    title: "Mean Median Mode Calculator",
    shortTitle: "Mean Median Mode Calculator",
    category: "math",
    description:
      "Find the mean, median, mode, and range of a list of numbers, plus count, sum, min, and max, with step-by-step work.",
    summary:
      "Paste numbers separated by commas, spaces, or new lines. Nothing is uploaded.",
    cta: "Calculate",
  },
  {
    keyword: "system of equations calculator",
    aliases: ["solve system of equations calculator", "systems of equations calculator", "simultaneous equations calculator", "elimination calculator", "substitution calculator"],
    slug: "system-of-equations-calculator",
    href: "/math/system-of-equations-calculator",
    title: "System of Equations Calculator",
    shortTitle: "System of Equations Calculator",
    category: "math",
    description:
      "Solve 2x2 and 3x3 systems of linear equations with substitution and elimination steps written out.",
    summary:
      "Enter the coefficients of each equation. Fractions and decimals work. Nothing is uploaded.",
    cta: "Calculate",
  },
];

const publishedKeywords = new Set<string>();

for (const tool of TOOLS) {
  const key = tool.keyword.toLowerCase().trim();
  if (publishedKeywords.has(key)) {
    throw new Error(
      `Stop rule: do not publish a tool whose exact keyword already exists as its own page (${tool.keyword}).`,
    );
  }
  publishedKeywords.add(key);
}

export function getToolByHref(href: string): Tool | undefined {
  return TOOLS.find((tool) => tool.href === href);
}

export const FEATURED_TOOL_SLUGS = [
  "stock-average-calculator",
  "utm-builder",
  "heic-to-png",
] as const;

export const CATEGORY_ORDER: CategoryId[] = ["finance", "seo", "dev", "convert", "home", "math"];

export function getFeaturedTools(): Tool[] {
  return FEATURED_TOOL_SLUGS.map((slug) => {
    const tool = TOOLS.find((item) => item.slug === slug);
    if (!tool) {
      throw new Error(`Featured tool is missing from the registry: ${slug}`);
    }
    return tool;
  });
}

export function getToolsByCategory(category: CategoryId): Tool[] {
  return TOOLS.filter((tool) => tool.category === category);
}

export const RELATED_TOOLS_LIMIT = 8;

export function getRelatedTools(href: string, limit = RELATED_TOOLS_LIMIT): Tool[] {
  const current = getToolByHref(href);
  if (!current) return [];

  const inCategory = TOOLS.filter((tool) => tool.category === current.category);
  const currentIndex = inCategory.findIndex((tool) => tool.href === href);
  if (currentIndex === -1) return [];

  const others = inCategory.filter((tool) => tool.href !== href);
  if (others.length <= limit) return others;

  return others
    .map((tool) => {
      const toolIndex = inCategory.findIndex((item) => item.href === tool.href);
      return { tool, toolIndex, distance: Math.abs(toolIndex - currentIndex) };
    })
    .sort((a, b) => a.distance - b.distance || a.toolIndex - b.toolIndex)
    .slice(0, limit)
    .map((item) => item.tool);
}

export function keywordAlreadyPublished(keyword: string): boolean {
  return publishedKeywords.has(keyword.toLowerCase().trim());
}
