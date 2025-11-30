import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import {
  ApexNonAxisChartSeries,
  ApexAxisChartSeries,
  ApexPlotOptions,
  ApexChart,
  ApexFill,
  ChartComponent,
  ApexDataLabels,
  ApexXAxis,
  ApexResponsive,
  ApexLegend,
  ApexTitleSubtitle,
  ApexMarkers,
  ApexYAxis,
  ApexTooltip,
  ApexStroke,
  ApexGrid,
} from "ng-apexcharts";

export type ChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  xaxis: ApexXAxis;
  fill: ApexFill;
  legend: ApexLegend;
  responsive: ApexResponsive[];
  markers: ApexMarkers;
  title: ApexTitleSubtitle;
  yaxis: ApexYAxis;
  tooltip: ApexTooltip;
  colors: string[];
};
export type ChartOptions1 = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  xaxis: ApexXAxis;
  fill: ApexFill;
  colors: string[];
  legend: ApexLegend;
  tooltip: ApexTooltip;
  responsive: ApexResponsive[];
  stroke: ApexStroke;
  yaxis: ApexYAxis;
  title: ApexTitleSubtitle;
  subtitle: ApexTitleSubtitle;
};
export type LoanChartOptions = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  xaxis: ApexXAxis;
  stroke: ApexStroke;
  dataLabels: ApexDataLabels;
  markers: ApexMarkers;
  colors: string[];
  yaxis: ApexYAxis;
  grid: ApexGrid;
  legend: ApexLegend;
  title: ApexTitleSubtitle;
  responsive: ApexResponsive[];
};


