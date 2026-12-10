import { useEffect, type ChangeEvent } from 'react';
import { RotateCcw, Upload, X } from 'lucide-react';
import { usePortfolioData } from '../context/PortfolioOverridesContext';

interface CustomizeStudioDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

function readImageFile(
  file: File,
  onLoad: (compressedDataUrl: string) => void,
) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 900;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        onLoad(canvas.toDataURL('image/jpeg', 0.84));
      } else if (typeof reader.result === 'string') {
        onLoad(reader.result);
      }
    };
    if (typeof reader.result === 'string') {
      img.src = reader.result;
    }
  };
  reader.readAsDataURL(file);
}

export default function CustomizeStudioDrawer({
  isOpen,
  onClose,
}: CustomizeStudioDrawerProps) {
  const {
    overrides,
    updateOverrides,
    setProjectImage,
    setEventImage,
    setBeyondImage,
    resetOverrides,
    effectiveData,
  } = usePortfolioData();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleFileInput = (
    e: ChangeEvent<HTMLInputElement>,
    cb: (url: string) => void,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    readImageFile(file, cb);
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#0B0B0D]/75"
      role="dialog"
      aria-modal="true"
      aria-labelledby="studio-drawer-title"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-[#FAF8F5]/12 bg-[#141417] text-[#FAF8F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#FAF8F5]/10 px-6 py-4">
          <div>
            <h3
              id="studio-drawer-title"
              className="font-serif text-xl font-medium text-[#FAF8F5]"
            >
              Customize Photos &amp; Links
            </h3>
            <p className="mt-0.5 text-xs text-[#A8A097]">
              Preview images and contact links locally in this browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center border border-[#FAF8F5]/15 text-[#FAF8F5] transition-colors hover:border-[#C69583] hover:text-[#C69583]"
            aria-label="Close customizer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-7 overflow-y-auto px-6 py-6 text-sm">
          {/* Profile Photo */}
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C69583]">
              Profile Portrait
            </p>
            <div className="mt-3 flex items-center justify-between gap-3 border border-[#FAF8F5]/10 bg-[#0B0B0D] p-3">
              <span className="truncate text-xs text-[#E5DACD]">
                {overrides.profileImage ? 'Custom photo uploaded' : 'Placeholder active'}
              </span>
              <label className="inline-flex cursor-pointer items-center gap-1.5 border border-[#C69583]/60 px-3 py-1.5 text-xs font-medium text-[#C69583] transition-colors hover:bg-[#C69583] hover:text-[#0B0B0D]">
                <Upload className="h-3.5 w-3.5" />
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) =>
                    handleFileInput(e, (url) =>
                      updateOverrides({ profileImage: url }),
                    )
                  }
                />
              </label>
            </div>
          </div>

          {/* Portfolio Brands */}
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C69583]">
              Brand &amp; Project Visuals
            </p>
            <div className="mt-3 space-y-2.5">
              {effectiveData.portfolio.projects.map((project) => (
                <div
                  key={project.id}
                  className="flex items-center justify-between gap-3 border border-[#FAF8F5]/10 bg-[#0B0B0D] p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-[#FAF8F5]">
                      {project.title}
                    </p>
                    <p className="text-[11px] text-[#8D857D]">
                      {overrides.projectImages[project.id]
                        ? 'Custom photo uploaded'
                        : 'Placeholder active'}
                    </p>
                  </div>
                  <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-[#FAF8F5]/20 px-3 py-1.5 text-xs text-[#E5DACD] transition-colors hover:border-[#C69583] hover:text-[#C69583]">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) =>
                        handleFileInput(e, (url) =>
                          setProjectImage(project.id, url),
                        )
                      }
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Event & Brand Activation Photos */}
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C69583]">
              Events &amp; Activations Visuals
            </p>
            <div className="mt-3 space-y-2.5">
              {effectiveData.events.selectedEvents.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between gap-3 border border-[#FAF8F5]/10 bg-[#0B0B0D] p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-[#FAF8F5]">
                      {ev.index}. {ev.title}
                    </p>
                    <p className="text-[11px] text-[#8D857D]">
                      {overrides.eventImages[ev.id]
                        ? 'Custom photo uploaded'
                        : 'Placeholder active'}
                    </p>
                  </div>
                  <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-[#FAF8F5]/20 px-3 py-1.5 text-xs text-[#E5DACD] transition-colors hover:border-[#C69583] hover:text-[#C69583]">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) =>
                        handleFileInput(e, (url) => setEventImage(ev.id, url))
                      }
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Beyond Work Photos */}
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C69583]">
              Beyond Work Visuals
            </p>
            <div className="mt-3 space-y-2.5">
              {effectiveData.beyondWork.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 border border-[#FAF8F5]/10 bg-[#0B0B0D] p-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium text-[#FAF8F5]">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-[#8D857D]">
                      {overrides.beyondImages[item.id]
                        ? 'Custom photo uploaded'
                        : 'Placeholder active'}
                    </p>
                  </div>
                  <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-[#FAF8F5]/20 px-3 py-1.5 text-xs text-[#E5DACD] transition-colors hover:border-[#C69583] hover:text-[#C69583]">
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) =>
                        handleFileInput(e, (url) => setBeyondImage(item.id, url))
                      }
                    />
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#C69583]">
              Contact &amp; Social Links
            </p>

            <div>
              <label
                htmlFor="custom-email"
                className="block text-xs text-[#CFC8C0]"
              >
                Email Address
              </label>
              <input
                id="custom-email"
                type="email"
                value={overrides.email}
                onChange={(e) => updateOverrides({ email: e.target.value })}
                placeholder="name@example.com"
                className="mt-1.5 w-full border border-[#FAF8F5]/15 bg-[#0B0B0D] px-3 py-2 text-xs text-[#FAF8F5] placeholder-[#6F6963] focus:border-[#C69583] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="custom-whatsapp"
                className="block text-xs text-[#CFC8C0]"
              >
                WhatsApp Number
              </label>
              <input
                id="custom-whatsapp"
                type="text"
                value={overrides.whatsappNumber}
                onChange={(e) =>
                  updateOverrides({ whatsappNumber: e.target.value })
                }
                placeholder="+92 300 0000000"
                className="mt-1.5 w-full border border-[#FAF8F5]/15 bg-[#0B0B0D] px-3 py-2 text-xs text-[#FAF8F5] placeholder-[#6F6963] focus:border-[#C69583] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="custom-linkedin"
                className="block text-xs text-[#CFC8C0]"
              >
                LinkedIn Profile URL
              </label>
              <input
                id="custom-linkedin"
                type="url"
                value={overrides.linkedinUrl}
                onChange={(e) =>
                  updateOverrides({ linkedinUrl: e.target.value })
                }
                placeholder="https://linkedin.com/in/..."
                className="mt-1.5 w-full border border-[#FAF8F5]/15 bg-[#0B0B0D] px-3 py-2 text-xs text-[#FAF8F5] placeholder-[#6F6963] focus:border-[#C69583] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#FAF8F5]/10 px-6 py-4">
          <button
            type="button"
            onClick={resetOverrides}
            className="inline-flex items-center gap-1.5 text-xs text-[#A8A097] transition-colors hover:text-[#FAF8F5]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset All</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-[#C69583] px-5 py-2 text-xs font-semibold tracking-wider uppercase text-[#0B0B0D] transition-colors hover:bg-[#DDB6A7]"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  );
}
