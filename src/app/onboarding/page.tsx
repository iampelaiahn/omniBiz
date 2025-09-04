
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { businessTypes } from "@/lib/business-types";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/logo";

export default function OnboardingBusinessSelectionPage() {
  const router = useRouter();
  const [selectedBusinesses, setSelectedBusinesses] = useState<string[]>([]);

  const toggleSelection = (businessId: string) => {
    setSelectedBusinesses((prev) => {
      if (prev.includes(businessId)) {
        return prev.filter((id) => id !== businessId);
      } else {
        if (prev.length < 5) {
          return [...prev, businessId];
        }
        return prev;
      }
    });
  };

  const handleContinue = () => {
    if (selectedBusinesses.length > 0) {
      const query = new URLSearchParams({
        businesses: selectedBusinesses.join(","),
      });
      router.push(`/onboarding/details?${query.toString()}`);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl shadow-2xl">
        <CardHeader className="text-center p-6 md:p-8">
          <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit mb-4">
            <Logo className="w-8 h-8" />
          </div>
          <CardTitle className="text-2xl md:text-3xl font-bold font-headline">Setup Your Businesses</CardTitle>
          <CardDescription className="text-md md:text-lg text-muted-foreground pt-2">
            Select the business types you operate. You can choose up to 5.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 md:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {businessTypes.map((business) => (
              <div
                key={business.id}
                className={cn(
                  "border-2 rounded-lg p-4 cursor-pointer transition-all relative group",
                  selectedBusinesses.includes(business.id)
                    ? "border-primary bg-primary/5 shadow-md"
                    : "border-border hover:border-primary/50 hover:shadow-md"
                )}
                onClick={() => toggleSelection(business.id)}
              >
                {selectedBusinesses.includes(business.id) && (
                  <div className="absolute top-2 right-2 bg-primary text-primary-foreground rounded-full p-1">
                    <Check className="w-4 h-4" />
                  </div>
                )}
                <div className="flex items-start gap-4">
                  <business.icon className="w-8 h-8 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg">{business.name}</h3>
                    <p className="text-sm text-muted-foreground">{business.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-col items-center gap-2">
            <Button
              size="lg"
              className="w-full max-w-xs"
              onClick={handleContinue}
              disabled={selectedBusinesses.length === 0 || selectedBusinesses.length > 5}
            >
              Continue ({selectedBusinesses.length}/5)
            </Button>
            {selectedBusinesses.length > 5 && (
                <p className="text-sm text-destructive">You can select a maximum of 5 business types.</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
