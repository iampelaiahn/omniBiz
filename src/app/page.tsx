
'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import React from 'react';
import { cn } from '@/lib/utils';
import SignUpModal from '@/components/auth/sign-up-modal';
import { LogoWithText } from '@/components/logo';

export default function LandingPage() {
    const plugin = React.useRef(
        Autoplay({ delay: 4000, stopOnInteraction: true })
    )
    const [api, setApi] = React.useState<CarouselApi>()
    const [current, setCurrent] = React.useState(0)
    const [isSignUpOpen, setIsSignUpOpen] = React.useState(false);

    React.useEffect(() => {
        if (!api) {
            return
        }

        setCurrent(api.selectedScrollSnap())

        const onSelect = () => {
            setCurrent(api.selectedScrollSnap())
        }

        api.on("select", onSelect)

        return () => {
            api.off("select", onSelect)
        }
    }, [api])

    const features = [
        {
            title: "Unified Dashboard",
            description: "Get a bird's-eye view of all your businesses with a single, comprehensive dashboard.",
        },
        {
            title: "AI-Powered Insights",
            description: "Leverage artificial intelligence to get actionable insights and recommendations for growth.",
        },
        {
            title: "Social Commerce",
            description: "Connect your social media shops and manage your product catalog across multiple platforms.",
        },
    ]

  return (
    <>
    <SignUpModal open={isSignUpOpen} onOpenChange={setIsSignUpOpen} />
    <div className="flex flex-col min-h-screen bg-background">
      <header className="px-4 lg:px-6 h-16 flex items-center bg-background/80 backdrop-blur-sm sticky top-0 z-50">
        <Link href="#" className="flex items-center justify-center" prefetch={false}>
          <LogoWithText />
        </Link>
        <nav className="ml-auto hidden gap-4 sm:gap-6 lg:flex">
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
        <Button onClick={() => setIsSignUpOpen(true)} className="ml-auto lg:ml-4 rounded-full" variant="secondary">
          Get Started
        </Button>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center text-center space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Unified Business Management for the Modern Entrepreneur
              </h1>
              <p className="max-w-[700px] text-muted-foreground md:text-xl">
                OmniBiz provides an all-in-one Point of Sale (POS) and management system to centralize your operations, from sales and inventory to customer data and analytics.
              </p>
              <div className="flex flex-col gap-4 min-[400px]:flex-row pt-4">
                <Button onClick={() => setIsSignUpOpen(true)} size="lg" className="rounded-full">
                    Register with us
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full">
                  <Link href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank">
                    Watch Video
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
        
        <section className="w-full pb-16 md:pb-24 lg:pb-32">
            <div className="container px-4 md:px-6">
                <Card className="overflow-hidden">
                    <CardContent className="p-0">
                        <Image
                        src="https://picsum.photos/1200/600"
                        width="1200"
                        height="600"
                        alt="Dashboard Preview"
                        data-ai-hint="dashboard user interface"
                        className="w-full h-auto object-cover"
                    />
                    </CardContent>
                </Card>
            </div>
        </section>

        <section id="features" className="w-full py-16 md:py-24 lg:py-32 bg-muted/20">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Everything You Need to Succeed</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  OmniBiz is packed with powerful features to help you manage and grow your businesses, all from one centralized platform.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center space-y-4">
                <ul className="grid gap-6">
                  {features.map((feature, index) => (
                      <li key={feature.title}>
                        <div className={cn("grid gap-1 p-4 rounded-lg transition-colors", current === index ? "bg-primary/10" : "")}>
                          <h3 className="text-xl font-bold">{feature.title}</h3>
                          <p className="text-muted-foreground">
                            {feature.description}
                          </p>
                        </div>
                      </li>
                  ))}
                </ul>
              </div>
               <div className="w-full max-w-2xl mx-auto">
                  <Carousel
                    setApi={setApi}
                    opts={{
                        loop: true,
                    }}
                    plugins={[plugin.current]}
                    className="w-full"
                    onMouseEnter={plugin.current.stop}
                    onMouseLeave={plugin.current.reset}
                    >
                    <CarouselContent>
                        <CarouselItem>
                            <Card>
                                <CardContent className="flex aspect-square items-center justify-center p-0">
                                    <Image
                                        src="https://picsum.photos/800/800?a=1"
                                        width="800"
                                        height="800"
                                        alt="Feature 1"
                                        data-ai-hint="dashboard analytics"
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                </CardContent>
                            </Card>
                        </CarouselItem>
                        <CarouselItem>
                            <Card>
                                <CardContent className="flex aspect-square items-center justify-center p-0">
                                    <Image
                                        src="https://picsum.photos/800/800?a=2"
                                        width="800"
                                        height="800"
                                        alt="Feature 2"
                                        data-ai-hint="mobile app screen"
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                </CardContent>
                            </Card>
                        </CarouselItem>
                        <CarouselItem>
                            <Card>
                                <CardContent className="flex aspect-square items-center justify-center p-0">
                                    <Image
                                        src="https://picsum.photos/800/800?a=3"
                                        width="800"
                                        height="800"
                                        alt="Feature 3"
                                        data-ai-hint="team collaboration"
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                </CardContent>
                            </Card>
                        </CarouselItem>
                        <CarouselItem>
                            <Card>
                                <CardContent className="flex aspect-square items-center justify-center p-0">
                                    <Image
                                        src="https://picsum.photos/800/800?a=4"
                                        width="800"
                                        height="800"
                                        alt="Feature 4"
                                        data-ai-hint="inventory management"
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                </CardContent>
                            </Card>
                        </CarouselItem>
                        <CarouselItem>
                            <Card>
                                <CardContent className="flex aspect-square items-center justify-center p-0">
                                    <Image
                                        src="https://picsum.photos/800/800?a=5"
                                        width="800"
                                        height="800"
                                        alt="Feature 5"
                                        data-ai-hint="customer relationship"
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                </CardContent>
                            </Card>
                        </CarouselItem>
                        <CarouselItem>
                            <Card>
                                <CardContent className="flex aspect-square items-center justify-center p-0">
                                    <Image
                                        src="https://picsum.photos/800/800?a=6"
                                        width="800"
                                        height="800"
                                        alt="Feature 6"
                                        data-ai-hint="financial reports"
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                </CardContent>
                            </Card>
                        </CarouselItem>
                        <CarouselItem>
                            <Card>
                                <CardContent className="flex aspect-square items-center justify-center p-0">
                                    <Image
                                        src="https://picsum.photos/800/800?a=7"
                                        width="800"
                                        height="800"
                                        alt="Feature 7"
                                        data-ai-hint="project management"
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                </CardContent>
                            </Card>
                        </CarouselItem>
                        <CarouselItem>
                            <Card>
                                <CardContent className="flex aspect-square items-center justify-center p-0">
                                    <Image
                                        src="https://picsum.photos/800/800?a=8"
                                        width="800"
                                        height="800"
                                        alt="Feature 8"
                                        data-ai-hint="logistics tracking"
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                </CardContent>
                            </Card>
                        </CarouselItem>
                        <CarouselItem>
                            <Card>
                                <CardContent className="flex aspect-square items-center justify-center p-0">
                                    <Image
                                        src="https://picsum.photos/800/800?a=9"
                                        width="800"
                                        height="800"
                                        alt="Feature 9"
                                        data-ai-hint="e-commerce platform"
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                </CardContent>
                            </Card>
                        </CarouselItem>
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                  </Carousel>
                </div>
            </div>
          </div>
        </section>

        <section id="solution" className="w-full py-16 md:py-24">
            <div className="container px-4 md:px-6 text-center">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">The All-In-One Solution</h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed mt-4">
                    A complete platform for modern entrepreneurs to manage every aspect of their diverse business portfolio.
                </p>
                <div className="mt-8">
                  <Button size="lg" onClick={() => setIsSignUpOpen(true)} className="rounded-full">Get Started</Button>
                </div>
            </div>
        </section>
        
        <section id="resources" className="w-full py-16 md:py-24 lg:py-32 bg-muted/20">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center">Helpful Resources</h2>
             <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed text-center mt-4">
                Guides, tutorials, and articles to help you make the most of OmniBiz.
             </p>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-12">
              <div className="p-6 rounded-lg border transition-transform duration-300 hover:scale-105 bg-card">
                <h3 className="text-xl font-bold mb-2">Getting Started Guide</h3>
                <p className="text-muted-foreground">Learn the basics of setting up your businesses in OmniBiz.</p>
                 <Button variant="link" className="p-0 mt-2">Read More</Button>
              </div>
              <div className="p-6 rounded-lg border transition-transform duration-300 hover:scale-105 bg-card">
                <h3 className="text-xl font-bold mb-2">Using the AI Insights Tool</h3>
                <p className="text-muted-foreground">Discover how to leverage AI to grow your business.</p>
                 <Button variant="link" className="p-0 mt-2">Read More</Button>
              </div>
              <div className="p-6 rounded-lg border transition-transform duration-300 hover:scale-105 bg-card">
                <h3 className="text-xl font-bold mb-2">Social Commerce Integration</h3>
                <p className="text-muted-foreground">Connect your social media accounts and expand your reach.</p>
                <Button variant="link" className="p-0 mt-2">Read More</Button>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="w-full py-16 md:py-24">
            <div className="container px-4 md:px-6">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center">Simple, Transparent Pricing</h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed text-center mt-4">
                    Choose the plan that's right for you. No hidden fees.
                </p>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-12 max-w-4xl mx-auto">
                    <div className="border rounded-lg p-6 text-center flex flex-col bg-card glow-starter">
                        <h3 className="text-xl font-bold">Starter</h3>
                        <p className="text-4xl font-bold mt-4">$29<span className="text-lg font-normal text-muted-foreground">/mo</span></p>
                        <ul className="mt-6 space-y-2 text-muted-foreground text-left">
                            <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Up to 3 businesses</li>
                            <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Basic reporting</li>
                            <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Email support</li>
                        </ul>
                        <Button className="mt-auto w-full rounded-full" variant="secondary">Choose Plan</Button>
                    </div>
                    <div className="border-2 border-primary rounded-lg p-6 text-center flex flex-col shadow-lg bg-card glow-pro">
                        <h3 className="text-xl font-bold">Pro</h3>
                         <p className="text-4xl font-bold mt-4">$79<span className="text-lg font-normal text-muted-foreground">/mo</span></p>
                         <ul className="mt-6 space-y-2 text-muted-foreground text-left">
                            <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Unlimited businesses</li>
                            <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Advanced reporting</li>
                            <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>AI Insights</li>
                            <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Priority support</li>
                        </ul>
                        <Button className="mt-auto w-full rounded-full">Choose Plan</Button>
                    </div>
                    <div className="border rounded-lg p-6 text-center flex flex-col bg-card glow-enterprise">
                        <h3 className="text-xl font-bold">Enterprise</h3>
                        <p className="text-4xl font-bold mt-4">Contact us</p>
                        <ul className="mt-6 space-y-2 text-muted-foreground text-left">
                           <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Everything in Pro</li>
                            <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Dedicated account manager</li>
                            <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Custom integrations</li>
                        </ul>
                        <Button className="mt-auto w-full rounded-full" variant="secondary">Contact Sales</Button>
                    </div>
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
    </>
  );
}

    
