
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Library } from 'lucide-react';
import Image from 'next/image';

const Logo = () => (
  <div className="flex items-center gap-2">
    <Library className="h-6 w-6 text-black" />
    <span className="text-xl font-bold">OmniBiz</span>
  </div>
);

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl w-full max-w-6xl">
          <header className="px-8 py-4 flex items-center justify-between border-b">
            <Link href="#" prefetch={false}>
              <Logo />
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="#features" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
                Features
              </Link>
              <Link href="#solution" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
                Solution
              </Link>
              <Link href="#resources" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
                Resources
              </Link>
              <Link href="#pricing" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
                Pricing
              </Link>
            </nav>
            <Button asChild className="bg-black text-white hover:bg-black/80 rounded-full">
              <Link href="/onboarding">Book a Demo</Link>
            </Button>
          </header>
          <main className="flex-1">
            <section className="w-full py-16 md:py-24 lg:py-32">
              <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center space-y-4 text-center">
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                    Unified Business Management for the Modern Entrepreneur
                  </h1>
                  <p className="max-w-[700px] text-muted-foreground md:text-xl">
                    OmniBiz provides an all-in-one Point of Sale (POS) and management system to centralize your operations, from sales and inventory to customer data and analytics.
                  </p>
                  <div className="flex flex-col gap-4 min-[400px]:flex-row pt-4">
                    <Button asChild size="lg" className="bg-black text-white hover:bg-black/80 rounded-full">
                      <Link href="/onboarding">
                        Book a Demo
                      </Link>
                    </Button>
                    <Button asChild variant="outline" size="lg" className="rounded-full">
                      <Link href="#">
                        Watch Video
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </section>
            
            <section className="w-full pb-16 md:pb-24 lg:pb-32">
              <div className="container px-4 md:px-6">
                <div className="relative rounded-xl shadow-2xl overflow-hidden">
                    <Image
                        src="https://picsum.photos/1200/675"
                        width="1200"
                        height="675"
                        alt="Dashboard Preview"
                        data-ai-hint="dashboard user interface"
                        className="w-full"
                    />
                </div>
              </div>
            </section>

             <section className="w-full pb-16 md:pb-24">
                <div className="container px-4 md:px-6">
                    <p className="text-center text-sm font-semibold text-muted-foreground mb-6">TRUSTED BY THE WORLD'S BEST COMPANIES</p>
                    <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
                        <span className="text-2xl font-bold text-gray-400">Logoipsum</span>
                        <span className="text-2xl font-bold text-gray-400">LILI</span>
                        <span className="text-2xl font-bold text-gray-400">OGO</span>
                        <span className="text-2xl font-bold text-gray-400">Logoipsum</span>
                        <span className="text-2xl font-bold text-gray-400">LOCO</span>
                    </div>
                </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
