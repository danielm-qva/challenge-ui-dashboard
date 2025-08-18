"use client"
import  {ReactNode} from "react"
import {useState} from "react"
import {AppSidebar} from "../AppSidebar/AppSidebar";
import {AppHeader} from "../AppHeader/AppHeader";

interface DashboardLayoutProps {
    children: ReactNode
}

export function DashboardLayout({children}: DashboardLayoutProps) {
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

    return (
        <div className="flex h-screen bg-slate-50">
            {isMobileSidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-zinc-200 lg:hidden"
                    onClick={() => setIsMobileSidebarOpen(false)}
                />
            )}
            <div
                className={`
          fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
          ${isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        `}
            >
                <AppSidebar/>
            </div>

            <div className="flex flex-1 flex-col overflow-hidden">
                <AppHeader onToggleSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}/>
                <main className="flex-1 overflow-y-auto">
                    <div className="relative h-full">
                        <div className="absolute inset-0 opacity-5"/>
                        {/* Content */}
                        <div className="relative z-10 p-6">{children}</div>
                    </div>
                </main>
            </div>
        </div>
    )
}
