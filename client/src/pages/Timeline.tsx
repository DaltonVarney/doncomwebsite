import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Timeline() {
  const events = [
    {
      date: "January 6, 2021",
      title: "Capitol Insurrection",
      description: "Violent attack on the U.S. Capitol during electoral vote certification",
    },
    {
      date: "January 13, 2021",
      title: "Second Impeachment",
      description: "House votes to impeach for incitement of insurrection",
    },
    // Add more timeline events
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Timeline of Events</h1>
        
        <ScrollArea className="h-[600px] rounded-md border p-4">
          <div className="space-y-8">
            {events.map((event, index) => (
              <Card key={index}>
                <CardHeader>
                  <CardTitle>{event.date}</CardTitle>
                  <CardDescription>{event.title}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p>{event.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
