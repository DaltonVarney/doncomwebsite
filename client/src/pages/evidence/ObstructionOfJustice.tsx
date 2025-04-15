import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, ChevronLeft, ExternalLink, File, Ban, UserMinus, Scale } from "lucide-react";
import EvidenceModal from "@/components/sections/EvidenceModal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";

export default function ObstructionOfJustice() {
  const [selectedEvidence, setSelectedEvidence] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState("all");

  const evidenceItems = [
    {
      id: 1,
      title: "Mueller Investigation Interference",
      summary: "Attempts to obstruct the Special Counsel investigation",
      tag: "investigation",
      icon: <Shield className="h-5 w-5 text-blue-500" />,
      badge: "Special Counsel",
      badgeVariant: "default",
      details: {
        description: "Documented instances of interference with the Mueller investigation",
        content: (
          <div className="space-y-6">
            <p>
              The Mueller Report documented at least 10 specific instances where President Trump 
              potentially obstructed justice during the investigation into Russian interference in 
              the 2016 election.
            </p>
            <h3 className="text-lg font-semibold">Key Instances:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Attempted Firing of Mueller</strong>: In June 2017, Trump directed White House Counsel 
                Don McGahn to have the Special Counsel removed. McGahn refused and threatened to resign instead.
              </li>
              <li>
                <strong>Witness Tampering</strong>: Multiple documented instances of potential witness tampering, 
                including public statements about Michael Cohen and Paul Manafort.
              </li>
              <li>
                <strong>Efforts to Curtail Investigation</strong>: Attempted to limit the investigation's scope 
                to only future election interference, not past conduct.
              </li>
              <li>
                <strong>False Statements</strong>: Directed staff to create false records and make false public statements, 
                including asking McGahn to deny that Trump had ordered him to have Mueller removed.
              </li>
            </ul>
            <p className="mt-4">
              While Mueller declined to make a traditional prosecutorial decision due to DOJ policy against 
              indicting a sitting president, he explicitly stated: "If we had confidence that the President 
              clearly did not commit obstruction of justice, we would so state."
            </p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-6">
              "The conclusion that Congress may apply the obstruction laws to the President's corrupt exercise of the powers 
              of office accords with our constitutional system of checks and balances and the principle that no person is above the law." 
              - Mueller Report, Vol. II
            </blockquote>
            <p className="text-sm mt-4">
              Sources: Mueller Report Volumes I & II, Congressional Testimony, FBI Documents
            </p>
          </div>
        ),
      },
    },
    {
      id: 2,
      title: "Document Concealment",
      summary: "Retention and concealment of classified documents",
      tag: "documents",
      icon: <File className="h-5 w-5 text-red-500" />,
      badge: "Criminal Indictment",
      badgeVariant: "destructive",
      details: {
        description: "Details regarding the handling of classified materials",
        content: (
          <div className="space-y-6">
            <p>
              In 2022, federal agents recovered numerous classified documents from Mar-a-Lago that 
              were improperly removed from the White House at the end of Trump's presidency, leading to a 
              criminal indictment in June 2023.
            </p>
            <h3 className="text-lg font-semibold">Evidence:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Intentional Retention</strong>: An indictment alleging willful retention of over 
                100 classified documents containing national defense information
              </li>
              <li>
                <strong>Obstruction</strong>: Charges that Trump obstructed government efforts to recover 
                the documents, including allegedly instructing others to hide or destroy evidence
              </li>
              <li>
                <strong>False Statements</strong>: Trump attorney's certification that all classified 
                documents had been returned, when many more were later found by the FBI
              </li>
              <li>
                <strong>Pattern of Concealment</strong>: Movement of boxes containing classified documents 
                to prevent their discovery by federal officials
              </li>
            </ul>
            <p className="mt-4">
              The 37-count indictment includes charges under the Espionage Act and obstruction of justice statutes. 
              The documents allegedly contained sensitive information regarding nuclear programs, defense vulnerabilities, 
              and military attack plans.
            </p>
            <p className="text-sm mt-6">
              Sources: DOJ Indictment, FBI Affidavit, National Archives Statements
            </p>
          </div>
        ),
      },
    },
    {
      id: 3,
      title: "Congressional Subpoena Defiance",
      summary: "Systematic obstruction of Congressional oversight",
      tag: "congress",
      icon: <Ban className="h-5 w-5 text-amber-500" />,
      badge: "Congressional",
      badgeVariant: "warning",
      details: {
        description: "Record of defiance of legitimate Congressional oversight",
        content: (
          <div className="space-y-6">
            <p>
              During his presidency, Trump established an unprecedented pattern of obstruction 
              of Congressional oversight, including blanket refusals to comply with legitimate 
              Congressional subpoenas.
            </p>
            <h3 className="text-lg font-semibold">Significant Instances:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>First Impeachment Investigation</strong>: Directed all executive branch 
                agencies and officials not to comply with subpoenas, leading to the second article of 
                impeachment for "Obstruction of Congress"
              </li>
              <li>
                <strong>Tax and Financial Records</strong>: Multiple legal challenges to block 
                Congressional subpoenas for financial records, resulting in Supreme Court cases
              </li>
              <li>
                <strong>Witness Intimidation</strong>: Public attacks on witnesses who testified 
                in congressional proceedings
              </li>
              <li>
                <strong>Executive Privilege Claims</strong>: Unprecedented and sweeping assertions 
                of executive privilege beyond traditional boundaries
              </li>
            </ul>
            <p className="mt-4">
              This pattern of obstruction undermined Congress's constitutional oversight function 
              and set dangerous precedents for executive power and accountability.
            </p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-6">
              "President Trump [...] directed the unprecedented, categorical, and indiscriminate defiance 
              of subpoenas issued by the House of Representatives pursuant to its 'sole Power of Impeachment'." 
              - Article II of Impeachment, H.Res.755 (2019)
            </blockquote>
            <p className="text-sm mt-6">
              Sources: House Impeachment Articles, Congressional Records, Supreme Court Opinions (Trump v. Mazars; Trump v. Vance)
            </p>
          </div>
        ),
      },
    },
    {
      id: 4,
      title: "Witness Intimidation",
      summary: "Pattern of intimidating witnesses and whistleblowers",
      tag: "witnesses",
      icon: <UserMinus className="h-5 w-5 text-purple-500" />,
      badge: "Intimidation",
      badgeVariant: "outline",
      details: {
        description: "Evidence of intimidation of witnesses in various proceedings",
        content: (
          <div className="space-y-6">
            <p>
              Throughout various investigations and proceedings, Trump engaged in a 
              pattern of public intimidation of witnesses, whistleblowers, and law enforcement 
              officials, raising serious obstruction of justice concerns.
            </p>
            <h3 className="text-lg font-semibold">Documented Instances:</h3>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Ukraine Whistleblower</strong>: Public demands to identify the anonymous 
                whistleblower, saying they were "close to a spy" and implying punishment
              </li>
              <li>
                <strong>Michael Cohen</strong>: Public attacks against his former lawyer after 
                Cohen agreed to cooperate with investigators, including suggestions that Cohen's 
                family members could face legal jeopardy
              </li>
              <li>
                <strong>Impeachment Witnesses</strong>: Public attacks on officials who testified 
                in impeachment proceedings, including Lieutenant Colonel Alexander Vindman and 
                Ambassador Marie Yovanovitch
              </li>
              <li>
                <strong>DOJ & FBI Officials</strong>: Systematic public intimidation of officials 
                involved in various investigations, including Special Counsel Mueller and former FBI 
                Director James Comey
              </li>
            </ul>
            <p className="mt-4">
              Legal experts have noted that such witness intimidation, even when conducted openly 
              on social media or in public statements, can constitute obstruction of justice and 
              undermine the rule of law.
            </p>
            <blockquote className="border-l-4 border-primary pl-4 italic my-6">
              "Everywhere Marie Yovanovitch went turned bad..." - Trump tweet during Yovanovitch's live testimony
            </blockquote>
            <p className="text-sm mt-6">
              Sources: Congressional Testimony, Public Statements, Social Media Archives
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
          <Shield className="h-8 w-8 text-blue-500" />
          <h1 className="text-4xl font-bold">Obstruction of Justice Evidence</h1>
        </div>
        <p className="text-lg text-muted-foreground mb-6">
          Documentation of efforts to interfere with legal investigations, witness intimidation,
          document concealment, and defiance of congressional oversight. This section details
          evidence of obstruction across multiple investigations and proceedings.
        </p>

        <div className="flex justify-between items-center">
          <Tabs defaultValue="all" className="w-[400px]" onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all">All Evidence</TabsTrigger>
              <TabsTrigger value="investigation">Investigation</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="witnesses">Witnesses</TabsTrigger>
            </TabsList>
          </Tabs>
          
          <a 
            href="https://www.justice.gov/archives/sco/file/1373816/download" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm text-blue-600 hover:underline"
          >
            <ExternalLink className="h-3 w-3" /> Mueller Report Vol. II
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
