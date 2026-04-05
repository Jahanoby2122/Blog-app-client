import { AppSidebar } from "@/components/app-sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Roles } from "@/constans/roles"
import { userService } from "@/services/user.service"
import React from "react"
export default async function DashboardLayout({admin,user}: {
  children: React.ReactNode
   admin: React.ReactNode
    user: React.ReactNode }) {



      const data = await userService.getSession()
      console.log("dashboard data", data)

      if (data.error) {
        throw new Error(data.error)
      }

      const userInfo = data.data.user


  return (
    <SidebarProvider>
      <AppSidebar user={userInfo}/>
      <SidebarInset>
  
        {/* childrent */}
        <div className="flex flex-1 flex-col gap-4 p-4">
          {userInfo.role===Roles.admin ? admin : user}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
