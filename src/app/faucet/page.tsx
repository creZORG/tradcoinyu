'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { Droplets, Send } from "lucide-react";

export default function FaucetPage() {
  const { toast } = useToast();

  const handleClaim = () => {
    toast({
      title: "Tokens Claimed!",
      description: "1,000 Testnet TRAD has been sent to your wallet.",
    });
  };

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Testnet Faucet</h2>
      </div>
      <p className="text-muted-foreground">
        Get free testnet tokens to use across the TradCoin ecosystem.
      </p>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="bg-primary/10 rounded-full p-3 w-fit">
                <Droplets className="w-8 h-8 text-primary" />
              </div>
              <div>
                <CardTitle>Claim TRAD</CardTitle>
                <CardDescription>Receive 1,000 testnet TRAD per claim.</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="address">Your Wallet Address</Label>
              <Input id="address" defaultValue="0x1234...5678" readOnly />
            </div>
            <Button className="w-full" onClick={handleClaim}>
              <Send className="mr-2 h-4 w-4" /> Claim 1,000 TRAD
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              You can claim once every 24 hours.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
