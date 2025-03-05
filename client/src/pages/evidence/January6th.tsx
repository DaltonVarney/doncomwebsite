import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import EvidenceModal from "@/components/sections/EvidenceModal";

export default function January6th() {
  const [selectedEvidence, setSelectedEvidence] = useState<number | null>(null);

  const evidenceItems = [
    {
      id: 1,
      title: "Incitement of Insurrection",
      summary: "Actions leading to the January 6th Capitol attack",
      details: {
        description: "Timeline and evidence of incitement",
        content: (
          <div className="space-y-6">
            <p>
              Detailed examination of actions and statements leading up to and
              during the January 6th attack on the U.S. Capitol.
            </p>
            <h3 className="text-lg font-semibold">Key Evidence:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Pre-attack rhetoric and false election claims</li>
              <li>January 6th speech and calls to action</li>
              <li>Delayed response to violence</li>
            </ul>
            <blockquote className="border-l-4 border-primary pl-4 italic">
              "We fight like hell. And if you don't fight like hell, you're not going to have a country anymore."
            </blockquote>
          </div>
        ),
      },
    },
    {
      id: 2,
      title: "Dereliction of Duty",
      summary: "Failure to act during the Capitol attack",
      details: {
        description: "Evidence of inaction during the insurrection",
        content: (
          <div className="space-y-6">
            <p>
              Documentation of the 187 minutes of inaction while the Capitol was
              under attack, despite pleas from staff, family, and allies.
            </p>
            <h3 className="text-lg font-semibold">Timeline:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Ignored requests to call off supporters</li>
              <li>Delayed deployment of National Guard</li>
              <li>Continued inflammatory statements</li>
            </ul>
          </div>
        ),
      },
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">January 6th Evidence</h1>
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
