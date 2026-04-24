import { inject, Inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Plage } from '../interfaces/plages';

@Injectable({
  providedIn: 'root',
})
export class PlageService {
  private httpClient = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/plages';

  getPlages(): Observable<Plage[]> {
    return this.httpClient.get<Plage[]>(this.apiUrl);
  }
}
