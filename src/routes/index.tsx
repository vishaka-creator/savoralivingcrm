import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { ProductIntroduction } from "@/components/savora/ProductIntroduction";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Savora Inventory & Sales CRM — internal operations" },
      {
        name: "description",
        content:
          "Sign in to Savora's internal CRM: raw material stock, boxes by SKU, how many sets are buildable, and monthly sales across all five collections.",
      },
      { property: "og:title", content: "Savora Inventory & Sales CRM" },
      {
        property: "og:description",
        content:
          "Live stock, kitting and sales for Zebra, Mini, Le Cirque, Mahjong and Orchid — synced from Google Sheets.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Landing,
});

function Landing() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      if (data.session) router.navigate({ to: "/dashboard", replace: true });
      else setChecking(false);
    });
    return () => {
      active = false;
    };
  }, [router]);

  return (
    <div className="min-h-screen bg-background">
      <div className="px-5 py-10 sm:px-8 sm:py-14">
        <ProductIntroduction>
          <Button asChild size="lg" disabled={checking}>
            <Link to="/auth">Sign in</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/auth" search={{ mode: "signup" }}>
              Request access
            </Link>
          </Button>
        </ProductIntroduction>
      </div>
    </div>
  );
}
