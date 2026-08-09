import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:8000';

  gerarRelatorio(payload: any): Observable<any> {

    return this.http.post(
      `${this.apiUrl}/predict`,
      payload
    );
  }
}