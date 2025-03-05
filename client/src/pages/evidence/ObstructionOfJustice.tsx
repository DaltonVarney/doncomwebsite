import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import EvidenceModal from "@/components/sections/EvidenceModal";

export default function ObstructionOfJustice() {
  const [selectedEvidence, setSelectedEvidence] = useState<number | null>(null);

  const evidenceItems = [
    {
      id: 1,
      title: "Mueller Investigation Interference",
      summary: "Attempts to obstruct the Special Counsel investigation",
      details: {
        description: "Documented instances of interference with the Mueller investigation",
        content: (
          <div className="space-y-6">
            <p>
              Multiple documented attempts to interfere with Special Counsel Robert Mueller's
              investigation into Russian interference in the 2016 election.
            </p>
            <h3 className="text-lg font-semibold">Key Instances:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Attempted firing of Special Counsel Mueller</li>
              <li>Witness tampering and intimidation</li>
              <li>Public attacks on the investigation's legitimacy</li>
            </ul>
            <blockquote className="border-l-4 border-primary pl-4 italic">
              "The investigation established that the Russian government perceived it would benefit from a Trump presidency..." - Mueller Report
            </blockquote>
          </div>
        ),
      },
    },
    {
      id: 2,
      title: "Document Concealment",
      summary: "Retention and concealment of classified documents",
      details: {
        description: "Details regarding the handling of classified materials",
        content: (
          <div className="space-y-6">
            <p>
              Investigation into the retention and handling of classified documents
              at Mar-a-Lago after leaving office.
            </p>
            <h3 className="text-lg font-semibold">Evidence:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Failure to comply with subpoenas</li>
              <li>Obstruction of justice charges</li>
              <li>Pattern of concealment</li>
            </ul>
          </div>
        ),
      },
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Obstruction of Justice Evidence</h1>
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
