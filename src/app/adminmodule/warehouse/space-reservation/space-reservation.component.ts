import { analyzeAndValidateNgModules } from '@angular/compiler';
import { stringify } from '@angular/compiler/src/util';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { ThirdPartyDraggable } from '@fullcalendar/interaction';
import { NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import { AgGridAngular } from 'ag-grid-angular';
import { ThemeService } from 'ng2-charts';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { Session } from 'protractor';
import { ConditionalRenderer } from 'src/app/custome-directives/conditional-renderer.component';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { EmployeeSalaryInputRequest, InputRequest } from 'src/app/Interfaces/employee';
import { AadharValidateService } from 'src/app/Services/aadhar-validate.service';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { isThisTypeNode } from 'typescript';
import { EmployeedetailsComponent } from '../../employeedetails/employeedetails.component';
import { HttpEventType } from '@angular/common/http';

@Component({
  selector: 'app-space-reservation',
  templateUrl: './space-reservation.component.html',
  styleUrls: ['./space-reservation.component.css']
})
export class SpaceReservationComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  Username: string = sessionStorage.getItem("logUserName");
  regUsername: string = sessionStorage.getItem("Regusername");
  logusertype: string = sessionStorage.getItem("logusertype");
  regusertpe: string = sessionStorage.getItem("Regusertype");
  logWTypeCode: string = sessionStorage.getItem("logWTypeCode");

  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('AddSection') public AddSection: ModalDirective;
  @ViewChild('viewModal') public viewModal: ModalDirective;
  @ViewChild('apprModal') apprModal: ModalDirective;
  @ViewChild('WLmodal') public WLmodal: ModalDirective;
  @ViewChild('reqModal') public reqModal: ModalDirective;

  @ViewChild('DepositorAddSection') public DepositorAddSection: ModalDirective;
  @ViewChild('SPModal') public SPModal: ModalDirective;
  @ViewChild('SpVIew') public SpVIew: ModalDirective;

  

  progress: number = 0;
  progressA: number = 0;
  showloader: boolean = true;
  myDisabledCondition: boolean = true;

  gridApiSPV: any;
  gridColumnApiSPV: any;
  gridApi: any;
  gridApiSP: any;
  depgridApi: any;
  DEPOgridApi: any;
  DEPOgridColumnApi: any;
  total: any;
  depgridColumnApi: any;
  gridColumnApi: any;
  gridColumnApiSP: any;
  public defaultColDef;
  frameworkComponents: any;
  DEPOframeworkComponents: any;
  depframeworkComponents: any;
  warehousename:any;
  frameworkComponentsSP:any;
  public components;
  public componentssp;
  public depcomponents;
  public dpdcomponents;
  public icons;
  Userslist: any = [];
  NgbDateStruct: any;
  startdate: NgbDateStruct;
  SPFORM:FormGroup;
  AssetForm:FormGroup;
  SPIGFORM:FormGroup;
  reservsubmi: boolean = false;
  depreservsubmi: boolean = false;
  SpaceReservForm: FormGroup;
  SpaceReservPrevForm: FormGroup;
  Commoditylist: any = [];
  Commodityrate_list: any = [];
  rebatelist: any = [];
  Commoditygrouplist: any = [];
  invModelist: any = [];
  contractlist: any = [];
  selectedstacklist: any = [];
  RUserType: string = "";
  RUserCode: string = "";
  RUserName: string = "";
  RUserTypeName: string = "";
  public rowseledted: object;
  vcommogroup: string = "";
  indexval: any;
  whcapacity: any = "0";
  whAvailable: any = "0";
  whFilled: any = "0";
  whover: any = "0";
  bl:boolean=false;

  currWarehouseID: string = this.workLocationCode;
  isSubmit: boolean = false;
  isLayout: boolean = false;
  isWarehouseMap: boolean = false;
  isactive_flag: boolean = false;
  isdiv: boolean = false;

  godownslist: any = [];
  layoutdata: any = [];
  WareshouseByrm: any[];
  distgodownlist: any = [];
  comd_vartylist: any[];
  gradelist: any[];
  insurancelist: any[];

  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer' },
    {
      headerName: 'Name', width: 200, field: 'name', onCellClicked: this.makeCellClicked.bind(this), cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      }
    },
    { headerName: 'Depositor Type', width: 200, field: 'registratioN_TYPE_NAME' },
    { headerName: 'User Email', width: 200, field: 'emaiL_ID' },
    { headerName: 'Phone Number', width: 150, field: 'mobilE_NUMBER' },
    { headerName: 'Address', width: 300, field: 'address' },

  ];

  DepositorcolumnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer' },
    {
      headerName: 'Name', width: 150, field: 'name', onCellClicked: this.viewmakecellclicked.bind(this), cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      }
    },
    { headerName: 'Booking Id', width: 200, field: 'bookinG_ID' },
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME' },
    { headerName: 'Commodity Group', width: 200, field: 'commoditY_GROUP' },
    { headerName: 'Commodity Name', width: 200, field: 'commodity' },
    { headerName: 'Reservation Start Date', width: 150, field: 'starT_DATE' },
    { headerName: 'Reservation End Date', width: 150, field: 'enD_DATE' },
    { headerName: 'Status', width: 150, field: 'status' },
  ];
  DeposcolumnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer' },
    {
      headerName: 'Name', width: 150, field: 'name', onCellClicked: this.depreqmakeCellClicked.bind(this), cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      }
    },
    { headerName: 'Booking Id', width: 200, field: 'bookinG_ID' },
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME' },
    { headerName: 'Commodity Group', width: 200, field: 'commoditY_GROUP' },
    { headerName: 'Commodity Name', width: 200, field: 'commodity' },
    { headerName: 'Reservation Start Date', width: 150, field: 'starT_DATE' },
    { headerName: 'Reservation End Date', width: 150, field: 'enD_DATE' },

  ];

  columnDefsSP = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer' },
    {
      headerName: 'Warehouse Name', width: 150, field: 'warehousE_NAME', onCellClicked: this.Cellclicked.bind(this), cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      }
    },
    { headerName: 'Depositor Name', width: 300, field: 'name' },
    { headerName: 'Commodity Group', width: 150, field: 'commoditY_GROUP' },
    { headerName: 'Commodity Name', width: 150, field: 'commodity' },
    { headerName: 'Reserved Quantity', width: 150, field: 'reserveD_QUANTITY' },
    { headerName: 'Total Sft', width: 150, field: 'totaL_SQUARE_FEET' },
  
    
  ];


 
  columnDefsSPV = [
    { headerName: 'Sl.No',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Booking ID', width: 300, field: 'bookinG_ID' },
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME' },
    { headerName: 'Commodity Code', width: 200, field: 'commoditY_CODE' },
    { headerName: 'Commodity Group', width: 200, field: 'commoditY_GROUP' },
    { headerName: 'Commodity', width: 200, field: 'commodity' },
    { headerName: 'Start Date', width: 200, field: 'starT_DATE' },
    { headerName: 'Reserved Quantity', width: 200, field: 'reserveD_QUANTITY' },
    { headerName: 'End Date', width: 200, field: 'enD_DATE' },
  ];
  



  constructor(private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private sanitizer: DomSanitizer,
    private datef: CustomDateParserFormatter,
    private uidservice: AadharValidateService) {

    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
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

    this.frameworkComponents = {
      // buttonRenderer: GBbuttonRendererComponent,
      customRenderer: ConditionalRenderer,
    }

    this.depframeworkComponents = {
      // buttonRenderer: GBbuttonRendererComponent,
      customRenderer: ConditionalRenderer,
    }
    this.DEPOframeworkComponents = {
      // buttonRenderer: GBbuttonRendererComponent,
      customRenderer: ConditionalRenderer,
    }
    this.frameworkComponentsSP = {
      // buttonRenderer: GBbuttonRendererComponent,
      customRenderer: ConditionalRenderer,
    }
    this.dpdcomponents = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };

    this.depcomponents = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };
    this.componentssp = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };

    this.icons = {
      filter: ' '
    }
    this.LoadLocations();
