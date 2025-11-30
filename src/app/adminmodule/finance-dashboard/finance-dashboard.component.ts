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
};
export type ChartOptions1 = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  xaxis: ApexXAxis;
  fill: ApexFill;
  legend: ApexLegend;
  responsive: ApexResponsive[];
};
export type LineChartOptions = {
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
export type PolarChartOptions = {
  series: ApexNonAxisChartSeries;
  chart: ApexChart;
  responsive: ApexResponsive[];
  labels: any;
  stroke: ApexStroke;
  legend: ApexLegend;
  fill: ApexFill;
  
};

@Component({
  selector: 'app-finance-dashboard',
  templateUrl: './finance-dashboard.component.html',
  styleUrls: ['./finance-dashboard.component.css']
})
export class FinanceDashboardComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  logUserPermissions: string = sessionStorage.getItem("UserPermissions");
  
  showloader: boolean = true;
  Laondetails:any;
  icon4:any;
  DashbrdForm:FormGroup;


  Total_loanamt_BR:any=0;
  interstrate_BR:any=0;
  interstrepaid_BR:any=0;
  principleamtrepaid_BR:any=0;
  fixeddeposit_BR:any=0;
  outsandingamt_BR:any=0;
  Totalmems_EL:any=0;
  Totalamt_sanctnd_EL:any=0;
  Balnceamt_EL:any=0;
  pendingamt_EL:any=0;
  Repayamt_EL:any=0;
  Dashboardtypes:any=[];

 

  @ViewChild("linechart") linechart: ChartComponent;
  public lineChartOptions: Partial<LineChartOptions>;

  @ViewChild("ploarchart") polarchart: ChartComponent;
  public polarChartOptions: Partial<PolarChartOptions>;
 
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
    
    this.lineChartOptions = {
      series: [
        {
          name: "Total Loan Amount",
          data: []
        },
        {
          name: "Recovered Amount",
          data: []
        }
      ],
      chart: {
        height: 350,
        type: "line",
        dropShadow: {
          enabled: true,
          color: "#000",
          top: 18,
          left: 7,
          blur: 10,
          opacity: 0.2
        },
        toolbar: {
          show: false
        }
      },
      colors: ["#77B6EA", "#16D39A"],
      dataLabels: {
        enabled: false
      },
      stroke: {
        curve: "smooth"
      },
      // title: {
      //   text: "Average High & Low Temperature",
      //   align: "left"
      // },
      grid: {
        borderColor: "#e7e7e7",
        row: {
          colors: ["#f3f3f3", "transparent"], // takes an array which will be repeated on columns
          opacity: 0.5
        }
      },
      markers: {
        size: 1
      },
      xaxis: {
        categories: [],
        title: {
          text: "Month"
        }
      },
      yaxis: {
        title: {
          text: "Amount"
        },
        min: 5,
        max: 40
      },
      legend: {
        show: true,
        position: "top",
        horizontalAlign: "right",
        floating: true,
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 340
            },
            legend: {
              position: "bottom"
            }
          }
        }
      ]
    };

    this.polarChartOptions = {
      series: [],
      chart: {
        height: 300,
        type: "polarArea"
      },
      stroke: {
        colors: ["#fff"]
      },
      fill: {
        opacity: 0.8
      },
      labels: [],
      legend: {
        show: true,
        position: 'bottom',
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 280
            },
            legend: {
              position: "bottom"
            }
          }
        }
      ]
    };
}

  ngOnInit(): void {
    this.loadiconsdata('BORROWING_DETAILS');
    this.loadiconsdata('EMPLOYEE_LOAN_DETAILS');
    this.Borrowinggraph('BORROWING_DETAILS_GRAPH')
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
    this.service.postData(req,"HRDashboardData").subscribe(data=> {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {       

        if (val == "BORROWING_DETAILS") {

          this.Total_loanamt_BR = data.Details[0].sanctioN_AMOUNT;
         // this.interstrate_BR = data.Details[0].intresT_RATE;
          //this.interstrepaid_BR = data.Details[0].intresT_AMOUNT_REPAID;
          this.principleamtrepaid_BR = data.Details[0].amounT_REPAID;
          this.fixeddeposit_BR = data.Details[0].fD_AMOUNT;
          this.outsandingamt_BR = data.Details[0].amounT_TO_BE_PAID;
          
         
        }
        else if(val == "EMPLOYEE_LOAN_DETAILS")
        {
          this.Totalmems_EL = data.Details[0].totaL_MEMBERS;
          this.Totalamt_sanctnd_EL = data.Details[0].totaL_SANCTIONED_AMOUNT;
          this.Balnceamt_EL = data.Details[0].balancE_AMT;
          this.pendingamt_EL = data.Details[0].pendinG_AMOUNT;
          this.Repayamt_EL = data.Details[0].repaY_AMOUNT;         
        }
        
        

      }
      window.dispatchEvent(new Event('resize'));
  
    },
    error => console.log(error));
    

  }


  
  Borrowinggraph(val)
  {
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01=val;
    req.INPUT_02=this.workLocationCode;
    req.INPUT_03=this.logUserrole;
    req.INPUT_04=this.logUserName;
    req.INPUT_05=val;
    this.service.postData(req,"").subscribe(data=> {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {       
       const total_amount= [];
       const recvrd_amt= [];  
       const month= [];      

       for(let i=0; i<data.Details.length; i++)
       {
              
        total_amount.push(data.Details[i].sanctioN_AMOUNT);
        recvrd_amt.push(data.Details[i].amounT_REPAID);
        month.push(data.Details[i].montH_NAME);
       }

       this.lineChartOptions = {
        series: [
          {
            name: "Total Loan Amount",
            data: total_amount
          },
          {
            name: "Recovered Amount",
            data: recvrd_amt
          }
        ],
        chart: {
          height: 350,
          type: "line",
          dropShadow: {
            enabled: true,
            color: "#000",
            top: 18,
            left: 7,
            blur: 10,
            opacity: 0.2
          },
          toolbar: {
            show: false
          }
        },
        colors: ["#77B6EA", "#16D39A"],
        dataLabels: {
          enabled: false
        },
        stroke: {
          curve: "smooth"
        },
        // title: {
        //   text: "Average High & Low Temperature",
        //   align: "left"
        // },
        grid: {
          borderColor: "#e7e7e7",
          row: {
            colors: ["#f3f3f3", "transparent"], // takes an array which will be repeated on columns
            opacity: 0.5
          }
        },
        markers: {
          size: 1
        },
        xaxis: {
          categories: month,
          title: {
            text: "Month"
          }
        },
        yaxis: {
          title: {
            text: "Amount"
          },
          min: 5000,
          max: 1000000
        },
        legend: {
          show: true,
          position: "top",
          horizontalAlign: "right",
          floating: true,
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              chart: {
                width: 340
              },
              legend: {
                position: "bottom"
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
    this.router.navigate([]).then(result => {  window.open("./HRDMoreinfo", '_blank'); });  
    
  }


}
