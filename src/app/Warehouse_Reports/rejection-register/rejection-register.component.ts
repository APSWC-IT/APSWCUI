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
  selector: 'app-rejection-register',
  templateUrl: './rejection-register.component.html',
  styleUrls: ['./rejection-register.component.css']
}) 


export class RejectionRegisterComponent implements OnInit {

 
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
  gridColumnApi: any;

  gridApi1: any;
  gridColumnApi1: any;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public icons;
  AssetDetails: any[];
  showloader: boolean = false;
  AssetForm: FormGroup;
  AssetFormReg: FormGroup;

  RejectionFormReg: FormGroup;
   
  public rowseledted: object;
  isSubmit: boolean = false;
  istable: boolean = false;
  isdiv: boolean = false;
  
  ro:boolean=true;
  farmerlist: any[];
  cmdtylist: any[];
  mothlist: any[];
  yearlist: any[];
  WHTypelist: any[];
  whlist: any[];
  pdfbtn: boolean = false;

  @ViewChild('agGrid') agGrid: AgGridAngular;
  
  @ViewChild('AddSection') public AddSection: ModalDirective;
  
  get rejs() { return this.RejectionFormReg.controls } 
  get asset() { return this.AssetForm.controls } 
  get rej() { return this.AssetFormReg.controls } 
   
  columnDefs = [
    { headerName: 'Sl.No',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    
    {
      headerName: 'Token ID', width: 100, field: 'tokeN_ID', onCellClicked: this.makeCellClickedLR.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "Token ID", headerTooltip: "Token ID",
    }, 
    { headerName: 'Dumping Date', width: 100, field: 'datE_OF_DUMPING' }, 
    { headerName: 'Miller Name', width: 200, field: 'milleR_NAME' },
    { headerName: 'Consignment No', width: 100, field: 'consigneR_NO' },   
    { headerName: 'Commodity/Variety', width: 200, field: 'commoditY_VARIETY' },
    { headerName: 'Crop Year', width: 100, field: 'croP_YEAR' },
    { headerName: 'Number Of Bags Received', width: 100, field: 'nO_OF_BAGS_RECEIVED' },  
    
    
    { headerName: ' Date Of Rejection', width: 100, field: 'datE_OF_REJECTION' }, 
 
    { headerName: 'Vehicle Number', width: 100, field: 'vehiclE_NUMBER' },
    
    { headerName: 'Gross Weight Of Bags', width: 100, field: 'grosS_WEIGHT_OF_BAGS' }, 
    
    
   
    
        
   
  ];

  columnDefsCom = [
    { headerName: 'Sl.No',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    
    
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID' }, 
    { headerName: 'Dumping Date', width: 100, field: 'datE_OF_DUMPING' }, 
    { headerName: 'Miller Name', width: 200, field: 'milleR_NAME' },
    { headerName: 'Consignment No', width: 100, field: 'consignmenT_NO' },   
    { headerName: 'Commodity/Variety', width: 200, field: 'commoditY_VARIETY' },
    { headerName: 'Crop Year', width: 100, field: 'croP_YEAR' },
    { headerName: 'Number Of Bags Received', width: 100, field: 'nO_OF_BAGS_RECEIVED' },  
    
    
    { headerName: ' Date Of Rejection', width: 100, field: 'datE_OF_REJECTION' }, 

    { headerName: '  Rejection Slip No/Lr No Date', width: 100, field: 'rejectioN_SLIP_NO' }, 
    { headerName: '  Rejection Reason', width: 100, field: 'rejectioN_REASON' }, 
    { headerName: ' Date Of Lifting', width: 100, field: 'datE_OF_LIFTING' }, 

    { headerName: 'Vehicle Number', width: 100, field: 'vehiclE_NO' },
    { headerName: 'No Of Bags Despatched', width: 100, field: 'nO_OF_BAGS_DISPACHED' },
    { headerName: 'Gross Weight Of Bags', width: 100, field: 'grosS_WEIGHT' }, 
    
    
   
    
        
   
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
  }
  
  ngOnInit(): void  {
   // let now: Date = new Date();
    //this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.AssetForm = this.formBuilder.group({    
      year: [null, Validators.required], 
      month: [null, Validators.required],
     
    });  
    this.RejectionFormReg = this.formBuilder.group({    
      rejslipno: ['', Validators.required], 
      Reason: [null, Validators.required],
      DOL: [null, Validators.required],
      vehicleno: ['', Validators.required],
      despatchedw: ['', Validators.required],
      datefreje: [null, Validators.required],
    });  
    

    this.AssetFormReg = this.formBuilder.group({    
      year: [null, Validators.required], 
      month: [null, Validators.required],
     
    });  

     

   
    this.LoadMonths();  
    this.LoadYears();
    
 
     // this.LoadDetails();
    

  }
  
  

