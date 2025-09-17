
import { AppSidebar } from "@/components/Dashboard/app-sidebar";
import { SiteHeader } from "@/components/Dashboard/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { adminAuth } from "@/lib/firebase-admin";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Page() {
  const sessionCookie = cookies().get("session")?.value;
  if (!sessionCookie) {
    return redirect('/');
  }
  try {
    await adminAuth.verifySessionCookie(sessionCookie, true);
  } catch (error) {
    return redirect('/');
  }

  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <SiteHeader />
          <div>Server Page</div>
        </SidebarInset>
      </SidebarProvider>
    </>
  );
}
