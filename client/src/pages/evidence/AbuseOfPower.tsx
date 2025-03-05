import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import EvidenceModal from "@/components/sections/EvidenceModal";

export default function AbuseOfPower() {
  const [selectedEvidence, setSelectedEvidence] = useState<number | null>(null);

  const evidenceItems = [
    {
      id: 1,
      title: "Ukraine Phone Call",
      summary: "Soliciting foreign interference in the 2020 election",
      details: {
        description: "Detailed examination of the July 25, 2019 phone call",
        content: (
          <div className="space-y-6">
            <p>
              On July 25, 2019, President Trump made a phone call to Ukrainian
              President Volodymyr Zelenskyy, during which he requested an investigation
              into political rival Joe Biden and his son Hunter Biden.
            </p>
            <h3 className="text-lg font-semibold">Key Points:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Conditioning military aid on political favors</li>
              <li>Abuse of presidential power for personal political gain</li>
              <li>Violation of campaign finance laws</li>
            </ul>
            <blockquote className="border-l-4 border-primary pl-4 italic">
              "I would like you to do us a favor though..." - President Trump
            </blockquote>
          </div>
        ),
      },
    },
    // Add more evidence items
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Abuse of Power Evidence</h1>
      <div className="grid md:grid-cols-2 gap-6">
        {evidenceItems.map((item) => (
          <Card key={item.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4">{item.summary}</p>
              <Button onClick={() => setSelectedEvidence(item.id)}>
                View Details
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedEvidence !== null && (
        <EvidenceModal
          isOpen={true}
          onClose={() => setSelectedEvidence(null)}
          title={evidenceItems[selectedEvidence - 1].title}
          description={evidenceItems[selectedEvidence - 1].details.description}
          content={evidenceItems[selectedEvidence - 1].details.content}
        />
      )}
    </div>
  );
}