if(sessionStorage.getItem("logUserworkLocationtype") == "Head Office" || sessionStorage.getItem("logUserworkLocationtype") == "Regional" || sessionStorage.getItem("logUserSectionID") == "1")
{
    this.bl=true;
}else{this.bl=false;}
  }

  ngOnInit(): void {
    let now: Date = new Date();
    this.NgbDateStruct = { day: now.getDate(), month: now.getMonth() + 1, year: now.getFullYear() }

    this.SpaceReservForm = this.formBuilder.group({
      commodities: new FormArray([
        this.formBuilder.group({
          commoditygroup: [null, Validators.required],
          commodity: [null, Validators.required],
          //Variety:[null, Validators.required],
          Comisurancevalue: [null],
          //Grade:[null, Validators.required],
          InvoiceMode: [null, Validators.required],
          startdate: [null, Validators.required],
          CommodityType: [null, Validators.required],
          District: [null, Validators.required],
          enddate: [null],
          SPrice: [null, Validators.required],
          InvoiceBasedOn: [null, Validators.required],
          storagetype: [null, Validators.required],
          isinsurance: [null, Validators.required],
          InsuranceCollection: [''],
          istax: [null, Validators.required],
          CGST: [''],
          SGST: [''],
          isrebate: [null, Validators.required],
          Rebate: [null],
          isexamption: [null],
          OverAboveExamption: [''],
          isquality: [null, Validators.required],
          issupervision: [null, Validators.required],
          SupervisionCharges: [''],
          issepinsinvoice: [null, Validators.required],
          isstorageloss: [null, Validators.required],
          //islockhandover:[null, Validators.required],
          selectedStack: [''],
          NoOfDays: [''],
          AcceptableLoss: [''],
          numberofbags: [''],
          BagWeight: [''],
          TotalWeight: [''],
          TotalArea: [''],

          doa: [null],
          Aamount: [''],
          Atxid: [''],
          rerps: [''],
          repf: [null],
          txd: [null],
          OutDoc: [null],

        })
      ])

    })

    this.SpaceReservPrevForm = this.formBuilder.group({
      commodities: new FormArray([
        this.formBuilder.group({
          commoditygroup: [''],
          commodity: [''],
          //Variety:[''],
          Comisurancevalue: [null],
          // Grade:[''],

          InvoiceMode: [''],
          startdate: [''],
          CommodityType: [''],
          District: [null],
          enddate: [''],
          SPrice: [''],
          InvoiceBasedOn: [''],
          storagetype: [''],
          isinsurance: [null],
          InsuranceCollection: [''],
          istax: [null],
          CGST: [''],
          SGST: [''],
          isrebate: [null],
          Rebate: [null],
          isexamption: [null],
          OverAboveExamption: [''],
          isquality: [null],
          issupervision: [null],
          SupervisionCharges: [''],
          issepinsinvoice: [null],
          isstorageloss: [null],
          //islockhandover:[null],
          selectedStack: [''],
          NoOfDays: [''],
          AcceptableLoss: [''],
          numberofbags: [''],
          BagWeight: [''],
          TotalWeight: [''],
          TotalArea: [''],

          doa: [null],
          Aamount: [''],
          Atxid: [''],
          rerps: [''],
          repf: [null],
          txd: [null],
          OutDoc: [null],
        })
      ])

    })
    this.SPFORM = this.formBuilder.group({
      warehousename: [null, Validators.required],
      Month: [null, Validators.required],
      Year: [null, Validators.required],
      
    });

    this.SPIGFORM = this.formBuilder.group({
      doa: [null, Validators.required],
          Aamount: [null, Validators.required],
          Atxid: ['', Validators.required], 
          repf: [null],
          txd: [null, Validators.required],
          OutDoc: [null],
          
      
    });
    this.loadComiditydetails();
    this.LoadInvoiceMode();
    this.loadContractlist();
    this.loadWHcapcity();
    this.LoadDistricts();

    this.AssetForm = this.formBuilder.group({     
      month: [null, Validators.required],
      year1:[null, Validators.required],
    }); 
    this.LoadMonths(); 
    this.LoadYears();
    
    this.showloader = false;
  }

  get asset() { return this.AssetForm.controls; }
  get subf() { return this.SpaceReservForm.controls; }
  get depform() { return this.DepositorSpaceReservForm.controls; }  
  get sp(){return this.SPFORM.controls;} 
  get spig(){return this.SPIGFORM.controls;}

  get f() { return this.subf.commodities as FormArray; }

  get prevsubf() { return this.SpaceReservPrevForm.controls; }
  get prevf() { return this.prevsubf.commodities as FormArray; }


  BindDataSP(params)
  {
    this.gridApiSP = params.api;
    this.gridColumnApiSP = params.columnApi;
    
     this.LoadDepositor();

    
  }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    
    this.loaduserlist();
    
    //params.api.setRowData(this.Userslist);
    //this.gridApi.sizeColumnsToFit();
  }
  DEPBindData(params) {
    this.DEPOgridApi = params.api;
    this.DEPOgridColumnApi = params.columnApi;
    this.DEPOreqloaduserlist();
  }
  DEPOUserslist: any = [];
  DepositorBindData(params) {
    this.depgridApi = params.api;
    this.depgridColumnApi = params.columnApi;
    this.loadDepositorlist();
    //params.api.setRowData(this.Userslist);
    //this.gridApi.sizeColumnsToFit();
  }


  loaduserlist() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "COMPLETED";
    this.service.postData(req, "GetExistingUser_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.Userslist = data.Details;
        this.gridApi.setRowData(this.Userslist);
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },

      error => console.log(error));

  }

  DEPOreqloaduserlist() {

    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "1";
    req.TYPEID = "WH_MANAGER_BOOKING_APPROVE";
    req.INPUT_01 = this.workLocationCode;
    this.DEUserslist = [];
    this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.DEUserslist = data.Details;
        this.DEPOgridApi.setRowData(this.DEUserslist);
      }
      else
        // Swal.fire('warning', data.StatusMessage, 'warning');
        this.DEUserslist = [];
      this.DEPOgridApi.setRowData(this.DEUserslist);

    },
      error => console.log(error));
  }

  DEUserslist: any = [];


  AddSpace() {
    this.DepositorSpaceReservForm.reset();
    this.DepositorAddSection.show();
  }
  IGLetOutAgreement()
  {
    
    this.LoadWhDetails();
    this.LoadGalleryyear();
    this.LoadMonths();
    this.SPFORM.reset();
    this.SPIGFORM.reset();
    this.Depositorlist=[];
    this.Igsub=false;
    this.SPModal.show();
  }

  loadDepositorlist() {

    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "1";
    req.TYPEID = "DEPOSITOR_BOOKING";
    req.INPUT_01 = this.logUsercode;
    this.DEPOUserslist = [];
    this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.DEPOUserslist = data.Details;
        this.depgridApi.setRowData(this.DEPOUserslist);
      }
      else {
        this.DEPOUserslist = [];
        this.depgridApi.setRowData(this.DEPOUserslist);
      }
      //Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));
  }
  type: any;
  makeCellClicked(event) {
    this.type = "WAREHSE";

    if (this.IsPerAdd == "1" || this.IsPerUpdate == "1") {

      if (event.node.selected == true) {
        this.Bag = ""; this.Bags = "";
        this.loadWHcapcity();
        this.reservsubmi = false;
        this.rowseledted = {};
        this.rowseledted = event.node.data;
        this.f.clear();
        this.f.reset();
        this.AddSpaceReservation();
        this.RUserType = event.node.data.registratioN_TYPE;
        this.RUserCode = event.node.data.registratioN_ID;
        this.RUserName = event.node.data.name;
        this.RUserTypeName = event.node.data.registratioN_TYPE_NAME;
        this.compartmentname = "";
        this.stacks = "";
        this.godows = "";
        this.AddSection.show();
        
      }
    }
  


  }
  Igsub:boolean=false;
  trxid:any;
  Cellclicked(event)
  {
    this.trxid=event.node.data.trX_ID;
    this.Igsub=true;
  }
  SubmitIG() 
  {
    
    if (this.SPIGFORM.invalid) {
      return false;
    }
    if(!this.UploadDocPath)
    {
      Swal.fire('warning', 'Please Upload The Document', 'warning'); return;
    }

    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID="130";
    req.DIRECTION_ID="34";
 

    req.INPUT_01= this.sp.warehousename.value;
    
    req.INPUT_02=this.trxid;
      req.INPUT_03=this.datef.format(this.spig.doa.value);
      req.INPUT_04=this.spig.Aamount.value;
      req.INPUT_05=this.spig.Atxid.value;
      req.INPUT_07=this.datef.format(this.spig.repf.value); 
      req.INPUT_08=this.datef.format(this.spig.txd.value); 
      req.INPUT_09=this.UploadDocPath;
       
 
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) { 
          Swal.fire('success', "  Letout Proforma  Details Saved Successfully !!!", 'success');
           this.SPModal.hide();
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
  cmgrp: string; comid: string; bkid: any; vartyid: any; grdeid: any;
  sday: any; smonth: any; syear: any; splitdob: any;
  eday: any; emonth: any; eyear: any; esplitdob: any; stdate: any; booid: any;
  compartmentname: any;
  godownlist: any; stacks: any; godows: any; invmde: any;
  depreqmakeCellClicked(event) {
    this.invmde = event.node.data.invoicE_MODE;
    if (this.invmde == "4") {

      this.LoadLayoutData(0);

      this.f.controls[0].patchValue({
        storagetype: "3:Area"

      });
    }

    else {
      this.selectedstacklist = [];
      this.f.controls[0].patchValue({
        selectedStack: null

      });
      this.compartmentname = "";
      this.stacks = "";
      this.godows = "";

    }
    this.currWarehouseID = event.node.data.warehousE_CODE
    this.compartmentname = event.node.data.compartmenT_NAME;
    this.stacks = event.node.data.stacK_NAME;
    this.godows = event.node.data.godowN_NAME;
    //this.godownlist.split('');
    this.booid = event.node.data.bookinG_ID;
    this.stdate = event.node.data.starT_DATE;
    var datebt = event.node.data.starT_DATE.split('/');
    this.sday = datebt[0];
    this.smonth = datebt[1];
    this.syear = datebt[2];
    this.splitdob = this.syear + "-" + this.smonth + "-" + this.sday;

    var enddatebt = event.node.data.enD_DATE.split('/');
    this.eday = enddatebt[0];
    this.emonth = enddatebt[1];
    this.eyear = enddatebt[2];
    this.esplitdob = this.eyear + "-" + this.emonth + "-" + this.eday;
    //this.employeeContactForm.controls.EmpDOB.setValue(this.datef.parse(this.splitdob));
    this.type = "DEPOSITOR";
    if (this.IsPerAdd == "1" || this.IsPerUpdate == "1") {
      if (event.node.selected == true) {
        this.reservsubmi = false;
        this.rowseledted = {};
        this.rowseledted = event.node.data;
        this.f.clear();
        this.f.reset();

        this.AddSpaceReservation();
        this.RUserType = event.node.data.registratioN_TYPE;
        this.RUserCode = event.node.data.registereD_ID;
        this.RUserName = event.node.data.name;
        this.RUserTypeName = event.node.data.registratioN_TYPE_NAME;
        this.cmgrp = event.node.data.commoditY_CODE;
        this.comid = event.node.data.commoditY_ID;
        this.bkid = event.node.data.bookinG_ID;
        this.vartyid = event.node.data.vareitY_ID;
        this.grdeid = event.node.data.gradE_ID;
        this.LoaddepoCommodity(0);
        //this.loadvarieties(0,'VARIETY');
        //this.loadgrades(0,'GRADE');
        this.LoadInsurancevalue(0, 'INSURANCE');
        this.f.controls[0].patchValue({
          commoditygroup: this.cmgrp + ":" + event.node.data.commoditY_GROUP,
          //Variety:event.node.data.vareitY_ID,
          Comisurancevalue: event.node.data.insurancE_VALUE + "-" + this.vartyid + "-" + this.grdeid,
          //Grade:event.node.data.gradE_ID,
          InvoiceMode: event.node.data.invoicE_MODE + ":" + event.node.data.invoicE_MODE_NAME,
          startdate: this.datef.parse(this.splitdob),
          enddate: this.datef.parse(this.esplitdob),
          //SPrice:event.node.data.rate,
          InvoiceBasedOn: event.node.data.invoicE_BASED_ON,
          storagetype: event.node.data.contracT_TYPE + ":" + event.node.data.contracT_TYPE_NAME,
          isinsurance: event.node.data.iS_INSURANCE_COLLECTED,
          InsuranceCollection: event.node.data.insurancE_PERCENTAGE,
          istax: event.node.data.iS_TAX_APPLICABLE,
          CGST: event.node.data.cgst,
          SGST: event.node.data.sgst,
          isrebate: event.node.data.iS_REBATE_APPLICABLE,
          Rebate: event.node.data.rebate,
          isexamption: event.node.data.iS_EXCEMPTION,
          OverAboveExamption: event.node.data.excemptioN_PERCENTAGE,
          isquality: event.node.data.iS_RESPONSIBLE_QUALITY,
          issupervision: event.node.data.iS_SUPER_VISION_APPLICABLE,
          SupervisionCharges: event.node.data.supeR_VISION_PERCENTAGE,
          //issepinsinvoice:,
          // isstorageloss: (this.f.value[i].isstorageloss == "1" ? "Yes" : "No"),
          islockhandover: event.node.data.iS_LOCK_HANDOVER,
          // selectedStack:this.f.value[i].selectedStack,
          // NoOfDays: this.f.value[i].NoOfDays,
          // AcceptableLoss: this.f.value[i].AcceptableLoss,
          numberofbags: event.node.data.nO_OF_BAGS,
          BagWeight: event.node.data.baG_WEIGHT,
          TotalWeight: event.node.data.reserveD_QUANTITY,
          TotalArea: event.node.data.totaL_SQUARE_FEET,
        });
        this.AddSection.show();

      }
    }


  }
  bkids: any; cmdgrp: any; cmdty: any; stddate: any; bgwt: any; ttwt: any;
  enddte: any; wname: any; inmode: any; sttype: any; nofbgs: any; ttara: any; godowsn: any; compartmentnamen: any;
  viewmakecellclicked(event) {
    this.godowsn = event.node.data.godowN_NAME;
    this.compartmentnamen = event.node.data.compartmenT_NAME;
    this.wname = event.node.data.warehousE_NAME
    this.bkids = event.node.data.bookinG_ID;
    this.cmdgrp = event.node.data.commoditY_GROUP;
    this.cmdty = event.node.data.commodity;
    this.stddate = event.node.data.starT_DATE;
    this.enddte = event.node.data.enD_DATE;
    this.inmode = event.node.data.invoicE_MODE_NAME;
    this.sttype = event.node.data.contracT_TYPE_NAME;
    this.nofbgs = event.node.data.nO_OF_BAGS;
    this.bgwt = event.node.data.baG_WEIGHT;
    this.ttwt = event.node.data.reserveD_QUANTITY;
    this.ttara = event.node.data.totaL_SQUARE_FEET;
    this.reqModal.show();
  }
  closeSp() {
    this.reloadCurrentRoute();
  }
  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }

  AddSpaceReservation() {
    this.f.push(this.formBuilder.group({
      commoditygroup: [null, Validators.required],
      commodity: [null, Validators.required],
      //Variety:[null, Validators.required],
      Comisurancevalue: [null],
      //Grade:[null, Validators.required],
      InvoiceMode: [null, Validators.required],
      startdate: [null, Validators.required],
      CommodityType: [null, Validators.required],
      District: [null, Validators.required],
      enddate: [null],
      SPrice: [null, Validators.required],
      InvoiceBasedOn: [null],
      storagetype: [null, Validators.required],
      isinsurance: [null, Validators.required],
      InsuranceCollection: [''],
      istax: [null, Validators.required],
      CGST: [''],
      SGST: [''],
      isrebate: [null, Validators.required],
      Rebate: [null],
      isexamption: [null],
      OverAboveExamption: null,
      isquality: [null, Validators.required],
      issupervision: [null, Validators.required],
      SupervisionCharges: null,
      issepinsinvoice: [null, Validators.required],
      isstorageloss: [null, Validators.required],
      //islockhandover: [null, Validators.required],
      selectedStack: [''],
      NoOfDays: [''],
      AcceptableLoss: [''],
      numberofbags: [''],
      BagWeight: [''],
      TotalWeight: [''],
      TotalArea: [''],
      doa: [null],
          Aamount: [''],
          Atxid: [''],
          rerps: [''],
          repf: [null],
          txd: [null],
        
    }));
    if (this.f.length > 1) {
      this.invModelist = this.invModelist.filter(m => m.iteM_ID != "4");
    }
    // this.f.controls[0].patchValue({
    //   District: sessionStorage.getItem("logDistCode"),

    // });
  }

  AddSpaceReservPrev() {
    this.prevf.push(this.formBuilder.group({
      commoditygroup: [''],
      commodity: [''],
      //Variety:[''],
      Comisurancevalue: [null],
      //Grade:[''],
      InvoiceMode: [''],
      startdate: [''],
      CommodityType: [''],
      District:[null],
      enddate: [''],
      SPrice: [''],
      InvoiceBasedOn: [''],
      storagetype: [''],
      isinsurance: [null],
      InsuranceCollection: [''],
      istax: [null],
      CGST: [''],
      SGST: [''],
      isrebate: [null],
      Rebate: [''],
      isexamption: [null],
      OverAboveExamption: [''],
      isquality: [null],
      issupervision: [null],
      SupervisionCharges: [''],
      issepinsinvoice: [null],
      isstorageloss: [null],
      //islockhandover:[null],
      selectedStack: [''],
      NoOfDays: [''],
      AcceptableLoss: [''],
      numberofbags: [''],
      BagWeight: [''],
      TotalWeight: [''],
      TotalArea: [''],
      doa: [null],
          Aamount: [''],
          Atxid: [''],
          rerps: [''],
          repf: [null],
          txd: [null],

    }));
  }

  RemoveSpaceReservation(index) {

    this.f.removeAt(index);
    if (this.f.length == 1) {
      this.LoadInvoiceMode();
    }


  }


  DepositorSubmit() {
    let selctdstacklist: string[] = [];
    this.depreservsubmi = true;

    let Totalwght: any = 0;
    // stop here if form is invalid
    if (this.DepositorSpaceReservForm.invalid) {
      return false;
    }
    if (this.datef.GreaterDate(this.depform.depstartdate.value, this.depform.dependdate.value)) {
      Swal.fire('warning', "End Date Shoud be greater than Start Date", 'warning');
      return false;
    }
    if (this.depform.depInvoiceMode.value == '2') {
      if (!this.depform.depnumberofbags.value) {
        Swal.fire('warning', "Please enter no of Bags", 'warning');
        return false;

      }
      if (!this.depform.depBagWeight.value) {
        Swal.fire('warning', "Please enter Bag Weight", 'warning');
        return false;

      }

    }
    if (this.depform.depInvoiceMode.value == '3') {
      if (!this.depform.depTotalArea.value) {
        Swal.fire('warning', "Please enter TotalArea", 'warning');
        return false;
      }
    }
    if (this.depform.depInvoiceMode.value == '4') {

      if (!this.depform.depTotalArea.value) {
        Swal.fire('warning', "Please enter Total Area", 'warning');
        return false;

      }
    }
    if (this.whAvailable != "0") {
      if (parseFloat(this.depform.depTotalWeight.value) > this.whAvailable) {
        Swal.fire('warning', "Total Weight is Exceeds the Available Space", 'warning');

        return false;
      }
    }
    else {


      if (this.whAvailable == "0" && this.whFilled == "0") {
        if (parseFloat(this.depform.depTotalWeight.value) > this.whcapacity) {
          Swal.fire('warning', "Total Weight is Exceeds the total capacity", 'warning');
          return false;
        }
      }
      else {
        Swal.fire('warning', "Total Weight is Exceeds the Available Space", 'warning');
        return false;
      }

    }
    const req = new InputRequest();
    req.INPUT_01 = this.depform.depcommoditygroup.value.split(":")[0];
    req.INPUT_02 = this.depform.depcommoditygroup.value.split(":")[1];
    req.INPUT_03 = this.depform.depcommodity.value.split(":")[2];
    req.INPUT_04 = this.depform.depcommodity.value.split(":")[3];
    req.INPUT_05 = this.depform.depcommodity.value.split(":")[4];
    req.INPUT_06 = "";
    req.INPUT_07 = "";// pricelist.join(',');
    req.INPUT_08 = this.datef.format(this.depform.depstartdate.value); //startdatelist.join(',');
    req.INPUT_09 = this.datef.format(this.depform.dependdate.value)//enddatelist.join(',');
    req.INPUT_10 = this.depform.depnumberofbags.value;   // bagslist.join(',');
    req.INPUT_11 = this.logUsercode;
    req.INPUT_12 = this.depform.Whname.value;//whid
    req.INPUT_13 = this.depform.depstoragetype.value.split(":")[0];//contralist.join(',');
    req.INPUT_14 = this.depform.depcommodity.value.split(":")[1]// cmdtycodelist.join(',');
    req.INPUT_15 = this.depform.depInvoiceMode.value.split(":")[0];// invmodelist.join(',');
    req.INPUT_16 = ""; //invbaselist.join(',');
    req.INPUT_17 = "";//isinslist.join(',');
    req.INPUT_18 = "";// inscolllist.join(',');
    req.INPUT_19 = "";// istaxlist.join(',');
    req.INPUT_20 = "";// cgstlist.join(',');
    req.INPUT_21 = "";// sgstlist.join(',');
    req.INPUT_22 = ""; //isrebatelist.join(',');
    req.INPUT_23 = ""; //rebatelist.join(',');
    req.INPUT_24 = ""; //pricelist.join(',');
    req.INPUT_25 = this.depform.depBagWeight.value; //bagweilist.join(',');
    req.INPUT_26 = this.depform.depTotalWeight.value;
    req.INPUT_27 = "";//isexamlist.join(',');
    req.INPUT_28 = "";//examplist.join(',');
    req.INPUT_29 = "";//isqualist.join(',');
    req.INPUT_30 = "";//issupervision.join(',');
    req.INPUT_31 = "";//supvischarges.join(',');
    req.INPUT_32 = "";// issepinsinvoice.join(',');
    req.INPUT_33 = "";//isstorageloss.join(',');
    req.INPUT_34 = "";//NoOfDays.join(',');
    req.INPUT_35 = "";//AcceptableLoss.join(',');
    req.INPUT_36 = this.depform.depTotalArea.value;// totlareasqtlist.join(',');
    //req.INPUT_37 = islockhandover.join(',');    
    req.INPUT_40 = this.depform.depComisurancevalue.value.split("-")[1];
    req.INPUT_41 = this.depform.depComisurancevalue.value.split("-")[2];
    req.INPUT_42 = this.depform.depComisurancevalue.value.split("-")[0];

    req.INPUT_38 = this.depform.selectedStack.value;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "Web";

    this.service.postData(req, "DepositorSaveSpaceReservation").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Depositor " + this.regusertpe + " , Space Request\Reservation Details Saved Successfully !!!", 'success');
          this.DepositorAddSection.hide();
          this.DepositorAddSection.hide();
          this.loadDepositorlist();
        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }




  ShowPreview() {
    this.reservsubmi = true;

    // stop here if form is invalid
    if (this.SpaceReservForm.invalid) {
      return false;
    }

    let Totalwght: any = 0;
    for (let i = 0; i < this.f.length; i++) {
      if (this.f.value[i].storagetype.split(':')[0] != '2') {
        if (this.datef.GreaterDate(this.f.value[i].startdate, this.f.value[i].enddate)) {
          Swal.fire('warning', "End Date Shoud be greater than Start Date", 'warning');
          return false;
        }
        if (!this.f.value[i].isexamption) {
          Swal.fire('warning', "Please Enter Over & Above Examption", 'warning');
          return false;
        }
        if (this.f.value[i].isexamption == "1" && !this.f.value[i].OverAboveExamption) {
          Swal.fire('warning', "Please Enter Over & Above Examption", 'warning');
          return false;
        }
        //if (this.f.value[i].InvoiceMode.split(':')[0] != '1') {

          if((this.f.value[i].InvoiceMode.value?.split(':')[0] == '2' || this.f.value[i].InvoiceMode.value?.split(':')[0] == '8' || this.f.value[i].InvoiceMode.value?.split(':')[0] == '7')  && this.f.value[i].storagetype.value?.split(':')[0] != '2')
         
         {
            if (!this.f.value[i].BagWeight) {
            Swal.fire('warning', "Please Enter  Bag Weight", 'warning');
            return false;
          }
          if (!this.f.value[i].numberofbags) {
            Swal.fire('warning', "Please Enter  No Of Bags", 'warning');
            return false;
          }
       
        }
        if (!this.f.value[i].TotalWeight) {
          Swal.fire('warning', "Please Enter Total Weight", 'warning');
          return false;
        }


      
      }







      if (this.f.value[i].isinsurance == "1" && !this.f.value[i].InsuranceCollection) {
        Swal.fire('warning', "Please Enter Insurance Collecion %", 'warning');
        return false;
      }

      if (this.f.value[i].istax == "1" && !this.f.value[i].CGST) {
        Swal.fire('warning', "Please Enter CGST TAX %", 'warning');
        return false;
      }

      if (this.f.value[i].istax == "1" && !this.f.value[i].SGST) {
        Swal.fire('warning', "Please Enter SGST TAX %", 'warning');
        return false;
      }

      if (this.f.value[i].isrebate == "1" && !this.f.value[i].Rebate) {
        Swal.fire('warning', "Please Select Rebate %", 'warning');
        return false;
      }

      if (this.f.value[i].isexamption == "1" && !this.f.value[i].OverAboveExamption) {
        Swal.fire('warning', "Please Enter Over & Above Exemption %", 'warning');
        return false;
      }

      if (this.f.value[i].issupervision == "1" && !this.f.value[i].SupervisionCharges) {
        Swal.fire('warning', "Please Enter Supervision Charges %", 'warning');
        return false;
      }

      if (this.f.value[i].isstorageloss == "1" && !this.f.value[i].NoOfDays) {
        Swal.fire('warning', "Please Enter No Of Days %", 'warning');
        return false;
      }

      if (this.f.value[i].isstorageloss == "1" && !this.f.value[i].AcceptableLoss) {
        Swal.fire('warning', "Please Enter Acceptable Loss %", 'warning');
        return false;
      }

      if (this.f.value[i].isstorageloss == "1" && !this.f.value[i].AcceptableLoss) {
        Swal.fire('warning', "Please Enter Acceptable Loss %", 'warning');
        return false;
      }

      if (this.f.value[i].InvoiceMode.split(':')[0] == "4") {
        if (!this.f.value[i].selectedStack) {
          Swal.fire('warning', "Please Select Compartment", 'warning');
          return false;
        }

        if (!this.f.value[i].TotalArea) {
          Swal.fire('warning', "Please Enter Area (Sft)", 'warning');
          return false;
        }
      }


      if (this.f.value[i].TotalWeight) {
        Totalwght = Totalwght + parseFloat(this.f.value[i].TotalWeight);

      }

      // if (this.f.value[i].isexamption == "1") {
      //   Swal.fire('warning', "Please Enter Over & Above Exemption %", 'warning');
      //   if (this.whAvailable != "0") {
      //     if (Totalwght > this.whAvailable) {
      //       Swal.fire('warning', "Total Weight is Exceeds the Available Space", 'warning');



      //     }
      //   }
      //   else {
      //     if (this.whAvailable == "0" && this.whFilled == "0") {
      //       if (Totalwght > this.whcapacity) {
      //         Swal.fire('warning', "Total Weight is Exceeds the total capacity", 'warning');

      //       }
      //     }
      //     else {
      //       Swal.fire('warning', "Total Weight is Exceeds the Available Space", 'warning');

      //     }

      //   }
      // }


    }


    // if (Number(this.whover) > 0) {
    //   if (Number(this.whAvailable) <= 0) {
    //     if (Totalwght > (Number(this.whover))) {
    //       Swal.fire('warning', "Total Weight is Exceeds the Available Space", 'warning');
    //       return false;
    //     }
    //   }
    //   else {
    //     if (Totalwght > (Number(this.whAvailable) + Number(this.whover))) {
    //       Swal.fire('warning', "Total Weight is Exceeds the Available Space", 'warning');
    //       return false;
    //     }
    //   }
    // }
    // else{
    //   Swal.fire('warning', "Total Weight is Exceeds the Available Space", 'warning');
    //   return false;
    // }









    //if (this.whAvailable != "0" ) {

    // else {
    //   if (this.whAvailable == "0" && this.whFilled == "0") {
    //     if (Totalwght > this.whcapacity) {
    //       Swal.fire('warning', "Total Weight is Exceeds the total capacity", 'warning');
    //       return false;
    //     }
    //   }
    //   else {
    //     Swal.fire('warning', "Total Weight is Exceeds the Available Space", 'warning');
    //     return false;
    //   }

    // }



    this.FillPreviewForm();
  }

  FillPreviewForm() {

    this.prevf.clear();
    this.prevf.reset();

    for (let i = 0; i < this.f.length; i++) {
      this.AddSpaceReservPrev();

      this.prevf.controls[i].patchValue({
        commoditygroup: this.f.value[i].commoditygroup?.split(":")[1],
        commodity: this.f.value[i].commodity?.split(":")[2],
        InvoiceMode: this.f.value[i].InvoiceMode.split(":")[1],
        startdate: this.datef.format(this.f.value[i].startdate),
        CommodityType: this.f.value[i].CommodityType,
        enddate: this.datef.format(this.f.value[i].enddate),
        SPrice: this.f.value[i].SPrice?.split(":")[1],
        InvoiceBasedOn: null,
        storagetype: this.f.value[i].storagetype?.split(":")[1],
        isinsurance: (this.f.value[i].isinsurance == "1" ? "Yes" : "No"),
        InsuranceCollection: this.f.value[i].InsuranceCollection,
        istax: (this.f.value[i].istax == "1" ? "Yes" : "No"),
        CGST: this.f.value[i].CGST,
        SGST: this.f.value[i].SGST,
        isrebate: (this.f.value[i].isrebate == "1" ? "Yes" : "No"),
        Rebate: this.f.value[i].Rebate,
        isexamption: (this.f.value[i].isexamption == "1" ? "Yes" : "No"),
        OverAboveExamption: this.f.value[i].OverAboveExamption,
        isquality: (this.f.value[i].isquality == "1" ? "Yes" : "No"),
        issupervision: (this.f.value[i].issupervision == "1" ? "Yes" : "No"),
        SupervisionCharges: this.f.value[i].SupervisionCharges,
        issepinsinvoice: (this.f.value[i].issepinsinvoice == "1" ? "Yes" : "No"),
        isstorageloss: (this.f.value[i].isstorageloss == "1" ? "Yes" : "No"),
        //islockhandover: (this.f.value[i].islockhandover == "1" ? "Yes" : "No"),
        selectedStack: this.f.value[i].selectedStack,
        NoOfDays: this.f.value[i].NoOfDays,
        AcceptableLoss: this.f.value[i].AcceptableLoss,
        numberofbags: this.f.value[i].numberofbags,
        BagWeight: this.f.value[i].BagWeight,
        TotalWeight: this.f.value[i].TotalWeight,
        TotalArea: this.f.value[i].TotalArea == null ? "0.0" : this.f.value[i].TotalArea,

        doa: this.datef.format(this.f.value[i].doa),
        Aamount: this.f.value[i].Aamount,
        Atxid: this.f.value[i].Atxid,
        repf: this.datef.format(this.f.value[i].repf), 
        txd: this.datef.format(this.f.value[i].txd),



      });
    }

    this.viewModal.show();
  }

  SaveSpaceReservation() {

    if (confirm("Are you sure want to save Space Request\Reservation Details")) {
      this.showloader = true;

      let cmdgrpcodelist: string[] = [];
      let cmdgrplist: string[] = [];
      let cmdtycodelist: string[] = [];
      let cmdtylist: string[] = [];
      let packlist: string[] = [];
      let netweiglist: string[] = [];
      let ratetypelist: string[] = [];
      let invmodelist: string[] = [];
      let startdatelist: string[] = [];
      let enddatelist: string[] = [];
      let pricelist: string[] = [];
      let invbaselist: string[] = [];
      let inscolllist: string[] = [];
      let cgstlist: string[] = [];
      let sgstlist: string[] = [];
      let rebatelist: string[] = [];
      let bagslist: string[] = [];
      let bagweilist: string[] = [];
      let quntitylist: string[] = [];
      let contralist: string[] = [];
      let isinslist: string[] = [];
      let istaxlist: string[] = [];
      let isrebatelist: string[] = [];
      let isexamlist: string[] = [];
      let examplist: string[] = [];
      let isqualist: string[] = [];
      let issupervision: string[] = [];
      let supvischarges: string[] = [];
      let issepinsinvoice: string[] = [];
      let isstorageloss: string[] = [];
      let NoOfDays: string[] = [];
      let AcceptableLoss: string[] = [];
      let islockhandover: string[] = [];
      let selctdstacklist: string[] = [];
      let totlareasqtlist: string[] = [];
      let commdityvariety: string[] = [];
      let grade: string[] = [];
      let comdtyinsurncval: string[] = [];
      let commoditytypelist: string[] = [];
      let Distlist: string[] = [];
      


      let doalist: string[] = [];
      let Aamountlist: string[] = [];
      let Atxidlist: string[] = [];
      let repflist: string[] = [];
      let txdlist: string[] = [];


      for (let i = 0; i < this.f.length; i++) {
        if (this.f.value[i].InvoiceMode.split(":")[0] == '1' && !this.f.value[i].TotalWeight) {
          Swal.fire('warning', "Total Weight(MT's) is Requird", 'warning');
          return false;
        }
        cmdgrpcodelist.push(this.f.value[i].commoditygroup.split(":")[0]);
        cmdgrplist.push(this.f.value[i].commoditygroup.split(":")[1]);
        cmdtycodelist.push(this.f.value[i].commodity.split(":")[1]);
        cmdtylist.push(this.f.value[i].commodity.split(":")[2]);
        packlist.push(this.f.value[i].commodity.split(":")[3]);
        netweiglist.push(this.f.value[i].commodity.split(":")[4]);

        invmodelist.push(this.f.value[i].InvoiceMode.split(":")[0]);
        startdatelist.push(this.datef.format(this.f.value[i].startdate));
        commoditytypelist.push(this.f.value[i].CommodityType);
        Distlist.push(this.f.value[i].District);

        
        enddatelist.push(this.datef.format(this.f.value[i].enddate));
        if (this.f.value[i].InvoiceMode.split(":")[0] != '4' && this.f.value[i].InvoiceMode.split(":")[0] != '7') {
          ratetypelist.push(this.f.value[i].SPrice.split(":")[0]);
          pricelist.push(this.f.value[i].SPrice.split(":")[1]);
        }
        else {
          ratetypelist.push(this.f.value[i].SPrice.split(":")[0]);
          pricelist.push(this.f.value[i].SPrice.split(":")[0]);
        }
        invbaselist.push(this.f.value[i].InvoiceBasedOn);
        inscolllist.push(this.f.value[i].InsuranceCollection);
        cgstlist.push(this.f.value[i].CGST);
        sgstlist.push(this.f.value[i].SGST);
        rebatelist.push(this.f.value[i].Rebate);
        bagslist.push(this.f.value[i].numberofbags);
        bagweilist.push(this.f.value[i].BagWeight);
        quntitylist.push(this.f.value[i].TotalWeight);
        totlareasqtlist.push(this.f.value[i].TotalArea == null ? "0.0" : this.f.value[i].TotalArea);//Total Area Sqt
        contralist.push(this.f.value[i].storagetype.split(":")[0]);
        isinslist.push(this.f.value[i].isinsurance);
        istaxlist.push(this.f.value[i].istax);
        isrebatelist.push(this.f.value[i].isrebate);
        isexamlist.push(this.f.value[i].isexamption);
        examplist.push(this.f.value[i].OverAboveExamption);
        isqualist.push(this.f.value[i].isquality);
        issupervision.push(this.f.value[i].issupervision);
        supvischarges.push(this.f.value[i].SupervisionCharges);
        issepinsinvoice.push(this.f.value[i].issepinsinvoice);
        isstorageloss.push(this.f.value[i].isstorageloss);
        //islockhandover.push(this.f.value[i].islockhandover);
        NoOfDays.push(this.f.value[i].NoOfDays);
        AcceptableLoss.push(this.f.value[i].AcceptableLoss);
        selctdstacklist.push(this.f.value[i].selectedStack);


        if(this.f.value[i].InvoiceMode.split(":")[0] != '4'  &&   this.logWTypeCode != '1')
        {
        doalist.push(this.datef.format(this.f.value[i].doa));
        Aamountlist.push(this.f.value[i].Aamount);
        Atxidlist.push(this.f.value[i].Atxid);
        repflist.push(this.datef.format(this.f.value[i].repf));
        txdlist.push(this.datef.format(this.f.value[i].txd));
        }


        // commdityvariety.push(this.f.value[i].Comisurancevalue.split("-")[1]);
        // grade.push(this.f.value[i].Comisurancevalue.split("-")[2]);
        // comdtyinsurncval.push(this.f.value[i].Comisurancevalue.split("-")[0]);
      }

      const req = new InputRequest();
      req.INPUT_01 = cmdgrpcodelist.join(',');
      req.INPUT_02 = cmdgrplist.join(',');
      req.INPUT_03 = cmdtylist.join(',');
      req.INPUT_04 = packlist.join(',');
      req.INPUT_05 = netweiglist.join(',');
      req.INPUT_06 = ratetypelist.join(',');
      req.INPUT_07 = pricelist.join(',');
      req.INPUT_08 = startdatelist.join(',');
      req.INPUT_09 = enddatelist.join(',');
      req.INPUT_10 = bagslist.join(',');
      req.INPUT_11 = this.RUserCode;
      req.INPUT_12 = this.workLocationCode;//whid
      req.INPUT_13 = contralist.join(',');
      req.INPUT_14 = cmdtycodelist.join(',');
      req.INPUT_15 = invmodelist.join(',');
      req.INPUT_16 = invbaselist.join(',');
      req.INPUT_17 = isinslist.join(',');
      req.INPUT_18 = inscolllist.join(',');
      req.INPUT_19 = istaxlist.join(',');
      req.INPUT_20 = cgstlist.join(',');
      req.INPUT_21 = sgstlist.join(',');
      req.INPUT_22 = isrebatelist.join(',');
      req.INPUT_23 = rebatelist.join(',');
      req.INPUT_24 = pricelist.join(',');
      req.INPUT_25 = bagweilist.join(',');
      req.INPUT_26 = quntitylist.join(',');
      req.INPUT_27 = isexamlist.join(',');
      req.INPUT_28 = examplist.join(',');
      req.INPUT_29 = isqualist.join(',');
      req.INPUT_30 = issupervision.join(',');
      req.INPUT_31 = supvischarges.join(',');
      req.INPUT_32 = issepinsinvoice.join(',');
      req.INPUT_33 = isstorageloss.join(',');
      req.INPUT_34 = NoOfDays.join(',');
      req.INPUT_35 = AcceptableLoss.join(',');
      req.INPUT_36 = totlareasqtlist.join(',');
      //req.INPUT_37 = islockhandover.join(',');
      req.INPUT_38 = selctdstacklist.join(',');
      req.INPUT_43 = commoditytypelist.join(',');
      // req.INPUT_40 = commdityvariety.join(',');
      // req.INPUT_41 = grade.join(',');
      // req.INPUT_42 = comdtyinsurncval.join(',');
      if(doalist.length > 0)
        {
       req.INPUT_44 = doalist.join(',');
         req.INPUT_45 = Aamountlist.join(',');
      req.INPUT_46 = Atxidlist.join(',');
        req.INPUT_48 = repflist.join(',');
          req.INPUT_49 = txdlist.join(',');
          }

          req.INPUT_50 = Distlist.join(',');
          
req.INPUT_52=this.UploadDocPathA;

 

      req.USER_NAME = this.logUsercode;
      req.CALL_SOURCE = "Web";

      this.service.postData(req, "SaveSpaceReservation").subscribe(data => {
        this.showloader = false;

        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          let result = data.Details[0];
          if (result.rtN_ID === 1) {
            Swal.fire('success', "Depositor " + this.RUserCode + " , Space Request\Reservation Details Saved Successfully !!!", 'success');
            this.AddSection.hide();
            this.viewModal.hide();
            this.DEPOreqloaduserlist();
          }
          else
            Swal.fire('warning', result.statuS_TEXT, 'warning');

        }
        else
          Swal.fire('warning', data.StatusMessage, 'warning');

      },
        error => console.log(error));
    }
  }

  loadComiditydetails() {
    this.showloader = true;
    const req = new InputRequest();

    this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Commoditygrouplist = data.Details;
      }
    },
      error => console.log(error));


  }

  LoadCommodity(i) {

    this.Commoditylist = [];
    this.Commodityrate_list = [];
    this.rebatelist = [];
   // this.selectedstacklist = [];
    this.f.controls[i].patchValue({
      commodity: null,
      //  InvoiceMode: null,
      startdate: null,
      CommodityType: null,
      enddate: null,
      SPrice: null,
      InvoiceBasedOn: null,
      //storagetype: null,
      isinsurance: null,
      InsuranceCollection: null,
      istax: null,
      CGST: null,
      SGST: null,
      isrebate: null,
      Rebate: null,
      isexamption: null,
      OverAboveExamption: null,
      isquality: null,
      issupervision: null,
      SupervisionCharges: null,
      issepinsinvoice: null,
      isstorageloss: null,
      NoOfDays: null,
      AcceptableLoss: null,
      numberofbags: null,
      BagWeight: null,
      TotalWeight: null,
      TotalArea: null,
     // selectedStack: null,
    });
    if (this.f.value[i].commoditygroup) {
      this.showloader = true;
      const req = new InputRequest();

      req.INPUT_01 = this.f.value[i].commoditygroup.split(":")[0];
      req.INPUT_02 = "COMMODITY";
      this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.Commoditylist = data.Details;

          for (let i = 0; i < this.Commoditylist.length; i++) {
            this.Commoditylist[i].BindingValue = (this.Commoditylist[i]['reC_ID'] + ":" + this.Commoditylist[i]['commoditY_CODE'] + ":" + this.Commoditylist[i]['commoditY_NAME'] + ":" + this.Commoditylist[i]['packagE_TYPE'] + ":" + this.Commoditylist[i]['neT_WEIGHT']);

          }


        }

      },

        error => console.log(error));
    }

  }
  LoaddepoCommodity(i) {

    this.Commoditylist = [];
    this.Commodityrate_list = [];
    this.rebatelist = [];
    this.selectedstacklist = [];
    this.f.controls[i].patchValue({
      commodity: null,
      InvoiceMode: null,
      startdate: null,
      CommodityType: null,
      enddate: null,
      SPrice: null,
      InvoiceBasedOn: null,
      storagetype: null,
      isinsurance: null,
      InsuranceCollection: null,
      istax: null,
      CGST: null,
      SGST: null,
      isrebate: null,
      Rebate: null,
      isexamption: null,
      OverAboveExamption: null,
      isquality: null,
      issupervision: null,
      SupervisionCharges: null,
      issepinsinvoice: null,
      isstorageloss: null,
      NoOfDays: null,
      AcceptableLoss: null,
      numberofbags: null,
      BagWeight: null,
      TotalWeight: null,
      TotalArea: null,
      selectedStack: null,
    });
    //if (this.f.value[i].commoditygroup) {
    this.showloader = true;
    const req = new InputRequest();

    req.INPUT_01 = this.cmgrp;
    req.INPUT_02 = "COMMODITY";
    this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Commoditylist = data.Details;

        for (let i = 0; i < this.Commoditylist.length; i++) {
          this.Commoditylist[i].BindingValue = (this.Commoditylist[i]['reC_ID'] + ":" + this.Commoditylist[i]['commoditY_CODE'] + ":" + this.Commoditylist[i]['commoditY_NAME'] + ":" + this.Commoditylist[i]['packagE_TYPE'] + ":" + this.Commoditylist[i]['neT_WEIGHT']);

        }
        if (this.comid != "") {


          let patchcmditylist = data.Details;

          patchcmditylist = patchcmditylist.filter(x => x.commoditY_CODE == this.comid);

          debugger;
          this.f.controls[0].patchValue({

            commodity: patchcmditylist[0]['reC_ID'] + ":" + patchcmditylist[0]['commoditY_CODE'] + ":" + patchcmditylist[0]['commoditY_NAME'] + ":" + patchcmditylist[0]['packagE_TYPE'] + ":" + patchcmditylist[0]['neT_WEIGHT'],

          });
          this.LoaddepoCommodity_Rate(patchcmditylist[0]['reC_ID'], this.splitdob);

        }

      }

    },

      error => console.log(error));


  }


  loadvarieties(i, val) {

    const req = new InputRequest();

    if (val == "VARIETY") {

      this.f.controls[i].patchValue({

        grade: null,
        Comisurancevalue: null

      });

      if (this.type == "DEPOSITOR" ? (this.cmgrp && this.comid) : (this.f.value[i].commoditygroup && this.f.value[i].commodity)) {

        req.INPUT_01 = this.type == "DEPOSITOR" ? this.cmgrp : this.f.value[i].commoditygroup.split(":")[0];
        req.INPUT_02 = this.type == "DEPOSITOR" ? this.comid : this.f.value[i].commodity.split(":")[1];
        req.INPUT_04 = val;
      }

    }
    else if (val == "INSURANCE") {

      this.f.controls[i].patchValue({

        Comisurancevalue: null

      });
      if (this.f.value[i].commoditygroup && this.f.value[i].commodity) {

        req.INPUT_01 = this.type == "DEPOSITOR" ? this.cmgrp : this.f.value[i].commoditygroup.split(":")[0];
        req.INPUT_02 = this.type == "DEPOSITOR" ? this.comid : this.f.value[i].commodity.split(":")[1];
        // req.INPUT_03 = this.type=="DEPOSITOR"?this.vartyid: this.f.value[i].Variety;
        //req.INPUT_05 = this.type=="DEPOSITOR"?this.grdeid:this.f.value[i].Grade
        req.INPUT_06 = this.type == "DEPOSITOR" ? this.splitdob : this.datef.format(this.f.value[i].startdate);
        req.INPUT_04 = "GRADE";
        req.INPUT_07 = val;
        req.INPUT_08 = this.RUserCode;
      }

    }

    else {
      this.f.controls[i].patchValue({

        Comisurancevalue: null
      });
      if (this.type == "DEPOSITOR" ? (this.cmgrp && this.comid) : (this.f.value[i].commoditygroup && this.f.value[i].commodity)) {
        this.gradelist = [];
        req.INPUT_01 = this.type == "DEPOSITOR" ? this.cmgrp : this.f.value[i].commoditygroup.split(":")[0];
        req.INPUT_02 = this.type == "DEPOSITOR" ? this.comid : this.f.value[i].commodity.split(":")[1];
        req.INPUT_03 = this.type == "DEPOSITOR" ? this.vartyid : this.f.value[i].Variety;
        req.INPUT_04 = val;
      }
    }
    this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (val == "VARIETY")
          this.comd_vartylist = data.Details;
        else if (val == "INSURANCE")
          this.insurancelist = data.Details;
        else {
          this.gradelist = data.Details;

        }

      }
      else {
        //Swal.fire('warning', data.StatusMessage, 'warning');
        console.log(data.StatusMessage);
        this.showloader = false;
      }

    },

      error => console.log(error));


  }

  loadgrades(i, val) {

    this.gradelist = [];
    this.f.controls[i].patchValue({

      Comisurancevalue: null
    });

    if (this.type == "DEPOSITOR" ? this.vartyid : this.f.value[i].Variety) {
      this.showloader = true;
      this.loadvarieties(i, val)
    }
  }


  deploadvarieties(val) {

    const req = new InputRequest();

    if (val == "VARIETY") {


      if (this.depform.depcommoditygroup.value && this.depform.depcommodity.value) {

        req.INPUT_01 = this.depform.depcommoditygroup.value.split(":")[0];//this.f.value[i].commoditygroup.split(":")[0];
        req.INPUT_02 = this.depform.depcommodity.value.split(":")[1];//this.f.value[i].commodity.split(":")[1];
        req.INPUT_04 = val;
      }

    }
    else if (val == "INSURANCE") {

      if (this.depform.depcommoditygroup.value && this.depform.depcommodity.value) {

        req.INPUT_01 = this.depform.depcommoditygroup.value.split(":")[0];//this.f.value[i].commoditygroup.split(":")[0];
        req.INPUT_02 = this.depform.depcommodity.value.split(":")[1];//this.f.value[i].commodity.split(":")[1];

        //req.INPUT_03 =  this.depform.depVariety.value;
        //req.INPUT_05 = this.depform.depGrade.value;
        req.INPUT_06 = this.datef.format(this.depform.depstartdate.value);
        req.INPUT_04 = "GRADE";
        req.INPUT_07 = val;
      }

    }

    else {

      if (this.depform.depcommoditygroup.value && this.depform.depcommodity.value) {
        this.gradelist = [];
        req.INPUT_01 = this.depform.depcommoditygroup.value.split(":")[0];//this.f.value[i].commoditygroup.split(":")[0];
        req.INPUT_02 = this.depform.depcommodity.value.split(":")[1];//this.f.value[i].commodity.split(":")[1];
        req.INPUT_03 = this.depform.depVariety.value;
        req.INPUT_04 = val;
      }
    }
    this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (val == "VARIETY")
          this.comd_vartylist = data.Details;
        else if (val == "INSURANCE")
          this.insurancelist = data.Details;
        else {
          this.gradelist = data.Details;

        }

      }
      else {
        //Swal.fire('warning', data.StatusMessage, 'warning');
        console.log(data.StatusMessage);
        this.showloader = false;
      }

    },

      error => console.log(error));


  }


  deploadgrades(val) {

    this.gradelist = [];


    if (this.depform.depVariety.value) {
      this.showloader = true;
      this.deploadvarieties(val)
    }
  }

  LoadInsurancevalue(i, val) {
    this.insurancelist = [];
    this.f.controls[i].patchValue({

      Comisurancevalue: null
    });

    if (this.type == "DEPOSITOR" ? this.grdeid : this.f.value[i].startdate) {
      this.showloader = true;
      this.loadvarieties(i, val)
    }
  }


  depLoadInsurancevalue(val) {
    this.insurancelist = [];


    if (this.depform.depstartdate.value) {
      this.showloader = true;
      this.deploadvarieties(val)
    }
  }




  DepositorSpaceReservForm = this.formBuilder.group({
    depcommoditygroup: [null, Validators.required],
    depcommodity: [null],
    //depVariety:[null, Validators.required],
    depComisurancevalue: [null, Validators.required],
    //depGrade:[null, Validators.required],
    depstartdate: [null, Validators.required],
    dependdate: [null, Validators.required],
    depInvoiceMode: [null, Validators.required],
    depstoragetype: [null, Validators.required],
    depnumberofbags: [null],
    depTotalWeight: [null, Validators.required],
    depBagWeight: [''],
    depSPrice: [''],
    depTotalArea: [''],
    Whname: [null, Validators.required],
    WHtype: [null],
    selectedStack: ['']
  });
  WHTypelist: any[];
  whlist: any[];




  LoadLocations() {
    this.showloader = true;
    var data = { "INPUT_01": "Warehouse" };
    this.service.postData(data, "GetLocations").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.whlist = data.Details;

      }

    },
      error => console.log(error));
  }


  // LoadWhDetails(val) {

  //   this.showloader = true;
  //   const req = new InputRequest();  
  //   req.INPUT_01 = val;
  //   req.INPUT_08 = this.depform.WHtype.value;
  //   this.service.postData(req, "GetWHDetails").subscribe(data => {
  //     this.showloader = false;
  //     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
  //       if(val=="WHTYPE")
  //       this.WHTypelist = data.Details;
  //       else
  //       this.whlist = data.Details;
  //     }

  //   },
  //     error => console.log(error));


  // }
  // LoadWarehouses(val)
  // {
  //   this.depform.Whname.setValue(null);
  //   this.depform.depstartdate.setValue(this.datef.format(null));
  //   this.depform.dependdate.setValue(this.datef.format(null));
  //    this.LoadWhDetails(val);
  // }


  DepositorLoadCommodity() {

    this.Commoditylist = [];
    this.Commodityrate_list = [];
    this.rebatelist = [];
    this.selectedstacklist = [];
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.depform.depcommoditygroup.value.split(":")[0];
    req.INPUT_02 = "COMMODITY";
    this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Commoditylist = data.Details;
      }
      for (let i = 0; i < this.Commoditylist.length; i++) {
        this.Commoditylist[i].BindingValue = (this.Commoditylist[i]['reC_ID'] + ":" + this.Commoditylist[i]['commoditY_CODE'] + ":" + this.Commoditylist[i]['commoditY_NAME'] + ":" + this.Commoditylist[i]['packagE_TYPE'] + ":" + this.Commoditylist[i]['neT_WEIGHT']);

      }
    },

      error => console.log(error));



  }



  LoadRebate(i) {
    this.LoadAgroNonAgro(i);
    this.loadvarieties(i, 'VARIETY');
    this.Commodityrate_list = [];
    this.rebatelist = [];

    this.f.controls[i].patchValue({
      // InvoiceMode: null,
      startdate: null,
      CommodityType: null,
      enddate: null,
      SPrice: null,
      InvoiceBasedOn: null,
        District: Number(sessionStorage.getItem("logDistCode")),
      isinsurance: null,
      InsuranceCollection: null,
      istax: null,
      CGST: null,
      SGST: null,
      isrebate: null,
      Rebate: null,
      isexamption: null,
      OverAboveExamption: null,
      isquality: null,
      issupervision: null,
      SupervisionCharges: null,
      issepinsinvoice: null,
      isstorageloss: null,
      NoOfDays: null,
      AcceptableLoss: null,
      numberofbags: null,
      BagWeight: null,
      TotalWeight: null,
      TotalArea: null,
      //selectedStack: null,

    });


    if (this.f.value[i].commodity) {
      this.showloader = true;
      const req = new InputRequest();
      req.INPUT_01 = this.f.value[i].commoditygroup.split(":")[0];
      req.INPUT_02 = this.f.value[i].commodity.split(":")[1];
      req.INPUT_03 = this.RUserType;
      this.service.postData(req, "GetRebateDetails").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.rebatelist = data.Details;
        }
      },
        error => console.log(error));

    }





  }
  Commodityagrolist: any[];
  LoadAgroNonAgro(i) {
    this.showloader = true;
    const req = new InputRequest();

    req.INPUT_01 = this.f.value[i].commoditygroup.split(":")[0];
    req.INPUT_02 = this.f.value[i].commodity.split(":")[1];
    req.INPUT_03 = "AGRO_NON_AGRO";
    this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Commodityagrolist = data.Details;

        this.f.controls[i].patchValue({
          CommodityType: data.Details[0].commoditY_TYPE.toUpperCase(),
        });

      }

    },

      error => console.log(error));
  }

  depLoadRebate() {
    this.deploadvarieties('VARIETY');
    this.Commodityrate_list = [];
    this.rebatelist = [];


    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.depform.depcommoditygroup.value.split(":")[0];//this.f.value[i].commoditygroup.split(":")[0];
    req.INPUT_02 = this.depform.depcommodity.value.split(":")[1];//this.f.value[i].commodity.split(":")[1];
    req.INPUT_03 = this.RUserType;
    this.service.postData(req, "GetRebateDetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.rebatelist = data.Details;
      }
    },
      error => console.log(error));
  }

  LoadCommodity_Rate(i) {
    debugger
    this.LoadInsurancevalue(i, 'INSURANCE');
    this.f.controls[i].patchValue({
      enddate: null,
      SPrice: null,
      //storagetype: null,
      isinsurance: null,
      InsuranceCollection: null,
      istax: null,
      CGST: null,
      SGST: null,
      isrebate: null,
      Rebate: null,
      isexamption: null,
      OverAboveExamption: null,
      isquality: null,
      issupervision: null,
      SupervisionCharges: null,
      issepinsinvoice: null,
      isstorageloss: null,
      NoOfDays: null,
      AcceptableLoss: null,
      numberofbags: null,
      BagWeight: null,
      TotalWeight: null,
      TotalArea: null,
    });

    if (this.f.value[i].commodity && this.f.value[i].startdate) {
      this.Commodityrate_list = [];
      this.showloader = true;
      const req = new InputRequest();
      req.INPUT_01 = this.f.value[i].commodity.split(":")[0];
      req.INPUT_02 = "RATE";
      req.INPUT_03 = this.datef.format(this.f.value[i].startdate);
      this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.Commodityrate_list = data.Details;
          for (let i = 0; i < this.Commodityrate_list.length; i++) {
            this.Commodityrate_list[i].BindingValue = (this.Commodityrate_list[i]['ratE_TYPE'] + ":" + this.Commodityrate_list[i]['rate']);
          }


        }
      },
        error => console.log(error));

    }

  }


  LoaddepoCommodity_Rate(rate, stdate) {

    // this.f.controls[i].patchValue({
    //   enddate: null,
    //   SPrice: null,
    //   storagetype: null,
    //   isinsurance: null,
    //   InsuranceCollection: null,
    //   istax: null,
    //   CGST: null,
    //   SGST: null,
    //   isrebate: null,
    //   Rebate: null,
    //   isexamption: null,
    //   OverAboveExamption: null,
    //   isquality: null,
    //   issupervision: null,
    //   SupervisionCharges: null,
    //   issepinsinvoice: null,
    //   isstorageloss: null,
    //   NoOfDays: null,
    //   AcceptableLoss: null,
    //   numberofbags: null,
    //   BagWeight: null,
    //   TotalWeight: null,
    //   TotalArea: null,
    // });

    //if (this.f.value[i].commodity && this.f.value[i].startdate) {
    this.Commodityrate_list = [];
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = rate;
    req.INPUT_02 = "RATE";
    req.INPUT_03 = stdate;
    this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Commodityrate_list = data.Details;
        for (let i = 0; i < this.Commodityrate_list.length; i++) {
          this.Commodityrate_list[i].BindingValue = (this.Commodityrate_list[i]['ratE_TYPE'] + ":" + this.Commodityrate_list[i]['rate']);

        }


      }
    },
      error => console.log(error));

    //}

  }


  ChnageInvMode(i) {
    this.compartmentname = "";
    this.godows = "";
    this.stacks = "";
    this.f.controls[i].patchValue({
      // storagetype: null,
      isinsurance: null,
      InsuranceCollection: null,
      istax: null,
      CGST: null,
      SGST: null,
      isrebate: null,
      Rebate: null,
      isexamption: null,
      OverAboveExamption: null,
      isquality: null,
      issupervision: null,
      SupervisionCharges: null,
      issepinsinvoice: null,
      isstorageloss: null,
      NoOfDays: null,
      AcceptableLoss: null,
      numberofbags: null,
      BagWeight: null,
      TotalWeight: null,
      TotalArea: null,
      doa:null,
          Aamount: null,
          Atxid:null,
          rerps: null,
          repf: null,
          txd: null,
    });
    this.selectedstacklist = [];
    this.distgodownlist = [];
    if (this.f.value[i].InvoiceMode?.split(':')[0] == "4") {
      this.total = "Godown/Compartment";
    }
    else {
      this.total = "Total";
    }
    if (this.f.value[i].InvoiceMode?.split(':')[0] == "2" || this.f.value[i].InvoiceMode?.split(':')[0] == "7") {
      this.Bag = "Bag"; this.Bags = "Bags"; this.tBags = "";
    }
    else {
      this.Bag = "Bale"; this.Bags = "Bales";

    }
    if (this.f.value[i].InvoiceMode?.split(':')[0] == "4" || this.f.value[i].InvoiceMode?.split(':')[0] == "7") {

      this.LoadLayoutData(i);


      this.f.controls[i].patchValue({
        storagetype: "3:Area",
        SPrice: '',

      });
    }
    else {
      this.selectedstacklist = [];
      this.f.controls[i].patchValue({
        selectedStack: null

      });
    }

  }
  Bag: any; Bags: any; tBags: any;
  printDiv(divPrint) {
    var printContents = document.getElementById(divPrint).innerHTML;
    var originalContents = document.body.innerHTML;

    document.body.innerHTML = printContents;

    window.print();

    document.body.innerHTML = originalContents;
    this.reloadCurrentRoute();
  }

  depChnageInvMode() {

    if (!this.depform.Whname.value) {
      Swal.fire('info', 'please select warehouse name', 'info');
      this.showloader = false;
      return false;
    }
    if (this.depform.depInvoiceMode.value.split(":")[0] == "4") {
      this.depositorLoadLayoutData();
      this.DepositorSpaceReservForm.patchValue({
        depstoragetype: "3:Area"
      });
    }
    else {
      this.selectedstacklist = [];
      this.DepositorSpaceReservForm.patchValue({

        selectedStack: null

      });
    }

  }

  loadContractlist() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "CONTRACT_TYPE"
    this.service.postData(req, "GetQuantity_contract_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.contractlist = data.Details;
      }
      else
        console.log(data);
    },

      error => console.log(error));
  }

  warehouseidchange() {
    this.loadWHcapcity();
  }

  Getlayout() {

  }
  loadWHcapcity() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.logusertype == 'WAREHOUSE' ? this.currWarehouseID : this.depform.Whname.value;
    this.service.postData(req, "GetWHCapacityDetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.whcapacity = (data.Details[0].capacity);
        this.whAvailable = data.Details[0].available == 0 ? "0" : data.Details[0].available.toFixed(3);
        this.whFilled = data.Details[0].occupied == 0 ? "0" : data.Details[0].occupied.toFixed(3);
        
        //this.whover = (Number(this.whcapacity) + (Number(this.whcapacity) * 0.2528)) - Number(data.Details[0].occupied);

        this.whover = (Number(this.whcapacity) + (Number(this.whcapacity) * 0.25)) - Number(data.Details[0].occupied);
      }
      else
        console.log(data);

    },

      error => console.log(error));
  }

  LoadInvoiceMode() {
    this.showloader = true;
    const req = new InputRequest();

    this.service.getData("GetInvoiceModeDetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.invModelist = data.Details;
      }

    },

      error => console.log(error));

  }

  LoadLayoutData(ival) {
    this.showloader = true;
    this.isactive_flag = false;
    this.isWarehouseMap = false;
    const req = new InputRequest();

    req.INPUT_01 = this.currWarehouseID;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    //console.log(req);
    this.indexval = ival;
    this.service.postData(req, "GetCompartmentlistforleased").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        if (data.Details.length > 1) {

          this.isLayout = false;
          this.isWarehouseMap = true;
          this.layoutdata = data.Details;
          this.distgodownlist = this.layoutdata.filter(
            (thing, i, arr) => arr.findIndex(t => t.godowN_NAME === thing.godowN_NAME) === i
          );
          this.distgodownlist.sort(this.sortByProperty('godowN_ID'));
          this.WLmodal.show();

        }


      }


    },
      error => console.log(error));
  }

  depositorLoadLayoutData() {
    this.showloader = true;
    this.isactive_flag = false;
    this.isWarehouseMap = false;
    const req = new InputRequest();
    req.INPUT_01 = this.logusertype == 'WAREHOUSE' ? this.currWarehouseID : this.depform.Whname.value;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    //console.log(req);
    //this.indexval=ival;
    this.service.postData(req, "GetCompartmentlistforleased").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        if (data.Details.length > 1) {

          this.isLayout = false;
          this.isWarehouseMap = true;
          this.layoutdata = data.Details;
          this.distgodownlist = this.layoutdata.filter(
            (thing, i, arr) => arr.findIndex(t => t.godowN_NAME === thing.godowN_NAME) === i
          );
          this.distgodownlist.sort(this.sortByProperty('godowN_ID'));
          this.WLmodal.show();

        }


      }


    },
      error => console.log(error));
  }
  sortByProperty(property) {
    return function (a, b) {
      if (a[property] > b[property])
        return 1;
      else if (a[property] < b[property])
        return -1;

      return 0;
    }
  }

  loadWL(i) {
    if (this.f.value[i].islockhandover == "1") {
      this.LoadLayoutData(i);

    }
    else {
      this.selectedstacklist = [];
      this.f.controls[i].patchValue({
        selectedStack: null

      });
    }


  }

  SelectStacks(ival) {
    if (this.selectedstacklist?.length == "0") {
      Swal.fire('warning', "Please Select Compartment", 'warning');
      return false;

    }
    else {

      let leaseids: string = "";
      for (let i = 0; i < this.selectedstacklist.length; i++) {
        leaseids += (this.selectedstacklist[i].compartmenT_ID) + ',';
      }
      if (this.logusertype == "WAREHOUSE") {
        this.f.controls[ival].patchValue({
          selectedStack: leaseids.slice(0, leaseids.length - 1)
        });
      }
      else {
        this.depform.selectedStack.setValue(leaseids.slice(0, leaseids.length - 1));
      }
      this.distgodownlist = this.selectedstacklist.filter(
        (thing, i, arr) => arr.findIndex(t => t.godowN_NAME === thing.godowN_NAME) === i
      );
      this.distgodownlist.sort(this.sortByProperty('godowN_ID'));

    }

    this.WLmodal.hide();


  }

  getselectedstackid(comprtid, compartname, godwnid, godwnname, status, indexvalue) {

    debugger;
    if (status == "0") {
      this.selectedstacklist.push({ compartmenT_ID: comprtid, compartmenT_NAME: compartname, godowN_ID: godwnid, godowN_NAME: godwnname });
      console.log(this.selectedstacklist);
      for (let i = 0; i < this.layoutdata.length; i++) {
        if (this.layoutdata[i].compartmenT_ID == comprtid) {
          this.layoutdata[i].status = this.layoutdata[i].status == "0" ? "3" : this.layoutdata[i].status;
        }
      }
    }
    else if (status == "3") {

      for (let i = 0; i < this.layoutdata.length; i++) {
        if (this.layoutdata[i].compartmenT_ID == comprtid) {
          this.layoutdata[i].status = this.layoutdata[i].status == "3" ? "0" : this.layoutdata[i].status;
        }

      }
      this.selectedstacklist = this.selectedstacklist.filter(m => m.compartmenT_ID != comprtid);
    }

  }

  closewlmodal(i) {

    this.WLmodal.hide();

    if (this.logusertype == 'WAREHOUSE') {

      this.f.controls[i].patchValue({
        InvoiceMode: null

      });

      this.selectedstacklist = [];
      this.f.controls[i].patchValue({
        selectedStack: null,
        storagetype: null,

      });
    }
    else {

      this.depform.depInvoiceMode.setValue(null);
      // this.f.controls[i].patchValue({      
      //   InvoiceMode:null     

      // });

      this.selectedstacklist = [];
      // this.f.controls[i].patchValue({      
      //   selectedStack: null,
      //   storagetype: null,  

      // });
      this.depform.selectedStack.setValue(null);
      this.depform.depstoragetype.setValue(null);

    }
    this.compartmentname = "";
    this.stacks = "";
    this.godows = "";
  }

  Calculated_amt(i) {

    this.f.controls[i].patchValue({
      TotalWeight: ""
    });

    if ((this.f.value[i].InvoiceMode.split(":")[0] == '2' || this.f.value[i].InvoiceMode.split(":")[0] == '7' || this.f.value[i].InvoiceMode.split(":")[0] == '8') && this.f.value[i].numberofbags && this.f.value[i].BagWeight) {
      let val = (((this.f.value[i].BagWeight) * (this.f.value[i].numberofbags)) / 1000).toFixed(3);
      this.f.controls[i].patchValue({
        TotalWeight: val
      });
    }

    if ((this.f.value[i].InvoiceMode.split(":")[0] == '3' || '4') && this.f.value[i].TotalArea) {
      // let val = ((this.f.value[i].TotalArea) / 6).toFixed(3);
      // this.f.controls[i].patchValue({
      //   TotalWeight: val
      // });
    }



  }


  DepCalculated_amt() {


    if ((this.depform.depInvoiceMode.value?.split(':')[0] == '2' || this.depform.depInvoiceMode.value?.split(':')[0] == '7') && this.depform.depnumberofbags.value && this.depform.depBagWeight.value) {
      let val = (((this.depform.depBagWeight.value) * (this.depform.depnumberofbags.value)) / 1000).toFixed(3);
      this.depform.depTotalWeight.setValue(val);
      // this.f.controls[i].patchValue({
      //   TotalWeight: val
      // });
    }

    if ((this.depform.depInvoiceMode.value?.split(':')[0] == '3' || '4') && this.depform.depTotalArea.value) {
      // let val = ((this.depform.depTotalArea.value) / 6).toFixed(3);
      // this.depform.depTotalWeight.setValue(val);



      // this.f.controls[i].patchValue({
      //   TotalWeight: val
      // });
    }



  }
  whlistIG:any[];
  LoadWhDetails() {
    this.showloader = true;
    this.whlistIG=[];
    const req = new InputRequest();  
    req.INPUT_01 = "Warehouses";
    req.INPUT_08 = "1";//this.ig.WHtype.value;
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
       
          this.whlistIG = data.Details;
      }
    },
      error => console.log(error));
  }

  
  Depositorlist:any[];
  Month:any;
  Year:any;
   LoadDepositor() {
    
    this.Depositorlist = [];
    this.Igsub=false;
    const req = new InputRequest();
    req.TYPEID ="LET_OUT_PROFORMA";
    req.DIRECTION_ID="34"; 
    req.INPUT_01=this.sp.warehousename.value;
    req.INPUT_03=  this.sp.Year.value;
    req.INPUT_02= this.sp.Month.value;
    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Depositorlist = data.Details;
       
        this.gridApiSP.setRowData(this.Depositorlist);
      }
      else{
        this.gridApiSP.setRowData(this.Depositorlist);
      }
    },
      error => console.log(error));

  }
  yearlist:any[];
  LoadGalleryyear()
  {
    const req = new InputRequest(); 
  
    req.TYPEID = "GALLERY_YEAR";
  
    
    this.service.postDataHome(req, "GalleryPhotosGet").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.yearlist = data.Details;
  
     
      }
      else {
        Swal.fire('error', data.StatusMessage, 'error');
      }
    });
  } 
   
  

  mothlist:any[];
  LoadMonths() {  
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'Months';
    req.INPUT_02 = "";  
    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.mothlist = data.Details;  
      }  
    },
      error => console.log(error));  
  }    


  SubmitIGAgreement()
  {
  
  }

  districts:any[];
  
  LoadDistricts() {
    this.service.getData("GetDistricts").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.districts = data.Details;

      }

    },
      error => console.log(error));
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
 
  uploadFileM(event, Type) {

    this.message = "";
    this.UploadDocType = "";
    this.seldocpath = "";
    this.seldoctype = "";
    this.UploadDocPath = "";
    this.progressA = 0;
    this.progress = 0;

    this.messageA = "";
    this.UploadDocTypeA = "";
    this.seldocpathA = "";

    this.UploadDocPathA = "";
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
        this.seldoctype = 'IMAGE';this.seldoctypeA = 'IMAGE';
      }
      else
      {
        this.seldoctype = 'PDF';this.seldoctypeA = 'PDF';}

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

      formData.append('regid', "WHInsurance");
      formData.append('category', "WHInsurance");
      formData.append('pagename', "WHInsurance");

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
    if (Type == 'A') {
      this.UploadDocPathA = event.fullPath;
    } else
      this.UploadDocPath = event.fullPath;
  }









  SPVIew()
  {
    this.SpVIew.show();
    this.AssetForm.reset();
  }








  BindDataSPV(params) {
    this.gridApiSPV = params.api;
    this.gridColumnApiSPV = params.columnApi;      
    params.api.setRowData(this.AssetDetails);  
  }
  istable:Boolean=true;
  pdfbtn:Boolean=false;
  AssetDetails:any[];
  LoadDetails() {
    
    this.istable = true;
    this.showloader = true;
    this.AssetDetails = [];
    const req = new InputRequest(); 
    req.DIRECTION_ID="40";
    req.TYPEID="SPACE_RES_EXPIRIED_DATES";
    req.INPUT_01=this.asset.month.value;
    req.INPUT_02=this.asset.year1.value;
    this.service.postData(req, "CashReceipt40").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.AssetDetails = data.Details;
        console.log(data.Details);
        this.gridApiSPV.setRowData(this.AssetDetails);
        
      }
      else {
        this.pdfbtn = false;          
        this.gridApiSPV.setRowData([]);

      }  
    },
      error => console.log(error));   

      
  }

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
    this.gridApi.exportDataAsExcel();
    
  }   
  ExportToExcelSPV()
  {
    this.gridApiSPV.exportDataAsCsv();
  }
  yearlist1:any[]; 
  LoadYears() {  
    this.showloader = true;
    const req = new InputRequest();  
     req.INPUT_02 = 'Years';
    // req.INPUT_02 = this.workLocationCode;  
      
    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.yearlist1 = data.Details;  
      }  
    },
      error => console.log(error));  
  }    

  GetDetails() {

    this.isSubmit = true;  
      this.LoadDetails();
      
    }
    //date start
    minDate: string;
 getCurrentDate(): Date {
     return new Date();
 }
    //date end



}
