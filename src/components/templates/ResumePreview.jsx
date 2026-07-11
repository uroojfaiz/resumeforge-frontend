import { forwardRef } from 'react';
import ClassicNavy from './ClassicNavy';
import MinimalSlate from './MinimalSlate';
import ModernSidebar from './ModernSidebar';
import CompactMono from './CompactMono';
import ElegantSerif from './ElegantSerif';
import BankFormal from './BankFormal';

const TEMPLATE_COMPONENTS = {
  'classic-navy': ClassicNavy,
  'minimal-slate': MinimalSlate,
  'modern-sidebar': ModernSidebar,
  'compact-mono': CompactMono,
  'elegant-serif': ElegantSerif,
  'bank-formal': BankFormal,
};

// A4-proportioned preview container (used both for on-screen preview and PDF capture)
const ResumePreview = forwardRef(({ resume }, ref) => {
  const Template = TEMPLATE_COMPONENTS[resume.template] || ClassicNavy;

  return (
    <div
      ref={ref}
      id="resume-preview-capture"
      style={{
        background: '#fff',
        width: '794px', // A4 @ 96dpi
        minHeight: '1123px',
        boxShadow: '0 4px 24px rgba(18,33,59,0.10)',
        margin: '0 auto',
      }}
    >
      <Template resume={resume} />
    </div>
  );
});

ResumePreview.displayName = 'ResumePreview';
export default ResumePreview;
