
'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { Switch } from '../ui/switch';
import { Checkbox } from '../ui/checkbox';
import { Separator } from '../ui/separator';

const appSettingsSchema = z.object({
  autoSync: z.boolean().default(true),
  offlineMode: z.boolean().default(false),
  allowManualDiscounts: z.boolean().default(false),
  allowCustomAmounts: z.boolean().default(false),
});

type AppSettingsFormValues = z.infer<typeof appSettingsSchema>;

interface POSManagerSettingsFormProps {
    setOpen: (open: boolean) => void;
}

const permissions = [
    {
        id: "allowManualDiscounts",
        label: "Allow manual discounts",
        description: "Staff can apply custom discounts to any sale."
    },
    {
        id: "allowCustomAmounts",
        label: "Allow custom sale amounts",
        description: "Staff can enter a sale amount without selecting a product."
    }
]

export default function POSManagerSettingsForm({ setOpen }: POSManagerSettingsFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<AppSettingsFormValues>({
    resolver: zodResolver(appSettingsSchema),
    defaultValues: {
      autoSync: true,
      offlineMode: false,
      allowManualDiscounts: false,
      allowCustomAmounts: false,
    },
  });

  async function onSubmit(values: AppSettingsFormValues) {
    setIsLoading(true);
    console.log("Saving app settings:", values);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast({
      title: 'Settings Saved!',
      description: `Your POS Manager settings have been updated.`,
    });
    setIsLoading(false);
    setOpen(false);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        
        <FormField
          control={form.control}
          name="autoSync"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
              <div className="space-y-0.5">
                <FormLabel>Auto-Sync</FormLabel>
                <FormDescription>
                  Automatically sync changes to all devices.
                </FormDescription>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="offlineMode"
          render={({ field }) => (
            <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
              <div className="space-y-0.5">
                <FormLabel>Enable Offline Mode</FormLabel>
                <FormDescription>
                  Allow sales even without an internet connection.
                </FormDescription>
              </div>
              <FormControl>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
            </FormItem>
          )}
        />
        
        <Separator />

        <div>
            <h3 className="mb-4 text-lg font-medium">Staff Permissions</h3>
            <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="allowManualDiscounts"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          Allow manual discounts
                        </FormLabel>
                        <FormDescription>
                          Staff can apply custom discounts to any sale.
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="allowCustomAmounts"
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                      <div className="space-y-1 leading-none">
                        <FormLabel>
                          Allow custom sale amounts
                        </FormLabel>
                        <FormDescription>
                          Staff can enter a sale amount without a product.
                        </FormDescription>
                      </div>
                    </FormItem>
                  )}
                />
            </div>
        </div>

        <div className="flex justify-end pt-4">
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Save Settings
            </Button>
        </div>
      </form>
    </Form>
  );
}
