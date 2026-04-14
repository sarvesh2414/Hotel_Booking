import fs from 'fs';
let content = fs.readFileSync('src/index.css', 'utf8');

content = content.replace(/:root \{[\s\S]*?\/\* ===== RESET ===== \*\//, `:root {
  --primary: #c9a84c;
  --primary-dark: #a8873a;
  --primary-light: #e8c96a;
  --primary-glow: rgba(201, 168, 76, 0.25);

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;
  --radius-xl: 24px;
  --radius-full: 9999px;

  --shadow-sm: 0 2px 8px rgba(0,0,0,0.1);
  --shadow-md: 0 4px 20px rgba(0,0,0,0.15);
  --shadow-lg: 0 8px 40px rgba(0,0,0,0.2);
  --shadow-glow: 0 0 30px rgba(201, 168, 76, 0.15);

  --transition: 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  --font-sans: 'Outfit', sans-serif;
  --font-serif: 'Playfair Display', serif;
  
  --success: #22c55e;
  --error: #ef4444;
  --warning: #f59e0b;
  --info: #3b82f6;
}

:root[data-theme="dark"], :root {
  --bg: #0a0c10;
  --bg-rgb: 10, 12, 16;
  --bg-alt: #0d0f16;
  --surface: #12151c;
  --card: #1a1e28;
  --border: #252a38;
  --hover: #222736;

  --text-primary: #f0f2f8;
  --text-secondary: #9aa0b4;
  --text-muted: #5a6080;

  --overlay-light: rgba(255,255,255,0.06);
  --overlay-light-border: rgba(255,255,255,0.1);
  --overlay-medium: rgba(255,255,255,0.15);
  --overlay-strong: rgba(255,255,255,0.2);
}

:root[data-theme="light"] {
  --bg: #f8fafc;
  --bg-rgb: 248, 250, 252;
  --bg-alt: #f1f5f9;
  --surface: #ffffff;
  --card: #ffffff;
  --border: #e2e8f0;
  --hover: #f1f5f9;

  --text-primary: #0f172a;
  --text-secondary: #475569;
  --text-muted: #94a3b8;

  --overlay-light: rgba(0,0,0,0.04);
  --overlay-light-border: rgba(0,0,0,0.08);
  --overlay-medium: rgba(0,0,0,0.12);
  --overlay-strong: rgba(0,0,0,0.15);
}

/* ===== RESET ===== */`);

content = content.replace(/var\(--dark-(.*?)\)/gi, 'var(--$1)');
content = content.replace(/#0a0c10/gi, 'var(--bg)');
content = content.replace(/#0d0f16/gi, 'var(--bg-alt)');
content = content.replace(/#12151c/gi, 'var(--surface)');
content = content.replace(/#1a1e28/gi, 'var(--card)');
content = content.replace(/#252a38/gi, 'var(--border)');
content = content.replace(/#222736/gi, 'var(--hover)');
content = content.replace(/#f0f2f8/gi, 'var(--text-primary)');
content = content.replace(/#9aa0b4/gi, 'var(--text-secondary)');
content = content.replace(/#5a6080/gi, 'var(--text-muted)');
content = content.replace(/rgba\(10,\s*12,\s*16,(.+?)\)/gi, 'rgba(var(--bg-rgb),$1)');
content = content.replace(/rgba\(255,\s*255,\s*255,\s*0\.0[3-6]\)/gi, 'var(--overlay-light)');
content = content.replace(/rgba\(255,\s*255,\s*255,\s*0\.1[0-2]?\)/gi, 'var(--overlay-light-border)');
content = content.replace(/rgba\(255,\s*255,\s*255,\s*0\.1[56]\)/gi, 'var(--overlay-medium)');
content = content.replace(/rgba\(255,\s*255,\s*255,\s*0\.2\)/gi, 'var(--overlay-strong)');

const fixes = `
/* Light Mode Specific Overrides */
:root[data-theme="light"] .dest-name,
:root[data-theme="light"] .hero-title,
:root[data-theme="light"] .dest-count,
:root[data-theme="light"] .hero-badge {
  color: #ffffff;
}

:root[data-theme="light"] .nav-link {
  color: var(--text-primary);
}

:root[data-theme="light"] .btn-primary {
  color: #ffffff;
}

:root[data-theme="light"] .hero-subtitle {
  color: rgba(255,255,255,0.8);
}
`;

fs.writeFileSync('src/index.css', content + fixes, 'utf8');
console.log("Updated CSS variables");
