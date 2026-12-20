export interface ToolGuideUseCase {
  title: string;
  detail: string;
}

export interface ToolGuideFaq {
  question: string;
  answer: string;
}

export interface ToolGuide {
  headerNote: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  useCasesTitle: string;
  useCases: ToolGuideUseCase[];
  edgeCasesTitle: string;
  edgeCases: string[];
  extraFaqs: ToolGuideFaq[];
}

export const TOOL_GUIDES: Record<string, ToolGuide> = {
  'heading-structure-analyzer': {
    headerNote:
      'Audit H1 through H6 document hierarchy, flag skipped heading levels, and inspect screen-reader outline flow before publishing articles or landing pages.',
    overviewTitle: 'Why heading hierarchy matters for SEO and accessibility',
    overviewParagraphs: [
      'Search crawlers and assistive screen readers rely on H1-H6 elements to build a structural outline of a web document. A clean page opens with one descriptive H1 summarizing the primary subject, followed by top-level H2 sections and nested H3 or H4 subsections that break down supporting details without breaking sequential depth.',
      'Common authoring mistakes include jumping directly from H1 to H3 for visual font sizing, placing H4 tags inside sidebars ahead of the main H2, or repeating identical heading text across sections. Separating visual typography classes from semantic heading levels keeps your outline logical for both WCAG screen-reader navigation and search snippet extraction.',
      'Reviewing the live DOM tree alongside raw HTML markup reveals layout-component leaks early—for instance when a site navigation modal or footer newsletter widget uses H2 tags outside the main article flow, distorting automated outline checks.',
    ],
    useCasesTitle: 'Where teams apply heading audits',
    useCases: [
      {
        title: 'Editorial pre-publish checks',
        detail: 'Confirm long-form documentation and blog drafts keep one H1 and logical H2/H3 subsections before pushing to production.',
      },
      {
        title: 'CMS template QA',
        detail: 'Verify that reusable headers, footers, or related-post widgets do not inject stray H2 or H5 tags above page content.',
      },
      {
        title: 'Accessibility compliance reviews',
        detail: 'Test landmark navigation flow for keyboard and screen-reader users who jump directly between heading levels.',
      },
      {
        title: 'Competitor outline comparisons',
        detail: 'Inspect raw HTML markup from live URLs to see how documentation pages organize subtopics and FAQ sections.',
      },
    ],
    edgeCasesTitle: 'Heading audit edge cases to watch',
    edgeCases: [
      'Multiple H1 elements inside older HTML5 sections are valid syntactically but dilute topical clarity in SEO audits.',
      'Empty headings wrapping SVG icons or hidden mobile labels create confusing announcements in assistive software.',
      'Avoid picking heading tags based on font size; style visual hierarchy with CSS utility classes instead.',
    ],
    extraFaqs: [
      {
        question: 'Is skipping from an H2 directly to an H4 bad for SEO?',
        answer:
          'While search engines still parse the page, skipping heading levels breaks the logical outline used by screen readers and accessibility linters, so keeping H1 -> H2 -> H3 -> H4 sequential is recommended.',
      },
      {
        question: 'Should site logos or navbar brand text use an H1 tag?',
        answer:
          'No. Using H1 on a navbar brand repeats the same heading across every page instead of highlighting each page unique H1 topic.',
      },
    ],
  },

  'meta-tag-analyzer': {
    headerNote:
      'Inspect HTML head tags including title length, meta description, canonical URLs, robots directives, Open Graph properties, and Twitter Card metadata in one pass.',
    overviewTitle: 'How search engines read HTML head metadata',
    overviewParagraphs: [
      'Every indexable page communicates identity, crawl directives, and social sharing previews through tags inside the document head. Missing or conflicting tags—such as a noindex meta tag paired with a canonical link, or duplicate meta descriptions—cause search engines to ignore preferred snippets or drop pages from index coverage.',
      'Inspecting raw markup alongside live HTTP fetches catches issues introduced by client-side hydration, missing Open Graph image URLs, or truncated titles exceeding standard 60-character and 160-character display ceilings. Verifying absolute HTTPS URLs inside og:url, og:image, and rel="canonical" prevents broken link previews across messaging platforms.',
      'In modern Next.js, React, and CMS builds, checking the initial SSR HTML response is critical because link preview bots (such as Slack, LinkedIn, and X) do not execute client-side JavaScript when scraping head metadata.',
    ],
    useCasesTitle: 'Common meta inspection workflows',
    useCases: [
      {
        title: 'Indexing drop investigations',
        detail: 'Check for accidental noindex, nofollow, or cross-domain canonical tags blocking Search Console coverage.',
      },
      {
        title: 'Social card debugging',
        detail: 'Validate og:title, og:description, og:image, and twitter:card tags before sharing product launches or campaigns.',
      },
      {
        title: 'International site audits',
        detail: 'Confirm HTML lang attributes, charset declarations, and canonical links align cleanly across localized routes.',
      },
      {
        title: 'Release regression checks',
        detail: 'Paste rendered HTML head snippets from staging builds to confirm templates keep title and viewport tags intact.',
      },
    ],
    edgeCasesTitle: 'Metadata pitfalls to check',
    edgeCases: [
      'Relative og:image or canonical paths often break in scrapers; always render full https:// origin URLs.',
      'More than one <link rel="canonical"> tag in a document can cause crawlers to ignore both declarations.',
      'JavaScript-only meta injection may miss social scrapers that do not execute client bundles.',
    ],
    extraFaqs: [
      {
        question: 'Why does Google show a different title than my meta title tag?',
        answer:
          'Google may rewrite titles when the tag is overly long, stuffed with repeated keywords, or differs noticeably from the main visible H1 heading on the page.',
      },
      {
        question: 'Can meta keywords still help search rankings?',
        answer:
          'Major search engines ignore the legacy meta keywords tag for ranking, focusing instead on page copy, title, headings, structured data, and canonical tags.',
      },
    ],
  },

  'tailwind-converter': {
    headerNote:
      'Translate legacy CSS rule blocks into utility-first Tailwind CSS classes covering flexbox, grid, spacing, border radii, typography, and color mappings.',
    overviewTitle: 'Translating stylesheet rules into Tailwind utility classes',
    overviewParagraphs: [
      'Migrating existing stylesheets or Design System CSS modules to Tailwind CSS typically involves repetitive lookup of rem spacing scales, display alignments, and color values. Mapping declarations like padding: 16px to p-4 or display: flex; align-items: center to flex items-center speeds up component refactoring while keeping layouts consistent.',
      'Because Tailwind maps spacing on a 4px (0.25rem) scale by default, standard CSS values align directly to named utilities while non-standard pixel measurements or custom hex colors convert cleanly into arbitrary bracket syntax such as bg-[#1e293b] or text-[15px].',
      'Converting components incrementally—starting with buttons, cards, badges, and navigation bars—lets engineering teams eliminate unused custom CSS files without risky all-or-nothing visual rewrites.',
    ],
    useCasesTitle: 'Practical CSS-to-Tailwind tasks',
    useCases: [
      {
        title: 'Legacy stylesheet migration',
        detail: 'Convert older SCSS or BEM button, card, and banner rules into copy-pasteable JSX className strings.',
      },
      {
        title: 'Third-party widget restyling',
        detail: 'Adapt raw CSS embeds or Figma inspect snippets into consistent utility tokens inside Next.js or React apps.',
      },
      {
        title: 'Bundle CSS size reduction',
        detail: 'Replace duplicated custom CSS classes across components with shared Tailwind utilities pruned at build time.',
      },
      {
        title: 'Design token alignment',
        detail: 'Spot off-scale pixel margins and paddings during conversion so layouts snap cleanly to standard spacing steps.',
      },
    ],
    edgeCasesTitle: 'Conversion notes and CSS caveats',
    edgeCases: [
      'Shorthand properties like margin: 8px 16px map cleanly to directional utilities (my-2 mx-4), whereas complex calc() expressions keep bracket syntax.',
      'Pseudo-classes such as :hover or :focus should be prefixed manually (hover:, focus:) after converting base rules.',
      'Keyframe animations and multi-layer CSS gradients often belong in custom theme utilities rather than inline class lists.',
    ],
    extraFaqs: [
      {
        question: 'How do arbitrary values like p-[18px] work in Tailwind CSS?',
        answer:
          'Square-bracket notation compiles on-demand CSS for exact measurements or hex colors outside the default spacing and color palette without editing configuration files.',
      },
      {
        question: 'Should multi-word selectors with combinators be converted one rule at a time?',
        answer:
          'Yes. Applying utility classes directly to each child element replaces parent-child descendant selectors like .card > h2 cleanly in JSX.',
      },
    ],
  },

  'json-patch-applier': {
    headerNote:
      'Apply, validate, and test IETF RFC 6902 JSON Patch arrays (add, remove, replace, move, copy, test) directly against JSON target payloads in your browser.',
    overviewTitle: 'Understanding RFC 6902 JSON Patch operations',
    overviewParagraphs: [
      'JSON Patch (RFC 6902) defines a standardized JSON array format for expressing partial updates to a JSON document over HTTP PATCH APIs. Instead of resending large configuration objects on every save, clients transmit discrete operations targeting exact JSON Pointer paths such as /users/0/role or /settings/retries.',
      'Each patch entry specifies an op field along with path and optional from or value fields. Operations execute sequentially, meaning an earlier add or remove shifts array indices for subsequent steps, and any failing test assertion aborts the patch cleanly so state never ends up partially mutated.',
      'Compared with RFC 7396 JSON Merge Patch—which cannot distinguish between deleting an array element and replacing an entire array—JSON Patch gives backend APIs surgical control over list insertions, atomic preconditions, and deep nested renames.',
    ],
    useCasesTitle: 'Common JSON Patch scenarios',
    useCases: [
      {
        title: 'REST & Kubernetes API debugging',
        detail: 'Dry-run kubectl or REST PATCH payloads against sample manifests before issuing live resource updates.',
      },
      {
        title: 'Optimistic concurrency checks',
        detail: 'Include {"op": "test", ...} preconditions to verify version fields or ETags inside automated state transitions.',
      },
      {
        title: 'Audit log replay',
        detail: 'Reconstruct exact document snapshots by applying stored diff patches onto an initial JSON baseline.',
      },
      {
        title: 'Webhook payload transformations',
        detail: 'Verify nested field renames via move operations or safe array appends using the "-" end-of-array token.',
      },
    ],
    edgeCasesTitle: 'RFC 6902 pointer rules to remember',
    edgeCases: [
      'Keys containing "/" or "~" in JSON Pointer paths must be escaped as "~1" and "~0" respectively.',
      'Using replace on a path that does not yet exist throws an error under strict RFC 6902; use add to upsert.',
      'Appending to the end of an array uses the hyphen path suffix (for example /items/-).',
    ],
    extraFaqs: [
      {
        question: 'What happens if the third operation in a 5-step JSON Patch fails?',
        answer:
          'Under RFC 6902 atomicity semantics, the entire patch application is rejected so the target JSON document remains completely unchanged.',
      },
      {
        question: 'What is the difference between add and replace on an object key?',
        answer:
          'add creates the property if missing or overwrites it if present, while replace requires the target key to exist beforehand.',
      },
    ],
  },

  'json-to-typescript': {
    headerNote:
      'Infer TypeScript interfaces, type aliases, and runtime Zod validation schemas directly from sample JSON responses without manual typing.',
    overviewTitle: 'Strict static types and runtime validation from JSON',
    overviewParagraphs: [
      'Real-world REST and GraphQL endpoints frequently evolve faster than handwritten TypeScript definitions. Generating interfaces directly from live JSON payloads eliminates typo bugs in nested response objects, correctly identifies arrays of primitives versus nested sub-interfaces, and surfaces nullable fields explicitly.',
      'Pairing generated TypeScript interfaces with Zod schemas closes the gap between compile-time checks and runtime safety. When external webhook or third-party JSON arrives over the network, TypeScript types vanish at runtime—whereas Zod validates actual field types and throws structured errors before bad data enters database writes.',
      'When inspecting paginated API envelopes or webhook events containing optional sub-objects, generating clean top-level and nested interfaces saves tedious manual typing while making code reviews simpler.',
    ],
    useCasesTitle: 'Where developers use JSON type inference',
    useCases: [
      {
        title: 'Third-party API integrations',
        detail: 'Paste webhook examples from Stripe, GitHub, or CMS APIs to scaffold typed SDK models in seconds.',
      },
      {
        title: 'Next.js server action validation',
        detail: 'Generate Zod object schemas alongside TypeScript types for form and JSON API body parsing.',
      },
      {
        title: 'Configuration file typing',
        detail: 'Create strict interfaces for feature-flag payloads, JSON settings documents, and environment configs.',
      },
      {
        title: 'Frontend mock data contracts',
        detail: 'Share exact nested type contracts between backend handlers and React UI components.',
      },
    ],
    edgeCasesTitle: 'Type inference best practices',
    edgeCases: [
      'Empty arrays ([]) cannot reveal element types from one sample; inspect arrays with representative objects.',
      'Numeric IDs or null fields in a single JSON sample should often be widened to string | number or T | null manually.',
      'Use PascalCase root names so generated nested sub-interfaces compile cleanly across strict tsconfig settings.',
    ],
    extraFaqs: [
      {
        question: 'Should I choose interface or type alias output?',
        answer:
          'Interfaces work well for extensible object contracts in API clients, while type aliases or Zod inferred types (z.infer<typeof Schema>) unify static types and runtime validation.',
      },
      {
        question: 'How should optional API fields be handled after generation?',
        answer:
          'Compare two or three response samples from the endpoint and append ? or | null on keys that are omitted in partial states.',
      },
    ],
  },

  'markdown-live-editor': {
    headerNote:
      'Author and preview GitHub-flavored Markdown alongside rendered HTML output for README files, technical specs, changelogs, and documentation drafts.',
    overviewTitle: 'Writing structured technical Markdown with instant preview',
    overviewParagraphs: [
      'Markdown lets engineers write clean headings, fenced code blocks, tables, and blockquotes in plain text that stays diff-friendly inside Git repositories. A split editor with live HTML preview removes guesswork around nested list indentation, link syntax, or pipe-aligned table headers.',
      'Previewing rendered markup side by side catches unclosed backtick fences, broken relative links, or raw HTML tags before committing documentation updates to GitHub, static site generators, or developer portals. Using CommonMark conventions ensures rendered HTML transfers cleanly without proprietary formatting artifacts.',
      'You can also inspect generated semantic HTML output directly—making it straightforward to embed technical documentation fragments into newsletters, CMS rich-text fields, or email templates.',
    ],
    useCasesTitle: 'Everyday Markdown authoring tasks',
    useCases: [
      {
        title: 'Repository README & docs drafting',
        detail: 'Format installation steps, CLI flag tables, and badge headers with live visual confirmation.',
      },
      {
        title: 'Release notes & changelogs',
        detail: 'Prepare structured bulleted updates, PR references, and breaking-change callouts cleanly.',
      },
      {
        title: 'Technical article outlining',
        detail: 'Draft H2/H3 section outlines and verify reading flow before importing content into a CMS.',
      },
      {
        title: 'HTML export for emails or embeds',
        detail: 'Write concise Markdown and copy clean HTML tags directly where rich text editors are unavailable.',
      },
    ],
    edgeCasesTitle: 'Markdown formatting tips',
    edgeCases: [
      'Indent nested bullet items by two or four spaces consistently so sub-lists do not flatten into sibling paragraphs.',
      'Always specify language tags after triple backticks (such as ```ts or ```bash) for syntax highlighters.',
      'Leave a blank line before and after tables and headings to ensure consistent CommonMark parsing.',
    ],
    extraFaqs: [
      {
        question: 'Can I write Markdown tables and task checkboxes in this editor?',
        answer:
          'Yes. Pipe-delimited GFM tables (| Column | ... |) and nested ordered or unordered lists render accurately in real time.',
      },
      {
        question: 'How do I switch between rendered preview and raw HTML code?',
        answer:
          'Use the preview view to inspect typography and structure visually, or switch to HTML output to copy clean semantic tags.',
      },
      {
        question: 'Are raw HTML elements and inline links supported inside Markdown?',
        answer:
          'Standard CommonMark supports inline Markdown links ([label](https://...)), bold/italic emphasis, fenced code blocks, and clean semantic formatting for technical documentation.',
      },
    ],
  },

  'xml-sitemap-generator': {
    headerNote:
      'Build valid XML sitemaps with <urlset>, <loc>, <lastmod>, <changefreq>, and <priority> tags formatted to sitemaps.org protocol specifications.',
    overviewTitle: 'How XML sitemaps help search engines discover canonical URLs',
    overviewParagraphs: [
      'An XML sitemap provides crawlers with a canonical inventory of indexable pages on your domain, along with optional last-modified timestamps that signal when content was updated. Submitting a clean sitemap in Google Search Console or Bing Webmaster Tools helps bots discover deep tool, calculator, and blog routes that may take longer to reach via internal links alone.',
      'Effective sitemaps adhere strictly to UTF-8 encoding, XML entity escaping for special characters, and a 50,000-URL / 50MB uncompressed cap per file. Every URL inside <loc> should return HTTP 200 and match the page canonical link directly—omitting 301 redirects, noindex admin screens, and 404 pages.',
      'For large sites exceeding 50,000 URLs or separating blog posts from application pages, splitting child sitemaps under a <sitemapindex> file makes Search Console coverage debugging much clearer.',
    ],
    useCasesTitle: 'When to generate or audit XML sitemaps',
    useCases: [
      {
        title: 'New site & product launches',
        detail: 'Generate a clean sitemap.xml file from your route list and verify syntax before submitting to Search Console.',
      },
      {
        title: 'Domain migration verification',
        detail: 'Rewrite staging or legacy domain lists into updated https:// production URLs cleanly.',
      },
      {
        title: 'Crawl budget optimization',
        detail: 'Include only canonical 200 OK pages with accurate ISO-8601 lastmod dates to speed up bot recrawls.',
      },
      {
        title: 'Static site deployments',
        detail: 'Export valid XML ready to drop into public/sitemap.xml for static or edge-hosted projects.',
      },
    ],
    edgeCasesTitle: 'Sitemap validation rules',
    edgeCases: [
      'URLs containing "&" in query strings must be XML-escaped as "&amp;" or parsers will reject the sitemap.',
      'Keep trailing slash formatting identical to each page self-referencing canonical URL.',
      'Google generally ignores arbitrary priority values when inconsistent; prioritize accurate lastmod timestamps instead.',
    ],
    extraFaqs: [
      {
        question: 'Should redirected or noindex URLs appear inside sitemap.xml?',
        answer:
          'No. Including 301 redirects, 404s, or noindex pages wastes crawl budget and triggers Search Console indexing warnings.',
      },
      {
        question: 'Where should sitemap.xml be referenced so bots find it automatically?',
        answer:
          'Host it at https://yourdomain.com/sitemap.xml and declare its full URL inside a Sitemap: directive at the bottom of robots.txt.',
      },
    ],
  },

  'html-to-css-converter': {
    headerNote:
      'Extract CSS class names, element IDs, and tag selectors from raw HTML markup to scaffold clean, scoped stylesheets in seconds.',
    overviewTitle: 'Generating structured stylesheets directly from HTML markup',
    overviewParagraphs: [
      'When prototyping landing pages or converting raw HTML wireframes into styled modules, listing every class and ID selector by hand is tedious and error-prone. Parsing the HTML tree directly guarantees every class attribute and element ID gets a matching CSS block in structural order.',
      'Scaffolding rules from HTML promotes clean separation between semantic markup and presentation styling. Optional namespace scoping lets you prefix extracted selectors safely inside multi-widget pages or legacy themes without risking global CSS collisions.',
      'Extracting class inventories also exposes inconsistent naming conventions (such as mixing camelCase and kebab-case classes) early during UI component handoffs.',
    ],
    useCasesTitle: 'Common HTML-to-CSS tasks',
    useCases: [
      {
        title: 'Component stylesheet scaffolding',
        detail: 'Generate starter CSS files immediately after writing JSX or semantic HTML structure.',
      },
      {
        title: 'Email & embed theming',
        detail: 'Extract selectors from static HTML snippets so layout rules can be filled out systematically.',
      },
      {
        title: 'Selector inventory audits',
        detail: 'Inspect large HTML templates to spot unused, misspelled, or overly generic class names.',
      },
      {
        title: 'Scoped widget isolation',
        detail: 'Wrap extracted rules under a parent container prefix before embedding markup into another site.',
      },
    ],
    edgeCasesTitle: 'Selector extraction notes',
    edgeCases: [
      'Inline style="..." attributes stay inside HTML elements and are intentionally excluded from external class extraction.',
      'Duplicate class names appearing on multiple elements are deduplicated automatically into a single CSS selector rule.',
      'Verify responsive media queries and hover states separately after filling out base layout declarations.',
    ],
    extraFaqs: [
      {
        question: 'Does this extract className attributes from React JSX too?',
        answer:
          'Standard HTML class attributes are extracted cleanly; if pasting JSX, convert className to class or use standard HTML templates first.',
      },
      {
        question: 'Why are ID selectors separated from class selectors?',
        answer:
          'IDs carry higher CSS specificity than classes, so grouping them clearly prevents unexpected cascade overrides.',
      },
    ],
  },

  'svg-to-react': {
    headerNote:
      'Transform raw SVG icon markup into typed React JSX or TSX components with camelCase SVG attributes and reusable props forwarding.',
    overviewTitle: 'Converting raw SVG files into clean React and TypeScript components',
    overviewParagraphs: [
      'Design tools like Figma and Illustrator export raw SVG markup containing kebab-case XML attributes such as stroke-width, fill-rule, and clip-path, along with XML prologs or editor metadata comments that throw React JSX warnings. Converting those attributes into camelCase equivalents (strokeWidth, fillRule, clipPath) produces drop-in React components without manual cleanup.',
      'Typing component props with React.SVGProps<SVGSVGElement> lets parent UI components override size, className, or aria-label dynamically while keeping vector paths crisp at any screen resolution.',
      'Bundling small inline SVG components directly into TypeScript eliminates extra network requests for UI icons and prevents flash-of-missing-icon glitches during dark-mode theme toggles.',
    ],
    useCasesTitle: 'Why teams convert SVGs to React components',
    useCases: [
      {
        title: 'Icon library standardization',
        detail: 'Turn exported Figma brand marks and UI icons into tree-shakeable React TSX modules.',
      },
      {
        title: 'Dynamic color theming',
        detail: 'Replace hardcoded hex fills with currentColor so Tailwind text utilities theme icons in light and dark mode.',
      },
      {
        title: 'Next.js SSR hydration safety',
        detail: 'Remove xmlns:xlink and invalid XML namespaces that trigger console hydration mismatches.',
      },
      {
        title: 'Accessible inline vectors',
        detail: 'Pass aria-hidden or role="img" directly through spread props without duplicating markup.',
      },
    ],
    edgeCasesTitle: 'SVG component conversion caveats',
    edgeCases: [
      'Hardcoded width and height attributes on root <svg> tags can be overridden via {...props} or replaced with className sizing.',
      'Embedded <style> tags inside complex SVGs should be inspected so class selectors do not collide across icons.',
      'Keep viewBox intact on all icons so scaling via CSS classes preserves original proportions.',
    ],
    extraFaqs: [
      {
        question: 'Should I use inline SVG React components or <img> tags for large illustrations?',
        answer:
          'Use inline React SVG components for small UI icons (under ~3 KB) that need currentColor theming, and serve large multi-path hero artwork via optimized <img> files.',
      },
      {
        question: 'Why does React warn about stroke-width on pasted SVGs?',
        answer:
          'JSX compiles to JavaScript properties rather than raw HTML attributes, so hyphenated SVG attributes must be written in camelCase (strokeWidth).',
      },
    ],
  },

  'sql-to-prisma': {
    headerNote:
      'Parse SQL CREATE TABLE DDL statements into Prisma schema models complete with field types, @id, @unique, defaults, and foreign-key @relation blocks.',
    overviewTitle: 'Migrating relational SQL DDL into Prisma schema models',
    overviewParagraphs: [
      'Adopting Prisma ORM on an existing PostgreSQL or MySQL database starts with translating SQL table definitions—columns, primary keys, defaults like gen_random_uuid() or NOW(), and foreign-key constraints—into declarative schema.prisma models. Converting DDL locally provides clean starter models you can review and commit without exposing production database credentials.',
      'Mapping SQL types accurately (VARCHAR/TEXT to String, BIGINT to BigInt, TIMESTAMPTZ to DateTime, JSONB to Json) and aligning PascalCase model names with snake_case @@map table annotations keeps existing SQL table names intact while giving application code clean TypeScript types.',
      'Once converted into Prisma schema models, running prisma generate builds fully typed database query clients alongside optional migration history baselines.',
    ],
    useCasesTitle: 'Database schema conversion scenarios',
    useCases: [
      {
        title: 'Legacy SQL to Prisma onboarding',
        detail: 'Convert exported pg_dump or MySQL schema files into structured Prisma models quickly.',
      },
      {
        title: 'Migration prototype reviews',
        detail: 'Draft relational tables in standard SQL DDL and preview equivalent Prisma model attributes.',
      },
      {
        title: 'Multi-table relation mapping',
        detail: 'Translate REFERENCES clauses into explicit @relation(fields: [...], references: [...]) links.',
      },
      {
        title: 'Type-safe backend scaffolding',
        detail: 'Pair generated Prisma models with strict TypeScript API handlers and DTOs.',
      },
    ],
    edgeCasesTitle: 'SQL-to-Prisma mapping reminders',
    edgeCases: [
      'SQL composite primary keys map to model-level @@id([colA, colB]) rather than field-level @id.',
      'Custom PostgreSQL ENUM types should be declared separately as Prisma enum blocks before referencing them in models.',
      'Verify nullable columns without NOT NULL map to optional Prisma fields (Type?).',
    ],
    extraFaqs: [
      {
        question: 'Does Prisma require renaming existing snake_case SQL tables?',
        answer:
          'No. You can keep idiomatic PascalCase model names in TypeScript while mapping exact table and column names via @@map("table_name") and @map("col_name").',
      },
      {
        question: 'How are PostgreSQL UUID primary keys represented in Prisma?',
        answer:
          'A UUID primary key typically maps to id String @id @default(uuid()) or @default(dbgenerated("gen_random_uuid()")) @db.Uuid.',
      },
    ],
  },

  'json-formatter': {
    headerNote:
      'Format, minify, and validate JSON payloads against RFC 8259 with exact line and column indicators when trailing commas or syntax errors occur.',
    overviewTitle: 'Strict JSON formatting and syntax validation in the browser',
    overviewParagraphs: [
      'API responses, webhook logs, and configuration blobs frequently arrive compressed onto a single unreadable line—or fail to parse due to a stray trailing comma, unquoted property key, or smart quote copied from chat software. Formatting JSON with consistent 2-space or 4-space indentation exposes nested structure clearly, while minifying strips whitespace for compact wire payloads.',
      'RFC 8259 strictly disallows comments, single-quoted strings, and trailing commas after the final array or object element. Locating the exact line and character position of a parse failure saves minutes of manual bracket hunting in multi-hundred-line payloads.',
      'Running formatting locally in the browser keeps private API keys, customer records, and staging responses off third-party logging servers.',
    ],
    useCasesTitle: 'Daily JSON formatting & validation tasks',
    useCases: [
      {
        title: 'API response inspection',
        detail: 'Prettify compact curl or network-tab JSON logs to inspect deeply nested arrays and error objects.',
      },
      {
        title: 'Config syntax verification',
        detail: 'Validate tsconfig, manifest, or webhook test fixtures before committing changes.',
      },
      {
        title: 'Payload size compression',
        detail: 'Minify formatted JSON fixtures into compact single-line strings for environment variables or test fixtures.',
      },
      {
        title: 'Syntax bug isolation',
        detail: 'Catch unescaped newlines, smart quotes, or missing closing braces with pinpoint error feedback.',
      },
    ],
    edgeCasesTitle: 'Common JSON syntax gotchas',
    edgeCases: [
      'JavaScript object literals with unquoted keys or trailing commas are not valid JSON; convert keys to double quotes.',
      'Numbers such as NaN, Infinity, or leading-zero integers like 042 violate RFC 8259.',
      'Large 64-bit integer IDs exceeding Number.MAX_SAFE_INTEGER can lose precision in standard JS parsers if not quoted as strings.',
    ],
    extraFaqs: [
      {
        question: 'Why does JSON reject single quotes around strings or keys?',
        answer:
          'RFC 8259 mandates double quotes (") for all property names and string values; single quotes are valid only in JavaScript or JSON5 extensions.',
      },
      {
        question: 'When should I minify JSON instead of pretty-printing it?',
        answer:
          'Minify JSON when storing structured values inside single-line environment variables, URL tokens, or bandwidth-sensitive HTTP payloads.',
      },
    ],
  },

  'link-extractor': {
    headerNote:
      'Extract anchor links from HTML markup or pages, separate internal from external URLs, and inspect rel attributes such as nofollow, sponsored, and ugc.',
    overviewTitle: 'Auditing internal link flow and external rel attributes',
    overviewParagraphs: [
      'Internal links distribute crawl priority across key site hubs, tools, and guides, while outbound links carry editorial context and trust signals. Parsing every anchor tag on a page helps technical SEOs verify that important routes are reachable with descriptive anchor text instead of generic "click here" labels or broken fragments.',
      'Checking rel attributes on outbound anchors is equally important for compliance and link equity management: editorial citations generally remain plain dofollow links, paid placements require rel="sponsored", user comments should carry rel="ugc", and external target="_blank" tabs benefit from noopener.',
      'Spotting internal anchors still pointing to staging domains, HTTP URLs, or deprecated slugs before deployment prevents Search Console redirect chains and 404 crawl errors.',
    ],
    useCasesTitle: 'How SEOs and developers audit page links',
    useCases: [
      {
        title: 'Orphan & broken link checks',
        detail: 'Pull every href from article HTML or landing pages to verify all internal links point to live canonical URLs.',
      },
      {
        title: 'Affiliate & sponsored compliance',
        detail: 'Confirm commercial outbound links carry proper rel="sponsored" or rel="nofollow" attributes.',
      },
      {
        title: 'Anchor text quality reviews',
        detail: 'Inspect extracted link labels to catch empty image anchors or duplicate generic phrases.',
      },
      {
        title: 'Redirect chain cleanup',
        detail: 'Identify internal links pointing to legacy slugs, query parameters, or HTTP URLs that should use canonical HTTPS.',
      },
    ],
    edgeCasesTitle: 'Link extraction notes',
    edgeCases: [
      'Hash-only links (#pricing) and mailto:/tel: schemes are navigation helpers rather than crawlable HTTP destinations.',
      'Relative paths resolve relative to the target domain you specify in options.',
      'Client-rendered JavaScript menus that build links only after click events do not appear in static HTML source.',
    ],
    extraFaqs: [
      {
        question: 'What is the difference between rel="nofollow" and rel="sponsored"?',
        answer:
          'Google recommends rel="sponsored" specifically for paid advertisements or affiliate placements, while rel="nofollow" works as a general hint not to pass ranking credit.',
      },
      {
        question: 'Should internal links on my own site ever use rel="nofollow"?',
        answer:
          'Generally no—internal crawling and canonicalization should rely on clean site architecture, robots directives, or authentication rather than internal nofollow tags.',
      },
    ],
  },

  'serp-simulator': {
    headerNote:
      'Measure real proportional pixel width (not just character count) for desktop and mobile Google search snippets before publishing titles and descriptions.',
    overviewTitle: 'Why pixel width beats raw character counts in Google SERPs',
    overviewParagraphs: [
      'Search engines render titles and meta descriptions inside fixed pixel containers rather than monospaced character boxes. A 55-character title packed with uppercase letters or wide glyphs like W and M overflows 600px and gets truncated with an ellipsis, while a narrower lowercase title of 65 characters may fit cleanly without clipping.',
      'Simulating both desktop (roughly 600px title / 960px multi-line description) and mobile viewports lets editors test front-loaded keywords, brand separators, and call-to-action phrasing until the snippet reads cleanly without mid-word cutoffs.',
      'Drafting titles and meta descriptions side by side makes it easy to ensure the description reinforces unique search intent rather than repeating the exact headline wording.',
    ],
    useCasesTitle: 'When to preview search snippets',
    useCases: [
      {
        title: 'Title tag rewriting for higher CTR',
        detail: 'Test concise headline variations so primary keywords and value propositions remain visible on mobile.',
      },
      {
        title: 'Preventing brand suffix clipping',
        detail: 'Check whether appending " | Brand Name" pushes key product terms past the 600px truncation boundary.',
      },
      {
        title: 'CMS meta validation',
        detail: 'Review blog and landing page SEO titles and descriptions together before scheduling publication.',
      },
      {
        title: 'Breadcrumb URL readability checks',
        detail: 'Ensure clean, human-readable URL slugs replace noisy query IDs inside the preview breadcrumb.',
      },
    ],
    edgeCasesTitle: 'SERP display realities to keep in mind',
    edgeCases: [
      'Google dynamically rewrites titles when H1 tags, anchor text, or keyword stuffing diverge from user search intent.',
      'Date prefixes on blog snippets consume roughly 70 to 90 pixels from your available meta description width.',
      'Keep key terms within the first 520px to maintain a comfortable safety margin across font rendering updates.',
    ],
    extraFaqs: [
      {
        question: 'Why does a 58-character title sometimes still get truncated in Google?',
        answer:
          'All-caps words or wide characters (W, M, G) exceed the ~600px desktop container even when total character count sits under 60.',
      },
      {
        question: 'Are mobile search snippets narrower or taller than desktop snippets?',
        answer:
          'Mobile snippets wrap titles onto two lines inside a narrower viewport (~560px total budget) and trim descriptions shorter around 120 characters (~680px).',
      },
    ],
  },

  'slug-generator': {
    headerNote:
      'Convert article titles and phrases into clean, lowercase URL slugs and optionally emit 301 redirect rules for Nginx, Vercel, or Next.js.',
    overviewTitle: 'Designing durable, SEO-friendly URL slugs and redirects',
    overviewParagraphs: [
      'Clean URL slugs communicate page topic at a glance, remain easy to copy and share, and avoid brittle percent-encoding issues caused by spaces, punctuation, or uppercase letters. Normalizing accented Unicode characters, collapsing repeated hyphens, and optionally stripping filler stop words keeps URL paths concise and predictable.',
      'Whenever an existing page slug changes, leaving the old URL returning 404 drops accumulated backlinks and Search Console signals. Generating permanent 301 or 308 redirect rules alongside the new slug ensures visitors and crawlers transition smoothly without broken links.',
      'Consistent kebab-case conventions across blog posts, tools, and documentation categories also prevent case-sensitive duplicate URLs across Linux hosts and CDNs.',
    ],
    useCasesTitle: 'URL normalization and redirect workflows',
    useCases: [
      {
        title: 'Blog & CMS slug naming',
        detail: 'Turn long working headlines into crisp 3-to-6 word kebab-case URLs before publishing.',
      },
      {
        title: 'Legacy URL cleanup migrations',
        detail: 'Batch-generate vercel.json or next.config redirects when consolidating duplicate category paths.',
      },
      {
        title: 'Product & docs route keys',
        detail: 'Create collision-free identifiers for documentation sections, anchors, and dynamic routes.',
      },
      {
        title: 'International character transliteration',
        detail: 'Strip diacritics safely into plain ASCII kebab-case slugs without malformed symbols.',
      },
    ],
    edgeCasesTitle: 'URL slug guidelines',
    edgeCases: [
      'Avoid including years or exact counts inside evergreen slugs unless you intend to redirect annually.',
      'Always use hyphens (-) rather than underscores (_); search parsers treat hyphens as word separators.',
      'Never rename an already-indexed URL without pairing it with a permanent 301/308 redirect.',
    ],
    extraFaqs: [
      {
        question: 'Does removing stop words like "and" or "the" help URL slugs?',
        answer:
          'Trimming unnecessary stop words shortens long URLs into cleaner topical keywords, though keeping short prepositions is fine if needed for readability.',
      },
      {
        question: 'What is the difference between 301 and 308 redirects?',
        answer:
          'Both signal permanent moves to search engines; 308 strictly preserves the original HTTP method (such as POST), while 301 is standard for GET page redirects.',
      },
    ],
  },

  'readability-checker': {
    headerNote:
      'Compute Flesch Reading Ease and Flesch-Kincaid Grade Level scores alongside syllable density and average sentence length to sharpen technical writing.',
    overviewTitle: 'Measuring clarity with Flesch-Kincaid readability formulas',
    overviewParagraphs: [
      'Clear technical documentation, landing pages, and articles communicate complex concepts without forcing readers through overly dense, 40-word sentences. The Flesch Reading Ease index applies the standard formula 206.835 - 1.015 * (total words / total sentences) - 84.6 * (total syllables / total words), scoring most accessible web writing between 60 and 75.',
      'Complementing Reading Ease, the Flesch-Kincaid Grade Level translates sentence length and multi-syllable word ratios into an approximate US school grade level (commonly targeting Grade 7 to Grade 10 for broad developer and consumer audiences).',
      'Inspecting average sentence length and complex 3+-syllable word ratios side by side highlights concrete ways to improve flow: splitting stacked subordinate clauses usually raises readability immediately without dumbing down technical terminology.',
    ],
    useCasesTitle: 'Editing workflows improved by readability scoring',
    useCases: [
      {
        title: 'Technical guide editing',
        detail: 'Spot multi-clause paragraphs and split them into crisp, scannable sentences before publishing.',
      },
      {
        title: 'Landing page copy clarity',
        detail: 'Verify product descriptions avoid opaque jargon that hurts conversion and reader comprehension.',
      },
      {
        title: 'Documentation & onboarding docs',
        detail: 'Keep quickstart guides accessible for mixed-experience readers across global teams.',
      },
      {
        title: 'Editorial QA benchmarks',
        detail: 'Track complex 3+-syllable word percentage across multi-author blog drafts consistently.',
      },
    ],
    edgeCasesTitle: 'Interpreting readability metrics accurately',
    edgeCases: [
      'Domain terms like "configuration" or "authentication" naturally raise syllable counts—focus on shorter sentences rather than sacrificing precision.',
      'Flesch formulas measure sentence and word length, not factual accuracy or logical organization.',
      'Very short bullet fragments lacking terminal punctuation can distort average words per sentence; strip code snippets before scoring.',
    ],
    extraFaqs: [
      {
        question: 'What is a healthy Flesch Reading Ease score for SaaS docs or blogs?',
        answer:
          'Scores between 55 and 70 strike a practical balance for developer and business audiences—clear enough to scan quickly while retaining accurate technical terms.',
      },
      {
        question: 'Can Flesch-Kincaid Grade Level drop below 5 for technical copy?',
        answer:
          'Usually only very short conversational sentences score below Grade 5; technical prose naturally clusters between Grade 8 and Grade 11.',
      },
    ],
  },

  'css-to-html': {
    headerNote:
      'Scaffold clean semantic HTML or JSX element trees directly from CSS rulesets, parsing class names, IDs, and combinator nesting into usable templates.',
    overviewTitle: 'Scaffolding HTML and JSX structure from existing CSS selectors',
    overviewParagraphs: [
      'Front-end engineers frequently inherit CSS themes, design tokens, or legacy stylesheets whose corresponding HTML templates are incomplete or buried inside older frameworks. Parsing class, ID, and tag combinators (such as .card > .card-header + .card-body) reconstructs the exact nested DOM hierarchy expected by the stylesheet.',
      'Outputting either plain HTML5 markup (with class) or React-compatible JSX (with className and semantic <header>, <nav>, <main>, and <button> defaults) eliminates repetitive boilerplate typing when rebuilding UI blocks.',
      'Inspecting the reconstructed tree alongside the CSS rules also makes unused or overly deep descendant selectors stand out so you can flatten fragile styling dependencies.',
    ],
    useCasesTitle: 'When CSS-to-HTML scaffolding saves time',
    useCases: [
      {
        title: 'Design system prototyping',
        detail: 'Write layout CSS rules first and immediately generate matching JSX wrapper elements for Storybook.',
      },
      {
        title: 'Legacy CSS reconstruction',
        detail: 'Inspect complex descendant selectors in inherited stylesheets to visualize expected parent-child HTML structure.',
      },
      {
        title: 'Component template creation',
        detail: 'Generate semantic card, hero, or form skeletons pre-wired with matching class names.',
      },
      {
        title: 'Teaching & UI demos',
        detail: 'Create minimal reproducible HTML snippets paired cleanly with CodePen or JSFiddle CSS tests.',
      },
    ],
    edgeCasesTitle: 'CSS parsing assumptions',
    edgeCases: [
      'Pseudo-elements (::before, ::after) and state pseudo-classes (:hover) modify styling rather than adding DOM nodes, so they are stripped during structure scaffolding.',
      'At-rules like @media queries group conditional styles around existing selectors.',
      'Review generated generic container tags and refine <article>, <section>, or <button type="button"> attributes for accessibility.',
    ],
    extraFaqs: [
      {
        question: 'How are child (>) and sibling (+) CSS combinators converted?',
        answer:
          'Child combinators nest child nodes inside the parent wrapper element, whereas adjacent sibling selectors place elements side by side at the same depth.',
      },
      {
        question: 'Can I generate React className syntax instead of HTML class?',
        answer:
          'Yes. Switch the output mode option to JSX in the toolbar to emit React-ready className attributes.',
      },
    ],
  },

  'json-to-csv': {
    headerNote:
      'Flatten nested JSON arrays into RFC 4180 compliant CSV spreadsheets, or parse CSV rows with quoted fields back into structured JSON objects.',
    overviewTitle: 'Flattening nested JSON objects into reliable CSV tables',
    overviewParagraphs: [
      'Moving data between JSON REST APIs and spreadsheet tools like Excel or Google Sheets requires flattening nested objects (for example converting user.address.city into a dotted header column) and collecting a complete union of keys even when optional fields appear on only a few records.',
      'Strictly following RFC 4180 quoting rules ensures embedded commas, double quotes (escaped as ""), and line breaks inside text values never shift columns out of alignment when opened in spreadsheet software or imported into SQL databases.',
      'In reverse CSV-to-JSON mode, converting spreadsheet exports back into typed JSON arrays speeds up database seeding, fixture testing, and bulk API upload prep without writing one-off scripts.',
    ],
    useCasesTitle: 'Data conversion workflows',
    useCases: [
      {
        title: 'API export for business reporting',
        detail: 'Convert paginated JSON analytics or order records into Excel-ready CSV sheets for non-technical stakeholders.',
      },
      {
        title: 'Seed dataset imports',
        detail: 'Transform CSV customer lists or catalog spreadsheets back into clean JSON arrays for API seed scripts.',
      },
      {
        title: 'Log & audit filtering',
        detail: 'Flatten structured JSON logs to compare status codes, timestamps, and metadata in tabular columns.',
      },
      {
        title: 'Database migration prep',
        detail: 'Standardize heterogeneous JSON objects into fixed-column CSV imports cleanly.',
      },
    ],
    edgeCasesTitle: 'CSV & JSON formatting caveats',
    edgeCases: [
      'When converting JSON to CSV, wrap a single JSON object inside [...] if you want a one-row table with headers.',
      'Nested arrays of objects serialize cleanly as JSON strings inside cells rather than spawning variable extra columns.',
      'Watch out for leading zeros in postal codes or IDs when opening exported CSVs in Excel; treat those columns as text.',
    ],
    extraFaqs: [
      {
        question: 'How does the converter handle records with missing optional JSON keys?',
        answer:
          'It scans all rows first to build a union of every dotted key path, inserting empty cells where an optional field is absent.',
      },
      {
        question: 'Are embedded commas and quotes inside CSV fields preserved safely?',
        answer:
          'Yes. Fields containing commas, quotes, or newlines are wrapped in double quotes with internal quotes doubled per RFC 4180.',
      },
    ],
  },

  'js-to-ts': {
    headerNote:
      'Transpile ES6+ JavaScript functions, classes, and exports into typed TypeScript with inferred parameter annotations and object interfaces.',
    overviewTitle: 'Incremental JavaScript to TypeScript migration',
    overviewParagraphs: [
      'Converting an existing JavaScript codebase to TypeScript delivers stronger IDE autocomplete, safer refactoring, and earlier detection of undefined property errors. Inferring types from default parameter values, literal assignments, JSDoc comments, and returned object shapes converts repetitive boilerplate automatically so engineers only need to refine domain edge cases.',
      'Handling async Promise return types, typed object parameter interfaces, and strict mode checks prevents common compilation errors when renaming files from .js to .ts across shared utilities.',
      'Pairing automated starter type generation with strict tsconfig flags gives teams a clean starting point rather than resorting to blanket any annotations.',
    ],
    useCasesTitle: 'Common JS-to-TS upgrade tasks',
    useCases: [
      {
        title: 'Utility library migrations',
        detail: 'Convert helper functions and validation modules into typed TypeScript modules safely.',
      },
      {
        title: 'Strict mode cleanup',
        detail: 'Eliminate implicit any warnings on function arguments when enabling "strict": true in tsconfig.json.',
      },
      {
        title: 'Object shape extraction',
        detail: 'Turn inline JS config objects into reusable named TypeScript interfaces.',
      },
      {
        title: 'API client modernization',
        detail: 'Add Promise return wrappers and request option interfaces to legacy fetch helpers.',
      },
    ],
    edgeCasesTitle: 'Type inference notes',
    edgeCases: [
      'Dynamic runtime mutations (adding properties to an object after initialization) require explicit Record or optional field types.',
      'Verify union types (e.g. string | null) manually where a parameter accepts both values across different call sites.',
      'Always run tsc --noEmit inside your project after pasting converted modules to verify external import types.',
    ],
    extraFaqs: [
      {
        question: 'Should converted functions use unknown instead of any under strict mode?',
        answer:
          'Yes. Using unknown forces explicit runtime type narrowing before calling methods, catching null or malformed input bugs.',
      },
      {
        question: 'Can async JavaScript functions automatically get Promise return types?',
        answer:
          'Yes. Async declarations infer Promise<T> wrappers around their returned value types.',
      },
    ],
  },

  'svg-to-jsx': {
    headerNote:
      'Convert raw SVG assets into production JSX or TypeScript TSX React components with camelCase DOM props, stripped XML noise, and spread props support.',
    overviewTitle: 'Preparing clean SVG markup for React and Next.js JSX',
    overviewParagraphs: [
      'Pasting raw SVG markup from icon packs or design apps directly into JSX triggers compilation and hydration errors because SVG relies on hyphenated XML attributes like stroke-linecap, fill-opacity, and xmlns:xlink that React expects in camelCase (strokeLinecap, fillOpacity). Automated conversion normalizes all SVG attributes, converts inline style strings into React style objects, and exposes clean component props.',
      'Keeping SVGs as small inline TSX components avoids extra HTTP round-trips for UI icons and lets CSS color tokens like text-brand or dark:text-white control icon appearance without duplicating light and dark image assets.',
      'Cleaning unnecessary editor XML prologs and metadata comments keeps client JavaScript bundle footprints compact across icon-heavy dashboards.',
    ],
    useCasesTitle: 'Component vector workflows',
    useCases: [
      {
        title: 'Custom UI icon sets',
        detail: 'Batch-convert downloaded hero icons or custom Figma symbols into clean React components.',
      },
      {
        title: 'Accessible decorative marks',
        detail: 'Add aria-hidden="true" or focusable="false" props cleanly when icons sit inside buttons.',
      },
      {
        title: 'Interactive charts & badges',
        detail: 'Pass dynamic className and onClick handlers straight onto the root <svg> element via {...props}.',
      },
      {
        title: 'Design system maintenance',
        detail: 'Ensure exported vectors follow consistent PascalCase naming and TypeScript prop signatures.',
      },
    ],
    edgeCasesTitle: 'SVG cleanup checklist',
    edgeCases: [
      'Remove hardcoded XML doctypes and editor comments (such as Generator: Adobe Illustrator) before shipping.',
      'Duplicate id="clip0_12" definitions across multiple inline SVGs on one page can break clip-paths; namespace or inline unique IDs.',
      'Preserve the viewBox attribute so Tailwind w-5 h-5 sizing scales paths evenly without cropping.',
    ],
    extraFaqs: [
      {
        question: 'Why did my inline SVG turn solid black after moving into JSX?',
        answer:
          'Check whether Figma exported fill="black" or an inline <style> block; replacing fixed fills with fill="currentColor" inherits Tailwind text color cleanly.',
      },
      {
        question: 'Does JSX output support TypeScript SVGProps annotations?',
        answer:
          'Yes. Enable TypeScript TSX in options to generate typed React.SVGProps<SVGSVGElement> parameter annotations.',
      },
    ],
  },

  'yaml-to-json': {
    headerNote:
      'Convert YAML manifests (including multi-document --- streams) to strict JSON, or translate JSON configs back into clean, indented YAML.',
    overviewTitle: 'Bi-directional YAML and JSON translation for DevOps and APIs',
    overviewParagraphs: [
      'YAML excels at human-readable infrastructure files—GitHub Actions workflows, Kubernetes deployments, Docker Compose specs, and OpenAPI docs—while JSON remains the universal transport format for REST APIs, schema validators, and programmatic scripts. Converting reliably between both formats lets engineers validate deeply nested indentation visually and feed YAML configs into JSON-only tooling.',
      'Strict YAML parsing handles multi-document streams separated by ---, anchors and aliases, quoted vs. unquoted booleans/numbers, and multiline block strings without corrupting types.',
      'Switching back from YAML to structured JSON immediately reveals subtle indentation nesting bugs where a sequence item accidentally landed one level too deep inside a Kubernetes pod spec.',
    ],
    useCasesTitle: 'Infrastructure & config workflows',
    useCases: [
      {
        title: 'CI/CD & Kubernetes debugging',
        detail: 'Convert tricky YAML indentation blocks into JSON to spot misplaced keys or unintended nested arrays immediately.',
      },
      {
        title: 'OpenAPI & Swagger editing',
        detail: 'Switch between compact JSON API specs and readable YAML documentation.',
      },
      {
        title: 'JSON Schema validation',
        detail: 'Export YAML configs as JSON before testing against JSON Schema validators or jq filters.',
      },
      {
        title: 'Config scaffolding',
        detail: 'Turn API JSON responses into clean YAML fixture files for automated test suites.',
      },
    ],
    edgeCasesTitle: 'YAML gotchas to catch early',
    edgeCases: [
      'Unquoted strings like "yes", "on", or "1.0" can be interpreted as booleans or floats in older YAML specs; quote literal strings explicitly.',
      'Tabs are forbidden for YAML indentation—always indent cleanly with 2 or 4 spaces.',
      'Converting YAML back to JSON strips # comments because RFC 8259 JSON has no comment syntax.',
    ],
    extraFaqs: [
      {
        question: 'How are multiple YAML documents separated by --- handled?',
        answer:
          'Multi-document YAML files convert into a JSON array where each element corresponds to one YAML document.',
      },
      {
        question: 'Why did a YAML timestamp or version string change format?',
        answer:
          'Unquoted scalars like 2026-12-20 or 3.10 can be interpreted as Dates or numbers unless quoted explicitly as strings.',
      },
    ],
  },

  'curl-to-code': {
    headerNote:
      'Parse cURL CLI commands—including headers, bearer auth, HTTP methods, and JSON bodies—into ready-to-run JavaScript fetch, Python requests, or Go http snippets.',
    overviewTitle: 'Turning cURL API examples into production client code',
    overviewParagraphs: [
      'API reference pages and Chrome DevTools "Copy as cURL" exports provide reliable command-line reproductions of HTTP requests, complete with Authorization headers, custom Content-Type flags, and JSON data payloads. Translating those flags manually into JavaScript fetch, Python requests, or Go net/http boilerplate introduces subtle quoting and header bugs.',
      'Accurate tokenization handles backslash line continuations, single vs. double-quoted payloads, -X/--request verbs, -u basic auth encoding, and --data-raw JSON bodies so copied DevTools requests run cleanly in scripts and backend services.',
      'Inspecting converted code across three target languages side by side also helps teams maintain consistent HTTP client helpers and integration tests across polyglot microservices.',
    ],
    useCasesTitle: 'Where developers convert cURL snippets',
    useCases: [
      {
        title: 'Browser DevTools replay',
        detail: 'Copy failing XHR/Fetch requests from Chrome DevTools as cURL and convert them directly into Node or Python test scripts.',
      },
      {
        title: 'Quick API prototyping',
        detail: 'Turn curl documentation snippets from Stripe, OpenAI, or Cloudflare into typed application helpers.',
      },
      {
        title: 'Cross-language porting',
        detail: 'Compare equivalent fetch, Python requests, and Go http implementations side by side.',
      },
      {
        title: 'Integration test fixtures',
        detail: 'Scaffold repeatable HTTP calls from one-off terminal debugging sessions.',
      },
    ],
    edgeCasesTitle: 'cURL parsing notes',
    edgeCases: [
      'Always scrub live Authorization Bearer tokens or session cookies before pasting into shared snippets or repos.',
      'Flags such as --compressed or -k (--insecure) affect transport behavior and are omitted or noted in generated client code.',
      'When -d or --data is passed without an explicit -X method, cURL defaults automatically to POST.',
    ],
    extraFaqs: [
      {
        question: 'Does this support multi-line cURL commands with trailing backslashes?',
        answer:
          'Yes. Shell line continuations (\\ followed by a newline) and POSIX-style Chrome DevTools cURL exports are normalized automatically before parsing flags.',
      },
      {
        question: 'How does -u user:password get translated in client code?',
        answer:
          'Basic authentication credentials map cleanly to Base64 Authorization headers in JavaScript/Go or auth tuples in Python requests.',
      },
    ],
  },

  'hash-encoder': {
    headerNote:
      'Compute client-side SHA-256, SHA-512, and SHA-1 digests via native Web Crypto alongside Base64 and URL percent-encoding in one local workbench.',
    overviewTitle: 'Cryptographic checksums vs. reversible web encodings',
    overviewParagraphs: [
      'Developers often confuse one-way cryptographic hashing with reversible encoding. Hash functions like SHA-256 and SHA-512 produce fixed-length digests from arbitrary input using native Web Crypto APIs—useful for verifying file checksums, webhook HMAC inputs, or cache keys—and cannot be reversed back to original text.',
      'Base64 and URL percent-encoding (encodeURIComponent), by contrast, transform text into safe ASCII transport characters without secrecy or key protection, allowing full round-trip decoding anywhere.',
      'Running all digests and encodings locally through crypto.subtle keeps sensitive API tokens, test passwords, and internal URLs inside your browser tab.',
    ],
    useCasesTitle: 'Common hashing and encoding tasks',
    useCases: [
      {
        title: 'Webhook & checksum verification',
        detail: 'Compute deterministic SHA-256 digests to verify payload hashes or Content Security Policy hashes.',
      },
      {
        title: 'Query parameter debugging',
        detail: 'Encode and decode special characters (&, =, spaces, slashes) safely using strict percent-encoding.',
      },
      {
        title: 'Basic Auth header generation',
        detail: 'Convert username:password or API key pairs cleanly into Base64 credentials.',
      },
      {
        title: 'Client-only sensitive checks',
        detail: 'Generate hashes locally via crypto.subtle without sending strings over external networks.',
      },
    ],
    edgeCasesTitle: 'Security & encoding reminders',
    edgeCases: [
      'SHA-1 is retained strictly for legacy checksum compatibility and should never be used for security signatures or password storage.',
      'Never use bare SHA-256 without per-user salts and key stretching (Argon2 or bcrypt) to hash user passwords.',
      'Trailing whitespace or invisible CRLF newlines change cryptographic hashes completely—verify exact trimmed input.',
    ],
    extraFaqs: [
      {
        question: 'Can a SHA-256 hash be decrypted back into the original text?',
        answer:
          'No. SHA-256 is a one-way cryptographic digest function; the same input always yields the same 64-hex-character hash, but it cannot be reversed mathematically.',
      },
      {
        question: 'Why did a newline change my SHA-256 digest?',
        answer:
          'Cryptographic hashes operate on raw UTF-8 bytes, so even a trailing space or LF/CRLF line ending alters the entire output hash.',
      },
    ],
  },

  'json-to-yaml': {
    headerNote:
      'Translate JSON payloads into clean YAML configs or convert single and multi-document YAML streams back into indented JSON in your browser.',
    overviewTitle: 'Clean bidirectional conversion between JSON and YAML',
    overviewParagraphs: [
      'JSON and YAML represent the same hierarchical data structures—objects, arrays, strings, numbers, and booleans—with different readability and tooling trade-offs. Converting API JSON responses into clean 2-space or 4-space indented YAML makes configuration diffs far easier to review in pull requests.',
      'Conversely, converting YAML deployment manifests back to strict JSON allows instant validation inside browser schemas, command-line jq queries, and REST configuration APIs that do not accept YAML natively.',
      'Maintaining strict scalar quoting rules during conversion prevents version strings or postal codes from silently morphing into floating-point numbers or octal values.',
    ],
    useCasesTitle: 'Practical JSON/YAML tasks',
    useCases: [
      {
        title: 'Kubernetes & Helm values prep',
        detail: 'Turn API-generated JSON configuration blocks into clean YAML values files.',
      },
      {
        title: 'GitHub Actions workflow audits',
        detail: 'Convert workflow YAML to JSON to inspect matrix expressions and deep nested steps unambiguously.',
      },
      {
        title: 'API specification conversion',
        detail: 'Switch OpenAPI definitions cleanly between JSON and YAML without losing scalar types.',
      },
      {
        title: 'Mock config generation',
        detail: 'Produce test fixtures in whichever format your test runner expects.',
      },
    ],
    edgeCasesTitle: 'Format compatibility reminders',
    edgeCases: [
      'YAML multi-document files separated by "---" convert into an array of JSON objects.',
      'JSON requires double quotes on all property keys and strips YAML comments during round-trip conversion.',
      'Verify numeric version strings like "3.10" remain quoted in YAML so they are not parsed as the float 3.1.',
    ],
    extraFaqs: [
      {
        question: 'Can I choose 2-space vs. 4-space YAML indentation?',
        answer:
          'Yes. Select 2 or 4 spaces in the toolbar options to match your project Prettier or Kubernetes style rules.',
      },
      {
        question: 'Does auto mode detect whether my input is JSON or YAML?',
        answer:
          'Auto mode checks if the input starts as JSON and converts accordingly, or you can lock direction manually.',
      },
    ],
  },

  'regex-tester': {
    headerNote:
      'Test regular expression patterns live against sample text with global, case-insensitive, multiline flags, numbered capture groups, and replacement previews.',
    overviewTitle: 'Testing patterns, capture groups, and regex edge cases safely',
    overviewParagraphs: [
      'Regular expressions pack dense matching logic into short character sequences, making small mistakes—such as forgetting to escape literal dots, omitting global g flags, or building greedy .* quantifiers—easy to ship into production bugs. Testing patterns interactively against both matching and intentionally invalid lines verifies exact boundaries before deploying validation rules.',
      'Inspecting numbered capture groups ($1, $2) alongside live string substitution output ensures log parsers, router rules, and text sanitizers extract the exact substrings intended.',
      'Validating patterns on realistic edge cases—Unicode text, empty lines, trailing punctuation, and long non-matching strings—helps prevent subtle regressions in input validation and routing rules.',
    ],
    useCasesTitle: 'Common regex testing scenarios',
    useCases: [
      {
        title: 'Log & stack-trace extraction',
        detail: 'Test capture groups against multi-line server logs to isolate timestamps, status codes, and request IDs.',
      },
      {
        title: 'Form & API input patterns',
        detail: 'Validate slug, phone, SKU, or semantic version regexes with negative test strings.',
      },
      {
        title: 'Bulk search-and-replace previews',
        detail: 'Dry-run substitution strings referencing $1 and $2 capture tokens before running IDE refactors.',
      },
      {
        title: 'Flag behavior checks',
        detail: 'Compare single-line vs. multiline (^ and $ matching per line) and case-insensitive (i) behavior immediately.',
      },
    ],
    edgeCasesTitle: 'Regex reliability tips',
    edgeCases: [
      'Nested quantifiers like (a+)+ or ([a-z]+)* can trigger catastrophic backtracking (ReDoS) on non-matching input; prefer linear bounded patterns.',
      'Escape literal regex metacharacters (., ?, +, *, (, ), [, ]) with backslashes when matching URLs or file names.',
      'Note that JavaScript RegExp engines differ slightly from Python re or PCRE on lookbehind limits and named group syntax.',
    ],
    extraFaqs: [
      {
        question: 'Why did my regex only return the first match instead of all lines?',
        answer:
          'Check that the global g flag is enabled; without g, JavaScript RegExp stops after finding the very first match.',
      },
      {
        question: 'When should I use the multiline (m) flag vs. dotAll (s)?',
        answer:
          'Multiline (m) makes ^ and $ match the start and end of each line, whereas dotAll (s) allows . to match newline characters across lines.',
      },
    ],
  },
};

export function getToolGuide(slug: string): ToolGuide | undefined {
  return TOOL_GUIDES[slug];
}
