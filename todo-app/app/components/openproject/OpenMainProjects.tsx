import { SidebarMenuButton } from "@/components/ui/sidebar";
import { Globe2 } from "lucide-react";
import Link from "next/link";

export default function OpenMainProjects() {
  return (
    <Link href="http://localhost:8080" target="_blank">
      <SidebarMenuButton
        variant="outline"
        size="sm"
        className="bg-brand-bg text-brand-text"
      >
        <Globe2 /> Open OpenProject
      </SidebarMenuButton>
    </Link>
  );
}
