import { Pipe, PipeTransform } from '@angular/core';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

const ordinal = (n: number) => {
  const rem100 = n % 100;
  if (rem100 >= 11 && rem100 <= 13) {
    return n + 'th';
  }
  switch (n % 10) {
    case 1: return n + 'st';
    case 2: return n + 'nd';
    case 3: return n + 'rd';
    default: return n + 'th';
  }
};

/** '2026-11-06' -> 'November 6th, 2026' */
@Pipe({ name: 'ordinalDate', standalone: true })
export class OrdinalDatePipe implements PipeTransform {
  transform(isoDate: string): string {
    if (!isoDate) {
      return '';
    }
    const [y, m, d] = isoDate.substring(0, 10).split('-').map(Number);
    return MONTHS[m - 1] + ' ' + ordinal(d) + ', ' + y;
  }
}
