
import { HeartPulse } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function LivestockManagementPage() {
    return (
        <div>
            <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-md bg-primary/10">
                    <HeartPulse className="w-8 h-8 text-primary" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold font-headline">Livestock Management</h1>
                    <p className="text-muted-foreground">
                        Manage breeding, health tracking, and sales for your livestock business.
                    </p>
                </div>
            </div>
            <Card className="mt-8">
                <CardContent className="border-2 border-dashed rounded-lg p-20 flex flex-col items-center justify-center text-center text-muted-foreground">
                    <HeartPulse className="w-16 h-16 mb-4" />
                    <h2 className="text-xl font-semibold mb-2">Livestock Management Module</h2>
                    <p>This space is dedicated to managing your livestock operations. Advanced features and business-specific KPIs will be available here soon.</p>
                </CardContent>
            </Card>
        </div>
    );
}
