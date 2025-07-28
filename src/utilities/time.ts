import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);

export const LyxaTimezone = dayjs.tz.guess();

// input: timeStr: 1500
// output: 1200
export const convertTimeToUTC = (timeStr: string, zone = 'Asia/Beirut') => {
    const hour = Number(timeStr.slice(0, 2));
    const minute = Number(timeStr.slice(2));
    return dayjs()
        .tz(zone)
        .set('hour', hour)
        .set('minute', minute)
        .set('second', 0)
        .set('millisecond', 0)
        .utc()
        .format('HHmm');
};

// input: timeStr: 1200
// output: 1500
export const convertTimeFromUTC = (utcTimeStr: string, zone = 'Asia/Beirut') => {
    const hour = Number(utcTimeStr.slice(0, 2));
    const minute = Number(utcTimeStr.slice(2));
    return dayjs()
        .utc()
        .set('hour', hour)
        .set('minute', minute)
        .set('second', 0)
        .set('millisecond', 0)
        .tz(zone)
        .format('HHmm');
};
