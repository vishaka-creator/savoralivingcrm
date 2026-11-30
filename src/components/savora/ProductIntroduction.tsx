import { BarChart3, Boxes, CalendarDays, Sparkles } from "lucide-react";
import workspace from "@/assets/savora-workspace.png.asset.json";

const capabilities = [
  { icon: Sparkles, title: "Ask CRM, get clarity", detail: "Ask how many sets can be built, which wares are running low and what to restock next. AI answers use the CRM data your account can read.", outcome: "Less searching. Clearer priorities." },
  { icon: BarChart3, title: "Understand performance", detail: "Compare collection sales in pie or bar charts, spot leading products and review quarterly performance.", outcome: "See what is selling, not just what is stocked." },
  { icon: Boxes, title: "Turn stock into a plan", detail: "Review ware stock, influencer and showroom allocations, costing and remarks. Dinner-set recipes show pieces in stock and how many sets are possible.", outcome: "Know what you can build next." },
  { icon: CalendarDays, title: "Keep the team aligned", detail: "Keep contacts, upcoming events and tomorrow’s build targets together. The Overview shows who last updated the CRM and what changed.", outcome: "One shared view of the next move." },
];

export function ProductIntroduction({ children }: { children?: React.ReactNode }) {
  return (
    <section aria-labelledby="product-introduction" className="mx-auto w-full max-w-6xl">
      <div className="max-w-3xl">
        <p className="label-caps">Inside the workspace</p>
        <h1 id="product-introduction" className="mt-3 text-4xl leading-tight tracking-normal sm:text-5xl">Savora CRM</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          From stock and sales to your next decision. A shared workspace to understand collection performance,
          ask better questions and plan what to build next.
        </p>
        {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
      </div>

      <figure className="mt-8">
        <img src={workspace.url} width={1200} height={740}
          alt="Illustrative Savora Overview with stock totals, buildable sets, collection sales bars and an Ask CRM answer about dinner-set capacity. All figures are sample data."
          className="h-auto w-full rounded-lg border border-border" fetchPriority="high" />
        <figcaption className="mt-3 text-xs text-muted-foreground">A look inside Savora · Static preview with example figures, not live CRM data.</figcaption>
      </figure>

      <div className="mt-10 grid gap-x-10 gap-y-8 border-t border-border pt-8 sm:grid-cols-2">
        {capabilities.map(({ icon: Icon, title, detail, outcome }) => (
          <div key={title} className="flex gap-4">
            <Icon className="mt-1 size-5 shrink-0 text-primary" aria-hidden="true" />
            <div>
              <h2 className="text-xl tracking-normal">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{detail}</p>
              <p className="mt-3 text-sm font-medium">{outcome}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-8 border-t border-border pt-5 text-xs leading-relaxed text-muted-foreground">
        Access is role-based. New accounts start view-only; approved admins can edit, sync and use Ask CRM.
        AI recommendations support your decisions and do not change stock automatically.
      </p>
    </section>
  );
}