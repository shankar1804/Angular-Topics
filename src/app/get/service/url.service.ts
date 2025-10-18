import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root'
})
export class UrlService {

  constructor(public http:HttpClient) { }
  url="https://jsonplaceholder.typicode.com/photos"


  getusers(){
    return this.http.get(this.url);

}
}