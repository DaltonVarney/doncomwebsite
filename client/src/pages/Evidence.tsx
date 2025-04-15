
import { useState } from "react";
import { Link } from "wouter";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  AlertTriangle, 
  Shield, 
  Landmark, 
  DollarSign,
  ArrowRight
} from "lucide-react";
import EvidenceModal from "@/components/sections/EvidenceModal";

export default function Evidence() {
  const [previewCategory, setPreviewCategory] = useState<number | null>(null);

  const categories = [
    {
      title: "January 6th Insurrection",
      description: "Evidence related to the Capitol attack and attempts to overturn the 2020 election",
      href: "/evidence/january6th",
      icon: <AlertTriangle className="h-8 w-8 text-red-500" />,
      color: "bg-red-50 dark:bg-red-950/30",
      badge: "Major Concern",
      badgeVariant: "destructive",
      keyPoints: [
        "Inflammatory speech preceding the Capitol attack",
        "Delayed response to violence at the Capitol",
        "Efforts to overturn election results",
        "Pressure on election officials"
      ],
      previewContent: (
        <div className="space-y-4">
          <p>The January 6th insurrection represents one of the most significant challenges to the peaceful transfer of power in American history. This section provides documented evidence related to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Public statements made before and during the Capitol riot</li>
            <li>Timeline of response to the violence</li>
            <li>Communications with state officials regarding election results</li>
            <li>Legal actions taken to challenge election outcomes</li>
            <li>Firsthand accounts from Capitol police and witnesses</li>
          </ul>
        </div>
      )
    },
    {
      title: "Obstruction of Justice",
      description: "Documentation of interference with investigations and legal proceedings",
      href: "/evidence/obstructionofjustice",
      icon: <Shield className="h-8 w-8 text-blue-500" />,
      color: "bg-blue-50 dark:bg-blue-950/30",
      badge: "Legal Issue",
      badgeVariant: "default",
      keyPoints: [
        "Interference with special counsel investigations",
        "Witness intimidation",
        "Document destruction allegations",
        "Misuse of executive privilege"
      ],
      previewContent: (
        <div className="space-y-4">
          <p>Obstruction of justice allegations center around actions that interfered with legal and Congressional investigations. This section catalogs evidence of:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Attempts to influence or terminate official investigations</li>
            <li>Public statements intended to pressure witnesses</li>
            <li>Patterns of refusing lawful subpoenas</li>
            <li>Documented instances of misleading investigators</li>
            <li>Chronology of key obstructive events</li>
          </ul>
        </div>
      )
    },
    {
      title: "Abuse of Power",
      description: "Evidence of misuse of presidential authority",
      href: "/evidence/abuseofpower",
      icon: <Landmark className="h-8 w-8 text-purple-500" />,
      color: "bg-purple-50 dark:bg-purple-950/30",
      badge: "Constitutional",
      badgeVariant: "outline",
      keyPoints: [
        "Misuse of presidential pardons",
        "Politicization of the Department of Justice",
        "Violations of the Hatch Act",
        "Foreign policy for personal gain"
      ],
      previewContent: (
        <div className="space-y-4">
          <p>Abuse of power allegations focus on actions that exceed constitutional authority or misuse official position. This section documents:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Examples of using executive authority for personal benefit</li>
            <li>Pattern of politically motivated executive actions</li>
            <li>Testimony from former administration officials</li>
            <li>Evidence of directing federal resources for political purposes</li>
            <li>Legal analysis of constitutional boundary violations</li>
          </ul>
        </div>
      )
    },
    {
      title: "Financial Misconduct",
      description: "Documentation of financial fraud and mishandling",
      href: "/evidence/financialmisconduct",
      icon: <DollarSign className="h-8 w-8 text-green-500" />,
      color: "bg-green-50 dark:bg-green-950/30",
      badge: "Financial",
      badgeVariant: "secondary",
      keyPoints: [
        "Tax fraud allegations",
        "Emoluments clause violations",
        "Misuse of campaign funds",
        "Conflicts of interest"
      ],
      previewContent: (
        <div className="space-y-4">
          <p>Financial misconduct evidence addresses potential improprieties related to personal and campaign finances. This section presents:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Documentation of financial transactions with foreign entities</li>
            <li>Analysis of potential emoluments clause violations</li>
            <li>Evidence related to campaign finance investigations</li>
            <li>Documentation of business dealings while in office</li>
            <li>Expert testimony on financial irregularities</li>
          </ul>
        </div>
      )
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Evidence Categories</h1>
        <p className="text-lg text-muted-foreground">
          A comprehensive collection of documented evidence organized by category.
          Each section provides source materials, expert analysis, and chronological timelines.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {categories.map((category, index) => (
          <Card 
            key={category.title} 
            className={`overflow-hidden border-2 ${category.color} hover:shadow-xl transition-all duration-300`}
          >
            <div className="flex items-center p-6 gap-4">
              <div className="flex-shrink-0">
                {category.icon}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-xl font-semibold">{category.title}</h2>
                  <Badge variant={category.badgeVariant as any}>{category.badge}</Badge>
                </div>
                <p className="text-muted-foreground">{category.description}</p>
              </div>
            </div>
            
            <div className="px-6 pb-4">
              <h3 className="text-sm font-medium mb-2">Key Points:</h3>
              <ul className="space-y-1">
                {category.keyPoints.map((point, i) => (
                  <li key={i} className="text-sm flex items-start gap-2">
                    <span className="text-primary">•</span> {point}
                  </li>
                ))}
              </ul>
            </div>
            
            <CardFooter className="flex justify-between bg-muted/50 p-4">
              <Button 
                variant="outline" 
                onClick={(e) => {
                  e.preventDefault();
                  setPreviewCategory(index);
                }}
              >
                Preview
              </Button>
              <Button asChild>
                <Link href={category.href}>
                  Explore Evidence <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {previewCategory !== null && (
        <EvidenceModal
          isOpen={true}
          onClose={() => setPreviewCategory(null)}
          title={categories[previewCategory].title}
          description={`Preview of key evidence related to ${categories[previewCategory].title.toLowerCase()}`}
          content={categories[previewCategory].previewContent}
        />
      )}
    </div>
  );
}