@Component({
  selector: 'app-srdashboard',
  templateUrl: './srdashboard.component.html',
  styleUrls: ['./srdashboard.component.css']
})
export class SRDashboardComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  logUserPermissions: string = sessionStorage.getItem("UserPermissions");
  
  showloader: boolean = true;
  Laondetails:any;
  icon1:any;
  DashbrdForm:FormGroup;
  Total_reqst_SR:any=0;
  Total_Complted_SR:any=0;
  Total_Rejctd_SR:any=0;
  
  Total_Cancled_SR:any=0;
  Total_pending_SR:any=0;
  Dashboardtypes:any=[];
  

  @ViewChild("empchart") empchart: ChartComponent;
  public empChartOptions: Partial<ChartOptions1>;

  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,      
    private datef: CustomDateParserFormatter,
  ) {

    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
    }  
    
    this.logUserPermissions=JSON.parse(this.logUserPermissions);
    if (this.logUserPermissions) {
      let j=1;
      for (let i = 0; i < this.logUserPermissions.length; i++) {
        let textcontent=this.logUserPermissions[i]["pagE_NAME"].toString();
        if (textcontent.includes('Dashboard')) {        
          this.Dashboardtypes.push({ id: j, name: this.logUserPermissions[i]["pagE_NAME"] });
          j++
         
        }
      }
     
    }    


    
    this.empChartOptions = {
      series: [
        {
          name: "basic",
          data: []
        }
      ],
      chart: {
        type: "bar",
        height: 300
      },
      plotOptions: {
        bar: {
          distributed: true,
          horizontal: true,
          dataLabels: {
            position: "bottom"
          }
        }
      },
      dataLabels: {
        enabled: true,
        textAnchor: "start",
        style: {
          colors: ["#fff"]
        },
      },
      colors: [
        "#00B5B8",
        "#16D39A",
        "#FFA87D",
        "#E83E8C",
      ],
      xaxis: {
        categories:[]
      },
      tooltip: {
        theme: "dark",
        x: {
          show: false
        },
        y: {
          title: {
            formatter: function () {
              return "";
            }
          }
        }
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 300,
              height: 250
            },
            legend: {
              position: "top"
            }
          }
        }
      ]
    };


  
   
  }



  ngOnInit(): void {
    
   this.loadiconsdata('SR_DETAILS');  
   this.loadiconsdata('ASSET_MANAGEMENT');   
   this.SRDetailsGraph('TOTAL_REQUESTED');   

    this.DashbrdForm = this.formBuilder.group({
      Dashbordtype:[null]
    });
  }
  get subf() { return this.DashbrdForm.controls; }

  ChangeDashboard() {
    let val = this.subf.Dashbordtype.value;
    if (val == "1")
      //this.router.navigate(['/WarehouseManagerDashboard']);
      window.location.href = this.service.sidemenuurl + '/WarehouseManagerDashboard';
    else if (val == "2")
      //this.router.navigate(['/HRdashboard']);
      window.location.href = this.service.sidemenuurl + '/HRdashboard';
    else if (val == "3")
      //this.router.navigate(['/FinanceDashboard']);
      window.location.href = this.service.sidemenuurl + '/FinanceDashboard';
    else if (val == "5")
      //this.router.navigate(['/SRdashboard']);
      window.location.href = this.service.sidemenuurl + '/SRdashboard';
    else
      //this.router.navigate(['/DepositorDashboard']);
      window.location.href = this.service.sidemenuurl + '/DepositorDashboard';
    
  }

  loadiconsdata(val)
  {
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01=val;
    req.INPUT_02=this.workLocationCode;
    req.INPUT_03=this.logUserrole;
    req.INPUT_04=this.logUserName;
    this.service.postData(req,"SRDashboardData").subscribe(data=> {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {       

        if (val == "SR_DETAILS") {

          this.Total_reqst_SR = data.Details[0].totaL_REQUEST;
          this.Total_Complted_SR = data.Details[0].totaL_COMPLETED;
          this.Total_Rejctd_SR = data.Details[0].totaL_REJECTED;
          this.Total_Cancled_SR = data.Details[0].totaL_CANCELLED;
          this.Total_pending_SR = data.Details[0].totaL_PENGING
         
        }
        else if(val=="ASSET_MANAGEMENT")
        {
          this.icon1=data.Details;
        }
        

      }
      window.dispatchEvent(new Event('resize'));
  
    },
    error => console.log(error));
    

  }


  SRDetailsGraph(val)
  {
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01="SR_DETAILS_GRAPH";
    req.INPUT_02=this.workLocationCode;
    req.INPUT_03=this.logUserrole;
    req.INPUT_04=this.logUserName;
    req.INPUT_05=val;
    this.service.postData(req,"SRDashboardData").subscribe(data=> {
      this.showloader=false;
      
      const series= [];
      const categories= []; 
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {       

     
      //  const series=[40,160,200,250]; 
      //  const categories= ["Total Employees","Active Emloyees","Regular Employess","Contracted Employees"];
                 

       for(let i=0; i<data.Details.length; i++)
       {
              
        series.push(data.Details[i].iteM_COUNT);
        categories.push(data.Details[i].iteM_NAME);
       }
       

       this.empChartOptions = {
        series: [
          {
            name: "basic",
            data: series
          }
        ],
        chart: {
          type: "bar",
          height: 300
        },
        plotOptions: {
          bar: {
            distributed: true,
            horizontal: true,
            dataLabels: {
              position: "bottom"
            }
          }
        },
        dataLabels: {
          enabled: true,
          textAnchor: "start",
          style: {
            colors: ["#fff"]
          },
        },
        colors: [
          "#00B5B8",
          "#16D39A",
          "#FFA87D",
          "#E83E8C",
        ],
        xaxis: {
          categories:categories
        },
        tooltip: {
          theme: "dark",
          x: {
            show: false
          },
          y: {
            title: {
              formatter: function () {
                return "";
              }
            }
          }
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              chart: {
                width: 300,
                height: 250
              },
              legend: {
                position: "top"
              }
            }
          }
        ]
      };
       
      }
      else
      {
        
       this.empChartOptions = {
        series: [
          {
            name: "basic",
            data: series
          }
        ],
        chart: {
          type: "bar",
          height: 300
        },
        plotOptions: {
          bar: {
            distributed: true,
            horizontal: true,
            dataLabels: {
              position: "bottom"
            }
          }
        },
        dataLabels: {
          enabled: true,
          textAnchor: "start",
          style: {
            colors: ["#fff"]
          },
        },
        colors: [
          "#00B5B8",
          "#16D39A",
          "#FFA87D",
          "#E83E8C",
        ],
        xaxis: {
          categories:categories
        },
        tooltip: {
          theme: "dark",
          x: {
            show: false
          },
          y: {
            title: {
              formatter: function () {
                return "";
              }
            }
          }
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              chart: {
                width: 300,
                height: 250
              },
              legend: {
                position: "top"
              }
            }
          }
        ]
      };
      }
      window.dispatchEvent(new Event('resize'));
  
    },
    error => console.log(error));
  }
  
  MoreDetails(val,Iconename)
  {
    sessionStorage.setItem("typeval",val);      
    sessionStorage.setItem("Iconename",Iconename); 
    this.router.navigate([]).then(result => {  window.open("./SRDMoreinfo", '_blank'); });  
    
  }
}
