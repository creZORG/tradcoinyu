'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Droplets, Plus, Minus, Layers } from "lucide-react";

export default function LiquidityPage() {
  const { toast } = useToast();

  const handleAddLiquidity = () => {
    toast({
      title: "Liquidity Added",
      description: "Your tokens have been added to the liquidity pool.",
    });
  };

  const handleRemoveLiquidity = () => {
    toast({
      title: "Liquidity Removed",
      description: "Your tokens have been withdrawn from the pool.",
    });
  };

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Liquidity Pools</h2>
      </div>
      <p className="text-muted-foreground max-w-2xl">
        Provide liquidity to earn trading fees. Select a pool below or create a new one.
      </p>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Manage Liquidity</CardTitle>
            <CardDescription>Add or remove liquidity from a pool.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="add">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="add"><Plus className="mr-2 h-4 w-4"/>Add</TabsTrigger>
                <TabsTrigger value="remove"><Minus className="mr-2 h-4 w-4"/>Remove</TabsTrigger>
              </TabsList>
              <TabsContent value="add" className="space-y-4 pt-4">
                <div className="space-y-1">
                    <Label>Select Pool</Label>
                    <Button variant="outline" className="w-full justify-between">
                        TRAD / ETH <Layers className="h-4 w-4 text-muted-foreground"/>
                    </Button>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="add-amount-1">Amount of TRAD</Label>
                    <Input id="add-amount-1" placeholder="0.00" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="add-amount-2">Amount of ETH</Label>
                    <Input id="add-amount-2" placeholder="0.00" />
                </div>
                <Button className="w-full" onClick={handleAddLiquidity}>Add Liquidity</Button>
              </TabsContent>
              <TabsContent value="remove" className="space-y-4 pt-4">
                 <div className="space-y-2">
                    <Label htmlFor="remove-amount">LP Token Amount to Remove</Label>
                    <Input id="remove-amount" placeholder="0.00" />
                    <p className="text-xs text-muted-foreground">Your LP Balance: 1.25 TRAD/ETH LP</p>
                </div>
                <p className="text-xs text-muted-foreground p-4 bg-secondary rounded-md">
                    You will receive approximately 500 TRAD and 0.175 ETH.
                </p>
                <Button className="w-full" onClick={handleRemoveLiquidity} variant="outline">Remove Liquidity</Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Your Liquidity Positions</CardTitle>
                <CardDescription>You are providing liquidity to 1 pool.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                 <div className="border rounded-lg p-4 flex items-center justify-between">
                     <div className="flex items-center gap-4">
                        <Droplets className="w-8 h-8 text-primary"/>
                        <div>
                            <p className="font-semibold">TRAD / ETH</p>
                            <p className="text-sm text-muted-foreground">1.25 LP Tokens</p>
                        </div>
                     </div>
                     <div className="text-right">
                         <p className="font-semibold">0.5%</p>
                         <p className="text-sm text-muted-foreground">Share of Pool</p>
                     </div>
                      <div className="text-right">
                         <p className="font-semibold">12.50 TRAD</p>
                         <p className="text-sm text-muted-foreground">Fees Earned</p>
                     </div>
                 </div>
            </CardContent>
        </Card>

      </div>
    </div>
  );
}
