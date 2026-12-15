import { BrandMark } from "./brand-mark";
import { LanguageSwitcher } from "./language-switcher";

export function AppTopBar() {
  return (
    <header className="mx-4 mt-4 flex min-h-16 items-center justify-between gap-2 rounded-xl bg-white px-3 sm:gap-3 sm:px-4 shadow-card sm:mx-6 lg:mx-8 lg:justify-end">
      <div className="min-w-0 lg:hidden">
        <BrandMark />
      </div>
      <LanguageSwitcher />
    </header>
  );
}
