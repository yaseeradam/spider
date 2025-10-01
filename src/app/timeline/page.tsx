import { timelineEvents } from '@/lib/data';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { BookOpen, Clapperboard, Tv } from 'lucide-react';
import { cn } from '@/lib/utils';

export const metadata = {
  title: 'Timeline | Web-Slinger Central',
};

const categoryIcons: Record<string, React.ReactNode> = {
  Comics: <BookOpen className="h-5 w-5" />,
  Films: <Clapperboard className="h-5 w-5" />,
  'TV Shows': <Tv className="h-5 w-5" />,
};

export default function TimelinePage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Spider-Man: A Journey Through Time
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Follow the web-slinger's most significant milestones, from his comic book debut to his latest cinematic adventures.
        </p>
      </div>
      
      <div className="relative wrap overflow-hidden p-2 md:p-10 h-full">
        <div className="absolute border-opacity-20 border-primary/50 h-full border" style={{left: '50%'}}></div>

        {timelineEvents.map((event, index) => (
          <div key={event.id} className={cn(
            "mb-8 flex justify-between items-center w-full",
            index % 2 === 0 ? "flex-row-reverse left-timeline" : "right-timeline"
          )}>
            <div className="order-1 w-5/12"></div>
            <div className="z-20 flex items-center order-1 bg-primary shadow-xl w-12 h-12 rounded-full">
              <span className="mx-auto text-primary-foreground font-semibold text-lg">
                {categoryIcons[event.category]}
              </span>
            </div>
            <div className="order-1 w-5/12">
              <Card className={cn(
                "transition-all duration-300 hover:shadow-primary/20 hover:shadow-lg",
                index % 2 === 0 ? "text-right" : "text-left"
              )}>
                <CardHeader>
                  <p className="text-sm text-muted-foreground mb-1">{event.date}</p>
                  <CardTitle className="font-headline">{event.title}</CardTitle>
                  <CardDescription>{event.description}</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
