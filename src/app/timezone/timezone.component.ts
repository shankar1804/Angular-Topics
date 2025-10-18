import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import * as moment from 'moment-timezone'
@Component({
  selector: 'app-timezone',
  templateUrl: './timezone.component.html',
  styleUrls: ['./timezone.component.css']
})
export class TimezoneComponent implements OnInit {

  ngOnInit(): void {
    this.updateTime(this.selectedTz)
      
  }
  public tzNames: string[];
  public selectedTz: any;
  public utcDate: moment.Moment | undefined;
  public tzDate: any

  //only for visuals
  constructor(
  ) {
    this.tzNames = moment.tz.names();
    this.timeZoneChanged('');
  }

  timeZoneChanged(timeZone: string): void {
    console.log(timeZone);
    this.selectedTz = timeZone;

    this.updateTime(timeZone);
  }


  updateTime(timeZone: string) {

    const currentTime =new Date();

    this.utcDate = moment(currentTime).utc();

    this.tzDate = moment(currentTime).tz(timeZone);

    let dec = moment("2023-03-02T23:30:00");
console.log(dec.utc().tz('America/Los_Angeles'))  // 4am PST
console.log(dec.tz('America/New_York'))     // 7am EST
console.log(dec.tz('Asia/Tokyo'))           // 9pm JST
console.log(dec.tz('Australia/Sydney')) 
  }
  

}