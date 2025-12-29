import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6 text-primary"
        >
            <path d="M12 4v16" />
            <path d="M16 4v16" />
            <path d="M8 4v16" />
            <path d="M6 20h12" />
            <path d="M18 4h-1.5a2.5 2.5 0 0 0-5 0H10a2.5 2.5 0 0 0-5 0H4.5" />
        </svg>
      <span className="font-bold text-lg">MetalRate</span>
    </div>
  );
}
