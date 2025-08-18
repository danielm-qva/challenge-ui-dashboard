"use client"

import {useMemo, useReducer} from "react"
import {ChevronDownIcon, ChevronLeftIcon, ChevronRightIcon, ChevronUpIcon} from 'lucide-react'
import {useFetchData} from "../../libs/useFetchData";
import {ITable} from "../../interface/common";
import {columns} from "../../constants/columns.table";


const initialState = {
    searchTerm: "",
    currentPage: 1,
    rowsPerPage: 10,
    sortConfig: null as { key: string; direction: "asc" | "desc" } | null,
    visibleColumns: columns.map((col) => col.key),
    showColumnSelector: false,
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const ActionType = {
    SET_SEARCH: "SET_SEARCH",
    SET_PAGE: "SET_PAGE",
    SET_ROWS: "SET_ROWS",
    SET_SORT: "SET_SORT",
    TOGGLE_COLUMN: "TOGGLE_COLUMN",
    TOGGLE_COLUMN_SELECTOR: "TOGGLE_COLUMN_SELECTOR",
}

// {
//     searchTerm: string,
//         currentPage: number,
//     rowsPerPage: number,
//     sortConfig: { key: string; direction: "asc" | "desc" } | null,
//     visibleColumns: string[],
//     showColumnSelector: boolean
// }

function reducer(state: typeof initialState, action: {
    type: keyof typeof ActionType;
    payload: never
}) {
    switch (action.type) {
        case "SET_SEARCH":
            return {...state, searchTerm: action.payload, currentPage: 1}
        case "SET_PAGE":
            return {...state, currentPage: action.payload}
        case "SET_ROWS":
            return {...state, rowsPerPage: action.payload, currentPage: 1}
        case "SET_SORT":
            return {...state, sortConfig: action.payload}
        case "TOGGLE_COLUMN":
            return {
                ...state,
                visibleColumns: state.visibleColumns.includes(action.payload)
                    ? state.visibleColumns.filter((key) => key !== action.payload)
                    : [...state.visibleColumns, action.payload],
            }
        case "TOGGLE_COLUMN_SELECTOR":
            return {...state, showColumnSelector: !state.showColumnSelector}
        default:
            return state
    }
}

export default function Table() {
    const [state, dispatch] = useReducer(reducer, initialState)
    const {data} = useFetchData('/air-quality/range')

    const filteredData = useMemo(() => {
        return ((data || []) as ITable[])?.filter((row) =>
            Object.values(row).some((value) =>
                value.toString().toLowerCase().includes(state.searchTerm.toLowerCase())
            )
        )
    }, [state.searchTerm, data])


    const sortedData = useMemo(() => {
        if (!state.sortConfig) return filteredData
        return [...filteredData].sort((a, b) => {
            const aValue = a[state.sortConfig.key as keyof ITable]
            const bValue = b[state.sortConfig.key as keyof ITable]
            if (aValue < bValue) return state.sortConfig.direction === "asc" ? -1 : 1
            if (aValue > bValue) return state.sortConfig.direction === "asc" ? 1 : -1
            return 0
        })
    }, [filteredData, state.sortConfig])

    const paginatedData = useMemo(() => {
        const startIndex = (state.currentPage - 1) * state.rowsPerPage
        return sortedData.slice(startIndex, startIndex + state.rowsPerPage)
    }, [sortedData, state.currentPage, state.rowsPerPage])

    const totalPages = Math.ceil(sortedData.length / state.rowsPerPage)

    const handleSort = (key: string) => {
        dispatch({
            type: "SET_SORT",
            payload: {
                key,
                direction:
                    state.sortConfig?.key === key && state.sortConfig.direction === "asc"
                        ? "desc"
                        : "asc",
            },
        })
    }

    return (
        <div className="rounded-lg border border-gray-800">
            <div className="p-6 border-b border-gray-800 flex justify-between items-center">
                <h2 className="text-xl font-semibold text-black">Aire (Calidad)</h2>
                <div className="flex gap-4 items-center">
                    <input
                        type="text"
                        placeholder="Buscar..."
                        value={state.searchTerm}
                        onChange={(e) => dispatch({type: "SET_SEARCH", payload: e.target.value})}
                        className="border border-gray-700 rounded-lg px-4 py-2 text-black"
                    />

                    <div className="relative">
                        <button
                            onClick={() => dispatch({type: "TOGGLE_COLUMN_SELECTOR"})}
                            className="border border-gray-700 rounded-lg px-4 py-2 text-black flex items-center gap-2"
                        >
                            <span>Columnas</span>
                            <ChevronDownIcon className="w-4 h-4"/>
                        </button>
                        {state.showColumnSelector && (
                            <div
                                className="absolute right-0 mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-lg z-10 w-64 max-h-64 overflow-y-auto">
                                <div className="p-2">
                                    {columns.map((column) => (
                                        <label key={column.key}
                                               className="flex items-center gap-2 p-2 hover:bg-gray-700 rounded cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={state.visibleColumns.includes(column.key)}
                                                onChange={() => dispatch({type: "TOGGLE_COLUMN", payload: column.key})}
                                            />
                                            <span className="text-white text-sm">{column.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Tabla */}
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                    <tr className="border-b">
                        {columns.filter((c) => state.visibleColumns.includes(c.key)).map((c) => (
                            <th key={c.key} className="p-4 text-left font-medium whitespace-nowrap">
                                {c.sortable ? (
                                    <button onClick={() => handleSort(c.key)}
                                            className="flex items-center gap-1 text-black">
                                        {c.label}
                                        {state.sortConfig?.key === c.key ? (
                                            state.sortConfig.direction === "asc" ? (
                                                <ChevronUpIcon className="w-4 h-4"/>
                                            ) : (
                                                <ChevronDownIcon className="w-4 h-4"/>
                                            )
                                        ) : (
                                            <div className="w-4 h-4"/>
                                        )}
                                    </button>
                                ) : (
                                    c.label
                                )}
                            </th>
                        ))}
                    </tr>
                    </thead>
                    <tbody>
                    {paginatedData.map((row) => (
                        <tr key={row.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                            {columns.filter((c) => state.visibleColumns.includes(c.key)).map((c) => (
                                <td key={c.key} className="p-4 text-black">{row[c.key as keyof ITable]}</td>
                            ))}
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            {/* Footer */}
            <div className="p-4 border-t flex items-center justify-end gap-4">
                <div className="flex items-center gap-2">
                    <span className="text-black text-sm">Filas por página</span>
                    <select
                        value={state.rowsPerPage}
                        onChange={(e) => dispatch({type: "SET_ROWS", payload: Number(e.target.value)})}
                        className="border border-gray-700 rounded px-2 py-1 text-black text-sm"
                    >
                        <option value={5}>5</option>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                    </select>
                </div>
                <div className="text-black text-sm">
                    Página {state.currentPage} de {totalPages}
                </div>
                <div className="flex items-center gap-1">
                    <button
                        onClick={() => dispatch({type: "SET_PAGE", payload: Math.max(1, state.currentPage - 1)})}
                        disabled={state.currentPage === 1}
                        className="p-2 text-black disabled:opacity-50"
                    >
                        <ChevronLeftIcon className="w-4 h-4"/>
                    </button>
                    <button
                        onClick={() => dispatch({
                            type: "SET_PAGE",
                            payload: Math.min(totalPages, state.currentPage + 1)
                        })}
                        disabled={state.currentPage === totalPages}
                        className="p-2 text-black disabled:opacity-50"
                    >
                        <ChevronRightIcon className="w-4 h-4"/>
                    </button>
                </div>
            </div>
        </div>
    )
}
