import Link from 'next/link';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, Clapperboard, GalleryHorizontal, Newspaper, BotMessageSquare, Users } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const heroImage = PlaceHolderImages.find(img => img.id === 'hero-spider');

const features = [
  {
    title: 'Character Profiles',
    description: 'Explore allies and adversaries.',
    href: '/characters',
    icon: <Users className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Interactive Timeline',
    description: 'Journey through Spidey\'s history.',
    href: '/timeline',
    icon: <Clapperboard className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Image Gallery',
    description: 'A curated collection of visuals.',
    href: '/gallery',
    icon: <GalleryHorizontal className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Latest News',
    description: 'Stay updated on all things Spidey.',
    href: '/news',
    icon: <Newspaper className="h-8 w-8 text-primary" />,
  },
   {
    title: 'Fan Theories',
    description: 'Generate unique fan theories with AI.',
    href: '/theories',
    icon: <BotMessageSquare className="h-8 w-8 text-primary" />,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="container mx-auto px-4 text-center text-primary-foreground">
            <div className="mt-auto p-4 md:p-8 rounded-lg bg-black/50 backdrop-blur-sm">
                <h1 className="font-headline text-4xl font-bold md:text-7xl lg:text-8xl text-white drop-shadow-lg">
                Web-Slinger Central
                </h1>
                <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-slate-200">
                Your ultimate interactive hub for all things Spider-Man.
                </p>
                <Button asChild className="mt-8 font-bold" size="lg">
                <Link href="/characters">
                    Start Exploring <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Dive Into the Spider-Verse
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
              Discover every corner of Spider-Man's universe, from character bios to the latest news.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Link href={feature.href} key={feature.title} className="group">
                <Card className="h-full transition-all duration-300 hover:shadow-lg hover:border-primary/50 hover:-translate-y-1">
                  <CardHeader className="flex flex-row items-center gap-4">
                    {feature.icon}
                    <div>
                      <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                      <CardDescription>{feature.description}</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm font-semibold text-primary">
                      Learn More <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
