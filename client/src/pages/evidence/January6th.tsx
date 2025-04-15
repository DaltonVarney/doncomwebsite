import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, ChevronLeft, ExternalLink, Clock, FileText, Scale, Flag } from "lucide-react";
import EvidenceModal from "@/components/sections/EvidenceModal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

export default function January6th() {
  const [selectedEvidence, setSelectedEvidence] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState("all");

  const evidenceItems = [
    {
      id: 1,
      title: "Incitement of Insurrection",
      summary: "Actions leading to the January 6th Capitol attack",
      tag: "statements",
      icon: <AlertTriangle className="h-5 w-5 text-red-500" />,
      badge: "High Severity",
      badgeVariant: "destructive",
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
      tag: "inaction",
      icon: <Clock className="h-5 w-5 text-amber-500" />,
      badge: "Timeline",
      badgeVariant: "warning",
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
      tag: "conspiracy",
      icon: <FileText className="h-5 w-5 text-blue-500" />,
      badge: "Documentation",
      badgeVariant: "default",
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
      tag: "legal",
      icon: <Scale className="h-5 w-5 text-purple-500" />,
      badge: "Legal Analysis",
      badgeVariant: "outline",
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

  // Filter evidence items based on active tab
  const filteredEvidence = activeTab === "all" 
    ? evidenceItems 
    : evidenceItems.filter(item => item.tag === activeTab);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex items-center gap-2 mb-6">
        <Link href="/evidence">
          <Button variant="ghost" size="sm" className="gap-1">
            <ChevronLeft className="h-4 w-4" /> Back to Categories
          </Button>
        </Link>
      </div>
      
      <div className="max-w-3xl mx-auto mb-12">
        <div className="flex items-center gap-3 mb-4">
          <AlertTriangle className="h-8 w-8 text-red-500" />
          <h1 className="text-4xl font-bold">January 6th Evidence</h1>
        </div>
        <p className="text-lg text-muted-foreground mb-6">
          Documented evidence related to the January 6th, 2021 Capitol attack and attempts
          to overturn the 2020 presidential election. This section includes official committee findings,
          testimony, and legal analyses.
        </p>

        <div className="flex justify-between items-center">
          <Tabs defaultValue="all" className="w-[400px]" onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all">All Evidence</TabsTrigger>
              <TabsTrigger value="statements">Statements</TabsTrigger>
              <TabsTrigger value="inaction">Timeline</TabsTrigger>
              <TabsTrigger value="legal">Legal</TabsTrigger>
            </TabsList>
          </Tabs>
          
          <a 
            href="https://january6th.house.gov/sites/democrats.january6th.house.gov/files/Report_FinalReport_Jan6SelectCommittee.pdf" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
          >
            <ExternalLink className="h-3 w-3" /> Full Committee Report
          </a>
        </div>
        
        <Separator className="my-6" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filteredEvidence.map((item) => (
          <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-all border-l-4 border-l-primary">
            <CardHeader className="flex flex-row items-center gap-3 pb-2">
              <div className="p-2 rounded-full bg-primary/10">
                {item.icon}
              </div>
              <div>
                <CardTitle className="text-xl">{item.title}</CardTitle>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant={item.badgeVariant as any}>{item.badge}</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base mb-4">
                {item.summary}
              </CardDescription>
            </CardContent>
            <CardFooter className="bg-muted/30 pt-3">
              <Button 
                onClick={() => setSelectedEvidence(item.id)}
                className="w-full"
              >
                View Detailed Evidence
              </Button>
            </CardFooter>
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
