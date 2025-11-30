import { Component, OnInit, ViewChild  } from '@angular/core';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { Dashboard } from 'src/app/Interfaces/user';

import { Router } from '@angular/router';
import { ChartType, ChartOptions, ChartDataSets } from 'chart.js';
import { Label } from 'ng2-charts';
import { Color } from 'ng-chartjs';
 
@Component({
  selector: 'app-totalcapacity',
  templateUrl: './totalcapacity.component.html',
  styleUrls: ['./totalcapacity.component.css']
})
export class totalcapacityComponent implements OnInit {

  @ViewChild('ArchivedList') public ArchivedList: ModalDirective;
  ismodal: boolean = false;
  tenderlist: any = [];
  tendersarchivelist: any = [];
  constructor(private router:Router,private service: CommonServices) { 

    let now: Date = new Date();
    this.Datte = now.getDate()+"-"+(Number(now.getMonth())+1)+"-"+now.getFullYear();
    

  }

  Datte:any;
  dashboardval:Dashboard;
  
  availbleper: number;
  occupiedper: number;





  public lineChartData: ChartDataSets[] = [
    { data: [1318704, 1425430, 1631831, 1590213, 1510750], label: 'Total' },
    { data: [1138287, 1256139, 1424495, 1283770, 1204597], label: 'Occupied' },
  ];
  // public lineChartData: ChartDataSets[] = [
  //   { data: [1201962, 1276707, 1318704, 1425430, 1682246], label: 'Total' },
  //   { data: [1139171, 1148973, 1138287, 1256139, 1544926], label: 'Occupied' },
  // ];
  //public lineChartLabels: Label[] = ['2017-18', '2018-2019', '2019-2020', '2020-2021', '2021-2022'];
  public lineChartLabels: Label[] = ['2018-2019', '2019-2020', '2020-2021', '2021-2022', '2022-2023'];
  public lineChartOptions: any = {
    responsive: true,
    lineTension: 0
  };
  public lineChartColors: Color[] = [
    {
      borderColor: "#c9d07a",
      backgroundColor: ["rgba(240,244,195,0.3)"],
    },
    {
      borderColor: "#009688",
      backgroundColor: ["rgba(0,150,136,0.3)"],
    }
  ];
  
  public lineChartLegend = true;
  public lineChartType = 'line';
  public lineChartPlugins = [];

  ngOnInit(): void {
    this.GetRegionWiseMngr();





    this.service.getDataHome("GetSpaceDetails").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
             this.dashboardval = data.Details[0]; 
        //console.log(data.Details);
        this.occupiedper = (this.dashboardval.occupieD_SPACE / this.dashboardval.totaL_SPACE) * (100);
        this.availbleper = (this.dashboardval.availablE_SPACE / this.dashboardval.totaL_SPACE) * (100);
      }
    
    },
      error => console.log(error));
  }

  showloader: boolean = false;



  Whslist:any[];




  GetRegionWiseMngr() {
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "55";
    req.TYPEID = "GET_R_W";
    this.service.postDataHome(req, "GetScrollNewMessage").subscribe(data => {
      if (data.statusCode == "401") { return; } if (data.StatusCode == "100") {
        this.Whslist = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;

      }
    });
  }


  // GetGOS() {
  //  this.showloader = true;
  //   const req = new InputRequest();  
  //    req.INPUT_01 = "1";  
  //      this.service.postDataHome(req, "GOGet").subscribe(data => {
  //     if(data.statusCode == "401"){  return;}   if (data.StatusCode == "100") {
  //       this.Whslist = data.Details;
  
  //       this.showloader = false;
  
       
  //     }
  //     else {
  //       this.showloader = false;
  
  //     }
  //   });
  // }


  
}