import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import { HttpEventType } from '@angular/common/http';
import Swal from 'sweetalert2';
import { GBbuttonRendererComponent } from 'src/app/custome-directives/GBbutton-renderer.component';
import { ConditionalRenderer } from 'src/app/custome-directives/conditional-renderer.component';
import { AgGridAngular } from 'ag-grid-angular';
//import "ag-grid-enterprise";
import { ModalDirective } from 'ngx-bootstrap/modal';
import { DomSanitizer } from '@angular/platform-browser';
import { AadharValidateService } from 'src/app/Services/aadhar-validate.service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { NgbDateCustomParserFormatter } from 'src/app/custome-directives/dateddmmyyyyformat'
import { NgbDateParserFormatter, NgbDate, NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';
import * as shajs from 'sha.js';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { getRandomInt } from 'ng-chartjs';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { RecaptchaModule, RecaptchaFormsModule } from 'ng-recaptcha';
import { Captcha, Login } from 'src/app/Interfaces/login';
import { AuthService } from 'src/app/Services/auth.service';
import { map, first } from 'rxjs/operators';
import { BehaviorSubject, from, Observable } from 'rxjs';

//after Document not mandatory changes

@Component({
  selector: 'app-generalbooking',
  templateUrl: './generalbooking.component.html',
  styleUrls: ['./generalbooking.component.css']
})
export class GeneralbookingComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  Username: string = sessionStorage.getItem("logUserName");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  WEmailid: string = sessionStorage.getItem("Emailid");
  issubmitted: boolean = false;
  isEdit: boolean = false;
  modeltitle: string = "Add";
  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any;
  public components;
  showloader: boolean = false;
  btndiv: boolean = true;
  govdiv: boolean = false;
  validtndiv = true;
  Userslist: any[];
  Doclist: any[];
  Commulist: any[];
  Commoditygrouplist: any[];

  Insunamelist: any[];
  Commoditylist: any[];
  Commodityrate_list: any[];
  quntityDD: any[];
  contractlist: any[];
  RegisterId: any;
  clickactn: string = "Existinguser";
  status_userbtn = "Existinguser";
  currtab: string = "accounttab";
  commoditygroup: any;
  commodity: any;
  commodityrate: any;
  NgbDateStruct: any;
  NgbEndDate: any;
  preview: any;
  invModelist: any = [];
  priceslist: any = [];
  rebatelist: any = [];
  public reservsubmi: boolean = false;


  captchvalue: string;
  imageBase64: string;
  captresponse: Observable<Captcha>;
  capres: Captcha;
  //New User
  RUserType: string;//= sessionStorage.getItem("UserRType");  
  public regsub: boolean = false;
  public docsub: boolean = false;
  public commusubmi: boolean = false;
  public Emp_mob_isvalid: boolean = true;
  RegForm: FormGroup;
  DocForm: FormGroup;
  ComForm: FormGroup;
  FarComForm: FormGroup;
  FARForm: FormGroup;
  IndForm: FormGroup;
  GovtForm: FormGroup;
  InsForm: FormGroup;
  public defaultColDef: any = [];

  GstPattern = "^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$";
  PanPattern = "[A-Z]{5}[0-9]{4}[A-Z]{1}";
  states: any = [];
  districts: any = [];
  urlist: any = [];
  nmandals: any = [];
  Pincodedata: any[] = [];
  nvillages: any = [];
  doculist: any = [];
  response: { dbPath: '' };
  Spc_rsevkeyword: string = "name";
  uidstatus: boolean = true;
  uid_isvalid: boolean = true;
  relations: any = [];
  userAadhaar: string = "";
  CmdtyinsugridApi: any;
  CmdtyinsugridColumnApi: any;

  otpdiv: boolean = false;
  fieldsdiv: boolean = false;
  gb: boolean = false;
  bg: boolean = false;
  mro: boolean = false;
  mobvalue: any;

  RegNameSelect(event): void {
    if (this.currtab == "Newuser")
      this.reg.RegName.setValue("");
    else if (this.currtab == "Govt")
      this.govtreg.RegName.setValue("");
    else if (this.currtab == "FAR")
      this.farreg.RegName.setValue("");
    else if (this.currtab == "IND")
      this.indreg.RegName.setValue("");

  }
  columnDefs = [
    { headerName: '#', width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer' },

    { headerName: 'Name', width: 200, field: 'name', hide: (this.IsPerAdd != "1"), cellRenderer: 'actionrender', cellStyle: { textAlign: 'left' } },
    { headerName: 'Name', width: 200, field: 'name', hide: (this.IsPerAdd == "1"), cellStyle: { textAlign: 'left' } },
    { headerName: 'Depositor Type', width: 150, field: 'registratioN_TYPE_NAME', cellStyle: { textAlign: 'left' } },
    { headerName: 'User Email', width: 200, field: 'emaiL_ID' , cellStyle: { textAlign: 'left' }},
    { headerName: 'Phone Number', width: 100, field: 'mobilE_NUMBER' , cellStyle: { textAlign: 'left' }},
    { headerName: 'Address', width: 250, field: 'address', cellStyle: { textAlign: 'left' } },
    { headerName: 'Registered Date', width: 250, field: 'date' },
    {
      headerName: 'Registration Process', width: 350, cellStyle: { 'text-align': "center" },
      children: [
        { headerName: 'Registration', width: 100, field: 'is_reg', cellRenderer: 'customRenderer', floatingFilter: false, },
        { headerName: 'Documents', width: 100, field: 'is_doc', cellRenderer: 'customRenderer', floatingFilter: false, },
        { headerName: 'Communication', width: 120, field: 'is_com', cellRenderer: 'customRenderer', floatingFilter: false, }
      ]
    },
    {
      headerName: 'Action', width: 130, hide: (this.IsPerAdd != "1"), floatingFilter: false, field: 'registratioN_STATUS', cellRenderer: 'buttonRenderer',
      cellRendererParams: {
        nextClick: this.Docload.bind(this),

      },
    }
  ];

  CmdtyinsucolumnDefs = [

    { headerName: 'S.No', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    {
      headerName: 'Status', width: 100, field: 'iS_ACTIVE', hide: (this.IsPerAdd != "1"),cellRenderer: 'actionrenderedit',
      

    },
    { headerName: 'Commodity Group', width: 120, field: 'commoditY_GROUP_NAME' },
    { headerName: 'Crop Year', width: 150, field: 'croP_YEAR' },
    { headerName: 'Insurance Value', width: 150, field: 'peR_TON_RATE' },
    { headerName: 'Commodity Name', width: 120, field: 'commoditY_NAME' },
    { headerName: 'Variety Name', width: 120, field: 'varietY_NAME' },
    { headerName: 'Grade', width: 100, field: 'gradE_NAME' },
    { headerName: 'Applicable Start Date', width: 150, field: 'applicablE_START_DATE' },
    { headerName: 'Applicable End Date', width: 150, field: 'applicablE_END_DATE' },

  ]

  //   applicablE_END_DATE: "2021-12-23T00:00:00"
  // applicablE_START_DATE: "2021-12-10T00:00:00"
  // commoditY_GROUP_ID: "FOOD_GRAINS"
  // commoditY_GROUP_NAME: "FOOD GRAINS"
  // commoditY_ID: "C0089"
  // commoditY_NAME: "RICE"
  // commoditY_VARIETY: "VE0056"
  // gradE_NAME: "GRADE A"
  // grade: "18"
  // insurancE_COMPANY_ID: "I0001"
  // peR_TON_RATE: "100"
  // registratioN_ID: "FAR00039"
  // trX_ID: 80002152040
  // varietY_NAME: "RR GRA SORTEX"

  constructor(
    //
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private sanitizer: DomSanitizer,
    private datef: CustomDateParserFormatter,
    private uidservice: AadharValidateService,
    private EncrDecr: EncrDecrServiceService,
    private authService: AuthService,
    private http: HttpClient

  ) {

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
      // cellStyle: { 'text-align': "center" },





    };

    this.frameworkComponents = {
      buttonRenderer: GBbuttonRendererComponent,
      customRenderer: ConditionalRenderer,
    }
    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      //|| ((params.data.registratioN_ID.includs('STA') || params.data.registratioN_ID.includs('CEN')) && (params.data.is_reg == "1"  && params.data.is_com == "3"))
      //|| ((params.data.registratioN_ID.includs('STA') || params.data.registratioN_ID.includs('CEN')) && (params.data.is_reg == "1"  && params.data.is_com == "3"))
      actionrender: function (params) {
        debugger
        let addhtml = "";
        let aprrej = "";
        let edithtml = "";
        if ((params.data.is_ins == "1" && params.data.is_reg == "1" && params.data.is_com == "3")) {

          edithtml = '<span class="dropdown-item text-center editClick"><i class="fa fa-edit"></i> Edit</span>';
        }
        if ((params.data.is_ins == "0" && params.data.is_reg == "1" && params.data.is_com == "3")) {
          addhtml = '<span class="dropdown-item text-center addClick"><i class="fa fa-plus"></i> Add</span>';
        }
        var eSpan3 = document.createElement('div');

        eSpan3.innerHTML = '<u style="color:blue"  class="ow-anywhere" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + edithtml + addhtml +
          '</div>';

        return eSpan3;
      },




      actionrenderedit: function (params) {
        let addhtml = "";
        
        let edithtml = "";
  

          edithtml = '<span class="dropdown-item text-center INActive"><i class="fa fa-edit"></i> Inactive</span>';
     
     
          addhtml = '<span class="dropdown-item text-center RescheduleClick"><i class="fa fa-plus"></i>Edit </span>';
        
        var eSpan3 = document.createElement('div');

        eSpan3.innerHTML = '<u style="color:blue"  class="ow-anywhere" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + edithtml + addhtml +
          '</div>';

        return eSpan3;
      },
    };

    this.InsForm = this.formBuilder.group({
      INS_CODE: [''],
      // CompanyName: ['', Validators.required],
      // Description: ['', Validators.required],
      // StartDate: ['', Validators.required],
      // EndDate: ['', Validators.required],
      // PremiumAmount: ['', Validators.required],
      // // WHtype:['',Validators.required],

      // // Whname:[''],
      // IsInsActive: [''],
      // InsRemarks: [''],
      InsuranceDetails: new FormArray([
        this.formBuilder.group({
          Insuname: [null, Validators.required],
          commoditygroup: [null, Validators.required],
          commodity: [null, Validators.required],
          Variety: [null, Validators.required],
          Grade: [null, Validators.required],
          Comisurancevalue: ['', Validators.required],
          CropYear: [null, Validators.required],
          applicablestartdate: [null, Validators.required],
          applicableenddate: [null, Validators.required],

        })
      ])



    })
    this.GetCropYearlist();
    this.loadComiditydetails();
    this.LoadInsurance();
  }
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('previewModal') public previewModal: ModalDirective;
  @ViewChild('editModal') public editModal: ModalDirective;
  startdate: NgbDateStruct;

  onDateSelection(date: NgbDate) {
    let selectedDate = NgbDateCustomParserFormatter.formatDate(date);


  }

  makeCellClicked(event) {
    this.resch=true;
    if (this.IsPerAdd == "1") {
      if (event.node.selected == true) {

        this.ACTIVEINACTIVE(event.node);
      }
    }
  }
  //GetInsuranceList

  dataclicked(params) {
    //buttonRenderer
    this.resch=true;
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center editClick" || params.event.target.classList.value == "fa fa-edit") {
        this.EditInsurance(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center addClick" || params.event.target.classList.value == "fa fa-plus") {
        this.AddInsurance(params);
      }

    }

    if (params.colDef.cellRenderer == "actionrenderedit") {
      if (params.event.target.classList.value == "dropdown-item text-center INActive" || params.event.target.classList.value == "fa fa-edit") {
        this.ACTIVEINACTIVE(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center RescheduleClick" || params.event.target.classList.value == "fa fa-plus") {
        this.RescheduleClick(params);
      }

    }


  }

  ngOnInit(): void {
    let now: Date = new Date();
    this.NgbDateStruct = { day: now.getDate(), month: now.getMonth() + 1, year: now.getFullYear() }

    this.loaduserlist();



    this.RegForm = this.formBuilder.group({
      REGCODE: [''],
      RegName: ['', Validators.required],
      RegEmail: ['', [Validators.required, Validators.email]],
      RegMobile: [''],
      // GSTNo: ['', [Validators.required, Validators.minLength(10), Validators.pattern(this.GstPattern)]],
      // PANNo: ['', [Validators.required, Validators.minLength(10), Validators.pattern(this.GstPattern)]],
      PANNo: [null, Validators.required],
      PANNoorg: [null, Validators.required],
      Aadhaar: [''],
      NState: [null, Validators.required],
      NDistrict: [null, Validators.required],
      NArea: [null, Validators.required],
      NMandal: [null, Validators.required],
      NVillage: [null],
      NHNO: [''],
      NStrName: [''],
      NLandmark: [''],
      NPincode: ['', [Validators.required, Validators.minLength(6)]],
      Mailregisterid: [''],
      OTP: [''],
      recaptchaReactive: [''],
      // RegMobile1: [''],


    });


    this.FARForm = this.formBuilder.group({
      REGCODE: [''],
      FarType: [null, Validators.required],
      RegName: ['', Validators.required],
      FarAadhaar: ['', Validators.required],
      RegEmail: [''],
      RegMobile: ['', [Validators.required, Validators.minLength(10), Validators.pattern('[6-9]\\d{9}')]],
      //PANNo: ['', [Validators.required, Validators.minLength(10), Validators.pattern(this.GstPattern)]],
      PANNo: [null, Validators.required],
      NState: [null, Validators.required],
      NDistrict: [null, Validators.required],
      NArea: [null, Validators.required],
      NMandal: [null, Validators.required],
      NVillage: [null],
      NHNO: [''],
      NStrName: [''],
      NLandmark: [''],
      NPincode: ['', [Validators.required, Validators.minLength(6)]],
      OTP: [''],
      recaptchaReactive: [''],

    });


    this.IndForm = this.formBuilder.group({
      REGCODE: [''],
      RegName: ['', Validators.required],
      FarAadhaar: ['', Validators.required],
      RegEmail: [''],
      RegMobile: ['', [Validators.required, Validators.minLength(10), Validators.pattern('[6-9]\\d{9}')]],
      // PANNo: ['', [Validators.required, Validators.minLength(10), Validators.pattern(this.GstPattern)]],
      PANNo: [''],
      NState: [null, Validators.required],
      NDistrict: [null, Validators.required],
      NArea: [null, Validators.required],
      NMandal: [null, Validators.required],
      NVillage: [null],
      NHNO: [''],
      NStrName: [''],
      NLandmark: [''],
      NPincode: ['', [Validators.required, Validators.minLength(6)]],
      OTP: [''],
      recaptchaReactive: [''],
    })

    this.GovtForm = this.formBuilder.group({
      REGCODE: [''],
      RegName: ['', Validators.required],
      RegEmail: ['', [Validators.required, Validators.email]],
      //RegMobile: ['', [Validators.required, Validators.minLength(10), Validators.pattern('[6-9]\\d{9}')]],
      RegMobile: [null, Validators.required],
      // PANNo: ['', [Validators.required, Validators.minLength(15), Validators.pattern(this.GstPattern)]],
      PANNo: [null, Validators.required],
      PANNoorg: [null, Validators.required],
      NState: [null, Validators.required],
      NDistrict: [null, Validators.required],
      NArea: [null, Validators.required],
      NMandal: [null, Validators.required],
      NVillage: [null],
      NHNO: [''],
      NStrName: [''],
      NLandmark: [''],
      NPincode: ['', [Validators.required, Validators.minLength(6)]],
      OTP: [''],
      RegMobileotp: [''],
      recaptchaReactive: [''],
      psutype: [null],
    })

    this.DocForm = this.formBuilder.group({
      Documents: new FormArray([
        this.formBuilder.group({
          DocID: [''],
          DocName: [''],
          DocType: [''],
          DocPath: [''],
          RegDoc: [''],
          progress: [0],
          message: [''],
        })
      ])
    });

    this.ComForm = this.formBuilder.group({
      Communication: new FormArray([
        this.formBuilder.group({
          CName: ['', Validators.required],
          CDesignation: ['', Validators.required],
          // CMobile: ['', [Validators.required, Validators.pattern('[6-9]\\d{9}')]],
          CMobile: ['', Validators.required],
          CEmail: [''],
        })
      ])
    });

    this.FarComForm = this.formBuilder.group({
      NName: ['', Validators.required],
      NAadhaar: ['', Validators.required],
      NRelation: [null, Validators.required],
      NMobile: ['', [Validators.required, Validators.minLength(10), Validators.pattern('[6-9]\\d{9}')]],
      NState: [null, Validators.required],
      NDistrict: [null, Validators.required],
      NArea: [null, Validators.required],
      NMandal: [null, Validators.required],
      NVillage: [null],
      NHNO: [''],
      NStrName: [''],
      NLandmark: [''],
      NPincode: ['', Validators.required],
      Communication: new FormArray([
        this.formBuilder.group({
          CName: ['', Validators.required],
          CDesignation: ['', Validators.required],
          CMobile: ['', [Validators.required, Validators.pattern('[6-9]\\d{9}')]],
          // CMobile: ['', Validators.required],
          CEmail: [''],

        })
      ])
    });

    this.LoadStates();
    this.LoadCaptcha();
    this.LoadDistricts(); // load districts
    this.LoadurFlags(); // load areas
    this.LoadRelations();
    this.showloader = false;
  }

  TrxId:any;
  AppEndDate:any;
  RescheduleClick(row)
  {
    debugger
    this.uptflg = true;
    this.insflg = false;
    this.resch=false;
    const data = row.data;
    this.TrxId = data.trX_ID;
    this.AppEndDate = data.applicablE_END_DATE;
    if (sessionStorage.getItem("logUserSectionID") != "1") {
      if (data.registratioN_ID.includes('CEN') || data.registratioN_ID.includes('STA') || data.registratioN_ID.includes('PSU'))
      {
        Swal.fire('warning', 'Does not have permission for Reschedule insuranse details', 'warning'); return;
      }
    }

    this.f.controls[0].patchValue({
      Insuname :data.insurancE_COMPANY_ID,
       //commoditygroup: data.commoditY_GROUP_ID +":"+ data.commoditY_GROUP_NAME ,
    
       commoditygroup: data.commoditY_GROUP_ID +":"+ data.commoditY_GROUP_NAME ,

    });

this.LoadCommodity(0);
    this.f.controls[0].patchValue({
      
      commodity:  data.reC_ID + ":" + data.commoditY_CODE + ":" + data.commoditY_NAME + ":" + data.packagE_TYPE + ":" + data.neT_WEIGHT,
     // commodity:data.commoditY_NAME,


    });


    this.loadvarieties(0,'VARIETY')
    this.f.controls[0].patchValue({
     
      Variety: data.commoditY_VARIETY,
     // Variety: data.varietY_NAME,
     

    });
    this.loadgrades(0,'GRADE')
    

    this.f.controls[0].patchValue({
      
      Grade: data.grade,
      //Grade: data.gradE_NAME,
      Comisurancevalue: data.peR_TON_RATE,
      //applicablestartdate:null,
      applicablestartdate:(this.datef.parse((data.applicablE_START_DATE ? data.applicablE_START_DATE : "").replace("T00:00:00", ""))),
      applicableenddate:(this.datef.parse((data.applicablE_END_DATE ? data.applicablE_END_DATE : "").replace("T00:00:00", ""))),
      //applicableenddate:(this.datef.parse((data.applicablE_END_DATE ? data.applicablE_END_DATE : "").replace("T00:00:00", ""))),
      // CropYear: data.croP_YEAR,
      CropYear: data.croP_YEAR_ID,

    });

    
      this.InsForm.controls.InsuranceDetails.disable();
      (<FormArray>this.InsForm.get('InsuranceDetails')).at(0).get('applicableenddate').enable();



   

  }
  resch:boolean=true;
  get ins() { return this.InsForm.controls; }
  get f() { return this.ins.InsuranceDetails as FormArray; }

  cropyearlist: any[];
  GetCropYearlist() {


    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "CROP_YEAR";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.cropyearlist = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));

  }

  CmdtyinsuBindData(params) {
    this.CmdtyinsugridApi = params.api;
    this.CmdtyinsugridColumnApi = params.columnApi;
    params.api.setRowData(this.CommList);


  }
  DepositorID: any;
  CommList: any[];
  AddInsurance(row) {
    this.insflg = true;
    this.InsForm.controls.InsuranceDetails.enable();
    this.isEdit = false;
    this.InsForm.reset();
    this.DepositorID = "";
    const data = row.data;
    this.DepositorID = data.registratioN_ID;
    if (sessionStorage.getItem("logUserSectionID") != "1") {
      if (data.registratioN_ID.includes('CEN') || data.registratioN_ID.includes('STA') || data.registratioN_ID.includes('PSU')) {
       // Swal.fire('warning', 'Does not have permission for Adding insuranse details', 'warning'); return;
       this.DataSubmit=false;
      }
      else {
        this.DataSubmit=true;
        this.editModal.show();
      }

    }
    else {
      this.DataSubmit=true;
      this.editModal.show();
    }
    

    this.InsuranceSFSPGet();
  }

  EditInsurance(row) {
    this.InsuranceSFSPGet();
    const data = row.data;
    if (sessionStorage.getItem("logUserSectionID") != "1") {
      if (data.registratioN_ID.includes('CEN') || data.registratioN_ID.includes('STA') || data.registratioN_ID.includes('PSU') ) {
        //Swal.fire('warning', 'Does not have permission for Adding insuranse details', 'warning'); return;
        this.DataSubmit=false;
      }
      else {
        this.DataSubmit=true;
        this.editModal.show();
      }
    }
    else {
      this.DataSubmit=true;
      this.editModal.show();
    }
    debugger;

    // this.f.clear();
    // this.f.reset();
    this.CommList = [];

    this.InsForm.reset();
    this.isEdit = true;
    this.issubmitted = false;
    this.modeltitle = "Edit";
    // this.ins.INS_CODE.setValue(data.insurancE_ID);
    // this.ins.CompanyName.setValue(data.insurancE_COMPANY_NAME);
    // this.ins.Description.setValue(data.insurancE_DESCRIPTION);
    // this.ins.StartDate.setValue(this.datef.parse((data.insurancE_START_DATE ? data.insurancE_START_DATE : "").replace("T00:00:00", "")));
    // this.ins.EndDate.setValue(this.datef.parse((data.insurancE_END_DATE ? data.insurancE_END_DATE : "").replace("T00:00:00", "")));
    // this.ins.PremiumAmount.setValue(data.insurancE_PREMIUM_AMOUNT);
    // this.ins.IsInsActive.setValue(data.iS_ACTIVE != 1 ? data.iS_ACTIVE.toString() : '1');
    // this.ins.InsRemarks.setValue(data.remarks);
    this.DepositorID = "";
    this.DepositorID = data.registratioN_ID;

    const req = new InputRequest();
    req.INPUT_01 = data.registratioN_ID;
    req.INPUT_02 = "COMMODITY_INSURANCEVAL"
    this.service.postData(req, "GetInsuranceByID").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.editModal.show();
        this.CommList = data.Details;
        this.CmdtyinsugridApi.setRowData(data.Details);
        // params.api.setRowData(this.CommList);


      }
    },
      error => console.log(error));





  }
  LoadCommodity(i) {

    this.Commoditylist = [];

    this.f.controls[i].patchValue({
      // commoditygroup: null,
      commodity: null,
      Variety: null,
      Grade: null,
      Comisurancevalue: null,
      applicablestartdate: null,
      applicableenddate: null,
      CropYear: null,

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
  ACTIVEINACTIVE(whlist) {
debugger;
    const req = new InputRequest();
    const data = whlist.data;
    console.log(whlist);
    console.log(data.registratioN_ID);
    if (sessionStorage.getItem("logUserSectionID") != "1") {
    if (data.registratioN_ID.includes('CEN') || data.registratioN_ID.includes('STA') || data.registratioN_ID.includes('PSU'))
    {
      Swal.fire('warning', 'Does not have permission for Active/InActive insuranse details', 'warning'); return;
    }
  }
    req.TYPEID = "104";
 
    req.INPUT_01 = data.registratioN_ID;
    req.INPUT_02 = data.trX_ID;
    let s = "";
    if (data.iS_ACTIVE == "Inactive") {
      req.INPUT_03 = "1"
      s = "Active";
    }
    else if (data.iS_ACTIVE == "Active") {
      req.INPUT_03 = "0"
      s = "InActive";
    }
    else {
      return;
    }

    Swal.fire({
      title: 'Do you want to ' + s + ' the record?',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Yes',
      denyButtonText: `No`,
    }).then((result) => {
      if (result.isConfirmed) {


        this.showloader = true;
        this.service.postData(req, "DepositorInsurance").subscribe(data => {
          this.showloader = false;
          if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

            Swal.fire('success', "Record Updated Successfully", 'success');
            this.editModal.hide();

          }
          else
            Swal.fire('warning', data.StatusMessage, 'warning');

        },
          error => console.log(error));
      } else if (result.isDenied) {
        Swal.fire('Changes are not saved', '', 'info')
      }
    })





  }


  loadvarieties(i, val) {

    const req = new InputRequest();

    if (val == "VARIETY") {

      this.f.controls[i].patchValue({

        grade: null,
        Comisurancevalue: null

      });
      if (this.f.value[i].commoditygroup && this.f.value[i].commodity) {

        req.INPUT_01 = this.f.value[i].commoditygroup.split(":")[0];
        req.INPUT_02 = this.f.value[i].commodity.split(":")[1];
        req.INPUT_04 = val;
      }

    }
    else {
      this.f.controls[i].patchValue({

        Comisurancevalue: null
      });
      if (this.f.value[i].commoditygroup && this.f.value[i].commodity) {
        this.gradelist = [];
        req.INPUT_01 = this.f.value[i].commoditygroup.split(":")[0];
        req.INPUT_02 = this.f.value[i].commodity.split(":")[1];
        req.INPUT_03 = this.f.value[i].Variety;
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
  gradelist: any[];
  comd_vartylist: any[];

  loadgrades(i, val) {

    this.gradelist = [];
    this.f.controls[i].patchValue({

      Comisurancevalue: null
    });

    if (this.f.value[i].Variety) {
      this.showloader = true;
      this.loadvarieties(i, val)
    }
  }


  LoadCaptcha(): void {
    this.captresponse = this.authService.Getcaptchload("Captcha");
    this.captresponse.subscribe((res) => {
      this.capres = res;
      this.imageBase64 = this.capres.imgurl;

    });
  }
  loaduserlist() {

    this.showloader = true;
    const req = new InputRequest();
    this.service.postData(req, "GetExistingUser_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        $("#Existinguser").addClass("active");
        this.Userslist = data.Details;
        this.gridApi.setRowData(this.Userslist);
        this.showloader = false;

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },

      error => console.log(error));

  }

  LoadInsurance() {

    this.showloader = true;
    const req = new InputRequest();
    this.service.postData(req, "GetInsuranceList").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        $("#Existinguser").addClass("active");
        this.Insunamelist = data.Details;



      }
      else
        Swal.fire('warning', 'No Data Found', 'warning');


    },

      error => console.log(error));

  }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.Userslist);
    //this.gridApi.sizeColumnsToFit();
  }

  Docload(exuserlist) {
    const data = exuserlist.rowData;
    this.RegisterId = data.registratioN_ID;
    this.RegForm.controls.Mailregisterid.setValue(this.RegisterId);

    if (data.registratioN_STATUS == "Com") {

      //this.router.navigate(['/SpaceReservation']);
      window.location.href = this.service.sidemenuurl + '/SpaceReservation';
    
      // this.btndiv = false;
      // this.currtab = "Resrv";
      // this.resetallforms();
      // this.RUserType = data.registratioN_ID.substring(0, 3);

      // this.LoadDoclist();
      // this.loadcommudetails();
      // this.loadComiditydetails();
      // this.LoadInvoiceMode();
      // this.loadquantity();
      // this.loadContractlist();
      // $("#account").addClass("active");
      // $("#doctab").addClass("active");
      // $("#commtab").addClass("active");
      // $("#Resevtab").addClass("current");

    }
    if (data.registratioN_STATUS == "Doc") {
      this.resetallforms();
      this.RUserType = data.registratioN_ID.substring(0, 3);
      this.btndiv = false;
      this.currtab = "Com";
      this.clickactn = "Newuser";
      if (this.RUserType == 'FAR') {
        this.userAadhaar = data.aadhaR_NUMBER;
        this.AddFarCommu();
      }
      else
        this.AddCommu();
      //this.AddSpaceReservation();
      this.LoadDoclist();

      $("#account").addClass("active");
      $("#doctab").addClass("active");
      $("#commtab").addClass("current");

    }
    if (data.registratioN_STATUS == "Reg") {
      this.resetallforms();
      this.RUserType = data.registratioN_ID.substring(0, 3);
      this.Adddoc();
      this.btndiv = false;
      this.currtab = "Doc";
      this.clickactn = "Newuser";
      if (this.RUserType == 'FAR') {

        this.LoadExistDocuList(data.farmeR_TYPE);

      }
      else {
        this.LoadDocuList();
      }

      $("#account").addClass("active");
      $("#doctab").addClass("current");

    }


  }
  LoadDoclist() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.RegisterId;
    this.service.postData(req, "GetSubmitted_Docs").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.Doclist = data.Details;
        //this.currtab = "Doc";
        //$("#doctab").addClass("active");

      }
      else
        console.log(data);


    },

      error => console.log(error));

  }

  loadcommudetails() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.RegisterId;
    this.service.postData(req, "GetCommu_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Commulist = data.Details;

      }
      else
        console.log(data);

    },

      error => console.log(error));
    this.showloader = false;


  }

  loadquantity() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "QUANTITY_TYPE"
    this.service.postData(req, "GetQuantity_contract_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.quntityDD = data.Details;

      }
      else
        console.log(data);

    },

      error => console.log(error));
    this.showloader = false;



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
    this.showloader = false;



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
    this.showloader = false;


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
    this.showloader = false;
  }



  LoadRebate(i) {

    this.priceslist = [];
    this.rebatelist = [];
    // this.f.controls[i].patchValue({
    //   InvoiceMode: null,
    //   startdate: null,
    //   enddate: null,
    //   SPrice: null,
    //   InvoiceBasedOn: null,
    //   Rebate: null,
    //   numberofbags: null,
    //   BagWeight: null,
    //   TotalWeight: null,

    // });


    // if (this.f.value[i].commodity) {
    //   this.showloader = true;
    //   const req = new InputRequest();  
    //   req.INPUT_01 = this.subf.commodities.value[i].commoditygroup.split(":")[0];
    //   req.INPUT_02 = this.subf.commodities.value[i].commodity.split(":")[0];
    //   req.INPUT_03 = this.RUserType;
    //   this.service.postData(req, "GetRebateDetails").subscribe(data => {
    //     this.showloader = false;
    //     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
    //       this.rebatelist = data.Details;
    //     }
    //   },
    //     error => console.log(error));
    //   this.showloader = false;
    // }

  }

  LoadCommodity_Rate(i) {

    // this.f.controls[i].patchValue({
    //   BagWeight: null,
    //   numberofbags: null,
    //   TotalWeight: null,
    // });

    // if (this.f.value[i].commodity && this.f.value[i].commoditygroup && this.f.value[i].InvoiceMode && this.f.value[i].startdate && this.f.value[i].enddate) {
    //   this.priceslist = [];
    //   this.showloader = true;
    //   const req = new InputRequest();  
    //   req.INPUT_01 = this.f.value[i].commoditygroup.split(":")[0];
    //   req.INPUT_02 = this.f.value[i].commodity.split(":")[0];
    //   req.INPUT_03 = this.f.value[i].InvoiceMode;
    //   req.INPUT_04 = this.datef.format(this.f.value[i].startdate);
    //   this.service.postData(req, "GetInvPriceDetails").subscribe(data => {
    //     this.showloader = false;
    //     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
    //       this.priceslist = data.Details;
    //     }
    //   },
    //     error => console.log(error));
    //   this.showloader = false;
    // }

  }

  Userclick(clickval) {
    if (clickval == "Existinguser" || clickval == "Reset") {
      this.loaduserlist();

      this.status_userbtn = clickval == 'Reset' ? "Existinguser" : clickval;
      this.clickactn = clickval == 'Reset' ? "Existinguser" : clickval;
      this.currtab = "accounttab";
      this.btndiv = true;
      this.mro = false;
      this.fieldsdiv = false;
      this.bg = false;
      this.gb = true;
      this.otpdiv = false;
      this.resetallforms();
      $("#account").removeClass("active");
      $("#doctab").removeClass("active");
      $("#commtab").removeClass("active");
      $("#Resevtab").removeClass("active");
      $("#Existinguser").addClass("active");
      $("#Newuser").removeClass("active");

    }
    else {
      this.otpdiv = false;
      this.status_userbtn = clickval;
      this.clickactn = clickval;
      this.currtab = "accounttab";
      this.resetallforms();
      $("#Existinguser").removeClass("active");
      $("#Newuser").addClass("active");
      $("#account").removeClass("active");
      $("#doctab").removeClass("active");
      $("#commtab").removeClass("active");
      $("#Resevtab").removeClass("active");
      this.bg = false;
      this.gb = false;
      this.mro = false;
      this.fieldsdiv = false;
    }
    this.LoadCaptcha();
    this.captchadiv = true;
    this.resend = false;

  }

  resetallforms() {

    $("#account").removeClass("active");
    $("#doctab").removeClass("active");
    $("#commtab").removeClass("active");
    // $("#Resevtab").removeClass("active");
    $("#account").removeClass("current");
    $("#doctab").removeClass("current");
    $("#commtab").removeClass("current");
    // $("#Resevtab").removeClass("current");

    this.DocForm.reset();
    this.RegForm.reset();
    this.ComForm.reset();
    this.FarComForm.reset();
    this.FARForm.reset();
    this.IndForm.reset();
    this.GovtForm.reset();

    this.d.reset();
    this.d.clear();
    this.c.reset();
    this.c.clear();
    //this.f.reset();
    //this.f.clear();
    this.fc.reset();
    this.fc.clear();
    this.regsub = false;
    this.reservsubmi = false;
    this.commusubmi = false;
    this.RUserType = "";
    this.doculist = [];

  }

  back(val) {
    if (val == "Existing") {
      this.currtab = "accounttab";
      this.btndiv = true;
      this.loaduserlist();
      this.resetallforms();
      $("#account").removeClass("active");
      $("#doctab").removeClass("active");
      $("#commtab").removeClass("active");
      $("#Resevtab").removeClass("active");
    }
    if (val == "Docs") {
      this.currtab = "Doc";
      $("#doctab").addClass("active");
      $("#commtab").removeClass("active");
    }
    if (val == "ContDetails") {
      this.currtab = "Com";
      $("#commtab").addClass("active");
      $("#Resevtab").removeClass("active");
    }




  }
  skip(val) {
    if (val == "commu") {
      this.currtab = "Com";
      this.loadcommudetails();
      $("#commtab").addClass("active");
    }
    if (val == "resrvtn") {
      this.currtab = "Resrv";
      this.loadComiditydetails();
      this.LoadInvoiceMode();
      // this.loadComiditydetails();
      $("#Resevtab").addClass("active");
    }
  }

  Calculated_amt(i) {

    // if (this.f.value[i].InvoiceMode == '2' && this.f.value[i].numberofbags && this.f.value[i].BagWeight) {
    //   let val = (((this.f.value[i].BagWeight) * (this.f.value[i].numberofbags)) / 1000).toFixed(3);
    //   this.f.controls[i].patchValue({
    //     TotalWeight: val
    //   });
    // }

  }

  validationforweight(i) {
    // this.f.controls[i].patchValue({
    //   numberofbags: null
    // });
    // let val = (this.f.value[i].quantitytype)
    // if (val == '1')
    //   this.validtndiv = false;
    // else
    //   this.validtndiv = true;

  }


  // get subf() { return this.SpaceReservForm.controls; }
  // get f() { return this.subf.commodities as FormArray; }
  // Submit_spaceresevation() {
  //   this.reservsubmi = true;

  //   // stop here if form is invalid
  //   if (this.SpaceReservForm.invalid) {
  //     return false;
  //   }

  //   for (let i = 0; i < this.f.length; i++) {
  //     if (this.datef.GreaterDate(this.f.value[i].startdate, this.f.value[i].enddate)) {
  //       Swal.fire('warning', "End Date Shoud be greater than Start Date", 'warning');
  //       return false;
  //     }
  //   }


  //   this.showloader = true;

  //   let cmdgrpcodelist: string[] = [];
  //   let cmdgrplist: string[] = [];
  //   let cmdtycodelist: string[] = [];
  //   let cmdtylist: string[] = [];
  //   let invmodelist: string[] = [];
  //   let startdatelist: string[] = [];
  //   let enddatelist: string[] = [];
  //   let pricelist: string[] = [];
  //   let invbaselist: string[] = [];
  //   let inscolllist: string[] = [];
  //   let taxlist: string[] = [];
  //   let rebatelist: string[] = [];
  //   let bagslist: string[] = [];
  //   let bagweilist: string[] = [];
  //   let quntitylist: string[] = [];



  //   for (let i = 0; i < this.f.length; i++) {
  //     cmdgrpcodelist.push(this.f.value[i].commoditygroup.split(":")[0]);
  //     cmdgrplist.push(this.f.value[i].commoditygroup.split(":")[1]);
  //     cmdtycodelist.push(this.f.value[i].commodity.split(":")[0]);
  //     cmdtylist.push(this.f.value[i].commodity.split(":")[1]);
  //     invmodelist.push(this.f.value[i].InvoiceMode);
  //     startdatelist.push(this.datef.format(this.f.value[i].startdate));
  //     enddatelist.push(this.datef.format(this.f.value[i].enddate));
  //     pricelist.push(this.f.value[i].SPrice ?? '');
  //     invbaselist.push(this.f.value[i].InvoiceBasedOn ?? '');
  //     inscolllist.push(this.f.value[i].InsuranceCollection ?? '');
  //     taxlist.push(this.f.value[i].RTax ?? '');
  //     rebatelist.push(this.f.value[i].Rebate ?? '');
  //     bagslist.push(this.f.value[i].numberofbags ?? '');
  //     bagweilist.push(this.f.value[i].BagWeight ?? '');
  //     quntitylist.push(this.f.value[i].TotalWeight ?? '');

  //   }

  //   //alert(this.clickactn);
  //   const req = new InputRequest();  
  //   req.INPUT_01 = cmdgrpcodelist.join(',');
  //   req.INPUT_02 = cmdgrplist.join(',');
  //   req.INPUT_03 = cmdtylist.join(',');
  //   req.INPUT_04 = bagweilist.join(',');
  //   req.INPUT_05 = startdatelist.join(',');
  //   req.INPUT_06 = enddatelist.join(',');
  //   req.INPUT_07 = bagslist.join(',');
  //   req.INPUT_08 = this.status_userbtn == 'Existinguser' ? this.RegisterId : this.reg.REGCODE.value;//regid
  //   req.INPUT_09 = this.workLocationCode;//whid
  //   req.INPUT_10 = cmdtycodelist.join(',');
  //   req.INPUT_11 = invmodelist.join(',');
  //   req.INPUT_12 = invbaselist.join(',');
  //   req.INPUT_13 = inscolllist.join(',');
  //   req.INPUT_14 = taxlist.join(',');
  //   req.INPUT_15 = pricelist.join(',');
  //   req.INPUT_16 = rebatelist.join(',');
  //   req.INPUT_17 = quntitylist.join(',');

  //   req.USER_NAME = this.logUserName;
  //   req.CALL_SOURCE = "Web";

  //   this.service.postData(req, "SaveSpaceReservation").subscribe(data => {
  //     this.showloader = false;

  //     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
  //       let result = data.Details[0];
  //       if (result.rtN_ID === 1) {

  //         Swal.fire('success', "Depositor " + (this.status_userbtn == 'Existinguser' ? this.RegisterId : this.reg.REGCODE.value) + " , Space Reservation Details Saved Successfully !!!", 'success');
  //         this.resetallforms();
  //         this.loaduserlist();
  //         this.currtab = "accounttab";
  //         this.btndiv = true;
  //         this.clickactn = this.status_userbtn;
  //         if (this.status_userbtn == 'Newuser') {
  //           $("#Newuser").addClass("active");
  //           $("#Existinguser").removeClass("active");
  //         }
  //         else {
  //           $("#Newuser").removeClass("active");
  //           $("#Existinguser").addClass("active");
  //         }


  //       }
  //       else
  //         Swal.fire('warning', result.statuS_TEXT, 'warning');

  //     }
  //     else
  //       Swal.fire('warning', data.StatusMessage, 'warning');

  //   },
  //     error => console.log(error));




  // }


  // AddSpaceReservation() {
  //   this.f.push(this.formBuilder.group({

  //     commoditygroup: [null, Validators.required],
  //     commodity: [null, Validators.required],
  //     InvoiceMode: [null, Validators.required],
  //     startdate: [null, Validators.required],
  //     enddate: [null, Validators.required],
  //     SPrice: [null, Validators.required],
  //     InvoiceBasedOn: [null, Validators.required],
  //     //storagetype: [null, Validators.required],
  //     InsuranceCollection: [''],
  //     RTax: [''],
  //     Rebate: [null],
  //     numberofbags: [''],
  //     //quantitytype: [null, Validators.required],
  //     BagWeight: [''],
  //     TotalWeight: [null, Validators.required],



  //   }));
  // }

  // RemoveSpaceReservation(index) {
  //   this.f.removeAt(index);
  // }


  Docpriview(val) {

    this.preview = this.sanitizer.bypassSecurityTrustResourceUrl(val);
    this.previewModal.show();

  }


  //New User
  Aaadharbool:boolean = false;
  RegisterUser(type: string) {

    this.RUserType = type
    $("#account").addClass("active");
    $("#account").addClass("current");
    this.Adddoc();
    this.LoadDocuList();
    if(type == 'PVT')
    {
      this.Aaadharbool = true;
    }
    else{
      this.Aaadharbool = false;
    }
    if (type == 'FER' || type == 'PVT' || type == 'PRO')
      this.currtab = "Newuser";
    else if (type == 'STA' || type == 'CEN' || type == 'PSU') {
      this.currtab = "Govt";
      if (type != 'STA' && type != 'CEN' && type != 'PSU') {
        this.fieldsdiv = true;
      }
      else {
        this.fieldsdiv = false;
      }


    }
    else if (type == 'FAR')
      this.currtab = "FAR";
    else if (type == 'IND')
      this.currtab = "IND";


    //alert(this.RUserType);
    //this.router.navigate(['/RegistrationUser']);
  }
  get reg() { return this.RegForm.controls; }
  get farreg() { return this.FARForm.controls; }
  get indreg() { return this.IndForm.controls; }
  get govtreg() { return this.GovtForm.controls; }
  get doc() { return this.DocForm.controls; }
  get com() { return this.ComForm.controls; }
  get farcom() { return this.FarComForm.controls; }

  get d() { return this.doc.Documents as FormArray; }
  get c() { return this.com.Communication as FormArray; }
  get fc() { return this.farcom.Communication as FormArray; }

  mob_uid_validate(mobilephone) {
    if (mobilephone.length === 10)
      this.Emp_mob_isvalid = this.uidservice.validatemob(mobilephone);
  }

  uidvalidate(FarAadhaar) {
    if (FarAadhaar?.length == 12) {
      this.uidstatus = this.uidservice.validate((this.currtab == 'FAR' ? this.farreg.FarAadhaar.value : (this.currtab == 'IND' ? this.indreg.FarAadhaar.value : this.farcom.NAadhaar.value)));
    }
  }

  FarmerTypeChange(ftype) {
    this.DocForm.reset();
    this.d.reset();
    this.d.clear();
    this.Adddoc();
    if (ftype == "1") {
      let fardoclist = this.doculist.filter(doc => doc.iteM_ID != '4')
      this.FillDocDetails(fardoclist);
    }
    else if (ftype == "2") {
      let fardoclist = this.doculist.filter(doc => doc.iteM_ID != '5')
      this.FillDocDetails(fardoclist);
    }

  }


  AddCommu() {
    this.c.push(this.formBuilder.group({
      CName: ['', Validators.required],
      CDesignation: ['', Validators.required],
      CMobile: ['', Validators.required],
      CEmail: [''],
    }));
  }

  RemoveCommu(index) {
    this.c.removeAt(index);
  }

  AddFarCommu() {
    this.fc.push(this.formBuilder.group({
      CName: ['', Validators.required],
      CDesignation: ['', Validators.required],
      CMobile: ['', [Validators.required, Validators.pattern('[6-9]\\d{9}')]],
      CEmail: [''],
    }));
  }

  RemoveFarCommu(index) {
    this.fc.removeAt(index);
  }

  UserRegistration() {
    this.regsub = true;

    if (this.RegForm.invalid) {
      return false;
    }


    if (!this.Emp_mob_isvalid) {
      return false;
    }
    if (!this.RUserType) {
      return false;
    }

    if(this.Aaadharbool)
    {
      if(this.reg.Aadhaar.value == null || this.reg.Aadhaar.value == '')
      {
        Swal.fire('warning',"Please enter Aadhar Number",'warning');
        this.showloader = false;
        return false;
      }
    }

    if (this.reg.NArea.value == 'R' && !this.reg.NVillage.value) {
      Swal.fire('warning', "Please Select Village", 'warning');
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.RUserType;
    req.INPUT_02 = this.reg.RegName.value;
    req.INPUT_03 = this.reg.RegEmail.value;
    req.INPUT_04 = this.reg.RegMobile.value;
    req.INPUT_05 = this.reg.PANNo.value;
    req.INPUT_06 = this.reg.NState.value;
    req.INPUT_07 = this.reg.NDistrict.value;
    req.INPUT_08 = this.reg.NMandal.value;
    req.INPUT_09 = this.reg.NVillage.value;
    req.INPUT_10 = this.reg.NArea.value;
    req.INPUT_11 = this.reg.NHNO.value;
    req.INPUT_12 = this.reg.NStrName.value;
    req.INPUT_13 = this.reg.NLandmark.value;
    req.INPUT_14 = this.reg.NPincode.value;
    req.INPUT_19 = this.reg.PANNoorg.value;
    //req.INPUT_AADHAR = this.reg.Aadhaar.value;
    if(this.Aaadharbool)
    {
      req.INPUT_16 = this.reg.Aadhaar.value;
    }
    req.INPUT_17 = shajs('sha256').update("APSWC@123").digest('hex');
    req.INPUT_25 = "IN"

    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SaveRegistrationDetails").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          this.RegForm.controls.Mailregisterid.setValue(result.registratioN_ID);
          this.reg.REGCODE.setValue(result.registratioN_ID);
          Swal.fire('success', "Registration Details Saved Successfully !!! , Registration ID :" + result.registratioN_ID, 'success');
          this.currtab = "Doc";
          $("#account").addClass("active");
          $("#account").removeClass("current");

          $("#doctab").addClass("current");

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


  FarRegistration() {
    this.regsub = true;

    if (this.FARForm.invalid) {
      return false;
    }

    if (!this.Emp_mob_isvalid || !this.uidstatus || !this.uid_isvalid || !this.RUserType) {
      return false;
    }

    if (this.farreg.NArea.value == 'R' && !this.farreg.NVillage.value) {
      Swal.fire('warning', "Please Select Village", 'warning');
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.RUserType;
    req.INPUT_02 = this.farreg.RegName.value;
    req.INPUT_03 = this.farreg.RegEmail.value;
    req.INPUT_04 = this.farreg.RegMobile.value;
    req.INPUT_05 = this.farreg.PANNo.value;
    req.INPUT_06 = this.farreg.NState.value;
    req.INPUT_07 = this.farreg.NDistrict.value;
    req.INPUT_08 = this.farreg.NMandal.value;
    req.INPUT_09 = this.farreg.NVillage.value;
    req.INPUT_10 = this.farreg.NArea.value;
    req.INPUT_11 = this.farreg.NHNO.value;
    req.INPUT_12 = this.farreg.NStrName.value;
    req.INPUT_13 = this.farreg.NLandmark.value;
    req.INPUT_14 = this.farreg.NPincode.value;
    req.INPUT_15 = this.farreg.FarType.value;
    req.INPUT_16 = this.farreg.FarAadhaar.value;
    req.INPUT_17 = shajs('sha256').update("APSWC@123").digest('hex');
    
    req.INPUT_19 = this.farreg.PANNo.value;
    req.INPUT_25 = "IN"

    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SaveRegistrationDetails").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          this.reg.REGCODE.setValue(result.registratioN_ID);
          this.RegForm.controls.Mailregisterid.setValue(result.registratioN_ID);
          this.userAadhaar = this.farreg.FarAadhaar.value;
          Swal.fire('success', "Registration Details Saved Successfully !!! , Registration ID :" + result.registratioN_ID, 'success');
          this.currtab = "Doc";
          $("#account").addClass("active");
          $("#account").removeClass("current");

          $("#doctab").addClass("current");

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

  GovtRegistration() {
    this.regsub = true;

    // stop here if form is invalid
    if (this.GovtForm.invalid) {
      return false;
    }

    if (!this.Emp_mob_isvalid) {
      return false;
    }


    if (this.govtreg.NArea.value == 'R' && !this.govtreg.NVillage.value) {
      Swal.fire('warning', "Please Select Village", 'warning');
      return false;
    }


    const req = new InputRequest();
    if (this.RUserType == "PSU") {
      if (!this.govtreg.psutype.value) {
        Swal.fire('warning', "Please Select PSU Type", 'warning');
        return false;
      }
    }
    req.INPUT_01 = this.RUserType;
    req.INPUT_02 = this.govtreg.RegName.value;
    req.INPUT_03 = this.govtreg.RegEmail.value;

    req.INPUT_04 = this.govtreg.RegMobile.value;
    // if (this.govtreg.RegMobile.value) {
    //   if (this.govtreg.RegMobile.value.length == 10) {
    //     let first = this.govtreg.RegMobile.value.substr(0, 1);
    //     if (first != "6" && first != "7" && first != "8" && first != "9") {
    //       Swal.fire('warning', "Please Enter Valid Mobile Number Starts from 6 , 7 , 8 ,9", 'warning'); return;
    //     }
    //     this.mob_uid_validate(this.govtreg.RegMobile.value);

    //   }
    //   else {
    //     Swal.fire('warning', "Please Enter 10 Digit Mobile Number", 'warning'); return;
    //   }
    // }
    // else {
    //   Swal.fire('warning', "Please Enter Mobile Number", 'warning'); return;
    // }
    if (!this.Emp_mob_isvalid) {
      return false;
    }

    this.showloader = true;
    req.INPUT_05 = this.govtreg.PANNo.value;
    req.INPUT_06 = this.govtreg.NState.value;
    req.INPUT_07 = this.govtreg.NDistrict.value;
    req.INPUT_08 = this.govtreg.NMandal.value;
    req.INPUT_09 = this.govtreg.NVillage.value;
    req.INPUT_10 = this.govtreg.NArea.value;
    req.INPUT_11 = this.govtreg.NHNO.value;
    req.INPUT_12 = this.govtreg.NStrName.value;
    req.INPUT_13 = this.govtreg.NLandmark.value;
    req.INPUT_14 = this.govtreg.NPincode.value;
    req.INPUT_17 = shajs('sha256').update("APSWC@123").digest('hex');
    req.INPUT_25 = "IN"
    //req.INPUT_20 = this.govtreg.psutype.value;
    req.INPUT_18 = this.govtreg.psutype.value;
    
    req.INPUT_19 = this.govtreg.PANNoorg.value;
    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SaveRegistrationDetails").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          this.RegForm.controls.Mailregisterid.setValue(result.registratioN_ID);
          this.reg.REGCODE.setValue(result.registratioN_ID);
          Swal.fire('success', "Registration Details Saved Successfully !!! , Registration ID :" + result.registratioN_ID, 'success');

          this.currtab = "Doc";
          $("#account").addClass("active");
          $("#account").removeClass("current");

          $("#doctab").addClass("current");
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

  IndRegistration() {
    this.regsub = true;

    if (this.IndForm.invalid) {
      return false;
    }



    if (!this.Emp_mob_isvalid) {
      return false;
    }
    if (!this.RUserType) {
      return false;
    }

    if (this.indreg.NArea.value == 'R' && !this.indreg.NVillage.value) {
      Swal.fire('warning', "Please Select Village", 'warning');
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.RUserType;
    req.INPUT_02 = this.indreg.RegName.value;
    req.INPUT_03 = this.indreg.RegEmail.value;
    req.INPUT_04 = this.indreg.RegMobile.value;
    req.INPUT_05 = this.indreg.PANNo.value;
    req.INPUT_06 = this.indreg.NState.value;
    req.INPUT_07 = this.indreg.NDistrict.value;
    req.INPUT_08 = this.indreg.NMandal.value;
    req.INPUT_09 = this.indreg.NVillage.value;
    req.INPUT_10 = this.indreg.NArea.value;
    req.INPUT_11 = this.indreg.NHNO.value;
    req.INPUT_12 = this.indreg.NStrName.value;
    req.INPUT_13 = this.indreg.NLandmark.value;
    req.INPUT_14 = this.indreg.NPincode.value;
    //req.INPUT_15 = this.indreg.FarType.value;
    req.INPUT_16 = this.indreg.FarAadhaar.value;
    req.INPUT_17 = shajs('sha256').update("APSWC@123").digest('hex');
    req.INPUT_25 = "IN"

    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SaveRegistrationDetails").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          this.RegForm.controls.Mailregisterid.setValue(result.registratioN_ID);
          this.reg.REGCODE.setValue(result.registratioN_ID);
          Swal.fire('success', "Registration Details Saved Successfully !!! , Registration ID :" + result.registratioN_ID, 'success');

          this.currtab = "Doc";
          $("#account").addClass("active");
          $("#account").removeClass("current");
          $("#doctab").addClass("current");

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
  Adddoc() {
    this.d.push(this.formBuilder.group({
      DocID: ['', Validators.required],
      DocName: ['', Validators.required],
      DocType: ['', Validators.required],
      DocPath: ['', Validators.required],
      RegDoc: [''],
      progress: [0],
      message: [''],
    }));

  }

  SaveDocDetails() {
    this.docsub = true;
    if (this.RUserType == "STA" || this.RUserType == "CEN" || this.RUserType == "PSU" || this.RUserType == "FER") {
      let k = 0;
      for (let i = 0; i < this.d.length; i++) {
        if (!this.d.value[i].DocPath) {
          k++;
        }
      }
      if (k == this.d.length) {
        Swal.fire({
          title: 'Are you sure?',
          text: "Continue without uploading all the documents",
          icon: 'warning',
          showCancelButton: true,
          confirmButtonColor: '#3085d6',
          cancelButtonColor: '#d33',
          confirmButtonText: 'Yes, Continue'
        }).then((result) => {
          if (result.isConfirmed) {

            Swal.fire('success', "Saved Successfully !!!", 'success');

            this.AddCommu();
            this.AddFarCommu();
            this.currtab = "Com";
            $("#account").addClass("active");
            $("#doctab").addClass("active");
            $("#account").removeClass("current");
            $("#doctab").removeClass("current");

            $("#commtab").addClass("current");

          }
        })

      }
      if (k == this.d.length) {
        return false;
      }


    }
    else {
      if (this.RUserType != "STA" && this.RUserType != "CEN" && this.RUserType != "PSU" && this.RUserType != "FER") {
        for (let i = 0; i < this.d.length; i++) {
          if (!this.d.value[i].DocPath) {
            Swal.fire('warning', "Please Upload all Required Documents", 'warning');
            return false;
          }
        }

        if (this.DocForm.invalid) {
          return false;
        }
      }
    }




    if (this.status_userbtn == "Existinguser") {
      if (!this.RegisterId) {
        Swal.fire('warning', "Please submit registration first", 'warning');
        return false;
      }
    }
    else {
      if (!this.reg.REGCODE.value) {
        Swal.fire('warning', "Please submit registration first", 'warning');
        return false;
      }
    }



    let idslist: string[] = [];
    let pathlist: string[] = [];
    let typelist: string[] = [];

    for (let i = 0; i < this.d.length; i++) {
      if (this.RUserType != "STA" && this.RUserType != "CEN" && this.RUserType != "PSU" && this.RUserType != "FER") {
        if (!this.d.value[i].DocPath) {
          Swal.fire('warning', "Please Upload all Required Documents", 'warning');
          return false;
        }
      }

      idslist.push(this.d.value[i].DocID);
      pathlist.push(this.d.value[i].DocPath);
      typelist.push(this.d.value[i].DocType);
    }

    const req = new InputRequest();
    req.INPUT_01 = this.status_userbtn == 'Existinguser' ? this.RegisterId : this.reg.REGCODE.value;
    req.INPUT_02 = idslist.join(',');
    req.INPUT_03 = pathlist.join(',');
    req.INPUT_04 = typelist.join(',');

    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SaveRegDocDetails").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Document Upload Details Saved Successfully !!!", 'success');

          this.AddCommu();
          this.AddFarCommu();
          this.currtab = "Com";
          $("#account").addClass("active");
          $("#doctab").addClass("active");
          $("#account").removeClass("current");
          $("#doctab").removeClass("current");

          $("#commtab").addClass("current");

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

  SaveCommDetails() {
    this.commusubmi = true;
    if (this.ComForm.invalid) {
      return false;
    }
    if (this.status_userbtn == "Existinguser") {
      if (!this.RegisterId) {
        Swal.fire('warning', "Please submit registration first", 'warning');
        return false;
      }
    }
    else {
      if (!this.reg.REGCODE.value) {
        Swal.fire('warning', "Please submit registration first", 'warning');
        return false;
      }
    }

    if (!this.Emp_mob_isvalid) {
      return false;
    }

    let namelist: string[] = [];
    let desilist: string[] = [];
    let moblist: string[] = [];
    let mailist: string[] = [];

    for (let i = 0; i < this.c.length; i++) {
      namelist.push(this.c.value[i].CName);
      desilist.push(this.c.value[i].CDesignation);
      moblist.push(this.c.value[i].CMobile);
      mailist.push(this.c.value[i].CEmail);
    }

    const req = new InputRequest();
    req.INPUT_01 = this.status_userbtn == 'Existinguser' ? this.RegisterId : this.reg.REGCODE.value;
    req.INPUT_02 = namelist.join(',');
    req.INPUT_03 = desilist.join(',');
    req.INPUT_04 = moblist.join(',');
    req.INPUT_05 = mailist.join(',');

    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SaveRegCommuDetails").subscribe((data) => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Communication Details Saved Successfully !!!", 'success');
          // this.TestMail('gopi4774@gmail.com','APSWC - Depositor Registration with APSWC','Dear '+this.RegForm.controls.RegName.value+',\n\nYou are registered as a Depositor at APSWC With Depositor ID:'+this.RegForm.controls.Mailregisterid.value+'.\n\nRegards\nAPSWC');
          //this.reg.RegEmail.value
          //this.TestMail('gopi4774@gmail.com','APSWC - Depositor Registration with APSWC','Dear '+this.Username+',\n\nYou have register a depositor'+this.RegForm.controls.RegName.value+'at APSWC with the Depositor ID:'+this.RegForm.controls.Mailregisterid.value+'.\n\nRegards\nAPSWC');


          //this.RegForm.controls.RegEmail.value
          //this.WEmailid 

          this.Userclick('Reset');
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

  SaveFarCommDetails() {
    this.commusubmi = true;
    if (this.FarComForm.invalid) {
      return false;
    }

    if (!this.Emp_mob_isvalid || !this.uidstatus) {
      return false;
    }

    if (this.status_userbtn == "Existinguser") {
      if (!this.RegisterId) {
        Swal.fire('warning', "Please submit registration first", 'warning');
        return false;
      }
    }
    else {
      if (!this.reg.REGCODE.value) {
        Swal.fire('warning', "Please submit registration first", 'warning');
        return false;
      }
    }

    if (this.farcom.NArea.value == 'R' && !this.farcom.NVillage.value) {
      Swal.fire('warning', "Please Select Village", 'warning');
      return false;
    }

    if (this.userAadhaar == this.farcom.NAadhaar.value) {
      Swal.fire('warning', "Depositor Aadhaar No & Nominee Aadhaar No Should not be Equal.", 'warning');
      return false;
    }

    let namelist: string[] = [];
    let desilist: string[] = [];
    let moblist: string[] = [];
    let mailist: string[] = [];

    for (let i = 0; i < this.fc.length; i++) {
      namelist.push(this.fc.value[i].CName);
      desilist.push(this.fc.value[i].CDesignation);
      moblist.push(this.fc.value[i].CMobile);
      mailist.push(this.fc.value[i].CEmail);
    }

    const req = new InputRequest();
    req.INPUT_01 = this.status_userbtn == 'Existinguser' ? this.RegisterId : this.reg.REGCODE.value;
    req.INPUT_02 = namelist.join(',');
    req.INPUT_03 = desilist.join(',');
    req.INPUT_04 = moblist.join(',');
    req.INPUT_05 = mailist.join(',');

    req.INPUT_06 = this.farcom.NName.value;
    req.INPUT_07 = this.farcom.NAadhaar.value;
    req.INPUT_08 = this.farcom.NRelation.value;
    req.INPUT_09 = this.farcom.NMobile.value;
    req.INPUT_10 = this.farcom.NState.value;
    req.INPUT_11 = this.farcom.NDistrict.value;
    req.INPUT_12 = this.farcom.NMandal.value;
    req.INPUT_13 = this.farcom.NVillage.value;
    req.INPUT_14 = this.farcom.NHNO.value;
    req.INPUT_15 = this.farcom.NArea.value;
    req.INPUT_16 = this.farcom.NStrName.value;
    req.INPUT_17 = this.farcom.NLandmark.value;
    req.INPUT_18 = this.farcom.NPincode.value;
    req.INPUT_30 = "IN";
    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SaveFarCommuDetails").subscribe((data) => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Communication Details Saved Successfully !!!", 'success');
          //this.TestMail("gopalakrishna.codetree@gmail.com","APSWC - Depositor Registration with APSWC","Dear "+this.RegForm.controls.RegName.value+", You are registered as a depositor at APSWC with Depositor ID:"+123+".Regards APSWC");
          //this.TestMail("sandeepr.codetree@gmail.com","APSWC - Depositor Registration with APSWC","Dear "+this.RegForm.controls.RegName.value+", You are registered as a depositor at APSWC with Depositor ID:"+123+".Regards APSWC");
          //this.TestMail("sandeepr.codetree@gmail.com","APSWC - Depositor Registration with APSWC","Dear "+this.Username+", You have register a depositor "+this.RegForm.controls.RegName.value+"at APSWC with the  Depositor ID:"+123+".Regards APSWC");

          this.Userclick('Reset');
          //this.AddSpaceReservation();
          // this.loadComiditydetails();
          // this.LoadInvoiceMode();
          // this.loadContractlist();
          // this.loadquantity();
          // this.currtab = "Resrv";
          // this.clickactn = 'Existinguser';
          // $("#account").addClass("active");
          // $("#doctab").addClass("active");
          // $("#commtab").addClass("active");
          // $("#account").removeClass("current");
          // $("#doctab").removeClass("current");
          // $("#commtab").removeClass("current");

          // $("#Resevtab").addClass("current");

          //this.router.navigate(['/Registration'])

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

  LoadDocuList() {
    this.showloader = true;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.RUserType }
    this.service.postData(obj, "GetReqDocByReg").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.doculist = data.Details;
        this.FillDocDetails(this.doculist);

      }

    },
      error => console.log(error));

  }

  LoadExistDocuList(ftype) {

    this.showloader = true;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.RUserType }
    this.service.postData(obj, "GetReqDocByReg").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.doculist = data.Details;
        let fardoclist = [];

        if (this.doculist.length > 0) {
          if (ftype == "1") {
            fardoclist = this.doculist.filter(doc => doc.iteM_ID != '4')
            this.FillDocDetails(fardoclist);
          }
          else if (ftype == "2") {
            fardoclist = this.doculist.filter(doc => doc.iteM_ID != '5')
            this.FillDocDetails(fardoclist);
          }
        }


      }

    },
      error => console.log(error));

  }

  FillDocDetails(docdata: any) {
    for (let i = 0; i < docdata.length; i++) {
      if (i != 0) {
        this.d.push(this.formBuilder.group({
          DocID: ['', Validators.required],
          DocName: ['', Validators.required],
          DocType: ['', Validators.required],
          DocPath: ['', Validators.required],
          RegDoc: [''],
          progress: [0],
          message: [''],
        }));
      }

      this.d.controls[i].patchValue({
        DocID: docdata[i].iteM_ID,
        DocName: docdata[i].iteM_NAME
      });

    }
  }

  uploadFile(event, index: number) {
    if (event.target.files && event.target.files[0]) {
      let indx: number = index;
      this.d.controls[indx].patchValue({ progress: 0, message: '', DocType: '' });
      let filetype = event.target.files[0].type;
      let filesize = event.target.files[0].size;
      let doctype = "";
      if (event.target.files.length === 0) {
        return false;
      }
      if (filetype != 'application/pdf' && filetype != 'application/PDF' && filetype != 'image/jpeg' && filetype != 'image/png') {
        Swal.fire('info', 'Please upload jpeg,jpg,png,pdf files only', 'info');
        return false;
      }

      if (filetype != 'image/jpeg' || filetype != 'image/png')
        doctype = 'IMAGE';
      else
        doctype = 'PDF';

      if (filesize > 2615705) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        return false;
      }

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('regid', this.reg.REGCODE.value);
      formData.append('category', this.d.value[indx].DocName);
      formData.append('pagename', "General Booking Registration");

      this.service.UploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            doctype = '';
            this.d.controls[indx].patchValue({ progress: 0 });
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
            if (event.type === HttpEventType.UploadProgress)
              this.d.controls[indx].patchValue({ progress: Math.round(100 * event.loaded / event.total) });
            else if (event.type === HttpEventType.Response) {
              this.d.controls[indx].patchValue({ message: 'Upload success.' });
              this.d.controls[indx].patchValue({ DocType: doctype });
              this.uploadFinished(event.body, indx);
            }
          }
        });
    }
  }

  public createImgPath = (serverPath: string) => {
    return `${this.service.filebaseUrl.replace("api/FilesUpload", "")}${serverPath}`;
  }

  public uploadFinished = (event, indx) => {
    //alert(event.dbPath);
    this.d.controls[indx].patchValue({ DocPath: event.fullPath });
    //this.response = event.dbPath;
    //alert(this.response.dbPath)
  }

  LoadStates() {
    this.service.getData("GetStates").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.states = data.Details;
      }

    },
      error => console.log(error));
  }

  PincodeDetails(type: string) {
    this.Pincodedata = [];
    let typevlaue: string = type;
    let pin = typevlaue == "reg" ? this.reg.NPincode.value : typevlaue == "govtreg" ? this.govtreg.NPincode.value : typevlaue == "farreg" ? this.farreg.NPincode.value : typevlaue == "farcom" ? this.farcom.NPincode.value : this.indreg.NPincode.value;

    if (pin.length == "6") {

      this.districts = [];
      this.urlist = [];
      this.nmandals = [];
      if (typevlaue == 'reg') {

        this.reg.NDistrict.setValue(null);
        this.reg.NArea.setValue(null);
        this.reg.NMandal.setValue(null);

      }
      else if (typevlaue == 'govtreg') {

        this.govtreg.NDistrict.setValue(null);
        this.govtreg.NArea.setValue(null);
        this.govtreg.NMandal.setValue(null);


      }
      else if (typevlaue == 'farreg') {

        this.farreg.NDistrict.setValue(null);
        this.farreg.NArea.setValue(null);
        this.farreg.NMandal.setValue(null);


      }
      else if (typevlaue == 'indreg') {

        this.indreg.NDistrict.setValue(null);
        this.indreg.NArea.setValue(null);
        this.indreg.NMandal.setValue(null);


      }
      else if (typevlaue == 'farcom') {

        this.farcom.NDistrict.setValue(null);
        this.farcom.NArea.setValue(null);
        this.farcom.NMandal.setValue(null);


      }
      this.showloader = true;
      const req = new InputRequest();
      req.INPUT_01 = pin;
      this.service.postData(req, "GetPincodeDetails").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.Pincodedata = data.Details;

          if (data.Details.length == 1) {
            if (typevlaue == 'reg') {
              this.districts = [{ districT_CODE: data.Details[0].districT_CODE, districT_NAME_ENG: data.Details[0].districT_NAME }];
              this.urlist = data.Details;
              this.nmandals = data.Details;
              this.reg.NDistrict.setValue(data.Details[0].districT_CODE);
              this.reg.NArea.setValue(data.Details[0].id);
              this.reg.NMandal.setValue(data.Details[0].mmC_CODE);
              this.MandalChange(typevlaue);
            }
            else if (typevlaue == 'govtreg') {
              this.districts = [{ districT_CODE: data.Details[0].districT_CODE, districT_NAME_ENG: data.Details[0].districT_NAME }];
              this.urlist = data.Details;
              this.nmandals = data.Details;
              this.govtreg.NDistrict.setValue(data.Details[0].districT_CODE);
              this.govtreg.NArea.setValue(data.Details[0].id);
              this.govtreg.NMandal.setValue(data.Details[0].mmC_CODE);
              this.MandalChange(typevlaue);

            }
            else if (typevlaue == 'farreg') {
              this.districts = [{ districT_CODE: data.Details[0].districT_CODE, districT_NAME_ENG: data.Details[0].districT_NAME }];
              this.urlist = data.Details;
              this.nmandals = data.Details;
              this.farreg.NDistrict.setValue(data.Details[0].districT_CODE);
              this.farreg.NArea.setValue(data.Details[0].id);
              this.farreg.NMandal.setValue(data.Details[0].mmC_CODE);
              this.MandalChange(typevlaue);

            }

            else if (typevlaue == 'indreg') {
              this.districts = [{ districT_CODE: data.Details[0].districT_CODE, districT_NAME_ENG: data.Details[0].districT_NAME }];
              this.urlist = data.Details;
              this.nmandals = data.Details;
              this.indreg.NDistrict.setValue(data.Details[0].districT_CODE);
              this.indreg.NArea.setValue(data.Details[0].id);
              this.indreg.NMandal.setValue(data.Details[0].mmC_CODE);
              this.MandalChange(typevlaue);

            }

            else if (typevlaue == 'farcom') {
              this.districts = [{ districT_CODE: data.Details[0].districT_CODE, districT_NAME_ENG: data.Details[0].districT_NAME }];
              this.urlist = data.Details;
              this.nmandals = data.Details;
              this.farcom.NDistrict.setValue(data.Details[0].districT_CODE);
              this.farcom.NArea.setValue(data.Details[0].id);
              this.farcom.NMandal.setValue(data.Details[0].mmC_CODE);
              this.NMandalChange(typevlaue);

            }



          }
          else {
            const distinctThings = data.Details.filter(
              (thing, i, arr) => arr.findIndex(t => t.districT_CODE === thing.districT_CODE) === i
            );
            for (let i = 0; i < distinctThings.length; i++) {
              distinctThings[i].districT_NAME_ENG = distinctThings[i]['districT_NAME'];
              delete distinctThings[i].districT_NAME;
            }
            if (typevlaue == 'reg') {
              this.districts = distinctThings;
              this.urlist = data.Details;
            }
            else if (typevlaue == 'govtreg') {
              this.districts = distinctThings;
              this.urlist = data.Details;

            }
            else if (typevlaue == 'farreg') {
              this.districts = distinctThings;
              this.urlist = data.Details;

            }

            else if (typevlaue == 'indreg') {
              this.districts = distinctThings;
              this.urlist = data.Details;


            }
            else if (typevlaue == 'farcom') {
              this.districts = distinctThings;
              this.urlist = data.Details;


            }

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

  LoadDistricts() {
    this.service.getData("GetDistricts").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.districts = data.Details;

      }

    },
      error => console.log(error));
  }

  LoadurFlags() {
    this.service.getData("GetAreaTypes").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.urlist = data.Details;

      }

    },
      error => console.log(error));
  }

  DistrictChange(type: string) {
    this.nmandals = [];
    this.nvillages = [];
    if (this.currtab == 'FAR') {
      this.farreg.NMandal.setValue(null);
      this.farreg.NVillage.setValue(null);
      if (this.farreg.NDistrict.value && this.farreg.NArea.value) {
        this.LoadMandals(this.farreg.NDistrict.value, this.farreg.NArea.value)
      }
    }
    if (this.currtab == 'IND') {
      this.indreg.NMandal.setValue(null);
      this.indreg.NVillage.setValue(null);
      if (this.indreg.NDistrict.value && this.indreg.NArea.value) {
        this.LoadMandals(this.indreg.NDistrict.value, this.indreg.NArea.value)
      }
    }

    if (this.currtab == 'Govt') {
      this.govtreg.NMandal.setValue(null);
      this.govtreg.NVillage.setValue(null);
      if (this.govtreg.NDistrict.value && this.govtreg.NArea.value) {
        this.LoadMandals(this.govtreg.NDistrict.value, this.govtreg.NArea.value)
      }
    }
    if (this.currtab == 'Newuser') {
      this.reg.NMandal.setValue(null);
      this.reg.NVillage.setValue(null);
      if (this.reg.NDistrict.value && this.reg.NArea.value) {
        this.LoadMandals(this.reg.NDistrict.value, this.reg.NArea.value)
      }
    }

  }

  NDistrictChange(type: string) {
    this.nmandals = [];
    this.nvillages = [];
    this.farcom.NMandal.setValue(null);
    this.farcom.NVillage.setValue(null);
    if (this.farcom.NDistrict.value && this.farcom.NArea.value) {
      this.NLoadMandals(this.farcom.NDistrict.value, this.farcom.NArea.value)
    }
  }

  LoadMandals(distval: string, areaval: string) {
    if (this.Pincodedata.length == [].length) {
      this.showloader = true;
      const req = new InputRequest();
      req.INPUT_01 = areaval;
      req.INPUT_02 = distval;

      this.service.postData(req, "GetMandlas").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.nmandals = data.Details;
        }

      },
        error => console.log(error));
    }
    else {
      if (this.currtab == 'FAR')
        this.nmandals = this.Pincodedata.filter(m => m.id == this.farreg.NArea.value);
      else if (this.currtab == 'IND')
        this.nmandals = this.Pincodedata.filter(m => m.id == this.indreg.NArea.value);
      else if (this.currtab == 'Govt')
        this.nmandals = this.Pincodedata.filter(m => m.id == this.govtreg.NArea.value);
      else if (this.currtab == 'Newuser')
        this.nmandals = this.Pincodedata.filter(m => m.id == this.reg.NArea.value);


    }
  }

  NLoadMandals(distval: string, areaval: string) {
    if (this.Pincodedata.length == [].length) {
      this.showloader = true;
      const req = new InputRequest();
      req.INPUT_01 = areaval;
      req.INPUT_02 = distval;

      this.service.postData(req, "GetMandlas").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.nmandals = data.Details;
        }

      },
        error => console.log(error));
    }
    else {
      this.nmandals = this.Pincodedata.filter(m => m.id == this.farcom.NArea.value);

    }
  }

  MandalChange(type: string) {
    this.nvillages = [];
    if (this.currtab == 'Newuser') {
      this.reg.NVillage.setValue(null);
      if (this.reg.NDistrict.value && this.reg.NMandal.value) {
        this.LoadVillages(this.reg.NDistrict.value, this.reg.NMandal.value)
      }
    }
    if (this.currtab == 'FAR') {
      this.farreg.NVillage.setValue(null);
      if (this.farreg.NDistrict.value && this.farreg.NMandal.value) {
        this.LoadVillages(this.farreg.NDistrict.value, this.farreg.NMandal.value)
      }
    }
    if (this.currtab == 'IND') {
      this.indreg.NVillage.setValue(null);
      if (this.indreg.NDistrict.value && this.indreg.NMandal.value) {
        this.LoadVillages(this.indreg.NDistrict.value, this.indreg.NMandal.value)
      }
    }

    if (this.currtab == 'Govt') {
      this.govtreg.NVillage.setValue(null);
      if (this.govtreg.NDistrict.value && this.govtreg.NMandal.value) {
        this.LoadVillages(this.govtreg.NDistrict.value, this.govtreg.NMandal.value)
      }
    }
  }

  NMandalChange(type: string) {
    this.nvillages = [];
    this.farcom.NVillage.setValue(null);
    if (this.farcom.NDistrict.value && this.farcom.NMandal.value) {
      this.LoadVillages(this.farcom.NDistrict.value, this.farcom.NMandal.value)
    }
  }


  LoadVillages(distval: string, manval: string) {
    this.showloader = true;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_02": distval, "INPUT_03": manval }

    this.service.postData(obj, "GetVillages").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.nvillages = data.Details;
      }

    },
      error => console.log(error));
  }

  refid: any;
  cval: any;
  captchadiv: boolean = true;
  GenerateOTP() {
    debugger;
    this.mro = false;
    this.otpdiv = false;
    this.gb = false;
    this.bg = false;
    this.refid = "";
    this.otpsuccess = "";
    this.fieldsdiv = false;
    this.Emp_mob_isvalid = false;

    this.pauseTimeLine();

    if (this.currtab == "Newuser") {
      this.mobvalue = this.reg.RegMobile.value;
      this.cval = this.reg.recaptchaReactive.value;
    }

    else if (this.currtab == "FAR") {
      this.mobvalue = this.farreg.RegMobile.value;
      this.cval = this.farreg.recaptchaReactive.value;
    }
    else if (this.currtab == "Govt") {
      this.mobvalue = this.govtreg.RegMobileotp.value;
      this.cval = this.govtreg.recaptchaReactive.value;
    }
    else if (this.currtab == "IND") {
      this.mobvalue = this.indreg.RegMobile.value;
      this.cval = this.indreg.recaptchaReactive.value;
    }
    // if(!this.cval || this.cval.length != 6)
    // {
    //   Swal.fire('warning', "Please Enter valid Captha", 'warning'); return;
    // }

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
      Swal.fire('warning', "Please Enter Mobile Number", 'warning'); return;
    }
    if (!this.Emp_mob_isvalid) {
      Swal.fire('warning', "Please Enter Valid Mobile Number", 'warning'); return;
    }

    this.showloader = true;
    let obj: any = { "INPUT_02": this.mobvalue, "INPUT_05": this.ip, "INPUT_01": this.mobvalue, "USER_NAME": sessionStorage.getItem("logUserCode") }

    this.service.postData(obj, "GenerateOTP").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        Swal.fire('success', data.StatusMessage, 'success');
        this.otpdiv = true;
        this.refid = data.RefernceID;
        this.fieldsdiv = false;
        this.gb = false;
        this.bg = true;
        this.otpsuccess = "";

        this.mro = true;
        this.timeLeft = 120;
        this.resend1 = true;
        this.resend = true;
        this.rsenable = false;
        this.captchadiv = false;
        this.mro = true;
      }
      else {
        this.LoadCaptcha();
        Swal.fire('warning', data.StatusMessage, 'warning'); this.resend = false; this.rsenable = false; this.resend1 = false; return;
      }

    },
      error => console.log(error));
  }
  ip: any;
  getIPAddress() {

  }
  otpsuccess: any;

  VerifyOTP() {
    this.otpdiv = false;
    this.otpsuccess = "";
    this.showloader = true;
    this.fieldsdiv = false;

    let rno = getRandomInt(100000, 999999);

    let enc1 = this.EncrDecr.setOTP(rno);
    let otpval;

    if (this.currtab == "Newuser")
      otpval = this.reg.OTP.value;
    else if (this.currtab == "FAR")
      otpval = this.farreg.OTP.value;
    else if (this.currtab == "Govt")
      otpval = this.govtreg.OTP.value;
    else if (this.currtab == "IND")
      otpval = this.indreg.OTP.value;
    let obj: any = { "INPUT_03": this.refid, "INPUT_06": enc1, "INPUT_02": otpval, "INPUT_05": this.ip, "INPUT_01": this.mobvalue, "USER_NAME": sessionStorage.getItem("logUserCode") }

    this.service.postData(obj, "VerifyOTP").subscribe(data => {
      this.showloader = false;

      if (data.EncryptID == rno) {
        Swal.fire('success', data.StatusMessage, 'success');
        this.otpdiv = false;
        this.fieldsdiv = true;
        this.gb = true;
        this.bg = true;
        this.otpsuccess = "1";
        this.resend = false;
        this.timeLeft = 120;

      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.otpdiv = true;
        this.otpsuccess = "";
        this.showloader = false;
        this.fieldsdiv = false;
        return;
      }

    },

      error => console.log(error));
  }


  VerifyOTPServerSide() {
    let obj: any = { "INPUT_03": this.refid, "INPUT_02": this.reg.OTP.value, "INPUT_05": this.ip, "INPUT_01": this.reg.RegMobile.value, "USER_NAME": sessionStorage.getItem("logUserCode") }


    this.service.postDataHome(obj, "OTPVerServerV0VC").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {


      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.otpdiv = true;
        this.otpsuccess = "";
        this.showloader = false;
        this.fieldsdiv = false;
        return;
      }

    },

      error => console.log(error));

  }


  LoadRelations() {
    this.service.getData("GetRelations").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.relations = data.Details;

      }

    },
      error => console.log(error));
  }



 

  UpdateOutDetails() {
    this.issubmitted = true;



    // stop here if form is invalid
    if (this.InsForm.invalid) {
      return false;
    }

    if (this.ins.IsInsActive.value == "0" && !this.ins.InsRemarks.value) {
      Swal.fire('warning', "Remarks is Required ", 'warning');
      return false;
    }

    if (this.datef.GreaterDate(this.ins.StartDate.value, this.ins.EndDate.value)) {
      Swal.fire('warning', "End Date Shoud be greater than Start Date ", 'warning');
      return false;
    }

    // for (let i = 0; i < this.f.length; i++) {
    //   if (this.datef.GreaterDate(this.f.value[i].applicablestartdate, this.f.value[i].applicableenddate)) {
    //     Swal.fire('warning', "End Date Shoud be greater than Start Date", 'warning');
    //     return false;
    //   }   


    // }

    // let cmdgrpcodelist: string[] = [];
    //   let cmdgrplist: string[] = [];
    //   let cmdtycodelist: string[] = [];
    //   let cmdtylist: string[] = [];      
    //   let startdatelist: string[] = [];
    //   let enddatelist: string[] = [];
    //   let commdityvariety: string[] = [];
    //   let grade: string[] = [];
    //   let comdtyinsurncval: string[] = [];

    //   for (let i = 0; i < this.f.length; i++) {

    //     cmdgrpcodelist.push(this.f.value[i].commoditygroup.split(":")[0]);
    //     cmdgrplist.push(this.f.value[i].commoditygroup.split(":")[1]);
    //     cmdtycodelist.push(this.f.value[i].commodity.split(":")[1]);
    //     cmdtylist.push(this.f.value[i].commodity.split(":")[2]);
    //     startdatelist.push(this.datef.format(this.f.value[i].applicablestartdate));
    //     enddatelist.push(this.datef.format(this.f.value[i].applicableenddate));        
    //     commdityvariety.push(this.f.value[i].Variety);
    //     grade.push(this.f.value[i].Grade);
    //     comdtyinsurncval.push(this.f.value[i].Comisurancevalue);
    //   }

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.ins.INS_CODE.value;
    req.INPUT_02 = this.datef.format(this.ins.StartDate.value);
    req.INPUT_03 = this.ins.IsInsActive.value;
    req.INPUT_04 = this.ins.InsRemarks.value;
    req.INPUT_05 = this.ins.Description.value;
    req.INPUT_06 = this.ins.PremiumAmount.value;


    // req.INPUT_08 = cmdgrpcodelist.join(',');
    // //req.INPUT_09 = cmdgrplist.join(',');
    // //req.INPUT_10 = cmdtylist.join(',');
    // req.INPUT_09 = cmdtycodelist.join(',');
    // req.INPUT_10 = commdityvariety.join(',');
    // req.INPUT_11 = grade.join(',');
    // req.INPUT_12 = comdtyinsurncval.join(',');
    // req.INPUT_13 = startdatelist.join(',');
    // req.INPUT_14 = enddatelist.join(',');


    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "UpdateInsuranceDetails").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        Swal.fire('success', "Insurance Company Details Saved Successfully !!!", 'success');
        console.log(data);
        // this.LoadInsurances();
        this.editModal.hide();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }

  AddWHInsurnce() {
    this.f.push(this.formBuilder.group({

      Insuname: [null, Validators.required],
      commoditygroup: [null, Validators.required],
      commodity: [null, Validators.required],
      Variety: [null, Validators.required],
      Grade: [null, Validators.required],
      Comisurancevalue: ['', Validators.required],
      CropYear: [null, Validators.required],
      applicablestartdate: [null, Validators.required],
      applicableenddate: [null, Validators.required],


    }));



  }

  RemoveWHInsurnce(index) {
    this.f.removeAt(index);
  }


  TestMail(mail: any, subject: any, body: any) {

    const req = new InputRequest();

    // req.INPUT_02=this.EncrDecr.set(this.subf.MailID.value);
    // req.INPUT_03=this.EncrDecr.set(this.subf.Password.value);
    // req.INPUT_04=this.subf.MailDomain.value;
    // req.INPUT_05=this.subf.PortNumber.value;
    // req.INPUT_06="Test Mail Subject";
    // req.INPUT_07="Test MailBody";



    req.INPUT_02 = this.EncrDecr.set(mail);
    req.INPUT_03 = this.EncrDecr.set("123456789");
    req.INPUT_04 = "@ap.gov.in";
    req.INPUT_05 = "25";
    req.INPUT_06 = subject;//"APSWC - Depositor Registration with APSWC";
    req.INPUT_07 = body;



    this.service.postData(req, "TestMail").subscribe(data => {
      if (data.StatusCode == 100) {
        this.showloader = false;
        //Swal.fire("success", "Test Mail sent Successfully,Please click the save button to continue...", "success");

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");

      }
    });
  }


  timeLeft: number = 120;

  resend: boolean = false;
  resend1: boolean = false;
  rsenable: boolean = false;
  interval;

  pauseTimeLine() {
    clearInterval(this.interval);
  }
  startTimer() {
    this.timeLeft = 120;

    this.interval = setInterval(() => {
      if (this.timeLeft > 0) {
        this.timeLeft--;
        this.rsenable = false;
      } else {
        this.timeLeft = 0;
        this.resend = true;
        this.rsenable = true;
        this.resend1 = false;

        return;
      }
    }, 1000);
  }






