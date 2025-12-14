interface HeaderProps {
  onNewDesign: () => void
  onLoadDesign: () => void
}

export function Header({ onNewDesign, onLoadDesign }: HeaderProps) {
  return (
    <header className="bg-slate-900 border-b border-slate-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg"></div>
          <h1 className="text-2xl font-bold text-white">Formify</h1>
          <span className="text-sm text-slate-400">Parametric Design Platform</span>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onNewDesign}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
          >
            New Design
          </button>
          <button
            onClick={onLoadDesign}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-colors"
          >
            Load Design
          </button>
        </div>
      </div>
    </header>
  )
}
