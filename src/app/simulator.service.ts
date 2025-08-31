import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environment';
import { Observable } from 'rxjs';
import { SubmitDto } from './dto.model';

@Injectable({
  providedIn: 'root'
})
export class SimulatorService {

  constructor(private http: HttpClient) { }

  private readonly apiUrl = `${environment.apiBaseUrl}/api/montyhall/`;

  runSimulator(payload: SubmitDto): Observable<any> {
    return this.http.post<any>(this.apiUrl + 'simulate', payload);
  }
}
