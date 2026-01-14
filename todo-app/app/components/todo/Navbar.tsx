import { SidebarTrigger } from "@/components/ui/sidebar";
import TodoModal from "./TodoModal";

export default function Navbar() {
  return (
    <div className="flex fixed top-0 bg-brand-surface text-brand-text shadow w-full p-6">
      <div className="">
        <SidebarTrigger />
      </div>
      <div className="flex flex-1 justify-between">
        <div>
          <h1 className="mx-10 text-xl font-semibold">Plan your day</h1>
        </div>
        <div>
          <TodoModal />
        </div>
      </div>
    </div>
  );
}
