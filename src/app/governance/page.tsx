'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Scale, MessageSquarePlus } from "lucide-react";

const proposals = [
    {
        id: "TGP-007",
        title: "Increase Validator Set Size",
        status: "active",
        description: "Proposal to increase the active validator set from 100 to 125 to improve decentralization and network security.",
        votesFor: 78,
        votesAgainst: 22,
    },
    {
        id: "TGP-006",
        title: "Community Grants Program - Wave 2",
        status: "passed",
        description: "Allocate 500,000 TRAD from the treasury to fund the second wave of community and ecosystem grants.",
        votesFor: 91,
        votesAgainst: 9,
    },
    {
        id: "TGP-005",
        title: "Reduce Staking Unbonding Period",
        status: "failed",
        description: "Proposal to reduce the staking unbonding period from 14 days to 7 days.",
        votesFor: 45,
        votesAgainst: 55,
    }
]

export default function GovernancePage() {
  return (
    <div className="flex-1 space-y-4 p-4 pt-6 md:p-8">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Governance</h2>
          <p className="text-muted-foreground">
            Participate in the future of TradCoin by voting on proposals.
          </p>
        </div>
        <Button>
          <MessageSquarePlus className="mr-2 h-4 w-4" />
          New Proposal
        </Button>
      </div>

      <div className="space-y-6">
        {proposals.map((proposal) => (
            <Card key={proposal.id}>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-xl">{proposal.title}</CardTitle>
                        <Badge variant={
                            proposal.status === 'active' ? 'default' : 
                            proposal.status === 'passed' ? 'secondary' : 'destructive'
                        } className="capitalize">{proposal.status}</Badge>
                    </div>
                    <CardDescription>{proposal.id} • {proposal.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                   <div>
                        <div className="flex justify-between mb-2 text-sm font-medium">
                            <span>For ({proposal.votesFor}%)</span>
                            <span>Against ({proposal.votesAgainst}%)</span>
                        </div>
                        <Progress value={proposal.votesFor} />
                   </div>
                    {proposal.status === 'active' && (
                        <div className="flex gap-4">
                            <Button className="w-full">Vote For</Button>
                            <Button variant="secondary" className="w-full">Vote Against</Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        ))}
      </div>

    </div>
  );
}
