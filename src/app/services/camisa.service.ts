import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Camisa } from '../models/camisa.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CamisaService {
  private apiUrl = `${environment.apiUrl}/camisas`;

  constructor(private http: HttpClient) { }

  getCamisas(): Observable<Camisa[]> {
    return this.http.get<Camisa[]>(this.apiUrl);
  }
}