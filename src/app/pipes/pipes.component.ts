import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-pipes',
  templateUrl: './pipes.component.html',
  styleUrls: ['./pipes.component.css']
})
export class PipesComponent implements OnInit {
name="uma shankar";
NAME="UMA SHANKAR";
salary="500000000000000";
jermson={
  name:'shankar',
   age:50,
  salary:500000000000000,
}
today= new Date();
per=0.964;
  constructor() { }

  ngOnInit(): void {
  }

}
