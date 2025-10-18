import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-twoway',
  templateUrl: './twoway.component.html',
  styleUrls: ['./twoway.component.css']
})
export class TwowayComponent implements OnInit {
college:string ="Action which is done on this page will appear here ";

updateCity(){
  this.college ="Sri Vishnu Karthik"
}
updatecity(){
  this.college ="Uma Shankar"
}
Updatecity(){
  this.college="Tagore"
}
  constructor() { }

  ngOnInit(): void {
  }

}
