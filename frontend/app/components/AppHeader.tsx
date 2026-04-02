export default function AppHeader() {
  return (
    <header className="h-14 flex items-center px-6 bg-[#032147] shadow-md shrink-0">
      <div className="flex items-center gap-3">
        <div className="w-2 h-6 rounded-sm" style={{ background: '#ecad0a' }} />
        <span className="text-white font-bold text-lg tracking-tight">Kanban</span>
        <span className="text-[#209dd7] font-light text-lg">Board</span>
      </div>
    </header>
  )
}
