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
  selector: 'app-storagestatus',
  templateUrl: './storagestatus.component.html',
  styleUrls: ['./storagestatus.component.css']
})
export class storagestatusComponent implements OnInit {

  @ViewChild('ArchivedList') public ArchivedList: ModalDirective;
  ismodal: boolean = false;
  tenderlist: any = [];
  tendersarchivelist: any = [];
  constructor(private router:Router,private service: CommonServices) { }

  
  dashboardval:Dashboard;
  
  availbleper: number;
  occupiedper: number;





  public lineChartData: ChartDataSets[] = [
    { data: [1318704.000, 1425430.000, 1631831.000, 1590213.000, 1510750.000], label: 'Total Capacity(MTs)' },
    { data: [1138287.000, 1256139.000, 1424495.000, 1283770.000, 1204597.000], label: 'Total Occupied(MTs)' },
  ];
  // public lineChartData: ChartDataSets[] = [
  //   { data: [1201962, 1276707, 1318704, 1425430, 1682246], label: 'Total' },
  //   { data: [1139171, 1148973, 1138287, 1256139, 1544926], label: 'Occupied' },
  // ];
  //public lineChartLabels: Label[] = ['2017-18', '2018-2019', '2019-2020', '2020-2021', '2021-2022'];
  public lineChartLabels: Label[] = ['2018-2019', '2019-2020', '2020-2021', '2021-2022', '2022-2023'];
  public lineChartOptions: any = {
    responsive: true,
    lineTension: 0,



    plugins: {
      datalabels: {
        anchor: 'end',           // Anchor the label to the point (or above it)
        align: 'top',            // Align the label above the point
        font: {
          weight: 'bold',        // Set the font style for the labels
          size: 10               // Set the font size for the labels
        },
        color: '#000',           // Set the label color
        padding: 4,              // Padding between the label and the point
        formatter: (value: any) => value.toFixed(2), // Optional formatter to control how the value is displayed
      }
    }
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