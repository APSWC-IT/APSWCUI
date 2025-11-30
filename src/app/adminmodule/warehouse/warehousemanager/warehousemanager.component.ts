import { Component, OnInit , ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router, RouterOutlet } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { AgGridAngular } from 'ag-grid-angular';

import { ModalDirective } from 'ngx-bootstrap/modal';
import * as XLSX from 'xlsx';
//import{ Chartdata} from 'src/app/adminmodule/warehouse/chartdata';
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
  ApexStroke,
  ApexTooltip,
  ApexYAxis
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
};
export type ChartOptions1 = {
  series: ApexAxisChartSeries;
  chart: ApexChart;
  labels: string[];
  dataLabels: ApexDataLabels;
  plotOptions: ApexPlotOptions; 
  xaxis: ApexXAxis;
  yaxis:ApexYAxis;
  fill: ApexFill;
  responsive: ApexResponsive[];
  tooltip: ApexTooltip;
 
  stroke: ApexStroke;
  legend: ApexLegend;

  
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
  selector: 'app-warehousemanager',
  templateUrl: './warehousemanager.component.html',
  styleUrls: ['./warehousemanager.component.css']
})
export class WarehousemanagerComponent implements OnInit {
   
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");  
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserPermissions: string = sessionStorage.getItem("UserPermissions");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  showloader: boolean = true;
  icon1:any;
  icon5:any;
  icon4:any;
  DashbrdForm:FormGroup;
 
  reg_Depositr:any=0;
  live_Depositr:any=0;
  Totl_Capcty_SR:any=0;
  Totl_Resrvd_SR:any=0;
  Resrvdandused_SR:any=0;
  Resrvdandvacant_SR:any=0;
  Totl_UnresrvedCapcty_SR:any=0;
  Occupied_Percentage:any=0;
  Totl_Scheduled_PQE:any=0;
  Totl_cmplted_PQE:any=0;
  Totl_Pending_PQE:any=0;
  Receipt_Gen:any=0;
  Receipt_Pending:any=0;
  Invoice_Gen:any=0;
  Invoice_Pending:any=0;
  last_count_updatedtime:any;
  Total_amut_collctd:any=0;
  Expenditure:any=0;
  Outstand_amount:any=0;  
  public components;
  public defaultColDef;
  gridApi: any;
  gridColumnApi: any;
  gridApiWH: any;
  gridColumnApiWH: any;
  gridApiSR: any;
  gridColumnApiSR: any;
  gridApiWE: any;
  gridColumnApiWE: any;
  gridApiTT: any;
  gridColumnApiTT: any;
  gridApiTTWH: any;
  gridColumnApiTTWH: any;
  gridApiTTWHT: any;
  gridColumnApiTTWHT: any;
  frameworkComponents: any;
  dynamicheader = [];
  DynamicData: any[];
  GridFill: any[];
  GridFillRowData: any[] = []; 
  Childerndata1 = [];
  Childerndata2 = [];
  Childerndata3=[];
  level:any=1;
  lvlRegioncode:any;
  lvlDistcode:any;
  lvlWHcode:any;
  Dashboardtypes:any=[];

  public autoGroupColumnDef;
  public rowData: any[]=[];
  isGroupOpenByDefault:true;


  
  AttendanceForm:FormGroup;
  
  



@ViewChild("chart") chart: ChartComponent;
  public chartOptions: Partial<ChartOptions>;
  
@ViewChild("chart2") chart2: ChartComponent;
public DepositorDetails: Partial<ChartOptions>;


@ViewChild("chart3") chart3: ChartComponent;
  public chartOptions3: Partial<ChartOptions>;
  

@ViewChild("ploarchart") ploarchart: ChartComponent;
  public polarChartOptions: Partial<PolarChartOptions>;
  
@ViewChild("chart5") chart5: ChartComponent;
public chartOptions5: Partial<ChartOptions1>;


@ViewChild("columnchart") columnchart: ChartComponent;
  public whinsepction: Partial<ChartOptions1>;

  @ViewChild("columnchart") columnchart1: ChartComponent;
  public stateOpt: Partial<ChartOptions1>;



