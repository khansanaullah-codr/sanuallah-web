import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b animate-fade-in-fast">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold gradient-text hover:scale-105 transition-transform duration-300 cursor-pointer">Sanaullah Khan</h1>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
