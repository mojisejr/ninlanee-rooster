import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Copy, Plus, Trash2, Edit, Search } from "lucide-react";

export default function ShowcasePage() {
  return (
    <div className="min-h-screen container mx-auto px-4 py-24 space-y-16">
      
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-primary">Design System Showcase</h1>
        <p className="text-muted-foreground text-xl">
          Visual foundation for Ninlanee Farm (Block 1.4)
        </p>
      </div>

      {/* 1. Typography */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold border-b border-white/10 pb-2">Typography (Kanit)</h2>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-4xl font-bold">H1 Heading (Bold)</p>
              <p className="text-muted-foreground text-sm">text-4xl font-bold</p>
            </div>
            <div>
              <p className="text-3xl font-semibold">H2 Heading (Semibold)</p>
              <p className="text-muted-foreground text-sm">text-3xl font-semibold</p>
            </div>
            <div>
              <p className="text-xl font-medium">Subtitle / Body Large</p>
              <p className="text-muted-foreground text-sm">text-xl font-medium</p>
            </div>
            <div>
              <p className="text-base text-muted-foreground">
                Body text with muted foreground color. This is used for descriptions and secondary text.
                The font family is Kanit, which supports both Thai and Latin characters gracefully.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Colors */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold border-b border-white/10 pb-2">Color Palette</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <ColorCard name="Primary" className="bg-primary text-primary-foreground" />
          <ColorCard name="Background" className="bg-background text-foreground border border-white/10" />
          <ColorCard name="Card" className="bg-card text-card-foreground" />
          <ColorCard name="Muted" className="bg-muted text-muted-foreground" />
          <ColorCard name="Accent" className="bg-accent text-accent-foreground" />
          <ColorCard name="Destructive" className="bg-destructive text-destructive-foreground" />
          <ColorCard name="Border" className="bg-border text-foreground" />
          <ColorCard name="Input" className="bg-input text-foreground" />
        </div>
      </section>

      {/* 3. Buttons */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold border-b border-white/10 pb-2">Buttons</h2>
        <div className="flex flex-wrap gap-4 items-center">
          <Button variant="primary">Primary Action</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Guest / Link</Button>
          <Button variant="glass">Glassmorphism</Button>
          <Button variant="primary" disabled>Disabled</Button>
          <Button variant="primary" size="icon"><Plus className="h-4 w-4" /></Button>
          <Button variant="outline" size="icon"><Trash2 className="h-4 w-4" /></Button>
          <Button variant="glass" size="icon"><Search className="h-4 w-4" /></Button>
        </div>
      </section>

      {/* 4. Glassmorphism & Cards */}
      <section className="space-y-6">
        <h2 className="text-2xl font-semibold border-b border-white/10 pb-2">Glassmorphism & Cards</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Default Card */}
          <div className="rounded-lg border border-border bg-card text-card-foreground shadow-sm">
            <div className="flex flex-col space-y-1.5 p-6">
              <h3 className="text-2xl font-semibold leading-none tracking-tight">Standard Card</h3>
              <p className="text-sm text-muted-foreground">Used for general content blocks.</p>
            </div>
            <div className="p-6 pt-0">
              <p>Content goes here.</p>
            </div>
            <div className="flex items-center p-6 pt-0">
               <Button variant="outline" size="sm" className="w-full">Action</Button>
            </div>
          </div>

          {/* Glass Card */}
          <div className="rounded-lg glass text-foreground shadow-sm relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
            <div className="flex flex-col space-y-1.5 p-6 relative z-10">
              <h3 className="text-2xl font-semibold leading-none tracking-tight text-primary">Glass Card</h3>
              <p className="text-sm text-gray-300">Used for overlaying on images.</p>
            </div>
            <div className="p-6 pt-0 relative z-10">
              <p className="text-gray-200">This simulates the effect needed for the Gallery view.</p>
            </div>
             <div className="flex items-center p-6 pt-0 relative z-10">
               <Button variant="glass" size="sm" className="w-full">View Details</Button>
            </div>
          </div>

          {/* Gallery Item Mockup */}
           <div className="rounded-xl overflow-hidden relative aspect-[3/4] group cursor-pointer border border-white/10">
              <div className="absolute inset-0 bg-neutral-800 animate-pulse" /> {/* Placeholder Image */}
              <div className="absolute inset-0 gallery-scrim opacity-60 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform">
                  <h4 className="font-bold text-lg text-white">เจ้าทองเอก</h4>
                  <p className="text-xs text-gray-300">ม้าล่อรำวง (2.8 kg)</p>
              </div>
              <div className="absolute top-2 right-2">
                  <span className="bg-primary text-white text-[10px] px-2 py-1 rounded font-bold uppercase tracking-wide shadow-lg">
                      Public
                  </span>
              </div>
           </div>

        </div>
      </section>

    </div>
  );
}

function ColorCard({ name, className }: { name: string; className: string }) {
  return (
    <div className="space-y-2">
      <div className={cn("h-20 w-full rounded-md shadow-md flex items-center justify-center font-mono text-xs font-bold", className)}>
        Example
      </div>
      <p className="text-sm font-medium text-center">{name}</p>
    </div>
  );
}
