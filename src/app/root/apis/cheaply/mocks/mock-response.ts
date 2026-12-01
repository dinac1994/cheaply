import { delay, Observable, of } from 'rxjs';

/** Simulates a backend round-trip. A structured clone is returned so callers can't mutate the mock source. */
export const mockResponse = <T>(data: T, latencyMs = 350): Observable<T> =>
  of(structuredClone(data)).pipe(delay(latencyMs));
