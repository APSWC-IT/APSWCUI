import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AadharValidateService } from 'src/app/Services/aadhar-validate.service';
import { WHButtonRendererComponent } from 'src/app/custome-directives/whbutton-renderer.component';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { HttpClient, HttpEventType } from '@angular/common/http';
import { DomSanitizer } from '@angular/platform-browser';
import { MustMatch } from 'src/app/custome-directives/must-match.validator';
import { DigiServices } from 'src/app/Services/Digilocker.services';
import { Position } from '@angular/compiler';
import { AfterViewInit, ElementRef } from '@angular/core';
@Component({
  selector: 'app-warehousemaster',
  templateUrl: './warehousemaster.component.html',
  styleUrls: ['./warehousemaster.component.css']
})
export class WarehousemasterComponent implements OnInit {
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
  logUserDesigName: string = sessionStorage.getItem("logUserDesigName");
  logUserSectionName: string = sessionStorage.getItem("logUserSectionName");

  public componenisPasswordChangedts;
  public myAngularxQrCode: string = null;
  @Output() public onUploadFinished = new EventEmitter();

  whkeyword: string = "warehousE_NAME"; 
  IsPerActive: string;
  IsPerInactive: string;
  IsPerHired: string;
  IsPerDehired: string;
  WareHouseMasterbttnForm: FormGroup;
  WHNameSelect(event): void {
    this.subf.Warehouse_Name.setValue("");
  }
  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Warehouse Name', width: 150, field: 'warehousE_NAME', cellRenderer: 'actionrender' },

    { headerName: 'Regional Manager Approve/Reject Status', width: 100, field: 'rM_APPROVE_STATUS' },
    { headerName: 'General Manager Approve/Reject Status', width: 100, field: 'gM_APPROVE_STATUS' },
 
