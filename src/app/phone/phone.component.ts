import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-phone',
  templateUrl: './phone.component.html',
  styleUrls: ['./phone.component.css']
})
export class PhoneComponent implements OnInit {
  
  path:String ="../assets/green.jpg";

  constructor() { }

  ngOnInit(): void {
  }

}
