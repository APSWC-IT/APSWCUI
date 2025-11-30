import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { HttpEventType } from '@angular/common/http';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-asset-registration',
  templateUrl: './asset-registration.component.html',
  styleUrls: ['./asset-registration.component.css']
})
export class AssetRegistrationComponent implements OnInit {

 
  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");  
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");

  NgbDateStruct: any;
  gridApi: any;
  gridApi1: any;
  gridColumnApi: any;
  gridColumnApi1: any;
  frameworkComponents: any;
  public components;
  public components1;
  public defaultColDef;
  public defaultColDef1;
  public icons;
  AssetDetails: any[];
  AssetDetails1: any[];
  showloader: boolean = false;
  AssetForm: FormGroup;
  AsstForwordForm:FormGroup;
  DepForm:FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;
  isdiv: boolean = false;
  isAprvbtn:boolean=false;
  ro:boolean=true;
  farmerlist: any[];
  cmdtylist: any[];
  mothlist: any[];
  yearlist: any[];
  WHTypelist: any[];
  whlist: any[];
  pdfbtn: boolean = false;
  Remarks:any;
  radname:any;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('AssetModal') public AssetModal: ModalDirective;  
  @ViewChild('editModal') public editModal: ModalDirective;

  get asset() { return this.AssetForm.controls } 
  get assetF() { return this.AsstForwordForm.controls }
  
 
  get qualty() { return this.DepForm.controls; }
  get s() { return this.qualty.stackings as FormArray; }
  
  columnDefs1 = [
    //{ headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME' },
    { headerName: 'S.No',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    {
      headerName: 'Center', width: 100, field: 'warehousE_NAME',  onCellClicked: this.makeCellClicked.bind(this,'WF'),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      }
    },
    { headerName: 'Region', width: 80, field: 'region' }, 
    { headerName: 'RM Status', width: 80, field: 'rM_STATUS' }, 
    { headerName: 'GM Status', width: 80, field: 'gM_STATUS' }, 
    { headerName: 'Month', width: 80, field: 'month' }, 
    { headerName: 'Year', width: 70, field: 'year' }, 
    

    { headerName: 'Capacity Reserved (MTs)', width: 100, field: 'totaL_RESERVATION' },
    { headerName: 'Highest Stock Position', width: 100, field: 'highesT_STOCK_POSITION' },
    { headerName: 'Rate / MT', width: 100, field: 'rate' },
    { headerName: 'Amount to be recovered', width: 100, field: 'amounT_RECOVERED'},
    { headerName: 'Chemical Supplied By Investor/APSWC', width: 100, field: 'chemicaL_SUPPLIED_BY' },
    { headerName: 'Bill & Test Reports Submitted / Not Submitted', width: 200},
    { headerName: 'P&M Deduction', width: 100, field: 'pM_DEDUCTION' },
    {
      headerName: 'Chemical Report', width: 100, field: 'download',  onCellClicked: this.makeCellClicked.bind(this,'A1'),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "Download ", headerTooltip: "Download"
    },
    {
      headerName: 'Attendance Sheet', width: 100, field: 'download',onCellClicked: this.makeCellClicked.bind(this,'C1'),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "Download ", headerTooltip: "Download"
    },
    {
      headerName: 'Download', width: 100, field: 'download',onCellClicked: this.makeCellClicked.bind(this,'DN'),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "Download ", headerTooltip: "Download"
    },
    //{ headerName: 'Warehouse Id', width: 200, field: 'warehousE_ID' },
    //{ headerName: 'Total Capacity', width: 200, field: 'totaL_CAPACITY' },
    //{ headerName: 'Year', width: 200, field: 'year' },
    //{ headerName: 'Attendance Sheet', width: 300, field: 'attendancE_SHEET_PATH' },
    //{ headerName: 'Chemical Report', width: 200, field: 'chemicaL_SHEET_PATH' },
    
  ];

