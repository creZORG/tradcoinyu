import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, Globe, Star } from "lucide-react";

export function TradPoints() {
  return (
    <section id="tradpoints" className="bg-muted/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Earn Your Stake in the Ecosystem</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
            Before the mainnet launch, you can accumulate TradPoints by engaging with our ecosystem. Every point earned is a step towards your future $TRAD allocation.
          </p>
        </div>
        <div className="mx-auto grid max-w-sm gap-6 py-12 sm:max-w-4xl sm:grid-cols-2 lg:max-w-none lg:grid-cols-3">
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                <Globe className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="mt-4">Tradinta.com</CardTitle>
              <CardDescription className="font-body">The Core Marketplace</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground font-body">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Complete sales as a verified manufacturer.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Make purchases as a verified buyer.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Receive 5-star reviews on transactions.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                <Star className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="mt-4">Trad.co.ke</CardTitle>
              <CardDescription className="font-body">The Community Hub</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground font-body">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Participate in community discussions and polls.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Contribute to educational content and wikis.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Complete quests and challenges announced by the team.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="text-center">
              <div className="mx-auto bg-primary/10 rounded-full p-3 w-fit">
                <Globe className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="mt-4">Partner Sites (e.g., Luna)</CardTitle>
              <CardDescription className="font-body">Ecosystem Expansion</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground font-body">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Engage with integrated partner platforms.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Utilize services that adopt TradCoin for rewards.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <span>Stay tuned for official partner announcements.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
        <div className="text-center">
          <p className="text-muted-foreground font-body">TradPoints will be converted to $TRAD tokens upon the mainnet launch. The more you contribute, the more you earn.</p>
        </div>
      </div>
    </section>
  );
}
