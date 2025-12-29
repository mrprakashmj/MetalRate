import { cn } from "@/lib/utils";

export const GoldIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={cn("text-primary", className)}
  >
    <path d="M4,2H20A1,1 0 0,1 21,3V5A1,1 0 0,1 20,6H4A1,1 0 0,1 3,5V3A1,1 0 0,1 4,2M4,7H20A1,1 0 0,1 21,8V10A1,1 0 0,1 20,11H4A1,1 0 0,1 3,10V8A1,1 0 0,1 4,7M4,12H20A1,1 0 0,1 21,13V15A1,1 0 0,1 20,16H4A1,1 0 0,1 3,15V13A1,1 0 0,1 4,12M4,17H20A1,1 0 0,1 21,18V20A1,1 0 0,1 20,21H4A1,1 0 0,1 3,20V18A1,1 0 0,1 4,17Z" />
  </svg>
);
