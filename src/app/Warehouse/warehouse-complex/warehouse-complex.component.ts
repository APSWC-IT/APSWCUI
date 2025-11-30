import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup,FormControl, Validators } from '@angular/forms';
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

@Component({
  selector: 'app-warehouse-complex',
  templateUrl: './warehouse-complex.component.html',
  styleUrls: ['./warehouse-complex.component.css']
})
export class WarehouseComplexComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");  
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  isAdmin = sessionStorage.getItem("logUserAdmin");
  isWHManager = sessionStorage.getItem("isWHManager");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView"); 

  public components;
  defaultColDef: any = [];
  gridColumnApi: any = [];
  gridApi: any = [];
  WCDtl: any = [];

  public components1;
  defaultColDef1: any = [];
  gridColumnApi1: any = [];
  gridApi1: any = [];
  ViewDtl: any = [];
  showloader: boolean = false;
  
  SaveWCDtl: any = [];
  frameworkComponents: any;   
  frameworkComponents1: any;  
  WarehouseComplexForm: FormGroup;
  ShopForm:FormGroup;
  ShopViewForm:FormGroup;
  //loader: boolean = true;
  public WHsubmitted: boolean = false;
  public WHsubmit: boolean = false;
  
  wcgrid: boolean=false;
  CasteDocument: boolean=false;
  whlist:any=[];
  religions:any=[];
  WhComplexCode:any;
  communities: any = [];

  WhCode:any;

  WhPath:any;
  CastePath:any;
  PhyHCPath:any;
  rentPath:any;

  seldocpath: any;
  seldoctype: string = "";
  seldoctype2: string = "";
  Docpath: any;
  Authstatus: any;
  seldoccat: string = "";
  NgbDateStruct: any;
  preview_Castedoc: any;
  preview_PhyHCdoc:any; 
  preview_Rentdoc:any;
  preview_WHdoc: any;
  preview_pohoto: any;
  doc_change: boolean = false;
  public progressC: number;
  public messageC: string;

  public progressW: number;
  public messageW: string;

  public progressP: number;
  public messageP: string;

  public progressR: number;
  public messageR: string;

  WCname:any;
  Whname:any;
  flors:any;
  shops:any;
  dname:any;

  txtShop:any;  
  txtflr:any;
  Ownername:any;
  txtPh:any;
  ddlReligion:any;
  ddlcaste:any;
  
 
  Castedoc:any;
  txtPan:any;
  txtAdh:any;
  //txtAdd:any;
  Acqdoc:any; 
  txtGAA:any;
  //RentPerMonth:any;
  txtSpace:any;
  txtSecDeposit:any;
  //txtRentAdvance:any;

  AgrStrDate:any;
  AgrEndDate:any;
  txtPercentage:any; 

  Pincode:any;
  ddlstate:any;
  ddldist:any;
  area:any;
  ddlmdl:any;
  ddlVillage:any;
  hno:any;
  street:any;
  RentInAdv:any;
  IsPhyHC:any;
  PhyHcdoc:any; 

  states:any=[];
  districts: any = [];
  nmandals: any = [];
  nvillages: any = [];
  urlist:any=[];
  Pincodedata: any[] = [];

  ShopRentForm:FormGroup;
  

  ShopNo:any;
  FloorNo:any;
  Sqft:any;
  WonerName:any;
  ComplexName:any;
  WHName:any;
  

  get wc() { return this.WarehouseComplexForm.controls }
  get sp() { return this.ShopForm.controls } 
  get sr() { return this.ShopRentForm.controls }   

  //warehousE_CODE regioN_CODE: 
    columnDefs = [
      { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false,suppressSizeToFit: false },
      { headerName: 'Warehouse Name', width: 300, field: 'warehousE_NAME', cellRenderer: 'actionrender',suppressSizeToFit: false },   
      { headerName: 'Shopping Complex Name',  width: 380, field: 'compleX_NAME',suppressSizeToFit: false },
      { headerName: 'Number of Shops',  width: 200, field: 'nO_OF_SHOPS',suppressSizeToFit: false },
      { headerName: 'Number of Flors',  width: 200, field: 'nO_OF_FLOORS',suppressSizeToFit: false },       
    ]

