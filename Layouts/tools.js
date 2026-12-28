module.exports = (props) => {
  const { slugHelper } = props || {};
  function getUnitNavItems(extraItems = []) {
    const h = props.UnitItemsHelper;
    const autoItems = h.buildUnitSlugs(h.UNIT_ALIASES).map((href) => {
      const meta = h.META[h.ALIAS_TO_META_ID(href)];
      return {
        icon: meta?.icon ?? '🔄',
        label: `${meta?.name ?? href}`,
        href, 
      };
    });
    const seen = new Set(autoItems.map((i) => i.href));
    return [...autoItems, ...extraItems.filter((i) => !seen.has(i.href))];
  };
  let unitItems;
  try { unitItems = getUnitNavItems(); } catch {};
  if (!Array.isArray(unitItems)) unitItems = [];
  const Layout = { siteName: "HBHTools", SiteNameConfig: { icon: "🛠️" } };
  const Sidebar = ((LucideIcons) => {
    const returner0 = [
      {
        name: "Calculator",
        items: [
          { icon: '🧮', label: "Calculator", href: 'calculator' },
          { icon: '📊', label: "Marks Calculator", href: 'marks-calculator' },
          { icon: '🔐', label: "CHMOD Calculator", href: 'chmod-calculator', description: `<p>The <strong>CHMOD Calculator</strong> helps you easily set file permissions for Owner, Group, and Public using checkboxes for Read, Write, and Execute permissions. It automatically calculates and shows the numeric (e.g., <code>755</code>) and symbolic (e.g., <code>rwxr-xr-x</code>) permission strings used in Unix/Linux systems. You can then copy the generated <code>chmod</code> command to use in your terminal.</p>` },
          { icon: '🎂', label: "Age Calculator", href: 'age-calculator', createdDate: "2026-09-19" },
        ],
      }, {
        name: "Converter",
        items: [
          { icon: '📏', label: "Math Unit Converter", href: 'math-unit-converter' },
          { icon: '📐', label: "Inch System Converter", href: 'inch-system-converter' },
          { icon: '📏', label: "Meter System Converter", href: 'meter-system-converter' },
          { icon: '🔄', label: "Inch<->Meter System Converter", href: 'inch-meter-system-converter' },
          { icon: '💾', label: "Memory Unit Converter", href: 'memory-unit-converter' },
          { icon: '⏱️', label: "Time Unit Converter", href: 'time-unit-converter' },
          { icon: '🎨', label: "Color Converter", href: 'color-converter', createdDate: "2026-09-19" },
          { icon: '🕐', label: "Timestamp Converter", href: 'timestamp-converter', createdDate: "2026-09-19" },
        ],
      }, {
        name: "Generator",
        items: [
          { icon: '📝', label: "Lorem Generator", href: 'lorem-generator' },
          { icon: '🤖', label: "Text to Image Generator", href: 'text-to-image' },
          { icon: '🔳', label: "QR Code Generator", href: 'qr-code-generator', createdDate: "2026-09-19" },
        ],
      }, {
        name: "Crypto",
        items: [
          { icon: '🎟️', label: "Token Generator", href: 'token-generator' },
          { icon: '🔑', label: "Password Generator", href: 'password-generator' },
          { icon: '#️⃣', label: "Hash Text Generator", href: 'hash-text-generator' },
          { icon: '🔐', label: "Password Strength Checker", href: 'password-strength-checker', createdDate: "2026-09-19" },
        ],
      }, {
        name: "Testing",
        items: [
          { icon: '⌨️', label: "KeyBoard Checker", href: 'keyboard-checker' },
          { icon: '🔎', label: "Regex Tester", href: 'regex-tester', createdDate: "2026-09-19" },
        ],
      }, {
        name: "CSSTools",
        items: [
          { icon: '🎨', label: "CSS Color Generator", href: 'css-color-generator' },
          { icon: '🌈', label: "Random CSS Color Generator", href: 'random-css-color-generator' },
        ],
      }, {
        name: "Timer",
        items: [
          { icon: '⏳', label: "Countdown Timer", href: 'countdown-timer', createdDate: "2026-09-19" },
          { icon: '⏱️', label: "Stopwatch", href: 'stopwatch', createdDate: "2026-09-19" },
        ],
      }, {
        name: "ImageTools",
        items: [
          { icon: '🖼️', label: "Image Compressor", href: 'image-compressor', createdDate: "2026-09-19" },
          { icon: '📄', label: "Image to PDF", href: 'image-to-pdf', createdDate: "2026-09-19" },
        ],
      }, {
        name: "PDFTools",
        items: [
          { icon: '🗜️', label: "PDF Compressor", href: 'pdf-compressor', createdDate: "2026-09-19" },
          { icon: '📑', label: "PDF Merger", href: 'pdf-merger', createdDate: "2026-09-19" },
        ],
      }, {
        name: "DeveloperTools",
        items: [
          { icon: '🧾', label: "JSON Formatter", href: 'json-formatter', createdDate: "2026-09-19" },
          { icon: '📊', label: "Table Generator", href: 'table-generator', createdDate: "2026-09-19" },
          { icon: '📝', label: "Markdown Previewer", href: 'markdown-previewer', createdDate: "2026-09-19" },
        ],
      },
    ];
    const returner1 = [
      {
        name: "Created",
        items: [
          { icon: LucideIcons.Calculator, label: "Calculator", href: '/calculator' },
          { icon: LucideIcons.Shuffle, label: "Unit Converter", href: '/unit-converter' },
          { icon: LucideIcons.Ruler, label: "Inch System Converter", href: '/inch-system-converter' },
          { icon: LucideIcons.Ruler, label: "Meter System Converter", href: '/meter-system-converter' },
          { icon: LucideIcons.Ruler, label: "Inch<->Meter System Converter", href: '/inch-meter-system-converter' },
          { icon: LucideIcons.Database, label: "Memory Converter", href: '/memory-converter' },
          { icon: LucideIcons.Clock, label: "Time Converter", href: '/time-converter' },
          { icon: LucideIcons.Lock, label: "CHMOD Generator", href: 'chmod-generator', description: `<p>The <strong>CHMOD Calculator</strong> helps you easily set file permissions for Owner, Group, and Public using checkboxes for Read, Write, and Execute permissions. It automatically calculates and shows the numeric (e.g., <code>755</code>) and symbolic (e.g., <code>rwxr-xr-x</code>) permission strings used in Unix/Linux systems. You can then copy the generated <code>chmod</code> command to use in your terminal.</p>` },
          { icon: LucideIcons.Text, label: "Lorem Generator", href: 'lorem-generator' },
        ],
      },
      {
        name: "Converter",
        items: [
          { icon: LucideIcons.Replace, label: "Base64" },
          { icon: LucideIcons.Replace, label: "Hex" },
          { icon: LucideIcons.Binary, label: "Binary" },
          { icon: LucideIcons.Hash, label: "Decimal" },
          { icon: LucideIcons.Hash, label: "Octal" },
          { icon: LucideIcons.Type, label: "Roman Numerals" },
        ],
      },
      {
        name: "Crypto",
        items: [
          { icon: LucideIcons.KeyRound, label: "Hash" },
          { icon: LucideIcons.Link, label: "Base64" },
          { icon: LucideIcons.Hash, label: "Hex" },
          { icon: LucideIcons.Fingerprint, label: "MD5" },
          { icon: LucideIcons.Fingerprint, label: "SHA1" },
          { icon: LucideIcons.Fingerprint, label: "SHA256" },
          { icon: LucideIcons.Fingerprint, label: "SHA512" },
        ],
      },
      {
        name: "WEB",
        items: [
          { icon: LucideIcons.Globe, label: "URL Encoder/Decoder" },
          { icon: LucideIcons.Code, label: "HTML Encoder/Decoder" },
          { icon: LucideIcons.Braces, label: "CSS Encoder/Decoder" },
          { icon: LucideIcons.Code, label: "JavaScript Encoder/Decoder" },
        ],
      },
      {
        name: "Images & Videos",
        slug: "Images_Videos",
        items: [
          { icon: LucideIcons.Image, label: "Image Resizer" },
          { icon: LucideIcons.ImagePlus, label: "Image Converter" },
          { icon: LucideIcons.Video, label: "Video Converter" },
        ],
      },
      {
        name: "Development",
        items: [
          { icon: LucideIcons.Code, label: "Code Formatter" },
          { icon: LucideIcons.AlignHorizontalJustifyCenter, label: "Code Beautifier" },
          { icon: LucideIcons.Crop, label: "Code Minifier" },
        ],
      },
      {
        name: "Network",
        items: [
          { icon: LucideIcons.Globe, label: "IP Address Lookup" },
          { icon: LucideIcons.ServerCog, label: "DNS Lookup" },
          { icon: LucideIcons.Activity, label: "Ping" },
          { icon: LucideIcons.Navigation, label: "Traceroute" },
        ],
      },
      {
        name: "Math",
        items: [
          { icon: LucideIcons.Calculator, label: "Calculator" },
          { icon: LucideIcons.Sigma, label: "Unit Converter" },
          { icon: LucideIcons.DollarSign, label: "Currency Converter" },
        ],
      },
      {
        name: "Measurement",
        items: [
          { icon: LucideIcons.Ruler, label: "Length Converter" },
          { icon: LucideIcons.Weight, label: "Weight Converter" },
          { icon: LucideIcons.Thermometer, label: "Temperature Converter" },
        ],
      },
      {
        name: "Data",
        items: [
          { icon: LucideIcons.FileText, label: "JSON Formatter" },
          { icon: LucideIcons.FileText, label: "XML Formatter" },
          { icon: LucideIcons.FileText, label: "CSV Formatter" },
          { icon: LucideIcons.FileText, label: "YAML Formatter" },
          { icon: LucideIcons.FileText, label: "HTML Formatter" },
          { icon: LucideIcons.FileText, label: "Markdown Formatter" },
          { icon: LucideIcons.FileText, label: "INI Formatter" },
          { icon: LucideIcons.FileText, label: "TOML Formatter" },
          { icon: LucideIcons.FileText, label: "Properties Formatter" },
          { icon: LucideIcons.FileText, label: "Text Formatter" },
          { icon: LucideIcons.TextCursorInput, label: "Text Analyzer" },
          { icon: LucideIcons.ListChecks, label: "Text Comparison" },
        ],
      },
      {
        name: "Text",
        items: [
          { icon: LucideIcons.Text, label: "Text Formatter" },
          { icon: LucideIcons.TextCursorInput, label: "Text Analyzer" },
          { icon: LucideIcons.ListChecks, label: "Text Comparison" },
        ],
      },
      {
        name: "Text to Speech",
        slug: "Text",
        items: [
          { icon: LucideIcons.Mic, label: "Text to Speech" },
          { icon: LucideIcons.Mic, label: "Speech to Text" },
          { icon: LucideIcons.Languages, label: "Language Translator" },
        ],
      },
      {
        slug: "Text",
        name: "Text to Image",
        items: [
          { icon: LucideIcons.Image, label: "Text to Image" },
          { icon: LucideIcons.Image, label: "Image to Text" },
          { icon: LucideIcons.Video, label: "Image to Video" },
        ],
      },
      {
        slug: 'Text',
        name: "Text to Video",
        items: [
          { icon: LucideIcons.Video, label: "Text to Video" },
          { icon: LucideIcons.TextCursorInput, label: "Video to Text" },
          { icon: LucideIcons.Image, label: "Video to Image" },
        ],
      },
      {
        slug: 'Text',
        name: "Text to Audio",
        items: [
          { icon: LucideIcons.Volume2, label: "Text to Audio" },
          { icon: LucideIcons.Volume2, label: "Audio to Text" },
          { icon: LucideIcons.Video, label: "Audio to Video" },
        ],
      },
      {
        slug: 'Text',
        name: "Text to PDF",
        items: [
          { icon: LucideIcons.FileText, label: "Text to PDF" },
          { icon: LucideIcons.FileText, label: "PDF to Text" },
          { icon: LucideIcons.FileText, label: "PDF to Image" },
        ],
      },
    ];
    const returner = [
      {
        items: [
          { icon: '💅', label: "CSS Tools", href: '/?type=CSSTools', full: true, sidebar: false, sitemap: false },
          { icon: '📑', label: "PDF Tools", href: '/?type=PDFTools', full: true, sidebar: false, sitemap: false },
          { icon: '⚖️', label: "Unit Converters", href: '/?type=UnitConverters', full: true, sidebar: false, sitemap: false },
        ],
      },
      {
        name: "Calculator", icon: '🧮',
        items: [
          { icon: '🧮', label: "Calculator", href: 'calculator' },
          { icon: '📊', label: "Marks Calculator", href: 'marks-calculator' },
          { icon: '🔐', label: "CHMOD Calculator", href: 'chmod-calculator', description: `<p>The <strong>CHMOD Calculator</strong> helps you easily set file permissions for Owner, Group, and Public using checkboxes for Read, Write, and Execute permissions. It automatically calculates and shows the numeric (e.g., <code>755</code>) and symbolic (e.g., <code>rwxr-xr-x</code>) permission strings used in Unix/Linux systems. You can then copy the generated <code>chmod</code> command to use in your terminal.</p>` },
          { icon: '🎂', label: "Age Calculator", href: 'age-calculator', createdDate: "2026-09-19" },
          { icon: '📐', label: "Aspect Ratio Calculator", href: 'aspect-ratio-calculator', createdDate: "2026-12-25" },
          { icon: '🔋', label: "Battery Cell Calculator", href: 'battery-cell-calculator', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "BMI Calculator", href: 'bmi-calculator', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Compound Interest Calculator", href: 'compound-interest-calculator', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Loan Calculator", href: 'loan-calculator', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Scientific Calculator", href: 'scientific-calculator', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Tip Calculator", href: 'tip-calculator', createdDate: "2026-12-25" },
        ],
      }, {
        name: "UnitConverters", icon: '⚖️', items: unitItems, subtool: true,
      }, {
        name: "Converter", icon: '🔄',
        items: [
          // { icon: '📏', label: "Math Unit Converter", href: 'math-unit-converter' },
          // { icon: '📐', label: "Inch System Converter", href: 'inch-system-converter' },
          // { icon: '📏', label: "Meter System Converter", href: 'meter-system-converter' },
          // { icon: '🔄', label: "Inch<->Meter System Converter", href: 'inch-meter-system-converter' },
          // { icon: '💾', label: "Memory Unit Converter", href: 'memory-unit-converter' },
          // { icon: '⏱️', label: "Time Unit Converter", href: 'time-unit-converter' },
          { icon: '🎨', label: "Color Converter", href: 'color-converter', createdDate: "2026-09-19" },
          { icon: '🕐', label: "Timestamp Converter", href: 'timestamp-converter', createdDate: "2026-09-19" },
          { icon: '🛠️', label: "Base64 Encoder", href: 'base64-encoder', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Base64 Decoder", href: 'base64-decoder', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Digit To Char", href: 'digit-to-char', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Image Base64 Encoder", href: 'image-base64-encoder', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Image Base64 Decoder", href: 'image-base64-decoder', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Image Format Converter", href: 'image-format-converter', createdDate: "2026-12-25" },
          { icon: '🎬', label: "Image To Video", href: 'image-to-video', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "JSON to CSV", href: 'json2csv', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "CSV to JSON", href: 'csv2json', createdDate: "2026-12-25" },
          { icon: '🔢', label: "Number To Words Converter", href: 'number-to-words-converter', createdDate: "2026-12-25" },
          { icon: '🏛', label: "Roman Numeral Converter", href: 'roman-numeral-converter', createdDate: "2026-12-25" },
          { icon: '🔗', label: "Slug Generator", href: 'slug-generator', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Text Case Converter", href: 'text-case-converter', createdDate: "2026-12-25" },
          { icon: '🔢', label: "Universal Base Converter", href: 'universal-base-converter', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "URL Encoder", href: 'url-encoder', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "URL Decoder", href: 'url-decoder', createdDate: "2026-12-25" },
          { icon: '🎞', label: "Video To GIF", href: 'video-to-gif', createdDate: "2026-12-25" },
          { icon: '🎞', label: "Video To Frames", href: 'video-to-frames', createdDate: "2026-12-25" },
          { icon: '🎞', label: "Frames To Video", href: 'frames-to-video', createdDate: "2026-12-25" },
          { icon: '🎞', label: "Frames To GIF", href: 'frames-to-gif', createdDate: "2026-12-25" },
          { icon: '🎞', label: "GIF To Video", href: 'gif-to-video', createdDate: "2026-12-25" },
          { icon: '🎞', label: "GIF To Frames", href: 'gif-to-frames', createdDate: "2026-12-25" },
        ],
      }, {
        name: "Generator", icon: '🤖',
        items: [
          { icon: '📝', label: "Lorem Generator", href: 'lorem-generator' },
          { icon: '🤖', label: "Text to Image Generator", href: 'text-to-image' },
          { icon: '🔳', label: "QR Code Generator", href: 'qr-code-generator', createdDate: "2026-09-19" },
          { icon: '🛠️', label: "Barcode Generator", href: 'barcode-generator', createdDate: "2026-12-25" },
          { icon: '📝', label: "Changelog Release Notes Composer", href: 'changelog-release-notes-composer', createdDate: "2026-12-25" },
          { icon: '🎨', label: "Color Contrast Generator", href: 'color-contrast-generator', createdDate: "2026-12-25" },
          { icon: '🎲', label: "Dice Roller", href: 'dice-roller', createdDate: "2026-12-25" },
          { icon: '📱', label: "Emoji Keyboard", href: 'emoji-keyboard', createdDate: "2026-12-25" },
          { icon: '😀', label: "Emoji Panel", href: 'emoji-panel', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Invoice Generator", href: 'invoice-generator', createdDate: "2026-12-25" },
          { icon: '🏷', label: "Meta Tag Generator", href: 'meta-tag-generator', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Mind Mapper", href: 'mind-mapper', createdDate: "2026-12-25" },
          { icon: '🔤', label: "Random Character Generator", href: 'random-character-generator', createdDate: "2026-12-25" },
          { icon: '🎲', label: "Random Number Generator", href: 'random-number-generator', createdDate: "2026-12-25" },
          { icon: '📁', label: "Renamer Script Generator", href: 'renamer-script-generator', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Resume Builder", href: 'resume-builder', createdDate: "2026-12-25" },
          { icon: '🤖', label: "Robots.txt Generator", href: 'robots.txt-generator', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Sandbox 2D", href: 'sandbox-2d', createdDate: "2026-12-25" },
          { icon: '🗺', label: "Sitemap Generator", href: 'sitemap-generator', createdDate: "2026-12-25" },
        ],
      }, {
        name: "Crypto", icon: '🔐',
        items: [
          { icon: '🎟️', label: "Token Generator", href: 'token-generator' },
          { icon: '🔑', label: "Password Generator", href: 'password-generator' },
          { icon: '#️⃣', label: "Hash Text Generator", href: 'hash-text-generator' },
          { icon: '🔐', label: "Password Strength Checker", href: 'password-strength-checker', createdDate: "2026-09-19" },
          { icon: '🔐', label: "File Hash Checker", href: 'file-hash-checker', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "JWT Debugger", href: 'jwt-debugger', createdDate: "2026-12-25" },
          { icon: '📡', label: "Morse Code Generator", href: 'morse-code-generator', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "UUID Generator", href: 'uuid-generator', createdDate: "2026-12-25" },
        ],
      }, {
        name: "Testing", icon: '🛠️',
        items: [
          { icon: '⌨️', label: "KeyBoard Checker", href: 'keyboard-checker' },
          { icon: '🔎', label: "Regex Tester", href: 'regex-tester', createdDate: "2026-09-19" },
          { icon: '🔌', label: "API Mock Tester", href: 'api-mock-tester', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Display Tester", href: 'display-tester', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Domain Availability Checker", href: 'domain-availability-checker', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "IP Address Info", href: 'ip-address-info', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Keyboard", href: 'keyboard', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Screen Size Tester", href: 'screen-size-tester', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Touch Screen Tester", href: 'touch-screen-tester', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "User Agent Parser", href: 'user-agent-parser', createdDate: "2026-12-25" },
        ],
      }, {
        name: "CSSTools", icon: '💅',
        items: [
          { icon: '🎨', label: "CSS Color Generator", href: 'css-color-generator' },
          { icon: '🌈', label: "Random CSS Color Generator", href: 'random-css-color-generator' },
          { icon: '🛠️', label: "CSS Formatter", href: 'css-formatter', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "CSS Minifier", href: 'css-minifier', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "CSS Animation Playground", href: 'css-animation-playground', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "CSS Blob Generator", href: 'css-blob-generator', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "CSS Border Radius Generator", href: 'css-border-radius-generator', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "CSS Box Shadow Generator", href: 'css-box-shadow-generator', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "CSS Clip Path Generator", href: 'css-clip-path-generator', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "CSS Display Playground", href: 'css-display-playground', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "CSS Glassmorphism Studio", href: 'css-glassmorphism-studio', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "CSS Gradient Studio", href: 'css-gradient-studio', createdDate: "2026-12-25" },
          { icon: '📈', label: "Cubic Bezier Generator", href: 'cubic-bezier-generator', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Layout Rhythm Tester", href: 'layout-rhythm-tester', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "SVG Optimizer", href: 'svg-optimizer', createdDate: "2026-12-25" },
          { icon: '🕸', label: "SVG Pattern Generator", href: 'svg-pattern-generator', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "SVG Studio", href: 'svg-studio', createdDate: "2026-12-25" },
        ],
      }, {
        name: "Timer", icon: '⏳',
        items: [
          { icon: '⏳', label: "Countdown Timer", href: 'countdown-timer', createdDate: "2026-09-19" },
          { icon: '⏱️', label: "Stopwatch", href: 'stopwatch', createdDate: "2026-09-19" },
          { icon: '🛠️', label: "Cron Expression Builder", href: 'cron-expression-builder', createdDate: "2026-12-25" },
        ],
      }, {
        name: "ImageTools", icon: '🖼️',
        items: [
          { icon: '🖼️', label: "Image Compressor", href: 'image-compressor', createdDate: "2026-09-19" },
          { icon: '📄', label: "Image to PDF", href: 'image-to-pdf', createdDate: "2026-09-19" },
          { icon: '🤖', label: "Android Drawable Icon Generator", href: 'android-drawable-icon-generator', createdDate: "2026-12-25" },
          { icon: '🧩', label: "Collage Image Maker", href: 'collage-image-maker', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Icon Generator", href: 'icon-generator', createdDate: "2026-12-25" },
          { icon: '🖼', label: "Image Resizer", href: 'image-resizer', createdDate: "2026-12-25" },
          { icon: '🖼', label: "Image Cropper", href: 'image-cropper', createdDate: "2026-12-25" },
          { icon: '🖼', label: "Image Filters", href: 'image-filters', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Meme Generator", href: 'meme-generator', createdDate: "2026-12-25" },
          { icon: '🖼', label: "Open Graph Image Generator", href: 'open-graph-image-generator', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Paste Image To Download", href: 'paste-image-to-download', createdDate: "2026-12-25" },
        ],
      }, {
        name: "PDFTools", icon: '📑',
        items: [
          { icon: '🗜️', label: "PDF Compressor", href: 'pdf-compressor', createdDate: "2026-09-19" },
          { icon: '📑', label: "PDF Merger", href: 'pdf-merger', createdDate: "2026-09-19" },
          { icon: '✂', label: "PDF Splitter", href: 'pdf-splitter', createdDate: "2026-12-25" },
          { icon: '🖼', label: "PDF To Images", href: 'pdf-to-images', createdDate: "2026-12-25" },
        ],
      }, {
        name: "DeveloperTools", icon: '🛠️',
        items: [
          { icon: '🧾', label: "JSON Formatter", href: 'json-formatter', createdDate: "2026-09-19" },
          { icon: '📊', label: "Table Generator", href: 'table-generator', createdDate: "2026-09-19" },
          { icon: '📝', label: "Markdown Previewer", href: 'markdown-previewer', createdDate: "2026-09-19" },
          { icon: '🛠️', label: "Barcode Scanner", href: 'barcode-scanner', createdDate: "2026-12-25" },
          { icon: '🗜', label: "Bulk Image Compressor", href: 'bulk-image-compressor', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Code Formatter", href: 'code-formatter', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Code Minifier", href: 'code-minifier', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "JSON Minifier", href: 'json-minifier', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "XML Formatter", href: 'xml-formatter', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "XML Minifier", href: 'xml-minifier', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Color Picker", href: 'color-picker', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "DOM Editor", href: 'dom-editor', createdDate: "2026-12-25" },
          { icon: '⚙', label: "ENV Validator", href: 'env-validator', createdDate: "2026-12-25" },
          { icon: '⚙', label: "JSON Validator", href: 'json-validator', createdDate: "2026-12-25" },
          { icon: '🧪', label: "Glob Path Matcher", href: 'glob-path-matcher', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "JSON Editor", href: 'json-editor', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "JSON Schema Editor", href: 'json-schema-editor', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "JSON Flattener", href: 'json-flattener', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "YAML Editor", href: 'yaml-editor', createdDate: "2026-12-25" },
          { icon: '🧩', label: "JSON Merger", href: 'json-merger', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "JSON To TS Schema", href: 'json-to-ts-schema', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "QR Code Scanner", href: 'qr-code-scanner', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Recursive File Searcher", href: 'recursive-file-searcher', createdDate: "2026-12-25" },
          { icon: '🔎', label: "Regex Multi Search Builder", href: 'regex-multi-search-builder', createdDate: "2026-12-25" },
          { icon: '🗄', label: "SQL Query Builder", href: 'sql-query-builder', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Text Analyzer", href: 'text-analyzer', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Text Cleaner", href: 'text-cleaner', createdDate: "2026-12-25" },
          { icon: '🛠️', label: "Text Diff Checker", href: 'text-diff-checker', createdDate: "2026-12-25" },
          { icon: '🔄', label: "Text Reverser", href: 'text-reverser', createdDate: "2026-12-25" },
          { icon: '🔤', label: "Text Sorter", href: 'text-sorter', createdDate: "2026-12-25" },
          { icon: '🔗', label: "URL Query Builder", href: 'url-query-builder', createdDate: "2026-12-25" },
        ],
      },
    ];
    slugHelper(returner, ((name, label) => {
      return `/tools/?type=${name}&name${label}`;
      // return `/${name}`;
    }));
    return returner;
  });
  const configs = {
    heading: "Welcome to HBHTools", heading2: "Our Tools",
    gridId: "tools-grid", storageName: "hbhtools-favourite", basePath: "/",
    paragraph: "Explore all available tools in one place — simple, fast, and useful.",
  };
  return { Layout, Sidebar, configs };
};
