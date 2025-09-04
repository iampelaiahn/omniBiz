import { cn } from "@/lib/utils";

export const Logo = ({ className }: { className?: string }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      className={cn("h-6 w-6 text-primary", className)}
    >
      <defs>
        <linearGradient id="logo-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="hsl(var(--primary))" />
          <stop offset="100%" stopColor="hsl(var(--accent))" />
        </linearGradient>
      </defs>
      <path
        fill="url(#logo-gradient)"
        d="M175.8,33.1A93.3,93.3,0,0,0,50.2,80a32,32,0,1,1,0-46.9,32.1,32.1,0,0,1,34.4,4.2,32,32,0,0,1-29,51.1,30.3,30.3,0,0,1-5.4-.6,95.3,95.3,0,0,0,125.6,145.1,93.3,93.3,0,0,0,94.3-108.6A92.9,92.9,0,0,0,175.8,33.1Zm-19.4,160.2a32,32,0,1,1,0,45.3,32,32,0,0,1-34.5-4.2,32,32,0,0,1,29-51.1,30.3,30.3,0,0,1,5.5.6Z"
      />
    </svg>
);
  
export const LogoWithText = ({ className }: { className?: string }) => (
    <div className={cn("flex items-center gap-2", className)}>
        <Logo />
        <span className="text-xl font-bold">OmniBiz</span>
    </div>
);