import { Pipe, PipeTransform } from '@angular/core';
import { relativeDraw } from './date-utils';

@Pipe({ name: 'relativeDraw', standalone: true })
export class RelativeDrawPipe implements PipeTransform {
  transform(isoDate: string): string {
    return isoDate ? relativeDraw(isoDate) : '';
  }
}
