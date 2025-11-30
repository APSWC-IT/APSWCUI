import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { ModalDirective } from 'ngx-bootstrap/modal';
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
import { NgxSpinnerService } from 'ngx-spinner';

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

export type ChartOptionsEmp = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  responsive: ApexResponsive[];
  xaxis: ApexXAxis;
  legend: ApexLegend;
  fill: ApexFill;
};

export type ChartOptionsReg = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions;
  responsive: ApexResponsive[];
  xaxis: ApexXAxis;
  legend: ApexLegend;
  fill: ApexFill;
};

@Component({
  selector: 'app-hrdashboard',
  templateUrl: './hrdashboard.component.html',
  styleUrls: ['./hrdashboard.component.css']
})
export class HrdashboardComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  logUserPermissions: string = sessionStorage.getItem("UserPermissions");
  
  showloader: boolean = true;
  pdfbtn: boolean = false;
  Laondetails:any;
  icon4:any;
  DashbrdForm:FormGroup;
  Total_reqst_LD:any=0; 
  Total_Apprvd_LD:any=0;
  Total_sanctnd_LD:any=0;
  Recvd_amt_LD:any=0; 
  Blnc_amt_LD:any=0;
  leavesapplied:any=0;
  apprvd_leavs:any=0;
  pending_leavs:any=0;
  rejected_leavs:any=0;
  cancelled_leavs:any=0;
  Total_reqst_MR:any=0;
  Total_Apprvd_MR:any=0;
  Totalamt_sanctnd_MR:any=0;
  Total_Emps:any=0;
  Totalactive_Emps:any=0;
  Regular_Emps:any=0;
  Contracted_Emps:any=0;
  Outsourcing_Emps:any=0;
  Board_Directors_Emps:any=0;
  WL_Notmaped_Emps:any=0;
  Audit_Outsourcing_Emps:any=0;
  It_Outsourcing_Emps:any=0;
  Reteried_inactive_Emps:any=0;
  Totalactive_Emps_attnd:any=0;
  Marked_In_attnd:any=0;
  Not_Marked_attnd:any=0;
  Leave:any=0;
  Dashboardtypes:any=[];
  Totalactive_Emps_attnden:any=0;
  Half_AnHour_Late:any=0;
  One_Hour_Late:any=0;
  More_Than_OneHour_Late:any=0;

  AttendanceForm:FormGroup;
  EmpAttendanceForm:FormGroup;
  EmpAttendanceFormMonth:FormGroup;
  RegAttendanceForm:FormGroup;
  AttendanceNewForm:FormGroup;
  gridApi: any;
  gridColumnApi: any;
  gridApiNew: any;
  gridColumnApiNew: any;
  gridApiEmp: any;
  gridColumnApiEmp: any;
  gridApiEmpAtt: any;
  gridColumnApiEmpAtt: any;
  gridApiEmpLeave: any;
  gridColumnApiEmpLeave: any;
  AttendanceList:any=[];
  AttendanceListNew:any=[];
  istable: boolean = false;
  NgbDateStruct: any;
  public defaultColDef;
  public components;

  

  @ViewChild('agGrid') agGrid: AgGridAngular;   
  @ViewChild('AttendanceModal') public AttendanceModal: ModalDirective;
  @ViewChild('AttendanceNewModal') public AttendanceNewModal: ModalDirective;
  @ViewChild('EmployeeDetailModal') public EmployeeDetailModal: ModalDirective;
  @ViewChild('EmployeeAttendanceDetailModal') public EmployeeAttendanceDetailModal: ModalDirective;
  @ViewChild('EmployeeLeaveModal') public EmployeeLeaveModal: ModalDirective;
  
  @ViewChild("attendancechart") attendancechart: ChartComponent;
  public attendanceChartOptions: Partial<ChartOptions>;

  // @ViewChild("attendancechart1") attendancechart1: ChartComponent;
  // public attendanceChartOptions1: Partial<ChartOptions>;


  @ViewChild("empchart") empchart: ChartComponent;
  public empChartOptions: Partial<ChartOptions1>;

  
  @ViewChild("empchartMonth") empchartMonth: ChartComponent;
  public empChartOptionsMonth: Partial<ChartOptions1>;

  @ViewChild("emprchart") emprchart: ChartComponent;
  public emprChartOptions: Partial<ChartOptions1>;

  @ViewChild("loanchart") loanchart: ChartComponent;
  public loanChartOptions: Partial<LoanChartOptions>;

  @ViewChild("groupedchart") groupedchart: ChartComponent;
  public groupedChartOptions: Partial<ChartOptions1>;

  @ViewChild("columnchart") columnchart: ChartComponent;
  public columnChartOptions: Partial<ChartOptions1>;

  @ViewChild("Empchart") Empchart: ChartComponent;
  public chartOptionsEmp: Partial<ChartOptionsEmp>;

  
  // @ViewChild("Regchart") Regchart: ChartComponent;
  // public chartOptionsReg: Partial<ChartOptionsReg>;

  
  @ViewChild("Regchart") Regchart: ChartComponent;
  public chartOptionsReg: Partial<ChartOptions1>;

  columnDefs = [
    { headerName: 'Sr No',unSortIcon: false, width: 100, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'Emp Code', width: 80, field: 'emP_CODE'}, 
    { headerName: 'Name', width: 200, field: 'emP_NAME',cellStyle: { textAlign: 'left' }},
    { headerName: 'Designation', width: 100, field: 'designation',cellStyle: { textAlign: 'left' }},
    { headerName: 'Mobile NO', width: 100, field: 'mobilE_NO'},
    { headerName: 'Location Type', width: 100, field: 'locatioN_TYPE',cellStyle: { textAlign: 'left' }},
    { headerName: 'Work Location', width: 300, field: 'worK_LOCATION',cellStyle: { textAlign: 'left' }},
    { headerName: 'Region', width: 300, field: 'regioN_NAME',cellStyle: { textAlign: 'left' }},
    { headerName: 'Section Name', width: 200, field: 'sectioN_NAME',cellStyle: { textAlign: 'left' }},
    { headerName: 'Mark IN Time', width: 100, field: 'marK_IN'},
    { headerName: 'Mark OUT Time', width: 100, field: 'marK_OUT'},
    { headerName: 'Status', width: 165, field: 'status'},    
    { headerName: 'Leave Type', width: 100, field: 'leavE_TYPE'},
    { headerName: 'Reason for Leave', width: 150, field: 'reasoN_LEAVE',cellStyle: { textAlign: 'left' }},
    { headerName: 'Reporting Officer', width: 150, field: 'reportinG_OFFICER',cellStyle: { textAlign: 'left' }},
    { headerName: 'Leave Status', width: 200, field: 'leavE_SATUS'},
    { headerName: 'Remarks', width: 200, field: 'remarks',cellStyle: { textAlign: 'left' }},
    
    
];

columnDefsLeave = [ 

  //{ headerName: 'Sr No',unSortIcon: false, width: 100, cellRenderer: 'rowIdRenderer',floatingFilter:false },
  { headerName: 'Sr No',width: 100, field:'sno' },
  { headerName: 'Employee Id', width: 200, field: 'emP_CODE',cellStyle: { textAlign: 'left' }}, 
  { headerName: 'Name of the Employee', width: 200, field: 'emP_NAME',cellStyle: { textAlign: 'left' }}, 
  { headerName: 'Employee Type', width: 200, field: 'emP_TYPE',cellStyle: { textAlign: 'left' }}, 
  { headerName: 'Designation', width: 150, field: 'designation',cellStyle: { textAlign: 'left' }},
  { headerName: 'Work Location HO/RO/WH', width: 200, field: 'worK_LOCATION_TYPE',cellStyle: { textAlign: 'left' }},
  { headerName: 'No.of Working Days', width: 100, field: 'totaL_DAYS'},
  { headerName: 'No.of Days Present', width: 100, field: 'marK_IN'},
  { headerName: "Leave Status", width: 300,
  children:[
      { headerName: 'CL', width: 100, field: 'cl' },
      { headerName: 'CCL', width: 100, field: 'ccl' },
      { headerName: 'EL', width: 100, field: 'el' },
      { headerName: 'OD', width: 100, field: 'od' },
      { headerName: 'ML', width: 100, field: 'ml' },
      { headerName: 'Commuted Leave', width: 100, field: 'commuteD_LEAVE' },
      { headerName: 'OH', width: 100, field: 'oh' },
      { headerName: 'Late', width: 100, field: 'late' },
      { headerName: 'LOP', width: 100, field: 'lop' }, 
    ]
  },
  { headerName: 'Absent', width: 200, field: 'absent'},
  
];



