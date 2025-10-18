import { Component,OnInit } from '@angular/core';
import { FormGroup,FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-reactiveforms',
  templateUrl: './reactiveforms.component.html',
  styleUrls: ['./reactiveforms.component.css']
})
export class ReactiveformsComponent implements OnInit {
  regform=new FormGroup ({
    name:new FormControl('',[Validators.required]),
    email:new FormControl('',[Validators.required,Validators.email]),
    password:new FormControl('',[Validators.required,Validators.minLength(10),Validators.maxLength(20)]),
    phone:new FormControl('',[Validators.required,Validators.pattern('0-9'),Validators.maxLength(10)])
  })
  db(){
    console.warn(this.regform)
  }
  get name(){
    return this.regform.get('name');
  }
  get email(){
    return this.regform.get('email');
  }
  get pass(){
    return this.regform.get('password');
  }
  get phone(){
    return this.regform.get('phone');
  }
  

  constructor() { }
  ngOnInit(): void {}

}
