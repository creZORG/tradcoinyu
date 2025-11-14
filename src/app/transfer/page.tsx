'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Send } from "lucide-react";

export default function TransferPage() {
  const { toast } = useToast();

  const handleTransfer = () => {
    toast({
      title: "Transfer Sent!",
      description: "100 TRAD has been sent to 0xABCD...EFGH.",
    });
  };

  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Transfer Tokens</h2>
      </div>
      <p className="text-muted-foreground">
        Send TRAD tokens to another wallet on the testnet.
      </p>

      <div className="flex justify-center py-12">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Send TRAD</CardTitle>
            <CardDescription>Enter the recipient details below.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="recipient">Recipient Address</Label>
              <Input id="recipient" placeholder="0x..." />
            </div>
             <div className="space-y-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" placeholder="0.00 TRAD" />
              <p className="text-xs text-muted-foreground text-right">
                Your Balance: 10,000 TRAD
              </p>
            </div>
            <Button className="w-full text-lg" size="lg" onClick={handleTransfer}>
                <Send className="mr-2 h-5 w-5"/> Send
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
