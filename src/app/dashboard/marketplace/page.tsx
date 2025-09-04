import { ShoppingBag } from 'lucide-react';

export default function MarketplacePage() {
    return (
        <div>
            <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-md bg-primary/10">
                    <ShoppingBag className="w-8 h-8 text-primary" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold font-headline">Central Digital Marketplace</h1>
                    <p className="text-muted-foreground">
                        Discover products from all businesses on the OmniBiz platform.
                    </p>
                </div>
            </div>
            <div className="border-2 border-dashed rounded-lg p-20 mt-8 flex flex-col items-center justify-center text-center text-muted-foreground">
                <ShoppingBag className="w-16 h-16 mb-4" />
                <h2 className="text-xl font-semibold mb-2">Coming Soon</h2>
                <p>The OmniBiz Marketplace will allow you to discover and purchase products</p>
                <p>from a community of entrepreneurs, all in one place.</p>
            </div>
        </div>
    );
}
