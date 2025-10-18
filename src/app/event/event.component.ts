import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-event',
  templateUrl: './event.component.html',
  styleUrls: ['./event.component.css']
})
export class EventComponent implements OnInit {
clilckmsg ='';
clickmessage='';
clilckme(){
  this.clilckmsg='hii prends'
};
clickme(){
  this.clickmessage='enter the data'
}
  constructor() { }

  ngOnInit(): void {
  }

}
