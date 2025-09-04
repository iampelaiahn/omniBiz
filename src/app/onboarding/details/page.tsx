
"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useRouter, useSearchParams } from "next/navigation";
import { Building, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import Image from "next/image";

const formSchema = z.object({
  companyName: z.string().min(2, "Company name must be at least 2 characters."),
  companyDescription: z.string().optional(),
  logo: z.any().optional(),
});

export default function OnboardingDetailsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: "",
      companyDescription: "",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log("Form submitted with values:", values);
    toast({
      title: "Details Saved!",
      description: "Your company information has been saved.",
    });

    const businesses = searchParams.get('businesses');
    const query = new URLSearchParams({ 
      businesses: businesses || '',
      companyName: values.companyName 
    });
    router.push(`/dashboard?${query.toString()}`);
  };

  const handleLogoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
        setLogoPreview(null);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-2xl">
        <CardHeader className="text-center">
           <div className="mx-auto bg-primary/10 text-primary p-3 rounded-full w-fit mb-4">
            <Building className="w-8 h-8" />
          </div>
          <CardTitle className="text-2xl md:text-3xl font-bold font-headline">Tell us about your business</CardTitle>
          <CardDescription>
            This information will help us customize your experience.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="companyName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., ACME Inc." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="companyDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Description (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="What does your company do?"
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Controller
                control={form.control}
                name="logo"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Logo (Optional)</FormLabel>
                    <FormControl>
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-lg border border-dashed flex items-center justify-center bg-muted/50">
                          {logoPreview ? (
                            <Image src={logoPreview} alt="Logo preview" width={80} height={80} className="object-contain rounded-lg"/>
                          ) : (
                            <Upload className="w-8 h-8 text-muted-foreground" />
                          )}
                        </div>
                        <Button asChild variant="outline">
                           <label htmlFor="logo-upload" className="cursor-pointer">
                            Upload Logo
                            <input id="logo-upload" type="file" className="sr-only" onChange={handleLogoChange} accept="image/*" />
                           </label>
                        </Button>
                      </div>
                    </FormControl>
                     <FormDescription>
                        Upload your company logo (PNG, JPG, SVG). Max 2MB.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end pt-4">
                <Button type="submit" size="lg">
                  Finish Setup
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