  @ViewChild("columnchartExpirydates") columnchartExpirydates: ChartComponent;
  public whexpirydates: Partial<ChartOptions1>;

@ViewChild('agGrid') agGrid: AgGridAngular;
@ViewChild('WHMoreDetails') public WHMoreDetails: ModalDirective;
@ViewChild('WHDetailModal') public WHDetailModal: ModalDirective;
@ViewChild('TTDetailModal') public TTDetailModal: ModalDirective;
@ViewChild('TTWHDetailModal') public TTWHDetailModal: ModalDirective;
@ViewChild('TTWHDetailModalT') public TTWHDetailModalT: ModalDirective;
@ViewChild('TotalCapacityModal') public TotalCapacityModal: ModalDirective;
@ViewChild('WarehouseExpiryModal') public WarehouseExpiryModal: ModalDirective;






columnDefs = [
  { headerName: 'Sr No',unSortIcon: false, width: 80, cellRenderer: 'rowIdRenderer',floatingFilter:false },
  { headerName: 'Warehouse Name', width: 200, field: 'warehouse Name',cellStyle: { textAlign: 'left' }}, 
  { headerName: 'Warehouse Type', width: 100, field: 'warehouse Type',cellStyle: { textAlign: 'left' }},
  { headerName: 'Warehouse Manager', width: 200, field: 'warehouse Manager',cellStyle: { textAlign: 'left' }},
  { headerName: 'Contact NO', width: 100, field: 'contact No'},
  { headerName: 'Capacity(in Mts)', width: 150, field: 'capacity(in Mts)'},
  { headerName: 'Wm Approved', width: 140, field: 'wm Approved'},
  { headerName: 'Rm Approved', width: 140, field: 'rm Approved'},
  { headerName: 'Gm Approved', width: 140, field: 'gm Approved'},
  
];


columnDefsTT = [
  { headerName: 'Sr No',unSortIcon: false, width: 80, cellRenderer: 'rowIdRenderer' },
  { headerName: 'Region Name', width: 200, field: 'regioN_NAME',  onCellClicked: this.TransactionRegionClick.bind(this),
  cellRenderer: function (params) {
    return '<u style="color:blue">' + params.value + '</u>';
  },cellStyle: { textAlign: 'left' }}, 
  { headerName: 'Receipt', width: 160, field: 'receipT_TOKENS'},
  { headerName: 'Issue Tokens', width: 160, field: 'issuE_TOKENS'},
  { headerName: 'Total', width: 160, field: 'totaL_TOKENS'},

];

columnDefsTTWH = [
  { headerName: 'Sr No',unSortIcon: false, width: 80, cellRenderer: 'rowIdRenderer' },
  { headerName: 'Region Name', width: 200, field: 'regioN_NAME',cellStyle: { textAlign: 'left' }}, 
  { headerName: 'Warehouse Name', width: 120, field: 'warehousE_NAME',cellStyle: { textAlign: 'left' }},
  { headerName: 'Receipt', width: 120, field: 'receipT_TOKENS', onCellClicked: this.TransactionRegionClickT.bind(this,'RECEIPT'),
  cellRenderer: function (params) {
    return '<u style="color:blue">' + params.value + '</u>';
  }},
  { headerName: 'Issue Tokens', width: 120, field: 'issuE_TOKENS', onCellClicked: this.TransactionRegionClickT.bind(this,'ISSUE'),
  cellRenderer: function (params) {
    return '<u style="color:blue">' + params.value + '</u>';
  }},
  { headerName: 'Total', width: 120, field: 'totaL_TOKENS', onCellClicked: this.TransactionRegionClickT.bind(this,'TOTAL'),
  cellRenderer: function (params) {
    return '<u style="color:blue">' + params.value + '</u>';
  }},

];


// columnDefsTTWHT = [
//   { headerName: 'Sr No',unSortIcon: false, width: 80, cellRenderer: 'rowIdRenderer' },
//   { headerName: 'Region Name', width: 200, field: 'regioN_NAME'}, 
//   { headerName: 'Warehouse Name', width: 120, field: 'warehousE_NAME'},
//   { headerName: 'Issue Tokens', width: 120, field: 'issuE_TOKENS'},
//   { headerName: 'Receipt', width: 120, field: 'receipT_TOKENS'},
//   { headerName: 'Total', width: 120, field: 'totaL_TOKENS'},

// ];




columnDefsTTWHT = [
   { headerName: 'Sr No',unSortIcon: false, width: 80, cellRenderer: 'rowIdRenderer' },
   { headerName: 'Warehouse Name', width: 100, field: 'warehousE_NAME',cellStyle: { textAlign: 'left' }},
   { headerName: 'Token Type', width: 100, field: 'tokeN_TYPE',cellStyle: { textAlign: 'left' }},
   { headerName: 'Token ID', width: 100, field: 'tokeN_ID',cellStyle: { textAlign: 'left' }},
    { headerName: 'Depositor Name', width: 200, field: 'name' ,cellStyle: { textAlign: 'left' }}, 
    { headerName: 'Godown', width:100, field: 'godowN_NAME'},
    { headerName: 'Compartment', width:100, field: 'compartmenT_NAME'},
    { headerName: 'Stack', width:100, field: 'stacK_NAME'},
    { headerName: 'Commodity Name', width: 200, field: 'commoditY_NAME' ,cellStyle: { textAlign: 'left' }}, 
  //  { headerName: 'RO Number', width:100, field: 'rO_NUM'}, 
    { headerName: 'Variety', width: 200, field: 'varietY_NAME' ,cellStyle: { textAlign: 'left' }},
    { headerName: 'Grade', width:200, field: 'gradE_NAME',cellStyle: { textAlign: 'left' }},
    { headerName: 'Insurance Value', width:200, field: 'insurancE_VALUE'},
    { headerName: 'Crop Year', width:200, field: 'croP_YEAR_NAME',cellStyle: { textAlign: 'left' }},
    { headerName: 'Bags', width:100, field: 'nO_OF_BAGS'},
    { headerName: 'Weight', width:100, field: 'weight'}, 
    { headerName: 'Transaction Date', width:200, field: 'date'},

];

// commoditY_CODE
// compartmenT_ID
// croP_YEAR
// godowN_ID
// grade
// stacK_ID
// variety
// warehousE_ID





columnDefsSR = [
  { headerName: 'Sr No',unSortIcon: false, width: 80, cellRenderer: 'rowIdRenderer',floatingFilter:false },
  { headerName: 'Warehouse Name', width: 200, field: 'warehouse Name',cellStyle: { textAlign: 'left' }}, 
  { headerName: 'Total Capacity', width: 160, field: 'capacity'},
  { headerName: 'Total Reserved', width: 160, field: 'reserved Quantity'},
  { headerName: 'Reserved & Used', width: 160, field: 'reserved & Occupied'},
  { headerName: 'Reserved & Vacant', width: 160, field: 'resereved but Vacant'},
  { headerName: 'Vacant Space', width: 160, field: 'vacant Space'},
  { headerName: 'Occupied Percentage', width: 160, field: 'occupied Percentage'},
  
];
columnDefsWE = [
  { headerName: 'Sr No',unSortIcon: false, width: 100, field: 'sno',floatingFilter:false },
  { headerName: 'Region Name', width: 300, field: 'region',cellStyle: { textAlign: 'left' }}, 
  { headerName: 'Warehouse Name', width: 450, field: 'warehousE_NAME',cellStyle: { textAlign: 'left' }},
  { headerName: 'Expiry Date', width: 450, field: 'expirY_DATE'}
  
];

columnDefsSRU = [
  { headerName: 'Sr No',unSortIcon: false, width: 80, cellRenderer: 'rowIdRenderer',floatingFilter:false },
  { headerName: 'Warehouse Name', width: 400, field: 'warehouse Name',cellStyle: { textAlign: 'left' }}, 
  { headerName: 'Total Capacity', width: 190, field: 'capacity'},
  { headerName: 'Total Reserved', width: 190, field: 'reserved Quantity'},
  //{ headerName: 'Warehouse Type', width: 200, field: 'warehousE_TYPE'},
  // { headerName: 'Reserved & Used', width: 100, field: 'reserved & Occupied'},
  // { headerName: 'Reserved & Vacant', width: 150, field: 'resereved but Vacant'},
  { headerName: 'Vacant Space', width: 190, field: 'vacant Space'},
  { headerName: 'Occupied Percentage', width: 190, field: 'occupied Percentage'},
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
       
    this.DepositorDetails = {
      series: [],
      chart: {
        type: "donut"
      },
      labels: ["Team A", "Team B", "Team C", "Team D", "Team E"],
      legend: {
        position: "bottom"
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200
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
        opacity: 0.5
      },
      labels: ["Malathion", "Aluminium Phosphate", "Deltamethrin"],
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

    this.chartOptions5 = {  
      series: [
        {
          name: "basic",
          data: []
        }
      ],
      chart: {
        type: "bar",
        height: 250
      },
      plotOptions: {
        bar: {
          horizontal: true
        }
      },
      dataLabels: {
        enabled: false
      },
      xaxis: {
        categories: [
          
        ]
      }
    };


    this.chartOptions3 = {
      series: [],
      chart: {
        type: "donut"
      },
      labels: ["Team-A", "Team-B", "Team-C", "Team-D"],
      legend: {
        position: "bottom"
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: 200
            },
            legend: {
              position: "bottom"
            }
          }
        }
      ]
    };

    this.chartOptions = {
      series: [],       
      chart: {
        height: 250,
        type: "radialBar"
      },
      plotOptions: {
        radialBar: {
          dataLabels: {
            name: {
              fontSize: "22px"
            },
            value: {
              fontSize: "16px"
            },
            total: {
              show: true,
              label: "Total Capacity",
              formatter: function(w) {
                return "100";
              }
            }
          }
        }
      },
      labels: ["Available", "Occupied"]
    }; 
   

    this.whinsepction = {
      series: [
        {
          name: "Total Planned",
          type: "column",
          data: []
        },
        {
          name: "Virtual",
          type: "column",
          data: []
        },
        {
          name: "Field",
          type: "column",
          data: []
        },
        {
          name: "Action Taken Report",
          type: "column",
          data: []
        },
        {
          name: "ATR Resolved",
          type: "column",
          data: []
        }
      ],
      chart: {
        height: 250,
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
        categories: [
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug"
              ]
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

    
    this.whexpirydates = {
      series: [
        {
          name: "Licence Expiry Date",
          type: "column",
          data: []
        },
        {
          name: "Pro Weight Due Date",
          type: "column",
          data: []
        },
        {
          name: "Food Licence Expiry Date",
          type: "column",
          data: []
        },
        {
          name: "Fire Extension Due Date",
          type: "column",
          data: []
        },
        {
          name: "Weigh Bridge Expiry Date",
          type: "column",
          data: []
        }
      ],
      chart: {
        height: 250,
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
        categories: [
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug"
              ]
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
    


    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      
    };


    this.defaultColDef = {
      unSortIcon: true,
      editable: false,
      sortable: true,
      //flex: 1,
      minWidth: 60,
      filter: true,
      floatingFilter: true,
      wrapText: true,
      autoHeight: true,
      resizable: true,
      suppressMenu: true,
      floatingFilterComponentParams: {
        suppressFilterButton: true,
        color: 'green',
      },
    };
    this.autoGroupColumnDef = { minWidth: 180,
      cellRendererParams: {
        suppressCount: true
      } 
    };
}

get att() { return this.AttendanceForm.controls; }  

BindData(params) {
  this.gridApi = params.api;
  this.gridColumnApi = params.columnApi;
  params.api.setRowData();

}

 ngOnInit(): void {
 // let now: Date = new Date();
 // this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
     this.LoadYears();
     this.LoadMonths();
    this.LoadDashboardCount('INCOME_COUNT');
    this.LoadDashboardCount('CHEMICAL_COUNT');
    this.LoadDashboardCount('INVOICE_COUNT');
  this.LoadWareHousList();
  this.AttendanceForm = this.formBuilder.group({      
    FromDate: [null, Validators.required]
  });
   //throw new Error('Method not implemented.');
    this.loadiconsdata('WAREHOUSE');    
    this.loadiconsdata('LAYOUT_DASHBOARD');
    this.loadiconsdata_ds('WAREHOUSE_DASHBOARD_ICON');
    //this.loadiconsdata('RECEIPTS');
    this.loadiconsdata('INVOICES');
    this.loadicon4data('WAREHOUSE_CAPACITY');
    this.loadicon5data('COMMODITY_CAPACITY');    
    //this.loadiconsdata('DEPOSITORS');
    //this.loadiconsdata('SPACE_RESERVATION');
    //this.loadiconsdata('PERIODIC_QUALITY');
    this.DepositorDetailsData('DEPOSITER_SPACE');  
    this.ChemicalsData('CHEMICALS_GRAPH'); 
    this.WHInsepectionData('MONTH'); 
    this.WHExpiryDatesData('EXPIRY_DATE_GRAPH'); 
    debugger;
    this.loadiconsdata('WH_TYPE_WISE');
    this.loadiconsdata('WH_DEPOSITOR_WISE');
    //this.loadDdynamicdata('TESTING');
    this.StateTrans('0');
    this.StockPositionDetails();
    this.TrxTotGet();
    this.DashbrdForm = this.formBuilder.group({
      Dashbordtype:[null]
    });
    this.WarehouseExpiryCount();
     this.DailyValuationForm = this.formBuilder.group({
        
         month: [null],
         year: [null],
         FromDateIns: [null],
         ToDateIns: [null],
         Type: [null]

     });
     this.MonthTypeChange();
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


    ChangeDashboardNew(val) {
    if (val == "IANDE")
    {
      window.location.href = this.service.sidemenuurl + '/IandE';
    } 
    else if (val == "CHEMICALS")
    {
      window.location.href = this.service.sidemenuurl + '/ChemicalReport';
    }  
    else if (val == "INVOICES")
    {
      window.location.href = this.service.sidemenuurl + '/InvoicesApprovalComponent';
    }
  }



  NavigateToEnh()
  {
    window.location.href = this.service.sidemenuurl + '/EnhDailyStockInsuranceReg';
  }
 
  loadicon4data(val)
  {
    
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01=val;
    req.INPUT_02=this.workLocationCode;
    req.INPUT_03=this.logUserrole;
    req.INPUT_04=this.logUserName;
    this.service.postData(req,"DashboardData").subscribe(data=> {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {    
        
        //const total_percentage= data.Details[0].totaL_CAPACITY;
        const total_value= data.Details[0].totaL_CAPACITY_MTS;
        const available_space= data.Details[0].availablE_SPACE;
        const oocupied_space= data.Details[0].occupieD_SPACE;        
         

        this.chartOptions = {
          series: [available_space,oocupied_space],       
          chart: {
            height: 350,
            type: "radialBar"
          },
          plotOptions: {
            radialBar: {
              dataLabels: {
                name: {
                  fontSize: "22px"
                },
                value: {
                  fontSize: "16px"
                },
                total: {
                  show: true,
                  label: "Total Capacity",
                  formatter: function(w) {
                    return total_value + "MT";
                  }
                }
              }
            }
          },
          labels: ["Available", "Occupied"]
        };
    

      }
     
      this.showloader=false;
      
    },
    error => console.log(error));
    
  }

  IEAPPROVED_COUNT:any;
  IEPENDING_COUNT:any;
  IEREJECTED_COUNT:any;
  APPROVED_COUNT:any;
  PENDING_COUNT:any;
  REJECTED_COUNT:any;

  SUPPLIED_ALUMINIUM_PHOSPHIDE:any;
  UTILIZED_ALUMINIUM_PHOSPHIDE:any;
  SUPPLIED_DELTAMETHRIN:any;
  UTILIZED_DELTAMETHRIN:any;
  SUPPLIED_MALATHION:any;
  UTILIZED_MALATHION:any;

  LoadDashboardCount(val)
  {
    this.showloader=true;
    const req= new InputRequest();
    req.DIRECTION_ID = "64";
    req.TYPEID = val;
    this.service.postData(req,"DepartmentReports").subscribe(data=> {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {    
        if(val == "INCOME_COUNT")
        {
          this.APPROVED_COUNT = data.Details[0].approveD_COUNT;
          this.PENDING_COUNT = data.Details[0].pendinG_COUNT;
          this.REJECTED_COUNT = data.Details[0].rejecteD_COUNT;
        }
        else if(val == "INVOICE_COUNT")
        {
          this.IEAPPROVED_COUNT = data.Details[0].approveD_COUNT;
          this.IEPENDING_COUNT = data.Details[0].pendinG_COUNT;
          this.IEREJECTED_COUNT = data.Details[0].rejecteD_COUNT;
        }
        else if(val == "CHEMICAL_COUNT")
        {
          this.SUPPLIED_ALUMINIUM_PHOSPHIDE = data.Details[0].supplieD_ALUMINIUM_PHOSPHIDE;
          this.UTILIZED_ALUMINIUM_PHOSPHIDE = data.Details[0].utilizeD_ALUMINIUM_PHOSPHIDE;
          this.SUPPLIED_DELTAMETHRIN = data.Details[0].supplieD_DELTAMETHRIN;
          this.UTILIZED_DELTAMETHRIN = data.Details[0].utilizeD_DELTAMETHRIN;
          this.SUPPLIED_MALATHION = data.Details[0].supplieD_MALATHION;
          this.UTILIZED_MALATHION = data.Details[0].utilizeD_MALATHION;
        }
      }
      this.showloader=false;
    },
    error => console.log(error));
  }


  loadicon5data(val)
  {
    
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01=val;
    req.INPUT_02=this.workLocationCode;
    req.INPUT_03=this.logUserrole;
    req.INPUT_04=this.logUserName;
    this.service.postData(req,"DashboardData").subscribe(data=> {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {   
        
        const label= [];
        const series= [];     

        for(let i=0; i<data.Details.length; i++)
        {               
          label.push(data.Details[i].commodity);
          series.push(data.Details[i].occupieD_SPACE);
        }
        
        
        this.chartOptions3 = {
          series: series,
          chart: {
            type: "donut"
          },
          labels: label,
          legend: {
            position: "bottom"
          },
          responsive: [
            {
              breakpoint: 480,
              options: {
                chart: {
                  width: 200
                },
                legend: {
                  position: "bottom"
                }
              }
            }
          ]
        };
    

      }
     
      this.showloader=false;
     
    },
    error => console.log(error));
    
  }
 o:boolean=false;i:boolean=false;h:boolean=false;p:boolean=false;
  loadiconsdata(val)
  {
    this.o=false;this.i=false;this.h=false;this.p=false;
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01=val;
    req.INPUT_02=this.workLocationCode;
    req.INPUT_03=this.logUserrole;
    req.INPUT_04=this.logUserName;
    this.service.postData(req,"DashboardData").subscribe(data=> {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {       

        if(val=="WAREHOUSE")
        {
          this.icon1=data.Details;
        } 
        else if(val=="DEPOSITORS")
        {
          this.reg_Depositr=data.Details[0].registeR_DEPOSITER;                  
          this.live_Depositr=data.Details[0].livE_DEPOSITER;                     
          
        }
        else if(val=="SPACE_RESERVATION")
        {
          debugger
          this.Totl_Capcty_SR=data.Details[0].warehousE_CAPACITY;               
          this.Totl_Resrvd_SR=data.Details[0].reserveD_SPACE;               
          this.Resrvdandused_SR=data.Details[0].occupieD_SPACE;             
          this.Resrvdandvacant_SR =data.Details[0].unoccupied;           
          this.Totl_UnresrvedCapcty_SR=data.Details[0].unreserveD_SPACE;  
          //this.Occupied_Percentage = data.Details[0].occupieD_PERCENTAGE;
          this.Occupied_Percentage =  Math.round((Number(data.Details[0].reserveD_SPACE)/Number(data.Details[0].warehousE_CAPACITY))*100);
        }
        else if(val=="RECEIPTS")
        {                      
          this.Receipt_Gen=data.Details[0].generateD_RECEIPTS;                   
          this.Receipt_Pending=data.Details[0].receipT_PENDING;              
         
        }
        else if(val=="INVOICES")
        {
          this.Invoice_Gen=data.Details[0].invoicE_GENERATED;                  
          this.Invoice_Pending=data.Details[0].invoicE_PENDING;              
          
        }   
        else if(val=="PERIODIC_QUALITY")
        {
          this.Totl_Scheduled_PQE=data.Details[0].scheduled;                  
          this.Totl_cmplted_PQE=data.Details[0].completed; 
          this.Totl_Pending_PQE=data.Details[0].pending;  
        
        } 
       else if(val=="LAYOUT_DASHBOARD")
        {
          this.icon5=data.Details;
        } 
        else if(val=="WH_TYPE_WISE")
        {
          this.Warehousewise=data.Details;
          for(let i=0; i<data.Details.length; i++)
          {
                 if(data.Details[i].warehousE_TYPE == "Own")
                 {
this.onow=data.Details[i].nO_OF_WAREHOUSE;this.otc=data.Details[i].totaL_CAPACITY;this.oto=data.Details[i].occupied;this.otu=data.Details[i].unoccupied;
this.oop=data.Details[i].occupieD_PERCENTAGE; this.o=true;
                 }
                 if(data.Details[i].warehousE_TYPE == "IG")
                 {
this.inow=data.Details[i].nO_OF_WAREHOUSE;this.itc=data.Details[i].totaL_CAPACITY;this.ito=data.Details[i].occupied;this.itu=data.Details[i].unoccupied;
this.iop=data.Details[i].occupieD_PERCENTAGE; this.i=true;
                 }
                 if(data.Details[i].warehousE_TYPE == "Hired")
                 {
this.hnow=data.Details[i].nO_OF_WAREHOUSE;this.htc=data.Details[i].totaL_CAPACITY;this.hto=data.Details[i].occupied;this.htu=data.Details[i].unoccupied;
this.hop=data.Details[i].occupieD_PERCENTAGE; this.h=true;
                 }
                 if(data.Details[i].warehousE_TYPE == "PEG Godowns")
                 {
this.pnow=data.Details[i].nO_OF_WAREHOUSE;this.ptc=data.Details[i].totaL_CAPACITY;this.pto=data.Details[i].occupied;this.ptu=data.Details[i].unoccupied;
this.pop=data.Details[i].occupieD_PERCENTAGE; this.p=true;
                 }
           
          }

        } 
        else if(val=="WH_DEPOSITOR_WISE")
        {
          this.depositerwiese=data.Details;
        }  
      }
     
      this.showloader=false;
      
    },
    error => console.log(error)); 
  }

  onow:any;otc:any;oto:any;otu:any;oop:any;
  inow:any;itc:any;ito:any;itu:any;iop:any;
  hnow:any;htc:any;hto:any;htu:any;hop:any;
  pnow:any;ptc:any;pto:any;ptu:any;pop:any;

  Warehousewise:any[];
  depositerwiese:any[];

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

        
        if(val=="WAREHOUSE_DASHBOARD_ICON")
        {
          this.last_count_updatedtime=data.Details['table2'][0]. lasT_COUNT_UPDATED_TIME; 
          this.Totl_Scheduled_PQE=data.Details['table'][0].scheduled;                  
          this.Totl_cmplted_PQE=data.Details['table'][0].completed; 
          this.Totl_Pending_PQE=data.Details['table'][0].pending; 
          this.reg_Depositr=data.Details['table1'][0].registred;                  
          this.live_Depositr=data.Details['table1'][0].livE_DEPOSITER;
          
          this.Totl_Capcty_SR=data.Details['table2'][0].capacity;               
          this.Totl_Resrvd_SR=data.Details['table2'][0].reserveD_QUANTITY;               
          this.Resrvdandused_SR=data.Details['table2'][0].reserveD_OCCUPIED;             
          this.Resrvdandvacant_SR =data.Details['table2'][0].resereved_but_Vacant;           
          this.Totl_UnresrvedCapcty_SR=data.Details['table2'][0].total_Unreserved; 
          this.Occupied_Percentage=data.Details['table2'][0].occupieD_SPACE_PER; 
          //this.Occupied_Percentage = Math.round((Number(data.Details['table2'][0].reserveD_QUANTITY)/Number(data.Details['table2'][0].capacity))*100);
        

          this.Receipt_Gen=data.Details['table3'][0].completed;                   
           this.Receipt_Pending=data.Details['table3'][0].pending;  
           
                          
         
          // this.Invoice_Gen=data.Details['table3'][0].completed;                  
          //this.Invoice_Pending=data.Details['table3'][0].pending;              
         

        }     
       
        

      }
     
      this.showloader=false;
      
    },
    error => console.log(error));
    

  }


  DepositorDetailsData(val)
  {
    
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01=val;
    req.INPUT_02=this.workLocationCode;
    req.INPUT_03=this.logUserrole;
    req.INPUT_04=this.logUserName;
    this.service.postData(req,"DashboardData").subscribe(data=> {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {   
        
        const label= [];
        const series= [];       

        for(let i=0; i<data.Details.length; i++)
        {
               
          label.push(data.Details[i].registratioN_TYPE);
          series.push(data.Details[i].totaL_SPACE);
        }
        
        this.DepositorDetails = {
          series: series,
          chart: {
            type: "donut"
          },
          labels: label,
          legend: {
            position: "bottom"
          },
          responsive: [
            {
              breakpoint: 480,
              options: {
                chart: {
                  width: 200
                },
                legend: {
                  position: "bottom"
                }
              }
            }
          ]
        };
    

      }
     
      this.showloader=false;
     
    },
    error => console.log(error));
    
  }


  ChemicalsData(val)
  {
    
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01=val;
    req.INPUT_02=this.workLocationCode;
    req.INPUT_03=this.logUserrole;
    req.INPUT_04=this.logUserName;
    this.service.postData(req,"DashboardData").subscribe(data=> {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {   
        
        const label= [];
        const series= [];       

        for(let i=0; i<data.Details.length; i++)
        {
               
          label.push(data.Details[i].chemicaL_NAME);
          series.push(data.Details[i].chemicaL_QUANTITY);
        }
        

        this.polarChartOptions = {
          series: series,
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
          labels: label,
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
      this.showloader=false;
      
  
    },
    error => console.log(error));
    
  }

  StateTrans(val)
  {
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01=val;   
    this.service.postData(req,"StateTotalTxsReport").subscribe(data=> {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {   
        
        const monthDay= [];
        const receipt= [];  
        const issue= [];            
        let Todt;
        for(let i=0; i<data.Details.length; i++)
        {   
          //Todt=this.datef.format(data.Details[i].inserteD_ON);            
          monthDay.push(val=="0"?data.Details[i].inserteD_ON:data.Details[i].months);
          receipt.push(data.Details[i].iN_COUNT);
          issue.push(data.Details[i].ouT_COUNT);          
        } 

        this.stateOpt = {
          series: [
            {
              name: "Receipt",
              type: "column",
              data: receipt
            },
            {
              name: "Issues",
              type: "column",
              data: issue
            }           
          ],
          chart: {
            height: 250,
            type: "line",
            stacked: false
          },
          dataLabels: {
            enabled: false
          },
          stroke: {
            width: [1, 2, 4]
          },      
          xaxis: {
            categories:monthDay
          },   
          yaxis: {            
            min: 0,
            max:100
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
      this.showloader=false;
      
    },
    error => console.log(error));
  }

  WHInsepectionData(val)
  {
    
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01="WH_INSPECTION_DETAILS";
    req.INPUT_02=this.workLocationCode;
    req.INPUT_03=this.logUserrole;
    req.INPUT_04=this.logUserName;
    req.INPUT_05=val;
    this.service.postData(req,"DashboardData").subscribe(data=> {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {   
        
        const monthoryear= [];
        const Tot_plnd= [];  
        const virtual= [];
        const field= [];   
        const atr= [];
        const atr_resolved= [];        

        for(let i=0; i<data.Details.length; i++)
        {
               
          monthoryear.push(val=="MONTH"?data.Details[i].monthkkname:data.Details[i].year);
          Tot_plnd.push(data.Details[i].totaL_PLANNED);

          virtual.push(data.Details[i].fV_VIRTUAL);
          field.push(data.Details[i].fV_FIELD);

          atr.push(data.Details[i].actioN_TAKEN);
          atr_resolved.push(data.Details[i].atr);

        }      

       

        this.whinsepction = {
          series: [
            {
              name: "Total Planned",
              type: "column",
              data: Tot_plnd
            },
            {
              name: "Virtual",
              type: "column",
              data: virtual
            },
            {
              name: "Field",
              type: "column",
              data: field
            },
            {
              name: "Action Taken Report",
              type: "column",
              data: atr
            },
            {
              name: "ATR Resolved",
              type: "column",
              data: atr_resolved
            }
          ],
          chart: {
            height: 250,
            type: "line",
            stacked: false
          },
          dataLabels: {
            enabled: false
          },
          stroke: {
            width: [1, 2, 4]
          },      
          xaxis: {
            categories:monthoryear
          },   
          yaxis: {            
            min: 0,
            max:100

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
     
      this.showloader=false;
      
    },
    error => console.log(error));
    
  }


  WHExpiryDatesData(val)
  {
    
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01=val;
    req.INPUT_02=this.workLocationCode;
    req.INPUT_03=this.logUserrole;
    req.INPUT_04=this.logUserName;    
    this.service.postData(req,"DashboardData").subscribe(data=> {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {   
        
        const label= [];
        const WHL_EPDATE= [];  
        const Prowghtduedate= [];
        const foodldate= [];   
        const fireextendate= [];
        const wb_expdate= [];   

        
        
        for(let i=0; i<data.Details.length; i++)
        {
               
          label.push(data.Details[i].date);
          WHL_EPDATE.push(data.Details[i].warehousE_LICENSE_EXPIRY_DATE);

          Prowghtduedate.push(data.Details[i].warehousE_PRO_WEIGHT_DUE_DATE);
          foodldate.push(data.Details[i].warehousE_FOOD_LICENCE_DUE_DATE);

          fireextendate.push(data.Details[i].warehousE_FIRE_EXTENSION_DUE_DATE);
          wb_expdate.push(data.Details[i].warehousE_WEIGH_BRIDGE_STAMPING_DUE_DATE);

        }      

       

        this.whexpirydates = {
          series: [
            {
              name: "Licence Expiry Date",
              type: "column",
              data: WHL_EPDATE
            },
            {
              name: "Pro Weight Due Date",
              type: "column",
              data: Prowghtduedate
            },
            {
              name: "Food Licence Expiry Date",
              type: "column",
              data: foodldate
            },
            {
              name: "Fire Extension Due Date",
              type: "column",
              data: fireextendate
            },
            {
              name: "Weigh Bridge Expiry Date",
              type: "column",
              data: wb_expdate
            }
          ],
          chart: {
            height: 250,
            type: "line",
            stacked: false
          },
          dataLabels: {
            enabled: false
          },
          stroke: {
            width: [1, 2, 4]
          },      
          xaxis: {
            categories:label
          },   
          yaxis: {            
            min: 0,
            max:100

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
     
      this.showloader=false;
      
    },
    error => console.log(error));
    this.showloader=false;
    
  }

  MoreStTrans()
  {
    this.router.navigate([]).then(result => {  window.open("./VarietyWiseDailyTransactionReport"); });  
  }

  MoreDetails(val,Iconename)
  {
    sessionStorage.setItem("typeval",val);      
    sessionStorage.setItem("Iconename",Iconename); 
    this.router.navigate([]).then(result => {  window.open("./WHDMoreinfo", '_blank'); });   
    
  }

  makeCellClicked(event) {

      if(event.node.selected == true) {
        let i=this.level;
        i++;
        this.level = i;
        this.lvlRegioncode=event.node.data["Region Code"];
        this.lvlDistcode=event.node.data["District Code"];
        this.lvlWHcode=event.node.data["Warehouse Code"];
        
      }
   
  }


   

  Back(val) {

    let i = val;
    i--;
    this.level = i;   
  }

  hideWHMoreDetails()
  {
    this.level="1";
    this.WHMoreDetails.hide();

  }


  loadDdynamicdata(val)
  {
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01=val;
    req.INPUT_02=this.workLocationCode;
    req.INPUT_03=this.logUserrole;
    req.INPUT_04=this.logUserName;
    this.service.postData(req,"DashboardData").subscribe(data=> {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        if (val == "TESTING") {     
  
          this.GridFillRowData = [];
          this.DynamicData = [];  
          this.GridFillRowData = data.Details;          
          this.dynamicheader = [];
          this.Childerndata1=[];  
          this.Childerndata2=[];      
          var res = data.Details;
          
          //let pivotkey =(keys.slice(-2)[0]).toString();   
          //let pivotcolumn = this.GridFillRowData.map(function(value) { return value[pivotkey]; });
          
          //console.log(pivotcolumn.filter((value, index, pivotcolumn) => pivotcolumn.indexOf(value) === index));
          var res = data.Details;
          for (var i = 0; i < res.length; i++) {
            for (var key in res[i]) {
              if (key.charAt(0).toUpperCase() + key.slice(1) != key) {
                res[i][key.charAt(0).toUpperCase() + key.slice(1)] = res[i][key];
                delete res[i][key]
              }
            }
          }

          
          this.DynamicData = this.GridFillRowData[0];
          let keys = Object.keys(this.DynamicData); //

      debugger;
          keys.forEach((keyval,i) => {            
            if (keyval != null && keyval != undefined) {
              if(keyval == "Sno" && this.level!="4"){
                this.dynamicheader.push({
                  headerName: keyval, field: keyval,pinned: 'left',  width:'60px',
                })

              }
              else if ((keyval == "Region Name" || keyval=="District Name" || keyval=="Warehouse Name") &&  this.level!="4" ) {
                this.dynamicheader.push({
                  headerName: keyval, rowGroup: true, enableRowGroup: true, field: keyval,pinned: 'left', width:'150px',
                  onCellClicked: this.makeCellClicked.bind(this),
                  cellRenderer: function (params) {
                    return params.value != "TOTAL" ? '<u style="color:blue;cursor:pointer">' + params.value + '</u>' : params.value;
                  }
                })
              }
              else if (keyval == "Region Code" || keyval == "District Code" || keyval=="Warehouse Code") {
                this.dynamicheader.push({
                  headerName: keyval, field: keyval, hide: true, width:'150px',
                })
              }
              else if (keyval == "Total") {
                this.dynamicheader.push({
                  headerName: keyval, field: keyval, aggFunc: 'first', width:'150px',
                })
              }
              else if (keyval == "Warehouse Type") {
                this.dynamicheader.push({
                  headerName: keyval, field: keyval, pivot: true,  width:'150px',
                })
              }
              else
              {
                
                  this.dynamicheader.push({ headerName: keyval, field: keyval, width:'150px' });
              
              }
            }
          });
         
          console.log(this.dynamicheader);
          this.gridApi.setColumnDefs(this.dynamicheader);    
          this.gridApi.setRowData(this.GridFillRowData);

          //this.rowData=this.GridFillRowData;

         

            // this.WHMoreDetails.show()
           
        }
        else
        {
          
        let i = this.level;
         i--;
        this.level = i;
        Swal.fire("info",data.StatusMessage,"info")
        }

      }     
      this.showloader=false;
      
    },
    error => console.log(error));
    

  }


  onGridReady(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    this.gridApi.expandAll();
    this.rowData = this.GridFillRowData;
  }


  StockDetails:any[];
  stockTbl:boolean=false;
  StockPositionDetails() {  
 
    this.StockDetails = [];
    const req = new InputRequest(); 
    let today: Date= new Date();
    let CurrentDt: string = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
   
    if(this.logUserAdmin == '1' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9') 
    {
  
    }
    else
    {
      req.INPUT_02 =this.workLocationCode;//"VJ07104";//
    }
   // this.qualty.Whname.value : this.workLocationCode; "2022-01-01"; 
   
    req.INPUT_09 = CurrentDt;
    req.INPUT_10 = CurrentDt; 
  
    this.service.postData(req, "GetVarietyWiseReg").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        
        this.StockDetails = data.Details;
        this.stockTbl=true;     
      }
      else {
        this.stockTbl= false; 
      }  
      this.showloader = false;
      
    },
      error => console.log(error)); 
  }



  WarehouseList:any[];
  GetWHDashBoard(i)
  {
    debugger
    this.spinnerService.show();
    const req = new InputRequest(); 
    req.DIRECTION_ID = "51";
    req.TYPEID = "WH_LISTS";
    if(i == "0")
    {
      req.INPUT_01 = "OWN"; 
    }
    else if(i == "1")
    {
      req.INPUT_01 = "HIRED";
    }
    else if(i == "2")
    {
      req.INPUT_01 = "IG";
    }
    else if(i == "3")
    {
      req.INPUT_01 = "ALL_WH";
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
        this.WarehouseList = data.Details;
        this.gridApiWH.setRowData(this.WarehouseList); 
        this.showloader = false;
        this.WHDetailModal.show();
        this.spinnerService.hide();
      }
    },
      error => console.log(error));

  }
  BindDataWH(params) {
    this.gridApiWH = params.api;
    this.gridColumnApiWH = params.columnApi;
    params.api.setRowData(this.WarehouseList);
  
  }
  WhClose()
  {
    this.WHDetailModal.hide();
    this.WarehouseList = []; 
  }
  resionWiseDepositor:any[];
  warehouseWiseDepositor:any[];
  regionWiseFlag:boolean = false;
  warehouseWiseFlag:boolean = false;
  DepositorRegioWiseGet(i,j,k)
  {
    debugger
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "52";
    req.INPUT_01 = i;
    if(k != "REGION")
    {
      req.INPUT_02 = j; 
      req.TYPEID = "WAREHOUSE_WISE";
    }
    else
    {
      req.TYPEID = "DEPOSITER_WISE";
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
        if(k == "REGION")
        {
          this.resionWiseDepositor = data.Details;
          this.regionWiseFlag = true;
          this.warehouseWiseFlag = false;
        }
        else
        {
          this.warehouseWiseDepositor = data.Details;
          this.regionWiseFlag = false;
          this.warehouseWiseFlag = true;
        }
        this.spinnerService.hide();
        this.showloader = false;
      }
    },
      error => console.log(error));

  }
  LevelBack()
  {
    if(this.regionWiseFlag == true)
    {
      this.regionWiseFlag = false;
    }
    else if(this.warehouseWiseFlag == true)
    {
      this.regionWiseFlag = true;
      this.warehouseWiseFlag = false;
    }
  }
  WarehouseLayoutRedirect()
  {
    this.router.navigate([]).then(result => {  window.open("./WarehouseLayout", '_blank'); });
  }
  WhCapacity:any[];
  SRLabel:any;
  Tot:boolean = false;
  SpaceReservation(i)
  {
    debugger
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "52";
    req.TYPEID = "WH_CAPACITY"
    req.INPUT_01 = i;
    //req.INPUT_02=this.workLocationCode;
    if(i == "TOTAL_CAPACITY")
    {
      this.SRLabel="Space Reservation";
      req.INPUT_02 = this.workLocationCode;
      this.Tot = true;
    }
    else if(i == "OWN_CAPACITY")
    {
      this.SRLabel="APSWC Own Godowns Occupancy";
      req.INPUT_02 = "OWN";
      req.INPUT_03 = this.workLocationCode;
      this.Tot = false;
    }
    else if(i == "HIRED_CAPACITY")
    {
      this.SRLabel="Hired Godowns Occupancy";
      req.INPUT_02 = "Hired";
      req.INPUT_03 = this.workLocationCode;
      this.Tot = false;
    }
    else if(i == "IG_CAPACITY")
    {
      this.SRLabel="Invester Godowns Occupancy";
      req.INPUT_02 = "IG";
      req.INPUT_03 = this.workLocationCode;
      this.Tot = false;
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
        this.WhCapacity = data.Details;
        
        this.gridApiSR.setRowData(this.WhCapacity);
        this.spinnerService.hide();
        this.TotalCapacityModal.show();
        this.showloader = false;
      }
    },
      error => console.log(error));
 
    // if(i = "TOTAL_CAPACITY")
    // {

    // }
    // else if(i = "OWN_CAPACITY")
    // {
      
    // }
    // else if(i = "HIRED_CAPACITY")
    // {
      
    // }
    // else if(i = "IG_CAPACITY")
    // {
      
    // }
  }
  SrClose()
  {
    this.TotalCapacityModal.hide();
    this.WhCapacity = [];
  }
  BindDataSR(params) {
    this.gridApiSR = params.api;
    this.gridColumnApiSR = params.columnApi;
    params.api.setRowData(this.WhCapacity);
  
  }
  TrxTot:any[];
  ReceiptTokens:any=0;
  IssueTokens:any=0;
  TotalTokens:any=0;
  TrxTotGet()
  {
    debugger
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "52";
    req.TYPEID = "TRX_GET"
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
        this.TrxTot = data.Details;
        // if(data.Details[0].issuE_TOKENS == null || data.Details[0].issuE_TOKENS == "")
        // {
        //   this.IssueTokens = 0;  
        // }
        // else
        // {
        //   this.IssueTokens = data.Details[0].issuE_TOKENS;
        // }
        // if(data.Details[0].receipT_TOKENS == null || data.Details[0].receipT_TOKENS == "")
        // {

        // }
        // else
        // {
        //   this.ReceiptTokens = data.Details[0].receipT_TOKENS;
        // }
        // if(data.Details[0].totaL_TOKENS == null || data.Details[0].totaL_TOKENS == "")
        // {

        // }
        // else
        // {
        //   this.TotalTokens = data.Details[0].totaL_TOKENS;
        // }

        this.IssueTokens = data.Details[0].issuE_TOKENS == null || "" ? 0 : data.Details[0].issuE_TOKENS;
        this.ReceiptTokens = data.Details[0].receipT_TOKENS == null || "" ? 0 : data.Details[0].receipT_TOKENS;
        this.TotalTokens = data.Details[0].totaL_TOKENS == null || "" ? 0 : data.Details[0].totaL_TOKENS;
        this.spinnerService.hide();
        
        
      }
    },
      error => console.log(error));
      this.spinnerService.hide();
 
  }
  BindDataTT(params) {
    this.gridApiTT = params.api;
    this.gridColumnApiTT = params.columnApi;
    params.api.setRowData(this.RegionWiseTrxList);
  }
  TTClose()
  {
    this.TTDetailModal.hide();
    this.TrxTot = [];
  }
  RegionWiseTrxList:any[];
  TransactionClick()
  {
    this.RegionWiseTrxList = [];
    this.TTDetailModal.show();
    this.spinnerService.show();
    const req = new InputRequest(); 
    req.DIRECTION_ID = "52";
    req.TYPEID = "REGION_TRX_GET";
    //req.INPUT_01 = "2023-09-27";
    if(this.att.FromDate.value == null || this.att.FromDate.value == "")
    {
      // req.INPUT_01 = "2023-09-27";
      debugger
      let now: Date = new Date();
      const NgbDateStructTemp = now.getFullYear().toString()+"-"+(now.getMonth()+1).toString()+"-"+now.getDate().toString();
      req.INPUT_01 = NgbDateStructTemp;
    }
    else
    {
      this.issumbit = true;
      req.INPUT_01 = this.datef.format(this.att.FromDate.value);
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
        this.RegionWiseTrxList = data.Details;
        this.gridApiTT.setRowData(this.RegionWiseTrxList); 
        this.showloader = false;
        this.TTDetailModal.show();
        this.spinnerService.hide();
      }
      else
      {
        this.showloader = false;
        
        this.gridApiTT.setRowData(this.RegionWiseTrxList); 
        this.TTDetailModal.show();
        this.spinnerService.hide(); 
      }
    },
      error => console.log(error));
  }
  
  TTWHClose()
  {
    this.TTWHDetailModal.hide();
    this.RegionWiseWHTrxList = [];
  }

  RegionWiseWHTrxList:any[];
  TransactionRegionClick(event)
  {
    this.RegionWiseWHTrxList = [];
    this.TTWHDetailModal.show();
    this.spinnerService.show();
    const req = new InputRequest(); 
    req.DIRECTION_ID = "52";
    req.TYPEID = "WAREHOUSE_TRX_GET";
    //req.INPUT_01 = "2023-09-27";
    if(this.att.FromDate.value == null || this.att.FromDate.value == "")
    {
      //req.INPUT_01 = "2023-09-27";
      debugger
      let now: Date = new Date();
      const NgbDateStructTemp = now.getFullYear().toString()+"-"+(now.getMonth()+1).toString()+"-"+now.getDate().toString();
      req.INPUT_01 = NgbDateStructTemp;
    }
    else
    {
      req.INPUT_01 = this.datef.format(this.att.FromDate.value);
    }
    req.INPUT_02 = event.node.data.regioN_CODE;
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
        this.RegionWiseWHTrxList = data.Details;
        this.gridApiTTWH.setRowData(this.RegionWiseWHTrxList); 
        this.showloader = false;
        this.TTWHDetailModal.show();
        this.spinnerService.hide();
      }
      else
      {  
        this.showloader = false;
        this.RegionWiseWHTrxList = data.Details;
        this.gridApiTTWH.setRowData(this.RegionWiseWHTrxList); 
        this.TTWHDetailModal.show();
        this.spinnerService.hide();
      }
    },
      error => console.log(error));
  }
  BindDataTTWH(params) {
    this.gridApiTTWH = params.api;
    this.gridColumnApiTTWH = params.columnApi;
    params.api.setRowData(this.RegionWiseWHTrxList);
  }

 
  TTWHCloseT()
  {
    this.TTWHDetailModalT.hide();
    this.RegionWiseWHTrxListT = [];
  }

  RegionWiseWHTrxListT:any[];
  TransactionRegionClickT(i,event)
  {
    debugger
    this.RegionWiseWHTrxListT = [];
    this.TTWHDetailModalT.show();
    this.spinnerService.show();
    const req = new InputRequest(); 
    req.DIRECTION_ID = "52";
    req.TYPEID = "RECEIPT_ISSUE_TRX_GET";
    //req.INPUT_01 = "2023-09-27";
    if(this.att.FromDate.value == null || this.att.FromDate.value == "")
    {
      debugger
      let now: Date = new Date();
      const NgbDateStructTemp = now.getFullYear().toString()+"-"+(now.getMonth()+1).toString()+"-"+now.getDate().toString();
      req.INPUT_01 = NgbDateStructTemp;
    }
    else
    {
      req.INPUT_01 = this.datef.format(this.att.FromDate.value);
    }
    req.INPUT_02 = i;
    req.INPUT_03 = event.node.data.warehousE_CODE;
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
        this.RegionWiseWHTrxListT = data.Details;
        this.gridApiTTWHT.setRowData(this.RegionWiseWHTrxListT); 
        this.showloader = false;
        this.TTWHDetailModalT.show();
        this.spinnerService.hide();
      }
      else
      { 
        this.showloader = false;
        this.gridApiTTWHT.setRowData(this.RegionWiseWHTrxListT); 
        this.TTWHDetailModalT.show();
        this.spinnerService.hide();
      }
    },
      error => console.log(error));
  }
  BindDataTTWHT(params) {
    this.gridApiTTWHT = params.api;
    this.gridColumnApiTTWHT = params.columnApi;
    params.api.setRowData(this.RegionWiseWHTrxListT);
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
  DownloadExcel()
  {
    this.gridApiSR.exportDataAsCsv();
  }
  DownloadExcelN()
  {
    this.gridApiWH.exportDataAsCsv();
  }
  

  issumbit:boolean=false;



  warehouses:any[];
  LoadWareHousList() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_34 = this.workLocationCode;
    req.INPUT_02 = this.logUserrole;
    req.INPUT_03 = this.logUserName;


    this.service.postData(req, "GetWH_List").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.warehouses = data.Details;
        this.gridApi.setRowData(this.warehouses);

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }




  
  WELabel:any;
  ExpiryDates:any[];
  WarehouseExpiry(i)
  {
    debugger
    if(i == "EXPIRY_DATE")
    {
      this.WELabel="Warehouse Licence Expired";
    }
    else if(i == "PRO_WEIGHT")
    {
      this.WELabel="Pro Weight Due";
    }
    else if(i == "WEIGHING_SCALE")
    {
      this.WELabel="Electronic Weighing Scale Due";
    }
    else if(i == "FOOD_DATE")
    {
      this.WELabel="Food Licence Due";
    }
    else if(i == "WDRA_DATE")
    {
      this.WELabel="WDRA Registration Due";
    }
    else if(i == "FIRE_DATE")
    {
      this.WELabel="Fire Extinguisher Due";
    }
    this.ExpiryDates = [];
    this.spinnerService.show();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "54";
    req.TYPEID = "WAREHOUSE_GETS"
    req.INPUT_01 = i;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      if (data.statusCode == "401") 
      { 
        Swal.fire('warning', 'UnAuthorized User', 'warning'); 
        this.router.navigate(['/Login']); 
        return; 
      } 
      if (data.StatusCode == "100") 
      {
        this.ExpiryDates = data.Details;
        this.gridApiWE.setRowData(this.ExpiryDates);
        this.spinnerService.hide();
        this.WarehouseExpiryModal.show();
        this.showloader = false;
      }
    },
      error => console.log(error));
 }
 WEClose()
  {
    this.WarehouseExpiryModal.hide();
    this.ExpiryDates = [];
  }
  BindDataWE(params) {
    this.gridApiWE = params.api;
    this.gridColumnApiWE = params.columnApi;
    params.api.setRowData(this.ExpiryDates);
  }

  
  EXPIRY_DATE:any;PRO_WEIGHT:any;WEIGHING_SCALE:any;FOOD_DATE:any;WDRA_DATE:any;FIRE_DATE:any; 
  WarehouseExpiryCount()
  {
    const req = new InputRequest();
    req.DIRECTION_ID = "54";
    req.TYPEID = "COUNT_WH_DATES"
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      if (data.statusCode == "401") 
      { 
        Swal.fire('warning', 'UnAuthorized User', 'warning'); 
        this.router.navigate(['/Login']); 
        return; 
      } 
      if (data.StatusCode == "100") 
      {
        this.EXPIRY_DATE=data.Details[0].expirY_DATE;
        this.PRO_WEIGHT=data.Details[0].prO_WEIGHT;
        this.WEIGHING_SCALE=data.Details[0].weighinG_SCALE;
        this.FOOD_DATE=data.Details[0].fooD_DATE;
        this.WDRA_DATE=data.Details[0].wdrA_DATE;
        this.FIRE_DATE=data.Details[0].firE_DATE;
        this.showloader = false;
      }
    },
      error => console.log(error));
 }
 DownloadExcelExp()
 {
    this.gridApiWE.exportDataAsCsv();
 }
 gridApiDepositor:any;
 DownloadDepositor()
 {
    if(this.regionWiseFlag == true)
    {
      const table = document.getElementById('regWise');
      const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(table);
      const wb: XLSX.WorkBook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
      XLSX.writeFile(wb, 'table_data.xlsx');
    }
    else if(this.warehouseWiseFlag == true)
    {
      const table = document.getElementById('whWise');
      const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(table);
      const wb: XLSX.WorkBook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
      XLSX.writeFile(wb, 'table_data.xlsx');
    }
    else if(this.warehouseWiseFlag == false && this.regionWiseFlag == false)
    {
      const table = document.getElementById('depWise');
      const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(table);
      const wb: XLSX.WorkBook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
      XLSX.writeFile(wb, 'table_data.xlsx');
    }

  
 }
 headerVal:any = "Dashboards";

 selectedOption:any="GENERAL";

 Loaddata(type) {
  if(type == "BL")
  {
    this.selectedOption = "BL";
    this.headerVal = "B & L Dashboard";
  }
  else if(type == "PA")
  {
    this.selectedOption = "GENERAL";
    this.headerVal = "Dashboards";
    //this.router.navigate(['/HRdashboard']);
    window.location.href = this.service.sidemenuurl + '/HRdashboard';
  }
  else if(type == "MQC")
  {
    this.selectedOption = "MQC";
    this.headerVal = "M & QC Dashboard";
  }
  else if(type == "FA")
  {
    this.selectedOption = "FA";
    this.headerVal = "F & A Dashboard";
  }
  else if(type == "CS")
  {
    this.selectedOption = "CS";
    this.headerVal = "Conference Dashboard";
    window.location.href = this.service.sidemenuurl + '/ConferenceReports';
  }
  else if(type == "ES")
  {
    this.selectedOption = "ES";
    this.headerVal = "Engineering Dashboard";
  }
  else if(type == "GENERAL")
  {
    this.selectedOption = "GENERAL";
    this.headerVal = "Dashboards";
  }
}


  
CurrentRoute()
{
  //this.router.navigate(['/WarehouseManagerDashboard']); 

  let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
}

