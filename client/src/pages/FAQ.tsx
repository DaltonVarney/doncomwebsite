import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  const faqs = [
    {
      question: "What is impeachment?",
      answer: "Impeachment is a formal process by which the United States Congress brings charges against high-ranking government officials, including the President, for misconduct while in office. It is a political rather than criminal process, designed as a check on executive power. The House of Representatives has the sole power to impeach (bring charges), while the Senate has the sole power to try all impeachments. Impeachment doesn't automatically remove an official from office; it's similar to an indictment in criminal law, making the official a defendant in the subsequent trial.",
    },
    {
      question: "What are the grounds for impeachment?",
      answer: "The Constitution specifies that a President, Vice President, and other civil officers of the United States can be impeached for 'Treason, Bribery, or other high Crimes and Misdemeanors.' While treason and bribery are well-defined legal terms, 'high Crimes and Misdemeanors' is more open to interpretation. Historically, this has included abuse of power, obstruction of justice, violation of oath of office, conduct unbecoming of the office's dignity, and betrayal of public trust. The framers intentionally left this language broad to cover various types of misconduct that might not be technically criminal but are nonetheless serious violations of public trust.",
    },
    {
      question: "How many times was President Trump impeached?",
      answer: "President Donald Trump was impeached twice during his presidency, making him the only U.S. president to be impeached twice. The first impeachment occurred on December 18, 2019, on charges of abuse of power and obstruction of Congress related to the Ukraine scandal. The second impeachment took place on January 13, 2021, on a single article charging 'incitement of insurrection' related to the January 6, 2021, Capitol riot. In both cases, Trump was acquitted by the Senate, allowing him to remain in office until the end of his term.",
    },
    {
      question: "What was the first impeachment of Trump about?",
      answer: "The first impeachment of President Trump centered on his actions regarding Ukraine. In July 2019, Trump had a phone call with Ukrainian President Volodymyr Zelensky where he allegedly pressured Ukraine to investigate his political rival, Joe Biden, and his son Hunter Biden. The impeachment investigation was initiated after a whistleblower complaint alleged Trump had withheld nearly $400 million in military aid to Ukraine as leverage. The House of Representatives impeached Trump on two articles: abuse of power and obstruction of Congress. The Senate trial began on January 16, 2020, and ended with Trump's acquittal on February 5, 2020, with only one Republican senator, Mitt Romney, voting to convict on the abuse of power charge.",
    },
    {
      question: "What was the second impeachment of Trump about?",
      answer: "The second impeachment of President Trump occurred after the January 6, 2021, U.S. Capitol riot. Trump was charged with 'incitement of insurrection' for allegedly encouraging his supporters to storm the Capitol building during the certification of Electoral College votes from the 2020 presidential election. The violent riot resulted in five deaths and multiple injuries. The House of Representatives voted to impeach Trump on January 13, 2021, making him the only president to be impeached twice. Unlike his first impeachment, ten House Republicans joined Democrats in voting to impeach. The Senate trial began after Trump had already left office, and on February 13, 2021, the Senate acquitted Trump, though seven Republican senators joined all 50 Democrats in voting to convict—the most bipartisan support for conviction in any presidential impeachment trial in U.S. history.",
    },
    {
      question: "What is the difference between impeachment and removal from office?",
      answer: "Impeachment and removal are two distinct steps in the constitutional process for addressing misconduct by federal officials. Impeachment itself is only the formal bringing of charges, similar to an indictment in a criminal case. This process occurs in the House of Representatives, where a simple majority vote is needed to impeach. After impeachment, the case moves to the Senate for a trial. Removal from office only occurs if the Senate convicts the official, which requires a two-thirds supermajority (67 senators if all are present). This high threshold is why presidents Andrew Johnson, Bill Clinton, and Donald Trump were all impeached by the House but not removed from office, as the Senate acquitted them.",
    },
    {
      question: "What evidence was presented during Trump's impeachments?",
      answer: "During Trump's first impeachment, evidence included the transcript of his call with Ukrainian President Zelensky, testimony from diplomatic and national security officials about the withholding of military aid, and communications indicating a pressure campaign orchestrated by Trump's personal lawyer Rudy Giuliani. For the second impeachment, evidence centered on Trump's public statements before the January 6 riot, his tweets during the attack, his delayed response in calling for peace, testimonies from those present at his rally, and video footage from the Capitol riot. In both cases, the House Judiciary Committee compiled extensive reports detailing the evidence against Trump.",
    },
    {
      question: "Can a president be impeached after leaving office?",
      answer: "This question became particularly relevant during Trump's second impeachment trial, which occurred after he had left office. The Constitution doesn't explicitly address this scenario. Those who argue impeachment is possible cite historical precedent (the 1876 impeachment of Secretary of War William Belknap after his resignation) and the practical concern that officials could otherwise escape accountability by resigning. Those who argue against it claim the purpose of impeachment is removal from office, making it moot for a former official. During Trump's second impeachment trial, 45 Republican senators voted that the trial was unconstitutional for this reason, though the Senate as a whole voted 56-44 that the trial could proceed. The question remains legally unsettled, as the Supreme Court has not ruled definitively on this issue.",
    },
    {
      question: "What is the significance of Trump's impeachments in American history?",
      answer: "Trump's impeachments are historically significant in multiple ways. He became the first president to be impeached twice and the first to face impeachment proceedings so late in his term. His second impeachment saw the most bipartisan support for conviction in any presidential impeachment trial, with seven Republican senators voting to convict. The impeachments highlighted deep partisan divisions in Congress and among the American public. They also raised important constitutional questions about presidential power, the scope of impeachable offenses, and whether officials can be impeached after leaving office. The impeachments will likely influence how future presidential conduct is evaluated and may shape the understanding of the impeachment process for generations to come.",
    },
    {
      question: "How does the impeachment process work?",
      answer: "The impeachment process begins in the House of Representatives, typically with an investigation by relevant committees, most often the Judiciary Committee. If the committee finds sufficient grounds, it drafts articles of impeachment that specify the charges. These articles are then debated and voted on by the full House, requiring only a simple majority to pass. If any article is approved, the official is considered impeached. The process then moves to the Senate, which holds a trial presided over by the Chief Justice of the Supreme Court when the president is being tried. House members act as prosecutors (called 'managers'), while the impeached official has defense counsel. After hearing evidence and arguments, the Senate votes on each article separately, with a two-thirds majority required for conviction on any single article. If convicted, the official is removed from office immediately, and the Senate may vote to disqualify them from holding future federal office.",
    },
    {
      question: "What are some common misconceptions about impeachment?",
      answer: "Common misconceptions about impeachment include: 1) That impeachment automatically removes an official from office (it only initiates the process); 2) That impeachable offenses must be criminal violations (the Constitution's 'high Crimes and Misdemeanors' is broader than statutory crimes); 3) That impeachment is primarily a legal rather than political process (while structured like a trial, it's fundamentally a political check on power); 4) That a president who is impeached cannot run for office again (only if convicted and specifically disqualified by the Senate); and 5) That the Supreme Court can overturn an impeachment (the Constitution gives Congress sole power over impeachment with minimal judicial review). Understanding these distinctions is crucial for properly evaluating the significance and implications of impeachment proceedings.",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Frequently Asked Questions</h1>
        <p className="text-lg mb-8 text-center text-muted-foreground">
          Find answers to common questions about the impeachment process and President Trump's impeachments.
        </p>
        
        <Accordion type="single" collapsible className="w-full space-y-2">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-2">
              <AccordionTrigger className="text-lg font-medium py-4">{faq.question}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-4">
                <p className="text-base leading-relaxed">{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
