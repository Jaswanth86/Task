import type { SVGProps } from 'react';
import { cn } from '@/lib/utils';

export function Logo({ className, ...props }: SVGProps<SVGSVGElement> & { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)} aria-label="TaskWise Home">
       <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
          <rect width="28" height="28" rx="6" className="fill-primary" />
          <path d="M9 14L12.5 17.5L20 10" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="stroke-primary-foreground" />
      </svg>
      <span className="text-xl font-bold text-primary font-headline">TaskWise</span>
    </div>
  );
}
