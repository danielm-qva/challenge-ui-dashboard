export enum OPERATOR {
    AVG = 'avg',
    MIN = 'min',
    MAX = 'max',
}

export const OPERATOR_LABES: Record<string, string> = {
    'avg': 'Average',
    'min': 'Minimo',
    'max': 'Maximo',
};


export enum OPTIONS_DATE {
    LAST_DAY = 'LAST_DAY',
    LAST_FIVE_DAY = 'LAST_FIVE_DAY',
    LAST_WEEK = 'LAST_WEEK',
    LAST_MONTH = 'LAST_MONTH',
    LAST_TWO_MONTH = 'LAST_TWO_MONTH',
    LAST_YEAR = 'LAST_YEAR',
}


export const DATE_RANGE_LABELS: Record<OPTIONS_DATE, string> = {
    [OPTIONS_DATE.LAST_DAY]: 'Último día',
    [OPTIONS_DATE.LAST_FIVE_DAY]: 'Últimos 5 días',
    [OPTIONS_DATE.LAST_WEEK]: 'Última semana',
    [OPTIONS_DATE.LAST_MONTH]: 'Último mes',
    [OPTIONS_DATE.LAST_TWO_MONTH]: 'Últimos 2 meses',
    [OPTIONS_DATE.LAST_YEAR]: 'Último año',
};


export const VALUES_KEY_LABELS: Record<string, {
    label: string
}> = {
    CO: {label: "CO(GT)"},
    PT08S1: {label: "PT08.S1(CO)"},
    NMHC: {label: "NMHC(GT)"},
    C6H6: {label: "C6H6(GT)"},
    PT08S2: {label: "PT08.S2(NMHC)"},
    NOx: {label: "NOx(GT)"},
    PT08S3: {label: "PT08.S3(NOx)"},
    NO2: {label: "NO2(GT)"},
    PT08S4: {label: "PT08.S4(NO2)"},
    PT08S5: {label: "PT08.S5(O3)"},
    T: {label: "T"},
    RH: {label: "RH"},
    AH: {label: "AH"}
};



