import { SidebarMenuButton } from "@/components/ui/sidebar";
import { FileText } from "lucide-react";
import Link from "next/link";

export default function OpenProjectButton() {
  return (
    <Link href="/projects" className={`text-sm`}>
      <SidebarMenuButton className="bg-brand-bg">
        <FileText className="w-4" />
        Project
      </SidebarMenuButton>
    </Link>
  );
}
