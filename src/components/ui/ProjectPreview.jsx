import { CloudCog, Database, FileText, HeartPulse, ScanEye } from 'lucide-react';

const PREVIEW_THEMES = {
  'ai-doc-processing': {
    Icon: FileText,
    gradient: 'from-indigo-600/20 via-slate-900 to-cyan-500/15',
    badge: 'FastAPI · OCR · Whisper',
    nodes: ['Audio / Docs', 'FastAPI Core', 'JSON / Excel'],
  },
  'chronic-disease-prediction': {
    Icon: HeartPulse,
    gradient: 'from-emerald-600/20 via-slate-900 to-indigo-500/15',
    badge: '98% Accuracy · 0.98 AUC',
    nodes: ['Pandas Prep', 'Random Forest', 'Classifier'],
  },
  'mobile-data-analysis': {
    Icon: Database,
    gradient: 'from-sky-600/20 via-slate-900 to-indigo-600/15',
    badge: 'MySQL · Jupyter · EDA',
    nodes: ['MySQL Queries', 'Python EDA', 'Insights'],
  },
  'hand-keypoint-yolov8': {
    Icon: ScanEye,
    gradient: 'from-violet-600/20 via-slate-900 to-cyan-500/15',
    badge: 'YOLOv8 Pose · OpenCV',
    nodes: ['Custom Dataset', 'YOLOv8 Pose', '21 Landmarks'],
  },
  'cicd-live-server-automation': {
    Icon: CloudCog,
    gradient: 'from-amber-500/20 via-slate-900 to-indigo-600/15',
    badge: 'AWS EventBridge · CI/CD',
    nodes: ['Schedule Rule', 'Server Start/Stop', 'Automation'],
  },
};

export default function ProjectPreview({ project, featured = false }) {
  if (project.screenshot) {
    return (
      <div
        className={`relative aspect-[16/9] w-full overflow-hidden bg-[#0F172A] ${
          featured
            ? 'border-b border-slate-200/80 lg:aspect-auto lg:h-full lg:border-b-0 lg:border-r dark:border-white/[0.08]'
            : 'border-b border-slate-200/80 dark:border-white/[0.08]'
        }`}
      >
        <img
          src={project.screenshot}
          alt={`${project.title} sample interface preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
      </div>
    );
  }

  const preset = PREVIEW_THEMES[project.id] || PREVIEW_THEMES['ai-doc-processing'];
  const Icon = preset.Icon;

  return (
    <div
      className={`relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden border-b border-slate-200/80 bg-gradient-to-br ${preset.gradient} p-5 text-zinc-100 dark:border-zinc-800`}
    >
      {/* Subtle architectural grid */}
      <div aria-hidden="true" className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative flex items-center justify-between">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 backdrop-blur-sm">
          <Icon className="h-4 w-4 text-indigo-300" />
        </span>
        <span className="rounded-md border border-white/10 bg-black/40 px-2.5 py-1 font-mono text-[11px] text-zinc-200 backdrop-blur-sm">
          {preset.badge}
        </span>
      </div>

      {/* Minimal architecture flow indicator */}
      <div className="relative flex items-center gap-1.5 sm:gap-2">
        {preset.nodes.map((node, index) => (
          <div key={node} className="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-2">
            <div className="w-full truncate rounded-lg border border-white/10 bg-black/45 px-2 py-1.5 text-center font-mono text-[10px] text-zinc-200 backdrop-blur-sm sm:text-[11px]">
              {node}
            </div>
            {index < preset.nodes.length - 1 && (
              <span aria-hidden="true" className="text-xs text-zinc-500">
                →
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
