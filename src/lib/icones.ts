export const ETATS: Record<string, string> = {
  oui: '<circle cx="16" cy="16" r="16" fill="#e6f6ef"/><path d="M10 16.6l4 4 8.2-8.8" fill="none" stroke="#08734f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  info: '<circle cx="16" cy="16" r="16" fill="#eceafd"/><path d="M16 14.8v7.4M16 10v.2" fill="none" stroke="#2c1fea" stroke-width="2.6" stroke-linecap="round"/>',
  non: '<circle cx="16" cy="16" r="15" fill="#ffffff" stroke="#a9a6d8" stroke-width="1.6" stroke-dasharray="4 4"/><path d="M11 16h10" stroke="#5d5b8f" stroke-width="2.4" stroke-linecap="round"/>',
};

export const RESEAUX: Record<string, { nom: string; trace: string }> = {
  li: { nom: "LinkedIn", trace: '<path d="M4.6 8.6v10.6M4.6 4.7v.1M10 19.2V8.6m0 4.6c0-2.8 1.7-4.7 4.4-4.7 2.6 0 4 1.7 4 4.6v6.1" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>' },
  x: { nom: "X", trace: '<path d="M4 4l16 16M20 4L4 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' },
  yt: { nom: "YouTube", trace: '<rect x="2.5" y="5" width="19" height="14" rx="4.5" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>' },
  ig: { nom: "Instagram", trace: '<rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="12" r="3.9" fill="none" stroke="currentColor" stroke-width="1.9"/><circle cx="16.8" cy="7.2" r="1.2" fill="currentColor"/>' },
  fb: { nom: "Facebook", trace: '<path d="M13.2 21v-8.2m0 0V8.2c0-2 1.1-3.4 3.6-3.4M9.4 12.4h7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>' },
  tt: { nom: "TikTok", trace: '<path d="M13 4v11.2a3.8 3.8 0 1 1-3.8-3.8M13 4c.3 2.7 2 4.4 4.8 4.6" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>' },
};
