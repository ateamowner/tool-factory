import type { FaqItem } from "../lib/faq-schema.ts";

/**
 * Long-form "how it works" content for the tools that already earn search
 * impressions. Every number in `examples` is reproduced by the tool's own
 * src/lib function in src/lib/deep-dives.test.ts. Never fabricate.
 */
export type DeepDiveExample = {
  id: string;
  title: string;
  steps: string[];
  result: string;
};

export type DeepDive = {
  /** Heading noun, e.g. "date calculator". */
  name: string;
  howItWorks: string[];
  formulas: string[];
  mistakes: string[];
  examples: DeepDiveExample[];
  /** Extra FAQs appended to the page's FAQ list (and FAQPage JSON-LD). */
  faqs: FaqItem[];
};

export const DEEP_DIVES: Record<string, DeepDive> = {
  "date-calculator": {
    name: "date calculator",
    howItWorks: [
      "Each date is turned into a day number on the real calendar, then the two numbers are subtracted. Because it uses the real calendar, 28, 29, 30, and 31 day months and leap years are all counted correctly.",
      "For the years, months, and days view, the calculator counts whole years first, then whole months, then the days left over. When the end date's day of the month is smaller than the start date's, it borrows the length of the month before the end date.",
      "Adding months moves the month forward and keeps the same day. If that day does not exist in the new month, the date moves back to the last day of that month. Weeks and days are added after the months.",
    ],
    formulas: [
      "Days between = end date − start date (+ 1 if you include the end date)",
      "Weeks = whole weeks in the day count, with the rest shown as extra days",
      "Add months: same day in the new month, or the month's last day if it is shorter",
    ],
    mistakes: [
      "Counting both the first and last day when you want elapsed time. Monday to the next Monday is 7 days elapsed, not 8. Tick Include end date only for things like rentals or leave where the last day counts.",
      "Treating every month as 30 days. February 1 to March 1 is 28 days in 2027 but 29 days in 2028.",
      "Using 90 days when a contract says 3 months. From January 31, 2027, 3 months is April 30, 2027, but 90 days is May 1, 2027.",
      "Expecting the weekday count to skip holidays. It only removes Saturdays and Sundays.",
    ],
    examples: [
      {
        id: "age",
        title: "Exact age from a birth date",
        steps: [
          "Start July 4, 1990. End December 9, 2026. End date not counted.",
          "July 4, 1990 to July 4, 2026 is 36 whole years.",
          "July 4 to December 4, 2026 is 5 more whole months.",
          "December 4 to December 9 is 5 days.",
          "The total span is 13,307 days, which is exactly 1,901 weeks.",
        ],
        result: "36 years, 5 months, 5 days (13,307 days)",
      },
      {
        id: "contract",
        title: "End date of an 18-month term",
        steps: [
          "Start December 9, 2026 in Add or subtract mode.",
          "Add 1 year: December 9, 2027.",
          "Add 6 months: June 9, 2028. June has 30 days, so the 9th needs no month-end adjustment.",
        ],
        result: "Friday, June 9, 2028",
      },
      {
        id: "leap",
        title: "February in a leap year vs a common year",
        steps: [
          "February 1, 2028 to March 1, 2028: 2028 is a leap year, so February has 29 days.",
          "That span is 29 days with 21 weekdays.",
          "February 1, 2027 to March 1, 2027: February has 28 days, so the span is 28 days with 20 weekdays.",
          "Both show as 1 month, 0 days in the years, months, and days view.",
        ],
        result: "29 days in 2028 · 28 days in 2027",
      },
    ],
    faqs: [
      {
        question: "How do I calculate my exact age in years, months, and days?",
        answer:
          "Enter your birth date as the start and today as the end, with Include end date off. Someone born July 4, 1990 is 36 years, 5 months, and 5 days old on December 9, 2026, which is 13,307 days.",
      },
      {
        question: "Is 3 months from a date the same as 90 days?",
        answer:
          "No. Months follow the calendar and days are counted one by one. From January 31, 2027, adding 3 months gives April 30, 2027 (April has no 31st), while adding 90 days gives May 1, 2027. Use the unit your contract or notice actually states.",
      },
    ],
  },

  "time-card-calculator": {
    name: "time card calculator",
    howItWorks: [
      "Each day is worked out on its own: the minutes from clock-in to clock-out, minus the unpaid break. If the end time is earlier than the start time, the shift is treated as crossing midnight, so 24 hours are added to the end time.",
      "The daily minutes are added for the week and shown two ways: hours and minutes (h:mm) and decimal hours (minutes ÷ 60). Hours above the weekly overtime threshold, 40 by default, are counted as overtime.",
      "If you enter an hourly rate, gross pay is regular hours × rate plus overtime hours × rate × the overtime multiplier, 1.5 by default.",
    ],
    formulas: [
      "Day minutes = (end − start) − unpaid break",
      "Overnight day minutes = (end + 24 h − start) − unpaid break",
      "Decimal hours = total minutes ÷ 60",
      "Overtime hours = weekly hours − 40, if above 0",
      "Gross pay = regular hours × rate + overtime hours × rate × 1.5",
    ],
    mistakes: [
      "Reading 7:30 as 7.30 hours. Seven and a half hours is 7.50 in decimal hours, because 30 minutes is 30 ÷ 60 = 0.5 hours.",
      "Leaving out the unpaid lunch. Five 30-minute lunches are 2.5 hours a week that should not be paid.",
      "Paying every hour at time and a half once the week passes 40. Only the hours past the threshold get the overtime rate.",
      "Assuming weekly overtime is the only rule. Some state laws also add daily overtime, so check the rules that apply to you.",
    ],
    examples: [
      {
        id: "part-time",
        title: "Part-time week with different shifts",
        steps: [
          "Monday 9:00 AM to 1:30 PM, no break: 4:30.",
          "Wednesday 12:15 PM to 6:45 PM, 30-minute break: 6:30 − 0:30 = 6:00.",
          "Saturday 7:45 AM to 12:00 PM, 15-minute break: 4:15 − 0:15 = 4:00.",
          "Total 14:30, which is 14.50 decimal hours. No overtime.",
          "At $16.50 an hour: 14.5 × $16.50 = $239.25.",
        ],
        result: "14:30 (14.50 h) · $239.25 gross",
      },
      {
        id: "six-day",
        title: "Six-day week with overtime",
        steps: [
          "Monday to Saturday, 7:00 AM to 4:30 PM with a 30-minute break: 9:30 − 0:30 = 9:00 a day.",
          "6 × 9 hours = 54:00 for the week.",
          "Regular: 40 × $18.00 = $720.00.",
          "Overtime: 14 hours × $27.00 (1.5 × $18.00) = $378.00.",
        ],
        result: "54:00 (54.00 h) · 14.00 OT h · $1,098.00 gross",
      },
      {
        id: "overnight",
        title: "Three overnight 12-hour shifts",
        steps: [
          "Monday, Wednesday, and Friday, 7:00 PM to 7:30 AM with a 45-minute break.",
          "The end is earlier than the start, so each shift wraps past midnight: 12:30 − 0:45 = 11:45.",
          "3 × 11:45 = 35:15, which is 35.25 decimal hours. Under 40, so no overtime.",
        ],
        result: "35:15 (35.25 h) · 0 OT h",
      },
    ],
    faqs: [
      {
        question: "Why is 7 hours 30 minutes 7.5 hours and not 7.3?",
        answer:
          "Minutes are sixtieths of an hour, not tenths. 30 minutes ÷ 60 = 0.5, so 7:30 is 7.50 hours. Likewise 14:30 is 14.50 hours and 11:45 is 11.75 hours. Payroll multiplies the decimal hours by the rate.",
      },
      {
        question: "Does working over 40 hours raise the rate for every hour?",
        answer:
          "No. Only the hours past the threshold get the overtime rate. A 54-hour week at $18.00 an hour is 40 × $18.00 = $720.00 plus 14 × $27.00 = $378.00, or $1,098.00 gross, not 54 hours at $27.00.",
      },
    ],
  },

  "pay-raise-calculator": {
    name: "pay raise calculator",
    howItWorks: [
      "A percent raise multiplies your current pay by (1 + raise ÷ 100). A dollar raise adds the amount to your current pay. Reverse mode takes the change from old to new pay and divides it by the old pay to get the raise percent.",
      "Pay is turned into an annual figure first. Hourly pay × hours per week × 52 weeks gives the year; weekly pay is the year ÷ 52 and monthly pay is the year ÷ 12. The dollar difference is shown for each period.",
    ],
    formulas: [
      "New pay = old pay × (1 + raise % ÷ 100)",
      "Raise % = (new pay − old pay) ÷ old pay × 100",
      "Annual pay (hourly) = rate × hours per week × 52",
      "Weekly = annual ÷ 52 · Monthly = annual ÷ 12",
    ],
    mistakes: [
      "Dividing by the new pay. Going from $18.00 to $19.25 is a 6.94% raise (1.25 ÷ 18), not 6.49% (1.25 ÷ 19.25).",
      "Assuming a month is 4 weeks. Monthly pay here is annual pay ÷ 12, which works out to about 4.33 weeks.",
      "Comparing hourly raises at different hours. A $1.00 raise is $2,080.00 a year at 40 hours a week but $1,664.00 at 32 hours.",
      "Reading the gross raise as take-home pay. Taxes and deductions come out of the raise as well.",
    ],
    examples: [
      {
        id: "hourly-percent",
        title: "3% raise at 32 hours a week",
        steps: [
          "$24.75 × 1.03 = $25.4925, shown as $25.49 an hour.",
          "Old year: $24.75 × 32 × 52 = $41,184.00.",
          "New year: $25.4925 × 32 × 52 = $42,419.52.",
          "Difference: $1,235.52 a year, $23.76 a week, $102.96 a month.",
        ],
        result: "$25.49/hr (+$1,235.52/yr)",
      },
      {
        id: "salary-amount",
        title: "$4,000 raise on an $85,000 salary",
        steps: [
          "New salary: $85,000 + $4,000 = $89,000.00.",
          "Raise percent: 4,000 ÷ 85,000 × 100 = 4.71%.",
          "Monthly: $89,000 ÷ 12 = $7,416.67, up $333.33.",
        ],
        result: "4.71% raise · $89,000.00/yr",
      },
      {
        id: "reverse-hourly",
        title: "What percent is $18.00 to $19.25 an hour?",
        steps: [
          "Change: $19.25 − $18.00 = $1.25 an hour.",
          "Raise percent: 1.25 ÷ 18 × 100 = 6.94%.",
          "At 40 hours a week: $50.00 more a week and $2,600.00 more a year.",
        ],
        result: "6.94% raise (+$2,600.00/yr)",
      },
    ],
    faqs: [
      {
        question: "Should the raise percent use the old pay or the new pay?",
        answer:
          "The old pay. A raise is measured from where you started, so $18.00 to $19.25 is 1.25 ÷ 18 = 6.94%. Dividing by the new pay gives 6.49%, which understates the raise.",
      },
      {
        question: "How do weekly hours change what a raise is worth?",
        answer:
          "An hourly raise is multiplied by every hour you work, so fewer hours means fewer dollars. A 3% raise on $24.75 is worth $1,235.52 a year at 32 hours a week. Set hours per week to your real schedule before comparing offers.",
      },
    ],
  },

  "mm-to-inches-calculator": {
    name: "mm to inches calculator",
    howItWorks: [
      "One inch is defined as exactly 25.4 millimeters, so inches = mm ÷ 25.4 and mm = inches × 25.4. The formula itself has no rounding; only the displayed decimal is rounded.",
      "For the fraction, the calculator takes the part after the whole inches, multiplies it by 64, rounds to the nearest whole number, and reduces the fraction. The answer is the nearest 1/64 inch mark, and the page shows how far that mark is from the exact value.",
    ],
    formulas: [
      "inches = millimeters ÷ 25.4",
      "millimeters = inches × 25.4",
      "nearest fraction = round(decimal part × 64) ÷ 64, then reduced",
    ],
    mistakes: [
      "Using × 0.04 as a shortcut. 32 mm × 0.04 = 1.28 in, but the exact answer is 1.259843 in.",
      "Treating the nearest fraction as exact. 6 mm reads as 15/64 in, but 15/64 in is 0.234375 in, about 0.0018 in under the true 0.23622 in.",
      "Mixing up centimeters and millimeters. 3 cm is 30 mm; multiply cm by 10 before converting.",
      "Typing a fraction straight in. Divide first: 1/4 in is 0.25 in.",
    ],
    examples: [
      {
        id: "six-mm",
        title: "6 mm to inches and a fraction",
        steps: [
          "6 ÷ 25.4 = 0.23622 in.",
          "0.23622 × 64 = 15.12, which rounds to 15.",
          "15/64 in (0.234375 in) is the nearest 1/64 inch mark, slightly under the exact size.",
        ],
        result: "0.23622 in ≈ 15/64 in",
      },
      {
        id: "thirty-two-mm",
        title: "32 mm to inches",
        steps: [
          "32 ÷ 25.4 = 1.259843 in.",
          "Whole inches: 1. Decimal part 0.259843 × 64 = 16.63, which rounds to 17.",
          "1 17/64 in (1.265625 in) is about 0.0058 in over the exact size.",
        ],
        result: "1.259843 in ≈ 1 17/64 in",
      },
      {
        id: "quarter-inch",
        title: "1/4 in to millimeters",
        steps: [
          "1 ÷ 4 = 0.25 in.",
          "0.25 × 25.4 = 6.35 mm. No rounding is needed.",
        ],
        result: "6.35 mm",
      },
    ],
    faqs: [
      {
        question: "What is 6 mm in inches as a fraction?",
        answer:
          "6 mm is 0.23622 in (6 ÷ 25.4). The nearest 1/64 inch mark is 15/64 in, which is 0.234375 in, so 15/64 in is about 0.0018 in smaller than 6 mm.",
      },
      {
        question: "Why is multiplying mm by 0.04 not accurate?",
        answer:
          "0.04 is a rounded version of 1 ÷ 25.4, which is about 0.03937. The error grows with size: 32 mm × 0.04 = 1.28 in, while the exact answer is 1.259843 in. Divide by 25.4 for an exact result.",
      },
    ],
  },

  "cubic-yard-calculator": {
    name: "cubic yard calculator",
    howItWorks: [
      "Volume is length × width × depth with all three in feet, which gives cubic feet. Inches are divided by 12 first. A cubic yard is a cube 3 feet on each side, which is 3 × 3 × 3 = 27 cubic feet, so cubic yards = cubic feet ÷ 27.",
      "For a round hole, column, or bed, the base is a circle: π × radius², with the radius half of the diameter. Multiply by the depth for cubic feet, then divide by 27.",
      "If you enter a bag size, bags = cubic feet ÷ bag size, rounded up to the next whole bag.",
    ],
    formulas: [
      "cubic feet = length (ft) × width (ft) × depth (ft)",
      "depth in feet = depth in inches ÷ 12",
      "cubic yards = cubic feet ÷ 27",
      "cylinder cubic feet = π × (diameter ÷ 2)² × depth",
      "bags = cubic feet ÷ bag size, rounded up",
    ],
    mistakes: [
      "Multiplying by the depth in inches. A 4 inch depth is 0.3333 ft; leaving it as 4 makes the answer 12 times too big.",
      "Dividing cubic feet by 3 instead of 27. A yard is 3 feet in each of three directions.",
      "Using the diameter as the radius in the circle formula, which makes the volume 4 times too big.",
      "Ordering the exact volume with nothing extra. Settling, uneven ground, and spills use material, so ask your supplier or installer what allowance to add.",
    ],
    examples: [
      {
        id: "slab",
        title: "4 inch slab, 20 × 24 ft",
        steps: [
          "Depth: 4 ÷ 12 = 0.3333 ft.",
          "20 × 24 × (4 ÷ 12) = 160 cubic feet.",
          "160 ÷ 27 = 5.9259 cubic yards.",
        ],
        result: "5.9259 yd³ (160 ft³)",
      },
      {
        id: "driveway",
        title: "Gravel driveway, 50 × 10 ft at 6 in",
        steps: [
          "Depth: 6 ÷ 12 = 0.5 ft.",
          "50 × 10 × 0.5 = 250 cubic feet.",
          "250 ÷ 27 = 9.2593 cubic yards.",
        ],
        result: "9.2593 yd³ (250 ft³)",
      },
      {
        id: "twenty-yards",
        title: "What 20 cubic yards fills at 6 in deep",
        steps: [
          "20 yd³ × 27 = 540 cubic feet.",
          "At 0.5 ft deep, 540 ÷ 0.5 = 1,080 square feet, for example 36 × 30 ft.",
          "Check: 36 × 30 × 0.5 = 540 ft³, and 540 ÷ 27 = 20 yd³.",
        ],
        result: "20 yd³ (540 ft³)",
      },
    ],
    faqs: [
      {
        question: "How much area does 20 cubic yards cover?",
        answer:
          "20 cubic yards is 540 cubic feet. Divide by the depth in feet: at 6 inches (0.5 ft) it covers 1,080 square feet, such as 36 × 30 ft, and at 3 inches (0.25 ft) it covers 2,160 square feet.",
      },
      {
        question: "Why do you divide by 27 and not by 3?",
        answer:
          "A yard is 3 feet, but a cubic yard is 3 feet long, 3 feet wide, and 3 feet deep. 3 × 3 × 3 = 27, so one cubic yard holds 27 cubic feet. Dividing by 3 would overstate the volume 9 times.",
      },
    ],
  },

  "percentage-calculator": {
    name: "percentage calculator",
    howItWorks: [
      "The calculator has three modes, and each is one formula. X% of Y multiplies Y by X ÷ 100. X is what percent of Y divides X by Y and multiplies by 100. Percent change subtracts the old value from the new one, divides by the old value, and multiplies by 100.",
      "A negative percent change means a decrease. Results are rounded only for display, so tiny floating point leftovers like 3.4799999 show as 3.48.",
    ],
    formulas: [
      "X% of Y = X ÷ 100 × Y",
      "X as a percent of Y = X ÷ Y × 100",
      "Percent change = (new − old) ÷ |old| × 100",
    ],
    mistakes: [
      "Dividing by the new value in a percent change. 250 to 180 is a 28% decrease (70 ÷ 250), not 38.9% (70 ÷ 180).",
      "Expecting an increase and a decrease of the same size to cancel out. 80 to 100 is +25%, but 100 back to 80 is −20%, because each change uses its own starting value.",
      "Mixing percent and percentage points. A rate moving from 4% to 5% rose 1 percentage point, which is a 25% relative increase.",
      "Forgetting to move the decimal. 7.25% is 0.0725 as a decimal, not 7.25.",
    ],
    examples: [
      {
        id: "tax",
        title: "7.25% sales tax on $48.00",
        steps: [
          "7.25 ÷ 100 = 0.0725.",
          "0.0725 × 48 = 3.48.",
          "The tax is $3.48, so the total is $51.48.",
        ],
        result: "3.48",
      },
      {
        id: "decrease",
        title: "Percent decrease from 250 to 180",
        steps: [
          "Change: 180 − 250 = −70.",
          "−70 ÷ 250 = −0.28.",
          "−0.28 × 100 = −28%, a 28% decrease.",
        ],
        result: "28% decrease",
      },
      {
        id: "part-of-whole",
        title: "18 is what percent of 240?",
        steps: [
          "18 ÷ 240 = 0.075.",
          "0.075 × 100 = 7.5%.",
        ],
        result: "7.5%",
      },
    ],
    faqs: [
      {
        question: "Why is 80 to 100 a 25% increase but 100 to 80 only a 20% decrease?",
        answer:
          "Each percent change is divided by its own starting value. From 80, a change of 20 is 20 ÷ 80 = 25%. From 100, the same change of 20 is 20 ÷ 100 = 20%.",
      },
      {
        question: "How do I add sales tax with a percentage?",
        answer:
          "Find the tax as a percent of the price, then add it. At 7.25% on $48.00, the tax is 0.0725 × 48 = $3.48 and the total is $51.48. You can also multiply by 1.0725 in one step.",
      },
    ],
  },

  "dividend-calculator": {
    name: "dividend calculator",
    howItWorks: [
      "Annual dividend income is shares × the annual dividend per share. If you enter a yield instead, the dividend per share is price × yield ÷ 100. If you enter a dollar amount instead of shares, shares = amount ÷ price.",
      "Income per payout is the annual income ÷ payouts per year (1, 2, 4, or 12). Monthly income is always annual ÷ 12, even for a quarterly payer, so you can compare holdings.",
      "With DRIP on, each payout buys more shares at that period's price, so the next payout is paid on more shares. Dividend and price growth rates are applied once per year.",
    ],
    formulas: [
      "Annual income = shares × annual dividend per share",
      "Dividend per share = price × yield ÷ 100",
      "Yield = annual dividend per share ÷ price × 100",
      "Per payout = annual income ÷ payouts per year",
      "DRIP shares bought = payout ÷ price at that payout",
    ],
    mistakes: [
      "Using a yield quoted at a different price. Yield moves as the price moves, so enter the dividend per share when you know it.",
      "Expecting a monthly check from a quarterly payer. $400.00 a year paid quarterly is four payments of $100.00, not $33.33 every month.",
      "Leaving out taxes in a taxable account. The calculator shows income before tax and fees.",
      "Reading the DRIP projection as a promise. Companies can cut dividends and share prices change.",
    ],
    examples: [
      {
        id: "quarterly",
        title: "200 shares paying $2.00 a year, quarterly",
        steps: [
          "Annual income: 200 × $2.00 = $400.00.",
          "Per quarter: $400.00 ÷ 4 = $100.00.",
          "At a $50 share price, yield is 2 ÷ 50 × 100 = 4%.",
        ],
        result: "$400.00 a year · $100.00 a quarter · 4% yield",
      },
      {
        id: "amount-yield",
        title: "$10,000 invested at a 3.5% yield, monthly",
        steps: [
          "Shares: $10,000 ÷ $40 = 250.",
          "Dividend per share: $40 × 3.5 ÷ 100 = $1.40 a year.",
          "Annual income: 250 × $1.40 = $350.00.",
          "Per monthly payout: $350.00 ÷ 12 = $29.17.",
        ],
        result: "$350.00 a year · $29.17 a month",
      },
      {
        id: "drip-year",
        title: "One year of quarterly DRIP",
        steps: [
          "100 shares at $50, $2.00 a year paid quarterly, no growth.",
          "Each payout is $0.50 a share, which buys 1% more shares at $50.",
          "Payouts: $50.00, $50.50, $51.01, $51.52 as the share count grows.",
          "Shares after a year: 100 × 1.01⁴ = 104.0604.",
        ],
        result: "104.0604 shares · $203.02 in dividends",
      },
    ],
    faqs: [
      {
        question: "How do I turn a dividend yield into dollars per share?",
        answer:
          "Multiply the share price by the yield and divide by 100. A $40 stock with a 3.5% yield pays $40 × 3.5 ÷ 100 = $1.40 per share a year. Owning 250 shares, that is $350 a year.",
      },
      {
        question: "How much more does DRIP pay than taking cash in the first year?",
        answer:
          "With 100 shares at $50 paying $2.00 a year quarterly and no price change, cash payouts total $200. Reinvesting each payout buys more shares, so the four payouts total $203.02 and you end the year with 104.0604 shares.",
      },
    ],
  },

  "circumference-calculator": {
    name: "circumference calculator",
    howItWorks: [
      "Everything is worked out from the radius. Diameter is 2 × radius, circumference is 2 × π × radius (the same as π × diameter), and area is π × radius².",
      "If you start from the circumference, the radius is C ÷ (2π). If you start from the area, the radius is the square root of A ÷ π. The other values then follow from that radius.",
      "Answers are shown in terms of π, such as 10π, and as decimals rounded to 4 places.",
    ],
    formulas: [
      "d = 2r",
      "C = 2πr = πd",
      "A = πr²",
      "r = C ÷ 2π · r = √(A ÷ π)",
    ],
    mistakes: [
      "Putting the diameter into the area formula. A 10 cm wide circle has area 25π ≈ 78.54 cm², not 100π.",
      "Rounding π too early. For C = 100, r = 15.9155 with full π, but 100 ÷ 6.28 = 15.9236.",
      "Giving area in plain units. Area is in square units, such as cm² or in².",
      "Measuring across a circle off center. The diameter is the widest line through the center; a shorter line gives a smaller circle.",
    ],
    examples: [
      {
        id: "radius",
        title: "Radius 5 cm",
        steps: [
          "C = 2 × π × 5 = 10π ≈ 31.4159 cm.",
          "A = π × 5² = 25π ≈ 78.5398 cm².",
        ],
        result: "C = 10π cm ≈ 31.4159 cm · A = 25π cm² ≈ 78.5398 cm²",
      },
      {
        id: "wheel",
        title: "Distance per turn of a 26 inch wheel",
        steps: [
          "The 26 inch size is the diameter, so C = π × 26 = 26π.",
          "26π ≈ 81.6814 inches per full turn.",
        ],
        result: "26π in ≈ 81.6814 in",
      },
      {
        id: "tree",
        title: "Tree trunk with a 100 cm circumference",
        steps: [
          "Radius: 100 ÷ (2π) = 15.9155 cm.",
          "Diameter: 100 ÷ π = 31.831 cm.",
          "Area of the cross section: π × 15.9155² ≈ 795.7747 cm².",
        ],
        result: "r = 15.9155 cm · d = 31.831 cm",
      },
    ],
    faqs: [
      {
        question: "How far does a 26 inch wheel travel in one turn?",
        answer:
          "One turn covers the wheel's circumference. With a 26 inch diameter, that is π × 26 = 26π ≈ 81.6814 inches. Use the measured outer diameter of the tire for the most accurate figure.",
      },
      {
        question: "How do I find a tree's diameter from a tape around the trunk?",
        answer:
          "Divide the circumference by π. A trunk that measures 100 cm around is 100 ÷ π = 31.831 cm across, with a radius of 15.9155 cm. Real trunks are not perfect circles, so treat it as an estimate.",
      },
    ],
  },

  "long-division-calculator": {
    name: "long division calculator",
    howItWorks: [
      "Long division works one digit at a time. Bring down the next digit, find how many times the divisor fits, write that quotient digit, multiply, subtract, and carry the remainder into the next step. After the last digit, bring down zeros to keep going past the decimal point.",
      "When either number has a decimal, both are multiplied by the same power of 10 first. 4.5 ÷ 0.15 becomes 450 ÷ 15, which has the same answer.",
      "If a remainder comes back that was already seen, the digits from that point repeat forever, and the calculator marks the repeating block.",
    ],
    formulas: [
      "dividend = divisor × quotient + remainder",
      "decimal answer = quotient + remainder ÷ divisor",
    ],
    mistakes: [
      "Dropping a zero in the middle of the quotient. 1,224 ÷ 12 is 102, not 12: after 12 goes into 12, the 2 brought down is too small, so that digit is 0.",
      "Moving the decimal point in only one number. Shift both the dividend and the divisor by the same number of places.",
      "Writing the remainder as the decimal. 1,234 ÷ 7 is 176 R 2, which is 176.2857..., not 176.2.",
      "Stopping before the repeat is clear. 2 ÷ 11 = 0.181818..., where the block 18 repeats.",
    ],
    examples: [
      {
        id: "four-digit",
        title: "1,234 ÷ 7, step by step",
        steps: [
          "7 does not go into 1, so bring down the 2: 12 ÷ 7 = 1, 1 × 7 = 7, 12 − 7 = 5.",
          "Bring down 3: 53 ÷ 7 = 7, 7 × 7 = 49, 53 − 49 = 4.",
          "Bring down 4: 44 ÷ 7 = 6, 6 × 7 = 42, 44 − 42 = 2.",
          "Quotient 176, remainder 2. Check: 7 × 176 + 2 = 1,234.",
          "Keep going with zeros for the decimal: 176.2857 to 4 places.",
        ],
        result: "176 R 2 = 176.2857",
      },
      {
        id: "decimals",
        title: "4.5 ÷ 0.15",
        steps: [
          "Multiply both by 100 to clear the decimals: 450 ÷ 15.",
          "45 ÷ 15 = 3 with remainder 0; bring down 0: 0 ÷ 15 = 0.",
          "Quotient 30, remainder 0.",
        ],
        result: "30",
      },
      {
        id: "repeating",
        title: "2 ÷ 11, a repeating decimal",
        steps: [
          "11 does not go into 2, so the quotient starts 0. and the remainder is 2.",
          "20 ÷ 11 = 1 remainder 9, then 90 ÷ 11 = 8 remainder 2.",
          "Remainder 2 appeared before, so the digits 18 repeat.",
        ],
        result: "0.181818... (18 repeats)",
      },
    ],
    faqs: [
      {
        question: "How do I do long division when the divisor has a decimal?",
        answer:
          "Move the decimal point in both numbers the same number of places until the divisor is a whole number. 4.5 ÷ 0.15 becomes 450 ÷ 15 after multiplying both by 100, and the answer is 30.",
      },
      {
        question: "When does a quotient need a zero in the middle?",
        answer:
          "Whenever the number you bring down is still smaller than the divisor. In 1,224 ÷ 12, 12 goes into 12 once, then the next 2 is too small, so you write 0 and bring down the 4 to make 24. 24 ÷ 12 = 2, so the answer is 102.",
      },
    ],
  },

  "simple-interest-calculator": {
    name: "simple interest calculator",
    howItWorks: [
      "Simple interest is earned or charged on the original principal only. Interest = P × r × t, where r is the annual rate as a decimal and t is the time in years. The total is the principal plus the interest.",
      "A term in months is divided by 12. A term in days is divided by 365, or by 360 if you choose that day basis. The 360-day basis gives a slightly larger result for the same number of days.",
    ],
    formulas: [
      "I = P × r × t",
      "A = P + I = P × (1 + r × t)",
      "t (months) = months ÷ 12 · t (days) = days ÷ 365 or ÷ 360",
    ],
    mistakes: [
      "Using the percent as a whole number in the formula. 6% is 0.06; the calculator takes the percent and converts it for you.",
      "Entering months as years. 18 months is 1.5 years.",
      "Ignoring the day basis. 90 days at 8% on $2,500 is $49.32 on a 365-day basis but $50.00 on a 360-day basis.",
      "Expecting compound growth. Simple interest does not earn interest on past interest.",
    ],
    examples: [
      {
        id: "months",
        title: "$5,000 at 6% for 18 months",
        steps: [
          "t = 18 ÷ 12 = 1.5 years.",
          "I = 5,000 × 0.06 × 1.5 = $450.00.",
          "Total = 5,000 + 450 = $5,450.00.",
        ],
        result: "$450.00 interest · $5,450.00 total",
      },
      {
        id: "days-365",
        title: "$2,500 at 8% for 90 days (365-day basis)",
        steps: [
          "t = 90 ÷ 365 = 0.246575 years.",
          "I = 2,500 × 0.08 × 0.246575 = $49.32.",
          "Total = $2,549.32.",
        ],
        result: "$49.32 interest · $2,549.32 total",
      },
      {
        id: "days-360",
        title: "Same loan on a 360-day basis",
        steps: [
          "t = 90 ÷ 360 = 0.25 years.",
          "I = 2,500 × 0.08 × 0.25 = $50.00.",
          "Total = $2,550.00, which is $0.68 more than the 365-day basis.",
        ],
        result: "$50.00 interest · $2,550.00 total",
      },
    ],
    faqs: [
      {
        question: "What is the difference between a 365-day and a 360-day basis?",
        answer:
          "It changes how a term in days becomes years. 90 days is 90 ÷ 365 = 0.2466 years on a 365-day basis, or 90 ÷ 360 = 0.25 years on a 360-day basis. On $2,500 at 8%, that is $49.32 versus $50.00 of interest. Your loan or account terms say which basis applies.",
      },
      {
        question: "How much simple interest is 6% on $5,000 for 18 months?",
        answer:
          "18 months is 1.5 years, so the interest is 5,000 × 0.06 × 1.5 = $450.00 and the total is $5,450.00.",
      },
    ],
  },
};

export function deepDiveFaqs(slug: string): FaqItem[] {
  return DEEP_DIVES[slug]?.faqs ?? [];
}
