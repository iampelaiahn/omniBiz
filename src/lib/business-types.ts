import type { LucideIcon } from 'lucide-react';
import { Truck, Store, UtensilsCrossed, HeartPulse, Briefcase, GlassWater } from 'lucide-react';

export type BusinessType = {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
};

export const businessTypes: BusinessType[] = [
  {
    id: 'freight_logistics',
    name: 'Freight & Logistics',
    description: 'Manage shipments, vehicles, and drivers.',
    icon: Truck,
  },
  {
    id: 'beverage_shop',
    name: 'Beverage Shop',
    description: 'Coffee shops, juice bars, and more.',
    icon: GlassWater,
  },
  {
    id: 'food_outlet',
    name: 'Food Outlet',
    description: 'Restaurants, food trucks, and cafes.',
    icon: UtensilsCrossed,
  },
  {
    id: 'livestock_management',
    name: 'Livestock Management',
    description: 'Breeding, health tracking, and sales.',
    icon: HeartPulse,
  },
  {
    id: 'retail_store',
    name: 'Retail Store',
    description: 'Sell products in a physical location.',
    icon: Store,
  },
  {
    id: 'service_provider',
    name: 'Service Provider',
    description: 'Consultants, salons, and other services.',
    icon: Briefcase,
  },
];
