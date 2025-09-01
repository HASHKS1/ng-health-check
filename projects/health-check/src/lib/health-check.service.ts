import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { EnvironmentService } from './environment.service';


@Injectable({
    providedIn: 'root'
  })

export class HealthCheckService {

    private backendHealthUrl: string;
    private frontendHealthUrl: string;


    constructor(private http: HttpClient, private envService: EnvironmentService) {

      this.backendHealthUrl =  `${this.envService.API_URL}/health`;
      this.frontendHealthUrl = this.envService.WEB_URL;

    }

    checkBackendHealth(): Observable<any> {

      return this.http.get(this.backendHealthUrl)

    }

    checkFrontendHealth(): Observable<any> {

        // Add any frontend health checks here if necessary
        return of({ status: 'UP' }); // Frontend is always considered UP if this service is called
      }
}
