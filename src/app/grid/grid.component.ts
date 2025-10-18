import { Component, OnInit } from '@angular/core';
import { ApiService } from './services/api.service';

@Component({
  selector: 'app-grid',
  templateUrl: './grid.component.html',
  styleUrls: ['./grid.component.css']
})
export class GridComponent implements OnInit {
  map : any

  constructor(public api:ApiService) { }

  ngOnInit(): void 
  {
    this.user();
  }

  user(){
    
    this.api.getusers().subscribe((response:any)=>{this.map=response.results})
  }
    
  }