// Central registry of all available templates.
// `component` keys map to the actual React components (wired in ResumePreview.jsx to avoid circular imports).
export const TEMPLATES = [
  { id: 'classic-navy', name: 'Classic Navy', description: 'Traditional single-column layout with a bold navy header. Safe and ATS-friendly.' },
  { id: 'minimal-slate', name: 'Minimal Slate', description: 'Clean, whitespace-forward layout with understated typography.' },
  { id: 'modern-sidebar', name: 'Modern Sidebar', description: 'Two-column layout with a dark sidebar for contact and skills.' },
  { id: 'compact-mono', name: 'Compact Mono', description: 'Dense, data-first layout with monospace labels — great for technical roles.' },
  { id: 'elegant-serif', name: 'Elegant Serif', description: 'Editorial-style layout with a centered header and serif display type.' },
  { id: 'bank-formal', name: 'Bank Formal', description: 'Conservative, formal layout suited for banking and corporate IT applications.' },
];
