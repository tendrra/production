
import { AppSidebar } from "@/components/Dashboard/app-sidebar";
import { SiteHeader } from "@/components/Dashboard/site-header";
import TabMenu from "@/components/Dashboard/tab-menu";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function Page() {
  // Authentication is handled by middleware and client-side auth context
  return (
    <>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <SiteHeader />
          <TabMenu />

        </SidebarInset>

      </SidebarProvider>
    </>
  );
}
