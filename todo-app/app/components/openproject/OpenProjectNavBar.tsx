import { SidebarTrigger } from "@/components/ui/sidebar";
import OpenAddProjects from "./OpenAddProjects";
import { getProjects } from "@/app/lib/openprojects/openprojects";

export default async function OpenProjectNavbar() {
  const { projectCount } = await getProjects();
  return (
    <div className="flex fixed top-0 bg-brand-surface text-brand-text shadow w-full p-6">
      <div className="">
        <SidebarTrigger />
      </div>
      <div className="flex flex-1 justify-between">
        <div>
          <h1 className="mx-10 text-xl font-semibold">
            Projects ({projectCount})
          </h1>
        </div>
        <div>
          <OpenAddProjects />
        </div>
      </div>
    </div>
  );
}
