
'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Library, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import Autoplay from "embla-carousel-autoplay"
import React from 'react';

const Logo = () => (
  <div className="flex items-center gap-2">
    <Library className="h-6 w-6 text-black" />
    <span className="text-xl font-bold">OmniBiz</span>
  </div>
);

export default function LandingPage() {
    const plugin = React.useRef(
        Autoplay({ delay: 2000, stopOnInteraction: true })
    )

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
            <section className="w-full pt-16">
              <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center text-center">
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                    Unified Business Management for the Modern Entrepreneur
                  </h1>
                  <p className="max-w-[700px] text-muted-foreground md:text-xl mt-4">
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
            
            <section className="w-full pb-16 md:pb-24 lg:pb-32 pt-16">
                <div className="container px-4 md:px-6">
                    <Carousel
                    plugins={[plugin.current]}
                    className="w-full max-w-5xl mx-auto"
                    onMouseEnter={plugin.current.stop}
                    onMouseLeave={plugin.current.reset}
                    >
                    <CarouselContent>
                        <CarouselItem>
                            <Card>
                                <CardContent className="flex aspect-[2/1] items-center justify-center p-0">
                                     <Image
                                        src="https://picsum.photos/1200/600"
                                        width="1200"
                                        height="600"
                                        alt="Dashboard Preview"
                                        data-ai-hint="dashboard user interface"
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                </CardContent>
                            </Card>
                        </CarouselItem>
                        <CarouselItem>
                            <Card>
                                <CardContent className="flex aspect-[2/1] items-center justify-center p-0">
                                    <Image
                                        src="https://picsum.photos/1200/600?grayscale"
                                        width="1200"
                                        height="600"
                                        alt="Dashboard Preview 2"
                                        data-ai-hint="analytics chart"
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                </CardContent>
                            </Card>
                        </CarouselItem>
                        <CarouselItem>
                            <Card>
                                <CardContent className="flex aspect-[2/1] items-center justify-center p-0">
                                     <Image
                                        src="https://picsum.photos/1200/600?blur=1"
                                        width="1200"
                                        height="600"
                                        alt="Dashboard Preview 3"
                                        data-ai-hint="dashboard user interface"
                                        className="w-full h-full object-cover rounded-xl"
                                    />
                                </CardContent>
                            </Card>
                        </CarouselItem>
                    </CarouselContent>
                    </Carousel>
                </div>
            </section>

            <section id="features" className="w-full py-16 md:py-24 lg:py-32 bg-gray-50/50">
              <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                  <div className="space-y-2">
                    <div className="inline-block rounded-lg bg-gray-100 px-3 py-1 text-sm">Key Features</div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Everything You Need to Succeed</h2>
                    <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                      OmniBiz is packed with powerful features to help you manage and grow your businesses, all from one centralized platform.
                    </p>
                  </div>
                </div>
                <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-2 lg:gap-12">
                  <div className="flex flex-col justify-center space-y-4">
                    <ul className="grid gap-6">
                      <li>
                        <div className="grid gap-1">
                          <h3 className="text-xl font-bold">Unified Dashboard</h3>
                          <p className="text-muted-foreground">
                            Get a bird's-eye view of all your businesses with a single, comprehensive dashboard.
                          </p>
                        </div>
                      </li>
                      <li>
                        <div className="grid gap-1">
                          <h3 className="text-xl font-bold">AI-Powered Insights</h3>
                          <p className="text-muted-foreground">
                            Leverage artificial intelligence to get actionable insights and recommendations for growth.
                          </p>
                        </div>
                      </li>
                      <li>
                        <div className="grid gap-1">
                          <h3 className="text-xl font-bold">Social Commerce</h3>
                          <p className="text-muted-foreground">
                            Connect your social media shops and manage your product catalog across multiple platforms.
                          </p>
                        </div>
                      </li>
                    </ul>
                  </div>
                   <div className="relative group h-[400px] flex items-center justify-center lg:h-[600px]">
                      <Image
                          src="https://picsum.photos/800/600?grayscale&blur=1"
                          width="800"
                          height="600"
                          alt="Feature Preview 2"
                          data-ai-hint="dashboard analytics"
                          className="w-full max-w-2xl rounded-xl shadow-2xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform -rotate-6 transition-all duration-300 group-hover:rotate-0 group-hover:scale-100"
                      />
                       <Image
                          src="https://picsum.photos/800/600?grayscale"
                          width="800"
                          height="600"
                          alt="Feature Preview 3"
                          data-ai-hint="mobile app screen"
                          className="w-full max-w-2xl rounded-xl shadow-2xl absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform rotate-6 transition-all duration-300 group-hover:rotate-0 group-hover:scale-100"
                      />
                      <Image
                          src="https://picsum.photos/800/600"
                          width="800"
                          height="600"
                          alt="Feature Preview"
                          data-ai-hint="team collaboration"
                          className="w-full max-w-2xl rounded-xl shadow-2xl relative z-10 transition-all duration-300 group-hover:scale-105"
                      />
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
                      <Button size="lg" asChild className="bg-black text-white hover:bg-black/80 rounded-full">
                        <Link href="/onboarding">Get Started</Link>
                      </Button>
                    </div>
                </div>
            </section>
            
            <section id="resources" className="w-full py-16 md:py-24 lg:py-32 bg-gray-50/50">
              <div className="container px-4 md:px-6">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center">Helpful Resources</h2>
                 <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed text-center mt-4">
                    Guides, tutorials, and articles to help you make the most of OmniBiz.
                 </p>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mt-12">
                  <div className="p-6 rounded-lg border">
                    <h3 className="text-xl font-bold mb-2">Getting Started Guide</h3>
                    <p className="text-muted-foreground">Learn the basics of setting up your businesses in OmniBiz.</p>
                     <Button variant="link" className="p-0 mt-2">Read More</Button>
                  </div>
                  <div className="p-6 rounded-lg border">
                    <h3 className="text-xl font-bold mb-2">Using the AI Insights Tool</h3>
                    <p className="text-muted-foreground">Discover how to leverage AI to grow your business.</p>
                     <Button variant="link" className="p-0 mt-2">Read More</Button>
                  </div>
                  <div className="p-6 rounded-lg border">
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
                        <div className="border rounded-lg p-6 text-center flex flex-col">
                            <h3 className="text-xl font-bold">Starter</h3>
                            <p className="text-4xl font-bold mt-4">$29<span className="text-lg font-normal text-muted-foreground">/mo</span></p>
                            <ul className="mt-6 space-y-2 text-muted-foreground text-left">
                                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Up to 3 businesses</li>
                                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Basic reporting</li>
                                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Email support</li>
                            </ul>
                            <Button className="mt-auto w-full bg-black text-white hover:bg-black/80 rounded-full">Choose Plan</Button>
                        </div>
                        <div className="border-2 border-primary rounded-lg p-6 text-center flex flex-col shadow-lg">
                            <h3 className="text-xl font-bold">Pro</h3>
                             <p className="text-4xl font-bold mt-4">$79<span className="text-lg font-normal text-muted-foreground">/mo</span></p>
                             <ul className="mt-6 space-y-2 text-muted-foreground text-left">
                                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Unlimited businesses</li>
                                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Advanced reporting</li>
                                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>AI Insights</li>
                                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Priority support</li>
                            </ul>
                            <Button className="mt-auto w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full">Choose Plan</Button>
                        </div>
                        <div className="border rounded-lg p-6 text-center flex flex-col">
                            <h3 className="text-xl font-bold">Enterprise</h3>
                            <p className="text-4xl font-bold mt-4">Contact us</p>
                            <ul className="mt-6 space-y-2 text-muted-foreground text-left">
                               <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Everything in Pro</li>
                                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Dedicated account manager</li>
                                <li className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-primary"/>Custom integrations</li>
                            </ul>
                            <Button className="mt-auto w-full bg-black text-white hover:bg-black/80 rounded-full">Contact Sales</Button>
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
      </div>
    </div>
  );
}
