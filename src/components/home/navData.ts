import React from 'react';
import {
  Code2,
  Terminal,
  Binary,
  Zap,
  FileText,
  Boxes,
  Database,
  DollarSign,
  TrendingUp,
  Car,
  Home,
  Briefcase,
  GraduationCap,
  PieChart,
  Atom,
  SlidersHorizontal,
  Box,
  Dumbbell,
  FlaskConical,
  BarChart2,
  Search,
  ShieldCheck,
  BookOpen,
  Key,
  Layers,
  Globe,
  Clock,
  Activity,
  Hammer,
  Wheat,
  FileCode,
} from 'lucide-react';

export interface MenuItem {
  name: string;
  desc: string;
  icon: React.ElementType;
  href: string;
}

interface MegaMenuCategory {
  title: string;
  items: MenuItem[];
}

interface MegaMenuConfig {
  key: string;
  label: string;
  href: string;
  headline: string;
  subheadline: string;
  footerText: string;
  footerHref: string;
  categories: MegaMenuCategory[];
}

export const MEGA_MENUS: MegaMenuConfig[] = [
  // 1. "Finance" Dropdown (/calculators/finance)
  {
    key: 'finance',
    label: 'Finance',
    href: '/calculators/finance',
    headline: 'Financial Calculators',
    subheadline: 'Loan amortization, trade-in equity, compound interest, tax estimates, and margins',
    footerText: 'View all financial calculators',
    footerHref: '/calculators/finance',
    categories: [
      {
        title: 'Loans & Investments',
        items: [
          {
            name: 'Auto Loan Trade-In Equity',
            desc: 'Amortization, net trade-in value, and state sales tax credit.',
            icon: Car,
            href: '/calculators/auto-loan-trade-in-equity-calculator',
          },
          {
            name: 'Compound Investment Calculator',
            desc: 'ROI, CAGR, and future value with recurring deposits.',
            icon: TrendingUp,
            href: '/calculators/investment-calculator',
          },
          {
            name: 'Real Estate Cash Flow & Cap Rate',
            desc: 'Rental yield, mortgage impact, and cap rates.',
            icon: Home,
            href: '/calculators/real-estate-calculator',
          },
        ],
      },
      {
        title: 'Taxes, Budgeting & Business',
        items: [
          {
            name: 'Income Tax Calculator',
            desc: 'Brackets, standard deductions, and estimated take-home pay.',
            icon: DollarSign,
            href: '/calculators/tax-calculator',
          },
          {
            name: 'Marketing ROI & CAC/LTV',
            desc: 'Customer acquisition cost, ROAS, and lifetime value.',
            icon: BarChart2,
            href: '/calculators/marketing-calculator',
          },
          {
            name: 'Personal Finance & Budgeting',
            desc: '50/30/20 rule, emergency fund, and savings timeline.',
            icon: PieChart,
            href: '/calculators/personal-finance-calculator',
          },
          {
            name: 'Business Break-Even Calculator',
            desc: 'Fixed vs variable costs and contribution margin.',
            icon: Briefcase,
            href: '/calculators/business-calculator',
          },
        ],
      },
    ],
  },

  // 2. "Calculators" Dropdown (/calculators/scientific)
  {
    key: 'calculators',
    label: 'Calculators',
    href: '/calculators/scientific',
    headline: 'Scientific, Health & Engineering Calculators',
    subheadline: 'Geometry, statistics, electronics, physics, health metrics, and everyday math',
    footerText: 'View all scientific calculators',
    footerHref: '/calculators/scientific',
    categories: [
      {
        title: 'Engineering & Mechanics',
        items: [
          {
            name: 'Construction Estimator',
            desc: 'Concrete volume, drywall, framing, and lumber.',
            icon: Hammer,
            href: '/calculators/construction-calculator',
          },
          {
            name: 'Automotive Calculator',
            desc: 'Fuel economy, gear ratios, and horsepower to torque.',
            icon: Car,
            href: '/calculators/automotive-calculator',
          },
          {
            name: 'Electronics Calculator',
            desc: 'Resistor color codes, voltage dividers, and PCB trace width.',
            icon: SlidersHorizontal,
            href: '/calculators/electronics-calculator',
          },
          {
            name: 'Physics Calculator',
            desc: "Kinematics, trajectory, kinetic energy, and Ohm's law.",
            icon: Zap,
            href: '/calculators/physics-calculator',
          },
        ],
      },
      {
        title: 'Health, Math & Science',
        items: [
          {
            name: 'Health & BMR/TDEE',
            desc: 'Daily calorie deficits and macronutrient splits.',
            icon: Activity,
            href: '/calculators/health-calculator',
          },
          {
            name: 'Fitness & 1RM Zones',
            desc: 'One-rep max, body fat estimate, and target heart rate.',
            icon: Dumbbell,
            href: '/calculators/fitness-calculator',
          },
          {
            name: 'Geometry Calculator',
            desc: '2D and 3D shape area, perimeter, and volume.',
            icon: Box,
            href: '/calculators/geometry-calculator',
          },
          {
            name: 'Mathematics & Polynomials',
            desc: 'Matrix operations, prime factors, and equation roots.',
            icon: Atom,
            href: '/calculators/mathematics-calculator',
          },
          {
            name: 'Statistics & Variance',
            desc: 'Standard deviation, mean/median/mode, and z-scores.',
            icon: BarChart2,
            href: '/calculators/statistics-calculator',
          },
          {
            name: 'Chemistry & Dilution',
            desc: 'Molar mass, solution dilution, and stoichiometry.',
            icon: FlaskConical,
            href: '/calculators/chemistry-calculator',
          },
          {
            name: 'GPA & Grade Calculator',
            desc: 'Weighted GPA/CGPA and final target grade.',
            icon: GraduationCap,
            href: '/calculators/educational-calculator',
          },
          {
            name: 'Agriculture & Yield Calculator',
            desc: 'Seeding density, fertilizer rates, and water estimates.',
            icon: Wheat,
            href: '/calculators/agriculture-calculator',
          },
        ],
      },
    ],
  },

  // 3. "Dev & Web" Dropdown (/tools?category=seo)
  {
    key: 'dev-web',
    label: 'Dev & Web',
    href: '/tools?category=seo',
    headline: 'Web & SEO Diagnostics',
    subheadline: 'Robots.txt, XML sitemaps, JSON-LD schemas, meta tags, and SERP preview',
    footerText: 'Explore all web & SEO tools',
    footerHref: '/tools?category=seo',
    categories: [
      {
        title: 'Data & Code Tools',
        items: [
          {
            name: 'JSON Formatter & Validator',
            desc: 'Format, validate, and convert JSON structures cleanly.',
            icon: FileCode,
            href: '/tools/json-formatter',
          },
          {
            name: 'HTML to Python Scraper',
            desc: 'Generate BeautifulSoup selectors from HTML markup.',
            icon: Binary,
            href: '/tools/html-to-python-ast',
          },
          {
            name: 'JSON-LD Schema Builder',
            desc: 'Build structured data markup for articles and FAQs.',
            icon: Code2,
            href: '/tools/schema-markup-generator',
          },
        ],
      },
      {
        title: 'SEO & Metadata Tools',
        items: [
          {
            name: 'Robots.txt Generator & Validator',
            desc: 'Create crawler rules and link XML sitemaps.',
            icon: ShieldCheck,
            href: '/tools/robots-txt-generator',
          },
          {
            name: 'XML Sitemap Generator',
            desc: 'Build XML sitemaps with priority and lastmod tags.',
            icon: Layers,
            href: '/tools/xml-sitemap-generator',
          },
          {
            name: 'SERP Snippet Preview',
            desc: 'Check title and meta description pixel widths.',
            icon: Search,
            href: '/tools/serp-simulator',
          },
          {
            name: 'Meta Tag & Heading Checker',
            desc: 'Inspect HTML title, description, canonical, and viewport tags.',
            icon: FileText,
            href: '/tools/meta-tag-analyzer',
          },
        ],
      },
    ],
  },

  // 4. "Code Converters" Dropdown (/tools)
  {
    key: 'code-converters',
    label: 'Code Converters',
    href: '/tools',
    headline: 'Code & Format Converters',
    subheadline: 'Convert markup, styles, data formats, and database schemas in your browser',
    footerText: 'View all code converters',
    footerHref: '/tools',
    categories: [
      {
        title: 'Markup & Component Converters',
        items: [
          {
            name: 'HTML to Python Converter',
            desc: 'Extract DOM selectors into Python parser scripts.',
            icon: Binary,
            href: '/tools/html-to-python-ast',
          },
          {
            name: 'CSS to HTML Converter',
            desc: 'Generate clean HTML structure from CSS rules.',
            icon: Code2,
            href: '/tools/css-to-html',
          },
          {
            name: 'SVG to JSX Converter',
            desc: 'Convert SVG markup into clean React JSX components.',
            icon: Boxes,
            href: '/tools/svg-to-jsx',
          },
        ],
      },
      {
        title: 'Schema & Language Converters',
        items: [
          {
            name: 'JSON to YAML Converter',
            desc: 'Convert configuration files between JSON and YAML.',
            icon: FileText,
            href: '/tools/json-to-yaml',
          },
          {
            name: 'JavaScript to TypeScript',
            desc: 'Infer TypeScript types and interfaces from JS code.',
            icon: Terminal,
            href: '/tools/js-to-ts',
          },
          {
            name: 'SQL to ORM Schema',
            desc: 'Generate Prisma and Drizzle schemas from SQL DDL.',
            icon: Database,
            href: '/tools/sql-to-schema-orm',
          },
          {
            name: 'cURL to Code Converter',
            desc: 'Convert cURL commands into Fetch, Axios, or Python.',
            icon: Globe,
            href: '/tools/curl-to-code',
          },
        ],
      },
    ],
  },

  // 5. "Text & Utilities" Dropdown (/tools)
  {
    key: 'text-utilities',
    label: 'Text & Utilities',
    href: '/tools',
    headline: 'Encoders, Decoders & Text Utilities',
    subheadline: 'Browser-based encoders, JWT inspection, regex testing, and markdown editing',
    footerText: 'View all developer utilities',
    footerHref: '/tools',
    categories: [
      {
        title: 'Character & Color Converters',
        items: [
          {
            name: 'ASCII to Hex Converter',
            desc: 'Convert UTF-8 text into hex bytes and decode back.',
            icon: Binary,
            href: '/tools/ascii-to-hex',
          },
          {
            name: 'Base64 Text Decoder',
            desc: 'Encode and decode UTF-8 or URL-safe Base64 strings.',
            icon: FileCode,
            href: '/tools/base64-to-text',
          },
          {
            name: 'Hex to Pantone Matcher',
            desc: 'Find close Pantone color matches from hex codes.',
            icon: Layers,
            href: '/tools/hex-to-pantone',
          },
          {
            name: 'Decimal to ASCII Converter',
            desc: 'Convert decimal character codes to plain text.',
            icon: Terminal,
            href: '/tools/decimal-to-ascii',
          },
        ],
      },
      {
        title: 'Tokens, Hashes & Schedules',
        items: [
          {
            name: 'JWT Token Decoder',
            desc: 'Inspect JWT headers, claims payloads, and expiry times.',
            icon: Key,
            href: '/tools/jwt-decoder',
          },
          {
            name: 'Cron Expression Parser',
            desc: 'Read 5-field cron syntax as plain schedule descriptions.',
            icon: Clock,
            href: '/tools/cron-parser',
          },
          {
            name: 'Hash & Base64 Generator',
            desc: 'Generate Base64 strings, SHA-256, SHA-512, and MD5.',
            icon: ShieldCheck,
            href: '/tools/hash-encoder',
          },
        ],
      },
      {
        title: 'Text & Markdown',
        items: [
          {
            name: 'Regex Pattern Tester',
            desc: 'Test regular expressions with real-time highlighting.',
            icon: Terminal,
            href: '/tools/regex-tester',
          },
          {
            name: 'URL Slug Generator',
            desc: 'Clean URL slugs plus redirect rule snippets.',
            icon: FileText,
            href: '/tools/slug-generator',
          },
          {
            name: 'Markdown to HTML Editor',
            desc: 'Edit Markdown with live HTML preview and export.',
            icon: BookOpen,
            href: '/tools/markdown-live-editor',
          },
        ],
      },
    ],
  },

  // 6. "Resources" Dropdown (/blog)
  {
    key: 'resources',
    label: 'Resources',
    href: '/blog',
    headline: 'Blog, News & Reference',
    subheadline: 'Articles, industry updates, glossary terms, and tool comparisons',
    footerText: 'Visit the Blog',
    footerHref: '/blog',
    categories: [
      {
        title: 'Editorial & Reference',
        items: [
          {
            name: 'Blog & Articles',
            desc: 'Tutorials, workflow tips, and technical write-ups.',
            icon: BookOpen,
            href: '/blog',
          },
          {
            name: 'News & Updates',
            desc: 'Industry updates, framework releases, and product news.',
            icon: FileText,
            href: '/news',
          },
          {
            name: 'Glossary',
            desc: 'Clear definitions of AI, web, and software terms.',
            icon: Layers,
            href: '/glossary',
          },
        ],
      },
      {
        title: 'Directories',
        items: [
          {
            name: 'Tool Comparisons',
            desc: 'Side-by-side comparisons and feature breakdowns.',
            icon: BarChart2,
            href: '/compare',
          },
          {
            name: 'All Web Tools',
            desc: 'Browse all converters, formatters, and developer utilities.',
            icon: Zap,
            href: '/tools',
          },
          {
            name: 'All Calculators',
            desc: 'Explore finance, science, health, and math calculators.',
            icon: Activity,
            href: '/calculators',
          },
        ],
      },
    ],
  },
];