  columnDefs = [
    { headerName: 'Sl.No',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME' },
    { headerName: 'RM Status', width: 80, field: 'rM_STATUS' }, 
    { headerName: 'GM Status', width: 80, field: 'gM_STATUS' }, 
    { headerName: 'Name of the Item', width: 200, field: 'iteM_NAME' },
    { headerName: 'To be Supplied as per Norms', width: 80, field: 'tO_SUPPLIED_NORMS' },
    { headerName: 'Supplied', width: 80, field: 'supplied' },
    { headerName: 'Shortfail if Any', width: 80, field: 'shorT_FALL' },   
    { headerName: 'Unserviceble', width: 80, field: 'unserviceable' },
    { headerName: 'Amount to be Recovered', width: 80, field: 'recovereD_AMOUNT' }, 
    // {
    //   headerName: 'Attendance Sheet', width: 100, field: 'downloaD_A',  onCellClicked: this.makeCellClicked.bind(this,'A'),
    //   cellRenderer: function (params) {
    //     return '<u style="color:blue">' + params.value + '</u>';
    //   },
    //   tooltipField: "Download ", headerTooltip: "Download"
    // },
    // {
    //   headerName: 'Chemical Report', width: 100, field: 'downloaD_C',onCellClicked: this.makeCellClicked.bind(this,'C'),
    //   cellRenderer: function (params) {
    //     return '<u style="color:blue">' + params.value + '</u>';
    //   },
    //   tooltipField: "Download ", headerTooltip: "Download"
    // },

    { headerName: 'Remarks', width: 100, field: 'remarks' }, 
        
   
  ];

  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    
    private sanitizer: DomSanitizer,
    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter, 
    ) 
   {
    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
    }

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };
    this.components1 = {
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
    this.defaultColDef1 = {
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
  }
  
  ngOnInit(): void  {
   // let now: Date = new Date();
    //this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.AssetForm = this.formBuilder.group({    
      RMStatus: [null], 
      GMStatus: [null],
      year: [null], 
      month: [null],
      region: [null],
      
      Whname:[null], 
      WHtype:[null],
    });  

    this.AsstForwordForm = this.formBuilder.group({ 
    srWorkLocType:  [null, Validators.required],
    srSectionName: [null, Validators.required],
    srDesigName:  [null, Validators.required],
    srOffName:  [null, Validators.required],
    }); 

    this.DepForm = this.formBuilder.group({
      Reservation: [null, Validators.required],
      Capacity: [null, Validators.required],
      month: [null, Validators.required],
      year: [null, Validators.required],
      HSP: ['', Validators.required],
      CSB: [null, Validators.required],
      OutDocA: [null],
      OutDoc: [null],
      stackings: new FormArray([
        this.formBuilder.group({
          ItemName: [null, Validators.required],
          ItemID: [null, Validators.required],
          AsPerSupplyNorms: ['', Validators.required],
          Supply: [null, Validators.required],
          ShortFall: ['', Validators.required],

          Unserviceble: [''],
          Amount: [''],
          Remarks: [''], 
          rate: ['', Validators.required],

          
        })
      ])
    });

   
    this.LoadMonths();  
    this.LoadYears();
    //this.LoadLocationTypes() ;
    this.getregionlist();

    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');
      // this.LoadWhDetails1('WHTYPE');
    }
    else {
      this.isdiv = false;
     // this.LoadDetails();
      // this.LoadDetails1();
    }


    if(this.logUserrole == '38' || this.logUserrole == '1' || this.logUserrole == '2' || this.logUserrole == '33')
    {
      this.AprRejDiv=true;
    }
    else{
      this.AprRejDiv=false;
    }

  }
  

  LoadWhDetails(val) {  
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_08 = this.asset.WHtype.value;
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if (val == "WHTYPE")
        {
          this.WHTypelist = data.Details;
          this.asset.WHtype.setValue('4');
          this.LoadWarehouses('Warehouses');
          
        }
        else
          this.whlist = data.Details;
      }  
    },
      error => console.log(error));  
  }
  LoadWhDetails1(val) {  
    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "40";
    req.TYPEID = "PM_GET";
    req.INPUT_01 = this.asset.Whname.value;
    req.INPUT_02 = this.asset.month.value;
    req.INPUT_03 = this.asset.year.value;
    req.INPUT_08 = this.asset.WHtype.value;
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if (val == "WHTYPE")
        {
          this.WHTypelist = data.Details;
          this.asset.WHtype.setValue('4');
          this.LoadWarehouses1('Warehouses');
          
        }
        else
          this.whlist = data.Details;
      }  
    },
      error => console.log(error));  
  }

  LoadWarehouses(val) {
    this.asset.Whname.setValue(null);    
    this.istable = false;
    this.LoadWhDetails(val);
  }
  
  LoadWarehouses1(val) {
    this.asset.Whname.setValue(null);    
    this.istable = false;
    this.LoadWhDetails1(val);
  }

    BindData(params) {
      this.gridApi = params.api;
      this.gridColumnApi = params.columnApi;      
      params.api.setRowData(this.AssetDetails);  
    }

    BindData1(params) {
      this.gridApi1 = params.api;
      this.gridColumnApi1 = params.columnApi1;      
      params.api.setRowData(this.AssetDetails1);  
    }
  
    LoadDetails() {
      debugger;
      this.isAprvbtn=true;
      //*ngIf="isAprvbtn"

      this.istable = true;
      this.showloader = true;
      this.AssetDetails = [];
      const req = new InputRequest(); 
          
      req.INPUT_01 = ( this.logUserrole == '33' || this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.asset.Whname.value : this.workLocationCode;
      req.INPUT_02 = this.asset.month.value; 
      req.INPUT_03 = this.asset.year.value; 
      req.DIRECTION_ID="37";
      req.TYPEID="PM_BILLS_GET";
  
      this.service.postData(req, "SFSP37").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.pdfbtn = true;
          this.AssetDetails = data.Details;
          this.gridApi.setRowData(this.AssetDetails);
          this.isAprvbtn=true; 
        }
        else {
          this.pdfbtn = false;          
          this.gridApi.setRowData([]);
          this.isAprvbtn=false;
        }  
      },
        error => console.log(error));   
    }

    LoadDetails1() {
      this.isAprvbtn=true;
      //*ngIf="isAprvbtn"

      this.istable = true;
      this.showloader = true;
      this.AssetDetails1 = [];
      const req = new InputRequest(); 
          
      req.INPUT_01 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.asset.region.value : this.workLocationCode;
      req.INPUT_02 = this.asset.month.value; 
      req.INPUT_03 = this.asset.year.value; 
      req.INPUT_04 = this.asset.RMStatus.value; 
      req.INPUT_05 = this.asset.GMStatus.value; 
      
      req.DIRECTION_ID="40";
      req.TYPEID="PM_GET";
  
      this.service.postData(req, "CashReceipt40").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.pdfbtn = true;
          this.AssetDetails1 = data.Details;
          this.gridApi1.setRowData(this.AssetDetails1);
          this.isAprvbtn=true; 
        }
        else {
          this.pdfbtn = false;          
          this.gridApi1.setRowData([]);
          this.isAprvbtn=false;
        }  
      },
        error => console.log(error));   
    }
  
    ExportToExcel() {
      this.gridApi.exportDataAsCsv();
      //this.gridApi.exportDataAsExcel();
    }  

    ExportToExcel1() {
      this.gridApi1.exportDataAsCsv();
      //this.gridApi.exportDataAsExcel();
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
    
  
    GetAssetDetails() {  
      this.isSubmit = true;    
      
      if (this.AssetForm.invalid) {
        return false;
      } 
      //this.LoadDetails(); 
      this.LoadDetails1();
    }
    Downloadpdf1()
    {

    }
  
    Downloadpdf() {  
      this.AssetDetails = [];
      const req = new InputRequest(); 
      req.INPUT_01 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') ? this.asset.Whname.value : this.workLocationCode;
      req.INPUT_02 = this.asset.month.value; 
      req.INPUT_03 = this.asset.year.value; 
      req.DIRECTION_ID="40";
      req.TYPEID="PM_GET";
      this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
        this.showloader = false;
        if (data.Status == "Success") {
          var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
          var l = document.createElement('a');
          l.href = window.URL.createObjectURL(b);
          l.download = "P&MCheckList" + ".pdf";
          document.body.appendChild(l);
          l.click();
          document.body.removeChild(l);
        }
        else
        
          Swal.fire('warning', data.Reason, 'warning');  
      },
        error => console.log(error)); 
        
    }



  //Downloadpdfpop() {  
  //    this.AssetDetails = [];
  //    const req = new InputRequest(); 
  //    req.INPUT_01 = this.asset.Whname.value;
  //    req.INPUT_02 = this.asset.month.value;
  //    req.INPUT_03 = this.asset.year.value; 
  //    req.DIRECTION_ID="37";
  //    req.TYPEID="PM_BILLS_GET";
  //    this.service.postData(req, "DepartmentReports").subscribe(data => {
  //    this.showloader = false;
  //    if (data.Status == "Success") {
  //      var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
  //      var l = document.createElement('a');
  //      l.href = window.URL.createObjectURL(b);
  //      l.download = "P&MCheckList" + ".pdf";
  //      document.body.appendChild(l);
  //      l.click();
  //      document.body.removeChild(l);
  //    }
  //    else
  //      Swal.fire('warning', data.Reason, 'warning');  
  //  },
  //    error => console.log(error)); 
  //}

    
  worklocations: any;
  LoadLocationTypes() {
    this.service.getData("GetWorkLocations").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.worklocations = data.Details;
      }
    },
      error => console.log(error));
  }

  LocationChange(gtval) 
  {   
    this.LoadSections(gtval);
  }
  
  sections: [];
  LoadSections(diff) {
    const req = new InputRequest();  
    if (diff == "send") 
    {
      this.sections=[];
      this.Offersli=[];
      this.Designationlist=[];     
     // req.INPUT_01 = this.sendApprovalform.controls.sdWorkLocType.value;
    }
    else {
      this.sections=[];
      this.Offersli=[];
      this.Designationlist=[];
      this.assetF.srSectionName.setValue('');
      this.assetF.srDesigName.setValue('');
      this.assetF.srOffName.setValue('');
      req.INPUT_01 = this.assetF.srWorkLocType.value;

    }
    this.service.postData(req, "Getregionsections").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.sections = data.Details;
      }
    },
      error => console.log(error));
  }

  
  Designationlist: [];
  sectionchange(secval) {
    if (secval == "Approve") {
      this.Designationlist = [];
      this.Offersli=[];
      this.assetF.srDesigName.setValue('');
      this.assetF.srOffName.setValue('');
      this.getdesignations(secval);

    }
    /*else {
      this.Designationlist = [];
      this.Offersli=[];
      this.sendApprovalform.controls.sdDesigName.setValue('');
      this.sendApprovalform.controls.sdOffName.setValue('');
      this.getdesignations(secval);
    }*/
  }

  getdesignations(desigval) {
    const req = new InputRequest();  
    req.TYPEID = "DD_OFFICER_NAME";
    req.USER_NAME = this.logUserName;
    this.showloader = true;
    if (desigval == 'Approve') {
      req.INPUT_01 = this.assetF.srWorkLocType.value;
      req.INPUT_02 = this.assetF.srSectionName.value;
    }
   /* else {
      req.INPUT_01 = this.sendApprovalform.controls.sdWorkLocType.value;
      req.INPUT_02 = this.sendApprovalform.controls.sdSectionName.value;
    }*/

    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.Designationlist = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.Designationlist = [];
      }
    },
      error => console.log(error));

  }

  desgchange(nameval) {
    this.loadofficers(nameval);
  }

  
  Offersli: any;
  loadofficers(offval) {
    const req = new InputRequest();

    /*if (offval == 'send') {
      this.Offersli = [];
      this.sendApprovalform.controls.sdOffName.setValue('');
      this.showloader = true;

      req.TYPEID = "DD_DESIGNATION";
      req.INPUT_01 = this.sendApprovalform.controls.sdDesigName.value;
      req.INPUT_02 = this.sendApprovalform.controls.sdSectionName.value;
      req.INPUT_03 = this.sendApprovalform.controls.sdWorkLocType.value;
      req.USER_NAME = this.loguser;
    }
    else {}*/

      this.Offersli = [];
      this.assetF.srOffName.setValue('');
      this.showloader = true;
      req.TYPEID = "DD_DESIGNATION";
      req.INPUT_01 = this.assetF.srDesigName.value;
      req.INPUT_02 = this.assetF.srSectionName.value;
      req.INPUT_03 = this.assetF.srWorkLocType.value;
      req.USER_NAME = this.logUserName;
    

    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Offersli = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.Offersli = null;
      }
    },
      error => console.log(error));
  }


    ForwardSubmit()
    {
      this.isSubmit=true;
      if (this.AsstForwordForm.invalid) {
        return false;
      } 
      const req = new InputRequest();
  
        this.Offersli = [];
        this.assetF.srOffName.setValue('');
        this.showloader = true;
        req.TYPEID = "DD_DESIGNATION";
        req.INPUT_01 = this.assetF.srDesigName.value;
        req.INPUT_02 = this.assetF.srSectionName.value;
        req.INPUT_03 = this.assetF.srWorkLocType.value;
        req.USER_NAME = this.logUserName;
      
  
      this.service.postData(req, "GetFamilynames").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.Offersli = data.Details;
        }
        else {
          this.showloader = false;
          Swal.fire("info", data.StatusMessage, "info");
          this.Offersli = null;
        }
      },
        error => console.log(error));
    }

    AssetModalClose()
    {
      this.AssetModal.hide();
    }

    Approve()
    {
      this.AssetModal.show();
    }

 

    CapacityList:any[];
    CapacityMasterGet()
    {
      this.CapacityList = [];
      this.showloader = true;
      const req = new InputRequest();  
      req.TYPEID = "P_M_CAPACITY_RANGE_GET";
      req.DIRECTION_ID="37"
      
      this.service.postData(req, "DepartmentReports").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.CapacityList = data.Details;
          
  
          this.showloader = false;
        }
        else {
                  this.CapacityList = [];
          this.showloader = false;
          
        }
  
  
      },
        error => console.log(error));
    }
    LoadYears() {  
      this.showloader = true;
      const req = new InputRequest();  
      req.INPUT_01 = 'Years';
     
  
      this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.yearlist = data.Details;  
        }  
      },
        error => console.log(error)); 
    }

    LoadSupplyNorm()
    {
      this.DepForm.reset();
      this.s.reset();
      this.s.clear();
      
      this.CapacityMasterGet();
      
    
     
     
    }
    normslist:any[];
    PMClick()
    {
      this.showloader = true;
      this.normslist=[];
      
      this.s.reset();
      this.s.clear();
      const req = new InputRequest();  
      req.TYPEID = "PM_NORMS_GET";
      req.DIRECTION_ID="37";
      req.INPUT_01=this.qualty.Reservation.value.split(':')[0];
      this.service.postData(req, "SFSP37").subscribe(data => {
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.normslist = data.Details;
          this.showloader = false;
          this.PMSNormClick();
        }
        else {
          this.showloader = false;
          
          Swal.fire("info", data.StatusMessage, "info");
        }
  
      },
        error => console.log(error));
    }
    PMSNormClick()
    {
      if(this.normslist.length > 0)
      {
      for (let i = 0; i < this.normslist.length; i++) {
        this.s.push(this.formBuilder.group({
         

          ItemName: [null, Validators.required],
          ItemID: [null, Validators.required],
          AsPerSupplyNorms: ['', Validators.required],
          Supply: [null, Validators.required],
          ShortFall: ['', Validators.required],
          Unserviceble: [''],
          Amount: ['', Validators.required],
          Remarks: [''], 
          rate: ['', Validators.required],
    
        }));
        this.s.controls[i].patchValue({
    
          ItemName: this.normslist[i].iteM_NAME,
          ItemID: this.normslist[i].pM_NORMS_ID,
          AsPerSupplyNorms: this.normslist[i].supplY_PER_NORMS,
          rate: this.normslist[i].pM_RATE,
  
          
    
   
        });
      }
    }
      
    }

    SaveWarehouseNorms(){
      if(sessionStorage.getItem("logWTypeCode") != "4")
      {
        Swal.fire("info", "Does Not Have Permission for your Location", "info");return false;
      }
      if(!this.UploadDocPathA)
      {
        Swal.fire("info", "Please Upload Document", "info");return false;
      }

      if(!this.UploadDocPath)
      {
        Swal.fire("info", "Please Upload Document", "info");return false;
      }


      let itemlist: string[] = [];
      let supNormlist: string[] = [];
      let Supplylist: string[] = [];
      let ShortFalllist: string[] = [];
      let Unservicelist: string[] = [];
      let Amountlist: string[] = [];
      let Remarkslist: string[] = [];
      if (this.DepForm.invalid) {
        return false;
      } 
   
      for (let i = 0; i < this.s.length; i++) {
        
        itemlist.push(this.s.value[i].ItemID);
        supNormlist.push(this.s.value[i].AsPerSupplyNorms); 
        Supplylist.push(this.s.value[i].Supply);
        ShortFalllist.push(this.s.value[i].ShortFall); 
        Unservicelist.push(this.s.value[i].Unserviceble);
        Amountlist.push(this.s.value[i].Amount); 
        Remarkslist.push(this.s.value[i].Remarks); 
      }
      this.showloader = true;
      const req = new InputRequest();
      req.TYPEID="107";
      req.DIRECTION_ID="37";
    req.INPUT_01=itemlist.join(',');
    req.INPUT_02=supNormlist.join(',');
    req.INPUT_03=Supplylist.join(',');
    req.INPUT_04=ShortFalllist.join(',');
    req.INPUT_05=Unservicelist.join(',');
    req.INPUT_06=Amountlist.join(',');
    req.INPUT_07=Remarkslist.join(',');
req.INPUT_08=this.workLocationCode;
   
    req.INPUT_09=this.qualty.month.value;
    req.INPUT_10=this.qualty.year.value;
    req.INPUT_11=this.qualty.Capacity.value;
    req.INPUT_12=this.qualty.Reservation.value.split(':')[0];
    req.INPUT_13=this.UploadDocPathA;
    req.INPUT_14=this.UploadDocPath;


    req.INPUT_15=this.qualty.HSP.value;
    req.INPUT_16=this.qualty.CSB.value;
      this.service.postData(req, "SFSP37").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          let result = data.Details[0];
          if (result.rtN_ID === 1) {
   
            Swal.fire('success', "Records Inserted Successfully", 'success');
            this.reloadCurrentRoute();
          }
          else {
            Swal.fire('warning', result.statuS_TEXT, 'warning');
          }
  
        }
        else
          Swal.fire('warning', data.StatusMessage, 'warning');
      },
        error => console.log(error));
    }
    SupplyChange(i)
    {
      this.s.controls[i].patchValue({ 
        ShortFall: (  Number(this.s.value[i].AsPerSupplyNorms)  - Number(this.s.value[i].Supply))
      });
      if(Number(this.s.value[i].ShortFall) > 0)
      {
        this.s.controls[i].patchValue({ 
          Amount: ( Number(this.s.value[i].rate) * Number(this.s.value[i].ShortFall))
        });
      }
      else{
        this.s.controls[i].patchValue({ 
          Amount: 0,
        });
      }
   
    }

    reloadCurrentRoute() {
      let currentUrl = this.router.url;
      this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
        this.router.navigate([currentUrl]);
      });
    }


    
  seldocpath: any;
  seldoctype: any;
  seldoccat: any;
  preview: any;

  messageA: any;
  UploadDocTypeA: any;
  seldocpathA: any;
  seldoctypeA: any;
  UploadDocPathA: any;
  message:any;
  UploadDocType:any;
  UploadDocPath:any;
  progressA:any;
  progress:any;
 
  uploadFileM(event, Type) {
    if(Type=="A")
    {this.progressA = 0;
      
    this.messageA = "";
    this.UploadDocTypeA = "";
    this.seldocpathA = "";

    this.UploadDocPathA = "";

    }else{

      this.message = "";
      this.UploadDocType = "";
      this.seldocpath = "";
      this.seldoctype = "";
      this.UploadDocPath = "";
      
      this.progress = 0;
    }


    if (event.target.files && event.target.files[0]) {
      let filetype = event.target.files[0].type;
      let filesize = event.target.files[0].size;
      let doctype = "";
      if (event.target.files.length === 0) {
        return false;
      }
      if (filetype != 'application/pdf' && filetype != 'application/PDF') {
        Swal.fire('info', 'Please upload pdf files only', 'info');
        return false;
      }

      this.seldoccat = filetype;
      if (filetype == 'image/jpeg' || filetype == 'image/png')
      {
        if(Type=="A")
        {
          this.seldoctypeA = 'IMAGE';
        }else this.seldoctype = 'IMAGE';
       
      }
      else
      {
        if(Type=="A")
        {
          this.seldoctypeA = 'PDF';
        }else   this.seldoctype = 'PDF';
       }

      if (filesize > 2615705) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        return false;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat);
          const blobUrl = URL.createObjectURL(blob);
          if (Type == "A") {
            this.seldocpathA = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          } else
            this.seldocpath = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        }
        else {
          this.seldocpath = reader.result as string;
          this.preview = this.seldocpath;
        }

      }
      reader.readAsDataURL(<File>event.target.files[0])

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();


      formData.append('file', fileToUpload, fileToUpload.name);

      formData.append('regid', "PMCHECKLIST");
      formData.append('category', "PMCHECKLIST");
      formData.append('pagename', "PMCHECKLIST");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldocpath = '';
            // this.progressbar = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
            if (event.type === HttpEventType.UploadProgress) {
              if (Type == "A") { this.progressA = Math.round(100 * event.loaded / event.total); } else { this.progress = Math.round(100 * event.loaded / event.total); }

            }

            else if (event.type === HttpEventType.Response) {


              if (Type == "A") {
                this.messageA = 'Upload success.';
                this.UploadDocTypeA = this.seldoctype;

                this.uploadFinished(event.body, Type);
              } else {
                this.message = 'Upload success.';
                this.UploadDocType = this.seldoctype;

                this.uploadFinished(event.body, Type);
              }



            }

          }

        });
    }
  }
  public uploadFinished = (event, Type) => {
    if (Type == "A") {
      this.UploadDocPathA = event.fullPath;
    } else
      this.UploadDocPath = event.fullPath;
  }


  
  makeCellClicked(Type,event) {
    if(event.node.data.rM_STATUS == 'APPROVE' && event.node.data.gM_STATUS == 'APPROVE')
    {
      this.AprRejDiv=false;
    }
    if(event.node.data.rM_STATUS == 'REJECT')
    {
      this.AprRejDiv=false;
    }
    


    if(Type == "A")
    {
      if (event.node.data.a_DOCUMENT != null || event.node.data.a_DOCUMENT != '') { 
        this.decryptFile2(event.node.data.a_DOCUMENT,"Attendance")
  
      }
      else{
        Swal.fire('warning', "Document Not Available", 'warning');
      }
    }
    else if(Type == "C"){
      if (event.node.data.c_DOCUMENT != null || event.node.data.c_DOCUMENT != '') { 
        this.decryptFile2(event.node.data.c_DOCUMENT,"Chemical")
  
      }
      else{
        Swal.fire('warning', "Document Not Available", 'warning');
      }
    }
    else if(Type == "A1")
    {
      if (event.node.data.attendancE_SHEET_PATH != null || event.node.data.attendancE_SHEET_PATH != '') { 
        this.decryptFile2(event.node.data.attendancE_SHEET_PATH,"Attendance")
  
      }
      else{
        Swal.fire('warning', "Document Not Available", 'warning');
      }
    }
    else if(Type == "C1"){
      if (event.node.data.chemicaL_SHEET_PATH != null || event.node.data.chemicaL_SHEET_PATH != '') { 
        this.decryptFile2(event.node.data.chemicaL_SHEET_PATH,"Chemical")
  
      }
      else{
        Swal.fire('warning', "Document Not Available", 'warning');
      }
    }
    else if(Type == "WF"){
      this.isAprvbtn=true;
      //*ngIf="isAprvbtn"

      this.istable = true;
      this.showloader = true;
      this.AssetDetails = [];
      const req = new InputRequest(); 
        
      //this.asset.month.patchValue(event.node.data.month);
      //this.asset.year.patchValue(event.node.data.year);
      //this.asset.warehousE_ID.patchValue(event.node.data.warehousE_ID);
      req.INPUT_01 = event.node.data.warehousE_ID;
      req.INPUT_02 = event.node.data.montH_ID;
      req.INPUT_03 = event.node.data.year; 
      req.INPUT_04 = event.node.data.pM_BILLS_SEQ_ID; 
      req.INPUT_05 = event.node.data.rM_STATUS; 
      req.INPUT_06 = event.node.data.gM_STATUS; 
      
      req.DIRECTION_ID="37";
      req.TYPEID="PM_BILLS_GET";
  
      this.service.postData(req, "SFSP37").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.pdfbtn = true;
          this.AssetDetails = data.Details;
          this.gridApi.setRowData(this.AssetDetails);
          this.isAprvbtn=true; 
        }
        else {
          this.pdfbtn = false;          
          this.gridApi.setRowData([]);
          this.isAprvbtn=false;
        }  
      },
        error => console.log(error));   
      this.editModal.show();
    }
    else if(Type == "DN"){
      this.AssetDetails = [];
      const req = new InputRequest(); 
      req.INPUT_01 = event.node.data.warehousE_ID;
      req.INPUT_02 = event.node.data.montH_ID;
      req.INPUT_03 = event.node.data.year; 
      req.INPUT_04 = event.node.data.pM_BILLS_SEQ_ID; 
      req.INPUT_05 = event.node.data.rM_STATUS; 
      req.INPUT_06 = event.node.data.gM_STATUS; 
      req.DIRECTION_ID="37";
      req.TYPEID="PM_BILLS_GET";
      this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
        this.showloader = false;
        if (data.Status == "Success") {
          var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
          var l = document.createElement('a');
          l.href = window.URL.createObjectURL(b);
          l.download = "P&MCheckList" + ".pdf";
          document.body.appendChild(l);
          l.click();
          document.body.removeChild(l);
        }
        else 
          Swal.fire('warning', data.Reason, 'warning');  
      },
        error => console.log(error)); 
     }
  }


  
