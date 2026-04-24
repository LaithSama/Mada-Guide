import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from 'src/interfaces/category';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private httpClient = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/categories';

  getCategory(): Observable<Category[]> {
    return this.httpClient.get<Category[]>(this.apiUrl);
  }
}
