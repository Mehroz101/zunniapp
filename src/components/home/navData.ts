export interface MenuItem {
  name: string;
  href: string;
}

interface MegaMenuConfig {
  key: string;
  label: string;
  href: string;
  footerText: string;
  footerHref: string;
  items: MenuItem[];
}

export const MEGA_MENUS: MegaMenuConfig[] = [
  // 1. "Finance" Dropdown (/calculators/finance)
  {
    key: 'finance',
    label: 'Finance',
    href: '/calculators/finance',
    footerText: 'View all financial calculators',
    footerHref: '/calculators/finance',
    items: [
      {
        name: 'Auto Loan Trade-In Equity',
        href: '/calculators/auto-loan-trade-in-equity-calculator',
      },
      {
        name: 'Compound Investment Calculator',
        href: '/calculators/investment-calculator',
      },
      {
        name: 'Real Estate Cash Flow & Cap Rate',
        href: '/calculators/real-estate-calculator',
      },
      {
        name: 'Income Tax Calculator',
        href: '/calculators/tax-calculator',
      },
      {
        name: 'Marketing ROI & CAC/LTV',
        href: '/calculators/marketing-calculator',
      },
      {
        name: 'Personal Finance & Budgeting',
        href: '/calculators/personal-finance-calculator',
      },
      {
        name: 'Business Break-Even Calculator',
        href: '/calculators/business-calculator',
      },
    ],
  },

  // 2. "Calculators" Dropdown (/calculators/scientific)
  {
    key: 'calculators',
    label: 'Calculators',
    href: '/calculators/scientific',
    footerText: 'View all calculators',
    footerHref: '/calculators/scientific',
    items: [
      {
        name: 'Construction Estimator',
        href: '/calculators/construction-calculator',
      },
      {
        name: 'Automotive Calculator',
        href: '/calculators/automotive-calculator',
      },
      {
        name: 'Electronics Calculator',
        href: '/calculators/electronics-calculator',
      },
      {
        name: 'Physics Calculator',
        href: '/calculators/physics-calculator',
      },
      {
        name: 'Health & BMR/TDEE',
        href: '/calculators/health-calculator',
      },
      {
        name: 'Fitness & 1RM Zones',
        href: '/calculators/fitness-calculator',
      },
      {
        name: 'Geometry Calculator',
        href: '/calculators/geometry-calculator',
      },
      {
        name: 'Mathematics & Polynomials',
        href: '/calculators/mathematics-calculator',
      },
      {
        name: 'Statistics & Variance',
        href: '/calculators/statistics-calculator',
      },
      {
        name: 'Chemistry & Dilution',
        href: '/calculators/chemistry-calculator',
      },
      {
        name: 'GPA & Grade Calculator',
        href: '/calculators/educational-calculator',
      },
      {
        name: 'Agriculture & Yield Calculator',
        href: '/calculators/agriculture-calculator',
      },
    ],
  },

  // 3. "Dev & Web" Dropdown (/tools?category=seo)
  {
    key: 'dev-web',
    label: 'Dev & Web',
    href: '/tools?category=seo',
    footerText: 'Explore all web & SEO tools',
    footerHref: '/tools?category=seo',
    items: [
      {
        name: 'JSON Formatter & Validator',
        href: '/tools/json-formatter',
      },
      {
        name: 'HTML to Python Scraper',
        href: '/tools/html-to-python-ast',
      },
      {
        name: 'JSON-LD Schema Builder',
        href: '/tools/schema-markup-generator',
      },
      {
        name: 'Robots.txt Generator & Validator',
        href: '/tools/robots-txt-generator',
      },
      {
        name: 'XML Sitemap Generator',
        href: '/tools/xml-sitemap-generator',
      },
      {
        name: 'SERP Snippet Preview',
        href: '/tools/serp-simulator',
      },
      {
        name: 'Meta Tag & Heading Checker',
        href: '/tools/meta-tag-analyzer',
      },
    ],
  },

  // 4. "Code Converters" Dropdown (/tools)
  {
    key: 'code-converters',
    label: 'Code Converters',
    href: '/tools',
    footerText: 'View all code converters',
    footerHref: '/tools',
    items: [
      {
        name: 'HTML to Python Converter',
        href: '/tools/html-to-python-ast',
      },
      {
        name: 'CSS to HTML Converter',
        href: '/tools/css-to-html',
      },
      {
        name: 'SVG to JSX Converter',
        href: '/tools/svg-to-jsx',
      },
      {
        name: 'JSON to YAML Converter',
        href: '/tools/json-to-yaml',
      },
      {
        name: 'JavaScript to TypeScript',
        href: '/tools/js-to-ts',
      },
      {
        name: 'SQL to ORM Schema',
        href: '/tools/sql-to-schema-orm',
      },
      {
        name: 'cURL to Code Converter',
        href: '/tools/curl-to-code',
      },
    ],
  },

  // 5. "Text & Utilities" Dropdown (/tools)
  {
    key: 'text-utilities',
    label: 'Text & Utilities',
    href: '/tools',
    footerText: 'View all developer utilities',
    footerHref: '/tools',
    items: [
      {
        name: 'ASCII to Hex Converter',
        href: '/tools/ascii-to-hex',
      },
      {
        name: 'Base64 Text Decoder',
        href: '/tools/base64-to-text',
      },
      {
        name: 'Hex to Pantone Matcher',
        href: '/tools/hex-to-pantone',
      },
      {
        name: 'Decimal to ASCII Converter',
        href: '/tools/decimal-to-ascii',
      },
      {
        name: 'JWT Token Decoder',
        href: '/tools/jwt-decoder',
      },
      {
        name: 'Cron Expression Parser',
        href: '/tools/cron-parser',
      },
      {
        name: 'Hash & Base64 Generator',
        href: '/tools/hash-encoder',
      },
      {
        name: 'Regex Pattern Tester',
        href: '/tools/regex-tester',
      },
      {
        name: 'URL Slug Generator',
        href: '/tools/slug-generator',
      },
      {
        name: 'Markdown to HTML Editor',
        href: '/tools/markdown-live-editor',
      },
    ],
  },
];
