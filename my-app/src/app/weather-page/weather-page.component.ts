import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { AuthServiceService } from '../core/auth-service.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-weather-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './weather-page.component.html',
  styleUrl: './weather-page.component.css'
})
export class WeatherPageComponent {
  cityInput =new FormControl('');
  weatherData: any = null;
  errorMessage: string = '';
  constructor(private authService : AuthServiceService){

  }

  
  get city(){
    return this.cityInput.value ?? ""
  }
   getWeather() {
    if (!this.city) return;
    

    this.authService.getWeatherInfo(this.city).subscribe({
      next: (data) => {
      console.log(data)
        this.weatherData = data;
        this.errorMessage = '';
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Could not fetch weather. Please try again.';
        this.weatherData = null;
      }
    });
  }
}
