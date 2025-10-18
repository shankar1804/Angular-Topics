import { Component, OnInit } from '@angular/core';
import { User } from './user';

@Component({
  selector: 'app-forms',
  templateUrl: './forms.component.html',
  styleUrls: ['./forms.component.css']
})
export class FormsComponent implements OnInit {
lang=["Angular","React","HTML","CSS"]

usermodel =new User('','', '','','',true)

constructor() {}

  ngOnInit(): void { }
   onsubmit(){
    console.log(this.usermodel);
  }

}
