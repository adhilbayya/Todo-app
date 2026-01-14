import AppSidebar from "@/app/components/AppSidebar";
import Navbar from "@/app/components/todo/Navbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { auth } from "@/app/lib/auth";
import { redirect } from "next/navigation";
import { getTodos } from "@/app/lib/todos";
import { TodoProvider } from "@/app/context/TodoContext";
import OpenProjectNavbar from "../components/openproject/OpenProjectNavBar";

export default async function TodoLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }
  const todos = await getTodos(session.user.id);

  return (
    <SidebarProvider>
      <TodoProvider initialTodos={todos} userID={session.user.id}>
        <AppSidebar />
        <main className="w-full">
          <OpenProjectNavbar />
          {children}
        </main>
      </TodoProvider>
    </SidebarProvider>
  );
}
