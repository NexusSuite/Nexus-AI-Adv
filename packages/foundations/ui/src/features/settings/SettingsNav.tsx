export function SettingsNav() {
  return (
    <div className="flex flex-col h-full p-2 space-y-1">
      {['General', 'Brain', 'Appearance', 'About'].map((item) => (
        <div
          key={item}
          className="px-3 py-2 rounded-md text-xs font-medium text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground cursor-pointer transition-colors"
        >
          {item}
        </div>
      ))}
    </div>
  )
}
