import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Link } from "wouter";
import { FixedSizeList as List } from "react-window";
import { useRef, useState, useEffect } from "react";
// Import custom styles for timeline
import "../styles/timeline.css";

// Define the shape of an event
interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  category: string;
}

export default function Timeline() {
  // State to track window dimensions
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  // Setup container dimensions measurement
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: window.innerHeight * 0.7, // 70% of viewport height
        });
      }
    };

    // Initial measurement
    updateDimensions();

    // Update on resize
    window.addEventListener("resize", updateDimensions);

    // Cleanup
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  // Handle filter toggling
  const toggleFilter = (category: string) => {
    setActiveFilters((prevFilters) => {
      if (prevFilters.includes(category)) {
        return prevFilters.filter((f) => f !== category);
      } else {
        return [...prevFilters, category];
      }
    });
  };

  // Categorizing impeachable events
  const categories = {
    abuse: "Abuse of Power",
    obstruction: "Obstruction of Justice",
    financial: "Financial Misconduct",
    january6: "January 6th Events",
    other: "Other Potential Offenses",
  };

  // Color mapping for badges
  const categoryColors = {
    abuse: "bg-red-100 text-red-800 hover:bg-red-100",
    obstruction: "bg-blue-100 text-blue-800 hover:bg-blue-100",
    financial: "bg-green-100 text-green-800 hover:bg-green-100",
    january6: "bg-purple-100 text-purple-800 hover:bg-purple-100",
    other: "bg-gray-100 text-gray-800 hover:bg-gray-100",
  };

  const events = [
    // 2017 Events
    {
      date: "January 20, 2017",
      title: "Trump Inauguration and Emoluments Concerns Begin",
      description:
        "From day one of his presidency, Trump refused to divest from his businesses, raising concerns about violations of the Constitution's Emoluments Clauses, which prohibit a president from accepting payments or benefits from foreign or domestic governments.",
      category: "financial",
    },
    {
      date: "January 27, 2017",
      title: "First Muslim Ban Executive Order",
      description:
        "Trump signed Executive Order 13769, restricting travel from seven Muslim-majority countries. This raised concerns about abuse of executive power and discriminatory intent based on religion.",
      category: "abuse",
    },
    {
      date: "February 13, 2017",
      title: "Firing of Michael Flynn",
      description:
        "National Security Advisor Michael Flynn resigned after it was revealed he lied about communications with the Russian ambassador. Trump later allegedly asked FBI Director James Comey to drop the investigation into Flynn.",
      category: "obstruction",
    },
    {
      date: "May 9, 2017",
      title: "Firing of FBI Director James Comey",
      description:
        "Trump fired FBI Director James Comey, who was leading the investigation into Russian interference in the 2016 election and possible collusion with the Trump campaign. Trump later admitted on national television that he considered 'this Russia thing' when deciding to fire Comey.",
      category: "obstruction",
    },
    {
      date: "May 17, 2017",
      title: "Appointment of Special Counsel Robert Mueller",
      description:
        "Deputy Attorney General Rod Rosenstein appointed Robert Mueller as Special Counsel to investigate Russian interference in the 2016 election and related matters, including potential obstruction of justice by President Trump.",
      category: "obstruction",
    },
    {
      date: "June 2017",
      title: "Attempted Firing of Special Counsel Mueller",
      description:
        "Trump allegedly ordered White House Counsel Don McGahn to fire Special Counsel Robert Mueller. McGahn refused and threatened to resign, preventing the firing. This incident was later detailed in the Mueller Report as potential obstruction of justice.",
      category: "obstruction",
    },
    {
      date: "July 2017",
      title: "Trump Tower Meeting Misleading Statement",
      description:
        "Trump reportedly dictated a misleading statement about the purpose of the June 2016 Trump Tower meeting between campaign officials and Russians, falsely claiming it was primarily about adoptions rather than obtaining damaging information on Hillary Clinton.",
      category: "obstruction",
    },
    {
      date: "August 2017",
      title: "Pardon of Sheriff Joe Arpaio",
      description:
        "Trump pardoned former Sheriff Joe Arpaio, who had been convicted of criminal contempt for defying a court order to stop racially profiling Latinos. This raised concerns about abuse of the pardon power to undermine the judicial process.",
      category: "abuse",
    },
    {
      date: "December 2017",
      title: "Tax Cut and Jobs Act Potential Conflicts",
      description:
        "The tax legislation signed by Trump included provisions that personally benefited him and his family's real estate businesses, raising concerns about self-dealing and conflicts of interest.",
      category: "financial",
    },

    // 2018 Events
    {
      date: "April 9, 2018",
      title: "FBI Raid on Michael Cohen's Office",
      description:
        "The FBI raided the office of Trump's personal attorney Michael Cohen as part of an investigation into campaign finance violations related to hush money payments to women who alleged affairs with Trump.",
      category: "financial",
    },
    {
      date: "May 8, 2018",
      title: "Withdrawal from Iran Nuclear Deal",
      description:
        "Trump withdrew from the Iran nuclear deal against the advice of allies and his own national security team, raising questions about whether personal financial interests with countries opposed to the deal influenced the decision.",
      category: "abuse",
    },
    {
      date: "June 2018",
      title: "Family Separation Policy at Border",
      description:
        "The Trump administration implemented a 'zero tolerance' immigration policy that resulted in the separation of thousands of children from their parents at the southern border, which multiple courts later ruled violated rights and laws.",
      category: "abuse",
    },
    {
      date: "July 16, 2018",
      title: "Helsinki Summit with Putin",
      description:
        "At a summit in Helsinki, Trump publicly sided with Russian President Vladimir Putin over U.S. intelligence agencies regarding Russian interference in the 2016 election, raising concerns about loyalty to foreign interests over national security.",
      category: "other",
    },
    {
      date: "August 21, 2018",
      title: "Michael Cohen Guilty Plea",
      description:
        "Trump's former attorney Michael Cohen pleaded guilty to campaign finance violations, tax fraud, and bank fraud. He testified under oath that Trump directed him to make illegal hush money payments to influence the 2016 election.",
      category: "financial",
    },
    {
      date: "November 7, 2018",
      title: "Firing of Attorney General Jeff Sessions",
      description:
        "Trump forced out Attorney General Jeff Sessions, who had recused himself from the Russia investigation, and appointed Matthew Whitaker as Acting Attorney General, raising concerns about interference with the Mueller investigation.",
      category: "obstruction",
    },
    {
      date: "December 18, 2018",
      title: "Trump Foundation Dissolution",
      description:
        "The Trump Foundation agreed to dissolve under judicial supervision after a lawsuit by the New York Attorney General alleged a 'shocking pattern of illegality,' including self-dealing and coordination with the Trump campaign.",
      category: "financial",
    },

    // 2019 Events
    {
      date: "March 22, 2019",
      title: "Mueller Report Completion",
      description:
        "Special Counsel Robert Mueller completed his investigation and submitted his report, which documented at least 10 potential instances of obstruction of justice by President Trump, though it did not make a determination on whether criminal charges were warranted due to DOJ policy.",
      category: "obstruction",
    },
    {
      date: "April 18, 2019",
      title: "Mueller Report Release",
      description:
        "A redacted version of the Mueller Report was released to the public. The report stated it 'does not exonerate' Trump on obstruction of justice and detailed numerous instances where Trump attempted to impede the investigation.",
      category: "obstruction",
    },
    {
      date: "July 25, 2019",
      title: "Trump-Zelensky Phone Call",
      description:
        "Trump had a phone call with Ukrainian President Volodymyr Zelensky in which he asked for 'a favor,' requesting investigations into political rival Joe Biden and his son while withholding congressionally approved military aid to Ukraine.",
      category: "abuse",
    },
    {
      date: "August 12, 2019",
      title: "Whistleblower Complaint Filed",
      description:
        "A whistleblower from the intelligence community filed a complaint regarding Trump's conduct on the July 25 call with President Zelensky, alleging abuse of power for personal political gain.",
      category: "abuse",
    },
    {
      date: "September 24, 2019",
      title: "First Impeachment Inquiry Announced",
      description:
        "Speaker of the House Nancy Pelosi announced a formal impeachment inquiry into President Trump regarding his conduct with Ukraine, focusing on abuse of power and obstruction of Congress.",
      category: "abuse",
    },
    {
      date: "October-November 2019",
      title: "Impeachment Inquiry Hearings",
      description:
        "The House Intelligence and Judiciary Committees conducted public hearings with key witnesses testifying about Trump's actions regarding Ukraine, including diplomats, national security officials, and other government employees.",
      category: "abuse",
    },
    {
      date: "December 18, 2019",
      title: "First Impeachment by House",
      description:
        "The House of Representatives approved two articles of impeachment against President Trump: abuse of power (230-197) and obstruction of Congress (229-198), making him the third president in U.S. history to be impeached.",
      category: "abuse",
    },

    // 2020 Events
    {
      date: "January 16-February 5, 2020",
      title: "Senate Impeachment Trial",
      description:
        "The Senate conducted an impeachment trial of President Trump. Republicans blocked witnesses and new evidence, and on February 5, the Senate acquitted Trump on both articles, with only Senator Mitt Romney voting to convict on the abuse of power charge.",
      category: "abuse",
    },
    {
      date: "February 11, 2020",
      title: "Roger Stone Sentencing Interference",
      description:
        "The Department of Justice, under Attorney General William Barr, overrode career prosecutors' sentencing recommendation for Trump associate Roger Stone after Trump tweeted criticism of the recommendation, leading to the resignation of all four prosecutors from the case.",
      category: "obstruction",
    },
    {
      date: "May 18, 2020",
      title: "Firing of State Department Inspector General",
      description:
        "Trump fired State Department Inspector General Steve Linick, who had been investigating Secretary of State Mike Pompeo and a Saudi arms deal that bypassed congressional approval, raising concerns about retaliatory firings and obstruction.",
      category: "obstruction",
    },
    {
      date: "June 1, 2020",
      title: "Lafayette Square Incident",
      description:
        "Peaceful protesters were forcibly cleared from Lafayette Square near the White House with tear gas and rubber bullets so Trump could stage a photo opportunity at St. John's Church, raising concerns about abuse of power and violation of First Amendment rights.",
      category: "abuse",
    },
    {
      date: "June 19, 2020",
      title: "Firing of Southern District of NY US Attorney",
      description:
        "Trump fired U.S. Attorney Geoffrey Berman of the Southern District of New York, who was overseeing investigations into Trump associates and had refused to resign when initially asked, raising concerns about obstruction of ongoing investigations.",
      category: "obstruction",
    },
    {
      date: "July 10, 2020",
      title: "Commutation of Roger Stone's Sentence",
      description:
        "Trump commuted the sentence of longtime associate Roger Stone, who had been convicted of lying to Congress and witness tampering related to the Russia investigation, raising concerns about abuse of pardon power to protect allies and obstruct justice.",
      category: "obstruction",
    },
    {
      date: "November 3, 2020",
      title: "Presidential Election",
      description:
        "Joe Biden defeated Trump in the presidential election. Trump immediately began making false claims of election fraud and launched efforts to overturn the results in multiple states.",
      category: "other",
    },
    {
      date: "November-December 2020",
      title: "Attempts to Overturn Election Results",
      description:
        "Trump and his allies filed over 60 lawsuits challenging election results (nearly all were dismissed), pressured state officials to 'find' votes, and attempted to have state legislatures appoint alternate electors to the Electoral College.",
      category: "abuse",
    },
    {
      date: "December 19, 2020",
      title: "Trump Calls for January 6 Protest",
      description:
        "Trump tweeted: 'Big protest in D.C. on January 6th. Be there, will be wild!' This call to action is cited as a key moment in mobilizing supporters for what would become the Capitol insurrection.",
      category: "january6",
    },
    {
      date: "January 2, 2021",
      title: "Georgia Phone Call",
      description:
        "Trump called Georgia Secretary of State Brad Raffensperger and pressured him to 'find 11,780 votes' to overturn Georgia's election results. The call was recorded and later released to the public.",
      category: "abuse",
    },

    // January 6th Events in Detail
    {
      date: "January 6, 2021 (Morning)",
      title: "Trump's 'Save America' Rally Speech",
      description:
        "Trump addressed supporters at the Ellipse, telling them to 'fight like hell' and to march to the Capitol where Congress was certifying the Electoral College votes. He made statements like 'if you don't fight like hell, you're not going to have a country anymore.'",
      category: "january6",
    },
    {
      date: "January 6, 2021 (Afternoon)",
      title: "Capitol Insurrection",
      description:
        "Thousands of Trump supporters stormed the U.S. Capitol, breaching security, assaulting police officers, and forcing the evacuation of Congress during the Electoral College certification. The riot resulted in five deaths and over 140 injured officers.",
      category: "january6",
    },
    {
      date: "January 6, 2021 (Evening)",
      title: "Delayed Response to Violence",
      description:
        "Despite pleas from lawmakers, staff, and family members, Trump waited hours before issuing a tepid statement asking rioters to go home while still claiming the election was stolen, saying 'We love you. You're very special.'",
      category: "january6",
    },
    {
      date: "January 7, 2021",
      title: "Aftermath of Capitol Attack",
      description:
        "Trump released a video finally acknowledging that a new administration would take office after Cabinet members reportedly discussed invoking the 25th Amendment to remove him from power.",
      category: "january6",
    },
    {
      date: "January 13, 2021",
      title: "Second Impeachment",
      description:
        "The House of Representatives impeached Trump for 'incitement of insurrection' related to the January 6 Capitol riot. The vote was 232-197, with 10 Republicans joining all Democrats in voting to impeach, making Trump the only president to be impeached twice.",
      category: "january6",
    },
    {
      date: "February 9-13, 2021",
      title: "Second Senate Impeachment Trial",
      description:
        "The Senate conducted Trump's second impeachment trial after he had left office. The final vote was 57 guilty to 43 not guilty, falling short of the two-thirds majority needed for conviction but marking the most bipartisan impeachment verdict in U.S. history.",
      category: "january6",
    },
    {
      date: "January 6, 2022",
      title: "One-Year Anniversary and House Select Committee",
      description:
        "The House Select Committee to Investigate the January 6th Attack continued its work, having conducted hundreds of interviews and obtained thousands of documents. The committee later held public hearings presenting evidence of Trump's role in the events.",
      category: "january6",
    },
    {
      date: "June-July 2022",
      title: "January 6 Committee Public Hearings",
      description:
        "The January 6 Committee held televised hearings presenting evidence of a coordinated, multi-step effort by Trump and his allies to overturn the 2020 election results, culminating in the Capitol attack.",
      category: "january6",
    },
    {
      date: "December 19, 2022",
      title: "January 6 Committee Final Report",
      description:
        "The House January 6 Committee released its final report and criminal referrals to the Department of Justice, recommending Trump be prosecuted for inciting insurrection, conspiracy to defraud the United States, obstruction of an official proceeding, and conspiracy to make false statements.",
      category: "january6",
    },

    // 2025 Trump Presidency Events (Second Term)
    {
      date: "January 17, 2025",
      title: "Trump Launches Conflict-of-Interest Memecoin",
      description:
        "As Trump begins his second term he launches a Memecoin with little to no oversight, proceeding to 'Pump and Dump' the coin thus allowing countless dollars to be profited with no consequences from followers, foreign entities, and under extremely suspicious circumstances.",
      category: "abuse",
    },
    {
      date: "January 20, 2025",
      title: "Inauguration and Immediate Conflicts of Interest",
      description:
        "Trump begins his second term while maintaining ownership of his business empire, raising renewed concerns about violations of the Emoluments Clauses as foreign governments and domestic entities book Trump properties to gain favor.",
      category: "financial",
    },
    {
      date: "January 31, 2025",
      title: "Dismissal of Independent Inspectors General",
      description:
        "Trump removes multiple Inspectors General across federal agencies who were investigating potential misconduct within his administration, including procurement irregularities that benefited Trump family businesses.",
      category: "obstruction",
    },
    {
      date: "February 11, 2025",
      title: "Revocation of Media Credentials",
      description:
        "Trump orders the revocation of White House press credentials for journalists and media outlets critical of his administration, such as the Associated Press, one of the most highest rated journalist organizations. This raised considerable First Amendment concerns.",
      category: "abuse",
    },
    {
      date: "March 3, 2025",
      title: "Retaliatory Prosecution Order",
      description:
        "Trump directs the Justice Department to demote or fire multiple high-ranking career prosecutors that investigated his accomplices between 2021-2025. In addition, Trump filed suits to against his political opponents and supporting law firms raising serious concerns about weaponization of federal law enforcement.",
      category: "abuse",
    },
    {
      date: "April 2, 2025",
      title: "Non-sensical Sweeping Tariffs on Global Imports",
      description:
        "Trump has implemented non-sensical and confusing Tariff policy on every country the United States conducts trade with, including Allies and countries with existing trade agreements. These actions caused one of the steepest drop in stock market value and a corresponding selloff of US Bonds, contributing to Recession worries and lack of consumer confidence.",
      category: "financial",
    },
    {
      date: "April 14, 2025",
      title: "Deportation of Legal Residents and Ignoring Due Process",
      description:
        "Kilmar Abrego Garcia, a legally residing Salvadoran national in Maryland, was mistakenly deported to El Salvador due to an administrative error by U.S. Immigration and Customs Enforcement (ICE). Despite a court order protecting him from removal, he was detained in El Salvador’s Terrorism Confinement Center, accused of gang affiliations without formal charges. On April 10, the U.S. Supreme Court ordered the Trump administration to “facilitate” his return, emphasizing the judiciary’s role in safeguarding individual rights. Howeve, the administration has resisted compliance, arguing that foreign policy decisions lie solely with the executive branch. El Salvador’s President Nayib Bukele has also refused to release Abrego Garcia, labeling him a “terrorist” and rejecting proposals for his repatriation. ",
      category: "abuse",
    },
  ];

  // Sort events by date (chronologically)
  const sortedEvents = [...events].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );

  // Event card renderer - used by the virtualized list
  const EventCard = ({
    index,
    style,
    data,
  }: {
    index: number;
    style: React.CSSProperties;
    data: TimelineEvent[];
  }) => {
    const event = data[index];
    return (
      <div style={{ ...style, paddingBottom: "1.5rem" }}>
        <Card
          className="relative overflow-hidden timeline-card-animate"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <div
            className={`absolute top-0 left-0 w-1 h-full ${
              event.category === "abuse"
                ? "bg-red-500"
                : event.category === "obstruction"
                  ? "bg-blue-500"
                  : event.category === "financial"
                    ? "bg-green-500"
                    : event.category === "january6"
                      ? "bg-purple-500"
                      : "bg-gray-500"
            }`}
          ></div>
          <CardHeader>
            <div className="flex justify-between items-start">
              <div>
                <CardTitle>{event.date}</CardTitle>
                <CardDescription className="text-lg font-medium mt-1">
                  {event.title}
                </CardDescription>
              </div>
              <Badge
                variant="outline"
                className={
                  categoryColors[event.category as keyof typeof categoryColors]
                }
              >
                {categories[event.category as keyof typeof categories]}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{event.description}</p>

            {/* Link to related evidence page if available */}
            {event.category === "abuse" && (
              <div className="mt-4">
                <Link
                  to="/evidence/abuse-of-power"
                  className="text-sm text-blue-600 hover:underline"
                >
                  View related evidence →
                </Link>
              </div>
            )}
            {event.category === "obstruction" && (
              <div className="mt-4">
                <Link
                  to="/evidence/obstruction-of-justice"
                  className="text-sm text-blue-600 hover:underline"
                >
                  View related evidence →
                </Link>
              </div>
            )}
            {event.category === "financial" && (
              <div className="mt-4">
                <Link
                  to="/evidence/financial-misconduct"
                  className="text-sm text-blue-600 hover:underline"
                >
                  View related evidence →
                </Link>
              </div>
            )}
            {event.category === "january6" && (
              <div className="mt-4">
                <Link
                  to="/evidence/january-6th"
                  className="text-sm text-blue-600 hover:underline"
                >
                  View related evidence →
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  // Filter events based on active categories
  const filteredEvents = sortedEvents.filter(
    (event) =>
      // If no filters are active, show all events
      activeFilters.length === 0 ||
      // Otherwise, only show events that match the active filters
      activeFilters.includes(event.category),
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-center">
          Timeline of Potentially Impeachable Events
        </h1>
        <p className="text-lg mb-8 text-center text-muted-foreground">
          A chronological record of events during the Trump presidency that
          raised concerns about impeachable conduct
        </p>

        <div className="flex flex-wrap gap-2 mb-6 justify-center">
          {Object.entries(categories).map(([key, value]) => (
            <Badge
              key={key}
              variant={activeFilters.includes(key) ? "default" : "outline"}
              className={`cursor-pointer ${categoryColors[key as keyof typeof categoryColors]} ${
                activeFilters.includes(key)
                  ? "ring-2 ring-offset-2 ring-offset-background"
                  : ""
              }`}
              onClick={() => toggleFilter(key)}
            >
              {value}
              {activeFilters.includes(key) && <span className="ml-1">✓</span>}
            </Badge>
          ))}
        </div>

        {activeFilters.length > 0 && (
          <div className="text-center mb-4">
            <button
              onClick={() => setActiveFilters([])}
              className="text-sm text-blue-600 hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}

        <div className="flex justify-between items-center mb-4">
          <div className="text-sm text-muted-foreground">
            Showing {filteredEvents.length} of {events.length} events
          </div>

          {filteredEvents.length !== events.length && (
            <div className="text-sm text-muted-foreground">
              {activeFilters
                .map((filter) => categories[filter as keyof typeof categories])
                .join(", ")}
            </div>
          )}
        </div>

        <Separator className="mb-6" />

        {/* Container for the virtualized list */}
        <div
          ref={containerRef}
          className="rounded-md border overflow-hidden"
          style={{ height: dimensions.height || 600 }}
        >
          {dimensions.width > 0 && (
            <List
              className="timeline-list p-4"
              height={dimensions.height || 600}
              width={dimensions.width || 800}
              itemCount={filteredEvents.length}
              itemSize={350} // Adjusted height for cards
              overscanCount={5} // Increased number of items to render outside of the visible area for smoother scrolling
              itemData={filteredEvents} // Pass the data directly to the list
            >
              {EventCard}
            </List>
          )}
        </div>
      </div>
    </div>
  );
}
