'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { PriceAlert } from '@/lib/types';
import { BellPlus, Trash2 } from 'lucide-react';

interface AlertSetterProps {
  alerts: PriceAlert[];
  addAlert: (alert: PriceAlert) => void;
  removeAlert: (index: number) => void;
}

export function AlertSetter({ alerts, addAlert, removeAlert }: AlertSetterProps) {
  const [metal, setMetal] = useState<'gold' | 'silver'>('gold');
  const [type, setType] = useState<'above' | 'below'>('above');
  const [value, setValue] = useState('');

  const handleAddAlert = () => {
    const numericValue = parseFloat(value);
    if (!isNaN(numericValue) && numericValue > 0) {
      addAlert({ metal, type, value: numericValue });
      setValue('');
    }
  };

  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle>Price Alerts</CardTitle>
        <CardDescription>Get notified when prices reach your target.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="grid gap-2">
            <Label htmlFor="metal-alert">Metal</Label>
            <Select value={metal} onValueChange={(v: 'gold' | 'silver') => setMetal(v)}>
              <SelectTrigger id="metal-alert">
                <SelectValue placeholder="Select metal" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="gold">Gold</SelectItem>
                <SelectItem value="silver">Silver</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="type-alert">Condition</Label>
            <Select value={type} onValueChange={(v: 'above' | 'below') => setType(v)}>
              <SelectTrigger id="type-alert">
                <SelectValue placeholder="Select condition" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="above">Rises Above</SelectItem>
                <SelectItem value="below">Drops Below</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="value-alert">Price (INR/oz)</Label>
            <Input
              id="value-alert"
              type="number"
              placeholder="e.g., 200000"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </div>
          <Button onClick={handleAddAlert} className="w-full md:w-auto">
            <BellPlus className="mr-2 h-4 w-4" /> Add Alert
          </Button>
        </div>
        <div className="space-y-2">
            <h4 className="text-sm font-medium">Active Alerts</h4>
            {alerts.length === 0 ? (
                <p className="text-sm text-muted-foreground">No active alerts.</p>
            ) : (
                <ul className="space-y-2">
                    {alerts.map((alert, index) => (
                        <li key={index} className="flex items-center justify-between rounded-md border p-3">
                           <p className="text-sm">
                            Notify when <span className="font-semibold capitalize">{alert.metal}</span> price drops {alert.type} <span className="font-semibold">₹{alert.value.toFixed(2)}</span>
                           </p>
                            <Button variant="ghost" size="icon" onClick={() => removeAlert(index)}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
      </CardContent>
    </Card>
  );
}
