import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Plage } from 'src/interfaces/plages';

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
