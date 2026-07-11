import { useEffect, useRef, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft, Download, Check, Loader2, Eye, PencilLine } from 'lucide-react';
import api from '../utils/api';
import PageLoader from '../components/common/PageLoader';
import TemplateSwitcher from '../components/common/TemplateSwitcher';
import ResumePreview from '../components/templates/ResumePreview';
import { exportNodeToPdf } from '../utils/exportPdf';

import PersonalInfoForm from '../components/forms/PersonalInfoForm';
import SummaryForm from '../components/forms/SummaryForm';
import ExperienceForm from '../components/forms/ExperienceForm';
import EducationForm from '../components/forms/EducationForm';
import ProjectsForm from '../components/forms/ProjectsForm';
import CertificationsForm from '../components/forms/CertificationsForm';
import SkillsLanguagesForm from '../components/forms/SkillsLanguagesForm';

const TABS = [
  { id: 'personal', label: 'Personal' },
  { id: 'summary', label: 'Summary' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'certifications', label: 'Certifications' },
];

export default function ResumeBuilder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('personal');
  const [saveState, setSaveState] = useState('saved'); // idle | saving | saved
  const [exporting, setExporting] = useState(false);
  const [mobileView, setMobileView] = useState('edit'); // edit | preview
  const previewRef = useRef(null);
  const saveTimeout = useRef(null);
  const isFirstLoad = useRef(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get(`/resumes/${id}`);
        setResume(data.resume);
      } catch (err) {
        toast.error('Resume not found');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    })();
  }, [id, navigate]);

  const saveResume = useCallback(async (updated) => {
    setSaveState('saving');
    try {
      await api.put(`/resumes/${id}`, updated);
      setSaveState('saved');
    } catch (err) {
      setSaveState('idle');
      toast.error('Could not save changes');
    }
  }, [id]);

  const updateResume = (fields) => {
    setResume((prev) => {
      const next = { ...prev, ...fields };
      if (isFirstLoad.current) {
        isFirstLoad.current = false;
        return next;
      }
      setSaveState('idle');
      clearTimeout(saveTimeout.current);
      saveTimeout.current = setTimeout(() => saveResume(next), 900);
      return next;
    });
  };

  const handleDownload = async () => {
    setExporting(true);
    try {
      await exportNodeToPdf(previewRef.current, `${(resume.title || 'resume').replace(/\s+/g, '_')}.pdf`);
      toast.success('PDF downloaded');
    } catch (err) {
      toast.error('Could not generate PDF');
    } finally {
      setExporting(false);
    }
  };

  if (loading || !resume) return <PageLoader />;

  return (
    <div style={{ background: 'var(--paper)', minHeight: 'calc(100vh - 68px)' }}>
      {/* Top bar */}
      <div style={{ borderBottom: '1px solid var(--line)', background: '#fff', position: 'sticky', top: 68, zIndex: 30 }}>
        <div className="container" style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/dashboard')}><ArrowLeft size={15} /></button>
          <input
            className="input"
            value={resume.title}
            onChange={(e) => updateResume({ title: e.target.value })}
            style={{ maxWidth: 260, fontWeight: 600, border: 'none', background: 'transparent', padding: '6px 8px' }}
          />
          <SaveIndicator state={saveState} />
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 10, alignItems: 'center' }}>
            <button
              className="rf-mobile-toggle btn btn-outline btn-sm"
              style={{ display: 'none' }}
              onClick={() => setMobileView(mobileView === 'edit' ? 'preview' : 'edit')}
            >
              {mobileView === 'edit' ? <><Eye size={14} /> Preview</> : <><PencilLine size={14} /> Edit</>}
            </button>
            <button className="btn btn-primary btn-sm" onClick={handleDownload} disabled={exporting}>
              {exporting ? <Loader2 size={14} className="rf-spin" /> : <Download size={14} />} Download PDF
            </button>
          </div>
        </div>
        <div className="container" style={{ padding: '0 24px 14px' }}>
          <TemplateSwitcher selected={resume.template} onSelect={(template) => updateResume({ template })} />
        </div>
      </div>

      <div className="container rf-builder-grid" style={{ padding: '28px 24px 80px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28 }}>
        {/* Form column */}
        <div className={`rf-edit-col ${mobileView === 'preview' ? 'rf-hide-mobile' : ''}`}>
          <div style={{ display: 'flex', gap: 4, overflowX: 'auto', marginBottom: 20, borderBottom: '1px solid var(--line)' }}>
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '10px 14px', fontSize: 13.5, fontWeight: 600, whiteSpace: 'nowrap',
                  color: activeTab === tab.id ? 'var(--ink)' : 'var(--text-faint)',
                  borderBottom: activeTab === tab.id ? '2px solid var(--slate)' : '2px solid transparent',
                  background: 'none', border: 'none', borderBottomWidth: 2,
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="card" style={{ padding: 24 }}>
            {activeTab === 'personal' && <PersonalInfoForm data={resume.personalInfo} onChange={(personalInfo) => updateResume({ personalInfo })} />}
            {activeTab === 'summary' && <SummaryForm value={resume.summary} onChange={(summary) => updateResume({ summary })} />}
            {activeTab === 'experience' && <ExperienceForm items={resume.experience} onChange={(experience) => updateResume({ experience })} />}
            {activeTab === 'education' && <EducationForm items={resume.education} onChange={(education) => updateResume({ education })} />}
            {activeTab === 'projects' && <ProjectsForm items={resume.projects} onChange={(projects) => updateResume({ projects })} />}
            {activeTab === 'certifications' && <CertificationsForm items={resume.certifications} onChange={(certifications) => updateResume({ certifications })} />}
            {activeTab === 'skills' && (
              <SkillsLanguagesForm
                skills={resume.skills}
                languages={resume.languages}
                onSkillsChange={(skills) => updateResume({ skills })}
                onLanguagesChange={(languages) => updateResume({ languages })}
              />
            )}
          </div>
        </div>

        {/* Preview column */}
        <div className={`rf-preview-col ${mobileView === 'edit' ? 'rf-hide-mobile' : ''}`} style={{ position: 'sticky', top: 200, alignSelf: 'start' }}>
          <div style={{ transform: 'scale(0.82)', transformOrigin: 'top center', marginBottom: -190 }}>
            <ResumePreview ref={previewRef} resume={resume} />
          </div>
        </div>
      </div>

      <style>{`
        .rf-spin { animation: rf-spin 0.8s linear infinite; }
        @keyframes rf-spin { to { transform: rotate(360deg); } }
        @media (max-width: 900px) {
          .rf-builder-grid { grid-template-columns: 1fr !important; }
          .rf-mobile-toggle { display: inline-flex !important; }
          .rf-hide-mobile { display: none !important; }
        }
      `}</style>
    </div>
  );
}

function SaveIndicator({ state }) {
  if (state === 'saving') return <span style={{ fontSize: 12, color: 'var(--text-faint)', display: 'flex', alignItems: 'center', gap: 5 }}><Loader2 size={12} className="rf-spin" /> Saving…</span>;
  if (state === 'saved') return <span style={{ fontSize: 12, color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 5 }}><Check size={12} /> Saved</span>;
  return <span style={{ fontSize: 12, color: 'var(--text-faint)' }}>Unsaved changes</span>;
}
