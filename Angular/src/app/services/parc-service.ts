import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Parc } from '../interfaces/parcs';

@Injectable({
  providedIn: 'root',
})
export class ParcService {
  private httpClient = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/parcs';

  getParcs(): Observable<Parc[]> {
    return this.httpClient.get<Parc[]>(this.apiUrl);
  }
}
