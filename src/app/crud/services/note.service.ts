import { Injectable } from '@angular/core';
import { Firestore, doc, addDoc, collectionData, deleteDoc, updateDoc, collection } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Note } from '../note';


@Injectable({
  providedIn: 'root'
})
export class NoteService {

  constructor(private fs:Firestore) { }

  //add new note
  addnote(note:Note){
     note.id=doc(collection(this.fs,'id')).id
     return addDoc(collection(this.fs,'notes'),note)
  }

  //get all notes from db
  getnotes():Observable<Note[]>{
    let notesref=collection(this.fs,'notes')
    return collectionData(notesref,{idField:'id'}) as Observable<Note[]>
  }

//delete note
deletnote(note:Note){
  let docref=doc(collection(this.fs,`notes/${note.note_title}`));
  return deleteDoc(docref)
}

//update note
updatenote(note:Note,notes:any){
  let docref=doc(this.fs,`notes/${note.id}`);
  return updateDoc(docref,notes)
}

}

