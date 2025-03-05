import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";

export default function Evidence() {
  const evidenceCategories = [
    {
      title: "Constitutional Violations",
      items: [
        {
          claim: "Violation of Oath of Office",
          evidence: "Details of specific violations...",
          sources: ["Source 1", "Source 2"],
        },
        // Add more evidence items
      ],
    },
    // Add more categories
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Evidence</h1>

        <div className="space-y-8">
          {evidenceCategories.map((category) => (
            <Card key={category.title}>
              <CardContent className="pt-6">
                <h2 className="text-2xl font-semibold mb-4">{category.title}</h2>
                
                <Accordion type="single" collapsible>
                  {category.items.map((item, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger>{item.claim}</AccordionTrigger>
                      <AccordionContent>
                        <p className="mb-4">{item.evidence}</p>
                        <div className="text-sm text-muted-foreground">
                          <strong>Sources:</strong>
                          <ul className="list-disc pl-4">
                            {item.sources.map((source, idx) => (
                              <li key={idx}>{source}</li>
                            ))}
                          </ul>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
