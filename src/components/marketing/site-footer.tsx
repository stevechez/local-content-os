import { brand } from "@/lib/constants";

export function SiteFooter() {
  return (
    <footer className="border-t px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-muted-foreground md:flex-row">
        <p>
          © {new Date().getFullYear()} {brand.name}. All rights reserved.
        </p>

        <p>The content engine for businesses that do real work.</p>
      </div>
    </footer>
  );
}
