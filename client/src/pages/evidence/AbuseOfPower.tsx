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
