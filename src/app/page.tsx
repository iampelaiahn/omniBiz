
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Library, Truck, Store, UtensilsCrossed, ArrowRight } from 'lucide-react';
import Image from 'next/image';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center bg-background shadow-sm">
        <Link href="#" className="flex items-center justify-center" prefetch={false}>
          <Library className="h-6 w-6 text-primary" />
          <span className="ml-2 text-xl font-bold font-headline">OmniBiz Manager</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link href="#features" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
            Features
          </Link>
          <Link href="#pricing" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
            Pricing
          </Link>
          <Link href="#contact" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
            Contact
          </Link>
          <Button asChild>
            <Link href="/onboarding">Get Started</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-primary/5">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Unified Business Management for the Modern Entrepreneur
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    OmniBiz is the all-in-one platform to manage your diverse business portfolio, from freight to food trucks, all in one place.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg">
                    <Link href="/onboarding">
                      Start for Free
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="#features">
                      Learn More
                    </Link>
                  </Button>
                </div>
              </div>
              <Image
                src="https://picsum.photos/600/400"
                width="600"
                height="400"
                alt="Hero"
                data-ai-hint="business dashboard"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">One Platform, Endless Possibilities</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  OmniBiz provides the tools you need to streamline operations, gain insights, and grow your businesses, no matter how diverse they are.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              <Card>
                <CardHeader className="items-center">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Truck className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Unified Dashboard</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                  Get a bird's-eye view of all your businesses with a single, powerful dashboard. Track KPIs, sales, and customer data across your entire portfolio.
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="items-center">
                  <div className="p-3 rounded-full bg-primary/10">
                    <Store className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>Business-Specific Modules</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                  From logistics to retail, get specialized tools tailored to the unique needs of each business type you operate.
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="items-center">
                  <div className="p-3 rounded-full bg-primary/10">
                    <UtensilsCrossed className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle>AI-Powered Insights</CardTitle>
                </CardHeader>
                <CardContent className="text-center text-muted-foreground">
                  Leverage the power of AI to analyze your combined business data and receive actionable recommendations for growth and optimization.
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section id="pricing" className="w-full py-12 md:py-24 lg:py-32 bg-primary/5">
           <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
             <div className="space-y-3">
               <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight">
                 Simple, Transparent Pricing
               </h2>
               <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                 Get started for free and scale as you grow. No hidden fees.
               </p>
             </div>
             <div className="mx-auto w-full max-w-sm space-y-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Free Tier</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="text-4xl font-bold">$0<span className="text-lg font-normal text-muted-foreground">/mo</span></div>
                        <p className="text-muted-foreground">Manage up to 5 businesses with all the essential features.</p>
                        <Button asChild className="w-full">
                            <Link href="/onboarding">Get Started</Link>
                        </Button>
                    </CardContent>
                </Card>
             </div>
           </div>
         </section>
      </main>
      <footer id="contact" className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-muted-foreground">&copy; 2024 OmniBiz Manager. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Terms of Service
          </Link>
          <Link href="#" className="text-xs hover:underline underline-offset-4" prefetch={false}>
            Privacy
          </Link>
        </nav>
      </footer>
    </div>
  );
}
