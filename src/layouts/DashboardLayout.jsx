import { Outlet, useLocation } from "react-router-dom";
import { AppSidebar } from "@/components/AppSidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import Header from "./Header";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

const pageTitles = {
  "/dashboard": "Analytics",
  "/explore": "Explore",
  "/map": "Live Map",
  "/drivers": "Drivers",
  "/passengers": "Passengers",
  "/passengers/profile": "Passengers Profile",
  "/passengers/detail/:id": "Passengers Informations",
  "/authentication": "Authentication",
};

export default function DashboardLayout() {
  const { pathname } = useLocation();

  const isPassengerRoute = /^\/passengers\/detail\/[^/]+$/.test(pathname);

  const title =
    pageTitles[pathname] ??
    (isPassengerRoute ? pageTitles["/passengers/detail/:id"] : "eSakay");

  return (
    <SidebarProvider className="flex h-screen w-full overflow-hidden">
      <AppSidebar />

      <SidebarInset className="flex flex-col flex-1 min-h-screen bg-background w-full min-w-0">
        <Header />

        <div className="flex-1 w-full overflow-y-auto px-20 py-5 bg-gray-50">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
              </BreadcrumbItem>

              <BreadcrumbSeparator />

              {isPassengerRoute ? (
                <>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="/passengers">
                      Passengers
                    </BreadcrumbLink>
                  </BreadcrumbItem>

                  <BreadcrumbSeparator />

                  <BreadcrumbItem>
                    <BreadcrumbPage>{title}</BreadcrumbPage>
                  </BreadcrumbItem>
                </>
              ) : (
                <BreadcrumbItem>
                  <BreadcrumbPage>{title}</BreadcrumbPage>
                </BreadcrumbItem>
              )}
            </BreadcrumbList>
          </Breadcrumb>

          <div className="bg-white rounded-sm p-6 w-full mt-3">
            <Outlet />
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
