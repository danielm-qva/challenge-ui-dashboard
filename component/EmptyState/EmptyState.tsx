"use client"
import {useCallback, useEffect, useState} from "react"
import {useRouter} from "next/navigation";

interface EmptyStateProps {
    title?: string
    description?: string
    actionLabel: string
    icon?: "data" | "search" | "folder" | "chart"
}

export function EmptyState({
                               title = "No hay datos disponibles",
                               description = "Parece que no tenemos información para mostrar en este momento.",
                               actionLabel,
                               icon = "data",
                           }: EmptyStateProps) {
    const [isAnimating, setIsAnimating] = useState(false)
    const router = useRouter();

    useEffect(() => {
        const interval = setInterval(() => {
            setIsAnimating(true)
            setTimeout(() => setIsAnimating(false), 2000)
        }, 4000)

        return () => clearInterval(interval)
    }, [])


    const handelRemoveFilter = useCallback(() => {
        const a = window.location.pathname
        router.replace(a, {scroll: false})
    }, [router])

    const renderIcon = () => {
        const baseClasses = `w-24 h-24 mx-auto mb-6 transition-all duration-500 ${
            isAnimating ? "scale-110 rotate-3" : "scale-100 rotate-0"
        }`

        switch (icon) {
            case "search":
                return (
                    <div className={baseClasses}>
                        <svg viewBox="0 0 100 100" className="w-full h-full text-gray-400">
                            <circle cx="40" cy="40" r="25" fill="none" stroke="currentColor" strokeWidth="3"
                                    className="opacity-60"/>
                            <path
                                d="m60 60 15 15"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                className="opacity-60"
                            />
                            <circle cx="40" cy="40" r="8" fill="currentColor" className="opacity-30"/>
                            <text x="50" y="85" textAnchor="middle" className="text-xs fill-current opacity-50">
                                Sin resultados
                            </text>
                        </svg>
                    </div>
                )

            case "folder":
                return (
                    <div className={baseClasses}>
                        <svg viewBox="0 0 100 100" className="w-full h-full text-gray-400">
                            <path
                                d="M20 25h25l5 8h30c3 0 5 2 5 5v32c0 3-2 5-5 5H20c-3 0-5-2-5-5V30c0-3 2-5 5-5z"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                className="opacity-60"
                            />
                            <circle cx="50" cy="50" r="3" fill="currentColor" className="opacity-40"/>
                            <circle cx="40" cy="55" r="2" fill="currentColor" className="opacity-30"/>
                            <circle cx="60" cy="45" r="2" fill="currentColor" className="opacity-30"/>
                            <text x="50" y="85" textAnchor="middle" className="text-xs fill-current opacity-50">
                                Carpeta vacía
                            </text>
                        </svg>
                    </div>
                )

            case "chart":
                return (
                    <div className={baseClasses}>
                        <svg viewBox="0 0 100 100" className="w-full h-full text-gray-400">
                            <rect x="20" y="60" width="8" height="20" fill="currentColor" className="opacity-30"/>
                            <rect x="35" y="45" width="8" height="35" fill="currentColor" className="opacity-40"/>
                            <rect x="50" y="55" width="8" height="25" fill="currentColor" className="opacity-35"/>
                            <rect x="65" y="40" width="8" height="40" fill="currentColor" className="opacity-45"/>
                            <line x1="15" y1="85" x2="85" y2="85" stroke="currentColor" strokeWidth="2"
                                  className="opacity-50"/>
                            <line x1="15" y1="85" x2="15" y2="25" stroke="currentColor" strokeWidth="2"
                                  className="opacity-50"/>
                            <text x="50" y="95" textAnchor="middle" className="text-xs fill-current opacity-50">
                                Sin métricas
                            </text>
                        </svg>
                    </div>
                )

            default: // 'data'
                return (
                    <div className={baseClasses}>
                        <svg viewBox="0 0 100 100" className="w-full h-full text-gray-400">
                            <rect
                                x="25"
                                y="20"
                                width="50"
                                height="60"
                                rx="4"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                className="opacity-60"
                            />
                            <circle cx="50" cy="35" r="8" fill="none" stroke="currentColor" strokeWidth="2"
                                    className="opacity-40"/>
                            <line x1="35" y1="50" x2="65" y2="50" stroke="currentColor" strokeWidth="2"
                                  className="opacity-30"/>
                            <line x1="35" y1="58" x2="55" y2="58" stroke="currentColor" strokeWidth="2"
                                  className="opacity-25"/>
                            <line x1="35" y1="66" x2="60" y2="66" stroke="currentColor" strokeWidth="2"
                                  className="opacity-20"/>
                            <path
                                d="M45 35 L50 40 L55 30"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="opacity-50"
                            />
                            <text x="50" y="95" textAnchor="middle" className="text-xs fill-current opacity-50">
                                Sin datos
                            </text>
                        </svg>
                    </div>
                )
        }
    }

    return (
        <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
            {renderIcon()}

            <div className="space-y-3 max-w-md">
                <h3 className="text-xl font-semibold text-gray-500">{title}</h3>

                <p className="text-gray-400 leading-relaxed">{description}</p>
            </div>
            {
                actionLabel && <button
                    onClick={handelRemoveFilter}
                    className="mt-8 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900"
                >
                    {actionLabel}
                </button>
            }

            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className={`absolute w-1 h-1 bg-gray-500 rounded-full opacity-20 animate-pulse`}
                        style={{
                            left: `${20 + i * 15}%`,
                            top: `${30 + (i % 3) * 20}%`,
                            animationDelay: `${i * 0.5}s`,
                            animationDuration: `${2 + i * 0.3}s`,
                        }}
                    />
                ))}
            </div>
        </div>
    )
}
