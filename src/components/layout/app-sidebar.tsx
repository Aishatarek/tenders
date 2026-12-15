import { Building2 } from "lucide-react";
import { BrandMark } from "./brand-mark";
import { SidebarNav } from "./sidebar-nav";

export function AppSidebar() {
  return (
    <aside className="hidden border-e border-line bg-white lg:sticky lg:top-0 lg:flex lg:h-dvh lg:flex-col">
      <div className="px-5 pt-6">
        <BrandMark />
      </div>
      <SidebarNav />
      <div aria-hidden="true" className="mt-auto flex justify-center pb-8">
        <span className="flex size-20 items-center justify-center rounded-full bg-brand-soft text-brand">
          <Building2 className="size-10" strokeWidth={1.5} />
        </span>
      </div>
    </aside>
  );
}
