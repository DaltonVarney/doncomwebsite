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
              The House of Representatives impeached President Trump for "incitement of insurrection" 
              related to his actions before and during the January 6, 2021 Capitol attack. The impeachment 
              article cited a pattern of false statements about election fraud that culminated in the violence.
            </p>
            <h3 className="text-lg font-semibold">Key Evidence:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Months of False Claims</strong>: Systematic promotion of false claims about election fraud 
                despite 60+ court cases rejecting these claims
              </li>
              <li>
                <strong>Pressure on State Officials</strong>: Recorded call with Georgia Secretary of State asking 
                him to "find 11,780 votes"
              </li>
              <li>
                <strong>January 6th Speech</strong>: Inflammatory rhetoric at the "Stop the Steal" rally, including 
                telling supporters to "fight like hell" and march to the Capitol
              </li>
              <li>
                <strong>Tweets During Attack</strong>: Social media posts during the violence that continued to falsely 
                claim the election was stolen and criticized Vice President Pence
              </li>
            </ul>
            <h3 className="text-lg font-semibold mt-4">Congressional Findings:</h3>
            <p>
              The January 6th Committee's final report concluded that President Trump was the "central cause" of the Capitol attack, 
              finding that he engaged in a "multi-part conspiracy" to overturn the election results.
            </p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-6">
              "We fight like hell. And if you don't fight like hell, you're not going to have a country anymore." 
              - President Trump, January 6th Speech
            </blockquote>
            <p className="text-sm mt-6">
              Sources: House Impeachment Article, January 6th Committee Final Report, Rally Transcript, Court Documents
            </p>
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
              The January 6th Committee documented that for 187 minutes during the Capitol attack, 
              President Trump refused to take action to stop the violence despite urgent pleas from 
              staff, family members, and allies.
            </p>
            <h3 className="text-lg font-semibold">Timeline of Inaction:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>1:10 PM</strong>: Trump concludes his speech as rioters begin pushing past barricades
              </li>
              <li>
                <strong>1:25-2:00 PM</strong>: Rioters breach Capitol perimeter; Trump returns to White House
              </li>
              <li>
                <strong>2:13 PM</strong>: Capitol building breached; Vice President Pence evacuated
              </li>
              <li>
                <strong>2:24 PM</strong>: Trump tweets criticism of Pence as rioters hunt for him in the Capitol
              </li>
              <li>
                <strong>2:30-4:00 PM</strong>: Multiple aides, family members, and Republican lawmakers plead 
                with Trump to make a statement calling off his supporters
              </li>
              <li>
                <strong>4:17 PM</strong>: Trump finally releases video telling rioters to go home, while still claiming 
                election was stolen and telling rioters "We love you. You're very special."
              </li>
            </ul>
            <h3 className="text-lg font-semibold mt-4">Key Testimony:</h3>
            <p>
              Multiple White House staff testified about Trump watching the riot on television while refusing requests 
              to intervene. According to testimony, Trump said: "They're doing what they should be doing."
            </p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-6">
              "The President didn't fail to act... He chose not to act." - Rep. Adam Kinzinger, January 6th Committee Member
            </blockquote>
            <p className="text-sm mt-6">
              Sources: January 6th Committee Hearings & Final Report, White House Staff Testimony, Secret Service Communications
            </p>
          </div>
        ),
      },
    },
    {
      id: 3,
      title: "Multi-Part Conspiracy",
      summary: "Coordinated plan to overturn election results",
      details: {
        description: "Evidence of a coordinated effort to reject legitimate election results",
        content: (
          <div className="space-y-6">
            <p>
              The January 6th Committee concluded that the Capitol attack was the culmination of a 
              multi-part plan to overturn the 2020 election, with President Trump at the center of 
              these efforts.
            </p>
            <h3 className="text-lg font-semibold">Components of the Plan:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>False Fraud Claims</strong>: Spreading disinformation about election results despite 
                being repeatedly told by his own officials that claims were false
              </li>
              <li>
                <strong>Pressure Campaign</strong>: Attempting to coerce state officials and the Department of Justice 
                to support false election claims
              </li>
              <li>
                <strong>Fake Electors Scheme</strong>: Organizing slates of false electors in states Biden won to 
                create impression of disputed results
              </li>
              <li>
                <strong>Pressuring Pence</strong>: Attempting to convince Vice President Pence to illegally reject 
                electoral votes during the January 6th certification
              </li>
              <li>
                <strong>Summoning the Mob</strong>: Calling supporters to Washington D.C. for January 6th and 
                directing them to the Capitol
              </li>
            </ul>
            <p className="mt-4">
              This systematic effort involved coordination with multiple outside lawyers, political advisors, 
              and supporters to subvert the electoral process through various means.
            </p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-6">
              "The Select Committee concludes that the cause of the January 6th was one man, former President Donald Trump." 
              - January 6th Committee Final Report
            </blockquote>
            <p className="text-sm mt-6">
              Sources: January 6th Committee Final Report, DOJ Court Filings, Sworn Testimony
            </p>
          </div>
        ),
      },
    },
    {
      id: 4,
      title: "Electoral Count Act Violation",
      summary: "Attempts to manipulate electoral certification",
      details: {
        description: "Efforts to subvert the legal electoral certification process",
        content: (
          <div className="space-y-6">
            <p>
              President Trump and his allies attempted to exploit perceived ambiguities in the 
              Electoral Count Act to overturn the election results during the January 6th 
              certification process.
            </p>
            <h3 className="text-lg font-semibold">Key Actions:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Pence Pressure Campaign</strong>: Extensive efforts to convince Vice President Pence 
                that he had authority to reject electoral votes, despite legal advisors confirming this was false
              </li>
              <li>
                <strong>John Eastman Memo</strong>: Legal strategy document outlining plan for Pence to 
                reject electors or delay certification, which Eastman later acknowledged was illegal
              </li>
              <li>
                <strong>Alternate Slates</strong>: Creation of fraudulent electoral certificates in seven states 
                Biden won to create pretext for rejecting legitimate electors
              </li>
              <li>
                <strong>Congressional Objections</strong>: Coordinated plan to have Republican lawmakers object to 
                certification of certain states' electoral votes
              </li>
            </ul>
            <p className="mt-4">
              Federal Judge David Carter ruled that Trump and Eastman "more likely than not" committed 
              federal crimes in this effort, including obstruction of an official proceeding and conspiracy 
              to defraud the United States.
            </p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-6">
              "A coup in search of a legal theory." - Federal Judge David Carter, describing the Eastman plan
            </blockquote>
            <p className="text-sm mt-6">
              Sources: Federal Court Rulings, January 6th Committee Evidence, Eastman Memo, White House Communications
            </p>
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