    { headerName: 'Warehouse Address', width: 180, field: 'address' },
    { headerName: 'Regional Office', width: 120, field: 'region' },
    { headerName: 'Warehouse Type', width: 120, field: 'warehousE_TYPE' },
    { headerName: 'Total Storage Capacity', width: 150, field: 'totaL_STORAGE' },
    { headerName: 'Manager Contact Details', width: 180, field: 'contacT_DETAILS' },
    { headerName: 'Facilities Available', width: 150, field: 'facilitY_AVALIABLE' },
    { headerName: 'Status', width: 100, field: 'iS_ACTIVE' },
    { headerName: 'Hired', width: 100, field: 'hireD_ON' },
    { headerName: 'Layout Status', width: 100, field: 'iS_LAYOUT_CREATED' },
    { headerName: 'Warehouse Manager Layout Approve/Reject status', width: 100, field: 'iS_GM_APPROVED' },
    { headerName: 'Regional Manager Layout Approve/Reject status', width: 100, field: 'iS_RM_APPROVED' },
    {
      
      headerName: 'Action', unSortIcon: false, width: 80, hide: (this.IsPerAdd != "1"), cellRenderer: 'buttonRenderer', floatingFilter: false,
      // cellRendererParams: {
      //   editClick: this.EditWareHouse.bind(this),
      //   historyClick: this.HistoryWareHouse.bind(this),
      //   viewClick: this.ViewWareHouse.bind(this),
      // },
    }
  ];
  //hide: (this.IsPerAdd != "1"),
  CmdtyinsucolumnDefs = [

    { headerName: 'S.No', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Commodity Group', width: 120, field: 'commoditY_GROUP_NAME' },
    { headerName: 'Commodity Name', width: 120, field: 'commoditY_NAME' },
    { headerName: 'Variety Name', width: 120, field: 'varietY_NAME' },
    { headerName: 'Grade', width: 100, field: 'gradE_NAME' },
    { headerName: 'Insurance Value', width: 150, field: 'peR_TON_RATE' },
    { headerName: 'Applicable Start Date', width: 150, field: 'applicablE_START_DATE' },
    { headerName: 'Applicable End Date', width: 150, field: 'applicablE_END_DATE' },


  ]

  modeltitle: string = "Add";
  bindtext: string;

  bindtextmob: string;
  WH_Type: any;
  Region_Type: any;
  warehouses: any[];
  Facilities_seltd: string[];
  Facilities_append: string[];
  Facilites: any[];
  DistList: any[];
  public lat;
  public lng;
  whb_maitn_period_dd: any[];
  whb_maint_cmpny_dd: any[];
  Pincodedata: any[] = [];
  RUList: any[]; mandalslist: any[]; villagelist: any[]; WH_TYPES: any[]; WH_R_Offices: any[]; wh_history: any[];
  District: any;
  Commoditylist: any = [];
  Commodityrate_list: any = [];
  rebatelist: any = [];
  Commoditygrouplist: any = [];
  comd_vartylist: any[];
  gradelist: any[];
  insurances: any = [];
  agremntstartdate: any = "--";
  agremntenddate: any = "--";
  Totalwhcapcity: any = "0";
  Premiumamut: any = "0";
  WH_Insurance_status = "0";
  RU: any;
  Muncipal_Mandal: any;
  Village_Town: any;
  Area: any;
  Door_no: any;
  Street_Name: any;
  Landmark: any;
  Pincode: any;
  Owner_Name: any;
  Owner_Mob_no: any;
  Warehouse_Id: any;
  Warehouse_Name: any;
  Capacity: any;
  ImagePath: any;
  Base64Image: any;
  SYSTEM_WH_CODE: any;
  Latitude: any;
  Longitude: any;
  IsWHActive: any;
  WH_inactive_rmks: any;
  isactive_field: any;
  HiredDate: any;
  Commencementdate: any;
  NgbDateStruct: any;
  preview_doc: any;
  preview_pohoto: any;
  seldocpath: any;
  seldoctype: string = "";
  seldoccat: string = "";
  SectionID: any;
  code: any;
  Accesstoken: any;
  FilesDD: any;
  Docpath: any;
  Authstatus: any;
  UploadFilesDD: any;
  IssuedDocView: boolean = true;
  viewbtnname: any;
  uri: any;
  DigiDetails: any[];
  showDocpath: any;
  hrefdata: any;
  Details: any;
  name: any;
  dob: any;
  gender: any;
  preview: string = "";
  //seldocpath2: any;
  seldoctype2: string = "";
  //seldoccat2: string = "";


  latlngValpattern = "/^-?([0-8]?[0-9]|90)\.[0-9]{1,6},-?((1?[0-7]?|[0-9]?)[0-9]|180)\.[0-9]{1,6}$/";
  IFSCPattern = "^[A-Z]{4}0[A-Z0-9]{6}$";
  caploc: boolean = false;
  showloader: boolean = true;
  mob_uid_isvalid: Boolean = true;
  facilitydiv: boolean = true;
  doc_change: boolean = false;
  public isEdit: boolean = false;
  isactive_flag: boolean = false;
  hireddatediv: boolean = false;
  whaddcomple: boolean = false;
  WeighBridgecomple: boolean = false;
  Insurancecomple: boolean = false;
  public WHsubmitted: boolean = false;
  public WHLand: boolean = false;
  propertycomple: boolean = false;


  public whbsubmi: boolean = false;
  public ptfsubmi: boolean = false;
  public WHReg: boolean = false;
  public WHB: boolean = false;
  public insurncsubmi: boolean = false;
  response: { dbPath: '' };
  WHDOC: any;
  isTextBoxDisabled: any;
  WareHouseMasterForm: FormGroup;
  WarehouseLand: FormGroup;
  WarehousePlan:FormGroup;
  WarehouseBank: FormGroup;
  WeighbridgeForm: FormGroup;
  PropertyTaxForm: FormGroup;
  WHInsuranceForm: FormGroup;
  WarehouseReg: FormGroup;
  WarehouseEReg: FormGroup;
  gridApi: any;
  gridColumnApi: any;

  CmdtyinsugridApi: any;
  CmdtyinsugridColumnApi: any;
  public defaultColDef;
  public icons;
  frameworkComponents: any;
  public components;
  public progress: number;
  public message: string;

  public progress2: number;
  public message2: string;
 

  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private uidservice: AadharValidateService,
    private datef: CustomDateParserFormatter,
    private EncrDecr: EncrDecrServiceService,
    private sanitizer: DomSanitizer,
    private digiservice: DigiServices,
    private elementRef: ElementRef
  ) {


    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
    }


    this.frameworkComponents = {
      buttonRenderer: WHButtonRendererComponent,
    }

    let edithtml = "";
    let viewhtml = "";
    let aprrej = "";
    let hirdeh = "";
    // '<span class="dropdown-item text-center HiredClick"><i class="fa fa-plus">Hired/Dehired</i></span>' 
    if (this.IsPerUpdate == "1")
      edithtml = '<span class="dropdown-item text-center editClick"><i class="fa fa-edit"></i> Edit</span>' ;
    if (this.IsPerView == "1")
      viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>'+
      '<span class="dropdown-item text-center HiredClick"><i class="fa fa-plus">Hired/Dehired</i></span>'  ;
    if (this.logUserrole == "2" || this.logUserrole == "1" || this.logUserrole == "9" || this.logUserrole == "33"  || this.logUserrole == "38")
      aprrej = '<span class="dropdown-item text-center Aprrej"><i class="fa fa-check"></i> Approve/Reject</span>';
  if ( this.logUserrole == "38"  )
  hirdeh =    '<span class="dropdown-item text-center activeClick"><i class="fa fa-check-circle-o">Active/Inactive</i></span>' ;
    
    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },


      actionrender: function (params) {

        var eSpan3 = document.createElement('div');

        eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + edithtml + viewhtml + aprrej +
          '</div>';

        return eSpan3;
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


  @ViewChild('addModal') public addModal: ModalDirective;
  @ViewChild('editModal') public editModal: ModalDirective;
  @ViewChild('viewModal') public viewModal: ModalDirective;
  @ViewChild('historyModal') public historyModal: ModalDirective;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('previewModal') public previewModal: ModalDirective;
  @ViewChild('DetailList') public DetailList: ModalDirective;
  @ViewChild('FilesList') public FilesList: ModalDirective;
  @ViewChild('viewbuttonModal') public viewbuttonModal: ModalDirective

  @ViewChild('PreviewViewModal') public PreviewViewModal: ModalDirective;


  dataclicked(params) {
    //buttonRenderer
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center editClick" || params.event.target.classList.value == "fa fa-edit") {
        this.EditWareHouse(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.ViewWareHouse(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center HistoryClick" || params.event.target.classList.value == "fa fa-history") {
        this.HistoryWareHouse(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center Aprrej" || params.event.target.classList.value == "fa fa-check") {
        this.ApproveView(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center activeClick" || params.event.target.classList.value == "fa fa-check-circle-o") {
        this.ActiveInactiveView(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center HiredClick" || params.event.target.classList.value == "fa fa-plus") {
        this.HireDehiredView(params);
      }
    }

    if (params.colDef.cellRenderer == "buttonRenderer") {
      this.HistoryWareHouse(params);
    }

  }
  actint:boolean = false;
  htag:boolean = false;
  atag:boolean = false;
  ActiveInactiveView(row){
    this.wh_id="";
    this.actint = true;
    this.htag=false;
    this.atag=true;
    this.check = true;
    this.dehie = false;
    this.resetallforms();
    const data = row.data;
    this.showloader = true;
    this.wh_id=data.warehousE_CODE;
    const req = new InputRequest();
    req.INPUT_01 = data.warehousE_CODE;
    this.service.postData(req, "GetWH_View").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.viewWarehouse_details(data.Details[0]);
        //this.viewModal.hide();
        this.viewbuttonModal.show();
        
      }
     

    },
      error => console.log(error));


  }
  Rdbactive = "1";
  active(val) {
    
    if (this.bt.checks.value == "" || this.bt.checks.value == undefined || this.bt.checks.value == null) {
      Swal.fire("info", "Please Select Declaration", "info");
      this.showloader = false;
      return false;
    }
    if (val == '1') {
      this.Rdbactive = "1";
      //this.ActiveInactiveDetails("ACTIVE_INACTIVE","IS_ACTIVE");
    }
  
    if (val == '0') {
      this.Rdbactive = "0";
     // this.ActiveInactiveDetails("ACTIVE_INACTIVE","IS_ACTIVE");
    }
    
  }
 
 
  wh_id:any;
  dehie:boolean ;
  HireDehiredView(row){
    this.wh_id="";
    this.htag=true;
    this.dehie = true;
    this.check = true;
    this.actint = false;
    this.atag=false;
    this.resetallforms();
    const data = row.data;
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = data.warehousE_CODE;
    this.wh_id=data.warehousE_CODE;
    this.service.postData(req, "GetWH_View").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.viewWarehouse_details(data.Details[0]);
         this.viewModal.hide();
        this.viewbuttonModal.show();
       
        
      }

    },
      error => console.log(error));

    

  }

  RdbHire = "1";
  hiredee(val) {
    
    if (this.bt.checks.value == "" || this.bt.checks.value == undefined || this.bt.checks.value == null) {
      Swal.fire("info", "Please Select Declaration", "info");
      this.showloader = false;
      return false;
    }
    // if (val == '1') {
    //   this.RdbHire = "1";
    //  // this. HiredDetails("HIRED");
    // }
  
    // if (val == '0') {
    //   this.RdbHire = "0";
    // //  this.DehiredDetails("DE_HIRED");
    // }
  }
  




  ngOnInit(): void {
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
    this.Facilities_seltd = new Array<string>();
    this.FacilityAvalb();

    this.LoadWareHousTypes();
    this.Load_WH_Regional_offices();
    //this.LoadDistricts();
    this.ruralurbanlist();
    this.load_WB_cmpnyies();
    this.load_WB_periods("");

    this.loadComiditydetails();
    //this.LoadInsurances();


    this.WareHouseMasterForm = this.formBuilder.group({

      WH_Type: [null, Validators.required],
      WHC_Type: [null, Validators.required],
      Region_Type: [null, Validators.required],
      District: [null, Validators.required],
      RU: [null, Validators.required],
      Muncipal_Mandal: [null, Validators.required],
      Village_Town: [null],
      Area: ['', Validators.required],
      Door_no: [''],
      Street_Name: [''],
      Landmark: [''],
      Pincode: ['', [Validators.required, Validators.minLength(6)]],
      // Owner_Name: [''],
      Mgr_Mob_no: ['', [Validators.required, Validators.minLength(10), Validators.pattern('[6-9]\\d{9}')]],
      HiredDate: [''],
      Warehouse_Id: ['', Validators.required],
      Warehouse_Name: ['', Validators.required],
      APSWC_ManagerName: ['', Validators.required],
      Capacity: ['', [Validators.required, Validators.minLength(3)]],
      ImagePath: [''],
      Base64Image: [''],
      SYSTEM_WH_CODE: [''],
      Latitude: ['', Validators.required],
      Longitude: ['', Validators.required],
      IsWHActive: [''],
      WH_inactive_rmks: [''],
      Commencementdate: ['', Validators.required],
      WHDOC: [''],
      RegDoc: [''],
      GodownArea: ['', Validators.required],
      Landownership: ['', Validators.required],
      yearofHandingGdw: [''],
      ElectricityLoad: ['', Validators.required],

      owner: new FormArray([
        this.formBuilder.group({
          Owner_Name: [''],
          Owner_Mob_no: [''],
          // PaymentDate: ['', Validators.required],

        })
      ])

    })

    this.WeighbridgeForm = this.formBuilder.group({
      WHBridgeDetails: new FormArray([
        this.formBuilder.group({
          //whblicenseno: ['', Validators.required],
          whbmanfby: ['', Validators.required],
          whbcapacity: ['', Validators.required],
          //whbcommencdate: ['', Validators.required],
          whbstampingdate: ['', Validators.required],
          whbstampingduedate: ['', Validators.required],
          whb_maintnc_cmpny: [null],
          whb_maintnc_h: [''],
          whb_maintnc_period: [null, Validators.required],

        })
      ])


   


    })
    this.WHInsuranceForm = this.formBuilder.group({
      whinsurancecmpny: [null, Validators.required],
      refundamt: [''],
      WHInsuranceDetails: new FormArray([
        this.formBuilder.group({
          commoditygroup: [null, Validators.required],
          commodity: [null, Validators.required],
          Variety: [null],
          Grade: [null],
          pertonrate: ['', Validators.required]


        })
      ])


    })

    
    this.PropertyTaxForm = this.formBuilder.group({
      PropertyTFormA: new FormArray([
        this.formBuilder.group({
          
          PrptAsmtNo: ['', Validators.required],
          proprtytaxdate: ['', Validators.required],     
          proprtytaxpaiddate: ['', Validators.required],
          siteplan: [null, Validators.required],
         
        })
      ])


   


    })


    this.WarehouseLand = this.formBuilder.group({
      acquiredDate: ['', Validators.required],
      LandType: ['', Validators.required],
      ExtendLand: ['', Validators.required],
      Surveyno: ['', Validators.required],
      landextsno: ['', Validators.required],

      DocumentDate: ['', Validators.required],
      DocNumber: ['', Validators.required],
      AmountPaid: ['', Validators.required],
      Cheque: ['', Validators.required],
      PaymentDate: ['', Validators.required],
      Acqdoc: [''],
      Acqdocdoc: [''],
    })

    this.WarehouseReg = this.formBuilder.group({
      Warehouse_Licencnum: ['', Validators.required],
      WHExpireddate: ['', Validators.required],
      WHvaliddate: [''],
      Produedate: [''],
      EleWeightsale: ['', Validators.required],
      fssairegno: ['', Validators.required],
      FoodLicncduedate: [''],
      FireExtnceduedate: [''],
      SumComisurancevalue: [''],
      wdraregno: [''],
      wdraregduedate: [''],
      PrptAsmtNo: [''],
      proprtytaxdate: [''],
      PrptTaxpaidOn: [''],
      Siteplan: [null],
    })
    this.WarehouseEReg = this.formBuilder.group({
      RegDoc: [''],
      WH_exe_rmks: [''],
      check: ['']
    })
    this.WareHouseMasterbttnForm = this.formBuilder.group({
      checks: [''],
    })



    this.WarehouseBank = this.formBuilder.group({
      AccLength: [],
      AccountHName: ['', Validators.required],
      AccountNumber: ['', Validators.required],
      ConfirmAccountNumber: ['', Validators.required],
      IFSCCode: ['', [Validators.required, Validators.minLength(11), Validators.pattern(this.IFSCPattern)]],
      BankName: ['', Validators.required],
      BranchName: ['', Validators.required],
    }, {
      validator: MustMatch('AccountNumber', 'ConfirmAccountNumber')
    })


    this.WarehousePlan = this.formBuilder.group({
     
      WHPLANDOC: [''],
      WHpLAN_Doc: [''],
    }) 

  }




  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    this.LoadWareHousList();
    //params.api.setRowData(this.warehouses);
    //this.gridApi.sizeColumnsToFit();
  }

  BindDatapend(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    this.LoadWareHousList();
    //params.api.setRowData(this.warehouses);
    //this.gridApi.sizeColumnsToFit();
  }

  CmdtyinsuBindData(params) {
    this.CmdtyinsugridApi = params.api;
    this.CmdtyinsugridColumnApi = params.columnApi;


  }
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
  LoadWareHousTypes() {

    this.service.getData("GetWH_Type").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WH_TYPES = data.Details;

      } else
        Swal.fire('warning', data.StatusMessage, 'warning');



    },
      error => console.log(error));


  }
  radname: string = "1"
  reqapp(val) {
    if (val == "1") {
      this.radname = "1";
    }
    if (val == "2") {
      this.radname = "2";
    }

  }

  Load_WH_Regional_offices() {
    this.service.getData("GetWH_Regionalofficers").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WH_R_Offices = data.Details;
      } else
        Swal.fire('warning', data.StatusMessage, 'warning');



    },
      error => console.log(error));


  }

  FacilityAvalb() {
    this.Facilites = [
      { Facility_Name: 'Providing Space for Storage', isSelected: false },
      { Facility_Name: 'Disinfestation Service', isSelected: false },
      //{ Facility_Name: 'Pest Control Service',isSelected: false },
      { Facility_Name: 'Cold Storage', isSelected: false }

    ]
  }
  ApproveReject() {
    const req = new InputRequest();

    req.INPUT_01 = this.selectedarray;

    if (this.logUserrole == "2" || this.logUserrole == "33") {
      req.INPUT_05 = this.logUserName;
      req.INPUT_08 = "RM";
      req.INPUT_04 = this.radname;
    }
    if (this.logUserrole == "1" || this.logUserrole == "9" || this.logUserrole == "38") {
      req.INPUT_07 = this.logUserName;
      req.INPUT_08 = "GM";
      req.INPUT_06 = this.radname;
    }

    this.service.postData(req, "WarehouseApprove").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        Swal.fire("info", "Submit Successfully", "info"); this.PreviewViewModal.hide(); this.LoadWareHousList();

      }
      else {
        Swal.fire("info", "Submit Failed", "info");
      }

    },
      error => console.log(error));
  }

  changewarehous(val) {
    if (val == "1" || val == "2") {
      this.bindtext = "Warehouse Manger";
      this.bindtextmob = "Warehouse Manger";
      // this.subf.Owner_Mob_no.setValue("");
      // this.subf.Owner_Name.setValue("");
     // this.hireddatediv = false;
      this.AddOwner();
    }
    else {
      this.AddOwner();
      this.bindtext = "Owner";
      this.bindtextmob = "Owner";
      // this.subf.Owner_Mob_no.setValue("");
      // this.subf.Owner_Name.setValue("");
     // this.hireddatediv = true;

    }

  }

  AddOwner() {
    this.o.push(this.formBuilder.group({
      Owner_Name: [''],
      Owner_Mob_no: [''],
    }));
  }
  RemoveOwner(index) {
    this.o.removeAt(index);
  }
  LoadDistricts() {

    this.DistList = [];
    this.mandalslist = [];
    this.villagelist = [];
    this.Facilities_seltd = [];
    this.FacilityAvalb();
    this.subf.District.setValue(null);
    this.subf.RU.setValue(null);
    this.subf.Village_Town.setValue(null);
    this.subf.Muncipal_Mandal.setValue(null);
    this.subf.Area.setValue("")
    this.subf.Door_no.setValue("")
    this.subf.Street_Name.setValue("")
    this.subf.Landmark.setValue("")
    //this.subf.Pincode.setValue("")
    // this.subf.Owner_Name.setValue("")
    // this.subf.Owner_Mob_no.setValue("")
    // this.subf.Warehouse_Id.setValue("")
    // this.subf.Capacity.setValue("")
    // this.subf.ImagePath.setValue("")
    // this.subf.Latitude.setValue("")
    // this.subf.Longitude.setValue("")
    // this.subf.Warehouse_Name.setValue("")
    const req = new InputRequest();
    req.INPUT_01 = this.subf.Region_Type.value;
    this.service.postData(req, "GetRegionDistricts").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.DistList = data.Details;
      }
    },
      error => console.log(error));

  }

  PincodeDetails() {
    this.Pincodedata = [];
    if (this.subf.Pincode.value.length == "6") {
      if (!this.subf.Region_Type.value) {
        Swal.fire("info", "Please Select Regional Office", "info");
        this.subf.Pincode.setValue(null);
        return true;
      }
      this.DistList = [];
      this.RUList = [];
      this.mandalslist = [];
      this.villagelist = [];
      this.subf.District.setValue(null);
      this.subf.RU.setValue(null);
      this.subf.Muncipal_Mandal.setValue(null);
      this.showloader = true;
      const req = new InputRequest();
      req.INPUT_01 = this.subf.Pincode.value;
      req.INPUT_02 = this.subf.Region_Type.value;
      this.service.postData(req, "GetPincodeDetails").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.Pincodedata = data.Details;
          if (this.subf.Region_Type.value == data.Details[0].regioN_CODE) {
            if (data.Details.length == 1) {
              this.DistList = data.Details;
              this.RUList = data.Details;
              this.mandalslist = data.Details;
              this.subf.District.setValue(data.Details[0].districT_CODE);
              this.subf.RU.setValue(data.Details[0].id);
              this.subf.Muncipal_Mandal.setValue(data.Details[0].mmC_CODE);
              this.LoadVillages();

            }
            else {

              const distinctThings = data.Details.filter(
                (thing, i, arr) => arr.findIndex(t => t.districT_CODE === thing.districT_CODE) === i
              );

              const distinctRU = data.Details.filter(
                (thing, i, arr) => arr.findIndex(t => t.id === thing.id) === i
              );
              this.DistList = distinctThings;
              this.RUList = distinctRU;
            }
          }
          else {
            //Swal.fire("info", "Entered Pincode is Out Of Region Please Enter With in the Region Pincode !!!", "info");
          //  this.subf.Pincode.setValue(null);
          this.LoadDistricts();
          this.ruralurbanlist();
            return true;

          }
        }
        else {

          this.LoadDistricts();
          this.ruralurbanlist();
        }


      },
        error => console.log(error));
    }


  }

  Districtchnge() {
    this.mandalslist = [];
    this.villagelist = [];
    this.subf.RU.setValue(null);
    this.subf.Village_Town.setValue(null);
    this.subf.Muncipal_Mandal.setValue(null);

  }
  ruralurbanlist() {

    this.service.getData("GetAreaTypes").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.RUList = data.Details;

      }

    })
  }

  mob_uid_validate(mobilephone) {
    if (mobilephone.length === 10)
      this.mob_uid_isvalid = this.uidservice.validatemob(mobilephone);

  }

  Loadmandls() {


    this.mandalslist = [];
    this.villagelist = [];
    this.subf.Village_Town.setValue(null);
    this.subf.Muncipal_Mandal.setValue(null);
   // if (this.Pincodedata.length == [].length) {
      if (this.subf.District.value && this.subf.RU.value) {
        this.showloader = true;
        const req = new InputRequest();
        req.INPUT_01 = this.subf.RU.value;
        req.INPUT_02 = this.subf.District.value;
        this.service.postData(req, "GetMandlas").subscribe(data => {
          this.showloader = false;
          if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

            this.mandalslist = data.Details;

          }

        },
          error => console.log(error));
      }
    // }
    // else {

    //   this.mandalslist = this.Pincodedata.filter(m => m.id == this.subf.RU.value);
    //   this.mandalslist = this.mandalslist.filter(
    //     (thing, i, arr) => arr.findIndex(t => t.mmC_CODE === thing.mmC_CODE) === i
    //   );


    // }

  }

  LoadVillages() {
    this.villagelist = [];
    this.subf.Village_Town.setValue(null);
    this.showloader = true;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_02": this.subf.District.value, "INPUT_03": this.subf.Muncipal_Mandal.value }
    this.service.postData(obj, "GetVillages").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.villagelist = data.Details;
      }

    },
      error => console.log(error));
  }

  load_WB_cmpnyies() {

    this.showloader = true;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": "WB_COMPANY" }
    this.service.postData(obj, "GetWeigh_Bridge_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.whb_maint_cmpny_dd = data.Details;
      }

    },
      error => console.log(error));
  }


  load_WB_periods(val) {

    this.showloader = true;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": "WB_PERIOD", "INPUT_02": val }
    this.service.postData(obj, "GetWeigh_Bridge_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.whb_maitn_period_dd = data.Details;
      }

    },
      error => console.log(error));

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

    this.f1.controls[i].patchValue({
      Variety: null,
      Grade: null,
      pertonrate: null

    });

    if (this.f1.value[i].commoditygroup) {
      this.showloader = true;
      const req = new InputRequest();
      req.INPUT_01 = this.f1.value[i].commoditygroup;
      req.INPUT_02 = "COMMODITY";
      this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.Commoditylist = data.Details;
        }
      },

        error => console.log(error));

    }
  }


  loadvarieties(i, val) {

    const req = new InputRequest();

    if (val == "VARIETY") {

      this.f1.controls[i].patchValue({

        grade: null,
        pertonrate: null

      });
      if (this.f1.value[i].commoditygroup && this.f1.value[i].commodity) {

        req.INPUT_01 = this.f1.value[i].commoditygroup;
        req.INPUT_02 = this.f1.value[i].commodity;
        req.INPUT_04 = val;
      }

    }
    else {
      this.f1.controls[i].patchValue({

        pertonrate: null
      });
      if (this.f1.value[i].commoditygroup && this.f1.value[i].commodity) {
        this.gradelist = [];
        req.INPUT_01 = this.f1.value[i].commoditygroup;
        req.INPUT_02 = this.f1.value[i].commodity;
        req.INPUT_03 = this.f1.value[i].Variety;
        req.INPUT_04 = val;
      }
    }
    this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (val == "VARIETY")
          this.comd_vartylist = data.Details;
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
    this.f1.controls[i].patchValue({

      pertonrate: null
    });

    if (this.f1.value[i].Variety) {
      this.showloader = true;
      this.loadvarieties(i, val)
    }
  }

  appendcomdity(i, comditygrupid: string) {
    this.Commoditylist = [];
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = comditygrupid;
    req.INPUT_02 = "COMMODITY";
    this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Commoditylist = data.Details;

      }
    },

      error => console.log(error));
  }

  appendvarity(i, val, comditygrupid: string, comdityid: string, Varietyid: string) {

    const req = new InputRequest();

    if (val == "VARIETY") {


      const req = new InputRequest();
      req.INPUT_01 = comditygrupid;
      req.INPUT_02 = comdityid
      req.INPUT_04 = val;

    }
    else {

      this.gradelist = [];
      req.INPUT_01 = comditygrupid;
      req.INPUT_02 = comdityid;
      req.INPUT_03 = Varietyid;
      req.INPUT_04 = val;
    }
    this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (val == "VARIETY")
          this.comd_vartylist = data.Details;
        else {
          this.gradelist = data.Details;

        }

        console.log(data.Details);

      }
      else {
        //Swal.fire('warning', data.StatusMessage, 'warning');
        console.log(data.StatusMessage);
        this.showloader = false;
      }

    },

      error => console.log(error));
  }

  appendgrades(i, val, comditygrupid, comdityid, Varietyid) {
    this.gradelist = [];

    if (this.f1.value[i].Variety) {
      this.showloader = true;
      this.appendvarity(i, val, comditygrupid, comdityid, Varietyid)
    }
  }


  LoadInsurances() {
    const req = new InputRequest();
    req.INPUT_01 = this.subf.SYSTEM_WH_CODE.value;
    this.service.postData(req, "GetInsuranceList").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.insurances = data.Details;
      }
    },
      error => console.log(error));
  }

  Loadinsurancecmpnydetails() {


    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.whInsuf.whinsurancecmpny.value;
    this.service.postData(req, "InsuranceCmpnywiseDetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.agremntstartdate = data.Details[0].insurancE_START_DATE;
        this.agremntenddate = data.Details[0].insurancE_END_DATE;
        this.Premiumamut = data.Details[0].insurancE_PREMIUM_AMOUNT;

      }
    },

      error => console.log(error));

    this.comdtywiseinsurancevalue();
  }



  // check box change
  oncheckboxchange(checkedname: string, e: any) {

    if (e.target.checked) {
      this.Facilities_seltd.push(checkedname);

      console.log(this.Facilities_seltd.toString());
      this.facilitydiv = true;

    }
    else {
      this.Facilities_seltd = this.Facilities_seltd.filter(m => m != checkedname);

      console.log(this.Facilities_seltd.toString());



    }


  }


  GetIFSCDetails(val) {
    if (this.subfb.IFSCCode.value.length == 11) {


      this.subfb.AccountNumber.setValue('');
      this.subfb.ConfirmAccountNumber.setValue('');
      this.subfb.AccountHName.setValue('');
      this.showloader = true;

      var data = { 'INPUT_01': this.subfb.IFSCCode.value };

      this.service.postData(data, "GetIFSCCodeDetails").subscribe(data => {
        this.showloader = false;

        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          let result = data.Details[0];


          this.subfb.AccLength.setValue(result.aC_LEANTH);
          this.subfb.BankName.setValue(result.banK_NAME);
          this.subfb.BranchName.setValue(result.branch);


        }
        else
          Swal.fire('warning', data.StatusMessage, 'warning');

      },
        error => console.log(error));
    }

  }

  onSelectFile(event) {
    let url: string;
    if (event.target.files && event.target.files[0]) {
      let imagetype = event.target.files[0].type;
      let imagesize = event.target.files[0].size;

      if (imagetype != 'image/jpeg' && imagetype != 'image/png') {
        Swal.fire('info', 'Please upload jpeg,jpg,png files only', 'info');
        return false;
      }

      if (imagetype == 'image/jpeg' || imagetype == 'image/png')
        this.seldoctype = 'IMAGE';

      if (imagesize > 2097152) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        return false;
      }


      this.seldoccat = imagetype;
      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat);
          const blobUrl = URL.createObjectURL(blob);
          //this.seldocpath = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          this.preview_doc = this.sanitizer.bypassSecurityTrustUrl(blobUrl);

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

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.preview_pohoto = '';
            this.progress = 0;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
            if (event.type === HttpEventType.UploadProgress)
              this.progress = Math.round(100 * event.loaded / event.total);
            else if (event.type === HttpEventType.Response) {
              this.doc_change = false;
              this.message = 'Upload success.'
              this.uploadFinished(event.body, "WH_PHOTO");
            }
          }
        });


      // var reader = new FileReader();

      // reader.readAsDataURL(event.target.files[0]); // read file as data url

      // reader.onload = (event) => { // called once readAsDataURL is completed
      //   this.subf.Base64Image.setValue(event.target.result);
      // }
    }
  }

  preview_pohoto1: any;
  preview_doc1: any;
  progress1 = 0;
  message1: any;

  uploadFileLand(event) {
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
          this.preview_doc1 = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          //this.seldocpath = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        }
        else {
          this.seldocpath = reader.result as string;
          this.preview_pohoto1 = this.seldocpath;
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
            this.showloader = false;
            this.seldoctype = '';
            this.doc_change = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
            if (event.type === HttpEventType.UploadProgress)
              this.progress1 = Math.round(100 * event.loaded / event.total);
            else if (event.type === HttpEventType.Response) {
              this.doc_change = true;
              this.message1 = 'Upload success.';
              this.uploadFinished(event.body, "WHLand");


            }
          }
        });


    }
  };
  uploadFile(event) {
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
          this.preview_doc = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          //this.seldocpath = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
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
            this.showloader = false;
            this.seldoctype = '';
            this.doc_change = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
            if (event.type === HttpEventType.UploadProgress)
              this.progress = Math.round(100 * event.loaded / event.total);
            else if (event.type === HttpEventType.Response) {
              this.doc_change = true;
              this.message = 'Upload success.';
              this.uploadFinished(event.body, "WH_DOC");


            }
          }
        });


    }
  };

  uploadFilePlan(event) {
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
          this.preview_doc = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          //this.seldocpath = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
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
            this.showloader = false;
            this.seldoctype = '';
            this.doc_change = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
            if (event.type === HttpEventType.UploadProgress)
              this.progress2 = Math.round(100 * event.loaded / event.total);
            else if (event.type === HttpEventType.Response) {
              this.doc_change = true;
              this.message2 = 'Upload success.';
              this.uploadFinished(event.body, "WH_PLAN");


            }
          }
        });
    }
  };

  public createImgPath = (serverPath: string) => {
    //return `http://uat.apswc.ap.gov.in/APSWCAPP/${serverPath}`;
    return `${this.service.filebaseUrl.replace("api/FilesUpload", "")}${serverPath}`;
  }

  public uploadFinished = (event, doctype) => {
    // this.response = event;
    //alert(this.response.dbPath)
    if (doctype == 'WH_PHOTO')
      this.subf.Base64Image.setValue(event.fullPath);
    else if (doctype == 'WH_DOC')
      this.subf.WHDOC.setValue(event.fullPath);
    else if (doctype == 'WHLand')
      this.wareland.Acqdocdoc.setValue(event.fullPath);
   else if (doctype == 'WH_PLAN')
      this.wareplan.WHPLANDOC.setValue(event.fullPath);
    else if (doctype == 'EXE')
      this.exedoc=event.fullPath;


  }
