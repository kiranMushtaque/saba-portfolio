import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CvModal({ isOpen, onClose }: CvModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadHtmlCv = () => {
    const { profile, about, experience, portfolio, events, skills, beyondWork, contact } =
      portfolioData;

    const htmlContent = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${profile.name} — Curriculum Vitae</title>
<style>
  body { font-family: Georgia, serif; color: #141416; max-width: 780px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
  h1 { margin: 0 0 4px; font-size: 28px; }
  .meta { font-family: Arial, sans-serif; font-size: 13px; color: #555; margin-bottom: 18px; }
  h2 { font-family: Arial, sans-serif; font-size: 12px; text-transform: uppercase; letter-spacing: 0.14em; color: #9D6F5E; border-bottom: 1px solid #ddd; padding-bottom: 4px; margin-top: 26px; }
  h3 { margin: 14px 0 6px; font-size: 17px; }
  ul { margin: 6px 0 12px; padding-left: 18px; font-family: Arial, sans-serif; font-size: 13px; }
  li { margin-bottom: 4px; }
  p { font-family: Arial, sans-serif; font-size: 13.5px; margin: 8px 0; }
</style>
</head>
<body>
  <h1>${profile.name}</h1>
  <div class="meta">${profile.location} · ${profile.disciplines.join(' · ')}</div>
  <p><strong>${profile.tagline}</strong></p>

  <h2>${about.heading}</h2>
  ${about.paragraphs.map((p) => `<p>${p}</p>`).join('')}

  <h2>${experience.heading}</h2>
  ${experience.items
    .map(
      (exp) => `
    <h3>${exp.title}</h3>
    <ul>${exp.responsibilities.map((r) => `<li>${r}</li>`).join('')}</ul>
  `,
    )
    .join('')}

  <h2>${portfolio.heading}</h2>
  <ul>
    ${portfolio.projects.map((p) => `<li><strong>${p.title}:</strong> ${p.description}</li>`).join('')}
  </ul>

  <h2>${events.heading}</h2>
  <p>${events.roleSummary}</p>
  <p>${events.execution.intro}</p>
  <ul>
    ${events.selectedEvents.map((ev) => `<li>${ev.title}</li>`).join('')}
  </ul>

  <h2>${skills.heading}</h2>
  ${skills.groups
    .map((g) => `<p><strong>${g.title}:</strong> ${g.items.join(', ')}</p>`)
    .join('')}

  <h2>${beyondWork.heading}</h2>
  <p>${beyondWork.items.map((b) => b.title).join(' · ')}</p>

  <h2>${contact.heading}</h2>
  <p>Location: ${contact.location} · Email: ${contact.email || contact.emailLabel} · LinkedIn: ${contact.linkedinUrl || contact.linkedinLabel} · WhatsApp: ${contact.whatsappNumber || contact.whatsappLabel}</p>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Saba-Shah-CV.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const { profile, about, experience, portfolio, events, skills, contact } = portfolioData;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0D]/80 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col border border-[#1C1C1F]/20 bg-[#FAF8F5] text-[#141416] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="no-print flex items-center justify-between gap-4 border-b border-[#1C1C1F]/12 bg-[#F3ECE4] px-6 py-4">
          <div>
            <h3 id="cv-modal-title" className="font-serif text-xl font-semibold">
              Curriculum Vitae — {profile.name}
            </h3>
            <p className="text-xs text-[#5D5751]">
              Compiled directly from portfolio details
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 border border-[#1C1C1F]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#141416] transition-colors duration-150 hover:border-[#9D6F5E] hover:text-[#9D6F5E]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadHtmlCv}
              className="inline-flex items-center gap-2 bg-[#141416] px-3.5 py-2 text-xs font-semibold text-[#FAF8F5] transition-colors duration-150 hover:bg-[#9D6F5E]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="ml-1 inline-flex h-9 w-9 items-center justify-center border border-[#1C1C1F]/15 text-[#141416] transition-colors duration-150 hover:border-[#141416]"
              aria-label="Close CV preview"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable CV Sheet */}
        <div className="overflow-y-auto px-6 py-7 sm:px-10 sm:py-8">
          <div className="border-b border-[#C69583]/50 pb-5">
            <h1 className="font-serif text-3xl font-semibold text-[#141416]">
              {profile.name}
            </h1>
            <p className="mt-1 text-sm text-[#5D5751]">
              {profile.location} · {profile.disciplines.join(' · ')}
            </p>
            <p className="mt-2 font-serif text-lg italic text-[#9D6F5E]">
              {profile.tagline}
            </p>
          </div>

          <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#2C2A27]">
            <div>
              <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9D6F5E]">
                Profile
              </h4>
              <div className="mt-2 space-y-2">
                {about.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9D6F5E]">
                {experience.heading}
              </h4>
              <div className="mt-3 space-y-4">
                {experience.items.map((exp) => (
                  <div key={exp.id}>
                    <p className="font-semibold text-[#141416]">{exp.title}</p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[13px] text-[#45413C]">
                      {exp.responsibilities.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9D6F5E]">
                Brands &amp; Projects
              </h4>
              <ul className="mt-2 space-y-1.5 text-[13px]">
                {portfolio.projects.map((p) => (
                  <li key={p.id}>
                    <strong className="text-[#141416]">{p.title}:</strong> {p.description}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9D6F5E]">
                Selected Events &amp; Activations
              </h4>
              <p className="mt-1.5 text-[13px] text-[#45413C]">
                {events.selectedEvents.map((e) => e.title).join(' · ')}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold tracking-[0.16em] uppercase text-[#9D6F5E]">
                Skills &amp; Expertise
              </h4>
              <div className="mt-2 space-y-1.5 text-[13px]">
                {skills.groups.map((g) => (
                  <p key={g.id}>
                    <strong className="text-[#141416]">{g.title}:</strong>{' '}
                    {g.items.join(', ')}
                  </p>
                ))}
              </div>
            </div>

            <div className="border-t border-[#1C1C1F]/10 pt-4 text-xs text-[#5D5751]">
              Location: {contact.location} · Email:{' '}
              {contact.email || contact.emailLabel} · LinkedIn:{' '}
              {contact.linkedinUrl || contact.linkedinLabel} · WhatsApp:{' '}
              {contact.whatsappNumber || contact.whatsappLabel}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
