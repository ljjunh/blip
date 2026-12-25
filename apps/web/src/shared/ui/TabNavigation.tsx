"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HomeIcon, StarIcon, TabBar, TabBarItem } from "@blip/ui";

const TABS = [
  { href: "/", label: "홈", icon: <HomeIcon /> },
  { href: "/watchlist", label: "관심", icon: <StarIcon /> },
];

export function TabNavigation() {
  const pathname = usePathname();

  return (
    <TabBar>
      {TABS.map((tab) => {
        const selected = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            replace
            aria-current={selected ? "page" : undefined}
          >
            <TabBarItem icon={tab.icon} label={tab.label} selected={selected} />
          </Link>
        );
      })}
    </TabBar>
  );
}