    BindData(params) {
      this.gridApi = params.api;
      this.gridColumnApi = params.columnApi;      
      params.api.setRowData(this.AssetDetails);  
    }
    
    BindDataCom(params) {
      this.gridApi1 = params.api;
      this.gridColumnApi1 = params.columnApi;      
      params.api.setRowData(this.AssetDetailsCom);  
    }
  
    LoadDetails() {
      

      this.istable = true;
      this.showloader = true;
      this.AssetDetails = [];
      const req = new InputRequest(); 
          
      
      req.INPUT_01 = this.asset.month.value; 
      req.INPUT_02 = this.asset.year.value; 
      req.INPUT_03=this.workLocationCode;
      req.DIRECTION_ID="40";
      req.TYPEID="PM_REJECTION_GET";
  
      this.service.postData(req, "CashReceipt40").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.pdfbtn = true;
          this.AssetDetails = data.Details;
          this.gridApi.setRowData(this.AssetDetails);
          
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
      this.LoadDetails(); 
    }
  
    Downloadpdf() {  
      this.AssetDetails = [];
      const req = new InputRequest(); 
           
      req.INPUT_01 = this.asset.month.value; 
      req.TYPEID="ASSET_REPORT";
      req.DIRECTION_ID="29";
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
    makeCellClickedLR(event) {
      this.rowseledted = {};
    

      this.rowseledted = event.node.data;
      this.RejectionFormReg.reset();
      this.AddSection.show();
    }
    SubmitIGAgreement()
    {
     debugger;
    const rowsleted = this.rowseledted as any;
      this.istable = true;
    
      const req = new InputRequest(); 
      this.rejs.datefreje.setValue(this.datef.parse(( rowsleted.datE_OF_REJECTION ?  rowsleted.datE_OF_REJECTION : "").replace("T00:00:00", "")))
      
      if(this.RejectionFormReg.invalid)
      {
        return  false;
      }
      this.showloader = true; 
      req.INPUT_01 = rowsleted.datE_OF_DUMPING;
      req.INPUT_02 =    rowsleted.milleR_NAME;
      req.INPUT_03= rowsleted.consigneR_NO;
      req.INPUT_04=rowsleted.commoditY_VARIETY;

        req.INPUT_05=rowsleted.croP_YEAR;
        req.INPUT_06=rowsleted.nO_OF_BAGS_RECEIVED;
        req.INPUT_07= this.datef.format(this.rejs.datefreje.value);

         
        req.INPUT_08=this.rejs.rejslipno.value;

        req.INPUT_09=this.rejs.Reason.value;
       
        req.INPUT_10=this.datef.format(this.rejs.DOL.value)
        req.INPUT_11= this.rejs.vehicleno.value;
        req.INPUT_12= this.rejs.despatchedw.value;

        req.INPUT_13= rowsleted.grosS_WEIGHT_OF_BAGS;
        req.INPUT_14= rowsleted.tokeN_ID;
         
       
        


      req.DIRECTION_ID="40";
      req.TYPEID="104";
  
      this.service.postData(req, "CashReceipt40").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   
        if (data.StatusCode == "100") {
          let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', data.Details[0].rtN_ID, 'success');
          this.reloadCurrentRoute();
        }
        else{
          Swal.fire('warning', 'Record updated failed', 'warning');
        }
           
        }
        else {
          Swal.fire('warning', data.StatusMessage, 'warning');
        }  
      },
        error => console.log(error));   

        
    }
 
   reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }
  AssetDetailsCom:any[];
  GetAssetDetailsCom()
  {
    
    this.istable = true;
    this.showloader = true;
    this.AssetDetailsCom = [];
    const req = new InputRequest(); 
        
    
    req.INPUT_01 = this.rej.month.value; 
    req.INPUT_02 = this.rej.year.value; 
    req.INPUT_03=   this.workLocationCode; //"KK13134";
    req.DIRECTION_ID="40";
    req.TYPEID="REJECTION_GET";

    this.service.postData(req, "CashReceipt40").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.AssetDetailsCom = data.Details;
        this.gridApi1.setRowData(this.AssetDetailsCom);
       
      }
      else {
        this.pdfbtn = false;          
        this.gridApi1.setRowData([]);
         
      }  
    },
      error => console.log(error));   

  }
}
