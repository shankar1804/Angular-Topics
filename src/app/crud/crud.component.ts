import { Component, OnInit } from '@angular/core';
import { FormGroup,FormBuilder,Validators } from '@angular/forms';
import { Note } from './note';
import { NoteService } from './services/note.service';

@Component({
  selector: 'app-crud',
  templateUrl: './crud.component.html',
  styleUrls: ['./crud.component.css']
})
export class CrudComponent implements OnInit {

  noteform!:FormGroup;
  editform!:FormGroup;
  notedetails:any;

  notesdata:any=[]
  
  noteobj : Note ={
    id: '',
    note_title: '',
    note_dec: ''
  }
  constructor(private fb:FormBuilder,private noteservice:NoteService){
  this.noteform=this.fb.group({
    title:['',Validators.required],
    description:['',Validators.required]
  });
  this.editform=this.fb.group({
    edittitle:[''],
    editdes:['']
  })
  
  }
   
  ngOnInit() {
    this.getallnote()
  }
  addnote(){
    const {value}=this.noteform
    console.log(value);
    this.noteobj.id='',
    this.noteobj.note_title=value.title,
    this.noteobj.note_dec=value.description


    this.noteservice.addnote(this.noteobj).then((note)=>{
      if(note){
        alert("Data Added Sucessfully")
        this.noteform.reset();
      }
    }) 
  }
  
  //get all
  getallnote(){
    this.noteservice.getnotes().subscribe((res:Note[])=>{
      console.log(res)
      this.notesdata=res;
    })
  }

  deletenote(note:Note){
    let decision= confirm("Are you sure to delete this note");
    if(decision==true){
      this.noteservice.deletnote(note)
    }
  }
getalldetails(note:Note){
  this.notedetails=note
  console.log(this.notedetails)
}
  //update
  updatenote(note:Note){
    const{value} = this.editform
    console.log(value);

    (this.noteobj.id=''),
    (this.noteobj.note_title=value.edittitle),
    (this.noteobj.note_dec=value.editdes)


    this.noteservice.updatenote(note,this.noteobj).then(()=>{
      alert("note updated sucessfully")
    })
    this.editform.reset()
  }

  }