columnDefsEmp = [
  { headerName: 'Sr No', unSortIcon: false, width: 40, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
  { headerName: 'Employee Name', width: 200, field: 'emP_NAME',cellStyle: { textAlign: 'left' }},
  { headerName: 'Employee Code', width: 100, field: 'emP_ID' },
  { headerName: 'Login Code', width: 100, field: 'emP_CODE' },
  { headerName: 'Designation', width: 170, field: 'designation' ,cellStyle: { textAlign: 'left' }},
  { headerName: 'Warehouse Name', width: 150, field: 'worK_LOCATION' ,cellStyle: { textAlign: 'left' }},
  { headerName: 'Section Name', width: 120, field: 'sectioN_NAME' ,cellStyle: { textAlign: 'left' }},
  { headerName: 'Region Name', width: 100, field: 'regioN_NAME',cellStyle: { textAlign: 'left' } }, 
  { headerName: 'Employee Type', width: 150, field: 'servicE_TYPE' },
  { headerName: 'Mobile No', width: 100, field: 'mobilE_NUMBER' },

];

columnDefsEmpAtt = [
  { headerName: 'Sr No',unSortIcon: false, width: 100, cellRenderer: 'rowIdRenderer',floatingFilter:false },
  { headerName: 'Emp Code', width: 80, field: 'emP_CODE'}, 
  { headerName: 'Name', width: 200, field: 'emP_NAME',cellStyle: { textAlign: 'left' }},
  { headerName: 'Designation', width: 100, field: 'designation',cellStyle: { textAlign: 'left' }},
  { headerName: 'Mobile NO', width: 100, field: 'mobilE_NO'},
  { headerName: 'Location Type', width: 100, field: 'locatioN_TYPE',cellStyle: { textAlign: 'left' }},
  { headerName: 'Work Location', width: 300, field: 'worK_LOCATION',cellStyle: { textAlign: 'left' }},
  { headerName: 'Section Name', width: 200, field: 'sectioN_NAME',cellStyle: { textAlign: 'left' }},
  { headerName: 'Region', width: 300, field: 'regioN_NAME',cellStyle: { textAlign: 'left' }},
  { headerName: 'Mark IN Time', width: 100, field: 'marK_IN'},
  { headerName: 'Mark OUT Time', width: 100, field: 'marK_OUT'},
  { headerName: 'Status', width: 165, field: 'status'},    
  { headerName: 'Leave Type', width: 100, field: 'leavE_TYPE',cellStyle: { textAlign: 'left' }},
  { headerName: 'Reason for Leave', width: 150, field: 'reasoN_LEAVE',cellStyle: { textAlign: 'left' }},
  { headerName: 'Reporting Officer', width: 150, field: 'reportinG_OFFICER',cellStyle: { textAlign: 'left' }},
  { headerName: 'Leave Status', width: 200, field: 'leavE_SATUS'},
  { headerName: 'Remarks', width: 200, field: 'remarks',cellStyle: { textAlign: 'left' }},
  
];


columnDefsEmpLeave = [
  { headerName: 'Sr No',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
  { headerName: 'Application ID', width: 100, field: 'applicatioN_ID' },
  { headerName: 'Emp Name', width: 150, field: 'emP_NAME' ,cellStyle: { textAlign: 'left' }},
  { headerName: 'Designation ', width: 100, field: 'designation' ,cellStyle: { textAlign: 'left' }},
  { headerName: 'From Date', width: 100, field: 'froM_DATE' },
  { headerName: 'To Date', width: 100, field: 'tO_DATE' },
  { headerName: 'Leave Type', width: 150, field: 'leavE_TYPE' ,cellStyle: { textAlign: 'left' }},
  { headerName: 'Mobile No', width: 100, field: 'mobilE_NUMBER' },
  { headerName: "No Of Days", width: 100, field: 'nO_OF_DAYS' },
  { headerName: "Reason", width: 200, field: 'reason' ,cellStyle: { textAlign: 'left' }},
  { headerName: 'Reporting Officer', width: 100, field: 'reportinG_OFFICER',cellStyle: { textAlign: 'left' } },
  { headerName: 'Status', width: 100, field: 'status' },
  { headerName: 'Work Location', width: 100, field: 'worK_LOCATION',cellStyle: { textAlign: 'left' } },
  { headerName: 'Section Name', width: 100, field: 'sectioN_NAME',cellStyle: { textAlign: 'left' } },
  { headerName: 'Applied Date', width: 100, field: 'applieD_DATE' },
  //{ headerName: 'Balanced Leave', width: 100, field: 'balancE_OF_LEAVE' },

   

  
];

columnDefs1 = [
  { headerName: 'Sr No',unSortIcon: false, width: 100, cellRenderer: 'rowIdRenderer',floatingFilter:false },
  { headerName: 'Emp Code', width: 80, field: 'emP_CODE'}, 
  { headerName: 'Name', width: 200, field: 'emP_NAME',cellStyle: { textAlign: 'left' }},
  { headerName: 'Designation', width: 100, field: 'designation',cellStyle: { textAlign: 'left' }},
  { headerName: 'Mobile NO', width: 100, field: 'mobilE_NUMBER'},
  { headerName: 'Location Type', width: 100, field: 'worK_LOCATION_TYPE',cellStyle: { textAlign: 'left' }},
  { headerName: 'Work Location', width: 300, field: 'worK_LOCATION',cellStyle: { textAlign: 'left' }},
  { headerName: 'Region', width: 300, field: 'region',cellStyle: { textAlign: 'left' }},
  { headerName: 'Date', width: 300, field: 'thedate'},
  { headerName: 'Mark IN Time', width: 100, field: 'marK_IN'},
  { headerName: 'Mark OUT Time', width: 100, field: 'marK_OUT'},
  { headerName: 'Status', width: 165, field: 'status'},    
  { headerName: 'Leave Type', width: 100, field: 'leavE_TYPE',cellStyle: { textAlign: 'left' }},
  { headerName: 'Reason for Leave', width: 150, field: 'reason',cellStyle: { textAlign: 'left' }},
  { headerName: 'Reporting Officer', width: 150, field: 'reportinG_OFFICER',cellStyle: { textAlign: 'left' }},
  { headerName: 'Leave Status', width: 200, field: 'leavE_STATUS'},
  
];

  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,      
    private datef: CustomDateParserFormatter,
    private spinnerService: NgxSpinnerService,
  ) {

    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
    }  
    
    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },

    };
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
    
    
    this.defaultColDef = {
      unSortIcon: true,
      editable: false,
      sortable: true,
      //flex: 1,
      minWidth: 60,
      wrapText: true,
      autoHeight: true,
      filter: true,
      floatingFilter: true,
      resizable: true,
      suppressMenu: true,
      floatingFilterComponentParams: {
        suppressFilterButton: true,
        color: 'green',
      },
    };

    this.empChartOptionsMonth = {
      series: [
          {
              data: [100, 100, 100, 100, 100]
          },
      ],
      chart: {
          type: 'bar',
          height: 400,
      },

      plotOptions: {
          bar: {
              distributed: true,
              horizontal: false,
          },


      },
      dataLabels: {
          enabled: false,
      },

      legend: {
          show: false,
      },


      xaxis: {
          categories: //date,
              [
                  'Attended',
                  'Absent',
                  'Weekend',
                  'Leave',
                  'Holiday'
              ],
      },
      fill: {


          colors: //color,
              [
                  '#388E3C',// ---- Attended
                  '#D32F2F',// ---- Absent
                  '#FA8128',// ---- Weekend
                  '#0288D1',// ---- Leave
                  '#AFB42B',// ---- Holiday
              ],

      }
  };

    // this.chartOptionsEmp = {
    //   series: [
    //     {
    //       name: "MARKED IN",
    //       data: [15]
    //     },
    //     {
    //       name: "NOT MARKED IN",
    //       data: [13]
    //     }
    //   ],
    //   chart: {
    //     type: "bar",
    //     height: 350,
    //     // stacked: true,
    //     // stackType: '100%',
    //     // toolbar: {
    //     //   show: true
    //     // },
    //     // zoom: {
    //     //   enabled: true
    //     // }  
    //   },
    //   responsive: [
    //     {
    //       breakpoint: 480,
    //       options: {
    //         legend: {
    //           position: "bottom",
    //           offsetX: -10,
    //           offsetY: 0
    //         }
    //       }
    //     }
    //   ],
    //   plotOptions: {
    //     bar: {
    //       horizontal: false
    //     }
    //   },
    //   xaxis: {
    //     type: "category",
    //     categories: [
    //       "01/2011"
    //     ]
    //   },
    //   legend: {
    //     position: 'bottom',
    //     offsetY: 40,
    //     markers: {
    //       fillColors: ['#16D39A', '#FFA87D']
    //       //fillColors: ['#00FF00','#FA8072']
    //     }
    //   },
    //   fill: {
    //     opacity: 1,
    //     colors: ['#16D39A', '#FFA87D']
    //     //colors: ['#00FF00','#FA8072']

    //   }
    // };
    this.chartOptionsEmp = {
      series: [
        {
          name: "MARKED IN",
          data: [24]
        },
        {
          name: "NOT MARKED IN",
          data: [6]
        }
      ],
      chart: {
        type: "bar",
        height: 350,
        // stacked: true,
        // stackType: '100%',
        // toolbar: {
        //   show: true
        // },
        // zoom: {
        //   enabled: true
        // }
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            legend: {
              position: "bottom",
              offsetX: -10,
              offsetY: 0
            }
          }
        }
      ],
      plotOptions: {
        bar: {
          horizontal: false
        }
      },
      xaxis: {
        type: "category",
        categories: [
          "01/2023"
        ]
      },
      legend: {
        position:'bottom',
        offsetY: 40,
        markers: {
          //fillColors: ['#16D39A','#FFA87D']
          fillColors: ['#006400','#8B0000']
        }
      },
      fill: {
        opacity: 1,
        //colors: ['#16D39A','#FFA87D']
        colors: ['#006400','#8B0000']

      }
    };



    // this.chartOptionsReg = {
    //   series: [
    //     {
    //       name: "MARKED IN",
    //       data: [18]
    //     },
    //     {
    //       name: "NOT MARKED IN",
    //       data: [8]
    //     }
    //   ],
    //   chart: {
    //     type: "bar",
    //     height: 350,
    //     // stacked: true,
    //     // stackType: '100%',
    //     // toolbar: {
    //     //   show: true
    //     // },
    //     // zoom: {
    //     //   enabled: true
    //     // }
    //   },
    //   responsive: [
    //     {
    //       breakpoint: 480,
    //       options: {
    //         legend: {
    //           position: "bottom",
    //           offsetX: -10,
    //           offsetY: 0
    //         }
    //       }
    //     }
    //   ],
    //   plotOptions: {
    //     bar: {
    //       horizontal: false
    //     }
    //   },
    //   xaxis: {
    //     type: "category",
    //     categories: [
    //       "01/2023"
    //     ]
    //   },
    //   legend: {
    //     position:'bottom',
    //     offsetY: 40,
    //     markers: {
    //       //fillColors: ['#16D39A','#FFA87D']
    //       fillColors: ['#9ACD32','#FA8072']
    //     }
    //   },
    //   fill: {
    //     opacity: 1,
    //     //colors: ['#16D39A','#FFA87D']
    //     colors: ['#9ACD32','#FA8072']

    //   }
    // };

    this.chartOptionsReg = {
      series: [
        {
          name: "basic",
          data: [80,20]
        }
      ],
      chart: {
        type: "bar",
        height: 300,
        width:400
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
        "#008000",
        "#FF0000",
      ],
      xaxis: {
        categories:["Marked In%","Not Marked In%"]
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
      ],





      

      legend: {
            position:'bottom',
            offsetY: 40,
            markers: {
              //fillColors: ['#16D39A','#FFA87D']
              fillColors: ['#008000','#FF0000']
            }
          },
          fill: {
            opacity: 1,
            //colors: ['#16D39A','#FFA87D']
            colors: ['#008000','#FF0000']
          }















    };


    this.groupedChartOptions = {
      series: [
        {
          name: "Male",
          data: [44, 55, 41, 64]
        },
        {
          name: "Female",

          data: [53, 32, 33, 52]
        }
      ],
      chart: {
        type: "bar",
        height: 300
      },
      plotOptions: {
        bar: {
          horizontal: true,
          dataLabels: {
            position: "top"
          }
        }
      },
      dataLabels: {
        enabled: true,
        offsetX: -6,
        style: {
          fontSize: "12px",
          colors: ["#fff"]
        }
      },
      stroke: {
        show: true,
        width: 1,
        colors: ["#fff"]
      },
      xaxis: {
        categories: [
          "Total Employees",
          "Active Employees",
          "Regular Employees",
          "Contracted Employees"
        ]
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 300

            },
            legend: {
              position: "top"
            }
          }
        }
      ]
    }

    this.loanChartOptions = {
      series: [
        {
          name: "Total Loan Amount",
          data: []
        },
        {
          name: "Recovered Amount",
          data: [],
        }
      ],
      chart: {
        height: 280,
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
          show: true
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
        min: 0,
        max: 0
      },
      legend: {
        show: true,
        position: "top",
        horizontalAlign: "left",
        floating: true,
        offsetY: -5
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 320
            },
            legend: {
              position: "top"
            }
          }
        }
      ]
    };

  

    this.emprChartOptions = {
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

    
    this.columnChartOptions = {
      series: [
        {
          name: "Total Requests",
          type: "column",
          data: []
        },
        {
          name: "Total Approved",
          type: "column",
          data: []
        },
        {
          name: "Total Amount Sanctioned",
          type: "column",
          data: []
        }
      ],
      chart: {
        height: 330,
        type: "line",
        stacked: false
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        width: [1, 1, 4]
      },      
      xaxis: {
        categories:[]
      },     
      tooltip: {
        fixed: {
          enabled: true,
          position: "topLeft", // topRight, topLeft, bottomRight, bottomLeft
          offsetY: 30,
          offsetX: 60
        }
      },
      legend: {
        horizontalAlign: "left",
        offsetX: 40
      }
     
    };


    this.attendanceChartOptions = {
      series: [],
      chart: {
        height: 350,
        type: "donut"
      },
      dataLabels: {
        enabled: true
      },
      fill: {
        type: "gradient"
      },
      labels: ["Marked IN", "Not Marked IN"],
      legend: {
        show: true,
        position: 'bottom',
      },
      plotOptions: {
        pie: {
          donut: {
            labels: {
              show: true,
              name: {
                show: true,
                fontSize: '14px',
                fontFamily: 'Helvetica, Arial, sans-serif',
                fontWeight: 600,
              },
              value: {
                show: true,
                fontSize: '18px',
                fontFamily: 'Helvetica, Arial, sans-serif',
                fontWeight: 600,
                color: "#00B5B8",
              },
              total: {
                showAlways: true,
                show: true,
                label: "Total Employees",
                fontSize: "16px",
                fontFamily: "Helvetica, Arial, sans-serif",
                fontWeight: 400,
                color: "#373d3f",
              }
            }
          }
        }
      },
      colors: [
        // "#16D39A",
        // "#FFA87D",
        "#9ACD32","#FA8072"
      ],
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 330
            },
            legend: {
              position: "top"
            }
          }
        }
      ]
    };

    // this.attendanceChartOptions1 = {
    //   series: [],
    //   chart: {
    //     height: 350,
    //     type: "donut"
    //   },
    //   dataLabels: {
    //     enabled: true
    //   },
    //   fill: {
    //     type: "gradient"
    //   },
    //   labels: ["Marked IN", "Not Marked IN"],
    //   legend: {
    //     show: true,
    //     position: 'bottom',
    //   },
    //   plotOptions: {
    //     pie: {
    //       donut: {
    //         labels: {
    //           show: true,
    //           name: {
    //             show: true,
    //             fontSize: '14px',
    //             fontFamily: 'Helvetica, Arial, sans-serif',
    //             fontWeight: 600,
    //           },
    //           value: {
    //             show: true,
    //             fontSize: '18px',
    //             fontFamily: 'Helvetica, Arial, sans-serif',
    //             fontWeight: 600,
    //             color: "#00B5B8",
    //           },
    //           total: {
    //             showAlways: true,
    //             show: true,
    //             label: "Total Employees",
    //             fontSize: "16px",
    //             fontFamily: "Helvetica, Arial, sans-serif",
    //             fontWeight: 400,
    //             color: "#373d3f",
    //           }
    //         }
    //       }
    //     }
    //   },
    //   colors: [
    //     "#16D39A",
    //     "#FFA87D",
    //   ],
    //   responsive: [
    //     {
    //       breakpoint: 480,
    //       options: {
    //         chart: {
    //           width: 330
    //         },
    //         legend: {
    //           position: "top"
    //         }
    //       }
    //     }
    //   ]
    // };

   
  }



  ngOnInit(): void {

debugger
      

    this.loadiconsdata('EMP_LEAVE_DETAILS');    
    this.loadiconsdata('EMP_MEDICAL_REIMBURSEMENT');
    this.loadiconsdata('LOAN_DETAILS');
    this.loadiconsdata('EMP_DETAILS');
   this.loadiconsdata('EMP_ATTENDANCE');
   this.LoadYears();
   this.LoadMonths();
   this.loadiconsdata('EMP_ATTENDANCE');

   this.EmployeeCount('LATE_ATTENDANCE_COUNT');
   
this.Empgraph();
   this.loadiconsdata_ds('HR_DASHBOARD_ICONS');
    this.Employeegraph("EMP_TYPE");
    this.loandetailsgraph("LOAN_GRAPH");
    this.medicalrembgraph("MEDICAL_REIMBURSEMENT_GRAPH");
    this.Employeeretgraph("1");

    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    
    this.AttendanceForm = this.formBuilder.group({      
      FromDate: [null, Validators.required],
      AttDdl: [null, Validators.required],  
    });
    this.AttendanceNewForm = this.formBuilder.group({      
      month: [null, Validators.required],
      year: [null, Validators.required],
      WLType: [null, Validators.required],
      WLName: [null, Validators.required],
      WL: [null, Validators.required],
      EMPId: [null, Validators.required],
      FromDate: [null, Validators.required],
      ToDate: [null, Validators.required],
    });
    this.EmpAttendanceForm = this.formBuilder.group({      
      empid: [null, Validators.required],
      month: [null, Validators.required],
      year: [null, Validators.required],
    });
    this.EmpAttendanceFormMonth = this.formBuilder.group({      
      empid: [null, Validators.required],
      month: [null, Validators.required],
      year: [null, Validators.required],
    });
    this.RegAttendanceForm = this.formBuilder.group({      
      Regid: [null, Validators.required],
      month: [null, Validators.required],
      year: [null, Validators.required],
    });

    this.DashbrdForm = this.formBuilder.group({
      Dashbordtype:[null]
    });

    // this.EmpAttendanceForm.patchValue({
    //   empid:'APSWC0261',
    //   month:'08',
    //   year:'2023'
    // });
    this.chartOptionsEmp = {
      series: [
        {
          name: "MARKED IN",
          data: [18]
        },
        {
          name: "NOT MARKED IN",
          data: [4]
        }
      ],
      chart: {
        type: "bar",
        height: 350,
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            legend: {
              position: "bottom",
              offsetX: -10,
              offsetY: 0
            }
          }
        }
      ],
      plotOptions: {
        bar: {
          horizontal: false
        }
      },
      xaxis: {
        type: "category",
        categories: [
          "Month/Year"
        ]
      },
      legend: {
        position:'bottom',
        offsetY: 40,
        markers: {
          //fillColors: ['#16D39A','#FFA87D']
          fillColors: ['#006400','#8B0000']
        }
      },
      fill: {
        opacity: 1,
        //colors: ['#16D39A','#FFA87D']
        colors: ['#006400','#8B0000']

      }
    };

    // this.RegAttendanceForm.patchValue({
    //   Regid:'R0001',
    //   month:'08',
    //   year:'2023'
    // });

      
    this.LeaveForm = this.formBuilder.group({      
      year: [null, Validators.required],
      month: [null, Validators.required],   
      WLType: [null, Validators.required],
      WLName: [null, Validators.required],
      WL: [null, Validators.required],
      EMPId: [null, Validators.required],
      EmpType:[null, Validators.required]
    });
    
    //this.LoadRegGraph();
    //this.LoadEmpGraph();
    
    //this.MonthlyEmployeegraph();
    this.EmployeesList();

  }
  get subf() { return this.DashbrdForm.controls; }
  Empgraph()
  {
    this.empChartOptions = {
      series: [
        {
          name: "basic",
          data: []
        }
      ],
      chart: {
        type: "bar",
        height: 300,
        width:500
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
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {       

        if (val == "LOAN_DETAILS") {

          this.Total_reqst_LD = data.Details[0].totaL_LOAN_REQUESTS;
          this.Total_Apprvd_LD = data.Details[0].totaL_LOAN_APPROVED;
          this.Total_sanctnd_LD = data.Details[0].totaL_SANCTION_AMT;
          this.Recvd_amt_LD = data.Details[0].totaL_RECOVERED_AMT;
          this.Blnc_amt_LD = data.Details[0].balancE_AMOUNT;
         
        }
        else if(val == "EMP_LEAVE_DETAILS")
        {
          this.leavesapplied = data.Details[0].applied;
          this.apprvd_leavs = data.Details[0].approved;
          this.pending_leavs = data.Details[0].pending;
          this.rejected_leavs = data.Details[0].rejected;
          this.cancelled_leavs = data.Details[0].cancelled;
         
        }
        else if(val == "EMP_MEDICAL_REIMBURSEMENT")
        {
          this.Total_reqst_MR = data.Details[0].totaL_REQUESTS;
          this.Total_Apprvd_MR = data.Details[0].approved;
          this.Totalamt_sanctnd_MR = data.Details[0].total;
        }
        else if(val == "EMP_DETAILS")
        {
          this.Total_Emps = data.Details[0].totaL_EMPLOYEES;
          this.Totalactive_Emps = data.Details[0].totaL_ACTIVE;
          this.Regular_Emps = data.Details[0].regular;
          this.Contracted_Emps = data.Details[0].contract;
          this.Outsourcing_Emps = data.Details[0].outsourcing;
          this.Board_Directors_Emps = data.Details[0].deputation;
          this.WL_Notmaped_Emps = data.Details[0].totaL_WORK_LOC_NULL;
          this.Reteried_inactive_Emps = data.Details[0].totaL_INACTIVE;
          this.Audit_Outsourcing_Emps = data.Details[0].audit;
        
        }
        else if (val == "EMP_ATTENDANCE") {
          this.Totalactive_Emps_attnd = data.Details[0].total;
          this.Marked_In_attnd = data.Details[0].marK_IN;
          this.Not_Marked_attnd = data.Details[0].absent;
          this.Leave = data.Details[0].leaves;
          //this.Not_Marked_attnd = data.Details[0].marK_OUT;
          const total_value= this.Totalactive_Emps_attnd;
          this.attendanceChartOptions = {
            series: [this.Marked_In_attnd,  this.Not_Marked_attnd, this.Leave],
            chart: {
              height: 350,
              type: "donut"
            },
            dataLabels: {
              enabled: true
            },
            fill: {
              type: "gradient"
            },
            labels: ["Attended", "Absent","On Leave"],
            legend: {
              show: true,
              position: 'bottom',
            },
            plotOptions: {
              pie: {
                donut: {
                  labels: {
                    show: true,
                    name: {
                      show: true,
                      fontSize: '14px',
                      fontFamily: 'Helvetica, Arial, sans-serif',
                      fontWeight: 600,
                    },
                    value: {
                      show: true,
                      fontSize: '18px',
                      fontFamily: 'Helvetica, Arial, sans-serif',
                      fontWeight: 600,
                      color: "#00B5B8",
                      formatter: function(w) {
                        return total_value;
                      }
                    },
                    total: {
                      showAlways: true,
                      show: true,
                      label: "Total Employees",
                      fontSize: "16px",
                      fontFamily: "Helvetica, Arial, sans-serif",
                      fontWeight: 400,
                      color: "#373d3f",
                      formatter: function(w) {
                        return total_value;
                      }
                    }
                   
                  }
                }
              }
            },
            colors: [
              // "#16D39A",
              // "#FFA87D",
              "#9ACD32","#FA8072","#4169E1"
            ],
            responsive: [
              {
                breakpoint: 480,
                options: {
                  chart: {
                    width: 330
                  },
                  legend: {
                    position: "top"
                  }
                }
              }
            ]
          };
         
        }
        

      }
     
      window.dispatchEvent(new Event('resize'));
      this.showloader=false;
      
    },
    error => console.log(error));
    

  }

  loadiconsdata_ds(val)
  {
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01=val;
    req.INPUT_02=this.workLocationCode;
    req.INPUT_03=this.logUserrole;
    req.INPUT_04=this.logUserName;
    this.service.postData(req,"WHDashBoardCounts").subscribe(data=> {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {       

        if (val == "HR_DASHBOARD_ICONS") {

          this.Total_Emps = data.Details['table'][0].totaL_EMPLOYEES;
          this.Totalactive_Emps = data.Details['table'][0].totaL_ACTIVE;
          this.Regular_Emps = data.Details['table'][0].regular;
          this.Contracted_Emps = data.Details['table'][0].contract;
          this.Outsourcing_Emps = data.Details['table'][0].outsourcing;
          this.Board_Directors_Emps = data.Details['table'][0].deputation;
          this.WL_Notmaped_Emps = data.Details['table'][0].totaL_WORK_LOC_NULL;
          this.Reteried_inactive_Emps = data.Details['table'][0].totaL_INACTIVE;
          this.Audit_Outsourcing_Emps = data.Details['table'][0].audit;
          this.It_Outsourcing_Emps = data.Details['table'][0].iT_OUTSOURCING;


          this.Total_reqst_MR = data.Details['table1'][0].totaL_REQUESTS;
          this.Total_Apprvd_MR = data.Details['table1'][0].approved;
          this.Totalamt_sanctnd_MR = data.Details['table1'][0].total;     
        
          
          this.Totalactive_Emps_attnd = data.Details['table2'][0].total;
          this.Marked_In_attnd = data.Details['table2'][0].marK_IN;
          this.Not_Marked_attnd = data.Details['table2'][0].absent;
          this.Leave = data.Details['table2'][0].leaves;
          const total_value= this.Totalactive_Emps_attnd;
          this.attendanceChartOptions = {
            series: [this.Marked_In_attnd,  this.Not_Marked_attnd,this.Leave],
            chart: {
              height: 350,
              type: "donut"
            },
            dataLabels: {
              enabled: true
            },
            // fill: {
            //   type: "gradient"
            // },
            labels: ["Attended", "Absent", "On Leave"],
            legend: {
              show: true,
              position: 'bottom',
            },
            plotOptions: {
              pie: {
                donut: {
                  labels: {
                    show: true,
                    name: {
                      show: true,
                      fontSize: '14px',
                      fontFamily: 'Helvetica, Arial, sans-serif',
                      fontWeight: 600,
                    },
                    value: {
                      show: true,
                      fontSize: '18px',
                      fontFamily: 'Helvetica, Arial, sans-serif',
                      fontWeight: 600,
                      color: "#00B5B8",
                      formatter: function(w) {
                        return total_value;
                      }
                    },
                    total: {
                      showAlways: true,
                      show: true,
                      label: "Total Employees",
                      fontSize: "16px",
                      fontFamily: "Helvetica, Arial, sans-serif",
                      fontWeight: 400,
                      color: "#373d3f",
                      formatter: function(w) {
                        return total_value;
                      }
                    }
                   
                  }
                }
              }
            },
            colors: [
              // "#16D39A",
              // "#FFA87D",
              "#9ACD32","#CD5C5C","#4169E1"
            ],
            responsive: [
              {
                breakpoint: 480,
                options: {
                  chart: {
                    width: 330
                  },
                  legend: {
                    position: "top"
                  }
                }
              }
            ]
          };



          // this.attendanceChartOptions1 = {
          //   series: [40,  60],
          //   chart: {
          //     height: 350,
          //     type: "donut"
          //   },
          //   dataLabels: {
          //     enabled: true
          //   },
          //   fill: {
          //     type: "gradient"
          //   },
          //   labels: ["Marked IN", "Not Marked IN"],
          //   legend: {
          //     show: true,
          //     position: 'bottom',
          //   },
          //   plotOptions: {
          //     pie: {
          //       donut: {
          //         labels: {
          //           show: true,
          //           name: {
          //             show: true,
          //             fontSize: '14px',
          //             fontFamily: 'Helvetica, Arial, sans-serif',
          //             fontWeight: 600,
          //           },
          //           value: {
          //             show: true,
          //             fontSize: '18px',
          //             fontFamily: 'Helvetica, Arial, sans-serif',
          //             fontWeight: 600,
          //             color: "#00B5B8",
          //             formatter: function(w) {
          //               return "100";
          //             }
          //           },
          //           total: {
          //             showAlways: true,
          //             show: true,
          //             label: "Total Employees",
          //             fontSize: "16px",
          //             fontFamily: "Helvetica, Arial, sans-serif",
          //             fontWeight: 400,
          //             color: "#373d3f",
          //             formatter: function(w) {
          //               return "100";
          //             }
          //           }
                   
          //         }
          //       }
          //     }
          //   },
          //   colors: [
          //     "#16D39A",
          //     "#FFA87D",
          //   ],
          //   responsive: [
          //     {
          //       breakpoint: 480,
          //       options: {
          //         chart: {
          //           width: 330
          //         },
          //         legend: {
          //           position: "top"
          //         }
          //       }
          //     }
          //   ]
          // };

          this.leavesapplied = data.Details['table3'][0].applied;
          this.apprvd_leavs = data.Details['table3'][0].approved;
          this.pending_leavs = data.Details['table3'][0].pending;
          this.rejected_leavs = data.Details['table3'][0].rejected;
          this.cancelled_leavs = data.Details['table3'][0].cancelled;


          this.Total_reqst_LD = data.Details['table4'][0].totaL_LOAN_REQUESTS;
          this.Total_Apprvd_LD = data.Details['table4'][0].totaL_LOAN_APPROVED;
          this.Total_sanctnd_LD = data.Details['table4'][0].totaL_SANCTION_AMT;
          this.Recvd_amt_LD = data.Details['table4'][0].totaL_RECOVERED_AMT;
          this.Blnc_amt_LD = data.Details['table4'][0].balancE_AMOUNT;


        }
        

      }
      window.dispatchEvent(new Event('resize'));
      this.showloader=false;
     
    },
    error => console.log(error));
    

  }

  Employeegraph(val)
  {
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01="EMP_GRAPH";
    req.INPUT_02=this.workLocationCode;
    req.INPUT_03=this.logUserrole;
    req.INPUT_04=this.logUserName;
    req.INPUT_05=val;
    this.service.postData(req,"HRDashboardData").subscribe(data=> {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {       

     
      //  const series=[40,160,200,250]; 
      //  const categories= ["Total Employees","Active Emloyees","Regular Employess","Contracted Employees"];
            
       const series= [];
       const categories= [];       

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
      //window.dispatchEvent(new Event('resize'));
      //this.Employeeretgraph("1");
      this.showloader=false;
     
    },
    error => console.log(error));
  }




  Employeeretgraph(val)
  {
    debugger
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01="RETIRED_EMP_GRAPH";
    // req.INPUT_02=this.workLocationCode;
    // req.INPUT_03=this.logUserrole;
    // req.INPUT_04=this.logUserName;
   // req.INPUT_05="RETIRED_EMP_GRAPH";
    req.INPUT_06=val;
    this.service.postData(req,"HRDashboardData").subscribe(data=> {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {       

     
      //  const series=[40,160,200,250]; 
      //  const categories= ["Total Employees","Active Emloyees","Regular Employess","Contracted Employees"];
            
       const series= [];
       const categories= [];       

       for(let i=0; i<data.Details.length; i++)
       {
              
        series.push(data.Details[i].retireD_EMP_CNT);
        categories.push(data.Details[i].year);
       }

       this.emprChartOptions = {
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
      //window.dispatchEvent(new Event('resize'));
      this.showloader=false;
     
    },
    error => console.log(error));
  }
  
  loandetailsgraph(val)
  {
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01=val;
    req.INPUT_02=this.workLocationCode;
    req.INPUT_03=this.logUserrole;
    req.INPUT_04=this.logUserName;
    req.INPUT_05=val;
    this.service.postData(req,"HRDashboardData").subscribe(data=> {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {       

     
      //  const series=[40,160,200,250]; 
      //  const categories= ["Total Employees","Active Emloyees","Regular Employess","Contracted Employees"];
            
       const Toatlloanamount= [];
       const Recoveredamt= [];      
       const months=[]; 

       for(let i=0; i<data.Details.length; i++)
       {
              
        Toatlloanamount.push(data.Details[i].apR_AMOUNT);
        Recoveredamt.push(data.Details[i].recovereD_AMT);
        months.push(data.Details[i].iteM_NAME);
       }

       this.loanChartOptions = {
        series: [
          {
            name: "Total Loan Amount",
            data: Toatlloanamount,
          },
          {
            name: "Recovered Amount",
            data: Recoveredamt,
          }
        ],
        chart: {
          height: 280,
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
            show: true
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
          categories: months,
          title: {
            text: "Month"
          }
        },
        yaxis: {
          title: {
            text: "Amount"
          },
          min: 5000,
          max: 100000
        },
        legend: {
          show: true,
          position: "top",
          horizontalAlign: "left",
          floating: true,
          offsetY: -5
        },
        responsive: [
          {
            breakpoint: 480,
            options: {
              chart: {
                width: 320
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
      this.showloader=false;
      
    },
    error => console.log(error));
  }

  medicalrembgraph(val)
  {
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01=val
    req.INPUT_02=this.workLocationCode;
    req.INPUT_03=this.logUserrole;
    req.INPUT_04=this.logUserName;
    req.INPUT_05=val;
    this.service.postData(req,"HRDashboardData").subscribe(data=> {
      debugger;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {       

       const Totalrequests= [];
       const Totalaproved= [];  
       const Totalamuntsancd= [];     
       const years=[]; 

       for(let i=0; i<data.Details.length; i++)
       {
              
        Totalrequests.push(data.Details[i].totaL_REQUEST);      
        Totalaproved.push(data.Details[i].totaL_APPROVAL);
        Totalamuntsancd.push(data.Details[i].totaL_APPROVED_AMOUNT);
        years.push(data.Details[i].year);
       }


       this.columnChartOptions = {
        series: [
          {
            name: "Total Requests",
            type: "column",
            data: Totalrequests
          },
          {
            name: "Total Approved",
            type: "column",
            data: Totalaproved
          },
          {
            name: "Total Amount Sanctioned",
            type: "column",
            data: Totalamuntsancd
          }
        ],
        chart: {
          height: 330,
          type: "line",
          stacked: false
        },
        dataLabels: {
          enabled: false
        },
        stroke: {
          width: [1, 1, 4]
        },      
        xaxis: {
          categories:years
        },     
        tooltip: {
          fixed: {
            enabled: true,
            position: "topLeft", // topRight, topLeft, bottomRight, bottomLeft
            offsetY: 30,
            offsetX: 60
          }
        },
        legend: {
          horizontalAlign: "left",
          offsetX: 40
        }
      };
       
  

      }
      window.dispatchEvent(new Event('resize'));
      this.showloader=false;
     
    },
    error => console.log(error));
  }
  EmployeeCount(val)
  {
    this.showloader=true;
    const req= new InputRequest();
    req.TYPEID="LATE_ATTENDANCE_COUNT";
    req.INPUT_01=val;
    req.INPUT_02=this.workLocationCode;
    req.INPUT_03=this.logUserrole;
    req.INPUT_04=this.logUserName;
    req.INPUT_05=val;
    this.service.postData(req,"AttendanceLateRegister").subscribe(data=> {
          if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {       

        if (val == "LATE_ATTENDANCE_COUNT") {
          this.Totalactive_Emps_attnden = data.Details[0].counT_OF_EMP;
          this.Half_AnHour_Late = data.Details[0].halF_AN_HOUR_LATE;
          this.One_Hour_Late = data.Details[0].onE_HOUR_LATE;
          this.More_Than_OneHour_Late = data.Details[0].morE_THAN_ONE_HOUR_LATE;
         
        }
        // const Totalactive_Emps_attnden= [];
        // const Half_AnHour_Late= [];      
        // const One_Hour_Late=[];
        // const More_Than_OneHour_Late=[]; 
  
 
        // for(let i=0; i<data.Details.length; i++)
        // {
               
        //   Totalactive_Emps_attnden.push(data.Details[i].EMP_CODE);
        //   Half_AnHour_Late.push(data.Details[i].HALF_AN_HOUR_LATE);
        //   One_Hour_Late.push(data.Details[i].ONE_HOUR_LATE);
        //   More_Than_OneHour_Late.push(data.Details[i].MORE_THAN_ONE_HOUR_LATE);
        // }

      }
     
      window.dispatchEvent(new Event('resize'));
      this.showloader=false;

    },
    error => console.log(error));
    

  }
 
  
  MoreDetails(val,Iconename)
  {
    sessionStorage.setItem("typeval",val);      
    sessionStorage.setItem("Iconename",Iconename); 
    this.router.navigate([]).then(result => {  window.open("./HRDMoreinfo", '_blank'); });  
    
  }

  
  
  get att() { return this.AttendanceForm.controls; }  
  get attNew() { return this.AttendanceNewForm.controls; }
  get EmpattNew() { return this.EmpAttendanceForm.controls; } 
  get EmpattNewMonth() { return this.EmpAttendanceFormMonth.controls; } 
  get RegattNew() { return this.RegAttendanceForm.controls; }  
  isSubmit: boolean = false;
  GetDetails() {  
    this.isSubmit = true;
    //this.istable=true;
    //this.pdfbtn=true;       
    if (!this.att.FromDate.value) {
      Swal.fire("warning", "Please Select  Date", "warning");
      return false;
    }   
    if (this.AttendanceForm.invalid) {
      return false;
    } 
    this.LoadDetails();
  }

  GetDetailsNew() {  

    if (!this.attNew.FromDate.value) {
      Swal.fire("warning", "Select the FromDate", "warning");
      return false;
    }
    if (!this.attNew.ToDate.value) {
      Swal.fire("warning", "Select the ToDate", "warning");
      return false;
    }
    const fromDate = this.datef.format(this.attNew.FromDate.value);
    const toDate = this.datef.format(this.attNew.ToDate.value);

    if (fromDate > toDate) {
      Swal.fire("Warning", "The From Date must be less than or equal to the To Date", "warning");

      this.attNew.FromDate.setValue(null);
      this.attNew.ToDate.setValue(null);
      return false;
    }

    this.isSubmit = true;
    //this.istable=true;
    //this.pdfbtn=true;       
    // if (!this.attNew.FromDate.value) {
    //   Swal.fire("warning", "Please Select  Date", "warning");
    //   return false;
    // }   
    // if (this.AttendanceNewForm.invalid) {
    //   return false;
    // } 
    this.LoadDetailsNew();
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;      
    params.api.setRowData(this.AttendanceList);  
  }
  BindDataNew(params) {
    this.gridApiNew = params.api;
    this.gridColumnApiNew = params.columnApi;      
    params.api.setRowData(this.AttendanceListNew);  
  }

  LoadDetailsNew() { 
    debugger 
    this.AttendanceListNew = [];
    const req = new InputRequest(); 
    this.spinnerService.show();
    if((this.attNew.EMPId.value != null || this.attNew.EMPId.value != "") && this.attNew.EMPId.value != "All")
    {
      req.DIRECTION_ID = "51";
      req.TYPEID = "EMPCODE_ALL_GET";
      req.INPUT_01 = this.attNew.EMPId.value;
      req.INPUT_02 = this.datef.format(this.attNew.FromDate.value);
      req.INPUT_03 = this.datef.format(this.attNew.ToDate.value);
    }
    else if(this.attNew.WLType.value == "WAREHOUSE" &&( ((this.attNew.WL.value != null || this.attNew.WL.value != "") && this.attNew.WL.value != "All") && (this.attNew.EMPId.value == "All")))
    {
      req.DIRECTION_ID = "51";
      req.TYPEID = "WAREHOUSE_WISE_GET";
      req.INPUT_01 = this.attNew.WL.value;
      req.INPUT_02 = this.datef.format(this.attNew.FromDate.value);
      req.INPUT_03 = this.datef.format(this.attNew.ToDate.value);
    }
    else if(this.attNew.WLType.value == "WAREHOUSE" && this.attNew.WLName.value == "All")
    {
      req.DIRECTION_ID = "51";
      req.TYPEID = "ALL_WAREHOUSE_GET";
      req.INPUT_02 = this.datef.format(this.attNew.FromDate.value);
      req.INPUT_03 = this.datef.format(this.attNew.ToDate.value);
    }
    else if(this.attNew.WLType.value == "WAREHOUSE" && (this.attNew.WLName.value != "All" && (this.attNew.WLName.value != "" || this.attNew.WLName.value != null)))
    {
      req.DIRECTION_ID = "51";
      req.TYPEID = "WAREHOUSE_WISE_REGION_GET";
      req.INPUT_01 = this.attNew.WLName.value;
      req.INPUT_02 = this.datef.format(this.attNew.FromDate.value);
      req.INPUT_03 = this.datef.format(this.attNew.ToDate.value);
    }
    else if(this.attNew.WLType.value == "RM_OFFICE" && this.attNew.WLName.value == "All")
    {
      req.DIRECTION_ID = "51";
      req.TYPEID="ALL_REGION_WISE_GET";
      req.INPUT_02 = this.datef.format(this.attNew.FromDate.value);
      req.INPUT_03 = this.datef.format(this.attNew.ToDate.value);
    }
    else if(this.attNew.WLType.value == "RM_OFFICE" && (this.attNew.WLName.value != "All" && (this.attNew.WLName.value != "" || this.attNew.WLName.value != null)))
    {
      req.DIRECTION_ID = "51";
      req.TYPEID="REGION_WISE_GET";
      req.INPUT_01 = this.attNew.WLName.value;
      req.INPUT_02 = this.datef.format(this.attNew.FromDate.value);
      req.INPUT_03 = this.datef.format(this.attNew.ToDate.value);
    }
    else if(this.attNew.WLType.value == "HEAD_OFFICE" && this.attNew.WLName.value == "All")
    {
      req.DIRECTION_ID = "51";
      req.TYPEID="HEADOFFICE_WISE_GET";
      req.INPUT_02 = this.datef.format(this.attNew.FromDate.value);
      req.INPUT_03 = this.datef.format(this.attNew.ToDate.value);
    }
    else if(this.attNew.WLType.value == "HEAD_OFFICE" && ((this.attNew.WLName.value != "All" && (this.attNew.WLName.value != "" || this.attNew.WLName.value != null))))
    {
      req.DIRECTION_ID = "51";
      req.TYPEID="HEADOFFICE_SECTION_WISE_GET";
      req.INPUT_01 = this.attNew.WLName.value;
      req.INPUT_02 = this.datef.format(this.attNew.FromDate.value);
      req.INPUT_03 = this.datef.format(this.attNew.ToDate.value);
    }
    else if(this.attNew.WLType.value == "All")
    {
      req.DIRECTION_ID = "51";
      req.TYPEID="ALL_EMPLOYEES_GET";
      req.INPUT_02 = this.datef.format(this.attNew.FromDate.value);
      req.INPUT_03 = this.datef.format(this.attNew.ToDate.value);
    }
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.AttendanceListNew = data.Details;
        this.gridApiNew.setRowData(this.AttendanceListNew); 
        this.isSubmit = true;
        this.spinnerService.hide();
      }
      else {
        this.pdfbtn = false;          
        this.gridApiNew.setRowData([]);
        this.isSubmit = true;
      }  
    },
      error => console.log(error));   
  }
  
  LoadDetails() {  
    this.spinnerService.show();
    this.AttendanceList = [];
    const req = new InputRequest(); 
    req.INPUT_01 = this.datef.format(this.att.FromDate.value);
    req.INPUT_02 = this.att.AttDdl.value;
    req.INPUT_03=this.workLocationCode;
    req.TYPEID="ATTENDANCE_REPORT"
    this.service.postData(req, "GETFerReceiptInGateIN").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}  
       if (data.StatusCode == "100") {
        debugger;
        this.pdfbtn = true;
        this.AttendanceList = data.Details;
        this.gridApi.setRowData(this.AttendanceList); 
        this.spinnerService.hide();
      }
      else {
        this.pdfbtn = false;          
        this.gridApi.setRowData([]);
      }  
    },
      error => console.log(error));   
  }

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();  
  }  
  ExportToExcel1() {
    this.gridApiNew.exportDataAsCsv();  
  }  

  AttendanceClose()
  {
    this.att.FromDate.setValue('');
    this.att. AttDdl.setValue(null);
    this.gridApi.setRowData([]);
    this.AttendanceModal.hide();
  }

  AttendanceShow()
  {
    this.AttendanceModal.show();
  }


  
  

  AttendanceNewClose()
  {
    this.att.FromDate.setValue('');
    this.att. AttDdl.setValue(null);
    this.gridApiNew.setRowData([]);
    this.AttendanceNewModal.hide();
  }
  AttendanceShowNew()
  {
    this.AttendanceNewModal.show();
    this.Clear(0);
  }
  
  mothlist: any[];
  yearlist: any[];
  
 
  LoadMonths() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = 'Months';
    req.INPUT_02 = this.workLocationCode;
    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.mothlist = data.Details;
      }
    },
      error => console.log(error));
  }
  LoadYears() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = 'Years';
    req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.yearlist = data.Details;
      }
    },
      error => console.log(error));
  }

  WLTypeList: any[];
  WLNameList: any[];
  WLList: any[];
  EmpIdList: any[];
  WLVis:boolean=false;
  LoadWLNameList() {
    this.Clear(1);
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "50";
    req.TYPEID = "SECTION_GET";
    if(this.attNew.WLType.value == "All")
    {
      this.attNew.EMPId.setValue("All");
      this.attNew.WLName.setValue("All");
      this.attNew.WL.setValue("All");
    }
    else if(this.attNew.WLType.value == "HEAD_OFFICE")
    {
      this.WLVis = true;
    }
    else if(this.attNew.WLType.value == "RM_OFFICE")
    {
      this.WLVis = true;
    }
    else if(this.attNew.WLType.value == "WAREHOUSE")
    {
      this.WLVis = false;
    }
    req.INPUT_01 = this.attNew.WLType.value;
    //req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WLTypeList = data.Details;
        this.spinnerService.hide();
      }
    },
      error => console.log(error));
      this.spinnerService.hide();
  }
  
  LoadWLList() {
    this.Clear(2);
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "50";
    req.TYPEID = "REGIONAL_OFFICE";
    if(this.attNew.WLType.value == "All")
    {
      this.attNew.EMPId.setValue("All");
      this.attNew.WL.setValue("All");
    }
    req.INPUT_01 = this.attNew.WLType.value;
    req.INPUT_02 = this.attNew.WLName.value;

    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } 
      if (data.StatusCode == "100") {
        if(this.attNew.WLType.value == "RM_OFFICE" || this.attNew.WLType.value == "HEAD_OFFICE")
        {
          this.EmpIdList = data.Details;
        }
        else if(this.attNew.WLType.value == "WAREHOUSE")
        {
          this.WLList = data.Details;
        }
        this.spinnerService.hide();
      }
    },
      error => console.log(error));
    
    this.spinnerService.hide();
  }
  LoadEmpIdList() {
    this.Clear(3);
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "50";
    req.TYPEID = "EMP_GET";
    req.INPUT_01 = this.attNew.WL.value;

    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.EmpIdList = data.Details;
        this.spinnerService.hide();
      }
    },
      error => console.log(error));
      this.spinnerService.hide();
  }

  Clear(i)
  {
    if(i == 0)
    {
      this.AttendanceNewForm.reset();
    }
    else if(i == 1)
    {
      this.attNew.WLName.reset();
      this.attNew.WL.reset();
      this.attNew.EMPId.reset();
      this.attNew.FromDate.reset();
      this.attNew.ToDate.reset();
    }
    else if(i == 2)
    {
      this.attNew.WL.reset();
      this.attNew.EMPId.reset();
      this.attNew.FromDate.reset();
      this.attNew.ToDate.reset();
    }
    else if(i == 3)
    {
      this.attNew.EMPId.reset();
      this.attNew.FromDate.reset();
      this.attNew.ToDate.reset();
    }
  }
  EmpGraph:any[];
  LoadEmpGraph() {
    debugger
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "50";
    req.TYPEID = "EMPCODE_GET";
    req.INPUT_01 = this.EmpattNew.empid.value;
    req.INPUT_02 = this.EmpattNew.month.value;
    req.INPUT_03 = this.EmpattNew.year.value;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } 
      if (data.StatusCode == "100") {
        this.EmpGraph = data.Details;
        const markedIn = data.Details[0].marK_IN;
        const NotmarkedIn = data.Details[0].noT_MARK_IN;
        const Total = data.Details[0].totaL_DAYS;
        const MonthYear = this.EmpattNew.month.value + "/" + this.EmpattNew.year.value;

        

        this.chartOptionsEmp = {
          series: [
            {
              name: "MARKED IN",
              data: [markedIn]
            },
            {
              name: "NOT MARKED IN",
              data: [NotmarkedIn]
            }
          ],
          chart: {
            type: "bar",
            height: 350,
            
            // stacked: true,
            // stackType: '100%',
            // toolbar: {
            //   show: true
            // },
            // zoom: {
            //   enabled: true
            // }
          },
          responsive: [
            {
              breakpoint: 480,
              options: {
                legend: {
                  position: "bottom",
                  offsetX: -10,
                  offsetY: 0
                }
              }
            }
          ],
          plotOptions: {
            bar: {
              horizontal: false
            }
          },
          xaxis: {
            type: "category",
            categories: [
              MonthYear
            ]
          },
          legend: {
            position:'bottom',
            offsetY: 40,
            markers: {
              //fillColors: ['#16D39A','#FFA87D']
              fillColors: ['#006400','#8B0000']
            }
          },
          fill: {
            opacity: 1,
            //colors: ['#16D39A','#FFA87D']
            colors: ['#006400','#8B0000']
    
          }
        };
        this.spinnerService.hide();

      }
    },
      error => console.log(error));

  }

  LoadRegGraph() {
    debugger
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "51";
    req.TYPEID = "REGION_WISE_COUNT";
    req.INPUT_01 = this.RegattNew.Regid.value;
    req.INPUT_02 = this.RegattNew.month.value;
    req.INPUT_03 = this.RegattNew.year.value;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.EmpGraph = data.Details;
        const markedIn = data.Details[0].marK_IN_COUNT;
        const NotmarkedIn = data.Details[0].noT_MARK_IN_COUNT;
        const Total = data.Details[0].totaL_WORKING_DAYS;
        const MonthYear = this.RegattNew.month.value + "/" + this.RegattNew.year.value;

        const MarkinP =  Math.round((markedIn/Total)*100);
        const MarkOutP = Math.round((NotmarkedIn/Total)*100);
        
        this.chartOptionsReg = {
          series: [
            {
              name: "basic",
              data: [MarkinP,MarkOutP]
            }
          ],
          chart: {
            type: "bar",
            height: 300,
            width:400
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
            "#008000",
            "#FF0000",
          ],
          xaxis: {
            categories:["Marked In%","Not Marked In%"]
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
          ],





          

          legend: {
                position:'bottom',
                offsetY: 40,
                markers: {
                  //fillColors: ['#16D39A','#FFA87D']
                  fillColors: ['#008000','#FF0000']
                }
              },
              fill: {
                opacity: 1,
                //colors: ['#16D39A','#FFA87D']
                colors: ['#008000','#FF0000']
              }















        };
        this.spinnerService.hide();
        // this.chartOptionsReg = {
        //   series: [
        //     {
        //       name: "MARKED IN %",
        //       data: [MarkinP]
        //     },
        //     {
        //       name: "NOT MARKED IN %",
        //       data: [MarkOutP]
        //     }
        //   ],
        //   chart: {
        //     type: "bar",
        //     height: 350,
            
        //     // stacked: true,
        //     // stackType: '100%',
        //     // toolbar: {
        //     //   show: true
        //     // },
        //     // zoom: {
        //     //   enabled: true
        //     // }
        //   },
        //   responsive: [
        //     {
        //       breakpoint: 480,
        //       options: {
        //         legend: {
        //           position: "bottom",
        //           offsetX: -10,
        //           offsetY: 0
        //         }
        //       }
        //     }
        //   ],
        //   plotOptions: {
        //     bar: {
        //       horizontal: false
        //     }
        //   },
        //   xaxis: {
        //     type: "category",
        //     categories: [
        //       MonthYear
        //     ]
        //   },
        //   legend: {
        //     position:'bottom',
        //     offsetY: 40,
        //     markers: {
        //       //fillColors: ['#16D39A','#FFA87D']
        //       fillColors: ['#9ACD32','#FA8072']
        //     }
        //   },
        //   fill: {
        //     opacity: 1,
        //     //colors: ['#16D39A','#FFA87D']
        //     colors: ['#9ACD32','#FA8072']
    
        //   }
        // };

      }
    },
      error => console.log(error));
  }
  EmployeeDet:any[];
  GetHrDashBoard(i)
  {
    debugger
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "51";
    req.TYPEID = "EMP_LIST";
    if(i == "tot")
    {
      req.INPUT_01 = "IS_ACTIVE";
    }
    else if(i == "reg")
    {
      req.INPUT_01 = "REGULAR";
    }
    else if(i == "con")
    {
      req.INPUT_01 = "CONTRACT";
    }
    else if(i == "ose")
    {
      req.INPUT_01 = "OUT_SOURCING";
    }
    else if(i == "dep")
    {
      req.INPUT_01 = "DEPUTATION";
    }
    else if(i == "aoe")
    {
      req.INPUT_01 = "AUDIT_OUTSOURCING";
    }
    else if(i == "IT")
    {
      req.INPUT_01 = "IT_OUTSOURCING";
    }

    this.service.postData(req, "DepartmentReports").subscribe(data => {
      if (data.statusCode == "401") 
      { 
        Swal.fire('warning', 'UnAuthorized User', 'warning'); 
        this.router.navigate(['/Login']); 
        return; 
      } 
      if (data.StatusCode == "100") 
      {
        debugger
        this.EmployeeDet = data.Details;
        this.gridApiEmp.setRowData(this.EmployeeDet); 
        this.showloader = false;
        this.EmployeeDetailModal.show();
        this.spinnerService.hide();
      }
    },
      error => console.log(error));

  }
  EmpDetailClose()
  {
    debugger
    this.EmployeeDetailModal.hide();
    this.EmployeeDet = [];
  }
  BindDataEmp(params) {
    debugger
    this.gridApiEmp = params.api;
    this.gridColumnApiEmp = params.columnApi;      
    params.api.setRowData(this.EmployeeDet);  
  }
  EmpAttendanceDetailClose()
  {
    debugger
    this.EmployeeAttendanceDetailModal.hide();
    this.EmployeeDetAtt = [];
  }
  BindDataEmpAtt(params) {
    debugger
    this.gridApiEmpAtt = params.api;
    this.gridColumnApiEmpAtt = params.columnApi;      
    params.api.setRowData(this.EmployeeDetAtt);  
  }
  EmployeeDetAtt:any[];
  GetHrAttDashBoard(i)
  {

    this.spinnerService.show();
    debugger
    this.EmployeeDetAtt = [];
    const req = new InputRequest();
    let now: Date = new Date();
    this.NgbDateStruct = {
      year: now.getFullYear(),
      month: now.getMonth() + 1,
      day: now.getDate(),
    };
    req.INPUT_01 = this.datef.format(this.NgbDateStruct);
    req.INPUT_02 = i;
    req.INPUT_03=this.workLocationCode;
    req.TYPEID="ATTENDANCE_REPORT"
    this.service.postData(req, "GETFerReceiptInGateIN").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.EmployeeDetAtt = data.Details;
        this.gridApiEmpAtt.setRowData(this.EmployeeDetAtt); 
        this.EmployeeAttendanceDetailModal.show();
        this.spinnerService.hide();
      }
      else {
        this.pdfbtn = false;          
        this.gridApiEmpAtt.setRowData([]);
        this.spinnerService.hide();
      }  
    },
      error => console.log(error));  
  }
  
  EmployeeLeaveDetails:any[];
  GetLeaveDetails(i)
  {
    debugger
    this.spinnerService.show();
    const req = new InputRequest();
    req.INPUT_01 = i;
    req.DIRECTION_ID="51";
    req.TYPEID="EMP_LEAVE_DETAILS";
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.EmployeeLeaveDetails = data.Details;
        this.gridApiEmpLeave.setRowData(this.EmployeeLeaveDetails); 
        this.EmployeeLeaveModal.show();
        this.spinnerService.hide();
      }
      else {
        this.pdfbtn = false;          
        this.gridApiEmpLeave.setRowData([]);
      }  
    },
      error => console.log(error));  
  }
  BindDataEmpLeave(params) {
    debugger
    this.gridApiEmpLeave = params.api;
    this.gridColumnApiEmpLeave = params.columnApi;      
    params.api.setRowData(this.EmployeeLeaveDetails);  
  }
  EmpLeaveClose()
  {
    debugger
    this.EmployeeLeaveModal.hide();
    this.EmployeeLeaveDetails = [];
  }

  ChangeDashboardPage(val) {
    if (val == "1")
    {
      //this.router.navigate(['/WarehouseManagerDashboard']); 
      window.location.href = this.service.sidemenuurl + '/WarehouseManagerDashboard';
    }
    else if (val == "2")
    {
      //this.router.navigate(['/HRdashboard']);
      window.location.href = this.service.sidemenuurl + '/HRdashboard';
    }
  } 



























  MonthlyEmployeegraph()
  {
    if (!this.EmpattNewMonth.empid.value) {
      Swal.fire("warning", "Select the Employee Name", "warning");
      return false;
    }
    if (!this.EmpattNewMonth.month.value) {
      Swal.fire("warning", "Select the FromDate", "warning");
      return false;
    }
    if (!this.EmpattNewMonth.year.value) {
      Swal.fire("warning", "Select the ToDate", "warning");
      return false;
    }
    const fromDate = this.datef.format(this.EmpattNewMonth.month.value);
    const toDate = this.datef.format(this.EmpattNewMonth.year.value);

    if (fromDate > toDate) {
      Swal.fire("Warning", "The From Date must be less than or equal to the To Date", "warning");

      this.EmpattNewMonth.month.setValue(null);
      this.EmpattNewMonth.year.setValue(null);
      return false;
    }
    debugger
    this.showloader=true;
    const req= new InputRequest();
    req.DIRECTION_ID = "51";
    req.TYPEID = "GRAPH_GET";
    if(this.EmpattNewMonth.empid.value == "" || this.EmpattNewMonth.empid.value == null)
    {
      req.INPUT_01 = "APSWC0261"; 
    }
    else
    {
      req.INPUT_01 = this.EmpattNewMonth.empid.value;
    }
    if(this.EmpattNewMonth.month.value == "" || this.EmpattNewMonth.month.value == null)
    {
      req.INPUT_02 = "2023-08-01";
    }
    else
    {
      req.INPUT_02 = this.datef.format(this.EmpattNewMonth.month.value);
    }
    if(this.EmpattNewMonth.year.value == "" || this.EmpattNewMonth.year.value == null)
    {
      req.INPUT_03 = "2023-08-31";
    }
    else
    {
      req.INPUT_03 = this.datef.format(this.EmpattNewMonth.year.value);
    }
    // req.INPUT_01= "APSWC0261";
    // req.INPUT_02= "2023-08-01";
    // req.INPUT_03= "2023-08-30";
    this.service.postData(req,"DepartmentReports").subscribe(data=> {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   
      if (data.StatusCode == "100") {       
        debugger
        const date = [];  
        const status = [];
        const color = [];
        const number = [];      
        // for(let i=0; i<data.Details.length; i++)
        // {
        //   date.push(data.Details[i].thedate);
        //   status.push(data.Details[i].status);
        //   color.push(data.Details[i].graph);
        // }

        for (let i = 0; i < data.Details.length; i++) {
          debugger
          const formatteddate = this.datef.parse((data.Details[i].thedate ? data.Details[i].thedate : "").replace("T00:00:00", ""))
          //date.push(this.datef.format(formatteddate) + '-' + data.Details[i].status);
          date.push(this.datef.format(formatteddate) + '-' + data.Details[i].theday);
          color.push(data.Details[i].graph);
          number.push(50);
        }

        this.empChartOptionsMonth = {
          series: [
              {
                  data: number
              },
          ],
          chart: {
              type: 'bar',
              height: 400,
          },

          plotOptions: {
              bar: {
                  distributed: true,
                  horizontal: false,
              },


          },
          dataLabels: {
              enabled: false,
          },

          legend: {
              show: false,
          },


          xaxis: {
              categories:date,
                  // [
                  //     '01-10-2023' + '-' + 'Markin',
                  //     '02-10-2023' + '-' + 'Markin',
                  //     '03-10-2023' + '-' + 'Markin',
                  //     '04-10-2023' + '-' + 'Markin',
                  //     '05-10-2023' + '-' + 'Abscent',
                  //     '06-10-2023' + '-' + 'Leave',
                  //     '07-10-2023' + '-' + 'Markin',
                  //     '08-10-2023' + '-' + 'Markin',
                  //     '09-10-2023' + '-' + 'Markin',
                  //     '10-10-2023' + '-' + 'Holiday',
                  //     '11-10-2023' + '-' + 'Markin',
                  //     '12-10-2023' + '-' + 'Markin',
                  //     '13-10-2023' + '-' + 'Markin',
                  //     '14-10-2023' + '-' + 'Leave',
                  //     '15-10-2023' + '-' + 'Holiday',
                  //     '16-10-2023' + '-' + 'Abscent',
                  //     '17-10-2023' + '-' + 'Markin',
                  //     '18-10-2023' + '-' + 'Markin',
                  //     '19-10-2023' + '-' + 'Markin',
                  //     '20-10-2023' + '-' + 'Markin',
                  //     '21-10-2023' + '-' + 'Markin',
                  //     '22-10-2023' + '-' + 'Markin',
                  //     '23-10-2023' + '-' + 'Markin',
                  //     '24-10-2023' + '-' + 'Markin',
                  //     '25-10-2023' + '-' + 'Abscent',
                  //     '26-10-2023' + '-' + 'Markin',
                  //     '27-10-2023' + '-' + 'Markin',
                  //     '28-10-2023' + '-' + 'Markin',
                  //     '29-10-2023' + '-' + 'Markin',
                  //     '30-10-2023' + '-' + 'Markin',
                  //     '31-10-2023' + '-' + 'Markin',
                  // ],
          },
          fill: {


              colors:color,
                  // [
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#D32F2F',// ---- Not MarkIn
                  //     '#0288D1',// ---- Leave
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#AFB42B',// ---- Holiday
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#0288D1',// ---- Leave
                  //     '#AFB42B',// ---- Holiday
                  //     '#D32F2F',// ---- Not MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#D32F2F',// ---- Not MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  //     '#388E3C',// ---- MarkIn
                  // ],

          }
      };
       

      }
    },
    error => console.log(error));
  }
  EmployeeList:any[];
  EmployeesList() {
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "53";
    req.TYPEID = "EMPLOYEES";
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.EmployeeList = data.Details;
        this.spinnerService.hide();
      }
    },
      error => console.log(error));
      this.spinnerService.hide();
  }

  BindEmpName(i)
  {
    debugger
    this.EmpattNewMonth.empid.patchValue(i.node.data.emP_NAME);
  
    //this.EmpattNewMonth.empid.patchValue(this.EmployeeList[i].emP_NAME);
  }
  DownloadExcel(i)
  {
    if(i == 0)
    {
      this.gridApiEmp.exportDataAsCsv();
    }
    else if(i == 1)
    {
      this.gridApiEmpAtt.exportDataAsCsv();
    }
    else if(i == 2)
    {
      this.gridApiEmpLeave.exportDataAsCsv();
    }
  }


  Change_Dashboard() {
    //this.router.navigate(['/WarehouseManagerDashboard']); 
    window.location.href = this.service.sidemenuurl + '/WarehouseManagerDashboard';
  } 

  minDate: string;
    getCurrentDate(): Date {
        return new Date();
    }




    
  @ViewChild('AttendanceModalLeave') public AttendanceModalLeave: ModalDirective;
    AttendanceShowLeave()
    {
      this.LoadEmpType();
      this.AttendanceModalLeave.show();
    }
    
  gridApiLeave: any;
  gridColumnApiLeave: any;
    AttendanceCloseLeave()
  {
    //this.att.FromDate.setValue('');
    //this.att. AttDdl.setValue(null);
    this.gridApiLeave.setRowData([]);
    this.AttendanceModalLeave.hide();
  }

  get attNewLeave() { return this.LeaveForm.controls; }  
  ClearLeave(i)
  {
    if(i == 0)
    {
      this.freezebool = false;
      this.LeaveForm.reset();
    }
    else if(i == 1)
    {
      this.freezebool = false;
      this.attNewLeave.EmpType.reset();
      this.attNewLeave.WLName.reset();
      this.attNewLeave.WL.reset();
      this.attNewLeave.EMPId.reset();
    }
    else if(i == 2)
    {
      this.attNewLeave.WL.reset();
      this.attNewLeave.EMPId.reset();
    }
    else if(i == 3)
    {
      this.attNewLeave.EMPId.reset();
    }
    else if(i == 4)
    {
      this.freezebool = false;
      this.attNewLeave.WLName.reset();
      this.attNewLeave.WL.reset();
      this.attNewLeave.EMPId.reset();
    }
  }
  LeaveForm:FormGroup;
  WLTypeListLeave:any[];
  WLVisLeave:boolean=false;
  LoadWLNameListLeave() {
    debugger
    this.ClearLeave(1);
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "50";
    req.TYPEID = "SECTION_GET";
    if(this.attNewLeave.WLType.value == "All")
    {
      this.attNewLeave.EMPId.setValue("All");
      this.attNewLeave.WLName.setValue("All");
      this.attNewLeave.WL.setValue("All");
    }
    else if(this.attNewLeave.WLType.value == "HEAD_OFFICE")
    {
      this.WLVisLeave = true;
    }
    else if(this.attNewLeave.WLType.value == "RM_OFFICE")
    {
      this.WLVisLeave = true;
    }
    else if(this.attNewLeave.WLType.value == "WAREHOUSE")
    {
      this.WLVisLeave = false;
    }
    req.INPUT_01 = this.attNewLeave.WLType.value;

    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WLTypeListLeave = data.Details;
        this.spinnerService.hide();
      }
    },
      error => console.log(error));
      this.spinnerService.hide();
  }
  EmpTypeList:any[];
  LoadEmpType() {
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = '53';
    req.TYPEID = 'EMP_TYPE';
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.EmpTypeList = data.Details;
      }
    },
      error => console.log(error));
  }

  freezebool:boolean=false;
  EmpTypeChange()
  {
    if(this.attNewLeave.WLType.value == '0' && this.attNewLeave.EmpType.value == '0')
    {
      this.attNewLeave.WLName.patchValue('All');
      this.attNewLeave.WL.patchValue('All');
      this.attNewLeave.EMPId.patchValue('All');
      this.freezebool = true;
    }
    else
    {
      this.freezebool = false;
    }
  }


  LeaveList:any=[];
  LoadDetailsLeave() {  
    this.LeaveList = [];
    this.showloader = true;
    const req = new InputRequest(); 
    req.INPUT_03 = this.attNewLeave.year.value;
    req.INPUT_02 = this.attNewLeave.month.value;
    if((this.attNewLeave.EMPId.value != null || this.attNewLeave.EMPId.value != "") && this.attNewLeave.EMPId.value != "All")
    {
      req.DIRECTION_ID = "53";
      req.TYPEID = "EMPCODE_ALL_GET";
      if(this.attNewLeave.WLType.value == "HEAD_OFFICE")
      {
        req.INPUT_01 = "Head Office";
      }
      else if(this.attNewLeave.WLType.value == "RM_OFFICE")
      {
        req.INPUT_01 = "Regional";
      }
      else if(this.attNewLeave.WLType.value == "WAREHOUSE")
      {
        req.INPUT_01 = "Warehouse";
      }
      req.INPUT_04 = this.attNewLeave.EMPId.value;
    }
    else if(this.attNewLeave.WLType.value == "WAREHOUSE" &&( ((this.attNewLeave.WL.value != null || this.attNewLeave.WL.value != "") && this.attNewLeave.WL.value != "All") && (this.attNewLeave.EMPId.value == "All")))
    {
      req.DIRECTION_ID = "53";
      req.TYPEID = "WAREHOUSE_WISE_GET";
      req.INPUT_01 = this.attNewLeave.WL.value;
      req.INPUT_05 = this.attNewLeave.EmpType.value;
    }
    else if(this.attNewLeave.WLType.value == "WAREHOUSE" && this.attNewLeave.WLName.value == "All")
    {
      req.DIRECTION_ID = "53";
      req.TYPEID = "ALL_WAREHOUSE_GET";
      req.INPUT_05 = this.attNewLeave.EmpType.value;
    }
    else if(this.attNewLeave.WLType.value == "WAREHOUSE" && (this.attNewLeave.WLName.value != "All" && (this.attNewLeave.WLName.value != "" || this.attNewLeave.WLName.value != null)))
    {
      req.DIRECTION_ID = "53";
      req.TYPEID = "WAREHOUSE_WISE_REGION_GET";
      req.INPUT_01 = this.attNewLeave.WLName.value;
      req.INPUT_05 = this.attNewLeave.EmpType.value;
    }
    else if(this.attNewLeave.WLType.value == "RM_OFFICE" && this.attNewLeave.WLName.value == "All")
    {
      req.DIRECTION_ID = "53";
      req.TYPEID="ALL_REGION_WISE_GET";
      req.INPUT_05 = this.attNewLeave.EmpType.value;
    }
    else if(this.attNewLeave.WLType.value == "RM_OFFICE" && (this.attNewLeave.WLName.value != "All" && (this.attNewLeave.WLName.value != "" || this.attNewLeave.WLName.value != null)))
    {
      req.DIRECTION_ID = "53";
      req.TYPEID="REGION_WISE_GET";
      req.INPUT_01 = this.attNewLeave.WLName.value;
      req.INPUT_05 = this.attNewLeave.EmpType.value;
    }
    else if(this.attNewLeave.WLType.value == "HEAD_OFFICE" && this.attNewLeave.WLName.value == "All")
    {
      req.DIRECTION_ID = "53";
      req.TYPEID="HEADOFFICE_WISE_GET";
      req.INPUT_05 = this.attNewLeave.EmpType.value;
    }
    else if(this.attNewLeave.WLType.value == "HEAD_OFFICE" && ((this.attNewLeave.WLName.value != "All" && (this.attNewLeave.WLName.value != "" || this.attNewLeave.WLName.value != null))))
    {
      req.DIRECTION_ID = "53";
      req.TYPEID="HEADOFFICE_SECTION_WISE_GET";
      req.INPUT_01 = this.attNewLeave.WLName.value;
      req.INPUT_05 = this.attNewLeave.EmpType.value;
    }
    else if(this.attNewLeave.WLType.value == "0")
    {
      req.DIRECTION_ID = "53";
      req.TYPEID="ALL_EMPLOYEES_GET";
    }
    this.showloader=true;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.LeaveList = data.Details;
        this.gridApiLeave.setRowData(this.LeaveList); 
      }
      else {
        this.gridApiLeave.setRowData([]);
      }  
    },
      error => console.log(error));   
  }
  LoadWLListLeave() {
    this.ClearLeave(2);
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "50";
    req.TYPEID = "REGIONAL_OFFICE";
    if(this.attNewLeave.WLType.value == "All")
    {
      this.attNewLeave.EMPId.setValue("All");
      this.attNewLeave.WL.setValue("All");
    }
    req.INPUT_01 = this.attNewLeave.WLType.value;
    req.INPUT_02 = this.attNewLeave.WLName.value;
    req.INPUT_03 = this.attNewLeave.EmpType.value;

    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } 
      if (data.StatusCode == "100") {
        if(this.attNewLeave.WLType.value == "RM_OFFICE" || this.attNewLeave.WLType.value == "HEAD_OFFICE")
        {
          this.EmpIdListLeave = data.Details;
        }
        else if(this.attNewLeave.WLType.value == "WAREHOUSE")
        {
          this.WLListLeave = data.Details;
        }
        this.spinnerService.hide();
      }
    },
      error => console.log(error));
    
    this.spinnerService.hide();
  }
  EmpIdListLeave:any[];
  WLListLeave:any[];
  LoadEmpIdListLeave() {
    this.ClearLeave(3);
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "50";
    req.TYPEID = "EMP_GET";
    req.INPUT_01 = this.attNewLeave.WL.value;
    req.INPUT_02 = this.attNewLeave.EmpType.value;

    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.EmpIdListLeave = data.Details;
        this.spinnerService.hide();
      }
    },
      error => console.log(error));
      this.spinnerService.hide();
  }

  BindDataLeave(params) {
    this.gridApiLeave = params.api;
    this.gridColumnApiLeave = params.columnApi;      
    params.api.setRowData(this.LeaveList);  
  }
}

