import { Component, OnInit } from '@angular/core';
import { CommonServices } from 'src/app/Services/common.services';

@Component({
  selector: 'app-boardofdirectors',
  templateUrl: './boardofdirectors.component.html',
  styleUrls: ['./boardofdirectors.component.css']
})
export class BoardofdirectorsComponent implements OnInit {
  boardofDirectorsList: any[];
  holist:any[];
  constructor(private service: CommonServices) { }

  ngOnInit(): void {



    this.service.getDataHome("GetBoardofDirectors").subscribe(data => {


// *ngIf="ch.emP_CODE !='APSWC0002' && ch.emP_CODE !='APSWC0505'"
    //  this.boardofDirectorsList = data.Details; 
    debugger;
    this.boardofDirectorsList =  data.Details.filter(m => m.emP_CODE != 'APSWC0505' && m.emP_CODE != 'APSWC0002');
     //&& m.emP_CODE != 'APSWC0574'
    
      //this.holist= data.Details.filter(m => m.emP_CODE == 'APSWC0505' || m.emP_CODE == 'APSWC0002');
      this.holist= data.Details.filter(m => m.emP_CODE == 'APSWC0505' || m.emP_CODE == 'APSWC0002');
    

    },
      error => console.log(error));
  }

}