import { APP_INITIALIZER, Provider } from '@angular/core';
import { ConfigService } from '../../../shared/services/config.service';

export const appInitializerFactory = (configService: ConfigService) => () => configService.loadConfig();

export const appInitializerProvider: Provider = {
  provide: APP_INITIALIZER,
  useFactory: appInitializerFactory,
  deps: [ConfigService],
  multi: true
};
