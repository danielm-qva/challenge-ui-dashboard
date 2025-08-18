"use client"
import {ChartAreaIcon, Home} from "lucide-react"
import Link from "next/link"
import {usePathname} from "next/navigation"
import {cn} from "../../libs/utils";

const navigation = [
    {name: "Inicio", href: "/", icon: Home},
    {name: "Metrica", href: "/metrics", icon: ChartAreaIcon},
]


export function AppSidebar() {
    const pathname = usePathname()

    return (
        <div className="flex h-full w-64 flex-col bg-slate-900 text-white">
            {/* Logo */}
            <div className="flex h-16 items-center px-6">
                <div className="flex h-8 w-8 items-center justify-center rounded bg-indigo-600">
                    <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                            fillRule="evenodd"
                            d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
                            clipRule="evenodd"
                        />
                    </svg>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 px-3 py-4">
                {navigation.map((item) => {
                    const isActive = pathname === item.href
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
                                isActive ? "bg-slate-800 text-white" : "text-slate-300 hover:bg-slate-800 hover:text-white",
                            )}
                        >
                            <item.icon className="mr-3 h-5 w-5 flex-shrink-0"/>
                            {item.name}
                        </Link>
                    )
                })}
            </nav>

            {/* Teams Section */}
            {/*<div className="px-3 py-4">*/}
            {/*    <h3 className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Your teams</h3>*/}
            {/*    <div className="mt-2 space-y-1">*/}
            {/*        {teams.map((team) => (*/}
            {/*            <Link*/}
            {/*                key={team.name}*/}
            {/*                href="#"*/}
            {/*                className="group flex items-center rounded-md px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white"*/}
            {/*            >*/}
            {/*                <div*/}
            {/*                    className="mr-3 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded bg-slate-700 text-xs font-medium text-slate-300 group-hover:bg-slate-600 group-hover:text-white">*/}
            {/*                    {team.initial}*/}
            {/*                </div>*/}
            {/*                {team.name}*/}
            {/*            </Link>*/}
            {/*        ))}*/}
            {/*    </div>*/}
            {/*</div>*/}
        </div>
    )
}
