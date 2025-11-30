import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup,FormControl,FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { DynamicbuttonRendererComponent } from 'src/app/custome-directives/dynamic-button-render.components';
import { InputRequest } from 'src/app/Interfaces/employee';
import { WHButtonRendererComponent } from 'src/app/custome-directives/whbutton-renderer.component';
import { CommonServices } from 'src/app/Services/common.services';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import Swal from 'sweetalert2';
import { DomSanitizer } from '@angular/platform-browser';
import { HttpClient, HttpEventType } from '@angular/common/http';
import { SanityChecks } from '@angular/material/core';
import { AadharValidateService } from 'src/app/Services/aadhar-validate.service';
import { AuthService } from 'src/app/Services/auth.service';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { Session } from 'protractor';

@Component({
  selector: 'app-cash-receipt-particulars',
  templateUrl: './cash-receipt-particulars.component.html',
  styleUrls: ['./cash-receipt-particulars.component.css']
})
export class CashReceiptParticularsComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");  
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  //isAdmin = sessionStorage.getItem("logUserAdmin");
  isWHManager = sessionStorage.getItem("isWHManager");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  
  CashReceiptForm: FormGroup;
  GetCashRecForm: FormGroup;
  sendApprovalform:FormGroup;
  RebForm: FormGroup;
  CRsubmit:boolean=false;
  rebsubmitted:boolean=false;
  showloader: boolean = true;
  farmerlist: any[];
  CashReceiptDtl: any[];
  

  CashReceiptFormHOW: FormGroup;

  gridColumnApi: any = [];
  gridApi: any = [];

  gridColumnApi1: any = [];
  gridApi1: any = [];

  gridColumnApiA: any = [];
  gridApiA: any = [];

  GetCashReceiptDtl: any = [];
  frameworkComponents: any;
  public components; 
  isSubmit:boolean=false; 
  public rowseledted: object;
  yearlist: any[];
  mothlist: any[];
  AssetManagementViewForm:FormGroup;
  
  get cr() { return this.CashReceiptForm.controls }
  get crohow() { return this.CashReceiptFormHOW.controls }
  get gcr() { return this.GetCashRecForm.controls }

  get rebform() { return this.RebForm.controls; }
  get rebarray() { return this.rebform.RebArray as FormArray; }
  
  get assetv() {
    return this.AssetManagementViewForm.controls;
  }

   

  
  columnDefs1 = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
   
    { headerName: 'Cash Receipt Number', width: 150, field: 'receipT_NO' ,onCellClicked: this.makeCellClicked1.bind(this),
    cellRenderer: function (params) {
      return '<u style="color:blue">' + params.value + '</u>';
    },
    tooltipField: "receipT_NO", headerTooltip: "Receipt Id"},


    // { headerName: 'Receipt Number', width: 200, field: 'wH_RECEIPT_NO' },
    { headerName: 'Cash Receipt Number', width: 200, field: 'receipT_NO' },
    { headerName: 'Received Particulars', width: 300, field: 'receiveD_PARTICULARS' }, 
    { headerName: 'Warehouse Charges', width: 100, field: 'warehousinG_CHARGES' },
    { headerName: 'Insurance Charges', width: 100, field: 'insurancE_CHARGES' },  
    { headerName: 'CGST', width: 100, field: 'cgst' },  
    { headerName: 'SGST', width: 100, field: 'sgst' },  
    { headerName: 'Miscellaneous Charges', width: 100, field: 'missC_CHARGES' },  
    { headerName: 'Total', width: 100, field: 'total' },  
    
   
    

  ]; 
  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    
    { headerName: 'Receipt Number', width: 150, field: 'receipT_NUMBER' ,onCellClicked: this.makeCellClicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id"},
    
    { headerName: 'Delivery Order Number', width: 200, field: 'deliverY_NUMBER' },
    { headerName: 'Depositor Name', width: 200, field: 'registratioN_NAME' },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' }, 
    
    { headerName: 'Commodity Name', width: 200, field: 'commodity' },
    { headerName: 'No Of Bags', width: 100, field: 'nO_OF_BAGS' },  
    { headerName: 'weight', width: 100, field: 'weight' },  
    { headerName: 'Delivery Date', width: 150, field: 'issuE_DATE' },  
   
    

  ]; 


  
  columnDefsApr = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer' },
    { headerName: 'WareHouse Name', width: 200, field: 'warehousE_NAME', cellRenderer: 'actionrender' },
    { headerName: 'Status', width: 200, field: 'statuS_TEXT', },

    { headerName: 'Receipt No', width: 200, field: 'wH_RECEIPT_NO', },
    { headerName: 'Received Particulars', width: 150, field: 'receiveD_PARTICULARS', },
    { headerName: 'Amount', width: 150, field: 'suM_OF_RS', },
    { headerName: 'Total', width: 200, field: 'total', },
    // { headerName: 'Maintenance Status', width: 300, field: 'maintenancE_STATUS', },
    // { headerName: 'Maintenance upto', width: 300, field: 'maintenancE_UPTO', },
    { headerName: 'Inserted On', width: 300, field: 'inserteD_ON', },
    { headerName: 'Inserted By', width: 300, field: 'inserteD_BY', },
    // {
    //   headerName: 'Action', field: 'value', hide: (this.IsPerAdd != "1"), floatingFilter: false, cellRenderer: 'buttonRenderer',
    //   cellRendererParams: {
    //     CancelClick: this.View.bind(this),
    //   },
    // },
  ];


  @ViewChild('AddSCModal') public AddSCModal: ModalDirective; 
  @ViewChild('RebateModal') public RebateModal: ModalDirective; 
  @ViewChild('CashModal') public CashModal: ModalDirective; 
  @ViewChild('mrPreviewModal1') public mrPreviewModal1: ModalDirective; 
  @ViewChild('apprModal1') public apprModal1: ModalDirective; 
  @ViewChild('SendApprovalModal') public SendApprovalModal: ModalDirective; 
  @ViewChild('cancelapprModal') public cancelapprModal: ModalDirective; 
  
  
  defaultColDef: any = []; 
  constructor(private service: CommonServices,
    private router: Router,
    private datef: CustomDateParserFormatter,
    private EncrDecr: EncrDecrServiceService,
    private sanitizer: DomSanitizer,
    private uidservice: AadharValidateService,
    private formBuilder: FormBuilder) 
    { 

      let addhtml = "";
      let viewhtml = "";
      let renthtml = "";    
      this.frameworkComponents = {
      buttonRenderer: WHButtonRendererComponent,
        }

        let edithtml = "";
        
    
        let sendhtml = "";
        let cancelhtml = "";
        let pushbackhtml = "";
        let donehtml = "";
    
        if (this.IsPerUpdate == "1") {
          edithtml = '<span class="dropdown-item text-center ApproveClick"><img src="assets/app-assets/images/approve-reject.svg" width="20"> Approve/Reject</span>';
    
          sendhtml = '<span class="dropdown-item text-center SendClicked"><i class="fa fa-paper-plane"></i> Send</span>';
          cancelhtml = '<span class="dropdown-item text-center Cancelclicked"><i class="fa fa-times"></i> Cancel</span>';
          pushbackhtml = '<span class="dropdown-item text-center PushbackClicked"><img src="assets/app-assets/images/push-back.svg" width="16"> Pushback</span>';
        
        }
        if (this.IsPerView == "1") {
          viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
            '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>';
    
          donehtml = '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>';
        }
      this.components = {
        rowIdRenderer: function (params) {
          return '' + (params.rowIndex + 1);
        },  
        actionrender: function (params) {

          var eSpan3 = document.createElement('div');
  
          if (params.data.geT_STATUS == "REQUEST") {
            if (params.data.reversE_STATUS == "1") {
              eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
                '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + sendhtml + cancelhtml + viewhtml +
  
                '</div>';
            }
  
            else {
  
              if (params.data.approveD_STATUS == "1") {
  
                eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
                  '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">'
  
                '</div>';
              }
              else {
  
                eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
                  '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + viewhtml +
  
                  '</div>';
              }
            }
          }
          if (params.data.geT_STATUS == "APPROVAL") {
  
            if (params.data.approvE_STATUS == "0" || params.data.approvE_STATUS == "1") {
  
              eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
                '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + edithtml + viewhtml + pushbackhtml +
                '</div>';
            }
  
  
            if (params.data.approvE_STATUS == "3") {
              eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
                '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + viewhtml +
  
  
                '</div>';
            }
  
          }
  
          if (params.data.geT_STATUS == "DONE") {
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + donehtml +
  
              '</div>';
  
          }
          return eSpan3;
        },
        }; 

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

    @ViewChild('agGrid') agGrid: AgGridAngular; 
    @ViewChild('ViewModal') public ViewModal: ModalDirective;

  ngOnInit(): void {

    this.GetCashRecForm = this.formBuilder.group({
      month:['',],
      year: ['',],      

        })

    this.CashReceiptForm = this.formBuilder.group({
      receiptno:[''],
      depositer: ['',], 
      recparticulars: ['', Validators.required],
      sumofrupees: [''], 

      whcharges: ['', Validators.required], 
      Insurancecharges: [''], 
      gstp: ['', Validators.required], 
      narebate: [''], 
      cgst: ['', Validators.required], 
      sgst: ['', Validators.required], 
      miscellaneouscharges: ['', Validators.required], 
      Rebate: [''], 
      total: ['', Validators.required], 

      whrecno: [''], 
      recdate: [''], 
      commodity: [''], 
      withdrawnMTS: [''],
      withdrawnKg: [''], 
      quantityRs: [''], 
      storageMonths: [''], 
      weeks: [''], 
      pageno: [''], 
      hodate: [''],  
       storageCharge: [''],
      rateofinsuranceCharge: [''],


      crt: [null], 
      Remarks: [null], 
      DepositorT: [''], 
      
        })

        this.sendApprovalform = this.formBuilder.group({
          sdWorkLocType: [''],
          sdSectionName: [''],
          sdDesigName: [''],
          sdOffName: [''],
          sdoffremarks: [''],
          SENDDUE_DATE: [null],
          Saction: [null],
          SPriority: [null],
          SRemarks: ['']
        });

        this.RebForm = this.formBuilder.group({
          RebArray: this.formBuilder.array([
            this.formBuilder.group({
              Rper: ['', Validators.required],
              FromDate: ['', Validators.required],
              ToDate: ['', Validators.required],
    
    
            })
          ])
        });
        this.AssetManagementViewForm = this.formBuilder.group({
             
          engApproverej: [''],
          engWorkLocType: [''],
          engSectionName: [''],
          engDesigName: [''],
          engOffName: [''],
          engoffremarks: [''],
              
        });

        this.CashReceiptFormHOW = this.formBuilder.group({
          total: ['', Validators.required],
          miscellaneouscharges: ['', Validators.required],
          sgst: ['', Validators.required],
          cgst: ['', Validators.required],
          gstp: ['', Validators.required],
          Amount: ['', Validators.required],
          Remarks: ['', Validators.required],
          recparticulars: ['', Validators.required],
          RDate: [null, Validators.required],
          Receipt: ['', Validators.required],
          crt: [null, Validators.required],

          srWorkLocType: [''],
      srSectionName: [''],
      srDesigName: [''],
      srOffName: [''],
            })
        
            this.LoadLocationTypes();
      this.reqapp('1')     
     this.LoadFarmers();
     this.LoadDetails();
    // this.LoadMonths();
    this.LoadPendingDetails();
  }
  AssetList:any[];
  GetCashReceiptPData:any[];
  makeCellClicked(event) {
    
    this.sendApprovalform.reset();
    this.RebForm.reset();
    this.gsttag=false;
    if (event.node.selected == true) {
      this.CashReceiptForm.reset();
      this.cashreceipttype="WR";
      this.rowseledted = event.node.data;
    this.cr.whrecno.setValue(event.node.data.receipT_NUMBER);
    this.cr.depositer.setValue(event.node.data.registratioN_ID);
    
    } 

    this.AddSCModal.show();



  }

  makeCellClicked1  (event) {
   
    if (event.node.selected == true) {
      this.Downloadpdf(event.node.data.receipT_NO);
    } 
    
  }
  
  
  LoadAssetsList(val) {
    this.showloader = true;
    const req = new InputRequest();
req.DIRECTION_ID="40";
req.TYPEID="CASH_RECEIPT";
    // req.INPUT_01 = 'ASSET_MANAGEMENT';
    req.INPUT_02 = this.logUserName;
    req.INPUT_03 = val;
   req.INPUT_04 = sessionStorage.getItem("logUserworkLocationCode");
    this.AssetList = [];
    this.service.postData(req, 'CashReceipt40').subscribe(
      (data) => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == '100') {
          this.AssetList = data.Details;
          this.gridApiA.setRowData(this.AssetList);
          console.log(this.AssetList);
        } else {
          this.gridApiA.setRowData(this.AssetList);
          // Swal.fire(
          //   'warning',
          //   'Assets not submitted for this Warehouse',
          //   'warning'
          // );
        }
      },
      (error) => console.log(error)
    );
  }

  BindDataApr(params) {
    this.gridApiA = params.api;
    this.gridColumnApiA = params.columnApi;
    params.api.setRowData(this.AssetList);
  }
  
  BindData1(params) {      
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi; 
    params.api.setRowData(this.GetCashReceiptPData); 
     } 

  BindData(params) {      
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi; 
    params.api.setRowData(this.GetCashReceiptDtl); 
     } 
    
  dataclicked(params) {
    //buttonRenderer
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center ApproveClick" || params.event.target.classList.value == "fa fa-close") {
        this.viewclicked1(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center historyClick" || params.event.target.classList.value == "fa fa-history") {
        this.History(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-history") {
        this.viewclicked(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center SendClicked" || params.event.target.classList.value == "fa fa-history") {
        this.sendclicked(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center Cancelclicked" || params.event.target.classList.value == "fa fa-history") {
        this.cancelclicked(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center PushbackClicked" || params.event.target.classList.value == "fa fa-history") {
        this.pushbackClicked1(params);
      }
    }

  }

     LoadYears() {  
      this.showloader = true;
      const req = new InputRequest();  
      req.INPUT_01 = 'Years';
      req.INPUT_02 = this.workLocationCode;
      //req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9') ? this.gl.Whname.value : this.workLocationCode;
  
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
      //req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9') ? this.gl.Whname.value : this.workLocationCode; 
      this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.mothlist = data.Details;  
        }  
      },
        error => console.log(error));  
    } 
  

  LoadFarmers() {
    this.farmerlist =[];
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = "Farmers";
    //req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9') ? this.gl.Whname.value : this.workLocationCode;
   req.INPUT_02 = this.workLocationCode;
   this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.farmerlist = data.Details;
      }
    },
      error => console.log(error));
  }

  


  
  LoadPendingDetails() {
   
    // this.showloader = true;
     const req = new InputRequest(); 
 
     this.GetCashReceiptPData =[]; 
     req.DIRECTION_ID="34";
     req.TYPEID = "CASH_RECEIPT_GET";
      
     req.INPUT_01 =this.workLocationCode;// ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9')  ? this.gl.Whname.value : this.workLocationCode);
     
    
       
 
     this.service.postData(req, "DepartmentReports").subscribe(data => {
       this.showloader = false;
      // this.istable = true;
       if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
         //this.pdfbtn = true;       
           this.GetCashReceiptPData = data.Details;
           this.gridApi1.setRowData(this.GetCashReceiptPData);
       }
       else {
         //this.pdfbtn = false;        
         this.gridApi1.setRowData(this.GetCashReceiptPData);       
       }
     },
       error => console.log(error));
   }

  LoadDetails() {
   
   // this.showloader = true;
    const req = new InputRequest(); 

    this.GetCashReceiptDtl =[]; 
    req.DIRECTION_ID="34";
    req.TYPEID = "CASH_RECEIPT_DETAILS";
     
    req.INPUT_01 =this.workLocationCode;// ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9')  ? this.gl.Whname.value : this.workLocationCode);
   
    if(this.gcr.month.value!="")
    {
      req.INPUT_02 = this.gcr.month.value; 
    }

    if(this.gcr.year.value!="")
    {
      req.INPUT_03 = this.gcr.year.value; 
    }
   
      

    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
     // this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        //this.pdfbtn = true;       
          this.GetCashReceiptDtl = data.Details;
          this.gridApi.setRowData(this.GetCashReceiptDtl);
      }
      else {
        //this.pdfbtn = false;        
        this.gridApi.setRowData(this.GetCashReceiptDtl);       
      }
    },
      error => console.log(error));
  }

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }

  GetDetails() {

    this.isSubmit = true;
    //this.istable=true;

    /*if (this.GetCashRecForm.invalid) {
      return false;
    }
    if (this.gcr.month.value) {
      if (!this.gcr.month.value) {
        Swal.fire("warning", "Please Select To Month", "warning");
        return false;
      }        
    }*/
    this.LoadDetails();

  }

  shopViewClose()
  {
    this.ViewModal.hide();
   // this.WhComplexCode="";
  }

  SaveCashReceipt() {

    this.CRsubmit = true;
    const rowsleted = this.rowseledted as any;
    if (this.CashReceiptForm.invalid) {
      return false;
    }
this.showloader=true;
    this.CashReceiptDtl = [];
    const req = new InputRequest();

    this.CashReceiptDtl =[];
    req.DIRECTION_ID="35";
    req.TYPEID = "102";
     
    req.INPUT_01 =this.workLocationCode;// ((this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9')  ? this.gl.Whname.value : this.workLocationCode);
    
   // req.INPUT_02 = this.cr.receiptno.value; 
   // req.INPUT_03 = this.datef.format(this.cr.recdate.value);
     
    req.INPUT_05 = this.cr.sumofrupees.value; 
    req.INPUT_06 = "0";//this.cr.receiptno.value; 

    req.INPUT_07 = this.cr.cgst.value; 
    req.INPUT_08 = this.cr.sgst.value; 
    req.INPUT_09 = this.cr.total.value; 
    
    
    if(this.cashreceipttype=='WR')
    {
      req.INPUT_04 = this.cr.depositer.value;    
     req.INPUT_10 = this.cr.whrecno.value; 
     req.INPUT_11 = this.datef.format(this.cr.recdate.value);

    req.INPUT_12 = this.cr.commodity.value; 
    req.INPUT_13 = this.cr.withdrawnMTS.value; 
    req.INPUT_14 = this.cr.withdrawnKg.value;      
    req.INPUT_15 = this.cr.quantityRs.value; 
    req.INPUT_16 = this.cr.storageMonths.value;

    req.INPUT_17 = this.cr.weeks.value; 
    req.INPUT_18 = this.cr.pageno.value; 
    req.INPUT_19 = this.datef.format(this.cr.hodate.value);      
    req.INPUT_20 = this.cr.storageCharge.value; 
    req.INPUT_21 = this.cr.rateofinsuranceCharge.value;

    
    req.INPUT_23 = this.cr.Insurancecharges.value; 
   
    req.INPUT_25 = this.cr.Rebate.value; 
    
    }
    else{
      req.INPUT_04 = this.cr.DepositorT.value;    
    }
    
    req.INPUT_22 = this.cr.whcharges.value; 
    req.INPUT_24 = this.cr.miscellaneouscharges.value; 
    req.INPUT_26 = this.cr.recparticulars.value; 
    
    req.INPUT_27=rowsleted.deliverY_NUMBER;
    req.INPUT_28=rowsleted.nO_OF_BAGS;

    
    req.INPUT_29 =  this.rebid;
    req.INPUT_30=   this.cr.quantityRs.value; 

    
    //req.INPUT_10 = this.datef.format(this.sr.InvDt.value);
  

    req.USER_NAME=  this.logUserName;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "DeadStock35").subscribe(data => {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}  
      if (data.StatusCode == "100") {              
          let result = data.Details[0];
          Swal.fire('success', "Cash Receipt Form Saved Successfully !!!", 'success'); 
          this.CashReceiptForm.reset();
          this.AddSCModal.hide();
          //this.GetDetails();
          }
          else
          {
            Swal.fire('warning', data.StatusMessage, 'warning');
          }
    },
      error => console.log(error)); 

  }
