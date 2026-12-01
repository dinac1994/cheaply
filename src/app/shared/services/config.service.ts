import { Injectable, isDevMode } from '@angular/core';
import { IAppConfig } from './types/i-app.config';

@Injectable({ providedIn: 'root' })
export class ConfigService {

  private readonly mode = isDevMode() ? 'dev' : 'prod';
  private readonly configPath = `assets/config/config.${this.mode}.json`;

  config: IAppConfig;

  //promise is set because of app initializer
  async loadConfig(): Promise<void> {
    const data = await fetch(this.configPath, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      }
    });

    this.config = await data.json();
  }

}
