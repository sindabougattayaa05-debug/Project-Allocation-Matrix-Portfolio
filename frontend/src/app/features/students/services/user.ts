import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';//lien angular et backend

@Injectable({
  providedIn: 'root'
})
export class UserService {

  url = 'http://localhost:3000/users';

  constructor(private http: HttpClient) {}

  createUser(data: any) {
    return this.http.post(this.url + '/create', data);
  }
   loginUser(data: any) {
    return this.http.post(this.url + '/login', data);
  }
  updateUser(id: number, data: any) {
    return this.http.put(this.url + '/update/' + id, data);
  }

  getUserById(id: number) {
    return this.http.get(this.url + '/showbyid/' + id);
  }

}