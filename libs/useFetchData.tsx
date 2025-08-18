"use client";
import {useEffect, useState} from 'react';
import {useSearchParams} from "next/navigation";
import {useLoading} from "../component/LoadingComponent/Loading";

export function useFetchData(url: string) {
    const BASE_URL = process.env.NEXT_PUBLIC_URL_BACKEND || 'http://localhost:3000';
    const [data, setData] = useState(null);
    const {setLoading} = useLoading();
    const [error, setError] = useState<Error | null>(null);
    const searchParams = useSearchParams();
    const urlFinal = BASE_URL + url;
    const paramsString = searchParams.toString();

    useEffect(() => {
        const controller = new AbortController();
        const signal = controller.signal;
        setLoading(true);
        fetch(searchParams.toString() === '' ? urlFinal : `${urlFinal}?${paramsString}`, {signal})
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
                return res.json();
            })
            .then((json) => setData(json))
            .catch((err) => {
                if (err.name !== "AbortError") setError(err);
            })
            .finally(() => setLoading(false));

        return () => controller.abort();
    }, [url, searchParams, BASE_URL, setLoading, urlFinal, paramsString]);

    return {data, error};
}
