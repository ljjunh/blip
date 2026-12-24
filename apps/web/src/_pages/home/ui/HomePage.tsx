import Link from "next/link";
import { Navigator, SearchFieldPlaceholder } from "@blip/ui";
import { SEARCH_PLACEHOLDER } from "@/entities/company";

export function HomePage() {
  return (
    <>
      <Navigator title="Blip" />
      <main className="mx-auto flex max-w-140 flex-col gap-6 px-4 pt-2 pb-8">
        <Link href="/search" className="block">
          <SearchFieldPlaceholder>{SEARCH_PLACEHOLDER}</SearchFieldPlaceholder>
        </Link>
      </main>
    </>
  );
}
