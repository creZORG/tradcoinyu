'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { getUtilitySuggestions, FormState } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { BLOCKCHAIN_CONCEPTS_STRING, TRADINTA_DESCRIPTION, TOKEN_UTILITY_GOALS } from '@/lib/constants';
import { useEffect, useRef } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
      Generate Suggestions
    </Button>
  );
}

export function UtilityTool() {
  const initialState: FormState = { message: "", data: undefined };
  const [state, formAction] = useFormState(getUtilitySuggestions, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.message === "Error") {
      const errorMsg = state.issues?.[0] || 'An unexpected error occurred.';
      toast({
        variant: "destructive",
        title: "Generation Failed",
        description: errorMsg,
      });
    }
    if (state.message === "Success") {
      toast({
        title: "Suggestions Generated!",
        description: "Your new utility models are ready below.",
      });
      formRef.current?.reset();
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, [state, toast]);
  

  return (
    <section id="utility-tool" className="bg-muted/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-background px-3 py-1 text-sm font-body">
              Utility & Tokenomics Engine
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Design the Future of Value</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
              Brainstorm novel economic models and token utility. Our AI, trained on advanced blockchain architecture and tokenomic design, helps you explore and innovate. Define your goals and let the engine propose sophisticated, value-driven solutions.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl w-full py-12">
          <Card>
            <form ref={formRef} action={formAction}>
              <CardHeader>
                <CardTitle>TradCoin Utility & Tokenomics Engine</CardTitle>
                <CardDescription className="font-body">
                  Define high-level economic goals and let our AI generate innovative utility and tokenomics models.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="tokenUtilityGoals">Economic & Utility Goals</Label>
                  <Textarea
                    id="tokenUtilityGoals"
                    name="tokenUtilityGoals"
                    placeholder="e.g., Incentivize long-term staking, fund public goods, create a deflationary fee mechanism..."
                    defaultValue={TOKEN_UTILITY_GOALS}
                    rows={4}
                    required
                  />
                  {state.fields?.tokenUtilityGoals && <p className="text-sm text-destructive">{state.fields.tokenUtilityGoals}</p>}
                </div>
                <input type="hidden" name="blockchainConcepts" value={BLOCKCHAIN_CONCEPTS_STRING} />
                <input type="hidden" name="tradintaDescription" value={TRADINTA_DESCRIPTION} />
              </CardContent>
              <CardFooter>
                <SubmitButton />
              </CardFooter>
            </form>
          </Card>

          {state.data && (
            <div ref={resultRef} className="mt-8">
              <Card className="shadow-lg animate-in fade-in-50">
                <CardHeader>
                  <CardTitle>AI-Generated Economic Models</CardTitle>
                  <CardDescription className="font-body">Here are some innovative utility and tokenomics ideas for TradCoin.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap font-body text-card-foreground/90">
                    {state.data.suggestedUtilities}
                  </p>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
