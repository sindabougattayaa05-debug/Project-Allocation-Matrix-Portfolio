import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LoginData {
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private http = inject(HttpClient);

  // Use the URL corresponding to your Express route
private url = 'http://localhost:3000/api/users';

  createUser(data: any): Observable<any> {
    return this.http.post(`${this.url}/create`, data);
  }

  registerUser(data: any): Observable<any> {
    return this.http.post(`${this.url}/register`, data);
  }

  loginUser(data: LoginData): Observable<any> {
    return this.http.post(`${this.url}/login`, data);
  }

  updateUser(id: string, data: any): Observable<any> {
    return this.http.put(`${this.url}/update/${id}`, data);
  }

  getUserById(id: string): Observable<any> {
    return this.http.get(`${this.url}/showbyid/${id}`);
  }
  getUsers(): Observable<any> {
    return this.http.get(`${this.url}/showall`);
  }
  deleteUser(id: string): Observable<any> {
  return this.http.delete(`${this.url}/delete/${id}`);
  }
  
}