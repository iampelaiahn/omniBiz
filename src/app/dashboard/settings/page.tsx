import { Settings } from 'lucide-react';

export default function SettingsPage() {
    return (
        <div>
            <div className="flex items-center gap-4 mb-6">
                 <div className="p-3 rounded-md bg-primary/10">
                    <Settings className="w-8 h-8 text-primary" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold font-headline">Settings</h1>
                    <p className="text-muted-foreground">
                        Manage your account, businesses, and platform settings.
                    </p>
                </div>
            </div>
            <div className="border-2 border-dashed rounded-lg p-20 mt-8 flex flex-col items-center justify-center text-center text-muted-foreground">
                <Settings className="w-16 h-16 mb-4" />
                <h2 className="text-xl font-semibold mb-2">Under Construction</h2>
                <p>This section will house all your application and account settings.</p>
            </div>
        </div>
    );
}
