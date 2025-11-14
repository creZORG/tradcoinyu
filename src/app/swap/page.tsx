'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { ArrowDownUp, RefreshCw } from "lucide-react";

export default function SwapPage() {
  const { toast } = useToast();

  const handleSwap = () => {
    toast({
      title: "Swap Successful",
      description: "You have successfully swapped 1,000 TRAD for 0.35 ETH.",
    });
  };

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Swap</h2>
      </div>
      <p className="text-muted-foreground">
        Swap between tokens using the native TradCoin decentralized exchange.
      </p>

      <div className="flex justify-center py-12">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Token Swap</CardTitle>
            <CardDescription>Trade tokens on the testnet.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-2 p-4 rounded-md border bg-secondary/50">
              <Label htmlFor="from-token" className="text-xs text-muted-foreground">You Sell</Label>
              <div className="flex items-center justify-between">
                <Input id="from-token" type="number" placeholder="0.0" className="text-2xl font-bold bg-transparent border-none p-0 focus-visible:ring-0" />
                <Button variant="outline" className="flex items-center gap-2">
                  <span className="text-lg">TRAD</span>
                </Button>
              </div>
               <p className="text-xs text-muted-foreground">Balance: 10,000</p>
            </div>

            <div className="relative flex justify-center">
                <Button variant="outline" size="icon" className="z-10 bg-background rounded-full h-10 w-10 -my-7 border-2">
                    <ArrowDownUp className="h-4 w-4"/>
                </Button>
            </div>

            <div className="grid gap-2 p-4 rounded-md border bg-secondary/50">
              <Label htmlFor="to-token" className="text-xs text-muted-foreground">You Buy</Label>
              <div className="flex items-center justify-between">
                <Input id="to-token" type="number" placeholder="0.0" className="text-2xl font-bold bg-transparent border-none p-0 focus-visible:ring-0" />
                 <Button variant="outline" className="flex items-center gap-2">
                  <span className="text-lg">ETH</span>
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">Balance: 1.25</p>
            </div>
            
            <div className="text-sm text-muted-foreground flex justify-between">
                <span>Rate</span>
                <span>1 TRAD ≈ 0.00035 ETH</span>
            </div>
            <div className="text-sm text-muted-foreground flex justify-between">
                <span>Slippage</span>
                <span>0.5%</span>
            </div>

            <Button className="w-full text-lg" size="lg" onClick={handleSwap}>
                <RefreshCw className="mr-2 h-5 w-5"/> Swap
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
