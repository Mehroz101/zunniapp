export interface CalculatorGuideFaq {
  question: string;
  answer: string;
}

export interface CalculatorGuide {
  headerNote: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  notesTitle: string;
  practicalNotes: string[];
  extraFaqs: CalculatorGuideFaq[];
}

export const CALCULATOR_GUIDES: Record<string, CalculatorGuide> = {
  'educational-calculator': {
    headerNote:
      'Model weighted final exam targets, cumulative GPA trajectories, and credit-hour adjustments before finals week so you know the exact score needed for your target grade.',
    overviewTitle: 'How weighted grading and cumulative GPA math work',
    overviewParagraphs: [
      'Most college and high school courses combine ongoing coursework—homework, labs, quizzes, and midterms—with a final exam carrying 20% to 40% of the total course weight. Your required final exam score follows the linear balance R = (Target - Current * (1 - w)) / w, where w is the decimal weight of the final exam.',
      'For example, if you hold an 84% coursework average across 70% of the semester and want a 90% overall grade with a 30% final (w = 0.30), you need (90 - 84 * 0.70) / 0.30 = 104%, signaling that extra credit or a revised 88% target (97.3% needed) is more realistic before exam day.',
      'Cumulative GPA updates weigh each course grade point (on a 4.0 scale) by credit hours earned. A 4-credit lab affects your term average more than a 1-credit seminar, so planning study hours around high-credit courses delivers the fastest GPA lift.',
    ],
    notesTitle: 'Practical grading planning notes',
    practicalNotes: [
      'Verify whether your syllabus uses weighted categories or raw total points before entering weights.',
      'Check if your instructor drops the lowest quiz score or rounds 89.5% up to an A- under department rules.',
      'If required final scores exceed 100%, look for optional extra-credit assignments or bonus lab points.',
      'Track credit hours alongside letter grades when projecting cumulative scholarship or dean-list cutoffs.',
    ],
    extraFaqs: [
      {
        question: 'How do credit hours affect semester vs. cumulative GPA?',
        answer:
          'Quality points equal grade points multiplied by credits; higher-credit courses carry proportionally greater influence on both term and cumulative averages.',
      },
      {
        question: 'What if my course uses total raw points instead of percentages?',
        answer:
          'Divide final exam points by total course points to obtain the exam weight percentage before computing your required exam score.',
      },
    ],
  },

  'electronics-calculator': {
    headerNote:
      'Calculate voltage divider outputs, Ohm law current draw, resistor power dissipation, and series/parallel limits for 3.3V, 5V, and 12V bench circuits.',
    overviewTitle: 'Applying Ohm law and voltage dividers in practical circuits',
    overviewParagraphs: [
      'Resistive voltage dividers scale higher DC supply rails down to ADC-safe sensing levels or reference thresholds using the ratio V_out = V_in * R2 / (R1 + R2). Because total series current equals I = V_in / (R1 + R2), picking kilo-ohm resistor pairs balances low standby power waste against ADC input impedance stability.',
      'For instance, stepping a 5.0V sensor output down to a 3.3V microcontroller GPIO using R1 = 1.7 kOhm and R2 = 3.3 kOhm drops voltage to exactly 3.30V while drawing 1.0 mA total loop current and keeping resistor heat dissipation below 4 milliwatts—well inside standard 0.25W axial ratings.',
      'Remember that resistive dividers do not regulate voltage under heavy variable load: if downstream circuitry pulls significant current compared to the divider branch, R_load appears in parallel with R2 and pulls V_out lower than the open-circuit formula predicts.',
    ],
    notesTitle: 'Circuit design checks and tolerances',
    practicalNotes: [
      'Standard 1% metal-film resistors provide tighter V_out accuracy than 5% carbon-film parts in analog ADC dividers.',
      'Never use resistor dividers to power motors, Wi-Fi radios, or high-current sensors; use an LDO or buck converter instead.',
      'Check resistor wattage headroom (P = I^2 * R) and keep continuous power below half the rated package wattage.',
      'Account for E12/E24 standard resistor series values if matching exact target ratios on a breadboard.',
    ],
    extraFaqs: [
      {
        question: 'Why does connecting an ADC or load drop voltage below V_out?',
        answer:
          'Any connected load impedance sits in parallel with R2, lowering effective bottom resistance; keep divider resistance at least 10x smaller than load impedance.',
      },
      {
        question: 'How do I check if a quarter-watt resistor will overheat?',
        answer:
          'Multiply current squared by resistor value (I^2 * R) and verify continuous dissipation stays comfortably under 0.125W for long-term reliability.',
      },
    ],
  },

  'mathematics-calculator': {
    headerNote:
      'Solve percentage increases, reverse percentage discounts, part-of-whole ratios, and percentage difference benchmarks cleanly without mental arithmetic errors.',
    overviewTitle: 'Percentage change vs. percentage difference vs. markup math',
    overviewParagraphs: [
      'Percentage calculations show up across pricing, analytics, discounts, and financial variance, yet subtle directional errors happen frequently when bases change. Adding 25% to 100 produces 125, whereas subtracting 25% from 125 yields 93.75—because percentage change always divides by the starting value: ((New - Old) / Old) * 100.',
      'When comparing two symmetric measurements where neither serves as the baseline (such as readings from two instruments), percentage difference divides the absolute gap by the average of both numbers: |A - B| / ((A + B) / 2) * 100.',
      'Reverse percentage math also prevents pricing mistakes: if a $120 invoice includes a 20% markup or tax, multiplying by 0.80 underestimates the pre-tax base ($96); dividing by (1 + 0.20) returns the true $100 original base.',
    ],
    notesTitle: 'Quick reference percentage rules',
    practicalNotes: [
      'Percentage change retains sign (+ increase, - decrease) relative to the original baseline figure.',
      'Margin and markup are distinct: a 50% markup on $100 cost gives $150 price, which equals a 33.3% gross margin.',
      'Double-check whether tax or discount percentages apply sequentially or cumulatively on combined totals.',
      'Round intermediate decimals only at the final display step to avoid cumulative rounding drift.',
    ],
    extraFaqs: [
      {
        question: 'Why does a 20% drop followed by a 20% gain not return to 100%?',
        answer:
          'The 20% increase applies to a smaller base (80), adding only 16 to land at 96 instead of the original 100.',
      },
      {
        question: 'When should I use percentage difference instead of percentage change?',
        answer:
          'Use percentage change when tracking before-and-after growth from a starting point, and percentage difference when comparing two peer values neutrally.',
      },
      {
        question: 'How do I remove VAT or sales tax included inside a total receipt?',
        answer:
          'Divide the tax-inclusive total by (1 + tax_rate), for example dividing by 1.08 for an 8% sales tax.',
      },
    ],
  },

  'construction-calculator': {
    headerNote:
      'Estimate concrete slab volume in cubic yards or cubic meters, ready-mix bag counts (60lb / 80lb), and waste allowances for footings, patios, and walkways.',
    overviewTitle: 'Estimating concrete slab volume and ready-mix bag counts accurately',
    overviewParagraphs: [
      'Concrete pours are ordered in cubic yards (27 cubic feet per yard) in North America or cubic meters internationally. Converting slab thickness from inches to feet first—Volume = Length(ft) * Width(ft) * (Thickness(in) / 12) / 27—keeps dimensions consistent before scheduling ready-mix truck deliveries.',
      'For example, a 12 ft by 10 ft patio poured 4 inches thick equals 12 * 10 * (4 / 12) = 40 cubic feet, or 1.48 cubic yards before waste. Adding a standard 10% spillage and uneven-subgrade allowance lifts the order target to 1.63 cubic yards, or roughly 74 standard 80-lb premix bags (0.60 cu ft yield per bag).',
      'Calculating volume accurately up front avoids costly short-load concrete fees if you under-order mid-pour, as well as excess disposal charges if leftover wet concrete arrives on site.',
    ],
    notesTitle: 'Job-site concrete estimation tips',
    practicalNotes: [
      'Always build a 5% to 10% waste margin for minor trench over-digging, wheelbarrow loss, and form deflection.',
      'Standard residential walkways and patios use 4 inches (100mm) thickness, while heavy vehicle driveways commonly call for 5 to 6 inches.',
      'Verify exact bag yield on manufacturer labels: 80-lb bags typically yield 0.60 cu ft and 60-lb bags yield 0.45 cu ft.',
      'For pours above 1.5 cubic yards, compare ready-mix truck delivery pricing against palletized bags.',
    ],
    extraFaqs: [
      {
        question: 'How many 80-lb concrete bags equal one cubic yard?',
        answer:
          'One cubic yard (27 cubic feet) requires approximately 45 standard 80-lb premix bags at 0.60 cu ft yield per bag.',
      },
      {
        question: 'Should I add gravel base depth into concrete volume calculations?',
        answer:
          'No. Calculate compacted crushed-stone subbase separately so concrete thickness reflects the structural slab depth only.',
      },
    ],
  },

  'personal-finance-calculator': {
    headerNote:
      'Allocate monthly after-tax income using the 50/30/20 budgeting framework and project how many months are needed to build a 3-to-6 month emergency reserve.',
    overviewTitle: 'Structuring monthly cash flow with the 50/30/20 rule',
    overviewParagraphs: [
      'The 50/30/20 framework splits net take-home pay into three clear buckets: 50% for essential needs (housing, utilities, groceries, minimum debt service, and insurance), 30% for discretionary wants (dining, travel, hobbies, and streaming subscriptions), and 20% dedicated to savings, emergency reserves, and extra debt payoff.',
      'On $5,000 of monthly after-tax pay, those targets translate to $2,500 for fixed essentials, $1,500 for flexible spending, and $1,000 toward wealth building. Dividing a 6-month essential emergency reserve target ($15,000) by that $1,000 monthly savings rate reveals a clear 15-month timeline to full financial runway.',
      'Where high local rent pushes needs past 50%, temporarily shifting discretionary wants down to 20% protects the core 20% savings rate without requiring sudden lifestyle cuts on essential bills.',
    ],
    notesTitle: 'Budgeting and emergency fund checkpoints',
    practicalNotes: [
      'Enter net take-home pay after payroll taxes, health premiums, and 401(k) deductions unless tracking gross savings rate separately.',
      'Size your emergency fund around essential monthly survival costs rather than full discretionary lifestyle spending.',
      'Keep emergency cash in an FDIC-insured high-yield savings account rather than volatile equities.',
      'Revisit bucket ratios annually or whenever fixed housing or childcare costs change significantly.',
    ],
    extraFaqs: [
      {
        question: 'Do extra debt payments count toward the 20% savings bucket?',
        answer:
          'Minimum required debt payments sit inside 50% needs, while extra principal payments above minimums belong in the 20% savings and debt-payoff allocation.',
      },
      {
        question: 'Is 3 months or 6 months better for an emergency fund target?',
        answer:
          'Three months of essential costs suits dual-income households with steady employment, while six months fits single-earner households or variable commission/freelance income.',
      },
      {
        question: 'Should employer 401(k) matches count inside my 20% target?',
        answer:
          'Budgeting conservatively on your own take-home contributions keeps cash reserves liquid and treats employer matches as bonus retirement upside.',
      },
    ],
  },

  'auto-loan-trade-in-equity-calculator': {
    headerNote:
      'Compare positive or negative trade-in equity, lender payoff balances, state sales tax trade-in credits, and dealer fees before signing a vehicle finance contract.',
    overviewTitle: 'Understanding trade-in equity and negative-equity rollover',
    overviewParagraphs: [
      'Before visiting a showroom, separating the trade-in appraisal from the new vehicle out-the-door price protects you from monthly-payment masking. Positive equity (trade offer above your payoff balance) shrinks your financed principal directly, whereas negative equity rolls unpaid prior debt onto a brand-new interest schedule.',
      'Because many states levy sales tax strictly on the net price difference (New Price minus Trade-In Value), a dealer trade-in can close a modest gap against private-party sale offers: a $20,000 trade-in in a 7% tax state automatically shields $1,400 in sales tax liability.',
      'Reviewing itemized dealer doc fees, registration charges, and cash down payments together makes it simple to verify whether an offer reduces total loan interest or merely stretches the amortization term.',
    ],
    notesTitle: 'Dealership checklist before financing',
    practicalNotes: [
      'Request an official 10-day payoff quote from your current lender so per-diem interest does not create surprises.',
      'Get written baseline appraisals from CarMax or local buyers to benchmark the dealership trade-in offer.',
      'Confirm whether your state allows full, capped, or zero sales tax trade-in credits (for example California charges tax on full price).',
      'Avoid rolling large negative equity into 72- or 84-month loans without GAP coverage.',
    ],
    extraFaqs: [
      {
        question: 'Can positive trade-in equity replace a cash down payment?',
        answer:
          'Yes. Lenders treat positive net trade equity identically to cash down payment when calculating loan-to-value ratios.',
      },
      {
        question: 'What happens if I owe more on my car than its trade-in value?',
        answer:
          'The negative difference either gets paid out of pocket at signing or rolled into your new loan principal—increasing monthly payments and interest cost.',
      },
    ],
  },

  'automotive-calculator': {
    headerNote:
      'Calculate real-world fuel consumption (MPG and L/100km), fuel cost per mile or kilometer, and total trip fuel budgets across highway or city driving.',
    overviewTitle: 'Measuring fuel efficiency and estimating road trip costs',
    overviewParagraphs: [
      'True trip fuel expense depends on route distance, average real-world fuel economy rather than optimistic EPA sticker ratings, and local pump prices: Fuel Cost = (Distance / MPG) * Price per Gallon. For a 450-mile round trip in a vehicle averaging 28 MPG at $3.60/gallon, required fuel equals 16.07 gallons ($57.86 total, or $0.13 per mile).',
      'Metric comparisons flip the ratio to liters consumed per 100 kilometers (L/100km = 235.215 / US MPG), making it straightforward to compare North American MPG figures against European or Canadian spec sheets.',
      'Factoring in elevation climbs, roof cargo boxes, cold-weather tire pressure drops, and high-speed highway wind drag helps explain why real-world highway mileage often sits 8% to 15% below lab test figures.',
    ],
    notesTitle: 'Fuel efficiency and cost reminders',
    practicalNotes: [
      'Reset trip odometers across two full tank fills (miles driven divided by gallons pumped) for accurate real-world MPG.',
      'Driving 75+ mph increases aerodynamic drag significantly compared to 60-65 mph cruising speeds.',
      'Check cold tire inflation monthly; under-inflated tires increase rolling resistance and fuel burn.',
      'Remember US gallons (3.785 L) differ from older UK Imperial gallons (4.546 L).',
    ],
    extraFaqs: [
      {
        question: 'How do you convert MPG into L/100km accurately?',
        answer:
          'Divide 235.215 by US MPG—for instance 30 US MPG equals 7.84 liters per 100 kilometers.',
      },
      {
        question: 'Why does city stop-and-go driving burn noticeably more fuel than highway cruising?',
        answer:
          'Repeated idling and acceleration from standstill waste kinetic energy in braking heat unless driving a hybrid or EV with regenerative braking.',
      },
      {
        question: 'How much does a roof cargo box hurt highway MPG?',
        answer:
          'Added frontal aerodynamic drag typically reduces highway fuel economy by 10% to 25% above 65 mph.',
      },
    ],
  },

  'investment-calculator': {
    headerNote:
      'Project long-term portfolio growth with recurring monthly deposits, compound annual return assumptions, inflation drag, and total interest earned.',
    overviewTitle: 'How compound returns and recurring contributions accelerate growth',
    overviewParagraphs: [
      'Compound growth accelerates later in an investment horizon because returns earn additional returns each compounding period: FV = P(1 + r/n)^(nt) + PMT * [((1 + r/n)^(nt) - 1) / (r/n)]. Regular monthly deposits matter heavily during the first decade, while compounding interest dominates portfolio growth over 20- to 30-year horizons.',
      'For example, investing $10,000 upfront alongside $500 monthly at a 7% annual return compounded monthly grows to roughly $272,400 over 20 years—meaning $130,000 of contributed principal generates over $142,400 in compounding gains.',
      'Testing both nominal returns and conservative inflation-adjusted real returns (roughly nominal rate minus 2.5% to 3.0% annual CPI) keeps retirement and long-term purchasing-power targets grounded.',
    ],
    notesTitle: 'Investment projection caveats',
    practicalNotes: [
      'Historical equity averages smooth out sharp market drawdowns; test a 5% conservative scenario alongside 8% or 10% baselines.',
      'Account for fund expense ratios, advisory fees, and capital gains or dividend taxes depending on account type.',
      'Increasing monthly contributions gradually with annual raises produces dramatically larger 25-year balances.',
      'Compounding frequency (monthly vs. annually) shifts effective annual yield (APY) slightly at higher rates.',
    ],
    extraFaqs: [
      {
        question: 'Why does starting 5 years earlier matter more than doubling deposits later?',
        answer:
          'Compounding grows exponentially with time t, so early contributions experience additional doubling cycles near the end of the horizon.',
      },
      {
        question: 'Should I enter a real or nominal annual return percentage?',
        answer:
          'Use nominal return (such as 8%) to forecast future account dollar balances, or subtract ~2.5%-3% inflation to project purchasing power in today dollars.',
      },
      {
        question: 'How do expense ratios reduce long-term compound gains?',
        answer:
          'A 1.0% annual fee reduces your net compounding rate directly—on a 25-year portfolio, that can forfeit roughly 15% to 20% of ending wealth compared to a 0.05% index fund.',
      },
    ],
  },

  'statistics-calculator': {
    headerNote:
      'Compute arithmetic mean, median, sample vs. population standard deviation, variance, range, and data spread from comma- or space-separated datasets.',
    overviewTitle: 'Sample vs. population standard deviation and descriptive spread',
    overviewParagraphs: [
      'Summarizing any numeric dataset starts with central tendency (mean and median) paired with dispersion (variance and standard deviation). While the arithmetic mean sums values and divides by count N, median identifies the middle ordered value—making median far more resilient when one extreme outlier skews latency metrics, test scores, or salaries.',
      'Choosing between sample standard deviation (dividing squared deviations by N - 1, known as Bessel correction) and population standard deviation (dividing by N) depends on whether your numbers represent a small subset drawn from a larger system or the complete group itself.',
      'For instance, in dataset [10, 12, 23, 23, 16, 23, 21, 16] (mean = 18), sample standard deviation is 5.24 whereas population standard deviation is 4.90—a gap that narrows as sample count grows larger.',
    ],
    notesTitle: 'Statistical analysis guidelines',
    practicalNotes: [
      'Use N - 1 (sample SD) whenever analyzing experimental trials, A/B test buckets, or sampled logs.',
      'Compare mean vs. median together: a large gap flags skewed distributions or outliers.',
      'Variance (sigma^2) uses squared units, whereas standard deviation returns spread in original measurement units.',
      'Verify delimiters (spaces, commas, or newlines) and avoid stray text labels inside numeric series.',
    ],
    extraFaqs: [
      {
        question: 'Why does Bessel correction divide sample variance by N - 1 instead of N?',
        answer:
          'Using sample mean instead of true unknown population mean slightly underestimates variance in small samples; dividing by N - 1 corrects that downward bias.',
      },
      {
        question: 'When is median more reliable than arithmetic mean?',
        answer:
          'In right-skewed datasets like home prices, salaries, or API response times, a handful of extreme high values pull the mean upward while median reflects the typical midpoint.',
      },
    ],
  },

  'fitness-calculator': {
    headerNote:
      'Estimate your barbell One-Rep Max (1RM) safely from submaximal working sets using Epley and Brzycki formulas plus percentage-based training zones.',
    overviewTitle: 'Estimating 1RM safely and structuring percentage training zones',
    overviewParagraphs: [
      'Testing a true single-rep maximum carries elevated fatigue and form-breakdown risk, especially for intermediate lifters training solo. Predictive equations estimate 1RM reliably from moderate 3-to-8 rep sets using Epley (1RM = W * (1 + R / 30)) and Brzycki (1RM = W * (36 / (37 - R))) formulas.',
      'For example, squatting 225 lbs for 5 clean reps yields an Epley estimate of 225 * (1 + 5/30) = 262.5 lbs and a Brzycki estimate of 225 * (36 / 32) = 253.1 lbs. From that anchor, strength programming prescribes working percentages: 85%+ for peak neural strength, 70% to 80% for hypertrophy volume, and 50% to 65% for speed or deload sessions.',
      'Predictions are tightest between 2 and 8 reps; high-rep endurance sets above 12 reps tend to overestimate true 1-rep barbell capacity because muscular endurance diverges from maximal force output.',
    ],
    notesTitle: 'Strength programming tips',
    practicalNotes: [
      'Base estimates on sets performed with consistent full range of motion and controlled tempo, not bounced reps.',
      'Recalculate working percentages every 4 to 8 weeks as progressive overload shifts strength baselines.',
      'Round barbell load targets to the nearest 2.5 or 5 lb plate increment available at your rack.',
      'Use submaximal RPE or RIR alongside percentages to regulate daily recovery fluctuations.',
    ],
    extraFaqs: [
      {
        question: 'Which rep range gives the most accurate 1RM prediction?',
        answer:
          'Sets between 3 and 6 heavy, crisp reps correlate closely with tested 1-rep maximums across squat, bench press, and deadlift.',
      },
      {
        question: 'Why do Epley and Brzycki numbers diverge at higher reps?',
        answer:
          'Epley scales linearly with reps while Brzycki rises more steeply past 10 reps, making both formulas most consistent under 8 reps.',
      },
    ],
  },

  'business-calculator': {
    headerNote:
      'Evaluate unit break-even volume, contribution margin per sale, gross profit margin percentage, and net operating profit across pricing tiers.',
    overviewTitle: 'Break-even volume, contribution margin, and profit mechanics',
    overviewParagraphs: [
      'Every product or SaaS business must know how many units or subscriptions are required to cover fixed monthly overhead—rent, payroll, hosting, and insurance—before turning net profitable. Contribution margin equals Selling Price minus Variable Cost per unit, and Break-Even Units = Fixed Costs / Contribution Margin.',
      'For example, if fixed overhead is $12,000 per month and you sell a product for $80 with $30 variable fulfillment cost, each unit contributes $50 toward fixed expenses—putting break-even at exactly 240 units ($19,200 revenue). Every unit sold past 240 contributes $50 straight to operating profit.',
      'Tracking percentage gross margin alongside dollar break-even clarifies whether discounting prices by 15% requires an unrealistic 35%+ surge in sales volume just to keep monthly profit flat.',
    ],
    notesTitle: 'Pricing and margin checks',
    practicalNotes: [
      'Include payment processing fees, shipping, packaging, and support commissions inside variable cost per unit.',
      'Keep fixed overhead realistic by amortizing annual software, insurance, and tax prep costs into monthly figures.',
      'Test sensitivity: a modest 5% price increase often raises operating profit faster than cutting fixed expenses.',
      'Separate gross margin (before overhead) from net operating margin (after all fixed expenses).',
    ],
    extraFaqs: [
      {
        question: 'How does discounting prices shift break-even sales volume?',
        answer:
          'Cutting selling price reduces contribution margin dollar for dollar, often requiring a disproportionately larger increase in unit sales to maintain the same net profit.',
      },
      {
        question: 'What happens if variable cost per unit exceeds selling price?',
        answer:
          'Contribution margin turns negative, meaning selling additional units loses money on every order until pricing increases or unit costs drop.',
      },
      {
        question: 'Should founder salaries be included in fixed monthly costs?',
        answer:
          'Yes—including realistic operating salaries ensures break-even revenue reflects sustainable business economics rather than subsidized profit.',
      },
    ],
  },

  'geometry-calculator': {
    headerNote:
      'Compute area, perimeter, circumference, surface area, and volume across circles, triangles, rectangles, cylinders, spheres, and cones with exact formulas.',
    overviewTitle: '2D planar area and 3D solid volume formulas in one reference',
    overviewParagraphs: [
      'Engineering layouts, packaging design, fabrication cuts, and geometry coursework rely on clean conversions between radius, diameter, planar surface area, and 3D cubic volume. Core circular relations scale quadratically for area (A = pi * r^2) and cubically for spheres (V = (4/3) * pi * r^3), meaning doubling a radius quadruples cross-sectional area and multiplies spherical volume eightfold.',
      'For cylindrical tanks or pipes, volume multiplies circular base area by height (V = pi * r^2 * h), while total surface area adds both end caps plus the unwrapped rectangular side wall (2 * pi * r^2 + 2 * pi * r * h). Keeping input units consistent—all inches, centimeters, or meters—ensures results map cleanly to square or cubic units.',
      'Checking surface-area-to-volume ratios side by side also helps packaging engineers estimate cardboard, sheet metal, or thermal insulation coverage requirements quickly.',
    ],
    notesTitle: 'Geometry unit and rounding tips',
    practicalNotes: [
      'Check whether blueprints specify diameter or radius before entering circular tank or pipe dimensions.',
      'Maintain uniform units across all dimensions (convert millimeters to meters before computing cubic volume).',
      '1 cubic meter equals 1,000 liters; 1 cubic foot holds roughly 7.48 US gallons.',
      'Remember lateral surface area excludes top and bottom end caps when estimating sheet metal or paint wrap.',
    ],
    extraFaqs: [
      {
        question: 'If I know a circle diameter D, how do I get its radius?',
        answer:
          'Divide diameter by 2 (r = D / 2) before applying A = pi * r^2 or circumference 2 * pi * r.',
      },
      {
        question: 'How does lateral surface area differ from total surface area?',
        answer:
          'Lateral surface area measures only the curved side wall of a cylinder or cone, whereas total surface area adds the flat circular base cap(s).',
      },
    ],
  },

  'chemistry-calculator': {
    headerNote:
      'Solve molarity dilution problems (M1V1 = M2V2) to find exact stock solution volumes and diluent solvent needed for lab bench prep.',
    overviewTitle: 'Preparing serial and direct bench dilutions with M1V1 = M2V2',
    overviewParagraphs: [
      'Because the total moles of solute remain conserved when pure solvent is added to a stock reagent, dilution volumes follow M1 * V1 = M2 * V2. Rearranging for required stock volume gives V1 = (M2 * V2) / M1, with solvent volume needed equal to V_solvent = V2 - V1.',
      'For example, preparing 500 mL (V2) of a 0.20 M NaCl working buffer (M2) from a 2.0 M concentrated stock (M1) requires V1 = (0.20 * 500) / 2.0 = 50 mL of stock brought up to 500 mL total volume by adding 450 mL of deionized water.',
      'For safety with strong mineral acids such as concentrated sulfuric or hydrochloric acid, always measure water into the receiving flask first and add the calculated acid aliquot slowly while stirring.',
    ],
    notesTitle: 'Laboratory dilution best practices',
    practicalNotes: [
      'Keep concentration units identical on both sides (M with M, or mM with mM) and volume units identical (mL with mL, or L with L).',
      'Target concentration M2 cannot exceed stock concentration M1 in a dilution.',
      'Use calibrated volumetric flasks or micropipettes when preparing serial dilutions with factors above 1:100.',
      'Always follow acid-into-water mixing protocols and wear eye protection when handling concentrated stocks.',
    ],
    extraFaqs: [
      {
        question: 'Does M1V1 = M2V2 also apply to percentage (w/v or v/v) concentrations?',
        answer:
          'Yes—the same C1V1 = C2V2 conservation identity holds for percentage solutions, ppm, or X-fold stock buffers as long as C1 and C2 share identical units.',
      },
      {
        question: 'When should I use a serial dilution instead of a single-step dilution?',
        answer:
          'Whenever V1 falls below reliable micropipette tolerances (under ~2 uL), splitting a 1:1000 dilution into sequential 1:10 steps keeps volumetric error small.',
      },
    ],
  },

  'marketing-calculator': {
    headerNote:
      'Evaluate campaign Return on Ad Spend (ROAS), Customer Acquisition Cost (CAC), conversion rate, and net marketing ROI against profit margins.',
    overviewTitle: 'Connecting ROAS, CAC, and true contribution ROI',
    overviewParagraphs: [
      'High Return on Ad Spend (ROAS = Ad Revenue / Ad Spend) can still lose money if product fulfillment and overhead margins are thin. A campaign spending $2,000 to generate $6,000 in gross sales posts a 3.0x ROAS, yet at a 40% gross margin ($2,400 gross profit), net marketing profit after ad spend is $400—a 20% net Marketing ROI.',
      'Customer Acquisition Cost (CAC = Total Campaign Spend / New Customers Acquired) measures efficiency per buyer. Comparing CAC against average order gross profit or 12-month Customer Lifetime Value (LTV) reveals whether paid acquisition pays back on the first transaction or requires retention to break even.',
      'Benchmarking break-even ROAS (1 / Gross Margin %) helps media buyers set clear bid caps inside Meta, Google Ads, or LinkedIn campaigns before scaling daily ad budgets.',
    ],
    notesTitle: 'Campaign attribution checks',
    practicalNotes: [
      'Judge ROAS targets against your specific gross margin: a 50% margin business needs at least 2.0x ROAS merely to break even on product + ad spend.',
      'Include creative production fees, agency retainers, and software tracking costs in total campaign spend for true CAC.',
      'Compare platform-reported attribution against backend order analytics over consistent attribution windows.',
      'Pair CAC tracking with repeat-purchase cohorts when evaluating subscription or consumable goods.',
    ],
    extraFaqs: [
      {
        question: 'How do I calculate minimum break-even ROAS?',
        answer:
          'Divide 1 by your decimal gross profit margin—a 40% margin business breaks even at 1 / 0.40 = 2.5x ROAS before fixed overhead.',
      },
      {
        question: 'What is a healthy LTV-to-CAC ratio for growing SaaS or e-commerce brands?',
        answer:
          'Many growth teams target an LTV:CAC ratio of 3:1 or higher while keeping CAC payback periods under 12 months.',
      },
    ],
  },

  'agriculture-calculator': {
    headerNote:
      'Calculate N-P-K fertilizer bag quantities, total nutrient weight, and crop seeding totals across field acreage and target seeding rates.',
    overviewTitle: 'Converting N-P-K grades and seeding targets to field totals',
    overviewParagraphs: [
      'Commercial fertilizer bags display three numbers representing guaranteed weight percentages of Nitrogen (N), Phosphate (P2O5), and Potash (K2O). Applying 60 lbs of actual elemental nitrogen per acre using 20-10-10 granular fertilizer requires 60 / 0.20 = 300 lbs of bulk product per acre—or six 50-lb bags per acre.',
      'Scaling across field acreage while checking seeding density (pounds or seeds per acre adjusted for germination percentage) helps growers order exact seed and fertilizer pallets before planting windows open.',
      'Balancing exact per-acre nutrient math minimizes expensive over-application runoff while ensuring emerging stands reach target plant populations without mid-season re-orders.',
    ],
    notesTitle: 'Field application planning notes',
    practicalNotes: [
      'Run a lab soil test before purchasing fertilizer so phosphorus and potassium levels match real crop uptake needs.',
      'Adjust bulk seeding rate upward when seed tag germination rates fall below 90% or under rough seedbed conditions.',
      'Split-applying nitrogen across early vegetative growth reduces leaching losses during heavy spring rain.',
      'Calibrate spreader swath width and ground speed prior to covering full acreage.',
    ],
    extraFaqs: [
      {
        question: 'What do the three numbers on a 10-20-20 fertilizer bag mean?',
        answer:
          'They denote guaranteed percentages by weight of Nitrogen (10%), Phosphate P2O5 (20%), and Potash K2O (20%), with the remaining weight consisting of carrier and secondary minerals.',
      },
      {
        question: 'How do I adjust seeding rate for Pure Live Seed (PLS)?',
        answer:
          'Divide your desired live seeding rate by the decimal PLS percentage (purity % * germination %) printed on the seed lot tag.',
      },
      {
        question: 'How many 50-lb bags are in one ton of bulk fertilizer?',
        answer:
          'One US short ton (2,000 lbs) equals exactly forty 50-lb bags.',
      },
    ],
  },

  'health-calculator': {
    headerNote:
      'Estimate Basal Metabolic Rate (Mifflin-St Jeor BMR), Total Daily Energy Expenditure (TDEE) by activity level, and safe daily caloric deficit or surplus targets.',
    overviewTitle: 'How Mifflin-St Jeor BMR and TDEE estimate daily calorie needs',
    overviewParagraphs: [
      'Resting Basal Metabolic Rate (BMR) represents calories burned daily for essential organ function before movement, estimated accurately for most adults by the Mifflin-St Jeor equation: (10 * weight_kg) + (6.25 * height_cm) - (5 * age) + s, where s is +5 for men and -161 for women.',
      'Multiplying BMR by an activity factor—ranging from 1.2 for desk-bound days up to 1.725 for heavy daily training—gives Total Daily Energy Expenditure (TDEE), your maintenance calorie level. Subtracting 300 to 500 kcal per day from TDEE targets gradual fat loss of roughly 0.5 to 1.0 lb per week while preserving lean muscle.',
      'Re-evaluating TDEE every 8 to 10 pounds of weight change keeps projections realistic because smaller body mass slightly lowers daily resting burn.',
    ],
    notesTitle: 'Calorie tracking guidelines',
    practicalNotes: [
      'Pick conservative activity multipliers initially; wearable trackers frequently overestimate workout calorie burn.',
      'Track morning body-weight 7-day averages over 2 to 3 weeks and adjust daily intake by 150-200 kcal if trends stall.',
      'Avoid aggressive deficits below 1,200-1,500 kcal/day unless supervised by a registered clinician.',
      'Keep daily protein intake steady during caloric deficits to help preserve lean body mass.',
    ],
    extraFaqs: [
      {
        question: 'Why did my weight stall even though I ate below estimated TDEE?',
        answer:
          'Food label rounding errors, unmeasured cooking oils, water retention after salty meals or heavy lifting, and overestimated activity factors commonly mask a small deficit over short 1-week windows.',
      },
      {
        question: 'Should calories change on rest days vs. workout days?',
        answer:
          'Weekly calorie average drives body-weight trends—either eating the same daily average every day or slightly cycling carbs around hard sessions works well.',
      },
    ],
  },

  'tax-calculator': {
    headerNote:
      'Estimate marginal vs. effective income tax rates, progressive bracket breakdown, payroll FICA contributions, and net take-home paychecks.',
    overviewTitle: 'Why marginal tax brackets differ from your effective tax rate',
    overviewParagraphs: [
      'A common misconception in income planning is assuming moving into a higher tax bracket taxes every dollar earned at that higher percentage. Under progressive tax brackets, only the dollars earned above each threshold are taxed at the next marginal rate, while standard or itemized deductions shield initial taxable income completely.',
      'Consequently, an earner whose top dollar sits in a 22% marginal bracket may pay a much lower overall effective federal rate around 11% to 14%. Factoring in FICA Social Security (6.2% up to annual wage caps) and Medicare (1.45%) plus state income taxes gives a realistic paycheck view.',
      'Modeling pre-tax retirement or HSA deductions side by side shows how reducing adjusted gross income shields top-bracket dollars directly.',
    ],
    notesTitle: 'Income tax planning reminders',
    practicalNotes: [
      'Pre-tax 401(k), traditional IRA, or HSA contributions lower taxable income from the top marginal bracket down.',
      'Distinguish ordinary earned-income brackets from separate long-term capital gains rate schedules.',
      'Check local state and municipal payroll taxes if modeling final take-home pay.',
      'This tool provides planning estimates; consult current IRS schedules or a CPA for official filings.',
    ],
    extraFaqs: [
      {
        question: 'Does earning a raise that crosses into a higher tax bracket ever reduce take-home pay?',
        answer:
          'No. Because only the incremental dollars above the bracket threshold are taxed at the higher marginal rate, earning more gross salary always increases net after-tax income.',
      },
      {
        question: 'What is the difference between a tax deduction and a tax credit?',
        answer:
          'A deduction lowers taxable income (saving tax at your marginal rate), whereas a tax credit reduces your final tax bill dollar for dollar.',
      },
      {
        question: 'Why are FICA taxes calculated separately from income brackets?',
        answer:
          'Social Security and Medicare payroll taxes apply as flat percentages to gross covered wages regardless of standard income-tax deductions.',
      },
    ],
  },

  'loan-calculator': {
    headerNote:
      'Calculate fixed monthly EMI payments, total interest cost over loan term, principal vs. interest split, and amortization timelines for auto, personal, or mortgage loans.',
    overviewTitle: 'How fixed-rate loan amortization splits principal and interest',
    overviewParagraphs: [
      'Amortizing installment loans compute an equal monthly payment using M = P * [r(1 + r)^n] / [(1 + r)^n - 1], where P is principal, r is monthly interest rate (APR / 12), and n is total monthly payments. Although the total payment stays constant, interest dominates early bills because it accrues on the full remaining balance.',
      'On a $25,000 5-year loan at 6.5% APR, monthly payment equals $489.15, totaling $4,349 in cumulative interest over 60 months. Making extra principal-only payments early cuts total interest disproportionately because subsequent months compound on a smaller remaining balance.',
      'Comparing bi-weekly half-payments or shorter 36- and 48-month terms immediately highlights how much cumulative interest can be saved by slightly raising monthly cash outlay.',
    ],
    notesTitle: 'Borrowing and payoff comparisons',
    practicalNotes: [
      'Compare total cumulative interest across 36-, 48-, and 60-month terms—longer terms shrink monthly cash outflow at steep total interest cost.',
      'Verify lender policies confirm zero prepayment penalties before scheduling extra principal payments.',
      'Look at APR (which rolls origination fees into the cost of credit) rather than headline interest rate alone.',
      'Divide annual percentage rates by 1200 to convert percentage APR cleanly into decimal monthly rate.',
    ],
    extraFaqs: [
      {
        question: 'Why does the first year of a loan pay down so little principal?',
        answer:
          'Monthly interest equals remaining balance times r, so when balance is near 100% at the start, most of your fixed payment covers interest.',
      },
      {
        question: 'How does making one extra payment per year affect a 30-year mortgage?',
        answer:
          'Applying an extra full principal payment annually typically shaves 4 to 5 years off a 30-year fixed loan at average rates.',
      },
    ],
  },

  'real-estate-calculator': {
    headerNote:
      'Analyze rental property Cap Rate, Net Operating Income (NOI), Cash-on-Cash return, and vacancy-adjusted monthly cash flow before making an offer.',
    overviewTitle: 'Evaluating rental deals with NOI, Cap Rate, and Cash-on-Cash',
    overviewParagraphs: [
      'Sound rental underwriting separates property operating performance from loan leverage. Net Operating Income (NOI) equals Effective Gross Rent (after deducting 5% to 8% vacancy allowance) minus operating expenses—property taxes, landlord insurance, maintenance reserves, HOA fees, and property management—excluding mortgage principal and interest.',
      'Capitalization Rate (Cap Rate = NOI / Purchase Price) compares properties on an all-cash apples-to-apples basis, while Cash-on-Cash Return divides annual pre-tax cash flow (NOI minus annual debt service) by total out-of-pocket cash invested (down payment plus closing and rehab funds).',
      'For example, on a $350,000 duplex collecting $2,800 monthly gross rent ($33,600/yr) with 5% vacancy ($1,680) and $10,920 in annual taxes, insurance, maintenance, and management, NOI equals $21,000—a 6.0% unlevered Cap Rate.',
    ],
    notesTitle: 'Property underwriting reminders',
    practicalNotes: [
      'Always budget 5% to 10% for both vacancy and capital expenditure reserves (roof, HVAC, water heater).',
      'Property taxes frequently reassess upward to the new purchase price after closing; model post-sale tax rates.',
      'Include closing costs (2% to 4%) and immediate repairs inside total cash invested for accurate Cash-on-Cash yield.',
      'Maintain a Debt Service Coverage Ratio (DSCR = NOI / Annual Debt) comfortably above 1.20x.',
    ],
    extraFaqs: [
      {
        question: 'Is mortgage payment included inside Net Operating Income (NOI)?',
        answer:
          'No. NOI measures property yield independent of financing structure; debt service is subtracted afterward to determine cash flow.',
      },
      {
        question: 'Can leverage lower Cash-on-Cash return when interest rates are high?',
        answer:
          'Yes—negative leverage occurs when your mortgage interest rate exceeds the property cap rate, lowering levered Cash-on-Cash yield below unlevered Cap Rate.',
      },
      {
        question: 'What is a typical vacancy and maintenance reserve percentage?',
        answer:
          'Conservative residential underwriting commonly models 5% to 8% for vacancy plus 8% to 10% combined for ongoing repairs and long-term capital reserves.',
      },
    ],
  },

  'physics-calculator': {
    headerNote:
      'Solve constant-acceleration kinematics problems (v = u + at, s = ut + 1/2at^2) alongside translational kinetic energy in SI units.',
    overviewTitle: 'Constant acceleration kinematics and kinetic energy formulas',
    overviewParagraphs: [
      'Classical 1D kinematics relates initial velocity (u), constant acceleration (a), elapsed time (t), final velocity (v), and displacement (s) through standard equations of motion: v = u + at and s = ut + 0.5 * a * t^2. Once final velocity is known for a mass m, translational kinetic energy follows KE = 0.5 * m * v^2.',
      'Notice the squared velocity dependence in kinetic energy: doubling a moving object speed quadruples its kinetic energy—explaining why highway braking distances grow rapidly compared to city speeds.',
    ],
    notesTitle: 'Physics problem setup checks',
    practicalNotes: [
      'Use consistent SI units throughout: meters (m), seconds (s), m/s, m/s^2, kilograms (kg), and Joules (J).',
      'For vertical free-fall problems near Earth surface, enter gravity acceleration a = 9.81 m/s^2 downward.',
      'Keep opposite motion and deceleration directions signed consistently (+ vs. -).',
      'Verify air resistance or friction losses are negligible before applying ideal constant-acceleration formulas.',
    ],
    extraFaqs: [
      {
        question: 'When should acceleration be entered as a negative number?',
        answer:
          'Enter negative acceleration when deceleration or gravity acts opposite to your chosen positive initial velocity direction.',
      },
      {
        question: 'What units are kinetic energy results reported in?',
        answer:
          'With mass in kilograms and velocity in meters per second, kinetic energy is expressed directly in Joules (kg*m^2/s^2).',
      },
    ],
  },
};

export function getCalculatorGuide(slug: string): CalculatorGuide | undefined {
  return CALCULATOR_GUIDES[slug];
}
