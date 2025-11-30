import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-conference-reports',
  templateUrl: './conference-reports.component.html',
  styleUrls: ['./conference-reports.component.css']
})
export class ConferenceReportsComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any; 
  public components;
  public defaultColDef;
  public icons;
  MonthlyLDWRDetails: any[];
  MonthlyWLFRDetails: any[];
  showloader: boolean = false;
  farmerlist: any[];
  MonthlyConditionForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;

  WHTypelist: any[];
  whlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  pdfbtn: boolean = false;
  MQC:any;
  yearlist: any[];
  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefsLDWR = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Name of The Warehouse', width: 200, field: 'namE_OF_THE_WH' },
    { headerName: 'Name of the District', width: 150, field: 'namE_OF_THE_DISTRICT' },
    { headerName: 'Name of the Region', width: 150, field: 'namE_OF_THE_REGION' },
    { headerName: 'Name of the Village', width: 150, field: 'village' },
    { headerName: 'Sy.No.', width: 150, field: 'surveY_NUMBERS' },
    { headerName: 'Extent of Land(Acres/cents)', width: 200, field: 'surveY_NUMBER_EXTEND_LAND' },
    { headerName: 'Date of Possession', width: 100, field: 'possessioN_DATE' },
    // { headerName: 'Type Of Lease', width: 100, field: 'possessioN_TYPE' },

    
   
    { headerName: "Payment Particulars", width: 200, field: '',

    children:[
      { headerName: 'Amount(RS.)', width: 120, field: 'paymenT_PERTICULARS_AMOUNT' },
      { headerName: 'DD.No./Ch.No./Online,dated', width: 120, field: 'paymenT_PERTICULARS_DATED' },
     
    ]
   
    },
    { headerName: 'Documents Details', width: 150, field: 'documenT_PATH' },
    { headerName: "Remarks", width: 150, field: 'remarks'},
  
  ]


  columnDefsWLFR = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Name of The Warehouse', width: 200, field: 'namE_OF_THE_WH' },
    { headerName: 'Name of the District', width: 150, field: 'namE_OF_THE_DISTRICT' },
    { headerName: 'Name of the Region', width: 150, field: 'namE_OF_THE_REGION' },
    { headerName: 'Land belongs To', width: 150, field: 'lanD_TAKEN_FROM' },
    { headerName: 'Sy.No.', width: 150, field: 'surveY_NUMBERS' },
    { headerName: 'Extent of Land(Acres/cents)', width: 200, field: 'surveY_NUMBER_EXTEND_LAND' },

    { headerName: 'Type Of Lease', width: 120, field: 'possessioN_TYPE' },
    { headerName: ' Period Of Lease', width: 120, field: 'leasE_PERIOD' },
    { headerName: 'Date of Handling Over', width: 120, field: 'possessioN_DATE' },
   
    { headerName: "Lease Rent Payment Details", width: 240, field: '',

    children:[
      { headerName: 'Amount(RS.)', width: 120, field: 'paymenT_PERTICULARS_AMOUNT' },
      { headerName: 'DD.No./Ch.No./Online,dated', width: 120, field: 'paymenT_PERTICULARS_DATED' }, 
    ]
   
    },
   
    { headerName: 'Documents Details', width: 150, field: 'documenT_PATH' },
    { headerName: "Remarks", width: 150, field: 'remarks'},
  





  // columnDefsWLFR = [
  //   { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
  //   { headerName: 'Name of the Warehouse', width: 150, field: 'namE_OF_THE_WH' },
  //   { headerName: 'Name of the District', width: 150, field: 'namE_OF_THE_DISTRICT' },
  //   { headerName: 'Name of the Region', width: 150, field: 'namE_OF_THE_REGION' },
  //   { headerName: 'Land Taken from', width: 150, field: 'lanD_TAKEN_FROM' },
  //   { headerName: 'Sy.No.', width: 150, field: 'surveY_NUMBERS' },
  //   { headerName: 'Extent of Land(Acres/Cents)', width: 150, field: 'surveY_NUMBER_EXTEND_LAND' },
  //   { headerName: 'Type of lease', width: 150, field: 'TYPE_OF_LEASE' },
  //   { headerName: 'Period of lease', width: 150, field: 'leasE_PERIOD' },
  //   { headerName: 'Date of Handling over', width: 150, field: 'DATE_OF_HANDLING' },

  //   { headerName: "Lease rent payment particulars", width: 150, 
  //     children:[
  //     { headerName: 'DD.No./Ch.No./Online/Com', width: 150, field: 'paymenT_PERTICULARS_DATED' },
  //     { headerName: 'Date', width: 150, field: 'DATE' },
  //     { headerName: 'Rent Paid(Rs.)', width: 150, field: 'RENT_PAID' },
      
  //     ]   
  //   },


   // { headerName: 'Documents available', width: 200, field: 'documenT_PATH' },
   // { headerName: 'Remarks', width: 100, field: 'remarks' },
     
  ];

 
 
  mothlist: any[];


  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,
  ) {


   

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };

    this.icons = {
      filter: ' '
    }

    this.defaultColDef = {
      unSortIcon: true,
      editable: false,
      sortable: true,
      //flex: 1,
      minWidth: 60,
      filter: true,
      wrapText: true,
      autoHeight: true,
      floatingFilter: true,
      resizable: true,
      suppressMenu: true,
      floatingFilterComponentParams: {
        suppressFilterButton: true,
        color: 'green',
      },
    };
  }

  ngOnInit(): void {
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

      
  }
 

  BindDataLDWR(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyLDWRDetails);
  }

  BindDataWLFR(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.MonthlyWLFRDetails);
  }
   

  LoadDetails() {
   
    this.showloader = true;
    const req = new InputRequest(); 
if(this.MQC == "LDWR")
{
    this.MonthlyLDWRDetails =[];
    req.DIRECTION_ID="37";
    req.TYPEID = "LAND_DETAILS_GET";
}
else if(this.MQC == "WLFR")
{
    this.MonthlyWLFRDetails =[]; 
    req.DIRECTION_ID="37";
    req.TYPEID = "LAND_DETAILS_GET"; 
    req.INPUT_01 = "1";             
   
  } 
else {
  this.showloader = false;
  return false;
}
    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        if(this.MQC == "LDWR"){
        this.MonthlyLDWRDetails = data.Details;
        this.gridApi.setRowData(this.MonthlyLDWRDetails);
        }
        else if(this.MQC == "WLFR"){
          this.MonthlyWLFRDetails = data.Details;
          this.gridApi.setRowData(this.MonthlyWLFRDetails);
          }
    
        

      }
      else {
        this.pdfbtn = false;
        
        this.gridApi.setRowData(this.MonthlyLDWRDetails);
       
      }

    },
      error => console.log(error));


  }

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }

  GetDetails() {

    this.isSubmit = true;

    if (this.MonthlyConditionForm.invalid) {
      return false;
    }

    this.MonthlyLDWRDetails = [];
    this.MonthlyWLFRDetails =[];

    

    this.LoadDetails();

  } 


  MQCChange()
  {
    this.LoadDetails();
  }

  Downloadpdf() {

    this.showloader = true;
    const req = new InputRequest();  
    if(this.MQC == "LDWR")
{
    this.MonthlyLDWRDetails =[];
    req.DIRECTION_ID="37";
    req.TYPEID = "LAND_DETAILS_GET";
}
else if(this.MQC == "WLFR")
{
    this.MonthlyWLFRDetails =[]; 
    req.DIRECTION_ID="37";
    req.TYPEID = "LAND_DETAILS_GET";   
    req.INPUT_01 = "1";          
     
}
else{
  return false;
}

    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "Conference" + ".pdf";
        document.body.appendChild(l);
        l.click();
        document.body.removeChild(l);

        
      }
      else
        Swal.fire('warning', data.Reason, 'warning');

    },
      error => console.log(error));


  
  

}

 Change_Dashboard() {
    //this.router.navigate(['/WarehouseManagerDashboard']); 
    window.location.href = this.service.sidemenuurl + '/WarehouseManagerDashboard';
  } 
}
