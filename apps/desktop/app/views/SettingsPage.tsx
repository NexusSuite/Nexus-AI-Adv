import {
  MainLayout,
  SettingsNav,
  Separator
} from '@nexus/ui'

export default function SettingsPage() {
  return (
    <MainLayout
      activePage="settings"
      leftPanelHeader={
        <div className="flex items-center gap-2">
          <span className="font-semibold text-sm text-foreground">Settings</span>
        </div>
      }
      leftPanel={<SettingsNav />}
    >
      <div className="h-full overflow-y-auto p-8 space-y-10 bg-background">
        <section className="space-y-6 max-w-2xl">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold tracking-tight">🧠 Brain Connection</h2>
            <p className="text-sm text-muted-foreground">Configure your local AI engine settings.</p>
          </div>
          <Separator />
          
          <div className="grid gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">Python Path</label>
              <input
                type="text"
                defaultValue="python"
                className="h-9 w-full rounded-md border border-input bg-muted/20 px-3 py-1 text-sm focus:bg-background transition-colors outline-none focus:ring-1 focus:ring-primary/20"
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium">Model Path</label>
              <input
                type="text"
                defaultValue="./models/qwen.gguf"
                className="h-9 w-full rounded-md border border-input bg-muted/20 px-3 py-1 text-sm focus:bg-background transition-colors outline-none focus:ring-1 focus:ring-primary/20"
              />
            </div>
          </div>
        </section>

        <section className="space-y-6 max-w-2xl">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold tracking-tight">🎨 Appearance</h2>
            <p className="text-sm text-muted-foreground">Customize how Nexus AI looks on your screen.</p>
          </div>
          <Separator />
          
          <div className="flex items-center justify-between p-4 rounded-lg border bg-muted/10">
            <div className="space-y-0.5">
              <div className="text-sm font-medium">Dark Mode</div>
              <div className="text-xs text-muted-foreground">Switch between light and dark themes.</div>
            </div>
            <div className="h-6 w-10 bg-primary rounded-full relative cursor-pointer">
              <div className="absolute right-1 top-1 h-4 w-4 bg-white rounded-full" />
            </div>
          </div>
        </section>
      </div>
    </MainLayout>
  )
}
