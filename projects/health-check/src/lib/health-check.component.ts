import { Component, ViewEncapsulation, OnInit } from '@angular/core';
import { HealthCheckService } from './health-check.service';
import { firstValueFrom } from 'rxjs';

@Component({
  selector: 'lib-health-check',
  templateUrl: './health.component.html',
  styleUrls: ['./health.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class HealthCheckComponent implements OnInit {
  public backendStatus = 'Checking';
  public frontendStatus = 'Checking';

  constructor(private healthCheckService: HealthCheckService) {}

  async ngOnInit(): Promise<void> {
    this.checkFrontendStatus();
    await this.checkBackendStatus();
  }

  async checkBackendStatus(): Promise<void> {
    try {
      await firstValueFrom(this.healthCheckService.checkBackendHealth());
      this.backendStatus = 'UP';
    } catch (error) {
      this.backendStatus = 'DOWN';
    }
  }

  checkFrontendStatus(): void {
    this.healthCheckService.checkFrontendHealth().subscribe({
      next: (response: any) => {
        this.frontendStatus = response.status;
      },
      error: () => {
        this.frontendStatus = 'DOWN';
      }
    });
  }
}