DownloadEnhancement()
{
  
}

    isSubmit: boolean = false;
    monthdate:boolean=false;
    DailyValuationForm: FormGroup;
    get DailyValuation() { return this.DailyValuationForm.controls; }
    MonthTypeChange() {
        if (this.DailyValuation.Type.value == 'date') {
            this.monthdate = false;
           this.LoadDaySumDetails();
        }
        else{
          // if (this.DailyValuation.Type.value == 'month') {
            this.DailyValuation.Type.patchValue('month');  
            this.monthdate = true;
            this.LoadDailySumDetails();
        }
    }
    clear() {
        this.monthdate = true;
    }


    yearlist: any; mothlist: any;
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


    DailyStockIns:any[];
    LoadDailySumDetails() {
        debugger
        this.showloader = true;
        this.DailyStockIns = [];
        const req = new InputRequest();
        //req.INPUT_05 = '0';
        let now: Date = new Date();

        if(this.DailyValuation.month.value == '' || this.DailyValuation.month.value == null || this.DailyValuation.year.value == '' || this.DailyValuation.year.value == null)
          {
            req.INPUT_01 = now.getMonth().toString();
            req.INPUT_02 = now.getFullYear().toString();
             this.DailyValuation.month.patchValue(now.getMonth());
            this.DailyValuation.year.patchValue(now.getFullYear().toString());
          }
          else
          {
            req.INPUT_01 = this.DailyValuation.month.value
            req.INPUT_02 = this.DailyValuation.year.value
          }

        // req.INPUT_01 = this.qualty1.month.value;
        // req.INPUT_02 = this.qualty1.year.value;
        req.TYPEID = "REGION_MONTHLY_INSURANCE_GET";
        req.DIRECTION_ID = "56";
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.DailyStockIns = data.Details;
            }
            else {
                //Swal.fire('warning', 'No Records Found', 'warning'); return false;
            }
        },
            error => console.log(error));
    }

    LoadDaySumDetails() {
        debugger;
        
        this.showloader = true;
        this.DailyStockIns = [];
        const req = new InputRequest();
        //let now: Date = new Date();

        let now = new Date(); 
        now.setDate(now.getDate() - 1); 
        req.TYPEID = "REGION_INSURANCE_GET";
        req.DIRECTION_ID = "56";
        
        if(this.DailyValuation.FromDateIns.value == '' || this.DailyValuation.FromDateIns.value == null || this.DailyValuation.ToDateIns.value == '' || this.DailyValuation.ToDateIns.value == null)
        {
          req.INPUT_01 = now.toISOString().split('T')[0];
          req.INPUT_02 = now.toISOString().split('T')[0];
          this.DailyValuation.FromDateIns.patchValue(now.toISOString().split('T')[0]);
          this.DailyValuation.ToDateIns.patchValue(now.toISOString().split('T')[0]);
        }
        else
        {
          req.INPUT_01 = this.DailyValuation.FromDateIns.value
          req.INPUT_02 = this.DailyValuation.ToDateIns.value
        }

        
        
        //req.INPUT_01 = this.datef.format(this.qualty1.date.value);
        //req.INPUT_02 = this.datef.format(this.qualty1.todate.value);
       
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.DailyStockIns = data.Details;
            }
            else {
                Swal.fire('warning', 'No Records Found', 'warning'); return false;
            }
        },
            error => console.log(error));
    }


    // getCurrentDate(): string {
    //   const currentDate = new Date();
      
    //   currentDate.setDate(currentDate.getDate() - 1); 
    //   return currentDate.toISOString().split('T')[0]; // Format to YYYY-MM-DD
    // }
   // minDate: string;
    getCurrentDate(): Date {
        return new Date();
    }

    //Date Start
    NgbDateStruct: any;
    minDate: string;
    maxDate: string;

    getTime() {
            debugger;
            this.showloader = true;
            const req = new InputRequest();
            req.DIRECTION_ID = "57";
            req.TYPEID = "GET_DATE";
            this.service.postData(req, "DepartmentReports").subscribe(data => {
                this.showloader = false;
                if (data.statusCode == "401") {
                    Swal.fire('warning', 'UnAuthorized User', 'warning');
                    this.router.navigate(['/Login']);
                    return;
                }
                if (data.StatusCode == "100") {
                    this.maxDate = data.Details[0].currdate.split('-').reverse().join('-');
                } else {
                    Swal.fire('warning', data.StatusMessage, 'warning');
                }
            }, error => console.log(error));
        }
    //Date End
}




//      regioN_CODE

    //this.TTDetailModal.show();
    
  //52
  //WAREHOUSE_TRX_GET
  //DATE
  //REGION CODE

  //warehousE_CODE
  //52
  //RECEIPT_ISSUE_TRX_GET
  //DATE
  //"RECEIPT" || "ISSUE" || "TOTAL"
  //WAREHOUSE CODE

  //
  //
  //
  //
