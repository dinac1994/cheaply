import { ApiBaseService } from '../api.base.service';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CheaplyApiService extends ApiBaseService {

  get apiKey() {
    return 'cheaply';
  }

  constructor() {
    super();
  }

}
