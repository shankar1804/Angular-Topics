import { AUTO_STYLE } from '@angular/animations';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-style',
  templateUrl: './style.component.html',
  styleUrls: ['./style.component.css']
})
export class StyleComponent implements OnInit {
dynamicstyle:object ={
  color:'green',
  background:'lightblue',
  textAlign:"center",
  border:"10px solid red",
  fontSize:"100px",
  width: "60%",
  margin: "auto",
}
  constructor() { }

  ngOnInit(): void {
  }

}
