import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Landmark, 
  ChevronLeft, 
  ExternalLink, 
  Phone, 
  Building, 
  AlertCircle, 
  Globe
} from "lucide-react";
import EvidenceModal from "@/components/sections/EvidenceModal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

export default function AbuseOfPower() {
  const [selectedEvidence, setSelectedEvidence] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState("all");

  const evidenceItems = [
    {
      id: 1,
      title: "Ukraine Phone Call",
      summary: "Soliciting foreign interference in the 2020 election",
      tag: "impeachment",
      icon: <Phone className="h-5 w-5 text-amber-500" />,
      badge: "Impeachment",
      badgeVariant: "warning",
      details: {
        description: "Detailed examination of the July 25, 2019 phone call",
        content: (
          <div className="space-y-6">
            <p>
              On July 25, 2019, President Trump made a phone call to Ukrainian
              President Volodymyr Zelenskyy, during which he requested an investigation
              into political rival Joe Biden and his son Hunter Biden. This call became the basis 
              for the first impeachment inquiry.
            </p>
            <h3 className="text-lg font-semibold">Key Points:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>Conditioning approximately $400 million in military aid on political favors</li>
              <li>Abuse of presidential power for personal political gain rather than national interest</li>
              <li>Violation of campaign finance laws by soliciting foreign contribution to campaign</li>
              <li>Multiple officials, including Lt. Col. Alexander Vindman and Ambassador Gordon Sondland, provided corroborating testimony</li>
            </ul>
            <h3 className="text-lg font-semibold mt-4">Official Findings:</h3>
            <p className="mb-2">The House of Representatives impeached President Trump on December 18, 2019, on these charges:</p>
            <ol className="list-decimal pl-6 space-y-2">
              <li>Abuse of power</li>
              <li>Obstruction of Congress</li>
            </ol>
            <blockquote className="border-l-4 border-primary pl-4 italic my-6">
              "I would like you to do us a favor though..." - President Trump to President Zelenskyy
            </blockquote>
            <p className="text-sm">
              Sources: House Impeachment Report (2019), White House Call Transcript (declassified), Congressional Testimony
            </p>
          </div>
        ),
      },
    },
    {
      id: 2,
      title: "Misuse of Federal Agencies",
      summary: "Political weaponization of government departments",
      tag: "agencies",
      icon: <Building className="h-5 w-5 text-blue-500" />,
      badge: "Federal Agencies",
      badgeVariant: "default",
      details: {
        description: "Documented instances of misusing federal powers for political purposes",
        content: (
          <div className="space-y-6">
            <p>
              Throughout his presidency, evidence indicates that President Trump repeatedly
              attempted to use federal agencies to target political opponents and advance personal interests.
            </p>
            <h3 className="text-lg font-semibold">Documented Cases:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Department of Justice Interference</strong>: Pressuring the DOJ to investigate political 
                opponents and protect allies, including the firing of FBI Director James Comey
              </li>
              <li>
                <strong>CDC and COVID-19 Response</strong>: Political pressure on public health officials 
                to downplay the pandemic and alter scientific guidance
              </li>
              <li>
                <strong>Intelligence Community</strong>: Removal of inspectors general who raised concerns about administration actions
              </li>
              <li>
                <strong>Department of Homeland Security</strong>: Politicization of security briefings and deployment of federal agents to Portland 
                against the wishes of local officials
              </li>
            </ul>
            <blockquote className="border-l-4 border-primary pl-4 italic my-6">
              "I need you to do me a favor" - Reported statement to Acting Attorney General regarding investigation of political opponents
            </blockquote>
            <p className="text-sm">
              Sources: Inspector General Reports, Congressional Testimony, DOJ Documents
            </p>
          </div>
        ),
      },
    },
    {
      id: 3,
      title: "Hatch Act Violations",
      summary: "Systematic violations of federal ethics law",
      tag: "ethics",
      icon: <AlertCircle className="h-5 w-5 text-red-500" />,
      badge: "Ethics Violations",
      badgeVariant: "destructive",
      details: {
        description: "Record of Hatch Act violations within the Trump administration",
        content: (
          <div className="space-y-6">
            <p>
              The Hatch Act prohibits federal employees from engaging in political activities 
              while performing their official duties. The Trump administration saw unprecedented 
              violations of this ethical standard.
            </p>
            <h3 className="text-lg font-semibold">Significant Violations:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>2020 Republican National Convention</strong>: Holding official government events 
                at the White House for campaign purposes, including acceptance speech and naturalization ceremony
              </li>
              <li>
                <strong>Senior Officials</strong>: At least 13 senior Trump administration officials violated 
                the Hatch Act, including Kellyanne Conway, who was recommended for removal by the Office of Special Counsel
              </li>
              <li>
                <strong>Systematic Disregard</strong>: The OSC noted a "willful disregard for the law" within the 
                administration regarding Hatch Act compliance
              </li>
            </ul>
            <p className="mt-4">
              The Office of Special Counsel (OSC), an independent federal investigative agency, 
              documented multiple violations and issued formal reports on several officials.
            </p>
            <p className="text-sm mt-6">
              Sources: Office of Special Counsel Reports (2017-2021), House Committee on Oversight and Reform Documents
            </p>
          </div>
        ),
      },
    },
    {
      id: 4,
      title: "Foreign Policy Manipulation",
      summary: "Using foreign policy for personal political benefit",
      tag: "foreign",
      icon: <Globe className="h-5 w-5 text-green-500" />,
      badge: "Foreign Policy",
      badgeVariant: "outline",
      details: {
        description: "Examples of foreign policy decisions driven by personal rather than national interests",
        content: (
          <div className="space-y-6">
            <p>
              Evidence suggests President Trump repeatedly made foreign policy decisions based 
              on personal or financial interests rather than national security considerations.
            </p>
            <h3 className="text-lg font-semibold">Key Examples:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Saudi Arabia</strong>: Maintaining support despite intelligence implicating Saudi 
                leadership in the murder of journalist Jamal Khashoggi, while citing business relationships
              </li>
              <li>
                <strong>Turkey</strong>: Abrupt withdrawal of U.S. forces from Northern Syria following calls 
                with President Erdogan, against military advice and endangering Kurdish allies
              </li>
              <li>
                <strong>Russia</strong>: Consistent reluctance to criticize Vladimir Putin despite intelligence 
                community assessments regarding election interference and other hostile actions
              </li>
              <li>
                <strong>China</strong>: Fluctuating positions on trade and human rights issues amid reports of 
                seeking personal business advantages
              </li>
            </ul>
            <p className="mt-4">
              Multiple senior officials, including former National Security Advisor John Bolton and 
              Defense Secretary James Mattis, have documented these concerns in memoirs and public statements.
            </p>
            <p className="text-sm mt-6">
              Sources: Congressional Testimony, Intelligence Community Assessments, Memoirs of Former Officials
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
          <Landmark className="h-8 w-8 text-purple-500" />
          <h1 className="text-4xl font-bold">Abuse of Power Evidence</h1>
        </div>
        <p className="text-lg text-muted-foreground mb-6">
          Evidence of the misuse of presidential authority for personal gain, including 
          improper influence over federal agencies, violations of ethics laws, and foreign 
          policy decisions driven by personal rather than national interests.
        </p>

        <div className="flex justify-between items-center">
          <Tabs defaultValue="all" className="w-[400px]" onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all">All Evidence</TabsTrigger>
              <TabsTrigger value="impeachment">Impeachment</TabsTrigger>
              <TabsTrigger value="agencies">Agencies</TabsTrigger>
              <TabsTrigger value="ethics">Ethics</TabsTrigger>
            </TabsList>
          </Tabs>
          
          <a 
            href="https://www.congress.gov/116/crpt/hrpt346/CRPT-116hrpt346.pdf" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
          >
            <ExternalLink className="h-3 w-3" /> House Impeachment Report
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
