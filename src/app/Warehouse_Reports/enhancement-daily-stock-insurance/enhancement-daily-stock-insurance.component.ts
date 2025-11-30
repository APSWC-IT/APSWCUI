import { Component, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { DynamicbuttonRendererComponent } from 'src/app/custome-directives/dynamic-button-render.components';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { throwIfEmpty } from 'rxjs/operators';


@Component({
  selector: 'app-enhancement-daily-stock-insurance',
  templateUrl: './enhancement-daily-stock-insurance.component.html',
  styleUrls: ['./enhancement-daily-stock-insurance.component.css']
})
export class EnhancementDailyStockInsuranceComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  isWHManager: string = sessionStorage.getItem("isWHManager");
  logWTypeCode: string = sessionStorage.getItem("logWTypeCode");
  logusertype: string = sessionStorage.getItem("logusertype");
  regusertpe: string = sessionStorage.getItem("Regusertype");
  logUserSectionID: string = sessionStorage.getItem("logUserSectionID");
  logUserworkLocationtype: string = sessionStorage.getItem("logUserworkLocationtype");

  gridApi: any;
  gridColumnApi: any;

  gridApi1: any;
  gridColumnApi1: any;

  
  gridApi2: any;
  gridColumnApi2: any;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public icons;
  StockDetails:any[];
  StockDetailsDay:any[];
  public showloader: boolean = true;

  WHTypelist:any[];
  whlist:any[];
  NgbDateStruct:any;
  isdiv: boolean = false;  
  isdivD: boolean = false;  
  DepositorForm: FormGroup; 
  DayDepositorForm: FormGroup;
  LetOutForm : FormGroup;
  DailyForm: FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;
  pdfbtn:boolean=false;
  StockDetails1:any[];


  @ViewChild('agGrid') agGrid: AgGridAngular;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'Date', width: 200, field: 'inserteD_ON'},
    

    {
      headerName: 'Closing Balance', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Non- Hazardous.',          
          field: 'closinG_NHAZ_WEIGHT', 
          width: 100 ,          
        },
        {
          headerName: 'Hazardous',
          field: 'closinG_HAZ_WEIGHT',    
          width: 100,
        },
        {
          headerName: 'Total',
          field: 'totaL_WEIGHT',    
          width: 100,
        },
      ]
    },  
    {
      headerName: 'Total Value (In Rs.)', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Non- Hazardous.',          
          field: 'closinG_NHAZ_INS_WEIGHT', 
          width: 100 ,          
        },
        {
          headerName: 'Hazardous',
          field: 'closinG_HAZ_INS_WEIGHT',    
          width: 100,
        },
        {
          headerName: 'Total Sum Value',
          field: 'closinG_INS_WEIGHT',    
          width: 100,
        },
      ]
    },  
    // { headerName: 'Remarks', width: 300, field: 'remarks'},
    
  ]; 






  DaycolumnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'Date', width: 200, field: 'inserteD_ON'},
    { headerName: 'Region Name', width: 200, field: ''},
    { headerName: 'Warehouse Name', width: 200, field: ''},
    

    {
      headerName: 'Closing Balance', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Non- Hazardous.',          
          field: 'closinG_NHAZ_WEIGHT', 
          width: 100 ,          
        },
        {
          headerName: 'Hazardous',
          field: 'closinG_HAZ_WEIGHT',    
          width: 100,
        },
        {
          headerName: 'Total',
          field: 'totaL_WEIGHT',    
          width: 100,
        },
      ]
    },  
    {
      headerName: 'Total Value (In Rs.)', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Non- Hazardous.',          
          field: 'closinG_NHAZ_INS_WEIGHT', 
          width: 100 ,          
        },
        {
          headerName: 'Hazardous',
          field: 'closinG_HAZ_INS_WEIGHT',    
          width: 100,
        },
        {
          headerName: 'Total Sum Value',
          field: 'closinG_INS_WEIGHT',    
          width: 100,
        },
      ]
    },  
    // { headerName: 'Remarks', width: 300, field: 'remarks'},
    
  ]; 


   
  
  columnDefsDai = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    
    { headerName: 'Region Name', width: 150, field: 'regioN_NAME'},
    
    { headerName: 'Warehouse Name', width: 150, field: 'warehousE_NAME'},
    { headerName: 'Warehouse Type', width: 100, field: 'warehousE_TYPE'},
    { headerName: 'Month Or Period', width: 150, field: 'montH_PERIOD'},
    

    {
      headerName: 'Closing Balance (in MTs)', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Non- Hazardous.',          
          field: 'csB_NON_HAZ_MTS', 
          width: 100 ,          
        },
        {
          headerName: 'Hazardous',
          field: 'csB_HAZ_MTS',    
          width: 100,
        },
        {
          headerName: 'Total',
          field: 'csB_TOTAL',    
          width: 100,
        },
      ]
    },  
    {
      headerName: 'Total Value (in Rs.)', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Non- Hazardous.',          
          field: 'valuE_NON_HAZ', 
          width: 100 ,          
        },
        {
          headerName: 'Hazardous',
          field: 'valuE_HAZ',    
          width: 100,
        },
        {
          headerName: 'Total Sum Value',
          field: 'totaL_SUM_VALUE',    
          width: 100,
        },
        // {
        //         headerName: 'Avg Total Sum Value',
        //         field: 'avG_TOTAL_SUM_VALUE',    
        //         width: 100,
        //       },
      ]
    },  
    {
      headerName: 'Average Total Value (in Rs.)', width: 200,  headerClass: "ag-center-header",
      cellClass: "ag-center-cell",
      children: [
        {
          headerName: 'Avg Non-Haz Value',          
          field: 'avG_VALUE_NON_HAZ', 
          width: 100 ,          
        },
        {
          headerName: 'Avg Haz Value',
          field: 'avG_VALUE_HAZ',    
          width: 100,
        },
        {
          headerName: 'Avg Total Sum Value',
          field: 'avG_TOTAL_SUM_VALUE',    
          width: 100,
        },
      ]
    },  



    // {
    //   headerName: 'Balance at the Close of the Day', width: 200,  headerClass: "ag-center-header",
    //   cellClass: "ag-center-cell",
    //   children: [
    //     {
    //       headerName: 'Non- Hazardous.',          
    //       field: 'avG_CSB_NON_HAZ_MTS', 
    //       width: 100 ,          
    //     },
    //     {
    //       headerName: 'Hazardous',
    //       field: 'avG_CSB_HAZ_MTS',    
    //       width: 100,
    //     },
    //     {
    //       headerName: 'Total',
    //       field: 'avG_CSB_TOTAL',    
    //       width: 100,
    //     },
    //   ]
    // },  
    // {
    //   headerName: 'Total Value (In Rs.)', width: 200,  headerClass: "ag-center-header",
    //   cellClass: "ag-center-cell",
    //   children: [
    //     {
    //       headerName: 'Non- Hazardous.',          
    //       field: 'avG_VALUE_NON_HAZ', 
    //       width: 100 ,          
    //     },
    //     {
    //       headerName: 'Hazardous',
    //       field: 'avG_VALUE_HAZ',    
    //       width: 100,
    //     },
    //     {
    //       headerName: 'Total Sum Value',
    //       field: 'avG_TOTAL_SUM_VALUE',    
    //       width: 100,
    //     },
    //   ]
    // }, 
    // { headerName: 'Remarks', width: 300, field: 'remarks'},
    
  ]; 



  columnDefs1 = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Name of the Warehouse', width: 100, field: 'warehousE_NAME' },
    { headerName: 'Type of WH', width: 100, field: 'warehousE_TYPE_NAME' },
    { headerName: "Sum Insured. ", width: 300,

    children:[
      { headerName: '(Non-Hazar)(Rs)', width: 100, field: 'suM_INSURANCE_NHAZ_AMT' },
      { headerName: '(Hazardous)(Rs)', width:100, field: 'suM_INSURANCE_HAZ_AMT' },
      { headerName: 'Total Sum Insured(Non-Haz+Haz)(Rs)', width: 150, field: 'suM_INSURANCE_AMOUNT' },
    ]
   
    },
    
    { headerName: 'Enhancement Sum Insured', width: 500,
    children:[
      { headerName: 'Date of Enhancement', width: 150,field:'enhancemenT_DATE'},
      { headerName: '(Non-Hazar)(Rs)', width: 100,field:'enhancemenT_NHAZ_AMT'},
      { headerName: '(Hazardous)(Rs)', width: 100,field:'enhancemenT_HAZ_AMT'},
      { headerName: 'Total Enhancement Sum Insured(Non-Haz+Haz)(Rs)', width: 200,field:'totaL_ENHANCEMENT'},
      


    ]
  
    },
  
    { headerName: 'Total Sum Insured(After Enhancement)', width: 400,
    children:[
      { headerName: '(Non-Hazar)(Rs)', width: 100,field:'totaL_NHAZ_AMT'},
      { headerName: '(Hazardous)(Rs)', width: 100,field:'totaL_HAZ_AMT'},
      { headerName: 'Total Sum Insured(Non-Hazar+Haz)(Rs)', width: 200, field: 'totaL_SUM_INSURANCE' },
    ]
    },
    
    
  ];
  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    
    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,
    

  ) 
  { 

    this.showloader = true;
    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
    }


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

    this.DepositorForm = this.formBuilder.group({      
      WHtype:[null],
      Whname:[null],
      month: [null],
      year: [null],
      Type: [null],

    });
    
    this.DayDepositorForm = this.formBuilder.group({      
      WHtype:[null],
      Whname:[null],
      date: [null],
      Type: [null],
      region: [null],

    });

    this.DailyForm = this.formBuilder.group({
      WHtype: [null],
      Whname: [null],
      region: [null],
      month: [null],
      year: [null],
      date: [null],
      todate:[null],
      Type:[null]

    });

    
    if (this.logUserSectionID == "1" ||this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')
    {
      if(sessionStorage.getItem("logUserrole") == "2" || sessionStorage.getItem("logUserrole") == "33")
      {
        this.isdiv=false;
        this.isdivD=true;
      }
      else{
        this.isdiv=true;
        this.isdivD=true;
      }
     
      this.istable=false;
      this.LoadWhDetails('WHTYPE',"");
    
    }
    else{
      this.istable=true;
      this.isdiv=false;
      this.isdivD=false;
      this.LoadDetails();
     

    }
    this.getregionlist();
    this.LoadYears();this.LoadMonths();
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;    
    params.api.setRowData(this.StockDetails);
    
  }

  BindDataDay(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;    
    params.api.setRowData(this.StockDetails);
    
  }
  DailyStockIns:any[];
  BindDataDail(params) {
    this.gridApi2 = params.api;
    this.gridColumnApi2 = params.columnApi;    
    params.api.setRowData(this.DailyStockIns);
    
  }

  BindDataw(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;    
    params.api.setRowData(this.StockDetails1);
    
  }

  LoadDetails() {
    this.StockDetails1 = [];
    if(this.isWHManager == '1')
    {
      return false;
    }
    if((this.logUserSectionID == "1" || this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38'))
    {

    }
    else{
      return false;
    }
    this.pagetag="Insurance Enhancement Details";
    this.pdf=false;this.pdf1=false;
    this.pdf3=false;
    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID="36"; 
    req.TYPEID = "INSURANCE_ENHANCEMENT_REPORT";
    //req.INPUT_01 = (this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')?this.qualty1.Whname.value:this.workLocationCode;
    this.service.postData(req, "FAFunds36").subscribe(data => {
      this.showloader = false;
      this.istable=true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn=true;
        console.log(data.Details);
        this.StockDetails1 = data.Details;        
        this.gridApi1.setRowData(this.StockDetails1);
        
       
      }
      else
      {
        this.pdfbtn=false;
        //Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi1.setRowData(this.StockDetails1);
        

      }




    },
      error => console.log(error));
      

  }

  // ExportToExcel() {
  //   debugger;
  //   if( this.pagetag=="Insurance Enhancement Details")
  //   {
  //     this.gridApi.exportDataAsCsv();
  //   }
  //   else  if( this.pagetag=="Monthly Daily Valuation Of Stock")
  //   {
  //     this.gridApi2.exportDataAsCsv();
  //   }
  //   else{
      
  //     this.gridApi1.exportDataAsCsv();
  //   }
    
  // }

  ExportToExcel() {
    if( this.pagetag=="Daily Valuation Stock For Insurance")
    {
      this.gridApi.exportDataAsCsv();
    }
    else  if( this.pagetag=="Insurance Enhancement Details")
    {
      this.gridApi1.exportDataAsCsv();
    }
    else if(this.pagetag=="Monthly Daily Valuation Of Stock" || this.pagetag=="Daily Valuation Of Stock"){
      
      this.gridApi2.exportDataAsCsv();
    }
    
  }


  
  LoadWhDetails(val,Type) {

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    if(Type == "1")
    {
      req.INPUT_08 = this.qualty.WHtype.value;
    }
    else if(Type == "2"){
      req.INPUT_08 = this.Dayqualty.WHtype.value;
    }
    else{
      req.INPUT_08 = this.qualty1.WHtype.value;
    }
   
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if(val=="WHTYPE")
        this.WHTypelist = data.Details;
        else
        this.whlist = data.Details;
      }

    },
      error => console.log(error));
    

  }
  LoadWarehouses(val,Type)
  {
    this.qualty.Whname.setValue(null);
    
    this.qualty.month.setValue(null);
    this.qualty.year.setValue(null);
    this.istable=false;
     this.LoadWhDetails(val,Type);
  }


  
  get qualty() { return this.DepositorForm.controls; }
  get Dayqualty() { return this.DayDepositorForm.controls; }
  get qualty1() { return this.DailyForm.controls; }
  
   
  
  pdf1:boolean=false;
  pdf2:boolean=false;
  pdf3:boolean=false;
  Downloadpdf(val) {
    debugger;
    this.showloader = true;
    const req = new InputRequest();

    if (val == '1') {
      req.INPUT_03 = (this.logUserSectionID == "1" || this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? null : this.workLocationCode;

      req.INPUT_01 = this.qualty1.month.value;
      req.INPUT_02 = this.qualty1.year.value;
      //req.INPUT_04 =  this.qualty1.region.value; 
      if (sessionStorage.getItem("logUserrole") == "2" || sessionStorage.getItem("logUserrole") == "33") {
        req.INPUT_04 = this.workLocationCode;
      }
      else {
        req.INPUT_04 = this.qualty1.region.value;
      }
      req.INPUT_05 = this.qualty1.WHtype.value;
      req.TYPEID = "MONTHLY_INSURANCE_STOCK_GET";
      req.DIRECTION_ID = "37";
    }
    else if(val == '2') {
      req.INPUT_01 = (this.logUserSectionID == "1" || this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;
      //req.INPUT_08 = this.qualty.WHtype.value;
      req.DIRECTION_ID = "39";
      req.TYPEID = "INSURANCE_STOCK_VALUATION";
      req.INPUT_09 = this.qualty.month.value;
      req.INPUT_10 = this.qualty.year.value;
      req.INPUT_35 = this.qualty.Type.value;
    }
    else if(val == '3') {
      req.INPUT_01 = (this.logUserSectionID == "1" || this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1' || this.logUserrole == '3' || this.logUserrole == '4' || this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.qualty.Whname.value : this.workLocationCode;
      //req.INPUT_08 = this.qualty.WHtype.value;
      req.DIRECTION_ID = "55";
      req.TYPEID = "INSURANCE_STOCK_VALUATION";
      req.INPUT_02 =  this.datef.format(this.Dayqualty.date.value);
      //req.INPUT_09 = this.qualty.month.value;
      //req.INPUT_10 = this.qualty.year.value;
      req.INPUT_03 = this.Dayqualty.Type.value;
    }
    else if(val == '4')
    {
      req.INPUT_01 = this.datef.format(this.qualty1.date.value);
      req.INPUT_02 = this.datef.format(this.qualty1.todate.value);
      req.INPUT_03 = (this.logUserSectionID == "1" || this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')?null:this.workLocationCode;
      req.INPUT_04 = this.qualty1.region.value;
      req.INPUT_05 = this.qualty1.WHtype.value;
      req.TYPEID = "DAYWISE_INSURANCE_GET";
      req.DIRECTION_ID = "56";
    }


    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        if (val == '1') {
          l.download = "Monthly_Dailystock" + ".pdf";
        }
        else { l.download = "DailyValuationOfStock" + ".pdf"; }
        document.body.appendChild(l);
        l.click();
        document.body.removeChild(l);

        //console.log(data.Details);Base64pdf
        //this.fillPDFData(data.Details[0])
      }
      else
        Swal.fire('warning', data.Reason, 'warning');

    },
      error => console.log(error));


  }

  gen:boolean=false;
  pagetag:any;
  LoadDetailsDailyStock() {
    this.pagetag="";
    this.pagetag="Daily Valuation Stock For Insurance";
    if(this.logUserSectionID == "1" || this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')
    {
      if(!this.qualty.WHtype.value)
      {
        Swal.fire("warning","Select Warehouse Type","warning");
        return false;
      }
      
      if(!this.qualty.Whname.value)
      {
        Swal.fire("warning","Select Warehouse Name","warning");
        return false;
      }
       

    }

    this.StockDetails = [];
    this.gen=false;this.pdf=false;this.pdf1=false;
    this.pdf3=false;
  
    const req = new InputRequest();  
    if(!this.qualty.Type.value)
    {
      Swal.fire('warning', 'PLease Select Type Of Commodity', 'warning');return;
    }
    this.showloader = true;
    req.INPUT_01= (this.logUserSectionID == "1" || this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')?this.qualty.Whname.value:this.workLocationCode;
    //req.INPUT_08 = this.qualty.WHtype.value;
    req.DIRECTION_ID="39";
    req.TYPEID="INSURANCE_STOCK_VALUATION";
    req.INPUT_09 =  this.qualty.month.value;
    req.INPUT_10 =  this.qualty.year.value;
    req.INPUT_35 =  this.qualty.Type.value;
    this.service.postData(req, "Chemical39").subscribe(data => {
      this.showloader = false;
      this.istable=true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn=true;
        console.log(data.Details);
this.pdf=false;
this.pdf1=true;
this.pdf2=false;
this.pdf3=false;
        this.gen=true;
        this.StockDetails = data.Details; 
        this.gridApi.setRowData(this.StockDetails);
        
       
      }
      else
      {
        this.pdfbtn=false;
        //Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(this.StockDetails);
        this.gen=false;
       

      }




    },
      error => console.log(error));
      

  }






  LoadDetailsDailyStockDay() {
    this.pagetag="";
    this.pagetag="Daily Valuation Stock For Insurance";
    if(this.logUserSectionID == "1" || this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')
    {
      if(!this.Dayqualty.WHtype.value)
      {
        Swal.fire("warning","Select Warehouse Type","warning");
        return false;
      }
      
      if(!this.Dayqualty.Whname.value)
      {
        Swal.fire("warning","Select Warehouse Name","warning");
        return false;
      }
       

    }

    this.StockDetailsDay = [];
    this.gen=false;this.pdf=false;this.pdf1=false;
    this.pdf3=false;
  
    const req = new InputRequest();  
    if(!this.Dayqualty.Type.value)
    {
      Swal.fire('warning', 'PLease Select Type Of Commodity', 'warning');return;
    }
    this.showloader = true;
    debugger
    req.INPUT_01= (this.logUserSectionID == "1" || this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')?this.Dayqualty.Whname.value:this.workLocationCode;
    //req.INPUT_08 = this.qualty.WHtype.value;
    req.DIRECTION_ID="55";
    req.TYPEID="INSURANCE_STOCK_VALUATION";
    req.INPUT_02 =  this.datef.format(this.Dayqualty.date.value);
    // req.INPUT_09 =  this.Dayqualty.month.value;
    // req.INPUT_10 =  this.Dayqualty.year.value;
    req.INPUT_03 =  this.Dayqualty.Type.value;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      this.istable=true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn=true;
        console.log(data.Details);
this.pdf=false;
this.pdf1=false;
this.pdf2=true;
this.pdf3=false;
        this.gen=true;
        this.StockDetailsDay = data.Details; 
        this.gridApi.setRowData(this.StockDetailsDay);
        
       
      }
      else
      {
        this.pdfbtn=false;
        //Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(this.StockDetailsDay);
        this.gen=false;
       

      }




    },
      error => console.log(error));
      

  }

  yearlist:any;mothlist:any;
  LoadYears() {  
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'Years';
    req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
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
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.mothlist = data.Details;  
      }  
    },
      error => console.log(error));  
  }  








 






  GenerateDailyValuation(){
    debugger;

 let Clb_Non_Haz =0;let Clb_Haz =0;let Clb_Tot =0;let Tot_Non_Haz =0;let Tot_Haz =0;let Tot_Sum =0;
 


      if(this.StockDetails.length > 0)
      {
      for(var i=0;i<this.StockDetails.length;i++){

          Clb_Non_Haz=Number(Clb_Non_Haz)+Number(this.StockDetails[i].closinG_NHAZ_WEIGHT);
          Clb_Haz=Number(Clb_Haz)+Number(this.StockDetails[i].closinG_HAZ_WEIGHT);
          Clb_Tot=Number(Clb_Tot)+Number(this.StockDetails[i].totaL_WEIGHT);
          Tot_Non_Haz=Number(Tot_Non_Haz)+Number(this.StockDetails[i].closinG_NHAZ_INS_WEIGHT);

          Tot_Haz=Number(Tot_Haz)+Number(this.StockDetails[i].closinG_HAZ_INS_WEIGHT);
          Tot_Sum=Number(Tot_Sum)+Number(this.StockDetails[i].closinG_INS_WEIGHT);

        }
      }
      else{
        Swal.fire('warning', 'No Data Found', 'warning');return false;
      }
  debugger;
      this.showloader = true;
      
      const req = new InputRequest();  
       
      req.DIRECTION_ID="37";
      req.TYPEID="108";
      req.INPUT_01= (this.logUserSectionID == "1" || this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')?this.qualty.Whname.value:this.workLocationCode;
      req.INPUT_02= (this.logUserSectionID == "1" || this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')?this.qualty.WHtype.value:this.logWTypeCode;

     
      req.INPUT_03 =  this.qualty.month.value;
      req.INPUT_04 =  this.qualty.year.value;


      req.INPUT_05 =  Clb_Non_Haz.toFixed(3).toString();
      req.INPUT_06 =  Clb_Haz.toFixed(3).toString();
      req.INPUT_07 =  Clb_Tot.toFixed(3).toString();
      req.INPUT_08 =  Tot_Non_Haz.toFixed(2).toString();
      req.INPUT_09 =  Tot_Haz.toFixed(2).toString();
      req.INPUT_10 =  Tot_Sum.toFixed(2).toString();


debugger;
      req.INPUT_12 = (Number(Number(Clb_Non_Haz.toFixed(3)) / this.StockDetails.length)).toFixed(3).toString();
      req.INPUT_13 = (Number(Number(Clb_Haz.toFixed(3)) / this.StockDetails.length)).toFixed(3).toString();
      req.INPUT_14 = (Number(Number(Clb_Tot.toFixed(3)) / this.StockDetails.length)).toFixed(2).toString();
      req.INPUT_15 = (Number(Number(Tot_Non_Haz.toFixed(3)) / this.StockDetails.length)).toFixed(2).toString();
      req.INPUT_16 = (Number(Number(Tot_Haz.toFixed(3)) / this.StockDetails.length)).toFixed(2).toString();
      req.INPUT_17 = (Number(Number(Tot_Sum.toFixed(3)) / this.StockDetails.length)).toFixed(2).toString();


      req.INPUT_35 =  this.qualty.Type.value;



      this.StockDetails = [];

      this.service.postData(req, "SFSP37").subscribe(data => {
        debugger
        this.showloader = false;
        this.istable=true;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          debugger
          let result = data.Details[0];
            if (result.rtN_ID === 1) { 
              Swal.fire('success', "Daily Valuation Of Stock For Insurance is Generated Successfully !!!", 'success');
            }
            else {
              Swal.fire('warning', result.statuS_TEXT, 'warning');
            }
        }
        else
        {
          this.pdfbtn=false;
          Swal.fire('warning', 'Generation Failed', 'warning');
  
        }
  
  
  
  
      },
        error => console.log(error));
        
  
    
  }  

  pdf:boolean=false;

  LoadDateMonth()
  {
    debugger;
    if(this.qualty1.Type.value == "date")
    {
      this.LoadDaySumDetails()
    }
    else if(this.qualty1.Type.value == "month"){
      this.LoadDailySumDetails()
    }
  }

  LoadDaySumDetails()
  {
    debugger;
    this.pagetag="";
    this.DailyStockIns=[];
    this.pdf=false;this.pdf1=false;this.pdf2=false;
    this.pagetag="Daily Valuation Of Stock";
    this.showloader=true;
    const req = new InputRequest();  

    req.INPUT_01 = this.datef.format(this.qualty1.date.value);
    req.INPUT_02 = this.datef.format(this.qualty1.todate.value);
    req.INPUT_03 = (this.logUserSectionID == "1" || this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')?null:this.workLocationCode;
    req.INPUT_04 = this.qualty1.region.value;
    req.INPUT_05 = this.qualty1.WHtype.value;
    req.TYPEID = "DAYWISE_INSURANCE_GET";
    req.DIRECTION_ID = "56";
   
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.istable=true;
        this.pdfbtn=true;
        this.pdf=false;this.pdf1=false;
        this.pdf2=false;
        this.pdf3=true;
        this.DailyStockIns = data.Details;
        this.gridApi2.setRowData(this.DailyStockIns);
      }
      else{
        this.istable=false;
        this.pdf=false;this.pdf1=false;
        this.pdf2=false;
        this.pdf3=true;
        Swal.fire('warning', 'No Records Found', 'warning');return false;
      }


    },
      error => console.log(error));
     
    
  }

  LoadDailySumDetails()
  {
    debugger;
    this.pagetag="";
    this.DailyStockIns=[];
    this.pdf=false;this.pdf1=false;
    this.pdf3=false;
    this.pagetag="Monthly Daily Valuation Of Stock";
   this.showloader=true;
    const req = new InputRequest();  
    req.INPUT_03= (this.logUserSectionID == "1" || this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')?null:this.workLocationCode;
    if(sessionStorage.getItem("logUserrole") == "2" || sessionStorage.getItem("logUserrole") == "33")
    {
      req.INPUT_04=this.workLocationCode;
    }
    else{
      if(this.logUserSectionID == "1" || this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')
      {
        if(this.qualty1.region.value == null || this.qualty1.region.value == "")
        {
          Swal.fire("Please select region");
          this.showloader=false;
          return;
        }
        req.INPUT_04 =  this.qualty1.region.value;
      }
    }
    if(this.logUserSectionID == "1" || this.logUserAdmin == "1"||  this.logUserrole == '33'  || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')
    {
      if(this.logUserworkLocationtype != "Regional")
      {
        if(this.qualty1.WHtype.value == null || this.qualty1.WHtype.value == "")
        {
          Swal.fire("Please select warehouse type");
          this.showloader=false;
          return;
        }
      }
    }
    req.INPUT_05=this.qualty1.WHtype.value;
    req.INPUT_01 =  this.qualty1.month.value;
    req.INPUT_02 =  this.qualty1.year.value;
   req.TYPEID="MONTHLY_INSURANCE_STOCK_GET";
   req.DIRECTION_ID="37";
   
    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.istable=true;
        this.pdfbtn=true;
        this.pdf=true;this.pdf1=false;
        this.pdf3=false;
        this.DailyStockIns = data.Details;
        this.gridApi2.setRowData(this.DailyStockIns);
      }
      else{
        this.istable=false;
        this.pdf=false;this.pdf1=false;
        this.pdf3=false;
        this.pdfbtn=false;
        Swal.fire('warning', 'No Records Found', 'warning');return false;
      }


    },
      error => console.log(error));
     
    
  }

  TypeChange()
  {
    this.gen=false;
  }
  Regiontypes:any[];
  
  getregionlist() {
    //this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = "REGIONAL";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Regiontypes = data.Details;
      }
      else {        
       // this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
  }


  
@ViewChild('DateWiseModal') public DateWiseModal: ModalDirective;

  DateWiseStockPositionReport()
  {
    this.DateWiseModal.show();
  }

  monthdate:boolean = true;
  MonthTypeChange()
  {
    if(this.qualty1.Type.value == 'date')
    {
      this.monthdate = false;
    }
    else if(this.qualty1.Type.value == 'month')
    {
      this.monthdate = true;
    }
  }
  clear()
  {
    this.monthdate = true;
  }

  minDate: string;
    getCurrentDate(): Date {
        return new Date();
    }

}