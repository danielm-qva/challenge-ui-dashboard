"use client"
import {ChevronDown, Menu, Search} from "lucide-react"
import {useState} from "react"
import SelectOperator from "../SelectOperator/SelectOperator";
import FilterDate from "../FilterDate/FilterDate";

export function AppHeader({onToggleSidebar}: { onToggleSidebar: () => void }) {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false)

    return (
        <>
            <header className="flex h-16 items-center justify-between border-b bg-white px-6">
                <button
                    onClick={onToggleSidebar}
                    className="inline-flex items-center justify-center rounded-md p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-500 lg:hidden"
                >
                    <Menu className="h-6 w-6"/>
                </button>

                {/* Search */}
                <div className="hidden gap-4 items-center justify-center px-6 md:flex  md:flex-1 ">
                    <div className="relative w-full max-w-lg">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"/>
                        <input
                            type="search"
                            placeholder="Search"
                            className="w-full pl-10 pr-4 h-10 rounded-md border border-slate-200 bg-white text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        />
                    </div>
                    <SelectOperator/>
                    <FilterDate/>
                </div>


                <div className="flex items-center space-x-4">
                    <div className="relative">
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className="flex items-center space-x-2 px-2 py-2 rounded-md text-sm font-medium transition-colors hover:bg-slate-100 hover:text-slate-900"
                        >
                            {/*<Image*/}
                            {/*    src="/professional.png"*/}
                            {/*    alt="Tom Cook"*/}
                            {/*    className="h-8 w-8 rounded-full object-cover"*/}
                            {/*    onError={(e) => {*/}
                            {/*        const target = e.target as HTMLImageElement*/}
                            {/*        target.style.display = "none"*/}
                            {/*        target.nextElementSibling?.classList.remove("hidden")*/}
                            {/*    }}*/}
                            {/*/>*/}
                            <div
                                className="hidden h-8 w-8 rounded-full bg-slate-100 md:flex items-center justify-center text-sm font-medium">
                                TC
                            </div>
                            <span className="text-sm font-medium">Daniel</span>
                            <ChevronDown className="h-4 w-4"/>
                        </button>

                        {isDropdownOpen && (
                            <>
                                <div className="fixed inset-0 z-10" onClick={() => setIsDropdownOpen(false)}></div>
                                <div
                                    className="absolute right-0 z-20 mt-2 w-56 rounded-md border border-slate-200 bg-white p-1 shadow-md">
                                    <div className="px-2 py-1.5 text-sm font-semibold">My Account</div>
                                    <div className="h-px bg-slate-200 my-1"></div>
                                    <button
                                        className="flex w-full items-center rounded-sm px-2 py-1.5 text-sm hover:bg-slate-100">
                                        Profile
                                    </button>
                                    <button
                                        className="flex w-full items-center rounded-sm px-2 py-1.5 text-sm hover:bg-slate-100">
                                        Settings
                                    </button>
                                    <button
                                        className="flex w-full items-center rounded-sm px-2 py-1.5 text-sm hover:bg-slate-100">
                                        Support
                                    </button>
                                    <div className="h-px bg-slate-200 my-1"></div>
                                    <button
                                        className="flex w-full items-center rounded-sm px-2 py-1.5 text-sm hover:bg-slate-100">
                                        Sign out
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </header>
            <div className={'flex border border-b-stone-950 gap-2 px-6 py-4 md:hidden'}>
                <SelectOperator/>
                <FilterDate/>
            </div>
        </>

    )
}
