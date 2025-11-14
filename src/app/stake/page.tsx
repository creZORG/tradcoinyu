'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { PiggyBank, HandCoins, Landmark, ChevronDown, Check } from "lucide-react";

export default function StakePage() {
  const { toast } = useToast();

  const handleStake = () => {
    toast({
      title: "Stake Successful",
      description: "Your TRAD tokens have been staked.",
    });
  };

  const handleUnstake = () => {
    toast({
      title: "Unstake Successful",
      description: "Your TRAD tokens have been unstaked.",
    });
  };
  
  const handleClaim = () => {
    toast({
      title: "Rewards Claimed",
      description: "Your staking rewards have been sent to your wallet.",
    });
  };

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Staking</h2>
      </div>
      <p className="text-muted-foreground max-w-2xl">
        Stake your TRAD tokens to help secure the network and earn rewards. You can delegate your stake to a validator or run your own.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Total Staked</CardDescription>
            <CardTitle className="text-4xl">1,250,000 TRAD</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">+5.2% from last week</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>My Staked Balance</CardDescription>
            <CardTitle className="text-4xl">5,000 TRAD</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">Currently delegated to Everstake</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Available to Claim</CardDescription>
            <CardTitle className="text-4xl">125.78 TRAD</CardTitle>
          </CardHeader>
          <CardContent>
            <Button size="sm" className="w-full" onClick={handleClaim}>Claim Rewards</Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Manage Your Stake</CardTitle>
            <CardDescription>Stake, unstake, or switch validators here.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="stake">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="stake">Stake</TabsTrigger>
                <TabsTrigger value="unstake">Unstake</TabsTrigger>
              </TabsList>
              <TabsContent value="stake" className="space-y-4 pt-4">
                <div className="space-y-2">
                    <Label htmlFor="stake-amount">Amount to Stake</Label>
                    <Input id="stake-amount" placeholder="0.00" />
                    <p className="text-xs text-muted-foreground">Wallet Balance: 10,000 TRAD</p>
                </div>
                <div className="space-y-2">
                    <Label>Validator</Label>
                    <Button variant="outline" className="w-full justify-between">
                        Everstake <ChevronDown className="h-4 w-4 text-muted-foreground"/>
                    </Button>
                </div>
                <Button className="w-full" onClick={handleStake}>Stake TRAD</Button>
              </TabsContent>
              <TabsContent value="unstake" className="space-y-4 pt-4">
                 <div className="space-y-2">
                    <Label htmlFor="unstake-amount">Amount to Unstake</Label>
                    <Input id="unstake-amount" placeholder="0.00" />
                    <p className="text-xs text-muted-foreground">Staked Balance: 5,000 TRAD</p>
                </div>
                <p className="text-xs text-muted-foreground p-4 bg-secondary rounded-md">
                    Note: Unstaking has a 7-day cooldown period before your tokens are liquid.
                </p>
                <Button className="w-full" onClick={handleUnstake} variant="destructive">Unstake TRAD</Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Validators</CardTitle>
                <CardDescription>Choose a validator to delegate your stake to.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="border rounded-lg p-4 flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <Landmark className="w-8 h-8 text-primary"/>
                        <div>
                            <p className="font-semibold">Everstake</p>
                            <p className="text-sm text-muted-foreground">5% Commission</p>
                        </div>
                     </div>
                     <div className="text-right">
                         <p className="font-semibold">2.4M TRAD</p>
                         <p className="text-sm text-muted-foreground">Total Staked</p>
                     </div>
                     <Button variant="ghost" size="icon"><Check className="text-primary"/></Button>
                 </div>
                 <div className="border rounded-lg p-4 flex items-center justify-between opacity-60">
                     <div className="flex items-center gap-4">
                        <Landmark className="w-8 h-8"/>
                        <div>
                            <p className="font-semibold">P2P.org</p>
                            <p className="text-sm text-muted-foreground">7.5% Commission</p>
                        </div>
                     </div>
                     <div className="text-right">
                         <p className="font-semibold">1.8M TRAD</p>
                         <p className="text-sm text-muted-foreground">Total Staked</p>
                     </div>
                     <Button variant="outline" size="sm">Select</Button>
                 </div>
                 <div className="border rounded-lg p-4 flex items-center justify-between opacity-60">
                     <div className="flex items-center gap-4">
                        <Landmark className="w-8 h-8"/>
                        <div>
                            <p className="font-semibold">Figment</p>
                            <p className="text-sm text-muted-foreground">5% Commission</p>
                        </div>
                     </div>
                     <div className="text-right">
                         <p className="font-semibold">1.5M TRAD</p>
                         <p className="text-sm text-muted-foreground">Total Staked</p>
                     </div>
                     <Button variant="outline" size="sm">Select</Button>
                 </div>
            </CardContent>
        </Card>

      </div>
    </div>
  );
}
