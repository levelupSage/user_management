import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface UserRequest {
  username: string;
  password: string;
  type: string;
  stateCode: number;
  districtCode: number;
  subDistrictCode: number;
  localbodyCode: number;
  localbodyType: number;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
    private apiUrl = 'http://localhost:8080/users';

  constructor(private http: HttpClient) {}

  createUser(user: UserRequest): Observable<any> {
    return this.http.post<any>(this.apiUrl, user);
  }
}
