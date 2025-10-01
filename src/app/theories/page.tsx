import { TheoryGenerator } from './theory-generator';

export const metadata = {
  title: 'Fan Theory Generator | Web-Slinger Central',
};

export default function TheoriesPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-12 max-w-3xl mx-auto">
        <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
          Fan Theory Generator
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Ever wondered "what if"? Use our AI-powered generator to create unique and imaginative Spider-Man fan theories based on your ideas.
        </p>
      </div>
      <TheoryGenerator />
    </div>
  );
}