exedoc:any;
  AddWareHouse() {
    this.caploc = false;
    this.resetallforms();
    this.modeltitle = "Add";
    this.isEdit = true;
    this.subf.District.setValue(null);
    this.subf.RU.setValue(null);
    this.subf.WH_Type.setValue(null);
    this.subf.WHC_Type.setValue(null);
    this.subf.Region_Type.setValue(null);
    this.subf.Village_Town.setValue(null);
    this.subf.Muncipal_Mandal.setValue(null);
    this.subf.SYSTEM_WH_CODE.setValue("");
    this.f.push(this.formBuilder.group({
      //whblicenseno: ['', Validators.required],
      whbmanfby: ['', Validators.required],
      whbcapacity: ['', Validators.required],
      //whbcommencdate: ['', Validators.required],
      whbstampingdate: ['', Validators.required],
      whbstampingduedate: ['', Validators.required],

      whb_maintnc_cmpny: [null],
      whb_maintnc_h: [''],
      whb_maintnc_period: [null, Validators.required],
    }));


    this.whInsuf.whinsurancecmpny.setValue(null);
    this.f1.push(this.formBuilder.group({
      commoditygroup: [null, Validators.required],
      commodity: [null, Validators.required],
      Variety: [null],
      Grade: [null],
      pertonrate: ['', Validators.required]

    }));


    //this.AddWHB();
    this.addModal.show();

  }

  RMApprove: boolean = true;
  WarehouselistView: any[];
  WarehouselistWridgeView: any[];
  selectedarray: any;
  Message: any;
  ApproveView(whlist) {
    debugger;

    this.caploc = false;
    //this.logUserrole="103";


    if (this.isAdmin == "1" || this.isWHManager == "1" || this.logUserrole == "1" || this.logUserrole == "2" || this.logUserrole == "9" || this.logUserrole == "33"  || this.logUserrole == "38") {
      this.isTextBoxDisabled = null;
      this.isEdit = false;
    }
    else {
      this.isTextBoxDisabled = true;
      this.isEdit = true;
    }


    const data = whlist.data;
    if (this.logUserrole == "1" || this.logUserrole == "9" ||  this.logUserrole == "38") {
      if (data.rM_APPROVE_STATUS == "Approved") {
        this.RMApprove = true;
        this.Message = "";
      }
      if (data.rM_APPROVE_STATUS == "Rejected") {
        this.RMApprove = false;
        this.Message = "Regional Manager Was Rejected";
      }
      if (data.rM_APPROVE_STATUS == "Pending") {

        this.RMApprove = false;
        this.Message = "Regional Manager Status Pending";
      }
      if (data.gM_APPROVE_STATUS == "Approved" || data.gM_APPROVE_STATUS == "Rejected") {
        this.RMApprove = false;
        this.Message = "General Manager Status Updated";
      }
    }
    if (this.logUserrole == "2" || this.logUserrole == "33") {
      if (data.rM_APPROVE_STATUS == "Approved" || data.rM_APPROVE_STATUS == "Rejected") {
        this.RMApprove = false;
        this.Message = "Regional Manager Status Updated";
      }

      else {

        this.RMApprove = true;
        this.Message = "";
      }
    }


    this.selectedarray = data.warehousE_CODE;


    this.resetallforms();
    this.subf.District.setValue(null);
    this.subf.RU.setValue(null);
    this.subf.WH_Type.setValue(null);
    this.subf.WHC_Type.setValue(null);
    this.subf.Region_Type.setValue(null);
    this.subf.Village_Town.setValue(null);
    this.subf.Muncipal_Mandal.setValue(null);


    this.subf.SYSTEM_WH_CODE.setValue("");
    this.modeltitle = "Edit";
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = data.warehousE_CODE;

    this.service.postData(req, "GetWH_View").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WarehouselistView = data.Details[0];
        this.WarehouselistWridgeView = data.Details;

        this.PreviewViewModal.show();
      }
      this.showloader = false;

    },
      error => console.log(error));



        req.TYPEID="GET_PROPERTY";
        req.DIRECTION_ID="46";

        req.INPUT_01 = data.warehousE_CODE;
      this.service.postData(req, "AssetReg46").subscribe(data => {

        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.Propertytaxlist = data.Details;
        
   
        }
        this.showloader = false;
  
      },
        error => console.log(error));






  }
  Propertytaxlist:any[];

  EditWareHouse(whlist) {
    this.caploc = false;
    //this.logUserrole="103";
    if (this.isAdmin == "1" || this.isWHManager == "1" || this.logUserrole == "1" || this.logUserrole == "2" || this.logUserrole == "9" || this.logUserrole == "33" || this.logUserrole == "38") {
      this.isTextBoxDisabled = null;
      this.isEdit = false
    }
    else {
      this.isTextBoxDisabled = true;
      this.isEdit = true
    }



    const data = whlist.data;
    this.resetallforms();
    this.subf.District.setValue(null);
    this.subf.RU.setValue(null);
    this.subf.WH_Type.setValue(null);
    this.subf.WHC_Type.setValue(null);
    this.subf.Region_Type.setValue(null);
    this.subf.Village_Town.setValue(null);
    this.subf.Muncipal_Mandal.setValue(null);


    this.subf.SYSTEM_WH_CODE.setValue("");
    this.modeltitle = "Edit";
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = data.warehousE_CODE;

    this.service.postData(req, "GetWH_View").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
  
       
        this.fillLandDetails(data.warehousE_CODE, data.Details[0]);
        this.fillWB_details(data.Details);
        this.fillWH_Insurancedetails(data.Details);
        this.editModal.show();
      }
      this.showloader = false;

    },
      error => console.log(error));


  }


  
  fillPropDetails(val, data1: any) {
    debugger;
    const req = new InputRequest();
    req.INPUT_01 = data1.warehousE_CODE;

    this.service.postData(req, "WarehousePropertyData").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

 console.log(data.Details);
 

for (let i = 0; i < data.Details.length; i++) {
  this.pt.push(this.formBuilder.group({
  
    PrptAsmtNo: ['', Validators.required],
    proprtytaxdate: ['', Validators.required],     
    proprtytaxpaiddate: ['', Validators.required],
    siteplan: [null, Validators.required],

  }));
  this.pt.controls[i].patchValue({
    
    PrptAsmtNo: data.Details[i].propertY_ASSESSEMENT_NO,
    proprtytaxdate:  this.datef.parse((data.Details[i].propertY_TAX_DUE_DATE ? data.Details[i].propertY_TAX_DUE_DATE : "").replace("T00:00:00", "")),
    proprtytaxpaiddate:  this.datef.parse((data.Details[i].propertY_TAX_PAID_ON ? data.Details[i].propertY_TAX_PAID_ON : "").replace("T00:00:00", "")),
    siteplan: data.Details[i].sitE_PLAN,
    

  });
}

      } else {
        this.AddPT();
      }
      this.showloader = false;

    },
      error => console.log(error));
  }

  fillLandDetails(val, data1: any) {
    this.fillPropDetails("",data1);
    const req = new InputRequest();
    req.INPUT_01 = data1.warehousE_CODE;

    this.service.postData(req, "GetWarehouseLandData").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.fillWarehouse_details(data1, data.Details[0], "1");

      } else {
        this.fillWarehouse_details(data1, data.Details[0], "0");
      }
      this.showloader = false;

    },
      error => console.log(error));
  }
  center: any;
  district: any;
  onarr: any[]; onno: any[];
  fillWarehouse_details(whdata: any, whdatl: any, val) {
   
    this.center = whdata.warehousE_NAME;
    this.district = whdata.districT_NAME;
    this.Pincodedata = [];
    this.subf.SYSTEM_WH_CODE.setValue(whdata.warehousE_CODE);
    this.subf.WH_Type.setValue(whdata.warehousE_TYPE_CODE.toString());
    if(whdata.commoditY_STORAGE_TYPE)
    {
      this.subf.WHC_Type.setValue(whdata.commoditY_STORAGE_TYPE);
    }
    
    this.changewarehous(whdata.warehousE_TYPE_CODE);
    this.subf.Region_Type.setValue(whdata.regioN_CODE);
    this.LoadDistricts();
    this.subf.District.setValue(whdata.districT_CODE == null ? null : whdata.districT_CODE);
    this.subf.RU.setValue(whdata.ruraL_URBAN == null ? null : whdata.ruraL_URBAN);
    this.Loadmandls();
    this.subf.Muncipal_Mandal.setValue(whdata.mmC_CODE == null ? null : whdata.mmC_CODE);
    this.LoadVillages();
    this.subf.Village_Town.setValue(whdata.warD_VILLAGE_CODE == null ? null : whdata.warD_VILLAGE_CODE);
    this.subf.Area.setValue(whdata.area);
    this.subf.Door_no.setValue(whdata.dooR_NO);
    this.subf.Street_Name.setValue(whdata.streeT_NAME);
    this.subf.Landmark.setValue(whdata.landmark);
    this.subf.Pincode.setValue(whdata.pincode);
   //  this.subf.Owner_Name.setValue(whdata.owneR_NAME);
     this.subf.Mgr_Mob_no.setValue(whdata.mobilE_NO);



    this.subf.HiredDate.setValue(this.datef.parse((whdata.hireD_ON ? whdata.hireD_ON : "").replace("T00:00:00", "")));
    this.subf.Warehouse_Id.setValue(whdata.warehousE_ID);
    this.subf.Capacity.setValue(whdata.totaL_STORAGE);
    this.Totalwhcapcity = whdata.totaL_STORAGE;
    this.subf.Base64Image.setValue(whdata.warehousE_PHOTO);
    whdata.warehousE_PHOTO ? (this.decryptFile(whdata.warehousE_PHOTO, "WH_PHOTO")) : "";
    this.subf.Latitude.setValue(whdata.latitude);
    this.subf.Longitude.setValue(whdata.longitude);
    this.subf.Warehouse_Name.setValue(whdata.warehousE_NAME);
    //this.WHDOC = whdata.documenT_UPLOAD;    
    //this.response = { dbPath: whdata.documenT_UPLOAD };
    this.subf.WHDOC.setValue(whdata.documenT_UPLOAD);
    whdata.documenT_UPLOAD ? (this.decryptFile(whdata.documenT_UPLOAD, "WH_DOC")) : "";
    this.subf.Commencementdate.setValue(this.datef.parse((whdata.commencE_DATE ? whdata.commencE_DATE : "").replace("T00:00:00", "")));
    this.subfr.WHvaliddate.setValue(this.datef.parse((whdata.wH_VALIDTY_DATE ? whdata.wH_VALIDTY_DATE : "").replace("T00:00:00", "")));
    if (whdata.facilitY_AVALIABLE != null && whdata.facilitY_AVALIABLE != "") {
      this.Facilities_append = whdata.facilitY_AVALIABLE.split(",");
      this.Facilites = this.Facilites.map(
        (elem) => {
          elem.isSelected = this.Facilities_append.indexOf(elem.Facility_Name) != -1 ? true : false;
          return elem
        });
    }
    else {
      this.Facilities_append = [];
    }
    this.subf.IsWHActive.setValue(whdata.iS_ACTIVE == "Active" ? "1" : "0");
    this.isactive_field = (whdata.iS_ACTIVE == "Active" ? "1" : "0");


    this.subfb.IFSCCode.setValue(whdata.ifsC_CODE);
    whdata.ifsC_CODE ? this.GetIFSCDetails('EDIT') : "";
    this.subfb.AccountHName.setValue(whdata.accounT_HOLDER_NAME);
    this.subfb.BankName.setValue(whdata.banK_NAME);
    this.subfb.BranchName.setValue(whdata.banK_BRANCH);
    this.subfb.AccountNumber.setValue(whdata.accounT_NUMBER);
    this.subfb.ConfirmAccountNumber.setValue(whdata.accounT_NUMBER);
    this.subfr.Warehouse_Licencnum.setValue(whdata.wH_LICENCE_NO);
    this.subfr.WHExpireddate.setValue(this.datef.parse((whdata.wH_EXPIRY_DATE ? whdata.wH_EXPIRY_DATE : "").replace("T00:00:00", "")));
    this.subfr.Produedate.setValue(this.datef.parse((whdata.prO_WEIGHT_DUE_DATE ? whdata.prO_WEIGHT_DUE_DATE : "").replace("T00:00:00", "")));
    this.subfr.FoodLicncduedate.setValue(this.datef.parse((whdata.fooD_LICENCE_DUE_DATE ? whdata.fooD_LICENCE_DUE_DATE : "").replace("T00:00:00", "")));
    this.subfr.FireExtnceduedate.setValue(this.datef.parse((whdata.firE_EXTENSION_DUE_DATE ? whdata.firE_EXTENSION_DUE_DATE : "").replace("T00:00:00", "")));
    this.subfr.SumComisurancevalue.setValue(whdata.suM_OF_INSURANCE);
    this.subf.APSWC_ManagerName.setValue(whdata.apswC_MANAGER_NAME);


    this.subf.GodownArea.setValue(whdata.godowN_AREA_SFT);
    this.subf.Landownership.setValue(whdata.lanD_OWNERSHIP);
    this.wareland.ExtendLand.setValue(whdata.extenD_IN_LAND);
    this.wareland.Surveyno.setValue(whdata.surveY_NO);
    this.wareland.landextsno.setValue(whdata.extenD_IN_LAND);

    this.subf.yearofHandingGdw.setValue(whdata.yeaR_OF_HANDING_OVER_GODOWN);
    this.subfr.EleWeightsale.setValue(this.datef.parse((whdata.weighinG_SCALE_DUE_DATE ? whdata.weighinG_SCALE_DUE_DATE : "").replace("T00:00:00", "")));
    this.subfr.fssairegno.setValue(whdata.fssaI_REGISTRATION_NO);
    this.subfr.wdraregno.setValue(whdata.wdrA_REGISTRATION_NO);

    this.subfr.wdraregduedate.setValue(this.datef.parse((whdata.wdrA_REGISTRATION_DUE_DATE ? whdata.wdrA_REGISTRATION_DUE_DATE : "").replace("T00:00:00", "")));
    this.subfr.PrptAsmtNo.setValue(whdata.propertY_ASSESSMENT_NO);
    this.subfr.proprtytaxdate.setValue(this.datef.parse((whdata.propertY_TAX_DUE_DATE ? whdata.propertY_TAX_DUE_DATE : "").replace("T00:00:00", "")));
    this.subfr.PrptTaxpaidOn.setValue(this.datef.parse((whdata.propertY_TAX_PAID_ON ? whdata.propertY_TAX_PAID_ON : "").replace("T00:00:00", "")));
    this.subfr.Siteplan.setValue(whdata.sitE_PLAN);
    this.subf.ElectricityLoad.setValue(whdata.electricitY_LOAD);
    if (whdata.warehousE_TYPE_CODE == "3" || whdata.warehousE_TYPE_CODE == "5" || whdata.warehousE_TYPE_CODE == "4") {
      if (whdata.owneR_NAME) {
        this.onarr = whdata.owneR_NAME.split(',');
        this.onno = whdata.owneR_MOBILE_NO.split(',');
        for (let i = 0; i < this.onno.length; i++) {
          this.o.push(this.formBuilder.group({
            Owner_Name: [''],
            Owner_Mob_no: [''],

          }));
          this.o.controls[i].patchValue({
            Owner_Name: this.onarr[i],
            Owner_Mob_no: this.onno[i],



          });
        }
      }
      else {
        this.AddOwner();
      }
    }

 
    if(!whdata.existinG_APPROVE_DOC && !whdata.existinG_DOC_REMARKS)
    {
      this.exe=true;
    }
    else{
      this.exef.WH_exe_rmks.setValue(whdata.existinG_DOC_REMARKS);
      whdata.existinG_APPROVE_DOC ? (this.decryptFile(whdata.existinG_APPROVE_DOC, "EXE")) : "";
      this.exe=false;
    }
    if (val == "1") {

      this.wareland.acquiredDate.setValue(this.datef.parse((whdatl.possessioN_DATE ? whdatl.possessioN_DATE : "").replace("T00:00:00", "")));
      this.wareland.LandType.setValue(whdatl.accuireD_ALIENATION);
      this.wareland.ExtendLand.setValue(whdatl.totaL_EXTEND_LAND);
      this.wareland.Surveyno.setValue(whdatl.surveY_NUMBERS);
      this.wareland.landextsno.setValue(whdatl.surveY_NUMBER_EXTEND_LAND);
      this.wareland.DocumentDate.setValue(this.datef.parse((whdatl.documenT_DATE ? whdatl.documenT_DATE : "").replace("T00:00:00", "")));
      this.wareland.DocNumber.setValue(whdatl.documenT_NO);
      this.wareland.AmountPaid.setValue(whdatl.amounT_PAID);
      this.wareland.Cheque.setValue(whdatl.paymenT_PERTICULARS);
      this.wareland.PaymentDate.setValue(this.datef.parse((whdatl.paymenT_DATE ? whdatl.paymenT_DATE : "").replace("T00:00:00", "")));

      // whdatl.documenT_PATH ? (this.decryptFile(whdatl.documenT_PATH, "WHLand")) : "";
    }



  }
