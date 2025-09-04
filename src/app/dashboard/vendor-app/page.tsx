import { TabletSmartphone } from 'lucide-react';

export default function VendorAppPage() {
    return (
        <div>
            <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-md bg-primary/10">
                    <TabletSmartphone className="w-8 h-8 text-primary" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold font-headline">Vendor App</h1>
                    <p className="text-muted-foreground">
                        A simplified POS interface for your frontline staff.
                    </p>
                </div>
            </div>
            <div className="border-2 border-dashed rounded-lg p-20 mt-8 flex flex-col items-center justify-center text-center text-muted-foreground">
                <TabletSmartphone className="w-16 h-16 mb-4" />
                <h2 className="text-xl font-semibold mb-2">Frontline POS Interface</h2>
                <p>This page represents the cashier/vendor interface.</p>
                <p className="max-w-md">In a production environment, this would be a dedicated, highly optimized application for tablets or mobile devices to ensure fast and reliable sales processing.</p>
            </div>
        </div>
    );
}
