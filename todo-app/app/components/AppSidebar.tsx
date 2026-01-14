import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Home } from "lucide-react";
import LogoutButton from "./todo/LogoutButton";
import ThemeSwitcher from "./todo/ThemeSwitcher";
import TodoModal from "./todo/TodoModal";
import OpenProjectButton from "./openproject/OpenProjectButton";
import Link from "next/link";
import OpenMainProjects from "./openproject/OpenMainProjects";
import OpenAddProjects from "./openproject/OpenAddProjects";
import { Collapsible } from "@radix-ui/react-collapsible";

const items = [
  {
    title: "Home",
    url: "#",
    icon: Home,
  },
];

export default async function AppSidebar() {
  return (
    <Sidebar className="bg-brand-surface text-brand-text">
      <SidebarHeader className="flex flex-row justify-between bg-brand-surface text-brand-text">
        <h1 className="text-xl font-semibold">TODO APP</h1>
        <ThemeSwitcher />
      </SidebarHeader>
      <SidebarContent className="bg-brand-surface">
        <Collapsible>
          <SidebarGroup>
            <SidebarGroupLabel className="text-brand-text">
                
              Todo Application
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <Link href="/todos">
                    <SidebarMenuButton className="bg-brand-bg">
                      <Home />
                      <span className="ml-2">Todo</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <TodoModal />
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>

            <SidebarGroupLabel className="text-brand-text">
              Open Projects
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <OpenProjectButton />
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <OpenAddProjects />
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <OpenMainProjects />
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </Collapsible>
      </SidebarContent>
      <SidebarFooter className="bg-brand-surface text-brand-text">
        <SidebarMenu>
          <LogoutButton />
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
