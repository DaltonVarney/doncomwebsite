import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import EvidenceModal from "@/components/sections/EvidenceModal";

export default function FinancialMisconduct() {
  const [selectedEvidence, setSelectedEvidence] = useState<number | null>(null);

  const evidenceItems = [
    {
      id: 1,
      title: "New York Fraud Case",
      summary: "Civil fraud findings in business practices",
      details: {
        description: "Details of the New York Attorney General's fraud case",
        content: (
          <div className="space-y-6">
            <p>
              In September 2023, following a three-year investigation, Judge Arthur Engoron 
              ruled that Donald Trump and his company committed years of financial fraud by 
              manipulating the value of assets to obtain favorable loans and insurance terms.
            </p>
            <h3 className="text-lg font-semibold">Court Findings:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Asset Inflation</strong>: Systematically overstated the value of properties, 
                including Trump Tower, Mar-a-Lago, and various golf courses
              </li>
              <li>
                <strong>False Financial Statements</strong>: Provided fraudulent statements of financial 
                condition to banks and insurers for economic benefit
              </li>
              <li>
                <strong>Apartment Size Misrepresentation</strong>: Claimed Trump Tower penthouse was 30,000 
                square feet when it was actually 10,996 square feet, leading to a $207 million valuation inflation
              </li>
              <li>
                <strong>Tax Benefits</strong>: Improperly claimed tax benefits for conservation easements 
                and development rights
              </li>
            </ul>
            <p className="mt-4">
              In February 2024, Judge Engoron ordered Trump to pay $354 million in penalties plus interest, 
              banned him from serving as an officer or director of any New York corporation for three years, 
              and placed restrictions on his ability to obtain loans from New York financial institutions.
            </p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-6">
              "The documents here clearly contain fraudulent valuations that defendants used in business..." 
              - Judge Arthur Engoron
            </blockquote>
            <p className="text-sm mt-6">
              Sources: New York Supreme Court Decision, NY Attorney General Case Documents, Expert Testimony
            </p>
          </div>
        ),
      },
    },
    {
      id: 2,
      title: "Emoluments Clause Violations",
      summary: "Constitutional violations through business interests",
      details: {
        description: "Documentation of Emoluments Clause violations during presidency",
        content: (
          <div className="space-y-6">
            <p>
              Throughout his presidency, Trump maintained ownership of his business empire, 
              creating unprecedented conflicts of interest and potential violations of the 
              Constitution's Foreign and Domestic Emoluments Clauses.
            </p>
            <h3 className="text-lg font-semibold">Documented Violations:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Foreign Government Patronage</strong>: Multiple foreign governments booked events and 
                accommodations at Trump properties, notably the Trump International Hotel in Washington D.C.
              </li>
              <li>
                <strong>Domestic Government Spending</strong>: Federal agencies spent millions at Trump properties, 
                including Secret Service lodging at above-market rates
              </li>
              <li>
                <strong>Presidential Promotion</strong>: Over 500 documented instances of Trump promoting his 
                private businesses while in office
              </li>
              <li>
                <strong>G7 Summit Proposal</strong>: Attempted to host the G7 Summit at his Doral property in 
                Florida, withdrawn after bipartisan criticism
              </li>
            </ul>
            <p className="mt-4">
              Several lawsuits alleging Emoluments Clause violations were filed during Trump's presidency. 
              While courts did not rule on the merits due to standing or mootness issues, significant evidence 
              of violations was documented.
            </p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-6">
              "No Title of Nobility shall be granted by the United States: And no Person holding any Office 
              of Profit or Trust under them, shall, without the Consent of the Congress, accept of any present, 
              Emolument, Office, or Title, of any kind whatever, from any King, Prince, or foreign State." 
              - U.S. Constitution, Article I, Section 9, Clause 8
            </blockquote>
            <p className="text-sm mt-6">
              Sources: Congressional Oversight Reports, Court Filings, Documented Business Records
            </p>
          </div>
        ),
      },
    },
    {
      id: 3,
      title: "Tax Return Findings",
      summary: "Analysis of tax returns and potential irregularities",
      details: {
        description: "Review of Trump's tax returns after years of concealment",
        content: (
          <div className="space-y-6">
            <p>
              After years of legal battles, Donald Trump's tax returns were obtained by Congress 
              and partially released in December 2022. The House Ways and Means Committee found 
              numerous issues requiring further investigation.
            </p>
            <h3 className="text-lg font-semibold">Key Findings:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Years of Low or No Taxes</strong>: Trump paid no federal income taxes in 2020 and only 
                $750 in 2016 and 2017 despite claiming vast wealth
              </li>
              <li>
                <strong>Business Losses</strong>: Reported losses at many businesses for years, which were used 
                to reduce tax liability
              </li>
              <li>
                <strong>Foreign Bank Accounts</strong>: Maintained bank accounts in China, Ireland, and the UK 
                while serving as president
              </li>
              <li>
                <strong>Audit Failures</strong>: The IRS failed to audit Trump's returns for the first two years 
                of his presidency despite a mandatory audit program
              </li>
            </ul>
            <p className="mt-4">
              The Joint Committee on Taxation identified multiple areas requiring further examination, 
              including questionable loan arrangements between Trump and his children, potentially improper 
              deductions, and suspect business structures.
            </p>
            <p className="text-sm mt-6">
              Sources: House Ways and Means Committee Report, Joint Committee on Taxation Analysis, IRS Documents
            </p>
          </div>
        ),
      },
    },
    {
      id: 4,
      title: "Charity Misuse",
      summary: "Improper use of charitable foundation funds",
      details: {
        description: "Legal action regarding misuse of Trump Foundation",
        content: (
          <div className="space-y-6">
            <p>
              In 2019, Donald Trump was ordered to pay $2 million in damages for misusing funds 
              from his charitable foundation. The Trump Foundation was dissolved under court supervision 
              after the New York Attorney General's investigation.
            </p>
            <h3 className="text-lg font-semibold">Documented Abuses:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Campaign Coordination</strong>: Using the charity for political purposes, including 
                a $2.8 million fundraiser that functioned as a campaign event
              </li>
              <li>
                <strong>Self-Dealing</strong>: Using foundation funds to purchase a $10,000 portrait of Trump 
                and a $7 sports memorabilia item
              </li>
              <li>
                <strong>Business Debts</strong>: Using charity funds to settle legal obligations of his businesses, 
                including $158,000 to resolve a lawsuit against Trump National Golf Club
              </li>
              <li>
                <strong>Board Neglect</strong>: The foundation's board, which included Trump's children, failed to 
                meet for 19 years and provided no oversight of expenditures
              </li>
            </ul>
            <p className="mt-4">
              As part of the settlement, Trump admitted to misusing foundation funds and agreed to restrictions 
              on future charitable service. His children were required to undergo mandatory training on the duties 
              of charity officers.
            </p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-6">
              "Mr. Trump's campaign staff, rather than the Foundation, directed the timing, recipients, and amounts 
              of grants." - New York Supreme Court Decision
            </blockquote>
            <p className="text-sm mt-6">
              Sources: NY Attorney General Investigation, Court Settlement Documents, Foundation Tax Records
            </p>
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