//documenT_UPLOAD: suB_CASTE: ,caste: 
    columnDefs1 = [
      { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer'},
      { headerName: 'Warehouse  Name', width: 250, field: 'warehousE_NAME' },   
      { headerName: 'Shopping Complex Name',  width: 300, field: 'compleX_NAME' },
      
      { headerName: 'Shop  Number',  width: 200, field: 'shoP_NO', 
      onCellClicked: this.makeCellClicked.bind(this),
      cellRenderer: function (params) {
          return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "Shop  Number", headerTooltip: "Shop  Number",
      },

      { headerName: 'Shop Floor',  width: 200, field: 'shoP_FLOOR' }, 
      { headerName: 'Space in Sqft',  width: 200, field: 'spacE_IN_SQFT'}, 

      { headerName: 'Name of the Lessee',  width: 180, field: 'namE_OF_THE_LESSE' },
      { headerName: 'Aadhar No',  width: 180, field: 'aadhaR_NUMBER' },    
      { headerName: 'Phone No',  width: 180, field: 'phonE_NUMBER' }, 
      { headerName: 'Pan No',  width: 180, field: 'paN_NUMBER' }, 

      { headerName: 'Religion',  width: 180, field: 'religioN_NAME' },
      { headerName: 'State',  width: 180, field: 'iteM_NAME' },
      { headerName: 'District',  width: 180, field: 'districT_NAME' },      
      { headerName: 'Mandal',  width: 180, field: 'mmC_NAME' },
      { headerName: 'Village',  width: 180, field: 'warD_VILLAGE_NAME' },
      { headerName: 'Street Name',  width: 180, field: 'streeT_NAME' },
      { headerName: 'House No',  width: 180, field: 'housE_NO' }, 
              
             { headerName: "Goodwill Amount Transaction", width: 450,
        children:[
          { headerName: 'Goodwill Amount',  width: 200, field: 'godowN_AUXATION_AMT' },
          { headerName: 'Type',  width: 100, field: 'auX_TYPE' },
          { headerName: 'Number',  width: 150, field: 'auX_NUMBER' },      
          { headerName: 'Date',  width: 100, field: 'auX_DATE' },
           ]   
      }, 
      
      { headerName: "Security Deposit Transaction", width: 450,
      children:[
      { headerName: 'Security Deposit',  width: 150, field: 'securitY_DEPOSIT' },
      { headerName: 'Type',  width: 100, field: 'deposiT_TYPE' },
      { headerName: 'Number',  width: 150, field: 'deposiT_NUMBER' },       
      { headerName: 'Date',  width: 100, field: 'depositE_DATE' },
        ]   
      },

      { headerName: "Rent in Advance Transaction", width: 450,
      children:[
      // { headerName: 'Rent Per Month',  width: 150, field: 'renT_PER_MONTH' }, 
      { headerName: 'Award Rent',  width: 100, field: 'awarD_RENT' },
      { headerName: 'no Of Months Advance',  width: 100, field: 'nO_OF_MONTHS_ADVANCE' },
      { headerName: 'Total Advance Amount Paid',  width: 100, field: 'advancE_PAID' },
      { headerName: 'Type',  width: 100, field: 'montH_TYPE' },
      { headerName: 'Number',  width: 150, field: 'montH_NUMBER' },       
      { headerName: 'Date',  width: 100, field: 'montH_DATE' },
        ]   
      },
 

    { headerName: "1st Agreement 5Yrs- 10%", width: 300,
    children:[
    { headerName: ' From Date',  width: 150, field: 'fiR_AGG_TEN_PAID_FROM_DATE' },
    { headerName: 'To Date',  width: 150, field: 'fiR_AGG_TEN_PAID_TO_DATE' },
    { headerName: 'After Enhancement Of Rent Amount',  width: 300, field: 'amounT_1_10'},
    ]
  },

  { headerName: "1st Agreement 5Yrs- 33% ,1/3% ", width: 300,
    children:[
    { headerName: 'From Date',  width: 150, field: 'fiR_AGG_TTHREE_PAID_FROM_DATE'  },
    { headerName: 'To Date',  width: 150, field: 'fiR_AGG_TTHREE_PAID_TO_DATE'  },
    { headerName: 'After Enhancement Of Rent Amount',  width: 300, field: 'amounT_1_33'},
  ]},

  { headerName: "2nd Agreement 3Yrs- 10% ", width: 300,
    children:[
    { headerName: 'From Date',  width: 150, field: 'seC_AGG_TEN_PAID_FROM_DATE' },

    { headerName: 'To Date',  width: 150, field: 'seC_AGG_TEN_PAID_TO_DATE' },
    { headerName: 'After Enhancement Of Rent Amount',  width: 300, field: 'amounT_2_10'},
  ]},

  { headerName: "2nd Agreement 3Yrs- 33% ,1/3%  ", width: 300,
    children:[
    { headerName: 'From Date',  width: 150, field: 'seC_AGG_TTHREE_PAID_FROM_DATE'  },
    { headerName: 'To Date',  width: 150, field: 'seC_AGG_TTHREE_PAID_TO_DATE'  },
    { headerName: 'After Enhancement Of Rent Amount',  width: 300, field: 'amounT_2_33'},
   ]},

   { headerName: "3rd Agreement 3Yrs- 10%", width: 300,
    children:[
    { headerName: 'From Date',  width: 150, field: 'thirD_AGG_TEN_PAID_FROM_DATE'  },

    { headerName: 'To Date',  width: 150, field: 'thirD_AGG_TEN_PAID_TO_DATE'  },
    { headerName: 'After Enhancement Of Rent Amount',  width: 300, field: 'amounT_3_10'},
  ]},

  { headerName: "3rd Agreement 3Yrs- 33% ,1/3%", width: 300,
    children:[
    { headerName: 'From Date',  width: 150, field: 'thirD_AGG_TTHREE_PAID_FROM_DATE'  },

    { headerName: 'To Date',  width: 150, field: 'thirD_AGG_TTHREE_PAID_TO_DATE'  },
    { headerName: 'After Enhancement Of Rent Amount',  width: 300, field: 'amounT_3_33'},
    ]},

      { headerName: 'Present Rent Rs.',  width: 200, field: 'presenT_RENT' },
      { headerName: 'Remarks',  width: 200, field: 'remarks' },     
      {
        headerName: 'Download', width: 100, field: 'download', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClicked1.bind(this),
        cellRenderer: function (params) {
          return '<u style="color:blue">' + params.value + '</u>';
        },
        tooltipField: "Download ", headerTooltip: "Download"
      },

    ]
  
    @ViewChild('shopModal') public shopModal: ModalDirective;
    @ViewChild('ViewModal') public ViewModal: ModalDirective;
    @ViewChild('AddSCModal') public AddSCModal: ModalDirective; 
    @ViewChild('shopRentModal') public shopRentModal: ModalDirective;  
    
    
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

      addhtml = '<span class="dropdown-item text-center editClick"><i class="fa fa-edit"></i> Add Shop</span>';
     // renthtml = '<span class="dropdown-item text-center RentClick"><i class="fa fa-eye"></i> Rent Receipt Particulars</span>'; 

      viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>'; 

      this.components = {
        rowIdRenderer: function (params) {
          return '' + (params.rowIndex + 1);
        },  
  
        actionrender: function (params) {  
          var eSpan3 = document.createElement('div');  
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + addhtml+ viewhtml+
            '</div>';  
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
  }//end of constructer

  @ViewChild('agGrid') agGrid: AgGridAngular; 
  @ViewChild('agGrid1') agGrid1: AgGridAngular; 
  ngOnInit(): void {
    
    this.WarehouseComplexForm = this.formBuilder.group({
      Whname:[null, Validators.required],
      WCname: ['', Validators.required],
      shops: ['', [Validators.required]],   
      flors: ['', [Validators.required]],  
      //flors: ['', [Validators.required, Validators.minLength(3)]],        
        })

      this.ShopForm=this.formBuilder.group({     
      txtShop:['', Validators.required],
      txtflr:['', Validators.required],
      txtSpace:['', Validators.required],
      Ownername:['', Validators.required],
      txtPh:['', [Validators.required, Validators.minLength(10), Validators.pattern('[6-9]\\d{9}')]],
      txtAdh:['', Validators.required],
      txtPan:['',],
      ddlReligion:[null, Validators.required], 

      ddlcaste:[null,Validators.required], 
      CastedocHidden:[''],   
      Castedoc:['',], 

      IsPhyHC:['',], 
      PhyHcdoc:['',], 

      ddlstate:['', Validators.required],  
      Pincode:['', Validators.required],     
      ddldist:['', Validators.required],
      area:['', Validators.required],
      ddlmdl:['', Validators.required],
      ddlVillage:['', Validators.required], 
      hno:['', Validators.required],
      street:['', Validators.required],
      txtGAA:[''],
      GAAamounttype:[''],
      GAATrsnssction:[''],
      GodownDate:[''],
      //RentPerMonth:['', Validators.required],
      txtSecDeposit:['', Validators.required],
      SDamounttype:['',Validators.required],
      SDTrsnssction:['',Validators.required],
      SDDate:['',Validators.required],
      RentInAdv:['', Validators.required],
      Rentinadvanceamounttype:['',Validators.required], 
      RIATrsnssction:['',Validators.required],
      RIADate:['',Validators.required], 
      awardrent:['',Validators.required], 
      
      AgrStrDate:[null],
      AgrEndDate:[null],
      txtPercentage:[''],

      WHdocument:[''],
      Acqdoc:['',],

      FstAgrFrmDt:[null],
      FstAgrToDt:[null],
      FstAgrFrmDt1:[null],
      FstAgrToDt1:[null],

      SecAgrFrmDt:[null],
      SecAgrToDt:[null],
      SecAgrFrmDt1:[null],
      SecAgrToDt1:[null], 

      ThreeAgrFrmDt:[null],
      ThreeAgrToDt:[null],
      ThreeAgrFrmDt1:[null],
      ThreeAgrToDt1:[null],



      aamt1:[null],
      aamt2:[null],
      aamt3:[null],
      aamt4:[null],

      aamt5:[null],
      aamt6:[null],

      rentrs:['',],
      remarks:['',],
    })

    this.ShopRentForm = this.formBuilder.group({
      month:[null, Validators.required],
      year: [null, Validators.required],
      cashrecno: ['', Validators.required],
      invno: ['', [Validators.required]],   
      InvDt: ['', [Validators.required]], 

      rentrs:['', [Validators.required]], 
      sgst:['', [Validators.required]], 
      cgst:['', [Validators.required]], 
      totalClaimeRent:['', [Validators.required]], 
      totalRecvRent:['', [Validators.required]],
      outStanding:['', [Validators.required]],

      totalamt:['', [Validators.required]],
      AmtTrnType:['', [Validators.required]],
      traNo:['', [Validators.required]],
      transDt:['', [Validators.required]],

      horcno:['', [Validators.required]],
      horcDt:['', [Validators.required]],
      difference:['', [Validators.required]],
      Rentdoc:['',],
      remarks:['',],
      })

   this.LoadWhDetails(); 
   this.LoadReligions();
   this.LoadCommunities();//cast ddl
   this.LoadStates();
   this.LoadDistricts();
   this.LoadurFlags();//Area ddl
  }//end of ngPageonInit

  LoadWhDetails() {    
    const req = new InputRequest();   
    req.TYPEID = "Warehouses";  
    req.INPUT_08 = "1"; 
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}  
      if (data.StatusCode == "100") {
      this.whlist = data.Details;
      //this.WhCode=this.whlist.WAREHOUSE_CODE;
      }
    },
      error => console.log(error));    
   }

  LoadReligions() {
    this.service.getData("GetReligions").subscribe(data => {
        if (data.statusCode == "401") {
            Swal.fire('warning', 'UnAuthorized User', 'warning');
            this.router.navigate(['/Login']);
            return;
        }
        if (data.StatusCode == "100") {
            this.religions = data.Details;
        }
    }, error => console.log(error));
   }

   LoadCommunities() {
    this.service.getData("GetCommunities").subscribe(data => {

      if(data.statusCode == "401"){ this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.communities = data.Details;
      }
    },
      error => console.log(error));
  }

  LoadStates() {
    this.service.getData("GetStates").subscribe(data => {
      if(data.statusCode == "401"){ this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.states = data.Details;
      }
    },
      error => console.log(error));
  }

  LoadDistricts() {    
    this.service.getData("GetDistricts").subscribe(data => {
      if(data.statusCode == "401"){ this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.districts = data.Details;
      }
    },
      error => console.log(error));
  }

  //Area ddl
  LoadurFlags() {
    this.service.getData("GetAreaTypes").subscribe(data => {
      if(data.statusCode == "401"){ this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.urlist = data.Details;
      }
    },
      error => console.log(error));
  }

  LoadMandals(distval: string, areaval: string) {   
    if (this.Pincodedata.length == [].length) {   
      const req = new InputRequest();  
      req.INPUT_01 = areaval;
      req.INPUT_02 = distval;
      this.service.postData(req, "GetMandlas").subscribe(data => {    
        if(data.statusCode == "401"){ this.router.navigate(['/Login']);return;}  
         if (data.StatusCode == "100") {         
            this.nmandals = data.Details;
           }
      },
        error => console.log(error)); 
    }
    else {
      
        this.nmandals = this.Pincodedata.filter(m => m.id == this.sp.area.value);
        this.nmandals = this.nmandals.filter(
          (thing, i, arr) => arr.findIndex(t => t.mmC_CODE === thing.mmC_CODE) === i
        );
      }

  }

  LoadVillages(distval: string, manval: string) {    
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_02": distval, "INPUT_03": manval }
    this.service.postData(obj, "GetVillages").subscribe(data => {     
      if(data.statusCode == "401"){ this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {      
          this.nvillages = data.Details;
      }
    },
      error => console.log(error));
  }

  DistrictChange() {    
    if(this.sp.ddldist.value && this.sp.area.value)
        this.LoadMandals(this.sp.ddldist.value, this.sp.area.value)
      }

  MandalChange(){
            this.LoadVillages(this.sp.ddldist.value, this.sp.ddlmdl.value)
     }
       
   BindData(params) {
  //this.wcgrid=true;  
  this.gridApi = params.api;
  this.gridColumnApi = params.columnApi;
  params.api.sizeColumnsToFit();  
 // params.api.setRowData(this.WCDtl); 
  this.GetWarehouseComplexData();    
   }  

  BindData1(params) {   
  this.gridApi1 = params.api;
  this.gridColumnApi1 = params.columnApi; 
 // params.api.sizeColumnsToFit(); 
  // this.ViewShopData();  
  }  

GetWarehouseComplexData() {
  this.wcgrid=true; 
  this.showloader=true;
  const req = new InputRequest();  
  req.TYPEID = "GET_COMPLEX_DETAILS"; 
  //let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode }
  this.service.postData(req, "ComplexDataGet").subscribe(data => {    
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;} 
      if (data.StatusCode == "100") {
        
      this.WCDtl = data.Details;
      this.gridApi.setRowData(this.WCDtl);
    }
    else {
      console.log(data.StatusMessage);
      this.gridApi.setRowData([]);
    }
  },
    error => console.log(error));


    this.showloader=false;
  }

