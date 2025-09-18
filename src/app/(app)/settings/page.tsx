import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Settings } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="animate-in fade-in-50">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your application preferences.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>
            Theme settings are now available in the sidebar. More settings coming soon!
          </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex items-center text-muted-foreground">
                <Settings className="mr-2 h-4 w-4" />
                <span>More customization options will be available here in the future.</span>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
