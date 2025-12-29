import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PriceCardProps {
  metalName: string;
  price: string;
  change: number;
  icon: React.ReactNode;
}

export function PriceCard({ metalName, price, change, icon }: PriceCardProps) {
  const isPositive = change >= 0;
  const changePercentage = (change / (parseFloat(price.replace(/[^0-9.-]+/g,"")) - change)) * 100;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{metalName}</CardTitle>
        {icon}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{price}</div>
        <div className="flex items-center text-xs text-muted-foreground">
          <span
            className={cn(
              "flex items-center",
              isPositive ? "text-green-500" : "text-red-500"
            )}
          >
            {isPositive ? (
              <ArrowUpRight className="h-4 w-4" />
            ) : (
              <ArrowDownRight className="h-4 w-4" />
            )}
            {change.toFixed(2)} ({changePercentage.toFixed(2)}%)
          </span>
          <span className="ml-2">from last fetch</span>
        </div>
      </CardContent>
    </Card>
  );
}
