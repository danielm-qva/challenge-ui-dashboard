import Table from "../../../../component/Tabla/Table";
import ListCard from "../../../../component/ListCard/ListCard";
import {Suspense} from "react";
import {EmptyState} from "../../../../component/EmptyState/EmptyState";

export default function Metrics() {
    return (
        <div className="space-y-6">
            <ListCard/>
            <Suspense fallback={<EmptyState title={'Cargando'} actionLabel={'Listo'}/>}>
                <Table/>
            </Suspense>
        </div>
    )
}

