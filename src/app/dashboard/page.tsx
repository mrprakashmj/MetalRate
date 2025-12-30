'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { fetchMetalPrices, getHistoricalData } from '@/lib/api';
import type { MetalPrices, HistoricalDataPoint, Unit, Currency, PriceAlert } from '@/lib/types';
import { OUNCE_TO_GRAM } from '@/lib/constants';
import { PriceCard } from '@/components/dashboard/price-card';
import { HistoricalChart } from '@/components/dashboard/historical-chart';
import { ConversionControls } from '@/components/dashboard/conversion-controls';
import { AlertSetter } from '@/components/dashboard/alert-setter';
import { GoldIcon } from '@/components/icons/gold-icon';
import { SilverIcon } from '@/components/icons/silver-icon';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const [prices, setPrices] = useState<MetalPrices | null>(null);
  const [historicalData, setHistoricalData] = useState<HistoricalDataPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [unit, setUnit] = useState<Unit>('gram');
  const [currency, setCurrency] = useState<Currency>('INR');
  const [alerts, setAlerts] = useState<PriceAlert[]>([]);
  const { toast } = useToast();
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  const checkAlerts = useCallback((currentPrices: { gold: number; silver: number }) => {
    alerts.forEach((alert, index) => {
      const currentPrice = currentPrices[alert.metal];
      let triggered = false;
      if (alert.type === 'above' && currentPrice > alert.value) {
        triggered = true;
      } else if (alert.type === 'below' && currentPrice < alert.value) {
        triggered = true;
      }

      if (triggered) {
        toast({
          title: "Price Alert Triggered!",
          description: `Gold price has ${alert.type === 'above' ? 'risen above' : 'dropped below'} your target of ₹${alert.value.toFixed(2)}. Current price: ₹${currentPrice.toFixed(2)}.`,
        });
        // Remove the triggered alert
        setAlerts(prev => prev.filter((_, i) => i !== index));
      }
    });
  }, [alerts, toast]);

  const fetchData = useCallback(async () => {
    try {
      const livePrices = await fetchMetalPrices();
      const prevPrices = prices;
      const newPrices: MetalPrices = {
        gold: {
          price: livePrices.gold,
          change: prevPrices ? livePrices.gold - prevPrices.gold.price : 0,
        },
        silver: {
          price: livePrices.silver,
          change: prevPrices ? livePrices.silver - prevPrices.silver.price : 0,
        },
        timestamp: livePrices.timestamp,
      };
      setPrices(newPrices);
      checkAlerts({ gold: newPrices.gold.price, silver: newPrices.silver.price });
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to fetch latest prices.",
      });
    } finally {
      setLoading(false);
    }
  }, [prices, toast, checkAlerts]);


  useEffect(() => {
    if(user) {
      const loadData = async () => {
        setHistoricalData(await getHistoricalData());
        await fetchData(); // Initial fetch
      }
      loadData();
      const interval = setInterval(fetchData, 30000); // Refresh every 30 seconds
      return () => clearInterval(interval);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const convertedPrices = useMemo(() => {
    if (!prices) return null;

    const convert = (price: number) => {
      let convertedPrice = price;
       if (currency === 'USD') {
        convertedPrice /= 83.50; // INR to USD
      }
      if (unit === 'gram') {
        convertedPrice /= OUNCE_TO_GRAM;
      }
      return convertedPrice;
    };

    const format = (price: number) => {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(price);
    };

    return {
      goldPrice: format(convert(prices.gold.price)),
      goldChange: convert(prices.gold.change),
      silverPrice: format(convert(prices.silver.price)),
      silverChange: convert(prices.silver.change),
    };
  }, [prices, unit, currency]);

  const addAlert = (alert: PriceAlert) => setAlerts(prev => [...prev, alert]);
  const removeAlert = (index: number) => setAlerts(prev => prev.filter((_, i) => i !== index));

  if (isUserLoading || !user) {
    return null; // Or a loading spinner, since layout handles unauthorized access
  }

  return (
    <div className="container max-w-screen-2xl py-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {loading || !prices || !convertedPrices ? (
          <>
            <Skeleton className="h-44" />
            <Skeleton className="h-44" />
          </>
        ) : (
          <>
            <PriceCard 
              metalName="Gold" 
              price={convertedPrices.goldPrice} 
              change={convertedPrices.goldChange} 
              icon={<GoldIcon className="h-6 w-6" />}
              currency={currency}
            />
            <PriceCard 
              metalName="Silver" 
              price={convertedPrices.silverPrice} 
              change={convertedPrices.silverChange}
              icon={<SilverIcon className="h-6 w-6" />}
              currency={currency}
            />
          </>
        )}
        <ConversionControls unit={unit} setUnit={setUnit} currency={currency} setCurrency={setCurrency} />
        {historicalData.length === 0 ? <Skeleton className="h-[400px] col-span-full" /> : <HistoricalChart data={historicalData} />}
        <AlertSetter alerts={alerts} addAlert={addAlert} removeAlert={removeAlert} />
      </div>
    </div>
  );
}
