import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-for',
  templateUrl: './for.component.html',
  styleUrls: ['./for.component.css']
})
export class ForComponent implements OnInit {
friends=["Umashankar","Tarun","Maruthi","Yaswanth","Ravi teja","Karthik","Tagore","Mohith","Pavan","Mallu","Uday","DJ Sumanth","Srinivas","prem"]
  constructor() { }

  ngOnInit(): void {
  }

}
