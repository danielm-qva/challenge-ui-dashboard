'use client'

import {memo} from "react";
import {VALUES_KEY_LABELS} from "../../constants/utils";

type CardMetricsProps = {
    name: string,
    value: number,
}

const CardMetrics = ({name, value}: CardMetricsProps) => {
    return (<div className=" flex flex-col justify-center items-center rounded-lg bg-white p-3 shadow">
        <h3 className="text-lg font-medium text-slate-900 mb-2">{name} - {VALUES_KEY_LABELS[name]?.label}</h3>
        <p className="text-slate-600 mb-4">{value.toFixed(4)}</p>
    </div>)
}

export default memo(CardMetrics)
