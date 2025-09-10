

'use client';

import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Search, Bell, LogOut, Settings, LifeBuoy, User, PanelLeft } from "lucide-react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { useSidebar } from '@/components/ui/sidebar';
import { LogoWithText } from '../logo';
import { cn } from '@/lib/utils';

export function DashboardHeader() {
  const { toggleSidebar, state } = useSidebar();
  return (
    <header className="flex h-16 shrink-0 items-center border-b bg-background px-4 md:px-6 gap-4">
        <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={toggleSidebar}
        >
            <PanelLeft />
            <span className="sr-only">Toggle Menu</span>
        </Button>

        <div className={cn(state === 'collapsed' ? 'flex' : 'hidden', 'items-center gap-2 md:flex')}>
            <LogoWithText />
        </div>
        
        <div className="flex-1" />
        
        <div className="w-full max-w-sm">
            <form>
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Search..."
                        className="w-full appearance-none bg-background pl-8 shadow-none"
                    />
                </div>
            </form>
        </div>

        <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Notifications</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full">
              <Avatar className="h-10 w-10">
                <Image
                  src="https://picsum.photos/100/100"
                  alt="User avatar"
                  width={40}
                  height={40}
                  className="rounded-full"
                  data-ai-hint="person face"
                />
                <AvatarFallback>OM</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">OmniBiz Manager</p>
                <p className="text-xs leading-none text-muted-foreground">
                  admin@omnibiz.com
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="mr-2 h-4 w-4" />
              <span>Settings</span>
            </DropdownMenuItem>
             <DropdownMenuItem>
              <LifeBuoy className="mr-2 h-4 w-4" />
              <span>Support</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <LogOut className="mr-2 h-4 w-4" />
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
    </header>
  );
}
