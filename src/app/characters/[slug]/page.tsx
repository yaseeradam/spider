import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { characters } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, BookText, Clapperboard, Power, Dna } from 'lucide-react';
import type { Metadata, ResolvingMetadata } from 'next'

type Props = {
  params: { slug: string }
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const character = characters.find((c) => c.slug === params.slug);
 
  if (!character) {
    return {
      title: 'Character Not Found'
    }
  }
 
  return {
    title: `${character.name} | Web-Slinger Central`,
    description: character.origin.substring(0, 150) + '...',
  }
}

export async function generateStaticParams() {
  return characters.map((character) => ({
    slug: character.slug,
  }));
}

export default function CharacterDetailPage({ params }: { params: { slug:string } }) {
  const character = characters.find((c) => c.slug === params.slug);

  if (!character) {
    notFound();
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 md:py-12">
      <Link
        href="/characters"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to All Characters
      </Link>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Card className="overflow-hidden">
            <div className="relative aspect-[3/4] w-full">
              <Image
                src={character.imageUrl}
                alt={character.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
                data-ai-hint={character.imageHint}
              />
            </div>
             <div className="p-4 bg-card-foreground/5">
                <h1 className="font-headline text-3xl font-bold">{character.name}</h1>
                <Badge 
                  variant={character.type === 'Villain' ? 'destructive' : character.type === 'Hero' ? 'default' : 'secondary'}
                  className="mt-2"
                >
                  {character.type}
                </Badge>
              </div>
          </Card>
        </div>
        
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                <Dna className="h-6 w-6 text-primary" />
                Origin Story
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed">{character.origin}</p>
            </CardContent>
          </Card>

          <Separator className="my-6" />

          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                  <Power className="h-6 w-6 text-primary" />
                  Powers & Abilities
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {character.powers.map((power, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-primary mt-1">&#8226;</span>
                      <span className="text-muted-foreground">{power}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline text-2xl">
                  <BookText className="h-6 w-6 text-primary" />
                  Key Appearances
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {character.appearances.map((appearance, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <span className="text-primary mt-1">&#8226;</span>
                      <span className="text-muted-foreground">{appearance}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
