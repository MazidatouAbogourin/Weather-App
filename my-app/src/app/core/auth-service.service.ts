import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {

  constructor(private http: HttpClient) { }
  login(username: string, password: string){
    return this.http.post('http://localhost:3000/login',{username, password})
  }
  getWeatherInfo(city: string): Observable<any> {
  const params = new HttpParams()
    .set('city', city)
    .set('appid', environment.api_key);

  return this.http.get<any>('http://localhost:3000/weather', { params });
}
}
