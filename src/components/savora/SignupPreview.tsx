import { BarChart3, Boxes, CalendarDays, Sparkles, Expand } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import preview from "@/assets/savora-dashboard-example.png.asset.json";

const features = [
  { icon: Sparkles, title: "AI search & recommendations", text: 'Ask “How many sets can we build?” or find low-stock wares and restock priorities.' },
  { icon: BarChart3, title: "Sales & data analysis", text: "Compare collections with pie and bar charts, spot top sellers and review quarterly performance." },
  { icon: Boxes, title: "Stock & dinner-set planning", text: "Track ware stock, influencer and showroom notes, and plan dinner sets for 4 or 6." },
  { icon: CalendarDays, title: "Contacts & calendar", text: "Keep B2B and B2C contacts, remarks, upcoming events and team updates together." },
];

export function SignupPreview() {
  return (
    <section aria-label="Inside Savora CRM" className="min-w-0">
      <p className="label-caps text-primary">A look inside</p>
      <h1 className="mt-2 font-display text-3xl sm:text-4xl">Savora CRM Dashboard</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Your collections, stock, sales and daily plans — with AI to help make sense of the numbers.
      </p>
      <figure className="mt-6">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" className="relative block h-auto w-full overflow-hidden rounded-md border border-border p-0 shadow-card hover:bg-transparent" aria-label="Enlarge Savora dashboard preview">
              <img src={preview.url} width={1200} height={820} alt="Example Savora dashboard showing collection sales charts, stock totals, an AI answer about buildable dinner sets, and calendar events." className="h-auto w-full" />
              <span className="absolute right-3 top-3 rounded-md border border-border bg-card p-2 text-foreground"><Expand className="size-4" /></span>
            </Button>
          </DialogTrigger>
          <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-6xl">
            <DialogTitle>Savora CRM — example dashboard</DialogTitle>
            <img src={preview.url} width={1200} height={820} alt="Enlarged example dashboard with sales analysis, stock planning and Ask CRM." className="h-auto w-full rounded-md" />
            <p className="text-xs text-muted-foreground">Illustrative data only. Actual CRM data stays private.</p>
          </DialogContent>
        </Dialog>
        <figcaption className="mt-2 text-xs text-muted-foreground">Static preview · Example data, not live business information</figcaption>
      </figure>
      <div className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex items-start gap-3">
            <Icon className="mt-0.5 size-5 shrink-0 text-primary" />
            <div><h2 className="font-sans text-sm font-semibold">{title}</h2><p className="mt-1 text-xs leading-relaxed text-muted-foreground">{text}</p></div>
          </div>
        ))}
      </div>
      <p className="mt-6 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">New accounts start with view-only access. Editing, sync and AI tools are available to authorised team editors.</p>
    </section>
  );
}