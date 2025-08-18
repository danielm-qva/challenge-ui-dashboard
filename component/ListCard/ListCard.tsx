'use client'
import CardMetrics from "../CardMetrics/CardMetrics";
import {EmptyState} from "../EmptyState/EmptyState";
import {useEffect, useState} from "react";
import {socket} from "@/app/socket";

const ListCard = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        socket.on("data-update", (newData) => {
             // console.log("📡 Data recibida:", newData);
            setData(newData);
        });
        socket.emit("params-dynamic", {from: "2004-08-10", to: "2004-08-17"});
        return () => {
            socket.off("data-update");
            socket.off("params-dynamic");
        };
    }, []);

    if (!data || Object.keys(data).length === 0) {
        return <EmptyState title={'No hay datos disponibles'} description={'No se encontraron datos para mostrar.'}
                           actionLabel={'Limpiar Filtros'}/>
    }

    return (<>
        <div>
            <h1 className="text-3xl font-bold text-slate-900">Metricas</h1>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
            {Object.keys(data ?? [])?.map((item, index: number) => (
                <CardMetrics key={index} name={item} value={data?.[item] ?? 0}/>
            ))}
        </div>
    </>)
}

export default ListCard;
