import Link from "next/link";
import { usePathname } from "next/navigation";
import { LucideIcon } from "lucide-react";

interface SidebarItem {
  icon: LucideIcon;
  label: string;
  href: string;
}

interface FloatingSidebarProps {
  items: SidebarItem[];
  position?: "left" | "right";
}

export default function FloatingSidebar({ items, position = "left" }: FloatingSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`absolute ${position === "left" ? "left-4" : "right-4"} top-4 bottom-4 z-[1000] flex flex-col items-center py-4 w-14 hover:w-56 transition-[width] duration-300 border border-[#374151] bg-[#0D1321]/95 overflow-hidden group shadow-2xl backdrop-blur-sm`}
    >
      <nav className="flex h-full w-full flex-col gap-2 items-stretch text-xs uppercase tracking-wider text-[#9CA3AF]">
        {items.map((item) => {
          const isActive = pathname === item.href || (pathname?.startsWith(item.href) && item.href !== "/");
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex h-12 w-full items-center px-4 transition-colors ${
                isActive ? "text-[#10B981] bg-[#1F2937]/50 border-l-2 border-[#10B981]" : "hover:bg-[#1F2937] hover:text-white border-l-2 border-transparent"
              }`}
            >
              <item.icon className={`h-5 w-5 shrink-0 ${isActive ? "text-[#10B981]" : ""}`} />
              <span className="ml-4 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
