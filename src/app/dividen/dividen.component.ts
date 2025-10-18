import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dividen',
  templateUrl: './dividen.component.html',
  styleUrls: ['./dividen.component.css']
})
export class DividenComponent implements OnInit {

  a:any=327;
  b:any=40;
  pages:any=[]

  constructor() { }
  
  ngOnInit(): void {
    this.add()
  }
  
  //quotient
  response = this.a / this.b;

  //reminder
  value=this.a % this.b;

  //adding quotient & reminder
add(){
  if(this.a % this.b!=0){
  this.pages=this.response + 1
  }}


}