ViewShopData() {  
  const req = new InputRequest(); 
  this.showloader=true; 
  req.TYPEID = "GET_COMPLEX_SHOP_DETAILS"; 
  req.INPUT_01=this.WhComplexCode;  
  this.service.postData(req, "ComplexDataGet").subscribe(data => {    
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;} 
      if (data.StatusCode == "100") {
      this.ViewDtl = data.Details;
      this.gridApi1.setRowData(this.ViewDtl);
    }
    else {
      console.log(data.StatusMessage);
      this.gridApi1.setRowData([]); 
    }
  },
    error => console.log(error));


    this.showloader=false;
  }

dataclicked(params) { 
  //buttonRenderer
  if (params.colDef.cellRenderer == "actionrender") {
    if (params.event.target.classList.value == "dropdown-item text-center editClick" || params.event.target.classList.value == "fa fa-edit") {
      this.AddShop(params);
    }
    if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-eye") {
      this.ViewShop(params);
    } 
    if (params.event.target.classList.value == "dropdown-item text-center rentClick" || params.event.target.classList.value == "fa fa-eye") {
      this.ShopRent(params);
    }     
  }
 }

//Save Warehouse Complex details  SUB_CASTE
  WCSave() {      
    this.WHsubmit = true; 
    this.showloader=true;
    if (this.WarehouseComplexForm.invalid)
      {
      return false;
      }

    const req = new InputRequest(); 
    req.TYPEID="315"; 
    req.INPUT_01 = this.wc.Whname.value;
    req.INPUT_02 = "";
    req.INPUT_03 = this.wc.WCname.value;
    req.INPUT_04 = this.wc.shops.value;
    req.INPUT_05 = this.wc.flors.value;
    req.USER_NAME=  this.logUserName;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "ComplexInsert").subscribe(data => {      
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}  
      if (data.StatusCode == "100") {
          this.SaveWCDtl = data.Details;          
          Swal.fire('success', "Warehouse Complex Registration Details Saved Successfully !!!", 'success'); 
          this.GetWarehouseComplexData(); 
          this.ClearWCField(); 
          this.LoadWhDetails(); 
            
          //let result = data.Details[0];
          //this.WhComplexCode=this.SaveWCDtl.WAREHOUSE_CODE;
           /* if (this.SaveWCDtl.RTN_ID == 1) {              
              Swal.fire('success', "Warehouse Complex Registration Details Saved Successfully !!!", 'success');  
            }
            else
              Swal.fire('warning', this.SaveWCDtl.STATUS_TEXT, 'warning');*/
          }
          else
            Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error)); 


      this.showloader=false;
  }
  

  AddShop(wcn) 
  { 
    //this.WHsubmitted=true;       
    const data = wcn.data;  
    this.WhCode=data.warehousE_CODE; 
    this.WhComplexCode=data.compleX_CODE;        
    this.shopModal.show();
  }

  ViewShop(Vs) 
  {        
    const data1 = Vs.data;      
    this.WhCode=data1.warehousE_CODE; 
    this.WhComplexCode=data1.compleX_CODE; 
     this.ViewShopData(); 
     this.ViewModal.show();        
  }

  ShopRent(Rt) 
  {        
    const data1 = Rt.data;  
    this.WhCode=data1.warehousE_CODE; 
    // this.WhComplexCode=data1.compleX_CODE; 
    // this.ViewShopData(); 
     this.shopRentModal.show();        
  }

  SaveShop() {
        this.WHsubmitted=true;
        this.showloader=true;
        if(this.ShopForm.invalid)
        {
          return false;
        }  
        const req = new InputRequest();  
        req.TYPEID="316";
        req.INPUT_01 = this.WhCode;//this.wc.Whname.value;
        req.INPUT_02 = this.WhComplexCode;
        req.INPUT_03 = this.sp.txtShop.value;
        req.INPUT_04 = this.sp.txtflr.value;
        req.INPUT_05 = this.sp.Ownername.value;
        req.INPUT_06 = this.sp.txtPh.value;
        req.INPUT_07 = this.sp.ddlReligion.value;
        req.INPUT_08 = this.sp.txtPan.value;
        req.INPUT_09 = this.sp.txtAdh.value;



        req.INPUT_10 = this.sp.aamt1.value; 
        req.INPUT_11 =this.sp.aamt2.value; //this.WhPath;//Ware house doc RentPerMonth



        req.INPUT_12 = this.sp.txtGAA.value; 
        req.INPUT_13 = this.sp.txtSpace.value;
        req.INPUT_14 = this.sp.txtSecDeposit.value;
        //req.INPUT_15 = this.sp.txtRentAdvance.value;
        req.INPUT_15= this.sp.RentInAdv.value;

        req.INPUT_16 =this.sp.aamt3.value;  //this.datef.format(this.sp.AgrStrDate.value);
        req.INPUT_17= this.sp.aamt4.value; //this.datef.format( this.sp.AgrEndDate.value);

        
        req.INPUT_18 = this.sp.aamt5.value;//this.sp.txtPercentage.value;

        if(this.sp.ddlcaste.value=="1")//OC
        req.INPUT_19= ""//caste doc
        else
        req.INPUT_19=  this.CastePath;//caste doc

        req.INPUT_20 = this.sp.ddlcaste.value;
        req.INPUT_21 = this.sp.ddlstate.value;
        req.INPUT_22 = this.sp.ddldist.value;
        req.INPUT_23 = this.sp.area.value;
        req.INPUT_24 = this.sp.ddlmdl.value;
        req.INPUT_25 = this.sp.hno.value;
        req.INPUT_26 = this.sp.street.value;
        req.INPUT_27 = this.sp.Pincode.value;
        req.INPUT_28 = this.sp.ddlVillage.value;  
        req.INPUT_29 = this.sp.IsPhyHC.value;
        req.INPUT_30 =this.PhyHCPath; 


        req.INPUT_31 = this.sp.aamt6.value;//"0";//this.sp.RentPerMonth.value;

        req.INPUT_32 = this.sp.GAAamounttype.value;
        req.INPUT_33 = this.sp.GAATrsnssction.value;
        req.INPUT_34 = this.datef.format(this.sp.GodownDate.value);
        req.INPUT_35 = this.sp.Rentinadvanceamounttype.value;
        req.INPUT_36 = this.sp.RIATrsnssction.value;
        req.INPUT_37 =  this.datef.format(this.sp.RIADate.value);
        req.INPUT_38 =  this.sp.SDamounttype.value;
        req.INPUT_39 = this.sp.SDTrsnssction.value;
        req.INPUT_40 = this.datef.format(this.sp.SDDate.value);
        req.INPUT_41 = this.sp.awardrent.value;                                                          

        req.INPUT_42 = this.datef.format(this.sp.FstAgrFrmDt.value);
        req.INPUT_43 = this.datef.format(this.sp.FstAgrToDt.value);
        req.INPUT_44 = this.datef.format(this.sp.FstAgrFrmDt1.value);
        req.INPUT_45 = this.datef.format(this.sp.FstAgrToDt1.value);

        req.INPUT_46 = this.datef.format(this.sp.SecAgrFrmDt.value);
        req.INPUT_47 = this.datef.format(this.sp.SecAgrToDt.value);
        req.INPUT_48 = this.datef.format(this.sp.SecAgrFrmDt1.value);
        req.INPUT_49 = this.datef.format(this.sp.SecAgrToDt1.value);

        req.INPUT_50 = this.datef.format(this.sp.ThreeAgrFrmDt.value);
        req.INPUT_51 = this.datef.format(this.sp.ThreeAgrToDt.value);
        req.INPUT_52 = this.datef.format(this.sp.ThreeAgrFrmDt1.value);
        req.INPUT_53 = this.datef.format(this.sp.ThreeAgrToDt1.value);

        req.INPUT_54 = this.sp.rentrs.value;
        req.INPUT_55 = this.sp.remarks.value;
        req.INPUT_56 = this.WhPath;

        req.USER_NAME=  this.logUserName; 


        req.CALL_SOURCE = "WEB";
        this.service.postData(req, "ComplexInsert").subscribe(data => {
          
          if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}  
          if (data.StatusCode == "100") {              
              let result = data.Details[0];
              Swal.fire('success', "Complex Shop Registration Details Saved Successfully !!!", 'success'); 
              this.ClearShopFields();
              this.LoadReligions();
              this.shopModal.hide();
              }
              else
              {
                Swal.fire('warning', data.StatusMessage, 'warning');
              }
        },
          error => console.log(error)); 


          this.showloader=false;
      
    }

    ShopRentSave() {
      this.WHsubmitted=true;
      if(this.ShopRentForm.invalid)
      {
        return false;
      }  
      const req = new InputRequest();  
      req.DIRECTION_ID="34"
      req.TYPEID="131";
      req.INPUT_01 = this.WhCode;//req.INPUT_02 = this.WhComplexCode;
      
      req.INPUT_02 = this.sr.month.value; 
      req.INPUT_03 = this.sr.year.value;

      req.INPUT_04 = this.FloorNo;
	    req.INPUT_05 = this.ShopNo;
      req.INPUT_06 = this.Sqft;
      req.INPUT_07 = this.WonerName;


      req.INPUT_08 = this.sr.cashrecno.value;
      req.INPUT_09 = this.sr.invno.value;
      req.INPUT_10 = this.datef.format(this.sr.InvDt.value);
      req.INPUT_11 = this.sr.rentrs.value;
      req.INPUT_12 = this.sr.sgst.value;
      req.INPUT_13 = this.sr.cgst.value;
      req.INPUT_14 = this.sr.totalClaimeRent.value;
      req.INPUT_15 = this.sr.totalRecvRent.value;      
      req.INPUT_16 = this.sr.outStanding.value;

      req.INPUT_17 = this.sr.AmtTrnType.value;  
      req.INPUT_18 = this.sr.traNo.value;
      req.INPUT_19 = this.sr.totalamt.value;
      req.INPUT_20 = this.datef.format(this.sr.transDt.value);

      req.INPUT_21 = this.sr.horcno.value;
      req.INPUT_22 = this.datef.format(this.sr.horcDt.value); 
      req.INPUT_23 = this.sr.difference.value;
      req.INPUT_24 = this.sr.remarks.value;
      req.INPUT_25=this.rentPath;


      req.USER_NAME=  this.logUserName;
      this.showloader=true;
      req.CALL_SOURCE = "WEB";
      this.service.postData(req, "DepartmentReports").subscribe(data => {
        this.showloader=false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}  
        if (data.StatusCode == "100") {              
            let result = data.Details[0];
            Swal.fire('success', "Shop Rent Details Saved Successfully !!!", 'success'); 
           this.ClearShopRentFields() ;
            }
            else
            {
              Swal.fire('warning', data.StatusMessage, 'warning');
            }
      },
        error => console.log(error)); 


        
    
  }

  uploadFile(event,docName:any) {
    this.dname=docName;
    this.seldocpath = "";
    this.seldoctype = "";
    this.seldoctype2 = "";
    this.Authstatus = 0;
    if (event.target.files && event.target.files[0]) {
      let filetype = event.target.files[0].type;
      let filesize = event.target.files[0].size;

      if (event.target.files.length === 0) {
        return false;
      }
      if (filetype != 'application/pdf' && filetype != 'application/PDF') {
        Swal.fire('info', 'Please upload pdf files only', 'info');
        return false;
      }

      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype = 'IMAGE';
      else
        this.seldoctype = 'PDF';

      if (filesize > 10615705) {
        Swal.fire('info', 'File size must be upto 10 MB', 'info');
        return false;
      }
      this.seldoccat = filetype;

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat);
          const blobUrl = URL.createObjectURL(blob);
          if(this.dname=="C")
          {
            this.preview_Castedoc = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          }
          else if(this.dname=="P") 
          {
            this.preview_PhyHCdoc = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          }
          else if(this.dname=="R") 
          {
            this.preview_Rentdoc =this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          }
          else
          {
            this.preview_WHdoc = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          } 
          
        }
        else {
          this.seldocpath = reader.result as string;
          this.preview_pohoto = this.seldocpath;
        }

      }

      reader.readAsDataURL(<File>event.target.files[0])

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', "WarehouseDetails");

      this.service.UploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            //this.showloader = false;
            this.seldoctype = '';
            this.doc_change = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
        else{
          if (event.type === HttpEventType.UploadProgress)
          {
            if(this.dname=="C")
            {
              this.progressC = Math.round(100 * event.loaded / event.total);
            }
            else if(this.dname=="P")
            {
              this.progressP = Math.round(100 * event.loaded / event.total);
            }
            else if(this.dname=="R")
            {
              this.progressR = Math.round(100 * event.loaded / event.total);
            }
            else
            {
              this.progressW = Math.round(100 * event.loaded / event.total);
            }            
          }            
          else if (event.type === HttpEventType.Response) {
            this.doc_change = true;          
            
            if(this.dname=="C")
            {
              this.messageC = 'Upload success.';
              this.uploadFinished(event.body, "Caste");
              
            } 
            else if(this.dname=="P")
            {
              this.messageP = 'Upload success.';
              this.uploadFinished(event.body, "P");
              
            } 
            else if(this.dname=="R")
            {
              this.messageR = 'Upload success.';
              this.uploadFinished(event.body, "R");
              
            } 
            else
            {
              this.messageW = 'Upload success.';
              this.uploadFinished(event.body, "WH");
              
            }           
          }
        }
        });
    }
  };

  public uploadFinished = (event, doctype) => {    
     if (doctype == 'WH')
     {      
      //this.sp.WHdocument.setValue(event.fullPath);
      this.WhPath=event.fullPath;
     }
     else if (doctype == 'P')
     {      
      //this.sp.WHdocument.setValue(event.fullPath);
      this.PhyHCPath=event.fullPath;
     }
     else if (doctype == 'R')
     {      
      //this.sp.WHdocument.setValue(event.fullPath);
      this.rentPath=event.fullPath;
     }
     else
     {
      //this.sp.CastedocHidden.setValue(event.fullPath);
      this.CastePath=event.fullPath;
     }  
  }


  
  PincodeDetails() {
    this.Pincodedata = [];
    
    let pin = this.sp.Pincode.value; 
    if (pin.length == "6") {
     /* this.districts = [];
      this.urlist = [];
      this.pmandals = [];
      this.nmandals = [];
      this.pemandals = [];
      this.pvillages = [];
      this.pevillages = [];
      this.nvillages = [];*/
      
        this.sp.ddldist.setValue(null);
        this.sp.area.setValue(null);
        this.sp.ddlmdl.setValue(null);
      
      const req = new InputRequest();
      //req.DIRECTION_ID="1";
      req.INPUT_01 = this.sp.Pincode.value;
      //req.TYPEID="DD_PINCODES";
      this.service.postData(req, "GetPincodeDetails").subscribe(data => {
       
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } 
        if (data.StatusCode == "100") {
          this.Pincodedata = data.Details;

          if (data.Details.length == 1) {
           
              this.districts = [{ districT_CODE: data.Details[0].districT_CODE, districT_NAME_ENG: data.Details[0].districT_NAME }];
              this.urlist = data.Details;
              this.nmandals = data.Details;
              this.sp.ddldist.setValue(data.Details[0].districT_CODE);
              this.sp.area.setValue(data.Details[0].id);
              this.sp.ddlmdl.setValue(data.Details[0].mmC_CODE);
              //this.MandalChange(typevlaue);            
           
          }
          else {
            const distinctThings = data.Details.filter(
              (thing, i, arr) => arr.findIndex(t => t.districT_CODE === thing.districT_CODE) === i
            );
            for (let i = 0; i < distinctThings.length; i++) {
              distinctThings[i].districT_NAME_ENG = distinctThings[i]['districT_NAME'];
              delete distinctThings[i].districT_NAME;

            }


            const distinctRU = data.Details.filter(
              (thing, i, arr) => arr.findIndex(t => t.id === thing.id) === i
            );            

              this.districts = distinctThings;
              this.urlist = distinctRU;          
            
          }

        }
        else {

          this.LoadDistricts(); // load districts
          this.LoadurFlags(); // load areas
        }

      },
        error => console.log(error));
    }
  }

  CasteChanged()
  {
    if(this.sp.ddlcaste.value=="1")//Hindu
    {
      this.CasteDocument=false;
    }
    else
    {
      this.CasteDocument=true;
    }    
  }

  IsEmployeeExist(EmpAadhaar) {
    if (EmpAadhaar.length == 12) {
      //alert(EmpAadhaar);
    }
  }
  
  uidstatus1: boolean = true;
  uidvalidate1(EmpAadhaar) {

    if (EmpAadhaar.length == 12) {
      //this.fam.controls.
     
      //this.mob_uid_validate1(EmpAadhaar,this.fam.familymembers.value[i].FmyAadhaar);
      this.uidstatus1= this.uidservice.validate(this.sp.txtAdh.value);

      if(this.uidstatus1==true){
        
      }
      else{
        Swal.fire('info',"please enter Valid Aadhar Number",'info');
       /* this.f.controls[i].patchValue({
          FmyAadhaar:null,
        });*/
        this.sp.txtAdh.setValue('');
        return;
      }
      //this.employeeFamilyForm.controls.FmyAadhaar.value);
      }
  }

  rowseledted:any;
  makeCellClicked(event) {
    //if (this.IsPerAdd == "1") {
        if (event.node.selected == true) {

          //shoP_NO,shoP_FLOOR,spacE_IN_SQFT,namE_OF_THE_LESSE,warehousE_NAME,compleX_NAME
           this.LoadMonths();
          this.LoadYears();
          this.ShopNo=event.node.data.shoP_NO;
          this.FloorNo=event.node.data.shoP_FLOOR;
          this.Sqft=event.node.data.spacE_IN_SQFT;
          this.WonerName=event.node.data.namE_OF_THE_LESSE;
          this.ComplexName=event.node.data.compleX_NAME;
          this.WHName=event.node.data.warehousE_NAME;
          this.shopRentModal.show();

           // this.rowseledted = {};            
           // this.rowseledted = event.node.data;          
            
           //event.node.data.baG_WEIGHT
           // this.GetTokenInfo(this.rowseledted);
        }
    //}
  }

  mothlist:any[];
  LoadMonths() {      
    const req = new InputRequest();  
    req.INPUT_01 = 'Months';
    req.INPUT_02 = this.workLocationCode;  
    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.mothlist = data.Details;  
      }  
    },
      error => console.log(error));  
  } 
  
  yearlist:any[];
  LoadYears() {  
    
    const req = new InputRequest();  
    req.INPUT_01 = 'Years';
    req.INPUT_02 = this.workLocationCode;
    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {     
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.yearlist = data.Details;  
      }  
    },
      error => console.log(error)); 
  }

  ClearShopRentFields() 
  {
    this.ShopRentForm.reset();
    this.WHsubmitted = false;
    this.messageR="";
    this.progressR=null;
    this.preview_Rentdoc=null;
  }

  ClearShopFields() 
  {
    this.ShopForm.reset();
    this.WHsubmitted = false;
    this.WHsubmit = false;

    this.sp.txtShop.setValue('');
    this.sp.txtflr.setValue('');
    this.sp.Ownername.setValue('');
    this.sp.txtPh.setValue('');
    this.sp.ddlReligion.setValue(null);
    this.sp.ddlcaste.setValue(null);
    this.sp. txtPan.setValue('');
    this.sp.txtAdh.setValue('');
   // this.sp. txtAdd.setValue('');
    this.sp.Acqdoc.setValue('');
    this.sp.Castedoc.setValue('');
    this.CasteDocument=false;
    this.sp.txtGAA.setValue('');
    //this.sp.RentPerMonth.setValue('');    
    this.sp. txtSpace.setValue('');
    this.sp. txtSecDeposit.setValue('');
    //this.sp. txtRentAdvance.setValue('');
    this.sp.RentInAdv.setValue(null);
    this.sp. AgrStrDate.setValue('');
    this.sp. AgrEndDate.setValue('');
    this.sp. txtPercentage .setValue('');  
    this.messageC="";  
    this.messageW="";
    this.messageP="";
    this.progressC=null;
    this.progressW=null;
    this.progressP=null;
    this.preview_Castedoc=null;
    this.preview_WHdoc=null;
    this.preview_PhyHCdoc=null;
   
    this.doc_change = false;   
    
    this.sp.hno.setValue('');
    this.sp.street.setValue('');
    

    this.ddldist();
    this.sp.ddlstate.setValue(null);
    this.sp.ddldist.setValue(null);
    this.sp.ddlmdl.setValue(null);
    this.sp.ddlVillage.setValue(null);
    this.sp.area.setValue('');
    this.sp.IsPhyHC.setValue('No');
  }




  
  ClearWCField()
  {
    this.WHsubmit=false;
    this.WarehouseComplexForm.reset();
    this.wc.Whname.setValue(null);
    this.wc.WCname.setValue('');
    this.wc.Shop.setValue('');
    this.wc.flors.setValue('');
  }

  shopAddModalClose()
  {
    this.shopModal.hide();
    this.ShopForm.reset();    
    this.ClearShopFields();
    
  }

  shopViewClose()
  {
    this.ViewModal.hide();
    this.WhComplexCode="";
  }

  AddSC()
  {
    this.AddSCModal.show();
  }
  addClose()
  {
    this.AddSCModal.hide();
  }
  ADVAmt:any;
  mon:any;
  Totadv()
  {
    this.ADVAmt= "";this.mon="";
    this.mon= Number(this.sp.RentInAdv.value) ;

    this.ADVAmt= Number(this.sp.RentInAdv.value) * Number(this.sp.awardrent.value)

  }

  
  token:any;
  makeCellClicked1(event) {
    
      if (event.node.data.document != null || event.node.data.document != '') { 
        this.decryptFile2(event.node.data.document,"")

      }
      else{
        Swal.fire('warning', "Document Not Available", 'warning');
      }
    


  }

  
  decryptFile2(filepath, Doctype) {
    if (filepath) {
      this.service.decryptFile(filepath, "DecryptFile")
        .subscribe(data => {
 
          
            let blob: any;
            console.log(data.docBase64);
   
            this.downloadPdf(data.docBase64, "AGREEMENT_doC");
    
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
  

}//end of WarehouseComplexComponent export class
