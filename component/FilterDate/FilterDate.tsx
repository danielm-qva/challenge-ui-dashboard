'use client'
import {DATE_RANGE_LABELS, OPTIONS_DATE} from "../../constants/utils";
import {useCallback, useEffect, useState} from "react";
import {useRouter} from "next/navigation";
import serveFunction from "../../constants/date";

const FilterDate = () => {
    const [value, setValue] = useState<string>('');
    const [open, setOpen] = useState(false);
    const router = useRouter();

    useEffect(() => {
        const searchParams = new URLSearchParams(window.location.search);
        if (value) {
            const [from, to] = serveFunction(value as OPTIONS_DATE);
            searchParams.set('from', from);
            searchParams.set('to', to);
            router.replace(`?${searchParams.toString()}`);
        }
    }, [router, value]);

    const handleClear = useCallback(() => {
        const searchParams = new URLSearchParams(window.location.search);
        setValue('');
        searchParams.delete('from');
        searchParams.delete('to');
        router.replace(`?${searchParams.toString()}`);
        setOpen(false);
    }, [router])

    return (
        <div className="relative max-w-xs min-w-[160px]">
            <button
                onClick={() => setOpen(!open)}
                className="w-full bg-transparent text-slate-700 text-sm border border-slate-200 rounded pl-3 pr-8 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-400 shadow-sm appearance-none cursor-pointer flex justify-between items-center"
            >
                <div className={'flex items-center justify-between w-full'}>
                    <div>
                        {DATE_RANGE_LABELS[value as keyof typeof OPTIONS_DATE] || "Selecciona un rango"}
                    </div>

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth="1.2"
                        stroke="currentColor"
                        className={`h-5 w-5 transition-transform ${open ? "rotate-180" : ""}`}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round"
                              d="M8.25 15 12 18.75 15.75 15m-7.5-6L12 5.25 15.75 9"/>
                    </svg>
                </div>
            </button>

            {open && (
                <div
                    className="absolute left-0 right-0 mt-1 border border-slate-200 rounded bg-white shadow-md z-233 max-h-60 overflow-y-auto">
                    {Object.keys(OPTIONS_DATE)
                        .filter((key) => isNaN(Number(key)))
                        .map((key) => (
                            <div
                                key={key}
                                onClick={() => {
                                    setValue(OPTIONS_DATE[key as keyof typeof OPTIONS_DATE]);
                                    setOpen(false);
                                }}
                                className="px-3 py-2 text-sm hover:bg-slate-100 cursor-pointer"
                            >
                                {DATE_RANGE_LABELS[key as keyof typeof OPTIONS_DATE]}
                            </div>
                        ))}
                    <div
                        onClick={handleClear}
                        className="px-3 py-2 text-sm text-red-500 font-medium hover:bg-red-50 cursor-pointer border-t border-slate-200"
                    >
                        Limpiar
                    </div>
                </div>
            )}
        </div>
    );
};

export default FilterDate;
