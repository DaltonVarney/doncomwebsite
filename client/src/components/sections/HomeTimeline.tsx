import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { FixedSizeList as List } from 'react-window';
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// Import custom timeline styles
import "../../styles/timeline.css";

// Define the shape of a timeline event
interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  category: string;
}

export default function HomeTimeline() {
  // State to track window dimensions and filters
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Setup container dimensions measurement
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height: 400, // Fixed height for home page version
        });
      }
    };
    
    // Initial measurement
    updateDimensions();
    
    // Update on resize
    window.addEventListener('resize', updateDimensions);
    
    // Cleanup
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);
  
  // Handle filter toggling
  const toggleFilter = (category: string) => {
    setActiveFilters(prevFilters => {
      if (prevFilters.includes(category)) {
        return prevFilters.filter(f => f !== category);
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
    other: "Other Potential Offenses"
  };

  // Color mapping for badges
  const categoryColors = {
    abuse: "bg-red-100 text-red-800 hover:bg-red-100",
    obstruction: "bg-blue-100 text-blue-800 hover:bg-blue-100",
    financial: "bg-green-100 text-green-800 hover:bg-green-100",
    january6: "bg-purple-100 text-purple-800 hover:bg-purple-100",
    other: "bg-gray-100 text-gray-800 hover:bg-gray-100"
  };

  // Create a subset of key events for the home page
  const keyEvents = [
    // Key 2017 Events
    {
      date: "May 9, 2017",
      title: "Firing of FBI Director James Comey",
      description: "Trump fired FBI Director James Comey, who was leading the investigation into Russian interference in the 2016 election and possible collusion with the Trump campaign.",
      category: "obstruction"
    },
    // Key 2019 Events
    {
      date: "July 25, 2019",
      title: "Trump-Zelensky Phone Call",
      description: "Trump asked Ukrainian President Zelensky for 'a favor,' requesting investigations into political rival Joe Biden while withholding military aid to Ukraine.",
      category: "abuse"
    },
    {
      date: "December 18, 2019",
      title: "First Impeachment by House",
      description: "The House of Representatives approved two articles of impeachment against President Trump: abuse of power and obstruction of Congress.",
      category: "abuse"
    },
    // Key January 6th Events
    {
      date: "January 6, 2021",
      title: "Capitol Insurrection",
      description: "Thousands of Trump supporters stormed the U.S. Capitol, breaching security during the Electoral College certification.",
      category: "january6"
    },
    {
      date: "January 13, 2021",
      title: "Second Impeachment",
      description: "The House impeached Trump for 'incitement of insurrection' related to the January 6 Capitol riot, making him the only president to be impeached twice.",
      category: "january6"
    },
    // Key Financial Events
    {
      date: "August 21, 2018",
      title: "Michael Cohen Guilty Plea",
      description: "Trump's former attorney Michael Cohen pleaded guilty to campaign finance violations and testified that Trump directed him to make illegal hush money payments.",
      category: "financial"
    },
  ];

  // Sort events chronologically
  const sortedEvents = [...keyEvents].sort((a, b) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  // Event card renderer for the virtualized list
  const EventCard = ({ index, style, data }: { index: number, style: React.CSSProperties, data: TimelineEvent[] }) => {
    const event = data[index];
    return (
      <div style={{ ...style, paddingBottom: '1rem' }}>
        <Card className="relative overflow-hidden timeline-card-animate" style={{ animationDelay: `${index * 0.05}s` }}>
          <div 
            className={`absolute top-0 left-0 w-1 h-full ${
              event.category === 'abuse' ? 'bg-red-500' :
              event.category === 'obstruction' ? 'bg-blue-500' :
              event.category === 'financial' ? 'bg-green-500' :
              event.category === 'january6' ? 'bg-purple-500' :
              'bg-gray-500'
            }`}
          ></div>
          <CardHeader className="py-3">
            <div className="flex justify-between items-start">
              <div>
                <CardTitle className="text-base">{event.date}</CardTitle>
                <CardDescription className="text-sm font-medium mt-1">{event.title}</CardDescription>
              </div>
              <Badge variant="outline" className={categoryColors[event.category as keyof typeof categoryColors]}>
                {categories[event.category as keyof typeof categories]}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="py-2">
            <p className="text-sm text-muted-foreground">{event.description}</p>
          </CardContent>
        </Card>
      </div>
    );
  };

  // Filter events based on active categories
  const filteredEvents = sortedEvents.filter(event => 
    activeFilters.length === 0 || 
    activeFilters.includes(event.category)
  );

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-3xl font-bold">Key Timeline Events</h2>
        <Link to="/timeline" className="text-blue-600 hover:underline text-sm">
          View full timeline →
        </Link>
      </div>
      
      <p className="text-lg mb-6 text-muted-foreground">
        A snapshot of critical events during the Trump presidency that raised concerns about impeachable conduct
      </p>
      
      <div className="flex flex-wrap gap-2 mb-4 justify-center">
        {Object.entries(categories).map(([key, value]) => (
          <Badge 
            key={key} 
            variant={activeFilters.includes(key) ? "default" : "outline"} 
            className={`cursor-pointer ${categoryColors[key as keyof typeof categoryColors]} ${
              activeFilters.includes(key) ? 'ring-1 ring-offset-1 ring-offset-background' : ''
            }`}
            onClick={() => toggleFilter(key)}
          >
            {value}
            {activeFilters.includes(key) && (
              <span className="ml-1">✓</span>
            )}
          </Badge>
        ))}
      </div>
      
      {activeFilters.length > 0 && (
        <div className="text-center mb-2">
          <button 
            onClick={() => setActiveFilters([])} 
            className="text-xs text-blue-600 hover:underline"
          >
            Clear filters
          </button>
        </div>
      )}
      
      {/* Container for the virtualized list */}
      <div 
        ref={containerRef} 
        className="rounded-md border overflow-hidden"
        style={{ height: dimensions.height || 400 }}
      >
        {dimensions.width > 0 && (
          <List
            className="timeline-list p-4"
            height={dimensions.height || 400}
            width={dimensions.width || 800}
            itemCount={filteredEvents.length}
            itemSize={200} // Smaller cards for home page
            overscanCount={2}
            itemData={filteredEvents}
          >
            {EventCard}
          </List>
        )}
      </div>
    </section>
  );
}