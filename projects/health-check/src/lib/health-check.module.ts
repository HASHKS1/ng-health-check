import { NgModule } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { HealthCheckComponent } from './health-check.component';



@NgModule({
  declarations: [
    HealthCheckComponent
  ],
  imports: [
    HttpClientModule
  ],
  exports: [
    HealthCheckComponent
  ]
})
export class HealthCheckModule { }
