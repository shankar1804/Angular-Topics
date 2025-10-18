import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-pipe',
  templateUrl: './pipe.component.html',
  styleUrls: ['./pipe.component.css']
})
export class PipeComponent implements OnInit {
people={
"Name"             :"karthik",
//                      /\
              //enter your name here

          //enter the details using capital letters
//                       \/
 "Gender"              :"M",
 "AMorPM"              :"AM"}





  constructor() { }

  ngOnInit(): void {
  }

}