//style="width: 100%; border-width:6% ; border-color:black;"
  public wn;public recnum;public Depsitername;public inscharge;public WhRecNo;public commodity;
  public mts;public kgs;public permonth;public weeks;public pageno;public hodate;
  public storgerate;public withdrawdt;public sumofRs; public cgsT;public sgsT;public totaL;public qtyreleased;

  public whcharges;public inscharges;public mischarges;

  ViewShop(Vs) 
  {        
    const data1 = Vs.data;  
    this.wn=data1.warehousE_NAME;
    this.recnum=data1.receipT_NUMBER; // {{vdob | date:'dd-MM-yyyy'}}
    this.Depsitername=data1.name;
   this.sumofRs=data1.amounT_TXT;

    this.inscharge=data1.insurancE_CHARGES_RATE;
    this.WhRecNo=data1.withdraW_RECEIPT_NO; 
    this.withdrawdt=data1.withdraW_DATE;
    this.commodity=data1.commoditY_NAME;
    this.mts=data1.qtY_WITHDRAW_MTS;
    this.kgs=data1.qtY_WITHDRAW_KGS;
    this.permonth=data1.storagE_PERIOD_MONTHS;
    this.weeks=data1.storagE_PERIOD_WEEKS;
    this.pageno=data1.casH_BOOK_PAGENO;
    this.hodate=data1.remittancE_DATE;
    this.storgerate=data1.storagE_CHARGES_RATE; 

    this.qtyreleased=data1.quantityRs;
    this.cgsT=data1.cgsT;
    this.sgsT=data1.sgsT;
    this.totaL=data1.totaL_PAY_BY_DEPOSITORS;

    this.whcharges=data1.warehousinG_CHARGES;
    this.inscharges=data1.inS_CHARGES;
    this.mischarges=data1.miS_CHARGES;

    


     this.ViewModal.show();        
  }
  cashreceipttype:any;
  AddSC()
  {
    this.CashReceiptForm.reset();
    //this.AddSCModal.show();
    this.Wtag=false;
    this.cashreceipttype="Other";

    this.fdDtl=false;
this.edDtl=true;
    this.CashModal.show();
  }
  addClose()
  {
    this.AddSCModal.hide();
  }
 
  LoadGetCashReceiptDtl() {
    this.showloader = true;
    const req = new InputRequest();
    this.GetCashReceiptDtl=[];
    req.DIRECTION_ID="34";
    
      req.TYPEID="OUT_DELIVERY_GET";
   
    req.INPUT_01=this.workLocationCode;
    this.service.postData(req, "Reports").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   
      if (data.StatusCode == "100") {
        this.GetCashReceiptDtl = data.Details;
         
      }
      else {

        console.log(data.StatusMessage);
        this.gridApi.setRowData(this.GetCashReceiptDtl);

      }
    },
      error => console.log(error));
  }

  RebateCalculation()
  {
    if(!this.cr.gstp.value)
    {
      Swal.fire('warning', "Please Enter GST Percentage", 'warning'); return false;

    }
    if(this.rebtag == false)
    {
      Swal.fire('warning', "Rebate Percentage Already Submitted", 'warning'); return false;
    }
    else{
    this.cr.whcharges.setValue("0");
    this.cr.Rebate.setValue("0");
    this.gsttag=true;
    this.RebForm.reset();
this.rebarray.reset();
this.rebarray.clear();
this.AddRebate(-1);
this.Wtag=false;

    this.RebateModal.show();
    const rowsleted = this.rowseledted as any;
    this.rebarray.controls[0].patchValue({ 
      FromDate: this.datef.parse((rowsleted.stacK_IN_DATE ? rowsleted.stacK_IN_DATE : "").replace("T00:00:00", "")), 
    });
    }
  }
  NgbDateStruct:any;

  AddRebate(i)
  {
if(i >= 0)
{
  if (!this.rebarray.value[i].FromDate) {
    Swal.fire('warning', "Select From Date", 'warning');
    return false;
  }
  if (!this.rebarray.value[i].ToDate) {
    Swal.fire('warning', "Select To Date", 'warning');
    return false;
  }
  if (!this.rebarray.value[i].Rper) {
    Swal.fire('warning', "Enter Reate Percentage", 'warning');
    return false;
  }

  if (this.datef.GreaterDate(this.rebarray.value[i].FromDate, this.rebarray.value[i].ToDate)) {
    Swal.fire('warning', "Rebate From Date Must Be less than To Date", 'warning');
    return false;
  }
 
  this.rebarray.push(this.formBuilder.group({
    Rper: ['', Validators.required],
            FromDate: ['', Validators.required],
            ToDate: ['', Validators.required],
  }));
  let now: Date = this.rebarray.value[i].FromDate;
    this.NgbDateStruct = {
      year: now.getFullYear(),
      month: now.getMonth(),
      day: now.getDate()+1,
    };
  this.rebarray.controls[i+1].patchValue({ 
    FromDate: this.datef.parse((this.NgbDateStruct ? this.NgbDateStruct : "").replace("T00:00:00", "")), 
  });
  }
  else{
    this.rebarray.push(this.formBuilder.group({
      Rper: ['', Validators.required],
              FromDate: ['', Validators.required],
              ToDate: ['', Validators.required],
    }));
  }


 
  }
  
  RemoveRebate(index) {
    this.rebarray.removeAt(index);
  }

  SaveQuatity()
  {

    const rowsleted = this.rowseledted as any;
  
    let Rperlist: string[] = [];
    let FromDatelist: string[] = [];
    let ToDatelist: string[] = [];
    for (let i = 0; i < this.rebarray.length; i++) {

      if (this.datef.GreaterDate(this.rebarray.value[i].FromDate, this.rebarray.value[i].ToDate)) {
        Swal.fire('warning', "Rebate From Date Must Be less than To Date", 'warning');
        return false;
      }
      
      Rperlist.push(this.rebarray.value[i].Rper);
      FromDatelist.push(this.datef.format(this.rebarray.value[i].FromDate));
      ToDatelist.push(this.datef.format(this.rebarray.value[i].ToDate)); 
    }

     this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID="35";
    req.TYPEID="101";
    req.INPUT_01 = this.workLocationCode
    req.INPUT_02 = rowsleted.receipT_NUMBER;
    req.INPUT_04 = rowsleted.commoditY_CODE;
    req.INPUT_03 = rowsleted.deliverY_NUMBER
    req.INPUT_05 = rowsleted.nO_OF_BAGS;
    req.INPUT_06 = rowsleted.weight;

    
    req.INPUT_07 = FromDatelist.join(',');
    req.INPUT_08 = ToDatelist.join(',');
     
    req.INPUT_09 = Rperlist.join(',');
    req.INPUT_10 = this.cr.gstp.value; 

    this.rebid="";
    this.service.postData(req, "DeadStock35").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   
      if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          this.rebid=result.rebatE_GENERATION_ID;
          this.rebtag=false;
          this.RebateModal.hide();
          this.CalculateCharges();
          Swal.fire('success', "Rebate Inserted Successfully", 'success');
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }

      }
      else
        Swal.fire('warning',"Insert Failed", 'warning');
         
      
    },
      error => console.log(error));


  }


  rebid:any;
  rebtag:boolean=true;
  
  CalculateCharges() {
    debugger;
    this.showloader = true;
    this.cr.miscellaneouscharges.setValue("0")
    const req = new InputRequest();
    this.GetCashReceiptDtl=[];
    req.DIRECTION_ID="35";
    
      req.TYPEID="CASH_RECEIPT_GENERATION";
      const rowsleted = this.rowseledted as any;
    req.INPUT_01=  rowsleted.deliverY_NUMBER;
    req.INPUT_02=  this.rebid;
    this.service.postData(req, "DeadStock35").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   
      if (data.StatusCode == "100") {
        console.log(data);
        this.cr.whcharges.setValue(data.Details[0].warehousE_CHARGES); 
        this.cr.Rebate.setValue(data.Details[0].rebatE_CHARGES); 
        this.cr.narebate.setValue(data.Details[0].neT_STORAGE_CHARGES); 
        this.cr.Insurancecharges.setValue(data.Details[0].insurancE_CHARGES); 
        this.cr.cgst.setValue(data.Details[0].gsT_CHARGES); 
        this.cr.sgst.setValue(data.Details[0].gsT_CHARGES); 
        this.cr.total.setValue(data.Details[0].totaL_CHARGES); 

        this.cr.whrecno.setValue(data.Details[0].receipT_NUMBER); 
        this.cr.commodity.setValue(data.Details[0].commodity); 
        this.cr.withdrawnMTS.setValue(data.Details[0].mts); 
       // this.cr.withdrawnKg.setValue((Number(data.Details[0].weight) * 1000).toFixed(3)); 
       this.cr.withdrawnKg.setValue(data.Details[0].kgs); 
        this.cr.recdate.setValue(this.datef.parse((data.Details[0].stacK_IN_DATE ? data.Details[0].stacK_IN_DATE : "").replace("T00:00:00", "")));
        
        
        
        this.cr.storageMonths.setValue(data.Details[0].months); 
        this.cr.quantityRs.setValue(data.Details[0].insurancE_VALUE_QTY); 
        this.cr.weeks.setValue(data.Details[0].weaks); 
        this.cr.storageCharge.setValue(data.Details[0].neT_STORAGE_CHARGES); 
        this.cr.rateofinsuranceCharge.setValue(data.Details[0].insurancE_VALUE); 

       // this.cr.recdate.setValue(this.datef.parse((data.Details[0].receipT_GENERATION_DATE ? data.Details[0].receipT_GENERATION_DATE : "").replace("T00:00:00", ""))); 

        
        
        
        this.Wtag=true;
       // let result = data.Details[0];
        // if (result._ID === 1) {
        
        //   this.GSTCalculation();
        // //  Swal.fire('success', "Rebate Inserted Successfully", 'success');
        // }
        // else {
        // //  Swal.fire('warning', result.statuS_TEXT, 'warning');
        // }

      }
     else
        Swal.fire('warning',"Calculation Failed", 'warning');
    },
      error => console.log(error));
  }
  gsttag:boolean=false;
  Wtag:boolean=false;
  MisChange()
  {
    this.cr.total.setValue(Number(this.cr.total.value) + Number(this.cr.miscellaneouscharges.value));
    
  }
  CRT:any;RP:any;RN:any;DATE:any;Amount:any;CGST:any;SGST:any;MC:any;TOTAL:any;Remarks:any;
  next()
  {
   this.CRT =this.crohow.crt.value; 
    this.MC = this.crohow.miscellaneouscharges.value;  
    this.CGST = this.crohow.cgst.value; 
    this.SGST  = this.crohow.sgst.value; 
    this.TOTAL = this.crohow.total.value; 


    this.TOTAL = this.crohow.total.value; 
    
     
      this.RN = this.crohow.Receipt.value;    
      this.RP = this.crohow.recparticulars.value; 
     this.DATE = this.datef.format(this.crohow.RDate.value);
this.Remarks=this.crohow.Remarks.value;
this.Amount=this.crohow.Amount.value; 

this.fdDtl=true;
this.edDtl=false;
// this.mrPreviewModal1.show();
  }





















  
  rejloc:boolean=false;false;btntext:any;
  approverejectfun1(apprejval) 
  {
  if (apprejval == "1") 
  {
    this.btntext="Next";
    this.rejloc =false;
       this.sections = [];
      this.Designationlist = [];
       this.AssetManagementViewForm.controls.engSectionName.setValue('');
       this.AssetManagementViewForm.controls.engDesigName.setValue('');
       this.AssetManagementViewForm.controls.engOffName.setValue('');
    this.LoadSections1();
 }
    if (apprejval == "0") {
this.btntext="Submit";
      this.sections = [];
      this.Designationlist = [];
      this.AssetManagementViewForm.controls.engSectionName.setValue('');
      this.AssetManagementViewForm.controls.engDesigName.setValue('');
      this.AssetManagementViewForm.controls.engOffName.setValue('');
      //this.LoadSections();
      this.rejloc = true;
    
    }
  }

  LoadSections1() {
    this.sections = [];
    const req = new InputRequest();  
    req.INPUT_01 = this.AssetManagementViewForm.controls.engWorkLocType.value;
    this.service.postData(req, "Getregionsections").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.sections = data.Details;

      }

    },
      error => console.log(error));
  }

  sections:any;
  LocationChange1() {
    
    this.AssetManagementViewForm.controls.engSectionName.setValue('');
    this.AssetManagementViewForm.controls.engDesigName.setValue('');
    this.AssetManagementViewForm.controls.engOffName.setValue('');
 
    this.Offersli=[];
    this.sections=[];
    this.Designationlist=[];
        this.LoadSections1();
    
      }
      sectionchange1() {
        this.Designationlist = [];
        this.Offersli=[];
        this.AssetManagementViewForm.controls.engDesigName.setValue('');
        this.AssetManagementViewForm.controls.engOffName.setValue('');
        this.getdesignations1();
      }
      getdesignations1() {

        this.showloader = true;
        const req = new InputRequest();  
        req.TYPEID = "DD_OFFICER_NAME";
        req.INPUT_01 = this.AssetManagementViewForm.controls.engWorkLocType.value;
        req.INPUT_02 = this.AssetManagementViewForm.controls.engSectionName.value;
        req.USER_NAME = this.logUserName;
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

      Designationlist:any[];
      desigchange1() 
      {
      this.Offersli=[];
      this.AssetManagementViewForm.controls.engOffName.setValue('');
        this.loadofficers1();
      }
      Offersli:any[];
      loadofficers1()
      {
      this.Offersli = [];
      this.AssetManagementViewForm.controls.engOffName.setValue('');
      this.showloader = true;
      const req = new InputRequest();  
      req.TYPEID = "DD_DESIGNATION";
      req.INPUT_01 = this.AssetManagementViewForm.controls.engDesigName.value;
      req.INPUT_02 = this.AssetManagementViewForm.controls.engSectionName.value;
      req.INPUT_03 = this.AssetManagementViewForm.controls.engWorkLocType.value;
      req.USER_NAME = this.logUserName;
      this.service.postData(req, "GetFamilynames").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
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

    
  worklocations: any;
  LoadLocationTypes() {
    this.service.getData("GetWorkLocations").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.worklocations = data.Details;

      }

    },
      error => console.log(error));
  }

  SubmitDuedetails()
  {
    debugger;
    if(this.logUserrole == "2" || this.logUserrole == "1" || this.logUserrole == "33" || this.logUserrole == "38" )
    {
 
    }


    if (this.AssetManagementViewForm.controls.engApproverej.value == "1") {


      
      if (this.AssetManagementViewForm.controls.engWorkLocType.value == "" || this.AssetManagementViewForm.controls.engWorkLocType.value == null || this.AssetManagementViewForm.controls.engWorkLocType.value == undefined) {
        Swal.fire("info", "Please select Section Name", "info");
        this.showloader = false;
        return;
      }

      if (this.AssetManagementViewForm.controls.engSectionName.value == "" || this.AssetManagementViewForm.controls.engSectionName.value == null || this.AssetManagementViewForm.controls.engSectionName.value == undefined) {
        Swal.fire("info", "Please select Section Name", "info");
        this.showloader = false;
        return;
      }
      if (this.AssetManagementViewForm.controls.engDesigName.value == "" || this.AssetManagementViewForm.controls.engDesigName.value == null || this.AssetManagementViewForm.controls.engDesigName.value == undefined) {
        Swal.fire("info", "Please select Designation", "info");
        this.showloader = false;
        return;
      }


      if (this.AssetManagementViewForm.controls.engOffName.value == "" || this.AssetManagementViewForm.controls.engOffName.value == null || this.AssetManagementViewForm.controls.engOffName.value == undefined) {
        Swal.fire("info", "Please Select OfficerName", "info");
        this.showloader = false;
        return;
      }

   

    }
    if (this.AssetManagementViewForm.controls.engoffremarks.value == "" || this.AssetManagementViewForm.controls.engoffremarks.value == null || this.AssetManagementViewForm.controls.engoffremarks.value == undefined) {
      Swal.fire("info", "Please enter Remarks", "info");
      this.showloader = false;
      return;
    }

    if (this.AssetManagementViewForm.controls.engApproverej.value == "0") {
      const req = new InputRequest();
      this.showloader = true;
      req.TYPEID = "403";
      req.DIRECTION_ID = "40";
      req.INPUT_02 = sessionStorage.getItem("logUserworkLocationCode");
      req.INPUT_01 = this.reqid;
      req.INPUT_04 = this.AssetManagementViewForm.controls.engoffremarks.value;
      req.INPUT_05 = sessionStorage.getItem("logUserworkLocationtype");
      req.USER_NAME = this.logUserName;
      req.CALL_SOURCE = "WEB";
      this.service.postData(req, "CashReceipt40").subscribe(data => {
        this.empaddarray = data;
        if (this.empaddarray.StatusCode == "100") {
          this.showloader = false;
          this.mrPreviewModal1.hide();
          Swal.fire("success", "Rejected Successfully", "success");
          this.reloadCurrentRoute();
        }
        else {
          this.showloader = false;
          Swal.fire("info", data.StatusMessage, "info");
        }
      },
        error => console.log(error));
    }
  

    if (this.AssetManagementViewForm.controls.engApproverej.value == "1") {
      const req = new InputRequest();
      this.showloader = true;
      req.TYPEID = "402";
      req.DIRECTION_ID="40";
      //req.INPUT_01 = this.whrd;
      req.INPUT_01 = this.reqid;
      req.INPUT_02 = this.AssetManagementViewForm.controls.engSectionName.value;
      req.INPUT_04 = this.AssetManagementViewForm.controls.engoffremarks.value;

      req.INPUT_07 = this.AssetManagementViewForm.controls.engWorkLocType.value;
      req.INPUT_06 = this.AssetManagementViewForm.controls.engOffName.value;
      req.INPUT_05 = sessionStorage.getItem("logUserworkLocationtype");


      // req.INPUT_08 = this.datef.format(this.AssetManagementViewForm.controls.srDUEDATE.value);
      // req.INPUT_09 = this.AssetManagementViewForm.controls.action.value;
      // req.INPUT_10 = this.AssetManagementViewForm.controls.Priority.value;
      // req.INPUT_11 = this.AssetManagementViewForm.controls.DATERemarks.value;
      req.INPUT_12 = sessionStorage.getItem("logUserworkLocationCode");
      req.INPUT_13 = this.AssetManagementViewForm.controls.engSectionName.value;
      req.USER_NAME = this.logUserName;
      req.CALL_SOURCE = "WEB";
      this.service.postData(req, "CashReceipt40").subscribe(data => {
        this.empaddarray = data;
        if (this.empaddarray.StatusCode == "100") {
          Swal.fire("success", "Request Forwarded to " + this.empaddarray.Details[0].officeR_NAME, "success");
          this.mrPreviewModal1.hide();
          this.showloader = false;
          this.reloadCurrentRoute();
        }
        else {

          this.showloader = false;
          Swal.fire("info", data.StatusMessage, "info");
        }
      },
        error => console.log(error));
    }

  }

  Back()
  {

  }


  
  sections1: [];
  LoadSections(diff) {
    const req = new InputRequest();
     
    if (diff == "send") {
      this.sections = [];
      this.Offersli = [];
      this.Designationlist = [];
      this.sendApprovalform.controls.sdSectionName.setValue('');
      this.sendApprovalform.controls.sdDesigName.setValue('');
      this.sendApprovalform.controls.sdOffName.setValue('');
      req.INPUT_01 = this.sendApprovalform.controls.sdWorkLocType.value;
    }
    else {
      this.sections1 = [];
      this.Offersli1 = [];
      this.Designationlist = [];
      this.crohow.srSectionName.setValue('');
      this.crohow.srDesigName.setValue('');
      this.crohow.srOffName.setValue('');
      req.INPUT_01 = this.crohow.srWorkLocType.value;
    }
    
    this.service.postData(req, "Getregionsections").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.sections1 = data.Details;

      }

    },
      error => console.log(error));
  }
  Designationlist1: [];
  sectionchange(secval) {


    if (secval == "Approve") {
      this.Designationlist1 = [];
      this.Offersli1 = [];
      this.crohow.srDesigName.setValue('');
      this.crohow.srOffName.setValue('');
      this.getdesignations(secval);

    } 
    else {
      this.Designationlist = [];
      this.Offersli = [];
      this.sendApprovalform.controls.sdDesigName.setValue('');
      this.sendApprovalform.controls.sdOffName.setValue('');
      this.getdesignations(secval);
    }
  }
  Offersli1:any[];
  getdesignations(desigval) {
    const req = new InputRequest();
    req.TYPEID = "DD_OFFICER_NAME";
    req.USER_NAME = this.logUserName;
    this.showloader = true;
    
      req.INPUT_01 = this.crohow.srWorkLocType.value;
      req.INPUT_02 = this.crohow.srSectionName.value;
    

    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.Designationlist1 = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.Designationlist1 = [];
      }
    },
      error => console.log(error));

  }
  Previewfunction() {

  }
  LocationChange(gtval) {

    this.LoadSections(gtval);
  }
  desgchange(nameval) {



    this.loadofficers(nameval);
  }
  fdDtl:boolean=false;
  edDtl:boolean=true;
  loadofficers(offval) {
    const req = new InputRequest();

    
    if (offval == 'send') {
      this.Offersli = [];
      this.sendApprovalform.controls.sdOffName.setValue('');
      this.showloader = true;

      req.TYPEID = "DD_DESIGNATION";
      req.INPUT_01 = this.sendApprovalform.controls.sdDesigName.value;
      req.INPUT_02 = this.sendApprovalform.controls.sdSectionName.value;
      req.INPUT_03 = this.sendApprovalform.controls.sdWorkLocType.value;
      req.USER_NAME = this.logUserName;
    }
    else {
      this.Offersli1 = [];
      this.crohow.srOffName.setValue('');
      this.showloader = true;
      req.TYPEID = "DD_DESIGNATION";
      req.INPUT_01 = this.crohow.srDesigName.value;
      req.INPUT_02 = this.crohow.srSectionName.value;
      req.INPUT_03 = this.crohow.srWorkLocType.value;
      req.USER_NAME = this.logUserName;

    }
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Offersli1 = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.Offersli = null;
      }
    },
      error => console.log(error));
  }
  Backfun()
  {

    this.fdDtl=true;
    this.edDtl=false;
  }
  SubmitAddDetails(val)
  {
    this.CRsubmit = true;

   
this.showloader=true;
    this.CashReceiptDtl = [];
    const req = new InputRequest();

    this.CashReceiptDtl =[];
    req.DIRECTION_ID="40";
    req.TYPEID = "105";
     
    req.INPUT_01 =this.workLocationCode; 
     
      //req.INPUT_04 = this.crohow.depositer.value; 
      req.INPUT_05 = this.crohow.Amount.value; 
      
  
      req.INPUT_07 = this.crohow.cgst.value; 
      req.INPUT_08 = this.crohow.sgst.value; 
      req.INPUT_09 = this.crohow.total.value; 
         
     req.INPUT_10 = this.crohow.Receipt.value; 
     req.INPUT_11 = this.datef.format(this.crohow.RDate.value);

    // req.INPUT_12 = this.cr.commodity.value; 
    // req.INPUT_13 = this.cr.withdrawnMTS.value; 
    // req.INPUT_14 = this.cr.withdrawnKg.value;      
    // req.INPUT_15 = this.cr.quantityRs.value; 
    // req.INPUT_16 = this.cr.storageMonths.value;

    // req.INPUT_17 = this.cr.weeks.value; 
    // req.INPUT_18 = this.cr.pageno.value; 
    // req.INPUT_19 = this.datef.format(this.cr.hodate.value);      
    // req.INPUT_20 = this.cr.storageCharge.value; 
    // req.INPUT_21 = this.cr.rateofinsuranceCharge.value;

    
    // req.INPUT_23 = this.cr.Insurancecharges.value; 
   
    // req.INPUT_25 = this.cr.Rebate.value; 
  
    // req.INPUT_22 = this.cr.whcharges.value; 
    req.INPUT_24 = this.cr.miscellaneouscharges.value; 
    req.INPUT_26 = this.crohow.recparticulars.value; 

 
    req.INPUT_30 = this.crohow.srWorkLocType.value;
    req.INPUT_31 = this.crohow.srSectionName.value;
    req.INPUT_32 = this.crohow.srOffName.value;
     
    if (sessionStorage.getItem("logUserworkLocationCode").includes('H')) {
      req.INPUT_33 = sessionStorage.getItem("logUserSectionID");
      req.INPUT_28 = sessionStorage.getItem("logUserworkLocationtype");
      
    }
    else {
      req.INPUT_33 = sessionStorage.getItem("logUserworkLocationCode");
      req.INPUT_28 = sessionStorage.getItem("logUserworkLocationtype");
    } 
  
    // req.INPUT_29 =  this.rebid;
    // req.INPUT_30=   this.cr.quantityRs.value; 

    req.INPUT_29 =   this.logUserName;
    //req.INPUT_10 = this.datef.format(this.sr.InvDt.value);
  

    req.USER_NAME=  this.logUserName;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "CashReceipt40").subscribe(data => {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}  
      if (data.StatusCode == "100") {              
          let result = data.Details[0];
          Swal.fire('success', "Cash Receipt Form Saved Successfully !!!", 'success'); 
          this.CashReceiptForm.reset();
          this.AddSCModal.hide();
          //this.GetDetails();
          }
          else
          {
            Swal.fire('warning', data.StatusMessage, 'warning');
          }
    },
      error => console.log(error)); 
  }

  radname = "1";
  reqapp(val) {
    if (val == '1') {
      this.radname = "1";
      this.LoadAssetsList("REQUEST");
    }
    if (val == '2') {
      this.radname = "2";
      this.LoadAssetsList("DONE");
    }
    if (val == '0') {
      this.radname = "0";
      this.LoadAssetsList("APPROVAL");
    }
  }

  reqid:any;
  
  viewclicked1(event) {
    // this.rowseledted = event.data;
this.reqid= event.node.data.receipT_NO;
    this.CRT = event.node.data.subcategorY_NAME;
    this.RP = event.node.data.receiveD_PARTICULARS;
    this.RN = event.node.data.wH_RECEIPT_NO;
    this.DATE = event.node.data.date;
    this.Amount = event.node.data.suM_OF_RS;
    this.TOTAL = event.node.data.total;

    this.CGST = event.node.data.cgst;
    this.SGST = event.node.data.sgst;

    this.MC = event.node.data.missC_CHARGES;





     this.secname = event.node.data.froM_DEPARTMENT;
     this.desig = event.node.data.froM_OFFICER_DESIGNATION;
     this.offname = event.node.data.froM_EMP_NAME;


        if(this.logUserrole == "2" || this.logUserrole == "1" || this.logUserrole == "33" || this.logUserrole == "38" )
     {
this.Frwdopt=false;
     }else{this.Frwdopt=true;}
     this.mrPreviewModal1.show();

  }

 Frwdopt:boolean=false;
 
  historylist: any[];
  requestid: any;
  History(ROW): void {
    this.requestid = ROW.data.form_id;
    this.showloader = true;
    // const data = row.rowData;
    const req = new InputRequest();
    this.showloader = true;
    req.INPUT_01 = "DEADSTOCK_LIST";
    req.INPUT_03 = this.requestid;
    req.INPUT_02 = "HISTORY";
    this.service.postData(req, "GetDeadStockDetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        // this.historyempModal.show();
        this.historylist = data.Details;
      }
      else {
        this.historylist = [];
        this.showloader = false;
        Swal.fire("info", "No History Found", "info");
      }
    },
      error => console.log(error));
  }
  sereqid: any; wheid: any; secname: any; desig: any; offname: any;
  sendclicked(event) {

    //this.wheid=event.data.wH_ID;
    this.sereqid = event.data.asseT_MANAGEMENT_ID;

    this.secname = event.data.froM_DEPARTMENT;
    this.desig = event.data.froM_OFFICER_DESIGNATION;

    // this.offname= event.data.officeR_NAME;
    this.SendApprovalModal.show();
  }
  relesesec: any;
  sec: any; desg: any; offnme: any; loctype: any; locname: any; officernme: any; whd: any; req: any;

  pushbackClicked1(event) {
    //this.wheid=event.data.wH_ID;



    this.sec = event.data.froM_DEPARTMENT;

    this.req = event.data.asseT_MANAGEMENT_ID;
    // this.desg=event.data.officeR_DESIGNATION;
    this.offnme = event.data.froM_OFFICER_CODE;
    this.loctype = event.data.froM_DEPT_ID;
    this.locname = event.data.froM_DEPT_TYPE;
    //this.officernme=event.data.officeR_NAME
    this.apprModal1.show();
  }
  empaddarray:any;
  pushbackokclick() {
    const req = new InputRequest();
    this.showloader = true;
    req.TYPEID = "404";
    req.DIRECTION_ID="40";
    req.INPUT_01 = this.req;
    // req.INPUT_02 =this.req;
    req.INPUT_02 = this.loctype;
    // req.INPUT_03 = this.loctype;

    req.INPUT_06 = this.offnme;
    req.INPUT_05 = sessionStorage.getItem("logUserworkLocationtype");
    req.INPUT_07 = this.locname;
    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "CashReceipt40").subscribe(data => {
      this.empaddarray = data;
      if (this.empaddarray.StatusCode == "100") {
        Swal.fire("success", "Record was pushbacked Successfully", "success");
        this.apprModal1.hide();
        this.showloader = false;
        //this.addModal.hide();
        this.reloadCurrentRoute();
      }
      //}
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");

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
  rstatus: any;

  viewclicked(event) {
    // this.rowseledted = event.data;
    // this.rejloc = false;
    // this.loc = false;
    // this.previewdetails = true;
    // this.next = false;
    this.CRT = event.node.data.subcategorY_NAME;
    this.RP = event.node.data.receiveD_PARTICULARS;
    this.RN = event.node.data.wH_RECEIPT_NO;
    //this.DATE = event.node.data.rate;
    this.Amount = event.node.data.suM_OF_RS;
    this.TOTAL = event.node.data.total;
    // this.maintenance = event.node.data.maintenancE_STATUS;
    // this.maintenancedate = event.node.data.maintenancE_UPTO;
    // this.reqid = event.node.data.asseT_MANAGEMENT_ID;
    // this.rstatus = event.node.data.statuS_TEXT;
    // this.secname = event.node.data.froM_DEPARTMENT;
    // this.desig = event.node.data.froM_OFFICER_DESIGNATION;
    // this.offname = event.node.data.officeR_NAME;
    this.mrPreviewModal1.show();

  }


  cancelclicked(event) {


    this.cancelapprModal.show();
    this.requestid = event.data.asseT_MANAGEMENT_ID;

  }

  
  Sendsubmit() {
    if (this.sendApprovalform.controls.sdWorkLocType.value == "" || this.sendApprovalform.controls.sdWorkLocType.value == null || this.sendApprovalform.controls.sdWorkLocType.value == undefined) {
      Swal.fire("info", "Please select Worklocationtype Name", "info");
      this.showloader = false;
      return;
    }
    if (this.sendApprovalform.controls.sdSectionName.value == "" || this.sendApprovalform.controls.sdSectionName.value == null || this.sendApprovalform.controls.sdSectionName.value == undefined) {
      Swal.fire("info", "Please select Section", "info");
      this.showloader = false;
      return;
    }


    if (this.sendApprovalform.controls.sdDesigName.value == "" || this.sendApprovalform.controls.sdDesigName.value == null || this.sendApprovalform.controls.sdDesigName.value == undefined) {
      Swal.fire("info", "Please Select Designation", "info");
      this.showloader = false;
      return;
    }

    if (this.sendApprovalform.controls.sdOffName.value == "" || this.sendApprovalform.controls.sdOffName.value == null || this.sendApprovalform.controls.sdOffName.value == undefined) {
      Swal.fire("info", "Please Select Officername", "info");
      this.showloader = false;
      return;
    }

    if (this.sendApprovalform.controls.sdoffremarks.value == "" || this.sendApprovalform.controls.sdoffremarks.value == null || this.sendApprovalform.controls.sdoffremarks.value == undefined) {
      Swal.fire("info", "Please enter Remarks", "info");
      this.showloader = false;
      return;
    }
    const req = new InputRequest();
    this.showloader = true;

    req.TYPEID = "405";
    req.INPUT_01 = this.sereqid;
    // req.INPUT_02=this.sereqid;
    req.INPUT_02 = this.sendApprovalform.controls.sdSectionName.value;
    req.INPUT_04 = this.sendApprovalform.controls.sdoffremarks.value;
    req.INPUT_06 = this.sendApprovalform.controls.sdOffName.value;
    // req.INPUT_08= this.Worklocname;
    req.INPUT_07 = this.sendApprovalform.controls.sdWorkLocType.value;

    req.INPUT_08 = this.datef.format(this.sendApprovalform.controls.SENDDUE_DATE.value);
    req.INPUT_09 = this.sendApprovalform.controls.Saction.value;
    req.INPUT_10 = this.sendApprovalform.controls.SPriority.value;
    req.INPUT_11 = this.sendApprovalform.controls.SRemarks.value;
    req.INPUT_12 = sessionStorage.getItem("logUserworkLocationCode");

    req.INPUT_05 = sessionStorage.getItem("logUserworkLocationtype");

    req.USER_NAME = this.logUserName;

    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "ChemicalManagementFun").subscribe(data => {
      this.empaddarray = data;
      if (this.empaddarray.StatusCode == "100") {
        Swal.fire("success", "Request Sent to " + this.empaddarray.Details[0].officeR_NAME, "success");
        this.SendApprovalModal.hide();
        this.showloader = false;
        this.reloadCurrentRoute();
      }
      else {

        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));

  }


  

  Downloadpdf(val) {
    console.log(val);
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "40";
    req.TYPEID = "CASH_GET"
    req.INPUT_01 = val; 


    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "CashReceipt"+"_" +val+ ".pdf";
        document.body.appendChild(l);
        l.click();
        document.body.removeChild(l);


      }
      else
        Swal.fire('warning', data.Reason, 'warning');

    },
      error => console.log(error));

    
  }

  			//date start
        minDate: string;
        getCurrentDate(): Date {
            return new Date();
        }
        //date end


}
 