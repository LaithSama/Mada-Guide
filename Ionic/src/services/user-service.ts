import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Users } from 'src/interfaces/users';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private httpClient = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/users';

  getUsers(): Observable<any> {
    return this.httpClient.get<any>(this.apiUrl);
  }

  createUser(user: Users): Observable<Users> {
    return this.httpClient.post<Users>(
      this.apiUrl,
      user
    );
  }

  login(user: Users): Observable<Users | null> {
    return this.httpClient.post<Users | null>(
      this.apiUrl,
      user
    );
  }
}
