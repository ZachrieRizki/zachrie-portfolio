/**
 * Crisp SVG Pixel Art & Tech Logo Generator
 * Semua ikon UI, sosial media, dan logo teknologi dibuat inline SVG tajam tanpa aset eksternal.
 */

window.PIXEL_ART = (function () {
  function brandLogo() {
    return `
      <svg viewBox="0 0 12 12" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="1" y="2" width="2" height="2" fill="#34f5c5"/>
        <rect x="3" y="4" width="2" height="2" fill="#34f5c5"/>
        <rect x="1" y="6" width="2" height="2" fill="#34f5c5"/>
        <rect x="6" y="7" width="5" height="2" fill="#ffb84d"/>
      </svg>
    `;
  }

  function themeIcon(isLight) {
    if (isLight) {
      return `
        <svg viewBox="0 0 16 16" width="18" height="18" shape-rendering="crispEdges" aria-hidden="true">
          <rect x="6" y="2" width="4" height="2" fill="currentColor"/>
          <rect x="4" y="4" width="4" height="2" fill="currentColor"/>
          <rect x="3" y="6" width="3" height="4" fill="currentColor"/>
          <rect x="4" y="10" width="4" height="2" fill="currentColor"/>
          <rect x="6" y="12" width="5" height="2" fill="currentColor"/>
          <rect x="10" y="10" width="3" height="2" fill="currentColor"/>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 16 16" width="18" height="18" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="7" y="1" width="2" height="2" fill="#ffb84d"/>
        <rect x="7" y="13" width="2" height="2" fill="#ffb84d"/>
        <rect x="1" y="7" width="2" height="2" fill="#ffb84d"/>
        <rect x="13" y="7" width="2" height="2" fill="#ffb84d"/>
        <rect x="3" y="3" width="2" height="2" fill="#ffb84d"/>
        <rect x="11" y="3" width="2" height="2" fill="#ffb84d"/>
        <rect x="3" y="11" width="2" height="2" fill="#ffb84d"/>
        <rect x="11" y="11" width="2" height="2" fill="#ffb84d"/>
        <rect x="5" y="5" width="6" height="6" fill="#ffb84d"/>
      </svg>
    `;
  }

  function soundIcon(enabled) {
    if (enabled) {
      return `
        <svg viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
          <rect x="2" y="6" width="3" height="4" fill="currentColor"/>
          <rect x="5" y="4" width="2" height="8" fill="currentColor"/>
          <rect x="7" y="2" width="2" height="12" fill="currentColor"/>
          <rect x="11" y="5" width="1" height="6" fill="#34f5c5"/>
          <rect x="13" y="3" width="1" height="10" fill="#34f5c5"/>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="2" y="6" width="3" height="4" fill="currentColor"/>
        <rect x="5" y="4" width="2" height="8" fill="currentColor"/>
        <rect x="7" y="2" width="2" height="12" fill="currentColor"/>
        <rect x="11" y="6" width="1" height="1" fill="#ff5e7e"/>
        <rect x="12" y="7" width="1" height="2" fill="#ff5e7e"/>
        <rect x="13" y="6" width="1" height="1" fill="#ff5e7e"/>
        <rect x="11" y="9" width="1" height="1" fill="#ff5e7e"/>
        <rect x="13" y="9" width="1" height="1" fill="#ff5e7e"/>
      </svg>
    `;
  }

  function menuIcon(open) {
    if (open) {
      return `
        <svg viewBox="0 0 16 16" width="18" height="18" shape-rendering="crispEdges" aria-hidden="true">
          <rect x="3" y="3" width="2" height="2" fill="currentColor"/>
          <rect x="5" y="5" width="2" height="2" fill="currentColor"/>
          <rect x="7" y="7" width="2" height="2" fill="currentColor"/>
          <rect x="9" y="9" width="2" height="2" fill="currentColor"/>
          <rect x="11" y="11" width="2" height="2" fill="currentColor"/>
          <rect x="11" y="3" width="2" height="2" fill="currentColor"/>
          <rect x="9" y="5" width="2" height="2" fill="currentColor"/>
          <rect x="5" y="9" width="2" height="2" fill="currentColor"/>
          <rect x="3" y="11" width="2" height="2" fill="currentColor"/>
        </svg>
      `;
    }
    return `
      <svg viewBox="0 0 16 16" width="18" height="18" shape-rendering="crispEdges" aria-hidden="true">
        <rect x="2" y="3" width="12" height="2" fill="currentColor"/>
        <rect x="2" y="7" width="12" height="2" fill="currentColor"/>
        <rect x="2" y="11" width="12" height="2" fill="currentColor"/>
      </svg>
    `;
  }

  /**
   * Logo-logo teknologi untuk Tech Inventory (1 Card)
   */
  function techLogo(id) {
    const logos = {
      html5: `
        <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
          <path d="M5 3h22l-2 23-9 3-9-3L5 3z" fill="#E34F26"/>
          <path d="M16 5v22l7.2-2.4L24.8 5H16z" fill="#EF652A"/>
          <path d="M16 12h-5.2l-.4-3.5H16V5.5H7.2l1 10.5H16v-4zm0 8.5l-3.6-1-.2-2.5H8.8l.4 5 6.8 2v-3.5z" fill="#EBEBEB"/>
          <path d="M16 12v3.5h3.5l-.3 4-3.2 1V24l6.8-2 .9-10H16zm0-6.5v3h8.4l.3-3H16z" fill="#FFF"/>
        </svg>
      `,
      css3: `
        <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
          <path d="M5 3h22l-2 23-9 3-9-3L5 3z" fill="#1572B6"/>
          <path d="M16 5v22l7.2-2.4L24.8 5H16z" fill="#33A9DC"/>
          <path d="M16 12.2H9.2l.3 3.3H16v-3.3zm0-6.7H8.5l.3 3.3H16V5.5zm0 15.1l-3.5-1-.2-2.4H8.9l.5 5 6.6 2v-3.6z" fill="#EBEBEB"/>
          <path d="M16 12.2v3.3h3.4l-.3 4.1-3.1 1v3.6l6.7-2 1-10H16zm0-6.7v3.3h8.3l.3-3.3H16z" fill="#FFF"/>
        </svg>
      `,
      javascript: `
        <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" fill="#F7DF1E"/>
          <path d="M17.2 22.8c.6 1 1.4 1.8 2.8 1.8 1.2 0 1.9-.6 1.9-1.4 0-1-.8-1.3-2.1-1.9l-.7-.3c-2.1-.9-3.5-2-3.5-4.3 0-2.1 1.6-3.8 4.2-3.8 1.8 0 3.1.6 4.1 2.3l-2.2 1.4c-.5-.9-1-1.2-1.9-1.2-.8 0-1.4.5-1.4 1.2 0 .9.5 1.2 1.8 1.8l.7.3c2.5 1.1 3.9 2.1 3.9 4.5 0 2.6-2 4-4.7 4-2.6 0-4.3-1.3-5.2-2.9l2.3-1.5zm-9 .2c.4.8.9 1.5 1.9 1.5 1 0 1.6-.4 1.6-1.9v-9.6h2.9v9.7c0 3-1.7 4.4-4.3 4.4-2.3 0-3.7-1.2-4.4-2.6l2.3-1.5z" fill="#171717"/>
        </svg>
      `,
      typescript: `
        <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" fill="#3178C6"/>
          <path d="M7.5 14h9.5v2.4h-3.3V26h-2.9v-9.6H7.5V14zm10.4 9.2c.8.6 1.9 1 3.1 1 1.3 0 2-.5 2-1.3 0-.8-.6-1.2-2.1-1.7-2.2-.8-3.4-1.8-3.4-3.7 0-2.1 1.8-3.7 4.5-3.7 1.4 0 2.5.3 3.3.8l-.8 2.3c-.6-.4-1.4-.7-2.5-.7-1.2 0-1.8.5-1.8 1.1 0 .8.7 1.1 2.2 1.7 2.3.8 3.3 1.9 3.3 3.8 0 2.2-1.7 3.9-4.9 3.9-1.5 0-2.9-.4-3.7-1l.8-2.5z" fill="#FFF"/>
        </svg>
      `,
      react: `
        <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
          <circle cx="16" cy="16" r="2.7" fill="#61DAFB"/>
          <g fill="none" stroke="#61DAFB" stroke-width="1.7">
            <ellipse cx="16" cy="16" rx="12" ry="4.7"/>
            <ellipse cx="16" cy="16" rx="12" ry="4.7" transform="rotate(60 16 16)"/>
            <ellipse cx="16" cy="16" rx="12" ry="4.7" transform="rotate(120 16 16)"/>
          </g>
        </svg>
      `,
      nextjs: `
        <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="#111827" stroke="currentColor" stroke-width="1.4"/>
          <path d="M11 22V10h2.2l8.8 12.2" fill="none" stroke="#FFF" stroke-width="2.1" stroke-linecap="square"/>
          <rect x="19.5" y="10" width="2.2" height="8" fill="#FFF"/>
        </svg>
      `,
      tailwind: `
        <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
          <path d="M16 8c-3.7 0-6 1.9-7 5.6 1.4-1.9 3-2.6 4.9-2.1 1.1.3 1.8 1 2.6 1.9 1.4 1.4 3 3 6.5 3 3.7 0 6-1.9 7-5.6-1.4 1.9-3 2.6-4.9 2.1-1.1-.3-1.8-1-2.6-1.9-1.4-1.4-3-3-6.5-3zM9 16.4c-3.7 0-6 1.9-7 5.6 1.4-1.9 3-2.6 4.9-2.1 1.1.3 1.8 1 2.6 1.9 1.4 1.4 3 3 6.5 3 3.7 0 6-1.9 7-5.6-1.4 1.9-3 2.6-4.9 2.1-1.1-.3-1.8-1-2.6-1.9-1.4-1.4-3-3-6.5-3z" fill="#38BDF8"/>
        </svg>
      `,
      nodejs: `
        <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
          <polygon points="16,3 27.5,9.5 27.5,22.5 16,29 4.5,22.5 4.5,9.5" fill="#3C873A"/>
          <path d="M16 9.5l6 3.5v7l-6 3.5-6-3.5v-7l6-3.5z" fill="#68A063"/>
          <text x="16" y="19" text-anchor="middle" font-family="monospace" font-weight="700" font-size="8" fill="#FFF">JS</text>
        </svg>
      `,
      php: `
        <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
          <ellipse cx="16" cy="16" rx="14" ry="8.8" fill="#777BB4" stroke="#B0B3D6" stroke-width="1.3"/>
          <text x="16" y="19.2" text-anchor="middle" font-family="sans-serif" font-weight="800" font-style="italic" font-size="9.5" fill="#FFFFFF">php</text>
        </svg>
      `,
      laravel: `
        <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
          <path d="M4.5 9.2l5.2-3 5.2 3v9.6l4.8-2.8V11l5.2-3 4.6 2.7v6l-4.6 2.7v5.3l-9.9 5.7-5.3-3v-5.7l-5.2-3V9.2z" fill="none" stroke="#FF2D20" stroke-width="2" stroke-linejoin="round"/>
          <path d="M9.7 12.2l5.2-3M9.7 12.2v9.6M9.7 12.2l-5.2-3M19.7 16l5.2 3M24.9 19l4.6-2.7M24.9 19v5.3M14.9 21.8l4.8-2.8M19.7 19v5.4M19.7 24.4l-4.8 2.8" fill="none" stroke="#FF2D20" stroke-width="1.7" stroke-linejoin="round"/>
        </svg>
      `,
      postgresql: `
        <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
          <ellipse cx="16" cy="9" rx="10" ry="4.5" fill="#336791"/>
          <path d="M6 9v6c0 2.5 4.5 4.5 10 4.5s10-2 10-4.5V9" fill="#336791"/>
          <path d="M6 15v7c0 2.5 4.5 4.5 10 4.5s10-2 10-4.5v-7" fill="#2A5478"/>
          <ellipse cx="16" cy="9" rx="10" ry="4.5" fill="#4B86B4"/>
          <path d="M6 15c0 2.5 4.5 4.5 10 4.5s10-2 10-4.5" fill="none" stroke="#9CC2E5" stroke-width="1.2"/>
        </svg>
      `,
      supabase: `
        <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
          <path d="M18.2 28.4c-.7.9-2.2.4-2.2-.8V18h9.7c1.6 0 2.4 1.9 1.4 3.1l-8.9 7.3z" fill="#3ECF8E"/>
          <path d="M13.8 3.6c.7-.9 2.2-.4 2.2.8V14H6.3c-1.6 0-2.4-1.9-1.4-3.1l8.9-7.3z" fill="#249361"/>
        </svg>
      `,
      figma: `
        <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
          <rect x="9" y="3" width="7" height="8.5" rx="3.5" fill="#F24E1E"/>
          <rect x="16" y="3" width="7" height="8.5" rx="3.5" fill="#FF7262"/>
          <rect x="9" y="11.5" width="7" height="8.5" rx="3.5" fill="#A259FF"/>
          <circle cx="19.5" cy="15.8" r="3.7" fill="#1ABCFE"/>
          <path d="M9 24.3c0-2.3 1.8-4.3 4.2-4.3H16v4.3a3.7 3.7 0 1 1-7 0z" fill="#0ACF83"/>
        </svg>
      `,
      git: `
        <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
          <rect x="7" y="7" width="18" height="18" rx="3" transform="rotate(45 16 16)" fill="#F05032"/>
          <circle cx="16" cy="11" r="2.1" fill="#FFF"/>
          <circle cx="16" cy="21" r="2.1" fill="#FFF"/>
          <circle cx="21" cy="16" r="2.1" fill="#FFF"/>
          <path d="M16 11v10M16 11l5 5" stroke="#FFF" stroke-width="2"/>
        </svg>
      `,
      vercel: `
        <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
          <polygon points="16,5 29,26 3,26" fill="currentColor"/>
        </svg>
      `,
      netlify: `
        <svg viewBox="0 0 32 32" width="34" height="34" aria-hidden="true">
          <rect x="7" y="7" width="18" height="18" rx="2" transform="rotate(45 16 16)" fill="#00C7B7"/>
          <path d="M11 20v-8h2.4l4.6 5.2V12H20v8h-2.4L13 14.8V20h-2z" fill="#0E1E25"/>
        </svg>
      `
    };

    return logos[id] || brandLogo();
  }

  function socialIcon(type) {
    if (type === "github") {
      return `
        <svg viewBox="0 0 16 16" width="22" height="22" shape-rendering="crispEdges" aria-hidden="true">
          <rect x="4" y="2" width="8" height="2" fill="currentColor"/>
          <rect x="3" y="4" width="10" height="6" fill="currentColor"/>
          <rect x="5" y="6" width="2" height="2" fill="var(--bg)"/>
          <rect x="9" y="6" width="2" height="2" fill="var(--bg)"/>
          <rect x="4" y="10" width="8" height="2" fill="currentColor"/>
          <rect x="5" y="12" width="2" height="2" fill="currentColor"/>
          <rect x="9" y="12" width="2" height="2" fill="currentColor"/>
        </svg>
      `;
    }
    if (type === "instagram") {
      return `
        <svg viewBox="0 0 16 16" width="22" height="22" shape-rendering="crispEdges" aria-hidden="true">
          <rect x="2" y="2" width="12" height="12" fill="#ff5e7e"/>
          <rect x="4" y="4" width="8" height="8" fill="var(--surface)"/>
          <rect x="6" y="6" width="4" height="4" fill="#ffb84d"/>
          <rect x="10" y="4" width="2" height="2" fill="#ff5e7e"/>
        </svg>
      `;
    }
    if (type === "whatsapp") {
      return `
        <svg viewBox="0 0 16 16" width="22" height="22" shape-rendering="crispEdges" aria-hidden="true">
          <rect x="3" y="2" width="10" height="2" fill="#34f5c5"/>
          <rect x="2" y="4" width="12" height="8" fill="#34f5c5"/>
          <rect x="4" y="12" width="9" height="2" fill="#34f5c5"/>
          <rect x="2" y="12" width="2" height="2" fill="#34f5c5"/>
          <rect x="5" y="5" width="2" height="2" fill="#071b16"/>
          <rect x="6" y="7" width="2" height="2" fill="#071b16"/>
          <rect x="8" y="9" width="3" height="2" fill="#071b16"/>
        </svg>
      `;
    }
    return brandLogo();
  }

  return {
    brandLogo,
    themeIcon,
    soundIcon,
    menuIcon,
    techLogo,
    socialIcon
  };
})();
