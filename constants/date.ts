import {format, subDays, subMonths, subYears} from "date-fns";
import {OPTIONS_DATE} from "./utils";

const formatDate = (date: Date, params: string = 'yyyy-MM-dd') => {
    return format(date, params);
}

const datePivote = subYears(new Date(), 21);

const subDaysCustom = (days: number) => {
    return subDays(datePivote, days);
}

const lastDay = () => {
    return [formatDate(subDaysCustom(1)), formatDate(datePivote)]
}

const lastFiveDays = () => {
    return [formatDate(subDaysCustom(5)), formatDate(datePivote)]
}

const lastWeek = () => {
    return [formatDate(subDaysCustom(7)), formatDate(datePivote)]
}

const lastMonth = () => {
    return [formatDate(subMonths(new Date(), 1)), formatDate(datePivote)]
}

const lastTwoMonth = () => {
    return [formatDate(subMonths(new Date(), 2)), formatDate(datePivote)]
}
const lastYears = () => {
    return [formatDate(subYears(new Date(), 1)), formatDate(datePivote)]
}


const serveFunction = (value: OPTIONS_DATE) => {
    switch (value) {
        case OPTIONS_DATE.LAST_DAY:
            return lastDay();
        case OPTIONS_DATE.LAST_FIVE_DAY:
            return lastFiveDays();
        case OPTIONS_DATE.LAST_WEEK:
            return lastWeek();
        case OPTIONS_DATE.LAST_MONTH:
            return lastMonth();
        case OPTIONS_DATE.LAST_TWO_MONTH:
            return lastTwoMonth();
        case OPTIONS_DATE.LAST_YEAR:
            return lastYears();
        default:
            return lastDay()
    }
}

export default serveFunction
