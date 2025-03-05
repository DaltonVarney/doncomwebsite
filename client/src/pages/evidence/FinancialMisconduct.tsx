import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import EvidenceModal from "@/components/sections/EvidenceModal";

export default function FinancialMisconduct() {
  const [selectedEvidence, setSelectedEvidence] = useState<number | null>(null);

  const evidenceItems = [
    {
      id: 1,
      title: "Tax Fraud Investigation",
      summary: "Evidence of financial fraud and tax evasion",
      details: {
        description: "Details of the New York Attorney General's investigation",
        content: (
          <div className="space-y-6">
            <p>
              Comprehensive investigation by the New York Attorney General's office
              revealing a pattern of fraudulent business practices and tax evasion.
            </p>
            <h3 className="text-lg font-semibold">Key Findings:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Misrepresentation of asset values</li>
              <li>Tax fraud allegations</li>
              <li>Fraudulent business practices</li>
            </ul>
          </div>
        ),
      },
    },
    {
      id: 2,
      title: "Business Conflicts",
      summary: "Conflicts of interest and emoluments violations",
      details: {
        description: "Documentation of business conflicts during presidency",
        content: (
          <div className="space-y-6">
            <p>
              Evidence of violations of the Emoluments Clause and profiting from
              the presidency through business interests.
            </p>
            <h3 className="text-lg font-semibold">Documented Issues:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Foreign government payments to Trump properties</li>
              <li>Use of position for private gain</li>
              <li>Failure to divest from business interests</li>
            </ul>
          </div>
        ),
      },
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Financial Misconduct Evidence</h1>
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
