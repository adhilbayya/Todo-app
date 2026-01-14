import AppSidebar from "../components/AppSidebar";
import Navbar from "../components/todo/Navbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { auth } from "../lib/auth";
import { redirect } from "next/navigation";
import { getTodos } from "../lib/todos";
import { TodoProvider } from "../context/TodoContext";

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
          <Navbar />
          {children}
        </main>
      </TodoProvider>
    </SidebarProvider>
  );
}
