import {  inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Parcs } from 'src/interfaces/parcs';

@Injectable({
  providedIn: 'root',
})
export class ParcService {
  private httpClient = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/parcs';

  getParcs(): Observable<Parcs[]> {
    return this.httpClient.get<Parcs[]>(this.apiUrl);
  }
}
