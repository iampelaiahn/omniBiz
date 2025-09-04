import { Share2 } from 'lucide-react';

export default function SocialCommercePage() {
    return (
        <div>
            <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-md bg-primary/10">
                    <Share2 className="w-8 h-8 text-primary" />
                </div>
                <div>
                    <h1 className="text-3xl font-bold font-headline">Social Commerce</h1>
                    <p className="text-muted-foreground">
                        Connect your social shops and manage your product catalog.
                    </p>
                </div>
            </div>
            <div className="border-2 border-dashed rounded-lg p-20 mt-8 flex flex-col items-center justify-center text-center text-muted-foreground">
                <Share2 className="w-16 h-16 mb-4" />
                <h2 className="text-xl font-semibold mb-2">Connect Your Social Shops</h2>
                <p className="max-w-md">Push your digital product catalog to connected Facebook, Instagram, and TikTok Shops with images, descriptions, and prices.</p>
            </div>
        </div>
    );
}
