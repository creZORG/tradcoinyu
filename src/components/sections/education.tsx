import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { BLOCKCHAIN_CONCEPTS } from "@/lib/constants";

export function Education() {
  return (
    <section id="education" className="bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            Learn
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Deconstruct the Stack</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Building a performant Layer 2 requires deep expertise across the entire blockchain stack. Explore the core concepts that power TradCoin and the broader decentralized ecosystem.
          </p>
        </div>
        <div className="mx-auto max-w-3xl mt-12">
          <Accordion type="single" collapsible className="w-full">
            {BLOCKCHAIN_CONCEPTS.map((concept) => (
              <AccordionItem value={concept.category} key={concept.category}>
                <AccordionTrigger className="text-lg font-medium">{concept.category}</AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground pb-4">{concept.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {concept.topics.map((topic) => (
                      <div key={topic} className="rounded-full border border-border bg-secondary/50 px-3 py-1 text-sm text-foreground">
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