insurancesfsp:any[];
  InsuranceSFSPGet() {
    this.insurancesfsp=[];
    this.showloader = true;

    const req = new InputRequest();
    req.TYPEID = "INSURANCE_SFSP_GET";
    req.DIRECTION_ID = "37";
    req.INPUT_01 = this.workLocationCode;
    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }

       if (data.StatusCode == "100") {
        this.insurancesfsp = data.Details;
 

      }
      

    },
      error => console.log(error));
  }
  DataSubmit:boolean=false;












  SubmitInsDetails1() {
    this.issubmitted = true;

    debugger
    // stop here if form is invalid
    if (this.InsForm.invalid) {
      return false;
    }



    // for (let i = 0; i < this.f.length; i++) {
    //   if (this.datef.GreaterDate(this.f.value[i].applicablestartdate, this.f.value[i].applicableenddate)) {
    //     Swal.fire('warning', "End Date Shoud be greater than Start Date", 'warning');
    //     return false;
    //   }


    // }

    let enddatelist: string[] = [];
    
    for (let i = 0; i < this.f.length; i++) {
      enddatelist.push(this.datef.format(this.f.value[i].applicableenddate));
    }
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "47";
    req.TYPEID = "111";
    req.INPUT_01 = this.datef.format(this.f.value[0].applicableenddate);
    req.INPUT_02 = this.TrxId;


    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        Swal.fire('success', "Insurance Company Details Saved Successfully !!!", 'success');
        console.log(data);
        // this.LoadInsurances();

        this.editModal.hide();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }








  insflg:boolean=false;
  uptflg:boolean=false;

  Submit()
  {
    if(this.insflg)
    {
      this.SubmitInsDetails();
    }
    else if(this.uptflg)
    {
      this.SubmitInsDetails1();
    }
    else
    {
      this.SubmitInsDetails();
    }
  }

  SubmitInsDetails() {
    this.issubmitted = true;



    debugger
    // stop here if form is invalid
    if (this.InsForm.invalid) {
      return false;
    }

    // if (this.datef.GreaterDate(this.ins.StartDate.value, this.ins.EndDate.value)) {
    //   Swal.fire('warning', "End Date Shoud be greater than Start Date ", 'warning');
    //   return false;
    // }


    // if (this.Warehousevalue.length===[].length) {
    //   this.facilitydiv = false;
    //   return false;
    // }


    for (let i = 0; i < this.f.length; i++) {
      if (this.datef.GreaterDate(this.f.value[i].applicablestartdate, this.f.value[i].applicableenddate)) {
        Swal.fire('warning', "End Date Shoud be greater than Start Date", 'warning');
        return false;
      }


    }

    let cmdgrpcodelist: string[] = [];
    let inslist: string[] = [];
    let cmdgrplist: string[] = [];
    let cmdtycodelist: string[] = [];
    let cmdtylist: string[] = [];
    let startdatelist: string[] = [];
    let enddatelist: string[] = [];
    let commdityvariety: string[] = [];
    let grade: string[] = [];
    let comdtyinsurncval: string[] = [];

    let comdtycropyearlist: string[] = [];
    let inslistpno: string[] = [];
    

    for (let i = 0; i < this.f.length; i++) {
      inslist.push(this.f.value[i].Insuname.split(":")[0]);
      inslistpno.push(this.f.value[i].Insuname.split(":")[1]);
      cmdgrpcodelist.push(this.f.value[i].commoditygroup.split(":")[0]);
      cmdgrplist.push(this.f.value[i].commoditygroup.split(":")[1]);
      cmdtycodelist.push(this.f.value[i].commodity.split(":")[1]);
      cmdtylist.push(this.f.value[i].commodity.split(":")[2]);
      startdatelist.push(this.datef.format(this.f.value[i].applicablestartdate));
      enddatelist.push(this.datef.format(this.f.value[i].applicableenddate));
      commdityvariety.push(this.f.value[i].Variety);
      grade.push(this.f.value[i].Grade);
      comdtyinsurncval.push(this.f.value[i].Comisurancevalue);
      comdtycropyearlist.push(this.f.value[i].CropYear);
    }

    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "103";
    if (!this.DepositorID) {
      Swal.fire('success', "Insurance Company Details Saving Failed", 'success'); return;
    }
    req.INPUT_01 = inslist.join(',');
    req.INPUT_02 = this.DepositorID;
    req.INPUT_03 = cmdgrpcodelist.join(',');
    req.INPUT_04 = cmdtycodelist.join(',');
    req.INPUT_05 = commdityvariety.join(',');
    req.INPUT_06 = grade.join(',');
    req.INPUT_07 = comdtyinsurncval.join(',');
    req.INPUT_08 = startdatelist.join(',');
    req.INPUT_09 = enddatelist.join(',');
    req.INPUT_10 = comdtycropyearlist.join(',');
    req.INPUT_11 = inslistpno.join(',');


    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "DepositorInsurance").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        Swal.fire('success', "Insurance Company Details Saved Successfully !!!", 'success');
        console.log(data);
        // this.LoadInsurances();

        this.editModal.hide();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
    this.insflg = false;
    
  }
  @ViewChild('table1') table1: ElementRef;
  generateHTMLTableWithHighlight1(): string {
    const table = this.table1.nativeElement;
    const rows = table.getElementsByTagName('tr');

    for (let i = 0; i < rows.length; i++) {
      const cells = rows[i].getElementsByTagName('td');
      const cellsh = rows[i].getElementsByTagName('th');
      for (let j = 0; j < cells.length; j++) {
        //cells[j].style.backgroundColor = 'grey';
        cells[j].style.border = '1px solid black';// Change color as per preference
        if (j != 0) {
          cells[j].style.textAlign = 'left';
        }
      }
      for (let j = 0; j < cellsh.length; j++) {
        cellsh[j].style.backgroundColor = '#808080';
        cellsh[j].style.color = 'white';
        cellsh[j].style.border = '1px solid black';// Change color as per preference
      }
    }

    return table.outerHTML;
  }
  ExportDataAsExcel1(): void {
      const htmlTable = this.generateHTMLTableWithHighlight1();
      const blob = new Blob([htmlTable], { type: 'application/vnd.ms-excel' });
      const url = URL.createObjectURL(blob);
  
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Depositor_Details.xls';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      window.location.href = this.service.sidemenuurl + '/GeneralBooking';
  }

}
