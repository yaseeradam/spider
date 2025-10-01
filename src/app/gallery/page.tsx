import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card } from '@/components/ui/card';

export const metadata = {
  title: 'Gallery | Web-Slinger Central',
};

export default function GalleryPage() {
  const galleryImages = PlaceHolderImages.filter(img => img.id.startsWith('gallery-'));
  
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Spider-Verse Gallery
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          A curated collection of stunning visuals from across Spider-Man's history.
        </p>
      </div>
      <div className="columns-1 gap-4 sm:columns-2 xl:columns-3 2xl:columns-4">
        {galleryImages.map((image) => (
           <Card key={image.id} className="overflow-hidden mb-4 break-inside-avoid group relative">
            <Image
              alt={image.description}
              className="block h-auto w-full transform rounded-lg object-cover transition-transform duration-300 group-hover:scale-105"
              height="500"
              src={image.imageUrl}
              width="500"
              data-ai-hint={image.imageHint}
            />
            <div className="absolute inset-0 bg-black/70 opacity-0 transition-opacity group-hover:opacity-100 flex items-end">
              <p className="p-4 text-sm text-primary-foreground">{image.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
