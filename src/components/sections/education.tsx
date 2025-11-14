import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BLOCKCHAIN_CONCEPTS } from "@/lib/constants";

export function Education() {
  return (
    <section id="learn" className="bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm font-body">
              Learn
            </div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Blockchain Deep Dive</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed font-body">
              Understanding the technology behind TradCoin is key to appreciating its potential. Explore the core concepts that make our ecosystem possible.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl w-full py-12">
          <Accordion type="single" collapsible className="w-full">
            {BLOCKCHAIN_CONCEPTS.map((concept) => (
              <AccordionItem key={concept.category} value={concept.category}>
                <AccordionTrigger className="font-headline text-lg">{concept.category}</AccordionTrigger>
                <AccordionContent className="font-body">
                  <p className="mb-4 text-muted-foreground">{concept.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {concept.topics.map((topic) => (
                      <div key={topic} className="rounded-full border bg-accent/10 px-3 py-1 text-sm text-accent-foreground/80">
                        {topic}
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
