'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Tractor, Sprout, Minus, Plus } from "lucide-react";

export default function FarmPage() {
  const { toast } = useToast();

  const handleStake = () => {
    toast({
      title: "LP Tokens Staked",
      description: "You are now earning farming rewards.",
    });
  };

  const handleUnstake = () => {
    toast({
      title: "LP Tokens Unstaked",
      description: "You have withdrawn your LP tokens from the farm.",
    });
  };

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Yield Farming</h2>
      </div>
      <p className="text-muted-foreground max-w-2xl">
        Stake your Liquidity Provider (LP) tokens to earn extra TRAD rewards.
      </p>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>My Staked LP Tokens</CardDescription>
            <CardTitle className="text-4xl">1.25 LP</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xs text-muted-foreground">in the TRAD/ETH Pool</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Unclaimed Farm Rewards</CardDescription>
            <CardTitle className="text-4xl">42.18 TRAD</CardTitle>
          </CardHeader>
          <CardContent>
            <Button size="sm" className="w-full">
              <Sprout className="mr-2 h-4 w-4" /> Claim Rewards
            </Button>
          </CardContent>
        </Card>
      </div>


      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Manage Farm Position</CardTitle>
            <CardDescription>Stake or unstake your LP tokens.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="stake">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="stake"><Plus className="mr-2 h-4 w-4"/>Stake LP</TabsTrigger>
                <TabsTrigger value="unstake"><Minus className="mr-2 h-4 w-4"/>Unstake LP</TabsTrigger>
              </TabsList>
              <TabsContent value="stake" className="space-y-4 pt-4">
                <div className="space-y-2">
                    <Label htmlFor="stake-amount">LP Token Amount</Label>
                    <Input id="stake-amount" placeholder="0.00" />
                    <p className="text-xs text-muted-foreground">Available LP Balance: 1.25 TRAD/ETH LP</p>
                </div>
                <Button className="w-full" onClick={handleStake}>Stake</Button>
              </TabsContent>
              <TabsContent value="unstake" className="space-y-4 pt-4">
                 <div className="space-y-2">
                    <Label htmlFor="unstake-amount">LP Token Amount</Label>
                    <Input id="unstake-amount" placeholder="0.00" />
                    <p className="text-xs text-muted-foreground">Staked LP Balance: 1.25 TRAD/ETH LP</p>
                </div>
                <Button className="w-full" onClick={handleUnstake} variant="outline">Unstake</Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Available Farms</CardTitle>
                <CardDescription>Farms with boosted rewards.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="border rounded-lg p-4 flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <Tractor className="w-8 h-8 text-primary"/>
                        <div>
                            <p className="font-semibold">TRAD / ETH</p>
                            <p className="text-sm text-muted-foreground">Stake TRAD/ETH LP Tokens</p>
                        </div>
                     </div>
                     <div className="text-right">
                         <p className="font-semibold text-green-400">125% APR</p>
                         <p className="text-sm text-muted-foreground">Current Reward Rate</p>
                     </div>
                 </div>
                 <div className="border rounded-lg p-4 flex items-center justify-between opacity-50">
                     <div className="flex items-center gap-4">
                        <Tractor className="w-8 h-8"/>
                        <div>
                            <p className="font-semibold">TRAD / USDC</p>
                            <p className="text-sm text-muted-foreground">Stake TRAD/USDC LP Tokens</p>
                        </div>
                     </div>
                     <div className="text-right">
                         <p className="font-semibold">95% APR</p>
                         <p className="text-sm text-muted-foreground">Current Reward Rate</p>
                     </div>
                 </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
