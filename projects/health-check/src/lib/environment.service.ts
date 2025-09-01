// environment.service.ts
import { Injectable } from '@angular/core';

interface EnvironmentConfig {
  API_URL: string;
  WEB_URL: string;
}

@Injectable({
  providedIn: 'root'
})
export class EnvironmentService {
  private config?: EnvironmentConfig;

  setConfig(config: EnvironmentConfig) {
    this.config = config;
  }

  get API_URL(): string {
    if (!this.config?.API_URL) {
      throw new Error('Environment API URL not configured.');
    }
    return this.config.API_URL;
  }

  get WEB_URL(): string {
    if (!this.config?.WEB_URL) {
      throw new Error('Environment WEB URL not configured.');
    }
    return this.config.WEB_URL;
  }

}
