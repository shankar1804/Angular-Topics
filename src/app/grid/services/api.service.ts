import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'
@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(public http:HttpClient) { }
  url="https://swapi.dev/api/people/?page=2"

  getusers(){
    return this.http.get(this.url);
  }
  
}