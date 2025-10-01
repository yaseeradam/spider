import { SpiderIcon } from "@/components/icons/spider-icon";

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <SpiderIcon className="h-6 w-6 text-primary" />
            <p className="font-headline text-center text-sm md:text-left">
              Web-Slinger Central
            </p>
          </div>
          <p className="text-center text-sm text-muted-foreground md:text-left">
            © {new Date().getFullYear()} All Spider-Man characters and related elements are trademarks of and © Marvel.
          </p>
        </div>
      </div>
    </footer>
  );
}