decryptFile2(filepath, Doctype) {
  if (filepath) {
    this.service.decryptFile(filepath, "DecryptFile")
      .subscribe(data => {

        
          let blob: any;
          console.log(data.docBase64);
 
          this.downloadPdf(data.docBase64, Doctype);
  
          this.showloader = false;
        

      },
        error => {
          console.log(error);
        
          

        });
  }
  else
     {}
}
downloadPdf(base64String, fileName) {

  const source = base64String; 
  const link = document.createElement("a");
  link.href = source;
  link.download = `${fileName}.pdf`
  link.click();
}

reqapp(val) {
  if (val == '1') {
    this.radname = "1";
    
    
  }
  if (val == '2') {
    this.radname = "2";
   
  }
}
RMFATAG:any;
ApproveReject()
{
  debugger;
  const req = new InputRequest();
    req.TYPEID="302";
    req.DIRECTION_ID="46";

    this.RMFATAG="";
    if (sessionStorage.getItem("logUserworkLocationtype") == "Regional") 
   {
     if(sessionStorage.getItem('logUserrole') !=  "33" && sessionStorage.getItem('logUserrole') !=  "2")
     {
       Swal.fire('warning', 'You Does not have permission to Approve/Reject', 'warning'); return;
     }
     if(this.AssetDetails[0].rM_STATUS != 'PENDING')
     {
       Swal.fire('warning', 'Regional manager Approve/Reject status was already updated', 'warning'); return;
     }
     this.RMFATAG="RM";
     
   }
   else if(sessionStorage.getItem("logUserworkLocationtype") == "Head Office" && sessionStorage.getItem("logUserSectionID") == '5')
   {
     if(this.AssetDetails[0].rM_STATUS == 'PENDING')
     {
       Swal.fire('warning', 'RM Approve/Reject Status is Pending', 'warning'); return;
     }
     if(this.AssetDetails[0].gM_STATUS != 'PENDING')
     {
       Swal.fire('warning', 'Regional manager Approve/Reject status was already updated', 'warning'); return;
     }
     this.RMFATAG="MQ";
   }
   else{
     Swal.fire('warning', 'You Does not have permission to Approve/Reject', 'warning'); return;
   }
   if(this.radname == '2')
   {
    if(this.Remarks)
    {
      Swal.fire('warning', 'Please enter Remarks', 'warning'); return;
    }

   } 
      req.INPUT_01=this.logUserName;
      req.INPUT_02=this.radname;
      req.INPUT_03=this.Remarks;
      req.INPUT_04=  this.AssetDetails[0].warehousE_ID;//(this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.asset.Whname.value : this.workLocationCode;
     
      req.INPUT_05=this.RMFATAG;
      req.INPUT_06=this.AssetDetails[0].month;
      req.INPUT_07=this.AssetDetails[0].year;

      req.INPUT_08 = this.AssetDetails[0].rM_STATUS; 
      req.INPUT_09 = this.AssetDetails[0].gM_STATUS; 
      req.INPUT_10=this.AssetDetails[0].pM_BILLS_SEQ_ID;


        
    
    this.service.postData(req, "AssetReg46").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
 
          Swal.fire('success', "Submitted Successfully", 'success');
          this.reloadCurrentRoute();
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));
}

Regiontypes:any[];
AprRejDiv:boolean=false;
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
}
