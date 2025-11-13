import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({providedIn: 'root'})
export class WelcomeDataService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {
  }

  getHelloWorldWithParam(param: string): Observable<{ message: string }> {
    return this.http.get<{ message: string }>(`${this.apiUrl}/api/hello-world/${param}`);
  }
}