exe:boolean=false;
  fillWB_details(whdata: any) {

    for (let i = 0; i < whdata.length; i++) {

      this.f.push(this.formBuilder.group({
        //whblicenseno: ['', Validators.required],
        whbmanfby: ['', Validators.required],
        whbcapacity: ['', Validators.required],
        //whbcommencdate: ['', Validators.required],
        whbstampingdate: ['', Validators.required],
        whbstampingduedate: ['', Validators.required],
        whb_maintnc_cmpny: [null],
        whb_maintnc_h: [''],
        whb_maintnc_period: [null, Validators.required],

      }));


      this.f.controls[i].patchValue({
        //whblicenseno: whdata[i].wB_LICENCE,
        whbmanfby: whdata[i].wB_MANUFACTURER,
        whbcapacity: whdata[i].wB_CAPACITY,
        //whbcommencdate: whdata[i].wB_COMMENCE_DATE != null ? this.datef.parse(whdata[i].wB_COMMENCE_DATE.replace("T00:00:00", "")) : "",
        whbstampingdate: whdata[i].wB_STAMPING_DATE != null ? this.datef.parse(whdata[i].wB_STAMPING_DATE.replace("T00:00:00", "")) : "",
        whbstampingduedate: whdata[i].wB_STAMPING_DUEDATE != null ? this.datef.parse(whdata[i].wB_STAMPING_DUEDATE.replace("T00:00:00", "")) : "",
        whb_maintnc_cmpny: whdata[i].wB_MAINTENANCE_ID,
        whb_maintnc_h: whdata[i].wB_MAINTENANCE_ID,
        whb_maintnc_period: (whdata[i].wB_MAINTENANCE_PERIOD),

      });


    }

  }


  fillWH_Insurancedetails(whdata: any) {

    this.WH_Insurance_status = "1"

    if (this.WH_Insurance_status == "1") {
      this.LoadInsurances();
      this.whInsuf.whinsurancecmpny.setValue(whdata[0].insurancE_COMPANY_ID);
      this.Loadinsurancecmpnydetails();




      // for (let i = 0; i < whdata.length; i++) {      

      //   this.f1.push(this.formBuilder.group({
      //     commoditygroup: [null, Validators.required],
      //     commodity: [null, Validators.required],
      //     Variety: [null],
      //     Grade: [null],
      //     pertonrate: ['', Validators.required]

      //   }));


      //   this.appendcomdity(i,whdata[i].commoditY_GROUP_ID);       
      //   this.appendvarity(i,"VARIETY",whdata[i].commoditY_GROUP_ID,whdata[i].commoditY_ID,"");      
      //   this.appendgrades(i,"GRADE",whdata[i].commoditY_GROUP_ID,whdata[i].commoditY_ID,whdata[i].commoditY_VARIETY);

      //   this.f1.controls[i].patchValue({
      //     commoditygroup: whdata[i].commoditY_GROUP_ID,
      //     commodity: (whdata[i].commoditY_ID).toString(),
      //     Variety: whdata[i].commoditY_VARIETY? whdata[i].commoditY_VARIETY:null,
      //     Grade: whdata[i].grade?whdata[i].grade:null,
      //     pertonrate: whdata[i].peR_TON_RATE

      //   });




      // }
    }
    else {
      this.CmdtyinsugridApi.setRowData([]);
      this.whInsuf.whinsurancecmpny.setValue(null);
      this.f1.push(this.formBuilder.group({
        commoditygroup: [null, Validators.required],
        commodity: [null, Validators.required],
        Variety: [null],
        Grade: [null],
        pertonrate: ['', Validators.required]

      }));

    }

  }

  comdtywiseinsurancevalue() {
    const req = new InputRequest();
    req.INPUT_01 = this.whInsuf.whinsurancecmpny.value;
    req.INPUT_02 = "COMMODITY_INSURANCEVAL"
    this.service.postData(req, "GetInsuranceByID").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        console.log(data.Details);
        this.CmdtyinsugridApi.setRowData(data.Details);


      }
      else {
        this.CmdtyinsugridApi.setRowData([]);
      }
    },
      error => console.log(error));

  }

  isactive() {
    if(this.logUserSectionName == "Business & Logistics" && (this.logUserDesigName == "GENERAL MANAGER IC"||"GENERAL MANAGER"))
    {

      if (this.subf.IsWHActive.value != this.isactive_field)
      {
        this.isactive_flag = true;
      }
      else
      {
        this.isactive_flag = false;
      }
    }
    else
    {
      if(this.subf.IsWHActive.value == "1")
      {
        this.subf.IsWHActive.patchValue("0");
      }
      else if(this.subf.IsWHActive.value == "0")
      {
        this.subf.IsWHActive.patchValue("1");
      }
      
      Swal.fire("You are not authorised to perform this action!");
    }
    


  }

  HistoryWareHouse(whlist) {
    this.showloader = true;
    const req = new InputRequest();
    const data = whlist.data;
    if (whlist != "all") {
      this.isEdit = false;
      req.INPUT_01 = data.warehousE_CODE;
    }
    else {
      this.isEdit = true;
      req.INPUT_02 = "WAREHOUSE";
    }
    this.service.postData(req, "GetWH_History").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.wh_history = data.Details;
        for (let i = 0; i < this.wh_history.length; i++) {
          let colname = this.wh_history[i].columN_NAME;
          let oldvalue = this.wh_history[i].olD_VALUE;
          let newvalue = this.wh_history[i].neW_VALUE;
          if ((colname == "WAREHOUSE_PHOTO" || colname == "DOCUMENT_UPLOAD") && oldvalue) {
            this.decryptHistoryFile(oldvalue, i, 'oldvalue');
          }
          if ((colname == "WAREHOUSE_PHOTO" || colname == "DOCUMENT_UPLOAD") && newvalue) {
            this.decryptHistoryFile(newvalue, i, 'newvalue');
          }
        }
        console.log(this.wh_history);
        this.historyModal.show();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));



  }

  decryptHistoryFile(filepath, i, ftype) {
    const coltype: string = ftype;
    const indx = i;
    if (coltype == 'oldvalue')
      this.wh_history[indx].olD_VALUE = "";
    else
      this.wh_history[indx].neW_VALUE = "";

    if (filepath) {
      this.service.decryptFile(filepath, "DecryptFile")
        .subscribe(data => {

          if (coltype == 'oldvalue') {

            if (filepath.split(".")[1] == "pdf") {
              const blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");
              const blobUrl = URL.createObjectURL(blob);
              this.wh_history[indx].olD_VALUE = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
            }
            else {
              this.wh_history[indx].olD_VALUE = data.docBase64;
            }
          }
          else {
            if (filepath.split(".")[1] == "pdf") {
              const blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");
              const blobUrl = URL.createObjectURL(blob);
              this.wh_history[indx].neW_VALUE = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
            }
            else {
              this.wh_history[indx].neW_VALUE = data.docBase64;
            }

          }
        })
    }
  };
  check: boolean = false ;
  ViewWareHouse(row) {
    // this.actint = true;
    // this.dehie = false;
    // this.check = false;
    this.htag=false;
    this.atag=false;
    this.resetallforms();
    const data = row.data;
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = data.warehousE_CODE;
    this.service.postData(req, "GetWH_View").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.viewWarehouse_details(data.Details[0]);
        this.viewModal.show();
      }

    },
      error => console.log(error));


  }

  viewWarehouse_details(whdata: any) {
    var encrypted = this.EncrDecr.set(whdata.warehousE_CODE);
  //  this.myAngularxQrCode = encrypted;
    this.subf.WH_Type.setValue(whdata.warehousE_TYPE)
    this.subf.Region_Type.setValue(whdata.region)
    this.subf.District.setValue(whdata.districT_NAME)
    this.subf.RU.setValue(whdata.ruraL_URBAN)
    this.subf.Muncipal_Mandal.setValue(whdata.mmC_NAME)
    this.subf.Village_Town.setValue(whdata.warD_VILLAGE_NAME)
    this.subf.Area.setValue(whdata.area)
    this.subf.Door_no.setValue(whdata.dooR_NO)
    this.subf.Street_Name.setValue(whdata.streeT_NAME)
    this.subf.Landmark.setValue(whdata.landmark)
    this.subf.Pincode.setValue(whdata.pincode)
    //this.subf.Owner_Name.setValue(whdata.owneR_NAME)
    // this.subf.Owner_Mob_no.setValue(whdata.owneR_MOBILE_NO)
    this.subf.HiredDate.setValue(whdata.hireD_ON)
    this.subf.Commencementdate.setValue(whdata.commencE_DATE)
    this.subfr.WHvaliddate.setValue(whdata.wH_VALIDTY_DATE)
    //this.WHDOC = whdata.documenT_UPLOAD;
    whdata.documenT_UPLOAD ? (this.decryptFile(whdata.documenT_UPLOAD, "WH_DOC")) : "";
    this.subf.Warehouse_Id.setValue(whdata.warehousE_ID)
    this.subf.Capacity.setValue(whdata.totaL_STORAGE)
    //this.subf.Base64Image.setValue(whdata.warehousE_PHOTO)
    whdata.warehousE_PHOTO ? (this.decryptFile(whdata.warehousE_PHOTO, "WH_PHOTO")) : "";
    whdata.engG_PLAN_PATH ? (this.decryptFile(whdata.engG_PLAN_PATH, "WH_DOC_ENGG")) : "";
    this.subf.Latitude.setValue(whdata.latitude)
    this.subf.Longitude.setValue(whdata.longitude)
    this.subf.Warehouse_Name.setValue(whdata.warehousE_NAME)


    this.subfb.IFSCCode.setValue(whdata.ifsC_CODE);
    this.subfb.AccountHName.setValue(whdata.accounT_HOLDER_NAME);
    this.subfb.BankName.setValue(whdata.banK_NAME);
    this.subfb.BranchName.setValue(whdata.banK_BRANCH);
    this.subfb.AccountNumber.setValue(whdata.accounT_NUMBER);
    this.subfb.ConfirmAccountNumber.setValue(whdata.accounT_NUMBER);

    this.subfr.Warehouse_Licencnum.setValue(whdata.wH_LICENCE_NO);
    this.subfr.WHExpireddate.setValue(whdata.wH_EXPIRY_DATE);

  }



  resetallforms() {
    this.WHsubmitted = false;
    this.whbsubmi = false;
    this.ptfsubmi = false;
    this.WHReg = false;
    this.WHB = false;
    this.insurncsubmi = false;
    this.whaddcomple = false;
    this.propertycomple = false;
    this.WeighBridgecomple = false;
    this.Insurancecomple = false;
    this.isactive_flag = false;
    this.Facilities_seltd = [];
    this.Facilities_append = [];
this.PropertyTaxForm.reset();
    this.mandalslist = [];
    this.villagelist = [];
    this.preview_doc = null;
    this.preview_pohoto = null;
    this.Authstatus = 0;
    this.Docpath = "";
    this.seldoctype = "";
    this.seldoctype2 = "";


    this.progress = 0;
    this.message = "";
    this.doc_change = false;

    this.facilitydiv = true;
    this.hireddatediv = false;
    this.FacilityAvalb();
    this.WareHouseMasterForm.reset();
    this.WarehouseLand.reset();
    this.WarehousePlan.reset();
    this.WarehouseReg.reset();
    this.WarehouseEReg.reset();
    this.WarehouseBank.reset();
    this.WeighbridgeForm.reset();
    this.f.reset();
    this.f.clear();
this.pt.reset();
this.pt.clear();
this.o.reset();
this.o.clear();
    this.WHInsuranceForm.reset();
    this.f1.reset();
    this.f1.clear();

    this.Premiumamut = "0";
    this.Totalwhcapcity = "0";
    this.WH_Insurance_status = "0";
    this.agremntenddate = "--";
    this.agremntstartdate = "--";
  }

  get subf() { return this.WareHouseMasterForm.controls }
  get wareland() { return this.WarehouseLand.controls }
  
  get subfb() { return this.WarehouseBank.controls }
  get subfr() { return this.WarehouseReg.controls }
  get exef() { return this.WarehouseEReg.controls }
  get whInsuf() { return this.WHInsuranceForm.controls }
  get whbf() { return this.WeighbridgeForm.controls }
  get f() { return this.whbf.WHBridgeDetails as FormArray; }
  get f1() { return this.whInsuf.WHInsuranceDetails as FormArray; }
  get o() { return this.subf.owner as FormArray; }
  get bt() { return this.WareHouseMasterbttnForm.controls}

  get wareplan() { return this.WarehousePlan.controls }


  get ptf() { return this.PropertyTaxForm.controls }
  get pt() { return this.ptf.PropertyTFormA as FormArray; }


  UpdateWHRegDetails() {
    this.WHReg = true;
    if (this.WarehouseReg.invalid) {
      return false;
    }
    if (!this.subf.SYSTEM_WH_CODE.value || this.subf.SYSTEM_WH_CODE.value == "1") {
      Swal.fire('warning', "Please submit Warehouse Details section first", 'warning');
      return false;
    }
    if (this.subfr.WHvaliddate.value) {
      if (this.datef.GreaterDate(this.subf.Commencementdate.value, this.subfr.WHvaliddate.value)) {
        Swal.fire('warning', "Warehouse Validity Date Shoud be greater than Commencementdate Date", 'warning');
        return false;
      }
    }
    if (this.subf.WH_Type.value == "1") {

      if (!this.subfr.wdraregno.value || !this.subfr.wdraregduedate.value) {
        Swal.fire('warning', "Please Submit WDRA Registration Details", 'warning');
        return false;
      }


    }



    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "308";
    req.INPUT_01 = this.subf.SYSTEM_WH_CODE.value;
    // req.INPUT_25 = this.datef.format(this.subfr.WHvaliddate.value);
    // req.INPUT_32 = this.subfr.Warehouse_Licencnum.value;
    // req.INPUT_33 = this.datef.format(this.subfr.WHExpireddate.value);
    // req.INPUT_36 = this.datef.format(this.subfr.Produedate.value);
    // req.INPUT_37 = this.datef.format(this.subfr.FoodLicncduedate.value);
    // req.INPUT_38 = this.datef.format(this.subfr.FireExtnceduedate.value);
    // req.INPUT_44 = this.datef.format(this.subfr.EleWeightsale.value);
    // req.INPUT_45 = this.subfr.fssairegno.value;
    // req.INPUT_46 = this.subfr.wdraregno.value;

    req.INPUT_28 = this.datef.format(this.subfr.WHvaliddate.value);
    req.INPUT_17 = this.datef.format(this.subfr.WHExpireddate.value);
    req.INPUT_34 = this.subfr.Warehouse_Licencnum.value;

    req.INPUT_36 = this.datef.format(this.subfr.Produedate.value);
    req.INPUT_37 = this.datef.format(this.subfr.FoodLicncduedate.value);
    req.INPUT_38 = this.datef.format(this.subfr.FireExtnceduedate.value);
    req.INPUT_39 = this.subfr.SumComisurancevalue.value;

    req.INPUT_45 = this.datef.format(this.subfr.EleWeightsale.value);
    req.INPUT_46 = this.subfr.fssairegno.value;
    req.INPUT_47 = this.subfr.wdraregno.value;
    req.INPUT_48 = this.datef.format(this.subfr.wdraregduedate.value);
    // req.INPUT_49 = this.subfr.PrptAsmtNo.value;
    // req.INPUT_50 = this.datef.format(this.subfr.proprtytaxdate.value);
    // req.INPUT_51 = this.datef.format(this.subfr.PrptTaxpaidOn.value);
    // req.INPUT_52 = this.subfr.Siteplan.value;

    //req.INPUT_47 = this.datef.format(this.subfr.wdraregduedate.value);



    req.CALL_SOURCE = "Web";
    req.USER_NAME = this.logUserName;

    this.service.postData(req, "WarehouseDataUpdate").subscribe(data => {

      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          Swal.fire('success', "Warehouse Master Registration Details Saved Successfully !!!", 'success');



        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));
  }
  UpdateWHBankDetails() {
    this.WHB = true;

    // stop here if form is invalid
    if (this.WarehouseBank.invalid) {
      return false;
    }
    if (!this.subf.SYSTEM_WH_CODE.value || this.subf.SYSTEM_WH_CODE.value == "1") {
      Swal.fire('warning', "Please submit Warehouse Details section first", 'warning');
      return false;
    }
    if (this.subfb.AccountNumber.value.length != this.subfb.AccLength.value) {
      Swal.fire('warning', this.subfb.AccountHName.value + " Account Number Should be " + this.subfb.AccLength.value + " digits", 'warning');
      return false;
    }
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "309";
    req.INPUT_01 = this.subf.SYSTEM_WH_CODE.value;
    req.INPUT_29 = this.subfb.AccountHName.value;
    req.INPUT_30 = this.subfb.AccountNumber.value;
    req.INPUT_31 = this.subfb.IFSCCode.value;
    req.INPUT_32 = this.subfb.BankName.value;
    req.INPUT_33 = this.subfb.BranchName.value;
    req.USER_NAME = this.logUserName;


    this.service.postData(req, "WarehouseDataUpdate").subscribe(data => {

      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          Swal.fire('success', "Warehouse Bank Details Updated Successfully !!!", 'success');

        }
        else
          Swal.fire('warning', "Error Occured while Update WareHouse Details", 'warning');
        ;
      }
      else
        Swal.fire('warning', "Error Occured while Update WareHouse Details", 'warning');
    },
      error => console.log(error));

  }

  UpdateWHLandDetails() {
    this.WHLand = true;
    if (this.WarehouseLand.invalid) {
      return false;
    }
    if (!this.subf.SYSTEM_WH_CODE.value || this.subf.SYSTEM_WH_CODE.value == "1") {
      Swal.fire('warning', "Please submit Warehouse Details section first", 'warning');
      return false;
    }
    //ExtendLand
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "307";
    req.INPUT_01 = this.subf.SYSTEM_WH_CODE.value;
    req.INPUT_02 = this.subf.District.value;
    req.INPUT_03 = this.datef.format(this.wareland.acquiredDate.value);// this.wareland.Surveyno.value; 
    req.INPUT_04 = this.wareland.LandType.value;
    req.INPUT_05 = this.wareland.DocNumber.value;
    req.INPUT_06 = this.datef.format(this.wareland.DocumentDate.value);
    req.INPUT_07 = this.wareland.Cheque.value;
    req.INPUT_08 = this.wareland.ExtendLand.value;
    req.INPUT_09 = this.wareland.Surveyno.value;
    req.INPUT_10 = this.wareland.landextsno.value;
    req.INPUT_11 = this.wareland.AmountPaid.value;
    req.INPUT_12 = this.wareland.Cheque.value;
    req.INPUT_13 = this.datef.format(this.wareland.PaymentDate.value);
    req.INPUT_35 = this.wareland.Acqdocdoc.value;
    req.USER_NAME = this.logUserName;


    req.CALL_SOURCE = "Web";

    this.service.postData(req, "WarehouseDataUpdate").subscribe(data => {

      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          Swal.fire('success', "Warehouse Registration Details Saved Successfully !!!", 'success');



        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));
  }

  UpdateWHPlanDetails() {
    //this.WHLand = true;
    if (this.WarehousePlan.invalid) {
      return false;
    }
   // if (!this.subf.SYSTEM_WH_CODE.value || this.subf.SYSTEM_WH_CODE.value == "1") {
     // Swal.fire('warning', "Please submit Warehouse Details section first", 'warning');
     // return false;
    //}
    //ExtendLand
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "138";
    req.DIRECTION_ID="34";
    req.INPUT_01 = this.wareplan.WHPLANDOC.value;
    req.INPUT_02 = this.subf.SYSTEM_WH_CODE.value;    
    
    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = "Web";
    this.service.postData(req, "ChemicalReports34").subscribe(data => {

      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Warehouse Plan Document Saved Successfully !!!", 'success');
          this.WarehousePlan.reset();
        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));
  }

  SubmitWHMDetails() {
    this.WHsubmitted = true;

    // stop here if form is invalid
    if (this.WareHouseMasterForm.invalid) {
      return false;
    }

    if (this.hireddatediv == true) {
      if (!this.subf.HiredDate.value) {

        Swal.fire('warning', "Please Enter Hired On Date", 'warning');
        return false;

      }

    }
    if (this.subfr.WHvaliddate.value) {
      if (this.datef.GreaterDate(this.subf.Commencementdate.value, this.subfr.WHvaliddate.value)) {
        Swal.fire('warning', "Warehouse Validity Date Shoud be greater than Commencementdate Date", 'warning');
        return false;
      }
    }

    if (this.subfb.AccountNumber.value.length != this.subfb.AccLength.value) {
      Swal.fire('warning', this.subfb.AccountHName.value + " Account Number Should be " + this.subfb.AccLength.value + " digits", 'warning');
      return false;
    }
    if (this.subf.WH_Type.value == "1") {

      if (!this.subfr.wdraregno.value || !this.subfr.wdraregduedate.value) {
        Swal.fire('warning', "Please Submit WDRA Registration Details", 'warning');
        return false;
      }


    }
    if (this.Facilities_seltd.length === [].length) {
      this.facilitydiv = false;
      return false;
    }

    if (this.subf.Area.value == 'R' && !this.subf.Village_Town.value) {
      Swal.fire('warning', "Please Select Village", 'warning');
      return false;
    }



    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.subf.WH_Type.value;
    req.INPUT_02 = this.subf.Region_Type.value;
    req.INPUT_03 = this.subf.District.value;
    //req.INPUT_04=(this.DistList.find(x=>x.id===this.subf.District.value));
    req.INPUT_04 = this.subf.RU.value;
    req.INPUT_05 = this.subf.Muncipal_Mandal.value;
    req.INPUT_06 = this.subf.Village_Town.value;
    req.INPUT_07 = this.subf.Area.value;
    req.INPUT_08 = this.subf.Door_no.value;
    req.INPUT_09 = this.subf.Street_Name.value;
    req.INPUT_10 = this.subf.Landmark.value;
    req.INPUT_11 = this.subf.Pincode.value;
    req.INPUT_12 = this.subf.Owner_Name.value;
    //req.INPUT_13 = this.subf.Owner_Mob_no.value;
    req.INPUT_14 = this.subf.Warehouse_Id.value;
    req.INPUT_15 = this.subf.Capacity.value;
    req.INPUT_35 = this.subf.Base64Image.value;
    req.INPUT_17 = this.subf.Latitude.value;
    req.INPUT_18 = this.subf.Longitude.value;
    req.INPUT_19 = this.subf.Warehouse_Name.value;
    req.INPUT_20 = this.Facilities_seltd.toString();
    req.USER_NAME = this.logUserName;
    req.INPUT_21 = this.logUserrole;
    req.INPUT_22 = this.datef.format(this.subf.HiredDate.value);
    req.INPUT_23 = this.subf.WHDOC.value;//this.response == undefined ? null : this.createImgPath(this.response.dbPath);
    req.INPUT_24 = this.datef.format(this.subf.Commencementdate.value);


    req.INPUT_26 = this.subfb.AccountHName.value;
    req.INPUT_27 = this.subfb.AccountNumber.value;
    req.INPUT_28 = this.subfb.IFSCCode.value;
    req.INPUT_29 = this.subfb.BankName.value;
    req.INPUT_30 = this.subfb.BranchName.value;

    req.INPUT_39 = this.subf.APSWC_ManagerName.value;


    req.INPUT_40 = this.subf.Landownership.value;
    req.INPUT_41 = this.wareland.ExtendLand.value;
    req.INPUT_42 = this.wareland.Surveyno.value;
    req.INPUT_43 = this.subf.yearofHandingGdw.value;

    req.INPUT_25 = this.datef.format(this.subfr.WHvaliddate.value);
    req.INPUT_32 = this.subfr.Warehouse_Licencnum.value;
    req.INPUT_33 = this.datef.format(this.subfr.WHExpireddate.value);
    req.INPUT_36 = this.datef.format(this.subfr.Produedate.value);
    req.INPUT_37 = this.datef.format(this.subfr.FoodLicncduedate.value);
    req.INPUT_38 = this.datef.format(this.subfr.FireExtnceduedate.value);
    req.INPUT_44 = this.datef.format(this.subfr.EleWeightsale.value);
    req.INPUT_45 = this.subfr.fssairegno.value;
    req.INPUT_46 = this.subfr.wdraregno.value;
    if (!this.subfr.wdraregduedate.value) {
      req.INPUT_47 = this.datef.format(this.subfr.wdraregduedate.value);
    }

    req.INPUT_48 = this.subfr.PrptAsmtNo.value;
    req.INPUT_49 = this.datef.format(this.subfr.proprtytaxdate.value);
    req.INPUT_50 = this.datef.format(this.subfr.PrptTaxpaidOn.value);
    req.INPUT_16 = this.subfr.Siteplan.value;
    req.INPUT_52 = this.subf.ElectricityLoad.value;
    req.INPUT_51 = this.subf.GodownArea.value;


    req.CALL_SOURCE = "Web";

    this.service.postData(req, "SaveWareHouseDetails").subscribe(data => {

      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          this.subf.SYSTEM_WH_CODE.setValue(result.warehousE_CODE);
          this.Totalwhcapcity = this.subf.Capacity.value;
          Swal.fire('success', "Warehouse Master Details Saved Successfully !!!", 'success');

          this.whaddcomple = true;

        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));
  }
  CloseAddModal() {

    this.resetallforms();
    this.WareHouseMasterForm.controls.Latitude.setValue('');
    this.WareHouseMasterForm.controls.Longitude.setValue('');
    this.addModal.hide();
    this.LoadWareHousList();
  }
  CloseeditModal() {
    this.resetallforms();
    this.WareHouseMasterForm.controls.Latitude.setValue('');
    this.WareHouseMasterForm.controls.Longitude.setValue('');
    this.editModal.hide();
    this.LoadWareHousList();
  }
  preview_docengg:any;
  decryptFile(filepath, Doctype) {
    if (filepath) {
      this.service.decryptFile(filepath, "DecryptFile")
        .subscribe(data => {

          if (Doctype == "WH_DOC") {

            const blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");
            const blobUrl = URL.createObjectURL(blob);
            this.preview_doc = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
            //this.subf.WHDOC.setValue(data.docBase64);

          }
          if (Doctype == "WH_DOC_ENGG") {

            const blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");
            const blobUrl = URL.createObjectURL(blob);
            this.preview_docengg = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
            //this.subf.WHDOC.setValue(data.docBase64);

          }
          else {
            this.preview_pohoto = data.docBase64;
            //this.subf.Base64Image.setValue(data.docBase64)
            //this.subf.ImagePath.setValue(data.docBase64)
          }
          if(Doctype == "EXE")
          {
            const blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");
            const blobUrl = URL.createObjectURL(blob);
            this.preview_doce = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          }

        },
          error => {
            console.log(error);
            this.subf.WHDOC.setValue("");
            this.subf.Base64Image.setValue("");
            this.preview_pohoto = "";
            this.preview_doc = "";

          });
    }
    else
      this.subf.WHDOC.setValue("");
    this.subf.Base64Image.setValue("");
  }

  Editcheckboxchange(checkedname: string, e: any, index: any) {
    if (e.target.checked) {
      this.Facilities_append.push(checkedname);

      //console.log(this.Facilities_append.toString());
      this.facilitydiv = true;

    }
    else {

      //this.Facilities_append.splice(index,1);
      this.Facilities_append = this.Facilities_append.filter(m => m != checkedname);
      console.log(this.Facilities_append.toString());



    }
  }
  mobvalue: any;
  UpdateWHMDetails(val) {

    if (this.isAdmin == "1" || this.isWHManager == "1" || this.logUserrole == "2" || this.logUserrole == "1" || this.logUserrole == "9" || this.logUserrole == "33"  || this.logUserrole == "38") {

      this.WHsubmitted = true;
      // stop here if form is invalid
      if (this.WareHouseMasterForm.invalid) {
        return false;
      }

      if (this.hireddatediv == true) {
        if (!this.subf.HiredDate.value) {
          Swal.fire('warning', "Please Enter Hired On Date", 'warning');
          return false;

        }

      }
      // if (!this.subf.Commencementdate.value) {

      //   Swal.fire('warning', "Please select Year of Commencement On Date", 'warning');
      //   return false;

      // }

      // if(this.subf.WH_Type.value == "1")
      // {

      //   if(!this.subfr.wdraregno.value || !this.subfr.wdraregduedate.value)
      //   {
      //     Swal.fire('warning',"Please Submit WDRA Registration Details", 'warning');
      //     return false;
      //   }


      // }
      // if (this.subfr.WHvaliddate.value) {
      //   if (this.datef.GreaterDate(this.subf.Commencementdate.value, this.subfr.WHvaliddate.value)) {
      //     Swal.fire('warning', "Warehouse Validity Date Shoud be greater than Commencementdate Date", 'warning');
      //     return false;
      //   }
      // }

      // if (this.subfb.AccountNumber.value.length != this.subfb.AccLength.value) {
      //   Swal.fire('warning', this.subfb.AccountHName.value + " Account Number Should be " + this.subfb.AccLength.value + " digits", 'warning');
      //   return false;
      // }
      let ownernamelist: string[] = [];
      let ownernolist: string[] = [];

      if (val == "EDIT") {
        if (this.Facilities_append.length === [].length) {
          this.facilitydiv = false;
          return false;
        }
      }
      else {
        if (this.Facilities_seltd.length === [].length) {
          this.facilitydiv = false;
          return false;
        }
      }
      if (this.subf.IsWHActive.value && this.isactive_flag == true) {
        if (!this.subf.WH_inactive_rmks.value) {
          Swal.fire('warning', "Please Enter Remarks", 'warning');
          return false;
        }
      }

      if (this.subf.Area.value == 'R' && !this.subf.Village_Town.value) {
        Swal.fire('warning', "Please Select Village", 'warning');
        return false;
      }

      if (this.subf.WH_Type.value == '3' || this.subf.WH_Type.value == '5') {

        for (let i = 0; i < this.o.length; i++) {
          this.mobvalue = this.o.value[i].Owner_Mob_no;
          if (!this.o.value[i].Owner_Name) {
            Swal.fire('warning', "Please Enter Owner Name", 'warning'); return;
          }
          if (this.mobvalue) {
            if (this.mobvalue.length == 10) {
              let first = this.mobvalue.substr(0, 1);
              if (first != "6" && first != "7" && first != "8" && first != "9") {
                Swal.fire('warning', "Please Enter Valid Mobile Number Starts from 6 , 7 , 8 ,9", 'warning'); return;
              }
              this.mob_uid_validate(this.mobvalue);

            }
            else {
              Swal.fire('warning', "Please Enter 10 Digit Mobile Number", 'warning'); return;
            }
          }
          else {
            Swal.fire('warning', "Please Enter 10 Digit Mobile Number", 'warning'); return;
          }

          ownernamelist.push(this.o.value[i].Owner_Name);
          ownernolist.push(this.o.value[i].Owner_Mob_no);


        }
      }

      this.showloader = true;
      debugger;
      const req = new InputRequest();
      req.TYPEID = val == "ADD" ? "310" : "305";
      req.INPUT_01 = this.subf.SYSTEM_WH_CODE.value;
      req.INPUT_02 = this.subf.WH_Type.value;
      req.INPUT_03 = this.subf.Region_Type.value;
      req.INPUT_04 = this.subf.District.value;
      //req.INPUT_04=(this.DistList.find(x=>x.id===this.subf.District.value));
      req.INPUT_05 = this.subf.RU.value;
      req.INPUT_06 = this.subf.Muncipal_Mandal.value;
      req.INPUT_07 = this.subf.Village_Town.value;
      req.INPUT_08 = this.subf.Area.value;
      req.INPUT_09 = this.subf.Door_no.value;
      req.INPUT_10 = this.subf.Street_Name.value;
      req.INPUT_11 = this.subf.Landmark.value;
      req.INPUT_12 = this.subf.Pincode.value;
      req.INPUT_13 = ownernamelist.join(',');// this.subf.Owner_Name.value;
      req.INPUT_14 = ownernolist.join(',');                   //  this.subf.Owner_Mob_no.value;
      req.INPUT_15 = this.subf.Warehouse_Id.value;
      req.INPUT_16 = this.subf.Capacity.value;
      // req.INPUT_17 = this.datef.format(this.subfr.WHExpireddate.value);
      req.INPUT_18 = this.subf.Latitude.value;
      req.INPUT_19 = this.subf.Longitude.value;
      req.INPUT_20 = this.subf.Warehouse_Name.value;

      req.INPUT_21 = val == "EDIT" ? this.Facilities_append.toString() : this.Facilities_seltd.toString();
      req.INPUT_22 = val == "EDIT" ? this.subf.IsWHActive.value : "1";
      req.INPUT_23 = this.subf.WH_inactive_rmks.value;
      req.INPUT_24 = this.logUserrole;
      req.INPUT_25 = this.datef.format(this.subf.HiredDate.value);
      req.INPUT_26 = this.subf.WHDOC.value;//this.doc_change == true ? this.createImgPath(this.response.dbPath) : this.response.dbPath;
      req.INPUT_27 = this.datef.format(this.subf.Commencementdate.value);
      req.INPUT_53 = this.subf.GodownArea.value;
      req.INPUT_54 = this.subf.ElectricityLoad.value;
      req.INPUT_35 = this.subf.Base64Image.value;
      req.INPUT_40 = this.subf.APSWC_ManagerName.value;
      req.USER_NAME = this.logUserName;
      req.INPUT_41 = this.subf.Landownership.value;
      req.INPUT_44 = this.subf.yearofHandingGdw.value;
      req.INPUT_55 = this.subf.Mgr_Mob_no.value;
      req.INPUT_56 = this.subf.WHC_Type.value;
      // req.INPUT_42 = this.wareland.ExtendLand.value;
      // req.INPUT_43 = this.wareland.Surveyno.value;


      // req.INPUT_28 = this.datef.format(this.subfr.WHvaliddate.value);
      // req.INPUT_29 = this.subfb.AccountHName.value;
      // req.INPUT_30 = this.subfb.AccountNumber.value;
      // req.INPUT_31 = this.subfb.IFSCCode.value;
      // req.INPUT_32 = this.subfb.BankName.value;
      // req.INPUT_33 = this.subfb.BranchName.value;
      // req.INPUT_34 = this.subfr.Warehouse_Licencnum.value;

      // req.INPUT_36 = this.datef.format(this.subfr.Produedate.value);
      // req.INPUT_37 = this.datef.format(this.subfr.FoodLicncduedate.value);
      // req.INPUT_38 = this.datef.format(this.subfr.FireExtnceduedate.value);
      //req.INPUT_39 = this.subfr.SumComisurancevalue.value;

      // req.INPUT_45 = this.datef.format(this.subfr.EleWeightsale.value);
      // req.INPUT_46 = this.subfr.fssairegno.value;
      // req.INPUT_47 = this.subfr.wdraregno.value;
      // req.INPUT_48 = this.datef.format(this.subfr.wdraregduedate.value);
      // req.INPUT_49 = this.subfr.PrptAsmtNo.value;
      // req.INPUT_50 = this.datef.format(this.subfr.proprtytaxdate.value);
      // req.INPUT_51 = this.datef.format(this.subfr.PrptTaxpaidOn.value);
      // req.INPUT_52 = this.subfr.Siteplan.value;


      req.CALL_SOURCE = "Web";

      // if(this.Authstatus==0){
      //   req.INPUT_26 = this.subf.WHDOC.value;
      // }
      // if(this.Authstatus==1){
      //   req.INPUT_26=this.Docpath;

      // }




      this.service.postData(req, "updateWareHouseDetails_all").subscribe(data => {

        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

          let result = data.Details[0];
          if (result.rtN_ID === 1) {
            if (val == "ADD") {
              this.subf.SYSTEM_WH_CODE.setValue(result.warehousE_CODE);
              Swal.fire('success', "Warehouse Master Details Updated Successfully !!!", 'success');
              this.whaddcomple = true;
            }
            else {
              Swal.fire('success', "Warehouse Master Details Updated Successfully !!!", 'success');
              this.whaddcomple = true;
            }


          }
          else
            Swal.fire('warning', "Error Occured while Update WareHouse Details", 'warning'); 
        }
        else
          Swal.fire('warning', "Error Occured while Update WareHouse Details", 'warning');
      },
        error => console.log(error));



    }

  }

  SubmitWHBDetails() {
    this.whbsubmi = true;

    if (!this.subf.SYSTEM_WH_CODE.value) {
      Swal.fire('warning', "Please submit Warehouse Details section first", 'warning');
      return false;
    }
    // stop here if form is invalid
    if (this.WeighbridgeForm.invalid) {
      return false;
    }


    this.showloader = true;


    //let whblicenclist: string[] = [];
    let whbcmpnylist: string[] = [];
    let whbperiodlist: string[] = [];
    let whbvaluelist: string[] = [];
    //let whbcmmncedatelist: string[] = [];
    let whbstampingdatelist: string[] = [];
    let whbstampingduedatelist: string[] = [];
    let whbmanfbylist: string[] = [];
    let whbcapacitylist: string[] = [];

    for (let i = 0; i < this.f.length; i++) {

      // whblicenclist.push(this.f.value[i].whblicenseno);
      whbmanfbylist.push(this.f.value[i].whbmanfby);
      whbcapacitylist.push(this.f.value[i].whbcapacity);
      // whbcmmncedatelist.push(this.datef.format(this.f.value[i].whbcommencdate));
      whbstampingdatelist.push(this.datef.format(this.f.value[i].whbstampingdate));
      whbstampingduedatelist.push(this.datef.format(this.f.value[i].whbstampingduedate));
      if (this.subf.WH_Type.value == "1" || this.subf.WH_Type.value == "2") {
        if (!this.f.value[i].whb_maintnc_cmpny) {
          Swal.fire('warning', 'Please select Weigh bridge annual maintainance company', 'warning'); return;
        }
        whbcmpnylist.push(this.f.value[i].whb_maintnc_cmpny);
      }
      else {
        if (!this.f.value[i].whb_maintnc_h) {
          Swal.fire('warning', 'Please enter Weigh bridge annual maintainance company', 'warning'); return;
        }
        whbcmpnylist.push(this.f.value[i].whb_maintnc_h);
      }

      whbperiodlist.push(this.f.value[i].whb_maintnc_period);



    }


    const req = new InputRequest();
    req.INPUT_01 = this.subf.SYSTEM_WH_CODE.value;
    //req.INPUT_02 = whblicenclist.join(',');
    req.INPUT_03 = whbcmpnylist.join(',');
    req.INPUT_04 = whbperiodlist.join(',');
    req.INPUT_05 = whbcapacitylist.join(',');
    // req.INPUT_06 = whbcmmncedatelist.join(',');
    req.INPUT_07 = whbmanfbylist.join(',');
    req.INPUT_09 = whbstampingdatelist.join(',');
    req.INPUT_10 = whbstampingduedatelist.join(',');
    req.USER_NAME = this.logUserName;
    req.INPUT_08 = this.logUserrole;
    req.CALL_SOURCE = "Web";

    this.service.postData(req, "SaveWBDetails").subscribe(data => {

      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          Swal.fire('success', "Weigh Bridge Details Saved Successfully !!!", 'success');

          this.resetallforms();
          this.editModal.hide();
          this.addModal.hide();
          this.LoadWareHousList();

        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));


  }
  AddWHB() {
    this.f.push(this.formBuilder.group({
      //whblicenseno: ['', Validators.required],
      whbmanfby: ['', Validators.required],
      whbcapacity: ['', Validators.required],
      //whbcommencdate: ['', Validators.required],
      whbstampingdate: ['', Validators.required],
      whbstampingduedate: ['', Validators.required],
      whb_maintnc_cmpny: [null],
      whb_maintnc_h: [''],
      whb_maintnc_period: [null, Validators.required],


    }));

  }

  RemoveWHB(index) {
    this.f.removeAt(index);
  }



  AddPT() {
    this.pt.push(this.formBuilder.group({
      PrptAsmtNo: ['', Validators.required],
      proprtytaxdate: ['', Validators.required],     
      proprtytaxpaiddate: ['', Validators.required],
      siteplan: [null, Validators.required],


    }));

  }

  RemovePT(index) {
    this.pt.removeAt(index);
  }

  SubmitPTDetails()
  {
    this.ptfsubmi = true;

    if (!this.subf.SYSTEM_WH_CODE.value) {
      Swal.fire('warning', "Please submit Warehouse Details section first", 'warning');
      return false;
    }
    // stop here if form is invalid
    if (this.PropertyTaxForm.invalid) {
      return false;
    }


    this.showloader = true;


    
    let PrptAsmtNolist: string[] = [];
     
    let proprtytaxdatelist: string[] = [];
    let proprtytaxpaiddatelist: string[] = [];
    let siteplanlist: string[] = [];
    

    for (let i = 0; i < this.pt.length; i++) {
 
      PrptAsmtNolist.push(this.pt.value[i].PrptAsmtNo);
      siteplanlist.push(this.pt.value[i].siteplan);
    
      proprtytaxdatelist.push(this.datef.format(this.pt.value[i].proprtytaxdate));
      proprtytaxpaiddatelist.push(this.datef.format(this.pt.value[i].proprtytaxpaiddate));
     


    }


    const req = new InputRequest();
    req.INPUT_01 = this.subf.SYSTEM_WH_CODE.value;
    
    req.INPUT_02 = PrptAsmtNolist.join(',');
    req.INPUT_03 = proprtytaxdatelist.join(',');
    req.INPUT_04 = proprtytaxpaiddatelist.join(',');
     
    req.INPUT_05 = siteplanlist.join(',');
    req.TYPEID="312";
    req.USER_NAME = this.logUserName;
    req.INPUT_08 = this.logUserrole;
    req.CALL_SOURCE = "Web";

    this.service.postData(req, "WarehouseDataUpdate").subscribe(data => {

      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          Swal.fire('success', "Property Tax Details Saved Successfully !!!", 'success');

          this.resetallforms();
          this.editModal.hide();
          this.addModal.hide();
          this.LoadWareHousList();

        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));

  }

  SubmitWHInsurnceDetails() {
    this.insurncsubmi = true;
    if (!this.subf.SYSTEM_WH_CODE.value) {
      Swal.fire('warning', "Please submit Warehouse Details section first", 'warning');
      return false;
    }
    // stop here if form is invalid

    if (this.WHInsuranceForm.invalid) {
      return false;
    }


    this.showloader = true;

    let cmditygruplist: string[] = [];
    let cmditylist: string[] = [];
    let varietylist: string[] = [];
    let gradelist: string[] = [];
    let pertonlist: string[] = [];


    for (let i = 0; i < this.f1.length; i++) {

      cmditygruplist.push(this.f1.value[i].commoditygroup);
      cmditylist.push(this.f1.value[i].commodity);
      varietylist.push(this.f1.value[i].Variety ? this.f1.value[i].Variety : "");
      gradelist.push(this.f1.value[i].Grade ? this.f1.value[i].Grade : "");
      pertonlist.push(this.f1.value[i].pertonrate);

    }

    const req = new InputRequest();
    req.INPUT_01 = this.whInsuf.whinsurancecmpny.value;
    req.INPUT_02 = this.subf.SYSTEM_WH_CODE.value;
    req.INPUT_03 = cmditygruplist.join(',');
    req.INPUT_04 = cmditylist.join(',');
    req.INPUT_05 = varietylist.join(',');
    req.INPUT_06 = gradelist.join(',');
    req.INPUT_07 = pertonlist.join(',');
    req.INPUT_08 = this.Totalwhcapcity;
    req.INPUT_09 = this.Premiumamut;
    req.INPUT_10 = null//Refund Amount
    req.INPUT_11 = "1";
    req.INPUT_12 = "1";
    req.USER_NAME = this.logUserName;
    req.INPUT_14 = this.logUserrole;
    req.CALL_SOURCE = "Web";

    this.service.postData(req, "SaveWH_InsuranceDetails").subscribe(data => {

      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          Swal.fire('success', "Insuarance Details Saved Successfully !!!", 'success');

          this.resetallforms();
          this.editModal.hide();
          this.addModal.hide();
          this.LoadWareHousList();

        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));


  }
  AddWHInsurnce() {
    this.f1.push(this.formBuilder.group({

      commoditygroup: [null, Validators.required],
      commodity: [null, Validators.required],
      Variety: null,
      Grade: [null],
      pertonrate: ['', Validators.required]

    }));



  }

  RemoveWHInsurnce(index) {
    this.f1.removeAt(index);
  }


  viewPDF(input): void {
    //let pdfWindow = window.open('', '_blank')
    //pdfWindow.document.write(`<iframe class="e2e-iframe-trusted-src" width='100%' height='100%' src='${encodeURI(input)}'></iframe>`)
    // pdfWindow.document.write(
    //   `<iframe class="e2e-iframe-trusted-src" width='100%' height='100%' src='data:application/pdf;base64, " +
    //   ${encodeURI(input)} + "'></iframe>`
    //)

    var b = this.service.s_sd(input.split(",")[1], 'application/pdf');
    var l = document.createElement('a');
    l.href = window.URL.createObjectURL(b);
    l.download = "Warehouse_Document" + ".pdf";
    document.body.appendChild(l);
    l.click();
    document.body.removeChild(l);
  }

  Docpriview(val) {
    // this.preview_doc = this.sanitizer.bypassSecurityTrustResourceUrl(val);
    this.previewModal.show();

  }



  //// DigiLocker code
  CallDigilock(val) {

    val == "WHPhoto" ? this.seldoctype = val : this.seldoctype2 = val;


    if (!this.FilesDD && !this.UploadFilesDD) {
      this.showloader = true;
      var pagename = "WarehouseDetails";
      //this.digiservice.Digilock(pagename,(function(a) {
      this.digiservice.Digilock(pagename, (a, b) => {
        if (b != "101") {
          this.Accesstoken = b;
          this.FilesDD = a.UserFiles.items;
          if (a.UserUploadFiles)
            this.UploadFilesDD = a.UserUploadFiles.items;
          this.FilesList.show();
          this.showloader = false;
        }
        else {
          this.showloader = false;
        }
      });
    }
    else {
      this.FilesList.show();
    }
  }

  ShowFiles(val, mimer, num, name) {
    this.showloader = true;
    this.digiservice.ShowFiles(val, mimer, num, name, this.Accesstoken, (a, b) => {

      this.Docpath = a;
      this.seldoctype == "WHPhoto" ? this.subf.Base64Image.setValue(this.Docpath) : this.subf.WHDOC.setValue(this.Docpath)
      this.decryptFile1(this.Docpath);
      this.uri = b;
      this.Authstatus = "1";
      this.viewbtnname = name.substring(0, 5);
      this.FilesList.hide();
      this.showloader = false;

    });
  }


  decryptFile1(filepath) {
    if (filepath) {
      this.showloader = true;
      this.service.decryptFile(filepath, "DecryptFile")
        .subscribe(data => {
          let blob: any;
          console.log(data.docBase64);

          if (data.docBase64.includes('application/pdf')) {
            blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");

          }
          else if (data.docBase64.includes('image/png')) {
            blob = this.service.s_sd((data.docBase64).split(',')[1], "image/png");

          }
          else if (data.docBase64.includes('image/jpg') || data.docBase64.includes('image/jpeg')) {
            blob = this.service.s_sd((data.docBase64).split(',')[1], "image/jpg");
          }
          const blobUrl = URL.createObjectURL(blob);
          this.hrefdata = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          this.showloader = false;

        },
          error => {
            console.log(error);
            this.showDocpath = "";
            this.showloader = false;
          });
    }
    else
      this.showDocpath = "";
  }

  GetDetails(uri) {
    this.showloader = true;
    this.digiservice.GetDetails(uri, this.Accesstoken, (a) => {
      console.log(a);
      if (a.Status == "Success") {

        //this.Details=a.CertIssuerData.Certificate.IssuedTo.Person;
        if (this.viewbtnname == "Aadha") {
          this.name = a.CertIssuerData.KycRes.UidData.Poi.name;
          this.gender = a.CertIssuerData.KycRes.UidData.Poi.gender;
          this.dob = a.CertIssuerData.KycRes.UidData.Poi.dob;
        }
        else {
          this.name = a.CertIssuerData.Certificate.IssuedTo.Person.name;
          this.gender = a.CertIssuerData.Certificate.IssuedTo.Person.gender;
          this.dob = a.CertIssuerData.Certificate.IssuedTo.Person.dob;
        }
        this.showloader = false;
        this.DetailList.show();

      }
      else {
        this.showloader = false;
      }
    });
  }



  ViewDoc() {
    // window.open(this.showDocpath, '_blank');
    // const link = 'data:image/jpeg;base64,'+this.showDocpath;
    // var newWindow = window.open();
    // newWindow.document.write('<img src="' + link + '" />');
    //var splitted = this.showDocpath.split(",", 10);
    //const blob = b64toBlob(this.showDocpath, splitted[0]);
    var path = this.showDocpath.split(',')
    var b = this.service.s_sd(path[1], 'application/pdf');
    var l = document.createElement('a');
    l.href = window.URL.createObjectURL(b);
    l.download = "Document" + ".pdf";
    document.body.appendChild(l);
    l.click();
    document.body.removeChild(l);
  }



  DocDivClick(val) {
    this.IssuedDocView = val;
  }

  hideFilesList() {
    this.FilesList.hide();
  }

  hideDetailList() {
    this.DetailList.hide();
  }

  lattitude: string;
  longitute: string;

  getlocationt() {
    this.service.getPosition().then(pos => {
      this.longitute = pos.lng;
      this.lattitude = pos.lat;
      this.caploc = true;
      this.WareHouseMasterForm.controls.Latitude.setValue(this.lattitude);
      this.WareHouseMasterForm.controls.Longitude.setValue(this.longitute);
    });
  }
  capturecurrentloc() {
    window.open('http://www.google.com/maps/place/' + this.WareHouseMasterForm.controls.Latitude.value + ',' + this.WareHouseMasterForm.controls.Longitude.value + '')
  }
  Capturecurrgeolatlong() {
    this.getlocationt();

  }


  preview_doce:any;
  progresse:any;
  messagee:any;

  uploadExistingStockFile(event) {
    this.seldocpath = "";
    this.seldoctype = "";
    this.seldoctype2 = "";
    this.Authstatus = 0;
    this.seldoccat="";
    this.exedoc="";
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
          this.preview_doce = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          //this.seldocpath = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        }
        else {
          Swal.fire('info', 'Please upload pdf files only', 'info');
          return false;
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
            this.showloader = false;
            this.seldoctype = '';
            this.doc_change = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
            if (event.type === HttpEventType.UploadProgress)
              this.progresse = Math.round(100 * event.loaded / event.total);
            else if (event.type === HttpEventType.Response) {
              this.doc_change = true;
              this.messagee = 'Upload success.';
              this.uploadFinished(event.body, "EXE");


            }
          }
        });


    }
  };


  UpdateWHExeDetails()
  {

    if (this.WarehouseEReg.controls.check.value == "" || this.WarehouseEReg.controls.check.value == undefined || this.WarehouseEReg.controls.check.value == null) {
      Swal.fire("info", "Please Select Declaration", "info");
      this.showloader = false;
      return false;
    }
    if(!this.exef.WH_exe_rmks.value)
    {
      Swal.fire("info", "Please Enter Remarks", "info");
      this.showloader = false;
      return false;
    }
    if(!this.exedoc)
    {
      Swal.fire("info", "Please Upload Document", "info");
      this.showloader = false;
      return false;

    }
    const req = new InputRequest();
    req.TYPEID = "313";
    req.INPUT_01 = this.subf.SYSTEM_WH_CODE.value;
   
    req.INPUT_02 = this.exef.WH_exe_rmks.value;
    req.INPUT_35 =  this.exedoc;
    req.USER_NAME = this.logUserName;


    this.service.postData(req, "WarehouseExistingStock").subscribe(data => {

      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          Swal.fire('success', "Warehouse  Details Submitted Successfully !!!", 'success');

        }
        else
          Swal.fire('warning', "Error Occured while Update WareHouse Details", 'warning');
        ;
      }
      else
        Swal.fire('warning', "Error Occured while Update WareHouse Details", 'warning');
    },
      error => console.log(error));
  }

 
  HiredDetails(val){
    
    if (this.bt.checks.value == "" || this.bt.checks.value == undefined || this.bt.checks.value == null) {
      Swal.fire("info", "Please Select Declaration", "info");
      this.showloader = false;
      return false;
    }

    this.showloader = false;
    const req = new InputRequest(); 
    req.TYPEID = "319";
    req.INPUT_01 =  this.wh_id;
    req.INPUT_02 = val;    
    this.service.postData(req, "updateWareHouseDetails_ALL").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        //this.Dehired = data.Details;
        Swal.fire('success', "DehiredDetails Submitted Successfully !!!", 'success');
      }
      else{
        Swal.fire('warning', "WAREHOUSE IS NOT KILLED,PLEASE KILL THE WAREHOUSE FIRST !!!", 'warning');
      }

    },
      error => console.log(error));


  }
  Dehired:any[];
  DehiredDetails(){
    
    let val="";
    if (this.bt.checks.value == "" || this.bt.checks.value == undefined || this.bt.checks.value == null) {
      Swal.fire("info", "Please Select Declaration", "info");
      this.showloader = false;
      return false;
    }

    this.showloader = false;
    if(this.RdbHire == "0")
    {
      val="DE_HIRED";

    }
    else{
      val="HIRED";
    }
    debugger
    if(this.logUserSectionName != "Business & Logistics" && (this.logUserDesigName != "GENERAL MANAGER IC" ||"GENERAL MANAGER"))
    {
      Swal.fire("You are not authorised to perform this action!");
      return false;
    }
    const req = new InputRequest(); 
    req.TYPEID = "319";
    req.INPUT_01 = this.wh_id;
    req.INPUT_02 = val;    
    this.service.postData(req, "updateWareHouseDetails_ALL").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        
        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          Swal.fire('success', "Details Updated Successfully !!!", 'success');



        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning'); 
      }
      else{
        Swal.fire('warning', data.StatusMessage, 'warning'); 
      }

    },
      error => console.log(error));

    
  }
  wahtt:any;
  ActiveInactiveDetails(val){
    
    if (this.bt.checks.value == "" || this.bt.checks.value == undefined || this.bt.checks.value == null) {
      Swal.fire("info", "Please Select Declaration", "info");
      this.showloader = false;
      return false;
    }

    this.showloader = false;
    const req = new InputRequest(); 
    req.TYPEID = "319";
    req.INPUT_01 = this.wh_id;
    req.INPUT_02 = val; 
    req.INPUT_03 = this.Rdbactive;
    this.service.postData(req, "updateWareHouseDetails_ALL").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        //this.Dehired = data.Details;
        Swal.fire('success', "Details Submitted Successfully !!!", 'success');
      }
      else{
        Swal.fire('warning', "WAREHOUSE IS NOT KILLED,PLEASE KILL THE WAREHOUSE FIRST !!!", 'warning');
      }

    },
      error => console.log(error));

    
  }

  Submitcchange() {

  }

  validateInput(event: KeyboardEvent) {
    const pattern = /[0-9\.\ ]/;
    const inputChar = String.fromCharCode(event.charCode);
    if (!pattern.test(inputChar)) {
        event.preventDefault();
    }
}
  
}
