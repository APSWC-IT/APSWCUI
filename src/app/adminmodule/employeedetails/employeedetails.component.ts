import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';

import { MustMatch } from 'src/app/custome-directives/must-match.validator';
import Swal from 'sweetalert2';

import { AadharValidateService } from 'src/app/Services/aadhar-validate.service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { NgbDatepickerConfig } from '@ng-bootstrap/ng-bootstrap';
import { AgGridAngular } from 'ag-grid-angular';
import { HttpEventType } from '@angular/common/http';
 
import { DomSanitizer } from '@angular/platform-browser';
import { DigiServices } from 'src/app/Services/Digilocker.services';
import * as shajs from 'sha.js';
import { EmployeeAnnualPropertie } from 'src/app/Interfaces/user';
import { srempdetailsRendererComponent } from 'src/app/custome-directives/srempdetails-renderer.component';

@Component({
  selector: 'app-employeedetails',
  templateUrl: './employeedetails.component.html',
  styleUrls: ['./employeedetails.component.css'],

})
export class EmployeedetailsComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  logUserSectionID: string = sessionStorage.getItem("logUserSectionID");
  @ViewChild('editModal') public editModal: ModalDirective;
  @ViewChild('viewModal') public viewModal: ModalDirective;
  @ViewChild('transferEmployee') public transferEmployee: ModalDirective;
  @ViewChild('historySection') public historySection: ModalDirective;
  @ViewChild('historyAllSection') public historyAllSection: ModalDirective;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('previewModal') public previewModal: ModalDirective;
  @ViewChild('DetailList') public DetailList: ModalDirective;
  @ViewChild('FilesList') public FilesList: ModalDirective;
  @ViewChild('aAdharFilesList') public aAdharFilesList: ModalDirective;
  @ViewChild('InactiveModal') public InactiveModal: ModalDirective;
  @ViewChild('Employeeprofile') public Employeeprofilemodal: ModalDirective;
  
  EmployeeAnnualPropertie: EmployeeAnnualPropertie;
  isSubmit:boolean=true;
  pa:boolean=false;
  showloader: boolean = true;
  ismodal: boolean = false;
  hide:boolean=false;
  sectionshow:boolean=false;
  modeltitle: string = "Add";
  locationtypeid: string = ""; locationtypeid_old: string = "";
  empkeyword: string = "emP_NAME";
  preview: string = "";
  seldocpath: any;
  seldoctype: string = "";
  seldoccat: string = "";
  Pincodedata: any[] = [];

  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 40, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    { headerName: 'Employee Name', width: 200, field: 'emP_NAME', cellRenderer: 'actionrender' },
    { headerName: 'Employee Code', width: 100, field: 'emP_ID' },
    { headerName: 'Login Code', width: 100, field: 'emP_CODE' },
    { headerName: 'Designation', width: 180, field: 'designation' },
    { headerName: 'Warehouse Name', width: 100, field: 'worK_LOCATION' },
    { headerName: 'Region Name', width: 100, field: 'regioN_NAME' }, 
    
    { headerName: 'Employee Type', width: 200, field: 'servicE_TYPE' },
    { headerName: 'Mobile No', width: 100, field: 'mobilE_NUMBER' },


   // { headerName: 'Employee Address', width: 300, field: 'address' }, 
   // { headerName: 'Employee Email', width: 200, field: 'emaiL_ID' },
    //{ headerName: 'Employee Type', width: 150, field: 'servicE_TYPE' },
   //  { headerName: 'Action', unSortIcon: false, width: 80, hide: (this.IsPerAdd != "1"), floatingFilter: false, cellRenderer: 'buttonRenderer' },
    {
      headerName: 'Action',unSortIcon: false, width: 200, floatingFilter: false, cellRenderer: 'buttonRenderer',
      cellRendererParams: {
        btnEdit: 'SR',
        btnView: 'View',
        btnHistory: 'History',
        viewClick: this.ViewEmployee.bind(this),
        //viewClick: this.ViewEmployee.bind(this),
        //historyClick: this.HistoryEmployee.bind(this),

      },

    }
  ];

  EmployeerowData = [];

  employee: any;
  employees: any[];
  uidstatus: boolean = true;
  uid_isvalid: boolean = true;
  Emp_mob_isvalid = true;
  Emp_Emergencymob_isvalid = true;
  PanPattern = "[A-Z]{5}[0-9]{4}[A-Z]{1}";
  IFSCPattern = "^[A-Z]{4}0[A-Z0-9]{6}$";


  NgbDateStruct: any;
  public isEdit: boolean = false;
  public isAdmin: boolean = false;
  public consubmitted: boolean = false;
  public commsubmi: boolean = false;
  public worksubmi: boolean = false;
  public banksubmi: boolean = false;
  public familysubmi: boolean = false;
  public pfsubmi: boolean = false;

  public contactcomple: boolean = false;
  public commcomple: boolean = false;
  public workcomple: boolean = false;
  public bankcomple: boolean = false;
  public familycomple: boolean = false;
  public pfcomple: boolean = false;

  public hideperaadr: boolean = false;

  employeeContactForm: FormGroup;
  employeeCommuForm: FormGroup;
  employeeWorkForm: FormGroup;
  employeeBankForm: FormGroup;
  employeeFamilyForm: FormGroup;
  employeePFForm: FormGroup;
  employeetrnsferForm: FormGroup;
  EmpInactiveForm: FormGroup;

  

  employeeslist: any = [];
  emptypes: any = [];
  genders: any = [];
  sections: any = [];
  educations: any = [];
  bloodgroups: any = [];
  expyears: any = [];
  expmonths: any = [];
  nationalites: any = [];
  religions: any = [];
  communities: any = [];
  mstatus: any = [];
  desinations: any = [];

  districts: any = [];
  urlist: any = [];
  pmandals: any = [];
  pvillages: any = [];

  pemandals: any = [];
  pevillages: any = [];

  states: any = [];
  ndistricts: any = [];
  nmandals: any = [];
  nvillages: any = [];

  worklocations: any = [];
  locations: any = [];
  rmanagers: any = [];
  relations: any = [];
  rowData: any = [];
  defaultColDef: any = [];
  gridColumnApi: any = [];
  gridApi: any = [];

  vaadhaar: string;
  vempcode: string;
  vempid: string;
  vemptype: string;
  vempname: string;
  vdesignation: string;
  efname:string;
  vgender: string;
  vdob: string;
  vdoj: string;
  veducation: string;
  vbloodgrp: string;
  vemail: string;
  vmobile: string;
  vecno: string;
  vexpears: string;
  vexmonths: string;
  vnationality: string;
  vreligion: string;
  vcommunity: string;
  vmstatus: string;
  vspouname: string;
  vanaadate: string;
  vempphoto: string;
  vaadhaarphoto: string;

  vpdistrict: string;
  vpru: string;
  vpmandal: string;
  vpvillage: string;
  vphno: string;
  vpstreett: string;
  vplanmark: string;
  vppincode: string;

  vpedistrict: string;
  vperu: string;
  vpemandal: string;
  vpevillage: string;
  vpehno: string;
  vpestreett: string;
  vpelanmark: string;
  vpepincode: string;

  vnstate: string;
  vndistrict: string;
  vnru: string;
  vnmandal: string;
  vnvillage: string;
  vnhno: string;
  vnstreett: string;
  vnlanmark: string;
  vnpincode: string;

  vloctype: string;
  vlocname: string;
  vsectionname: string;
  vrmanager: string;
  vastatus: string;

  vifsccode: string;
  vaccname: string;
  vaccno: string;
  vbankname: string;
  vbranch: string;

  familylist: any = [];

  vuanno: string;
  vpfno: string;
  vpfdate: string;
  vpfoffice: string;
  vpfaccno: string;
  vpanno: string;

  frameworkComponents: any;
  public components;

  allemphistory: any = [];
  emphistory: any = [];
  progress: number = 0;
  message: string = "";


  SectionID: any;
  code: any;
  Accesstoken: any;
  FilesDD: any;
  adhFilesDD: any;
  Docpath: any;
  Authstatus: any;
  AadharAuthstatus: any;
  UploadFilesDD: any;
  IssuedDocView: boolean = true;
  AadhIssuedDocView: boolean = true;
  viewbtnname: any;
  aadhviewbtnname: any;
  uri: any;
  DigiDetails: any[];
  showDocpath: any;
  hrefdata: any;
  Details: any;
  name: any;
  dob: any;
  gender: any;


  V_identification1: string;
  V_identification2: string;
  V_Mothertongue: string;
  V_Height: string;
  V_Nativeplace: string;

  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private uidservice: AadharValidateService,
    private datef: CustomDateParserFormatter,
    private datecon: NgbDatepickerConfig,
    private sanitizer: DomSanitizer,
    private digiservice: DigiServices
  ) {
    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
    }

    if (this.logUserAdmin == "1" || this.logUserAdmin == "2")
      this.isAdmin = true;
    this.frameworkComponents = {
      buttonRenderer: srempdetailsRendererComponent,
    }

    this.defaultColDef = {
      unSortIcon: true,
      editable: false,
      sortable: true,
      //flex: 1,
      wrapText: true,
      autoHeight: true,
      minWidth: 60,
      filter: true,
      floatingFilter: true,
      resizable: true,
      suppressMenu: true,
      floatingFilterComponentParams: {
        suppressFilterButton: true,
        color: 'green',
      },
    };

    let edithtml = "";
    let viewhtml = "";
    let transfer = "";
    let inavctivehtml="";
    if (this.IsPerUpdate == "1") {
      edithtml = '<span class="dropdown-item text-center EditClick"><i class="fa fa-pencil-square-o">Edit</i></span>';
      transfer = '<span class="dropdown-item text-center TransferClick"><i class="fa fa-exchange">Employee Transfer</i></span>';
    }
    if (this.IsPerView == "1")
      viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye">View</i></span>';

    if (this.logUserSectionID == "6")
      inavctivehtml = '<span class="dropdown-item text-center InactiveClick"><i class="fa fa-ban">Inactive</i></span>';

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {
        var eSpan3 = document.createElement('div');

        eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + edithtml + transfer + viewhtml +inavctivehtml+
          '</div>';

        return eSpan3;

      },
    };


  }

  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center EditClick" || params.event.target.classList.value == "fa fa-pencil-square-o") {
        this.EditEmployee(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center TransferClick" || params.event.target.classList.value == "fa fa-exchange") {
        this.TransferEmployee(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.ViewEmployee_View(params);
      }

      if (params.event.target.classList.value == "dropdown-item text-center InactiveClick" || params.event.target.classList.value == "fa fa-ban") {
        this.InactiveEmployee(params);
      }

      
    }
    // if (params.colDef.cellRenderer == "buttonRenderer") {
    //   this.HistoryEmployee(params);
    // }
  }

  MStatusChange(event): void {
    this.contact.EmpSpouseName.setValue("");
    // this.contact.EmpADate.setValue(this.datef.format(null));
  }


  //this.datecon.maxDate = new NgbDateStruct({year:2021,month:4:day:2}) 

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //params.api.setRowData(this.EmployeerowData);
    //this.gridApi.sizeColumnsToFit();
    this.LoadEmployeeList()
  }


  uidvalidate(EmpAadhaar) {
    if (EmpAadhaar.length == 12) {
      this.mob_uid_validate(EmpAadhaar);
      this.uidstatus = this.uidservice.validate(this.employeeContactForm.controls.EmpAadhaar.value);
      // if(this.uidstatus==false)      
      // alert("Invalid Aadhar Number");    
    }
  }


  uidstatus1: boolean = true;
  uidvalidate1(EmpAadhaar, i) {

    if (EmpAadhaar.length == 12) {
      //this.fam.controls.

      this.mob_uid_validate1(EmpAadhaar, this.fam.familymembers.value[i].FmyAadhaar);
      this.uidstatus1 = this.uidservice.validate(this.fam.familymembers.value[i].FmyAadhaar);

      if (this.uidstatus1 == true) {
        this.showloader = false;
      }
      else {
        Swal.fire('info', "please enter Valid Aadhar Number", 'info');
        this.f.controls[i].patchValue({
          FmyAadhaar: null,
        });
        this.showloader = false;
        return;
      }
      //this.employeeFamilyForm.controls.FmyAadhaar.value);
    }
  }


  IsEmployeeExist(EmpAadhaar) {
    if (EmpAadhaar.length == 12) {
      //alert(EmpAadhaar);
    }
  }
  mob_uid_validate1(mobilephone, aadharno) {
    if (mobilephone.length === 10)
      this.Emp_mob_isvalid = this.uidservice.validatemob(mobilephone);
    else if (mobilephone.length === 12)
      this.uid_isvalid = this.uidservice.validatemob(aadharno);//this.employeeFamilyForm.controls.FmyAadhaar.value);
  }

  mob_uid_validate(mobilephone) {
    if (mobilephone.length === 10)
      this.Emp_mob_isvalid = this.uidservice.validatemob(mobilephone);
    else if (mobilephone.length === 12)
      this.uid_isvalid = this.uidservice.validatemob(this.employeeContactForm.controls.EmpAadhaar.value);
  }
  mob_emr_validate(mobilephone) {
    if (mobilephone.length === 10)
      this.Emp_Emergencymob_isvalid = this.uidservice.validatemob(mobilephone);
  }

  EmpNameSelect(event): void {
    this.contact.EmpName.setValue("");
  }


  ngOnInit(): void {

debugger
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }


    //this.LoadEmployeeList();

    this.LoadDistricts(); // load districts
    this.LoadurFlags(); // load areas
    this.LoadEmployeeTypes(); // load employee types
    this.LoadGenders();
    this.LoadSections();
    this.LoadDesignations();
    this.LoadEducations();
    this.LoadBloodGroups();
    this.LoadEmpExpYears();
    this.LoadEmpExpMonths();
    this.LoadNationality();
    this.LoadReligions();
    this.LoadCommunities();
    this.LoadMaritalStatus();
    this.LoadStates();
    this.LoadLocationTypes();
    this.LoadRManagers();
    this.LoadRelations();
    this.GetSubCategory();


    this.employeeContactForm = this.formBuilder.group({
      EMPCODE: [''],
      EmpAadhaar: ['', Validators.required],
      EmpId: [''],
      EmpName: ['', Validators.required],
      EmpFName: ['', Validators.required],
      EmpType: [null, Validators.required],
      EmpDesign: [null, Validators.required],
      EmpGender: [null, Validators.required],
      EmpReport: [null, Validators.required],
     
      EmpDOB: ['', Validators.required],
      EmpDOJ: ['', Validators.required],
      EmpEdu: [null, Validators.required],
      BloodGroup: [null, Validators.required],
      EmpExpYears: [null],
      EmpExpMonths: [null],
      EmpNationality: ['', Validators.required],
      EmpReligion: [null],
      EmpCommunity: [null],
      EmpMStatus: [null, Validators.required],
      EmpSpouseName: [''],
      // EmpADate: [null],
      Base64Image: [''],
      AadhaarBase64Image: [''],
      EmpEmail: [''],
      EmpMobile: ['', [Validators.required, Validators.minLength(10), Validators.pattern('[6-9]\\d{9}')]],
      EmpCMobile: [''],
      EmpAadhaarDecla: [''],
      ImagePath: [''],
      AadhaarImagePath: [''],
      SecurityDeposit: [''],
      EmpIdentification1: [''],
      EmpIdentification2: [''],
      Height: [''],
      MotherTongue: [''],
      EmpNativeplace: [''],
      IsPhyHC: [''],
      IsComp: [''],
      pnodate: [''],
      PHDoc: [''],
      EmpSCommunity: [null],
    });

    this.employeeCommuForm = this.formBuilder.group({
      PDistrict: [null, Validators.required],
      PArea: [null, Validators.required],
      PMandal: [null, Validators.required],
      PVillage: [null],
      PHNO: [''],
      PStrName: [''],
      PLandmark: [''],
      PPincode: ['', [Validators.required, Validators.minLength(6)]],

      PasPerAddr: [false],
      nativesameas: [''],
      PerAddrnotAvailable: [false],

      PEDistrict: [null, Validators.required],
      PEArea: [null, Validators.required],
      PEMandal: [null, Validators.required],
      PEVillage: [null],
      PEHNO: [''],
      PEStrName: [''],
      PELandmark: [''],
      PEPincode: ['', [Validators.required, Validators.minLength(6)]],


      NState: [null, Validators.required],
      NDistrict: [null, Validators.required],
      NArea: [null, Validators.required],
      NMandal: [null, Validators.required],
      NVillage: [null],
      NHNO: [''],
      NStrName: [''],
      NLandmark: [''],
      NPincode: ['', [Validators.required, Validators.minLength(6)]],
      Adhlstchck: ['']
    });




    this.employeetrnsferForm = this.formBuilder.group({
      EMPCODE: [''],
      EmpName_old: [''],
      WorkLocType: [null, Validators.required],
      LocationName: [null, Validators.required],
      SectionName: [null],
      ReportManager: [null, Validators.required],
      EmpTranferDOC: [''],
      RegDoc: [''],



      EmpDOJ_old: [''],
      EmpDesign: [null, Validators.required],
      EmpDesign_old: [null, Validators.required],
      EmpDesignID_old: [null, Validators.required],
      WorkLocTypeID_old: [null, Validators.required],
      WorkLocType_old: [null, Validators.required],
      Locationid_old: [null, Validators.required],
      LocationName_old: [null, Validators.required],
      SectionName_old: [null],
      ReportManager_old: [null, Validators.required],
      IsEmpActive_old: ['1'],
      EmpRemarks_old: [''],
      Relievedate: ['', Validators.required],
      ReportingDate: ['', Validators.required]
    });



    this.employeeBankForm = this.formBuilder.group({
      AccLength: [],
      AccountHName: ['', Validators.required],
      AccountNumber: ['', Validators.required],
      ConfirmAccountNumber: ['', Validators.required],
      IFSCCode: ['', [Validators.required, Validators.minLength(11), Validators.pattern(this.IFSCPattern)]],
      BankName: ['', Validators.required],
      BranchName: ['', Validators.required],

    }
      , {
        validator: MustMatch('AccountNumber', 'ConfirmAccountNumber')
      }
    );

    this.employeeFamilyForm = this.formBuilder.group({
      //FamilyCount:['0'],
      familymembers: new FormArray([
        this.formBuilder.group({
          fname: ['', Validators.required],
          fdob: ['', Validators.required],
          frelation: [null, Validators.required],
          isnominee: [''],
          FmyAadhaar: ['', Validators.required]
        })
      ])
    });

    this.employeeWorkForm = this.formBuilder.group({
      worklocationarray: new FormArray([
        this.formBuilder.group({
          WorkLocType: [null, Validators.required],
          LocationName: [null, Validators.required],
          SectionName: [null],
          ReportManager: [null, Validators.required],
          IsEmpActive: ['1'],
          EmpRemarks: [''],
          Empshowinwebpage: [''],
          WorkDesign:[null, Validators.required],
          Desitype:[null, Validators.required],
        })
      ])
    });

    this.employeePFForm = this.formBuilder.group({
      UANNo: [''],
      PFNo: [''],
      PFData: [''],
      PFOffice: [''],
      PFAccNo: [''],
      PANNo: ['', [Validators.required, Validators.minLength(10),
      Validators.pattern(this.PanPattern)]]
    });
    this.EmpInactiveForm= this.formBuilder.group({
      Reason:[null, Validators.required],
      inadate:[null, Validators.required],
      Remarks:[null, Validators.required],
     
     
    });

    if( sessionStorage.getItem("logUserSectionID") == "6")
    {
      this.pa=true;
    }
    else
    this.pa=false;
  }

  get contact() { return this.employeeContactForm.controls; }
  get commu() { return this.employeeCommuForm.controls; }
  get work() { return this.employeeWorkForm.controls; }
  get transfer() { return this.employeetrnsferForm.controls; }
  get bank() { return this.employeeBankForm.controls; }
  get fam() { return this.employeeFamilyForm.controls; }
  get pf() { return this.employeePFForm.controls; }
  get empina() { return this.EmpInactiveForm.controls; }
  
  get f() { return this.fam.familymembers as FormArray; }

  get fwork() { return this.work.worklocationarray as FormArray; }

  CloseEditModal() {
    this.editModal.hide();
    this.LoadEmployeeList();
  }


  CloseTransModal() {
    this.transferEmployee.hide();
    this.LoadEmployeeList();
  }

  CloseViewModal() {
    this.viewModal.hide();
    this.LoadEmployeeList();
  }

  AddEmployee() {
    this.resetallforms();

    this.uid_isvalid = true;
    this.uidstatus = true;
    this.Authstatus = "";
    this.AadharAuthstatus = "";
    this.modeltitle = "Add";
    this.showloader = true;
    this.isEdit = false;
    this.contact.EMPCODE.setValue("");
    //this.work.IsEmpActive.setValue("1");

    this.f.push(this.formBuilder.group({
      fname: ['', Validators.required],
      fdob: ['', Validators.required],
      frelation: [null, Validators.required],
      isnominee: [''],
      FmyAadhaar: ['', Validators.required]
    }));
    // this.fwork.push(this.formBuilder.group({
    //   WorkLocType: [null, Validators.required],
    //   LocationName: [null, Validators.required],
    //   SectionName: [null],
    //   ReportManager: [null, Validators.required],
    //   IsEmpActive: ['1'],
    //   EmpRemarks: [''],
    //   Empshowinwebpage: ['']
    // }));
    this.AddWorklocation();

    this.showloader = false;
    this.editModal.show();
  }

  EditEmployee(row) {
    const data = row.data;
    this.resetallforms();
    this.modeltitle = "Edit";
    this.showloader = true;
    this.isEdit = true;
    this.uid_isvalid = true;
    this.uidstatus = true;
    this.Authstatus == "";
    this.AadharAuthstatus = "";
    this.contact.EMPCODE.setValue(data.emP_CODE);
    this.contact.EmpAadhaar.setValue(data.emP_UID);
    this.contact.EmpName.setValue(data.emP_NAME);
    this.GetEmployeeDetails(data.emP_CODE, 'edit');
    this.GetEmpFamilyDetails(data.emP_CODE, 'edit');
    this.GetEmpWorkLocationDetails(data.emP_CODE, 'edit');

    this.showloader = false;
    this.editModal.show();

  }

  ViewEmployee_View(row) {
    const data = row.data;
    this.vaadhaar = data.uiD_MASK;
    this.vempcode = data.emP_CODE;
    this.vempid = data.emP_ID;
    this.GetEmployeeDetails(data.emP_CODE, 'view');
    this.GetEmpFamilyDetails(data.emP_CODE, 'view');
    this.GetEmpWorkLocationDetailsview(data.emP_CODE);
    this.viewModal.show();
    
  }

  InactiveEmployee(row) {
    this.EmpInactiveForm.reset();
    const data = row.data;
    this.vaadhaar = data.uiD_MASK;
    this.vempcode = data.emP_CODE;
    this.vempid = data.emP_ID;
    this.GetEmployeeDetails(data.emP_CODE, 'view');
    // this.GetEmpFamilyDetails(data.emP_CODE, 'view');
    // this.GetEmpWorkLocationDetailsview(data.emP_CODE);
    this.getInactiveReasonlist();
    this.InactiveModal.show();
    console.log(data);
  }

  HistoryAllEmployees(): void {
    this.showloader = true;

    const req = new InputRequest();
    req.INPUT_02 = "EMPLOYEES";


    this.service.postData(req, "GetEmployeeHistory").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        console.log(data);
        this.allemphistory = data.Details;
        for (let i = 0; i < this.allemphistory.length; i++) {
          let colname = this.allemphistory[i].columN_NAME;
          let oldvalue = this.allemphistory[i].olD_VALUE;
          let newvalue = this.allemphistory[i].neW_VALUE;
          if (colname == "EMP_PHOTO" && oldvalue) {
            this.decryptHistoryFile(oldvalue, i, 'oldvalue');
          }
          if (colname == "EMP_PHOTO" && newvalue) {
            // this.allemphistory[i].neW_VALUE = this.service.getBase64(newvalue);
            // console.log(this.allemphistory[i].neW_VALUE);
            this.decryptHistoryFile(newvalue, i, 'newvalue');
          }
        }
        this.historyAllSection.show();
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
      this.allemphistory[indx].olD_VALUE = "";
    else
      this.allemphistory[indx].neW_VALUE = "";

    if (filepath) {
      this.service.decryptFile(filepath, "DecryptFile")
        .subscribe(data => {

          if (coltype == 'oldvalue')
            this.allemphistory[indx].olD_VALUE = data.docBase64;
          else
            this.allemphistory[indx].neW_VALUE = data.docBase64;
        })
    }
  };




  HistoryEmployee(row): void {
    this.showloader = true;
    const data = row.data;
    const req = new InputRequest();
    req.INPUT_01 = data.emP_CODE;

    this.service.postData(req, "GetEmployeeHistory").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.emphistory = data.Details;
        for (let i = 0; i < this.emphistory.length; i++) {
          let colname = this.emphistory[i].columN_NAME;
          let oldvalue = this.emphistory[i].olD_VALUE;
          let newvalue = this.emphistory[i].neW_VALUE;
          if (colname == "EMP_PHOTO" && oldvalue) {
            this.decryptempHistoryFile(oldvalue, i, 'oldvalue');
          }
          if (colname == "EMP_PHOTO" && newvalue) {
            this.decryptempHistoryFile(newvalue, i, 'newvalue');
          }
        }
        this.historySection.show();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }

  decryptempHistoryFile(filepath, i, ftype) {
    const coltype: string = ftype;
    const indx = i;
    if (coltype == 'oldvalue')
      this.emphistory[indx].olD_VALUE = "";
    else
      this.emphistory[indx].neW_VALUE = "";

    if (filepath) {
      this.service.decryptFile(filepath, "DecryptFile")
        .subscribe(data => {

          if (coltype == 'oldvalue')
            this.emphistory[indx].olD_VALUE = data.docBase64;
          else
            this.emphistory[indx].neW_VALUE = data.docBase64;
        })
    }
  };


  GetEmployeeDetails(emP_CODE: string, ptype: string) {
    const rtype: string = ptype;
    const req = new InputRequest();
    req.INPUT_01 = emP_CODE;
    // var data = { 'INPUT_01': this.f.EmpAadhaar.value };
    this.service.postData(req, "GetEmployeeDetails").subscribe(data => {


      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        const empdata = data.Details[0];
        if (empdata) {
          if (rtype == 'edit')
          {
            this.FillEditEmployeeDetails(empdata);
          //  this.FillEmpWorkLocation(empdata);
          }
          else if (rtype == 'view')
            this.FillViewEmployeeDetails(empdata);
          else if (rtype == 'Emptransfer')
            this.FillEmployeeTransferDetails(empdata);
        }

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));


  }

  GetEmpFamilyDetails(emP_CODE: string, ptype: string) {
    const rtype: string = ptype;
    const req = new InputRequest();
    req.INPUT_01 = emP_CODE;
    // var data = { 'INPUT_01': this.f.EmpAadhaar.value };
    this.service.postData(req, "GetEmpFamilyDetails").subscribe(data => {


      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        const empdata = data.Details;
        if (rtype == 'edit') {
          if (empdata.length > 0)
            this.FillEmpFamilyDetails(empdata);
          else {
            this.f.push(this.formBuilder.group({
              fname: ['', Validators.required],
              fdob: ['', Validators.required],
              frelation: [null, Validators.required],
              isnominee: [''],
              FmyAadhaar: ['', Validators.required]
            }));
          }
        }
        else if (rtype == 'view') {
          this.familylist = empdata;
          console.log(this.familylist);
        }

      }
      else {
        this.f.push(this.formBuilder.group({
          fname: ['', Validators.required],
          fdob: ['', Validators.required],
          frelation: [null, Validators.required],
          isnominee: [''],
          FmyAadhaar: ['', Validators.required]
        }));
        //Swal.fire('warning', data.StatusMessage, 'warning');
      }


    },
      error => console.log(error));


  }
  GetEmpWorkLocationDetails(emP_CODE: string, ptype: string) {
    const rtype: string = ptype;
    const req = new InputRequest();
    req.INPUT_01 = emP_CODE;
    // var data = { 'INPUT_01': this.f.EmpAadhaar.value };
    this.service.postDataHome(req, "GetMultiplelocation").subscribe(data => {


      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        const empdata = data.Details;
        if (rtype == 'edit') {
          if (empdata.length > 0)
            this.FillEmpWorkLocation(empdata);
          else {
          
    this.fwork.push(this.formBuilder.group({
      WorkLocType: [null, Validators.required],
      LocationName: [null, Validators.required],
      SectionName: [null],
      ReportManager: [null, Validators.required],
      IsEmpActive: ['1'],
      EmpRemarks: [''],
      Empshowinwebpage: [''],
      WorkDesign:[null, Validators.required],
      Desitype:[null, Validators.required],
    }));
          }
        }
        else if (rtype == 'view') {
          this.familylist = empdata;
          console.log(this.familylist);
        }

      }
      else {
       
    this.fwork.push(this.formBuilder.group({
      WorkLocType: [null, Validators.required],
      LocationName: [null, Validators.required],
      SectionName: [null],
      ReportManager: [null, Validators.required],
      IsEmpActive: ['1'],
      EmpRemarks: [''],
      Empshowinwebpage: [''],
      WorkDesign:[null, Validators.required],
      Desitype:[null, Validators.required],
    }));
        //Swal.fire('warning', data.StatusMessage, 'warning');
      }


    },
      error => console.log(error));


  }
  phC(val)
  {
    

  }
  

  FillEditEmployeeDetails(empdata: any) {
    this.contact.EmpId.setValue(empdata.emP_ID);
    this.contact.EmpType.setValue(empdata.category);
    this.contact.EmpDesign.setValue(empdata.designatioN_ID);
    this.contact.EmpGender.setValue(empdata.gender);
    this.contact.EmpReport.setValue(empdata.reportinG_OFFICER);
    this.contact.EmpFName.setValue(empdata.fatheR_NAME); 

    this.contact.IsPhyHC.setValue(empdata.iS_PHYSICAL_HANDICAP);
    this.contact.IsComp.setValue(empdata.compassionatE__APT);
    this.contact.pnodate.setValue(empdata.compassionatE_PRCD_NO);
    
    


    this.GetSubCategory();
    this.contact.EmpSCommunity.setValue(empdata.suB_CATEGORY?.toString());

    this.IsPhyHC=empdata.iS_PHYSICAL_HANDICAP;
    if(empdata.iS_PHYSICAL_HANDICAP == "1")
    {
      this.contact.IsPhyHC.setValue('1'); 
      this.preview_PhyHCdoc=empdata.iS_PHYSICAL_HANDICAP_DOC;
      this.doc_change=true;
    }
    else
    {
      this.contact.IsPhyHC.setValue('0'); 
      this.preview_PhyHCdoc="";
      this.doc_change=false;

    }
    this.contact.EmpDOB.setValue(this.datef.parse((empdata.dob ? empdata.dob : "").replace("T00:00:00", "")))
    this.contact.EmpDOJ.setValue(this.datef.parse((empdata.joininG_DATE ? empdata.joininG_DATE : "").replace("T00:00:00", "")))
    this.contact.EmpEdu.setValue(empdata.educatioN_ID)
    this.contact.BloodGroup.setValue(empdata.blooD_GROUP)
    this.contact.EmpEmail.setValue(empdata.emaiL_ID)
    this.contact.EmpMobile.setValue(empdata.mobilE_NUMBER)
    this.contact.EmpCMobile.setValue(empdata.emergencY_CONTACT_NO)
    this.contact.EmpExpYears.setValue(empdata.experiancE_YEARS)
    this.contact.EmpExpMonths.setValue(empdata.experiancE_MONTH)
    this.contact.EmpNationality.setValue(empdata.nationality)
    this.contact.EmpReligion.setValue(empdata.religioN_ID)
    this.contact.EmpCommunity.setValue(empdata.community?.toString())
    this.contact.EmpMStatus.setValue(empdata.martiaL_STATUS_ID)
    this.contact.Base64Image.setValue(empdata.emP_PHOTO)
    this.contact.EmpSpouseName.setValue(empdata.spousE_NAME)
    //this.contact.EmpADate.setValue(this.datef.parse((empdata.anniversarY_DATE ? empdata.anniversarY_DATE : "").replace("T00:00:00", "")))

    this.contact.SecurityDeposit.setValue(empdata.securitY_DEPOSIT);
    this.contact.EmpIdentification1.setValue(empdata.marK_IDENTIFICATION1);
    this.contact.EmpIdentification2.setValue(empdata.marK_IDENTIFICATION2);
    this.contact.Height.setValue(empdata.height)
    this.contact.MotherTongue.setValue(empdata.motheR_TONGUE)
    this.contact.EmpNativeplace.setValue(empdata.emP_NATIVE_PLACE)


    this.commu.PDistrict.setValue(empdata.preS_DISTRICT_CODE)
    this.commu.PArea.setValue(empdata.preS_RURAL_URBAN)
    this.commu.PEDistrict.setValue(empdata.perM_DISTRICT_CODE)
    this.commu.PEArea.setValue(empdata.perM_RURAL_URBAN)
    this.commu.NState.setValue(empdata.nativE_STATE_CODE)
    this.commu.NDistrict.setValue(empdata.nativE_DISTRICT_CODE)
    this.commu.NArea.setValue(empdata.nativE_RURAL_URBAN)

    this.commu.nativesameas.setValue("");

    this.DistrictChange('P');
    this.DistrictChange('PE');
    this.DistrictChange('N');


    this.commu.PMandal.setValue(empdata.preS_MMC_CODE);
    this.commu.PEMandal.setValue(empdata.perM_MMC_CODE);
    this.commu.NMandal.setValue(empdata.nativE_MMC_CODE);

    this.MandalChange('P');
    this.MandalChange('PE');
    this.MandalChange('N');

    this.commu.PVillage.setValue(empdata.preS_WARD_VILLAGE_CODE);
    this.commu.PEVillage.setValue(empdata.perM_WARD_VILLAGE_CODE);
    this.commu.NVillage.setValue(empdata.nativE_WARD_VILLAGE_CODE);

    this.commu.PHNO.setValue(empdata.preS_HOUSE_NO)
    this.commu.PStrName.setValue(empdata.preS_STREET_NAME)
    this.commu.PLandmark.setValue(empdata.preS_LAND_MARK)
    this.commu.PPincode.setValue((empdata.preS_PINCODE?.toString()))
    this.commu.PasPerAddr.setValue(empdata.iS_PRES_PERM_SAME == 1 ? true : false)

    this.commu.PEHNO.setValue(empdata.perM_HOUSE_NO)
    this.commu.PEStrName.setValue(empdata.perM_STREET_NAME)
    this.commu.PELandmark.setValue(empdata.perM_LAND_MARK)
    this.commu.PEPincode.setValue((empdata.perM_PINCODE))

    this.commu.NHNO.setValue(empdata.nativE_HOUSE_NO)
    this.commu.NStrName.setValue(empdata.nativE_STREET_NAME)
    this.commu.NLandmark.setValue(empdata.nativE_LAND_MARK)
    this.commu.NPincode.setValue((empdata.nativE_PINCODE))



    // if (empdata.worK_LOCATION_TYPE_ID)
    //   this.work.WorkLocType.setValue(empdata.worK_LOCATION_TYPE_ID + ":" + empdata.worK_LOCATION_TYPE)
    // this.LocationChange();
    // if (empdata.worK_LOCATION_CODE)
    //   this.work.LocationName.setValue(empdata.worK_LOCATION_CODE + ":" + empdata.worK_LOCATION)
    // this.work.SectionName.setValue(empdata.section)
    // this.work.ReportManager.setValue(empdata.reportinG_OFFICER)
    // this.work.IsEmpActive.setValue(empdata.iS_ACTIVE == 'Y' ? '1' : (empdata.iS_ACTIVE == 'N' ? '0' : null))
    // this.work.EmpRemarks.setValue(empdata.remarks)
    // this.work.Empshowinwebpage.setValue(empdata.shoW_IN_WEB_PAGE== '1' ? true: (empdata.shoW_IN_WEB_PAGE == '0' ?  false:null ));





    this.bank.IFSCCode.setValue(empdata.ifsC_CODE)
    this.bank.AccountHName.setValue(empdata.accounT_HOLDER_NAME)
    this.bank.AccountNumber.setValue(empdata.accounT_NUMBER)
    this.bank.ConfirmAccountNumber.setValue(empdata.accounT_NUMBER)
    this.bank.BankName.setValue(empdata.banK_NAME)
    this.bank.BranchName.setValue(empdata.banK_BRANCH)

    this.pf.UANNo.setValue(empdata.uaN_NO)
    this.pf.PFNo.setValue(empdata.pF_NO)
    this.pf.PFData.setValue(this.datef.parse((empdata.pF_DATE ? empdata.pF_DATE : "").replace("T00:00:00", "")))
    this.pf.PFOffice.setValue(empdata.pF_OFFICE)
    this.pf.PFAccNo.setValue(empdata.pF_AC_NO)
    this.pf.PANNo.setValue(empdata.paN_NO)

  }

  FillEmpWorkLocation(empdata: any) {
  
    

    for (let i = 0; i < empdata.length; i++) {
      this.fwork.push(this.formBuilder.group({
        WorkLocType: [null, Validators.required],
        LocationName: [null, Validators.required],
        SectionName: [null],
        ReportManager: [null, Validators.required],
        IsEmpActive: ['1'],
        EmpRemarks: [''],
        Empshowinwebpage: [''],
        WorkDesign: [null, Validators.required],
        Desitype:[null, Validators.required],
      }));
      if (empdata[i].worK_LOCATION_TYPE_ID) {
        this.fwork.controls[i].patchValue({
          WorkLocType: empdata[i].worK_LOCATION_TYPE_ID + ":" + empdata[i].worK_LOCATION_TYPE,

        });
      }
      this.worklocationchange(i);
    
      if (empdata[i].worK_LOCATION_CODE) {

        this.fwork.controls[i].patchValue({

          LocationName: empdata[i].worK_LOCATION_CODE + ":" + empdata[i].worK_LOCATION,
          SectionName: empdata[i].sectioN_CODE  + ":" + empdata[i].section,
          ReportManager: empdata[i].reportinG_OFFICER,
          IsEmpActive: empdata[i].iS_ACTIVE == 'Y' ? '1' : (empdata[i].iS_ACTIVE == 'N' ? '0' : null),
          EmpRemarks: empdata[i].remarks,
          Empshowinwebpage: empdata[i].shoW_IN_WEB_PAGE == '1' ? true : (empdata[i].shoW_IN_WEB_PAGE == '0' ? false : null),
          WorkDesign:  empdata[i].designatioN_ID+ ":" + empdata[i].designatioN_NAME,
          Desitype:  empdata[i].designatioN_ROLE,
        });
      }



    }

  }

  FillEmpFamilyDetails(empdata: any) {

    // this.fam.EMPCODE.setValue(empdata.emP_CODE)
    //this.fam.fM_ID.setValue(empdata.fM_ID)
    for (let i = 0; i < empdata.length; i++) {
      // if (i != 0) {
      this.f.push(this.formBuilder.group({
        fname: ['', Validators.required],
        fdob: ['', Validators.required],
        frelation: ['', Validators.required],
        isnominee: [''],
        FmyAadhaar: ['', Validators.required]
      }));
      // }

      this.f.controls[i].patchValue({
        fname: empdata[i].fM_NAME,
        fdob: this.datef.parse(empdata[i].fM_DOB.replace("T00:00:00", "")),
        frelation: empdata[i].fM_RELATION,
        FmyAadhaar: empdata[i].familY_AADHARNO,
        isnominee: (empdata[i].fM_IS_NOMINEE == 'Y' ? '1' : '0')
      });

    }
  }

  FillViewEmployeeDetails(empdata: any) {
  
    this.vemptype = empdata.categorY_NAME;
    this.vempname = empdata.emP_NAME;
    this.vdesignation = empdata.designation;
    this.efname = empdata.fatheR_NAME;
    this.vgender = empdata.gendeR_NAME;
    this.vdob = (empdata.dob ? empdata.dob : "").replace("T00:00:00", "");
    this.vdoj = (empdata.joininG_DATE ? empdata.joininG_DATE : "").replace("T00:00:00", "");
    this.veducation = empdata.educatioN_QUALIFICATION;
    this.vbloodgrp = empdata.blooD_GROUP1;
    this.vemail = empdata.emaiL_ID;
    this.vmobile = empdata.mobilE_NUMBER;
    this.vecno = empdata.emergencY_CONTACT_NO;
    this.vexpears = empdata.experiancE_YEARS;
    this.vexmonths = empdata.experiancE_MONTH;
    this.vnationality = empdata.nationality;
    this.vreligion = empdata.religion;
    this.vcommunity = empdata.communitY_NAME;
    this.vmstatus = empdata.martiaL_STATUS;
    this.vspouname = empdata.spousE_NAME;
    this.vanaadate = (empdata.anniversarY_DATE ? empdata.anniversarY_DATE : "").replace("T00:00:00", "");
    
    this.vaadhaarphoto = empdata.emP_PHOTO;

    this.vpdistrict = empdata.preS_DISTRICT_NAME;
    this.vpru = empdata.preS_RURAL_URBAN_NAME;
    this.vpmandal = empdata.preS_MMC_NAME;
    this.vpvillage = empdata.preS_WARD_VILLAGE_NAME;
    this.vphno = empdata.preS_HOUSE_NO;
    this.vpstreett = empdata.preS_STREET_NAME;
    this.vplanmark = empdata.preS_LAND_MARK;
    this.vppincode = empdata.preS_PINCODE;

    this.vpedistrict = empdata.perM_DISTRICT_NAME;
    this.vperu = empdata.perM_RURAL_URBAN_NAME;
    this.vpemandal = empdata.perM_MMC_NAME;
    this.vpevillage = empdata.perM_WARD_VILLAGE_NAME;
    this.vpehno = empdata.perM_HOUSE_NO;
    this.vpestreett = empdata.perM_STREET_NAME;
    this.vpelanmark = empdata.perM_LAND_MARK;
    this.vpepincode = empdata.perM_PINCODE;

    this.vnstate = empdata.nativE_STATE_NAME;
    this.vndistrict = empdata.nativE_DISTRICT_NAME;
    this.vnru = empdata.nativE_RURAL_URBAN_NAME;
    this.vnmandal = empdata.nativE_MMC_NAME;
    this.vnvillage = empdata.nativE_WARD_VILLAGE_NAME;
    this.vnhno = empdata.nativE_HOUSE_NO;
    this.vnstreett = empdata.nativE_STREET_NAME;
    this.vnlanmark = empdata.nativE_LAND_MARK;
    this.vnpincode = empdata.nativE_PINCODE;

    this.vloctype = empdata.worK_LOCATION_TYPE;
    this.vlocname = empdata.worK_LOCATION;
    this.vsectionname = empdata.sectioN_NAME;
    this.vrmanager = empdata.reportinG_OFFICER_NAME;
    this.vastatus = empdata.iS_ACTIVE;

    this.vifsccode = empdata.ifsC_CODE;
    this.vaccname = empdata.accounT_HOLDER_NAME;
    this.vaccno = empdata.accounT_NUMBER_MASK;
    this.vbankname = empdata.banK_NAME;
    this.vbranch = empdata.banK_BRANCH;

    this.vuanno = empdata.uaN_NO;
    this.vpfno = empdata.pF_NO;
    this.vpfdate = (empdata.pF_DATE ? empdata.pF_DATE : "").replace("T00:00:00", "");
    this.vpfoffice = empdata.pF_OFFICE;
    this.vpfaccno = empdata.pF_AC_NO;
    this.vpanno = empdata.paN_NO;
    if(empdata.emP_PHOTO)
    {
    // if(empdata.emP_PHOTO.includes('data:image'))
    // {
    //   this.vempphoto = empdata.emP_PHOTO;
    // }
    // else{

    //   this.decryptFile(empdata.emP_PHOTO);
    // }
    this.vempphoto = empdata.emP_PHOTO;
  }else   this.vempphoto="";
  }

  decryptFile(filepath) {
    if (filepath) {
      this.service.decryptFile(filepath, "DecryptFile")
        .subscribe(data => {

          console.log(data.docBase64);
          this.vempphoto = data.docBase64;
        },
          error => {
            console.log(error);
            this.vempphoto = "";
          });
    }
    else
      this.vempphoto = "";
  }

  resetallforms() {
    this.consubmitted = false;
    this.commsubmi = false;
    this.worksubmi = false;
    this.banksubmi = false;
    this.familysubmi = false;
    this.pfsubmi = false;

    this.contactcomple = false;
    this.commcomple = false;
    this.workcomple = false;
    this.bankcomple = false;
    this.familycomple = false;
    this.pfcomple = false;

    this.employeeContactForm.reset();
    this.employeeCommuForm.reset();
    this.employeeWorkForm.reset();
    this.employeetrnsferForm.reset();
    this.message = "";
    this.progress = 0;
    this.employeeBankForm.reset();
    this.employeeFamilyForm.reset();
    this.employeePFForm.reset();
    this.f.reset();
    this.f.clear();

    this.contact.EmpType.setValue(null);
    this.contact.EmpDesign.setValue(null);
    this.contact.EmpGender.setValue(null);
    this.contact.EmpReport.setValue(null);

    this.contact.IsPhyHC.setValue(null); 
    this.contact.IsComp.setValue(null); 
    this.contact.pnodate.setValue(null); 
    
    
    this.preview_PhyHCdoc="";
    this.doc_change=false;
    
    
    
    this.contact.EmpEdu.setValue(null);
    this.contact.BloodGroup.setValue(null);
    this.contact.EmpExpYears.setValue(null);
    this.contact.EmpExpMonths.setValue(null);
    this.contact.EmpNationality.setValue(null);
    this.contact.EmpReligion.setValue(null);
    this.contact.EmpCommunity.setValue(null);
    this.contact.EmpMStatus.setValue(null);
    this.contact.MotherTongue.setValue("");

    this.commu.PDistrict.setValue(null);
    this.commu.PArea.setValue(null);
    this.commu.PMandal.setValue(null);
    this.commu.PVillage.setValue(null);

    this.commu.PEDistrict.setValue(null);
    this.commu.PEArea.setValue(null);
    this.commu.PEMandal.setValue(null);
    this.commu.PEVillage.setValue(null);

    this.commu.PerAddrnotAvailable.setValue(false);
    this.commu.nativesameas.setValue("");
    this.commu.NState.setValue(null);
    this.commu.NDistrict.setValue(null);
    this.commu.NArea.setValue(null);
    this.commu.NMandal.setValue(null);
    this.commu.NVillage.setValue(null);

    // this.work.WorkLocType.setValue(null);
    // this.work.LocationName.setValue(null);
    // this.work.SectionName.setValue(null);
    // this.work.ReportManager.setValue(null);

    this.fwork.reset();
    this.fwork.clear();
    this.Authstatus = "";
    this.AadharAuthstatus = "";
    this.Docpath = "";
    this.seldoctype = "";

  }


  AddFalimy() {
    this.f.push(this.formBuilder.group({
      fname: ['', Validators.required],
      fdob: ['', Validators.required],
      frelation: [null, Validators.required],
      isnominee: [''],
      FmyAadhaar: ['', Validators.required]
    }));
  }

  RemoveFalimy(index) {
    this.f.removeAt(index);
  }

  AddWorklocation() {
    this.fwork.push(this.formBuilder.group({
      WorkLocType: [null, Validators.required],
      LocationName: [null, Validators.required],
      SectionName: [null],
      ReportManager: [null, Validators.required],
      IsEmpActive: ['1'],
      EmpRemarks: [''],
      Empshowinwebpage: [''],
      WorkDesign: [null, Validators.required],
      Desitype: [null, Validators.required],
    }));
  }

  RemoveWorklocation(index) {
    this.fwork.removeAt(index);
  }

  onSelectFile(event, ptype: string) {
    let url: string;
    let Phototype = ptype;
    this.seldocpath = "";
    this.seldoctype = "";
    if (event.target.files && event.target.files[0]) {
      let imagetype = event.target.files[0].type;
      let imagesize = event.target.files[0].size;

      if (imagetype != 'image/jpeg' && imagetype != 'image/png') {
        Swal.fire('info', 'Please Upload jpeg,jpg,png files only', 'info');
        this.contact.ImagePath.patchValue('');
        return false;
      }
      debugger
      if (imagesize > 2097152) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        this.contact.ImagePath.patchValue('');
        return false;
      }
      this.seldoccat = imagetype;
      if (imagetype == 'image/jpeg' || imagetype == 'image/png')
        this.seldoctype = 'IMAGE';
      else
        this.seldoctype = 'PDF';

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat);
          const blobUrl = URL.createObjectURL(blob);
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
      formData.append('pagename', "EmployeeDetails");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldocpath = '';
            //this.progressbar = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
            if (event.type === HttpEventType.UploadProgress)
              this.progress = Math.round(100 * event.loaded / event.total);
            else if (event.type === HttpEventType.Response) {
              this.message = 'Upload success.'
              this.uploadFinished(event.body, Phototype);
            }
          }

        });


      // var reader = new FileReader();

      // reader.readAsDataURL(event.target.files[0]); // read file as data url

      // reader.onload = (event) => { // called once readAsDataURL is completed
      //   if (Phototype == 'photo')
      //     this.contact.Base64Image.setValue(event.target.result);
      //   else if (Phototype == 'aadhaar')
      //     this.contact.AadhaarBase64Image.setValue(event.target.result);
      // }
    }
  }

  public uploadFinished = (event, Phototype) => {
    if (Phototype == 'photo')
      this.contact.Base64Image.setValue(event.fullPath);
    else if (Phototype == 'aadhaar')
      this.contact.AadhaarBase64Image.setValue(event.fullPath);
    else if (Phototype == 'EMP_TDOC')
      this.transfer.EmpTranferDOC.setValue(event.fullPath);
   else if (Phototype == 'P')
      this.contact.PHDoc.setValue(event.fullPath);

  }

  onDateSelection(event) {

  }

  LoadEmployeeList() {



    if(this.logUserAdmin == '1' || this.logUserSectionID == '6')
    {
    this.showloader = true;
    this.service.getData("GetEmpList").subscribe(data => {
      console.log(data);
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.employees = data.Details;
        this.EmployeerowData = data.Details;
        if (this.EmployeerowData.length > 0) {
          this.gridApi.setRowData(this.EmployeerowData);
        }

        //this.gridApi.sizeColumnsToFit();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
      this.showloader = false;

    },
      error => console.log(error));
  }
  else{
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.logUsercode;
    req.TYPEID ="SINGLE_EMP_DETAILS";
    req.DIRECTION_ID="1";
    this.service.postData(req,"DepartmentReports").subscribe(data => {
      console.log(data);
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.employees = data.Details;
        this.EmployeerowData = data.Details;
        if (this.EmployeerowData.length > 0) {
          this.gridApi.setRowData(this.EmployeerowData);
        }

        //this.gridApi.sizeColumnsToFit();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
      this.showloader = false;

    },
      error => console.log(error));
  }
  }
  entadhar: any;
  SubmitContactDetails() {
    this.consubmitted = true;



    // stop here if form is invalid
    if (this.employeeContactForm.invalid) {
      return false;
    }

    if (!this.uidstatus) {
      return false;
    }
    this.entadhar = this.employeeContactForm.controls.EmpAadhaar.value.substring(8, 12);
    if (this.checkvar == "1") {
      if (this.employeeCommuForm.controls.Adhlstchck.value == this.entadhar) {

      }
      else {
        this.showloader = false;
        Swal.fire('info', "Please Enter Valid Aadhar", 'info');
        return;
      }
    }

    if (!this.contact.EmpName.value) {
      Swal.fire('warning', "Please Enter Employee Name", 'warning');
      return false;
    }

    if (this.datef.GreaterDate(this.contact.EmpDOB.value, this.contact.EmpDOJ.value)) {
      Swal.fire('warning', "Employee Date Of Join Should be greater than Date of Birth", 'warning');
      return false;
    }

    if (this.datef.getage(this.contact.EmpDOB.value) < 18) {
      Swal.fire('warning', "Employee Date Of Birth Should be 18 years ago of current date", 'warning');
      return false;
    }

    if (this.datef.DiffOfYears(this.contact.EmpDOJ.value, this.contact.EmpDOB.value) < 18) {
      Swal.fire('warning', "Employee Join Date Should be Greater than 18 years of  Employee Date Of Birth", 'warning');
      return false;
    }

    if (this.contact.EmpMStatus.value != '1') {
      // if (!this.contact.EmpSpouseName.value) {
      //   Swal.fire('warning', "Please Enter Spouse Name", 'warning');
      //   return false;
      // }
      // if (!this.contact.EmpADate.value) {
      //   Swal.fire('warning', "Please Select Anniversary Date", 'warning');
      //   return false;
      // }
    }

    if (this.contact.EmpMobile.value == this.contact.EmpCMobile.value) {
      Swal.fire('warning', " Mobile Number & Emergency Contact Number Should Not be Equal", 'warning');
      return false;
    }

    // if(!this.contact.AadhaarImagePath.value){
    //   Swal.fire('warning', " Please Upload Aadhaar Photo", 'warning');
    //   return false;
    // }

    if (this.contact.EmpType.value == "1" && !this.contact.EmpIdentification1.value) {
      Swal.fire('warning', "Please Enter Identification 1 is Required", 'warning');
      return false;
    }

    if (this.contact.EmpType.value == "1" && !this.contact.EmpIdentification2.value) {
      Swal.fire('warning', "Please Enter Identification 2 is Required", 'warning');
      return false;
    }

    if (this.contact.EmpType.value == "1" && !this.contact.Height.value) {
      Swal.fire('warning', "Please Enter Height is Required", 'warning');
      return false;
    }

    if (this.contact.EmpType.value == "1" && !this.contact.MotherTongue.value) {
      Swal.fire('warning', "Please Select Mother Tongue is Required", 'warning');
      return false;
    }

    if (this.contact.EmpType.value == "1" && !this.contact.EmpNativeplace.value) {
      Swal.fire('warning', "Please Enter Native Place is Required", 'warning');
      return false;
    }

    if (!this.contact.EmpAadhaarDecla.value) {
      Swal.fire('warning', "Please Accept Terms & Conditions", 'warning');
      return false;
    }
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.contact.EmpAadhaar.value;
    req.INPUT_02 = this.contact.EmpId.value;
    req.INPUT_03 = this.contact.EmpType.value;
    req.INPUT_04 = this.contact.EmpName.value;
    req.INPUT_05 = this.contact.EmpDesign.value;
    req.INPUT_06 = this.contact.EmpGender.value;
    req.INPUT_07 = this.datef.format(this.contact.EmpDOB.value);
    req.INPUT_08 = this.datef.format(this.contact.EmpDOJ.value);
    req.INPUT_09 = this.contact.EmpEdu.value;
    req.INPUT_10 = this.contact.BloodGroup.value;
    req.INPUT_11 = this.contact.EmpExpYears.value;
    req.INPUT_12 = this.contact.EmpExpMonths.value;
    req.INPUT_13 = this.contact.EmpNationality.value;
    req.INPUT_14 = this.contact.EmpReligion.value;
    req.INPUT_15 = this.contact.EmpCommunity.value;
    req.INPUT_16 = this.contact.EmpMStatus.value;
    req.INPUT_17 = this.contact.EmpSpouseName.value;
    req.INPUT_18 = null; //this.datef.format(this.contact.EmpADate.value);
    req.INPUT_35 = (this.Authstatus == "1" ? this.Docpath : this.contact.Base64Image.value);
    req.INPUT_20 = this.contact.EmpEmail.value;
    req.INPUT_21 = this.contact.EmpMobile.value;
    req.INPUT_22 = this.contact.EmpCMobile.value;
    req.INPUT_23 = this.contact.SecurityDeposit.value;
    req.INPUT_26 = this.contact.Height.value;
    req.INPUT_24 = this.contact.EmpReport.value;
    req.INPUT_25 = this.contact.MotherTongue.value;
    
    req.INPUT_27 = this.contact.EmpIdentification1.value;
    req.INPUT_28 = this.contact.EmpIdentification2.value;
    req.INPUT_29 = this.contact.EmpNativeplace.value;
    req.INPUT_30 = shajs('sha256').update("APSWC@" + this.contact.EmpAadhaar.value.substring(8, 12)).digest('hex');



    req.INPUT_31 = this.contact.IsComp.value;
    req.INPUT_32 = this.contact.pnodate.value;


    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "SaveEmpPrimaryDetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          this.contact.EMPCODE.setValue(result.emP_CODE);
          Swal.fire('success', "Employee General Details Saved Successfully !!!", 'success');
          this.employeeCommuForm.controls['EmpDOB'].enable();
          this.employeeCommuForm.controls['PPincode'].enable();
          this.employeeCommuForm.controls['PHNO'].enable();
          this.employeeCommuForm.controls['PStrName'].enable();
          this.employeeCommuForm.controls['EmpGender'].enable();
          this.employeeCommuForm.controls['EmpName'].enable();
          this.contactcomple = true;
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

  UpdateContactDetails() {
    this.consubmitted = true;
    // stop here if form is invalid
    if (this.employeeContactForm.invalid) {
      return false;
    }

    if (this) {
      if (!this.uidstatus) {
        return false;
      }
    }

    if (!this.contact.EmpName.value) {
      Swal.fire('warning', "Please Enter Employee Name", 'warning');
      return false;
    }

    if (this.datef.GreaterDate(this.contact.EmpDOB.value, this.contact.EmpDOJ.value)) {
      Swal.fire('warning', "Employee Date Of Join Should be greater than Date of Birth", 'warning');
      return false;
    }

    if (this.datef.getage(this.contact.EmpDOB.value) < 18) {
      Swal.fire('warning', "Employee Date Of Birth Should be 18 years ago greater than Date of Birth", 'warning');
      return false;
    }

    if (this.datef.DiffOfYears(this.contact.EmpDOJ.value, this.contact.EmpDOB.value) < 18) {
      Swal.fire('warning', "Employee Join Date Should be Greater than 18 years of  Employee Date Of Birth", 'warning');
      return false;
    }

    if (this.contact.EmpMobile.value == this.contact.EmpCMobile.value) {
      Swal.fire('warning', " Mobile Number & Emergency Contact Number Should Not be Equal", 'warning');
      return false;
    }

    if (this.contact.EmpType.value == "1" && !this.contact.EmpIdentification1.value) {
      Swal.fire('warning', "Please Enter Identification 1 is Required", 'warning');
      return false;
    }

    if (this.contact.EmpType.value == "1" && !this.contact.EmpIdentification2.value) {
      Swal.fire('warning', "Please Enter Identification 2 is Required", 'warning');
      return false;
    }

    if (this.contact.EmpType.value == "1" && !this.contact.Height.value) {
      Swal.fire('warning', "Please Enter Height is Required", 'warning');
      return false;
    }

    if (this.contact.EmpType.value == "1" && !this.contact.MotherTongue.value) {
      Swal.fire('warning', "Please Select Mother Tongue is Required", 'warning');
      return false;
    }

    if (this.contact.EmpType.value == "1" && !this.contact.EmpNativeplace.value) {
      Swal.fire('warning', "Please Enter Native Place is Required", 'warning');
      return false;
    }

    if (this.contact.EmpMStatus.value != '1') {
      // if (!this.contact.EmpSpouseName.value) {
      //   Swal.fire('warning', "Please Enter Spouse Name", 'warning');
      //   return false;
      // }
      // if (!this.contact.EmpADate.value) {
      //   Swal.fire('warning', "Please Select Anniversary Date", 'warning');
      //   return false;
      // }
    }

    this.showloader = true;

    const req = new InputRequest();
    let methodname: string = "";
    if (this.logUserAdmin == "1" || this.logUserAdmin == "2") {
      req.INPUT_01 = this.contact.EMPCODE.value;
      req.INPUT_02 = this.contact.EmpAadhaar.value;
      req.INPUT_03 = this.contact.EmpId.value;
      req.INPUT_04 = this.contact.EmpType.value;
      req.INPUT_05 = this.contact.EmpName.value;
      req.INPUT_06 = this.contact.EmpDesign.value;
      req.INPUT_07 = this.contact.EmpGender.value;
      req.INPUT_08 = this.datef.format(this.contact.EmpDOB.value);
      req.INPUT_09 = this.datef.format(this.contact.EmpDOJ.value);
      req.INPUT_10 = this.contact.EmpEdu.value;
      req.INPUT_11 = this.contact.BloodGroup.value;
      req.INPUT_12 = this.contact.EmpExpYears.value;
      req.INPUT_13 = this.contact.EmpExpMonths.value;
      req.INPUT_14 = this.contact.EmpNationality.value;
      req.INPUT_15 = this.contact.EmpReligion.value;
      req.INPUT_16 = this.contact.EmpCommunity.value;
      req.INPUT_17 = this.contact.EmpMStatus.value;
      req.INPUT_18 = this.contact.EmpSpouseName.value;
     // req.INPUT_19 = null;// this.datef.format(this.contact.EmpADate.value);
      req.INPUT_35 = (this.Authstatus == "1" ? this.Docpath : this.contact.Base64Image.value);
      req.INPUT_21 = this.contact.EmpEmail.value;
      req.INPUT_22 = this.contact.EmpMobile.value;
      req.INPUT_23 = this.contact.EmpCMobile.value;
      req.INPUT_24 = this.contact.EmpReport.value;
      req.INPUT_27 = this.contact.EmpIdentification1.value;
      req.INPUT_28 = this.contact.EmpIdentification2.value;
      req.INPUT_26 = this.contact.Height.value;
      req.INPUT_25 = this.contact.MotherTongue.value;
      req.INPUT_29 = this.contact.EmpNativeplace.value;
      req.INPUT_30 = this.contact.SecurityDeposit.value;


      req.INPUT_31 = this.contact.EmpFName.value;
      req.INPUT_32 = this.contact.IsPhyHC.value;
      req.INPUT_33 = this.contact.PHDoc.value;
      req.INPUT_34 = this.contact.EmpSCommunity.value;

      req.INPUT_20 = this.contact.IsComp.value;
      req.INPUT_19 = this.contact.pnodate.value;
      
      
      methodname = "UpdateAdminEmpPrimaryDetails";
    }
    else {
      req.INPUT_01 = this.contact.EMPCODE.value;
      req.INPUT_02 = this.contact.EmpType.value;
      req.INPUT_03 = this.contact.EmpDesign.value;
      req.INPUT_04 = this.contact.EmpGender.value;

      req.INPUT_05 = this.datef.format(this.contact.EmpDOB.value);
      req.INPUT_06 = this.datef.format(this.contact.EmpDOJ.value);
      req.INPUT_07 = this.contact.EmpEdu.value;
      req.INPUT_08 = this.contact.BloodGroup.value;
      req.INPUT_09 = this.contact.EmpExpYears.value;
      req.INPUT_10 = this.contact.EmpExpMonths.value;
      req.INPUT_11 = this.contact.EmpNationality.value;
      req.INPUT_12 = this.contact.EmpReligion.value;
      req.INPUT_13 = this.contact.EmpCommunity.value;
      req.INPUT_14 = this.contact.EmpMStatus.value;
      req.INPUT_15 = this.contact.EmpSpouseName.value;
      //req.INPUT_16 = null; //this.datef.format(this.contact.EmpADate.value);
      req.INPUT_35 = (this.Authstatus == "1" ? this.Docpath : this.contact.Base64Image.value);
      req.INPUT_18 = this.contact.EmpEmail.value;
      req.INPUT_19 = this.contact.EmpMobile.value;
      req.INPUT_20 = this.contact.EmpCMobile.value;
      req.INPUT_24 = this.contact.EmpReport.value;
      req.INPUT_27 = this.contact.EmpIdentification1.value;
      req.INPUT_28 = this.contact.EmpIdentification2.value;
      req.INPUT_26 = this.contact.Height.value;
      req.INPUT_25 = this.contact.MotherTongue.value;
      req.INPUT_29 = this.contact.EmpNativeplace.value;

      req.INPUT_30 = this.contact.EmpFName.value;
      req.INPUT_31 = this.contact.IsPhyHC.value;
      req.INPUT_32 = this.contact.PHDoc.value;
      req.INPUT_33 = this.contact.EmpSCommunity.value;
      req.INPUT_34 = this.contact.IsComp.value;
      req.INPUT_16 = this.contact.pnodate.value;




      methodname = "UpdatedEmployeeDetails";
    }

    req.USER_NAME = this.logUsercode;

    this.service.postData(req, methodname).subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          this.contactcomple = true;
          Swal.fire('success', "Employee General Details Updated Successfully !!!", 'success');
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


  SubmitCommuDetails() {

    this.commsubmi = true;
    // stop here if form is invalid


    if ((!this.commu.PasPerAddr.value && !this.commu.PerAddrnotAvailable)) {
      if (!this.commu.PEDistrict.value || !this.commu.PEArea.value || !this.commu.PEMandal.value || !this.commu.PEPincode.value) {
        return false;
      }
    }

    if (!this.commu.nativesameas.value) {
      if (!this.commu.NState.value || !this.commu.NDistrict.value || !this.commu.NArea.value || !this.commu.NMandal.value || !this.commu.NPincode.value) {
        return false;
      }
    }
    if (!this.commu.PasPerAddr.value && !this.commu.nativesameas.value) {
      if (this.employeeCommuForm.invalid) {
        return false;
      }
    }
    if (!this.commu.PPincode.value) {
      Swal.fire('warning', "Please Enter  Pincode", 'warning');
      return false;
    }

    if (!this.commu.PDistrict.value) {
      Swal.fire('warning', "Please Select District", 'warning');
      return false;
    }
    if (!this.commu.PArea.value) {
      Swal.fire('warning', "Please Select Present Village", 'warning');
      return false;
    }

    if (!this.commu.PMandal.value) {
      Swal.fire('warning', "Please Select Mandal", 'warning');
      return false;
    }

    if (this.commu.PArea.value == 'R' && !this.commu.PVillage.value) {
      Swal.fire('warning', "Please Select Present Village", 'warning');
      return false;
    }


    if (!this.commu.PasPerAddr.value && !this.commu.PerAddrnotAvailable) {
      if (this.commu.PEArea.value == 'R' && !this.commu.PEVillage.value) {
        Swal.fire('warning', "Please Select Permanent Village", 'warning');
        return false;
      }
    }

    if (!this.commu.nativesameas.value) {
      if (this.commu.NArea.value == 'R' && !this.commu.NVillage.value) {
        Swal.fire('warning', "Please Select Native Village", 'warning');
        return false;
      }
    }

    if (!this.contact.EMPCODE.value) {
      Swal.fire('warning', "Please submit general section first", 'warning');
      return false;
    }

    this.showloader = true;

    const req = new InputRequest();
    req.INPUT_01 = this.contact.EMPCODE.value;
    req.INPUT_02 = this.commu.PDistrict.value;
    req.INPUT_03 = this.commu.PArea.value;
    req.INPUT_04 = this.commu.PMandal.value;
    req.INPUT_05 = this.commu.PVillage.value;
    req.INPUT_06 = this.commu.PHNO.value;
    req.INPUT_07 = this.commu.PStrName.value;
    req.INPUT_08 = this.commu.PLandmark.value;
    req.INPUT_09 = this.commu.PPincode.value;
    req.INPUT_10 = (this.commu.PasPerAddr.value == true ? "1" : "0");

    req.INPUT_11 = (this.commu.PasPerAddr.value == true ? this.commu.PDistrict.value : this.commu.PEDistrict.value);
    req.INPUT_12 = (this.commu.PasPerAddr.value == true ? this.commu.PArea.value : this.commu.PEArea.value);
    req.INPUT_13 = (this.commu.PasPerAddr.value == true ? this.commu.PMandal.value : this.commu.PEMandal.value);
    req.INPUT_14 = (this.commu.PasPerAddr.value == true ? this.commu.PVillage.value : this.commu.PEVillage.value);
    req.INPUT_15 = (this.commu.PasPerAddr.value == true ? this.commu.PHNO.value : this.commu.PEHNO.value);
    req.INPUT_16 = (this.commu.PasPerAddr.value == true ? this.commu.PStrName.value : this.commu.PEStrName.value);
    req.INPUT_17 = (this.commu.PasPerAddr.value == true ? this.commu.PLandmark.value : this.commu.PELandmark.value);
    req.INPUT_18 = (this.commu.PasPerAddr.value == true ? this.commu.PPincode.value : this.commu.PEPincode.value);

    req.INPUT_19 = (this.commu.nativesameas.value == 'present' ? "28" : (this.commu.nativesameas.value == 'permanent' ? "28" : this.commu.NState.value));
    req.INPUT_20 = (this.commu.nativesameas.value == 'present' ? this.commu.PDistrict.value : (this.commu.nativesameas.value == 'permanent' ? (this.commu.PasPerAddr.value == true ? this.commu.PDistrict.value : this.commu.PEDistrict.value) : this.commu.NDistrict.value));
    req.INPUT_21 = (this.commu.nativesameas.value == 'present' ? this.commu.PArea.value : (this.commu.nativesameas.value == 'permanent' ? (this.commu.PasPerAddr.value == true ? this.commu.PArea.value : this.commu.PEArea.value) : this.commu.NArea.value));
    req.INPUT_22 = (this.commu.nativesameas.value == 'present' ? this.commu.PMandal.value : (this.commu.nativesameas.value == 'permanent' ? (this.commu.PasPerAddr.value == true ? this.commu.PMandal.value : this.commu.PEMandal.value) : this.commu.NMandal.value));
    req.INPUT_23 = (this.commu.nativesameas.value == 'present' ? this.commu.PVillage.value : (this.commu.nativesameas.value == 'permanent' ? (this.commu.PasPerAddr.value == true ? this.commu.PVillage.value : this.commu.PEVillage.value) : this.commu.NVillage.value));
    req.INPUT_24 = (this.commu.nativesameas.value == 'present' ? this.commu.PHNO.value : (this.commu.nativesameas.value == 'permanent' ? (this.commu.PasPerAddr.value == true ? this.commu.PHNO.value : this.commu.PEHNO.value) : this.commu.NHNO.value));
    req.INPUT_25 = (this.commu.nativesameas.value == 'present' ? this.commu.PStrName.value : (this.commu.nativesameas.value == 'permanent' ? (this.commu.PasPerAddr.value == true ? this.commu.PStrName.value : this.commu.PEStrName.value) : this.commu.NStrName.value));
    req.INPUT_26 = (this.commu.nativesameas.value == 'present' ? this.commu.PLandmark.value : (this.commu.nativesameas.value == 'permanent' ? (this.commu.PasPerAddr.value == true ? this.commu.PLandmark.value : this.commu.PELandmark.value) : this.commu.NLandmark.value));
    req.INPUT_27 = (this.commu.nativesameas.value == 'present' ? this.commu.PPincode.value : (this.commu.nativesameas.value == 'permanent' ? (this.commu.PasPerAddr.value == true ? this.commu.PPincode.value : this.commu.PEPincode.value) : this.commu.NPincode.value));
    req.INPUT_28 = this.commu.nativesameas.value;
    req.USER_NAME = this.logUsercode;

    this.service.postData(req, "SaveEmpCommuDetails").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          this.commcomple = true;
          Swal.fire('success', "Employee Communication Details Saved Successfully !!!", 'success');
        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        ;
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }

  Editcheckboxchange(e: any) {

    if (e.target.checked == true) {
      this.work.Empshowinwebpage.setValue(true);
    }
    else {
      this.work.Empshowinwebpage.setValue(false);
    }
  }


  SubmitWorkDetails() {
    debugger
    this.worksubmi = true;
    // stop here if form is invalid
    if (this.employeeWorkForm.invalid) {
      return false;
    }

    if (!this.contact.EMPCODE.value) {
      Swal.fire('warning', "Please submit general section first", 'warning');
      return false;
    }

    for (let i = 0; i < this.fwork.length; i++) {

      if (this.fwork.value[i].WorkLocType == '1' && !this.fwork.value[i].SectionName) {
        Swal.fire('warning', "Please Section Name", 'warning');
        return false;
      }

      // if (this.fwork.value[i].IsEmpActive == '0' && !this.fwork.value[i].EmpRemarks) {
      //   Swal.fire('warning', "Please Enter Remarks", 'warning');
      //   return false;
      // }
    }


    let WorkLocTypelist: string[] = [];
    let LocationNamelist: string[] = [];
    let Locationidlist: string[] = [];
    let ReportManagerlist: string[] = [];
    let IsEmpActivelist: string[] = [];
    let SectionNamelist: string[] = [];
    let Empshowinwebpagelist: string[] = [];
    let EmpRemarkslist: string[] = [];
    let WorkDesignlist:string[]=[];
    let WorkDesigntypelist:string[]=[];
    let j=0;
    for (let i = 0; i < this.fwork.length; i++) {
      WorkLocTypelist.push(this.fwork.value[i].WorkLocType.split(":")[1]);

      if((this.fwork.value[i].LocationName.split(":")[0]) != "H0001")
      {
        if(LocationNamelist.includes(this.fwork.value[i].LocationName.split(":")[0]))
        {
          Swal.fire('warning', 'Selected work locations must be unique', 'warning');return;
        }
      }

      // if(LocationNamelist.includes(this.fwork.value[i].LocationName.split(":")[0]))
      //     {
      //       Swal.fire('warning', 'Selected work locations must be unique', 'warning');return;
      //     }
      LocationNamelist.push(this.fwork.value[i].LocationName.split(":")[0]);
      Locationidlist.push(this.fwork.value[i].LocationName.split(":")[1]);
      ReportManagerlist.push(this.fwork.value[i].ReportManager);
      //  IsEmpActivelist.push(this.fwork.value[i].IsEmpActive == 1 ? "Y" : "N");
      IsEmpActivelist.push("Y");
      debugger
      if(this.fwork.value[i].SectionName)
            SectionNamelist.push(this.fwork.value[i].SectionName.split(":")[0]);
      EmpRemarkslist.push(this.fwork.value[i].EmpRemarks);
      Empshowinwebpagelist.push(this.fwork.value[i].Empshowinwebpage == true ? "1" : "0");
      WorkDesignlist.push(this.fwork.value[i].WorkDesign.split(":")[0]);
    
      WorkDesigntypelist.push(this.fwork.value[i].Desitype);
      if(this.fwork.value[i].Desitype == "1")
       {
         j++;
      }
    }
    if(j  == 0)
    {
      Swal.fire('warning', ' Designation role must contain one main role', 'warning');return;
    }
    if(j  > 1)
    {
      Swal.fire('warning', 'Selected work location designation role must be unique', 'warning');return;
    }

    this.showloader = true;
debugger;
    const req = new InputRequest();
    req.INPUT_01 = this.contact.EMPCODE.value;
    req.INPUT_02 = WorkLocTypelist.join(',');//this.work.WorkLocType.value.split(":")[1];
    req.INPUT_03 = LocationNamelist.join(',');//this.work.LocationName.value.split(":")[0];
    req.INPUT_04 = Locationidlist.join(',');//this.work.LocationName.value.split(":")[1];
    req.INPUT_05 = ReportManagerlist.join(',');//this.work.ReportManager.value;
    req.INPUT_06 ="Y"// IsEmpActivelist.join(',');//this.work.IsEmpActive.value == 1 ? "Y" : "N";
    req.INPUT_07 = SectionNamelist.join(',');//this.work.SectionName.value;
    req.INPUT_08 = EmpRemarkslist.join(',');// this.work.EmpRemarks.value;
    req.INPUT_09 = WorkDesignlist.join(',');
    req.INPUT_10 = WorkDesigntypelist.join(',');
    req.INPUT_14 = Empshowinwebpagelist.join(',');// this.work.Empshowinwebpage.value==true?"1":"0";
    req.USER_NAME = this.logUsercode;
    console.log(req);
    // if (WorkLocTypelist.length == 1) {
    //   this.service.postData(req, "SaveEmpWorkDetails").subscribe(data => {
    //     this.showloader = false;
    //     if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
    //       let result = data.Details[0];
    //       if (result.rtN_ID === 1) {
    //         this.workcomple = true;
    //         Swal.fire('success', "Employee Work Details Saved Successfully !!!", 'success');
    //       }
    //       else
    //         Swal.fire('warning', result.statuS_TEXT, 'warning');

    //     }
    //     else
    //       Swal.fire('warning', data.StatusMessage, 'warning');

    //   },
    //     error => console.log(error));
    // }
    // else {
      this.service.postData(req, "SaveEmpWorkDetailsMultiple").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          let result = data.Details[0];
          if (result.rtN_ID === 1) {
            this.workcomple = true;
            Swal.fire('success', "Employee Work Details Saved Successfully !!!", 'success');
          }
          else
            Swal.fire('warning', result.statuS_TEXT, 'warning');

        }
        else
          Swal.fire('warning', data.StatusMessage, 'warning');

      },
        error => console.log(error));
   // }
  }

  SubmitBankDetails() {
    this.banksubmi = true;
    // stop here if form is invalid
    if (this.employeeBankForm.invalid) {
      return false;
    }

    if (!this.contact.EMPCODE.value) {
      Swal.fire('warning', "Please submit general section first", 'warning');
      return false;
    }
    debugger
    if (this.bank.AccountNumber.value.length != this.bank.AccLength.value) {
      Swal.fire('warning', this.bank.AccountHName.value + " Account Number Should be " + this.bank.AccLength.value + " digits", 'warning');
      return false;
    }

    this.showloader = true;

    const req = new InputRequest();
    req.INPUT_01 = this.contact.EMPCODE.value;
    req.INPUT_02 = this.bank.IFSCCode.value;
    req.INPUT_03 = this.bank.AccountHName.value;
    req.INPUT_04 = this.bank.AccountNumber.value;
    req.INPUT_05 = this.bank.BankName.value;
    req.INPUT_06 = this.bank.BranchName.value;
    req.USER_NAME = this.logUsercode;

    this.service.postData(req, "SaveEmpBankDetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          this.bankcomple = true;
          Swal.fire('success', "Employee Bank Details Saved Successfully !!!", 'success');
        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }

  SubmitFamilyDetails() {
    this.familysubmi = true;

    let isnomineeselect: boolean = false
    let age: number = 0;

    // stop here if form is invalid
    if (this.employeeFamilyForm.invalid) {
      return false;
    }

    for (let i = 0; i < this.f.length; i++) {
      if (this.f.value[i].isnominee == "1") {
        isnomineeselect = true;
        age = this.datef.getage(this.f.value[i].fdob)
      }
    }

    if (!isnomineeselect) {
      Swal.fire('warning', "Please Select Atleast one person as Nominee", 'warning');
      return false;
    }
    if (age < 18) {
      Swal.fire('warning', "Nominee age should be 18 years or above", 'warning');
      return false;
    }

    if (!this.contact.EMPCODE.value) {
      Swal.fire('warning', "Please submit general section first", 'warning');
      return false;
    }

    this.showloader = true;

    let idslist: string[] = [];
    let fnamelist: string[] = [];
    let fdoblist: string[] = [];
    let frellist: string[] = [];
    let fnomineelist: string[] = [];
    let aadharlist: string[] = [];
    for (let i = 0; i < this.f.length; i++) {
      idslist.push((i + 1).toString());
      fnamelist.push(this.f.value[i].fname);
      fdoblist.push(this.datef.format(this.f.value[i].fdob));
      frellist.push(this.f.value[i].frelation);
      aadharlist.push(this.f.value[i].FmyAadhaar);
      fnomineelist.push((this.f.value[i].isnominee == "1" ? "1" : "0"));
    }

    const req = new InputRequest();
    req.INPUT_01 = this.contact.EMPCODE.value;
    req.INPUT_02 = idslist.join(',');
    req.INPUT_03 = fnamelist.join(',');
    req.INPUT_04 = fdoblist.join(',');
    req.INPUT_05 = frellist.join(',');
    req.INPUT_06 = fnomineelist.join(',');
    req.INPUT_07 = aadharlist.join(',');
    req.USER_NAME = this.logUsercode;

    this.service.postData(req, "SaveEmpFamilyDetails").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          this.familycomple = true;
          Swal.fire('success', "Employee Family Details Saved Successfully !!!", 'success');
        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }

  SubmitPFDetails() {
    this.pfsubmi = true;
    // stop here if form is invalid
    if (this.employeePFForm.invalid) {
      return false;
    }

    if (!this.contact.EMPCODE.value) {
      Swal.fire('warning', "Please submit general section first", 'warning');
      return false;
    }

    this.showloader = true;

    const req = new InputRequest();
    req.INPUT_01 = this.contact.EMPCODE.value;
    req.INPUT_02 = this.pf.UANNo.value;
    req.INPUT_03 = this.pf.PFNo.value;
    req.INPUT_04 = this.datef.format(this.pf.PFData.value);
    req.INPUT_05 = this.pf.PFOffice.value;
    req.INPUT_06 = this.pf.PFAccNo.value;
    req.INPUT_07 = this.pf.PANNo.value;
    req.USER_NAME = this.logUsercode;

    this.service.postData(req, "SaveEmpPFDetails").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          this.pfcomple = true;
          Swal.fire('success', "Employee Providend Fund Details Saved Successfully !!!", 'success');
          // $("#editSection").modal("hide");
          this.editModal.hide();
          this.LoadEmployeeList();
        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }


  GetIFSCDetails() {
    if (this.bank.IFSCCode.value.length == 11) {
      this.bank.AccountNumber.setValue('');
      this.bank.ConfirmAccountNumber.setValue('');
      this.bank.AccountHName.setValue('');
      this.showloader = true;
      var data = { 'INPUT_01': this.bank.IFSCCode.value };
      this.service.postData(data, "GetIFSCCodeDetails").subscribe(data => {
        this.showloader = false;

        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          let result = data.Details[0];

          this.bank.BankName.setValue(result.banK_NAME);
          this.bank.BranchName.setValue(result.branch);
          this.bank.AccLength.setValue(result.aC_LEANTH);

        }
        else
          Swal.fire('warning', data.StatusMessage, 'warning');

      },
        error => console.log(error));
    }

  }

  LoadEmployeeTypes() {
    this.service.getData("GetEmployeeTypes").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.emptypes = data.Details;
      }
    },
      error => console.log(error));
  }

  LoadGenders() {
    this.service.getData("GetGenders").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.genders = data.Details;
        console.log(this.genders);
      }

    },
      error => console.log(error));
  }

  LoadSections() {
    this.service.getData("GetSections").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.sections = data.Details;

      }

    },
      error => console.log(error));
  }

  LoadEducations() {
    this.service.getData("GetEducations").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.educations = data.Details;

      }

    },
      error => console.log(error));
  }

  LoadBloodGroups() {
    this.service.getData("GetBloodGroups").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.bloodgroups = data.Details;

      }

    },
      error => console.log(error));
  }

  LoadEmpExpYears() {
    this.service.getData("GetExperianceYears").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.expyears = data.Details;

      }

    },
      error => console.log(error));
  }

  LoadEmpExpMonths() {
    this.service.getData("GetExperianceMonths").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.expmonths = data.Details;

      }

    },
      error => console.log(error));
  }

  LoadNationality() {
    // this.service.getData("GetNationality").subscribe(data => {
    //   console.log(data);
    //   if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
    //     this.nationalites = data.Details;
    //     console.log(this.nationalites);
    //   }

    // },
    //   error => console.log(error));
  }

  LoadReligions() {
    this.service.getData("GetReligions").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.religions = data.Details;

      }

    },
      error => console.log(error));
  }

  LoadCommunities() {
    this.service.getData("GetCommunities").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.communities = data.Details;

      }

    },
      error => console.log(error));
  }

  LoadMaritalStatus() {
    this.service.getData("GetMaritalStatus").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.mstatus = data.Details;

      }

    },
      error => console.log(error));
  }

  LoadDesignations() {
    this.service.getData("GetDesignations").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.desinations = data.Details;

      }

    },
      error => console.log(error));
  }

  PincodeDetails(type: string) {
    this.Pincodedata = [];
    let typevlaue: string = type;
    let pin = typevlaue == "P" ? this.commu.PPincode.value : typevlaue == "PE" ? this.commu.PEPincode.value : this.commu.NPincode.value;

    if (pin.length == "6") {
      this.districts = [];
      this.urlist = [];
      this.pmandals = [];
      this.nmandals = [];
      this.pemandals = [];
      this.pvillages = [];
      this.pevillages = [];
      this.nvillages = [];
      if (typevlaue == 'P') {
        this.commu.PDistrict.setValue(null);
        this.commu.PArea.setValue(null);
        this.commu.PMandal.setValue(null);
      }
      else if (typevlaue == 'PE') {
        this.commu.PEDistrict.setValue(null);
        this.commu.PEArea.setValue(null);
        this.commu.PEMandal.setValue(null);
      }
      else if (typevlaue == 'N') {
        this.commu.NDistrict.setValue(null);
        this.commu.NArea.setValue(null);
        this.commu.NMandal.setValue(null);
      }
      this.showloader = true;
      const req = new InputRequest();
      req.INPUT_01 = typevlaue == "P" ? this.commu.PPincode.value : typevlaue == "PE" ? this.commu.PEPincode.value : this.commu.NPincode.value;
      this.service.postData(req, "GetPincodeDetails").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.Pincodedata = data.Details;

          if (data.Details.length == 1) {
            if (typevlaue == 'P') {
              this.districts = [{ districT_CODE: data.Details[0].districT_CODE, districT_NAME_ENG: data.Details[0].districT_NAME }];
              this.urlist = data.Details;
              this.pmandals = data.Details;
              this.commu.PDistrict.setValue(data.Details[0].districT_CODE);
              this.commu.PArea.setValue(data.Details[0].id);
              this.commu.PMandal.setValue(data.Details[0].mmC_CODE);
              this.MandalChange(typevlaue);
            }
            else if (typevlaue == 'PE') {
              this.districts = [{ districT_CODE: data.Details[0].districT_CODE, districT_NAME_ENG: data.Details[0].districT_NAME }];
              this.urlist = data.Details;
              this.pemandals = data.Details;
              this.commu.PEDistrict.setValue(data.Details[0].districT_CODE);
              this.commu.PEArea.setValue(data.Details[0].id);
              this.commu.PEMandal.setValue(data.Details[0].mmC_CODE);
              this.MandalChange(typevlaue);

            }
            else if (typevlaue == 'N') {
              this.districts = [{ districT_CODE: data.Details[0].districT_CODE, districT_NAME_ENG: data.Details[0].districT_NAME }];
              this.urlist = data.Details;
              this.nmandals = data.Details;
              this.commu.NDistrict.setValue(data.Details[0].districT_CODE);
              this.commu.NArea.setValue(data.Details[0].id);
              this.commu.NMandal.setValue(data.Details[0].mmC_CODE);
              this.MandalChange(typevlaue);

            }
          }
          else {
            // const distinctThings = data.Details.filter(
            //   (thing, i, arr) => arr.findIndex(t => t.districT_CODE === thing.districT_CODE) === i
            // );
            // for (let i = 0; i < distinctThings.length; i++) {
            //   distinctThings[i].districT_NAME_ENG = distinctThings[i]['districT_NAME'];
            //   delete distinctThings[i].districT_NAME;

            // }


            // const distinctRU = data.Details.filter(
            //   (thing, i, arr) => arr.findIndex(t => t.id === thing.id) === i
            // );

            // if (typevlaue == 'P') {

            //   this.districts = distinctThings;
            //   this.urlist = distinctRU;
            // }
            // else if (typevlaue == 'PE') {
            //   this.districts = distinctThings;
            //   this.urlist = distinctRU;

            // }
            // else if (typevlaue == 'N') {
            //   this.districts = distinctThings;
            //   this.urlist = distinctRU;

            // }
            this.LoadDistricts(); // load districts
            this.LoadurFlags(); // load areas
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
    let typevlaue: string = type;
    if (typevlaue == 'P') {
      this.pmandals = [];
      this.pvillages = [];
      this.commu.PMandal.setValue(null);
      this.commu.PVillage.setValue(null);
      if (this.commu.PDistrict.value && this.commu.PArea.value) {
        this.LoadMandals(typevlaue, this.commu.PDistrict.value, this.commu.PArea.value)
      }
    }
    else if (typevlaue == 'PE') {
      this.pemandals = [];
      this.pevillages = [];
      this.commu.PEMandal.setValue(null);
      this.commu.PEVillage.setValue(null);
      if (this.commu.PEDistrict.value && this.commu.PEArea.value) {
        this.LoadMandals(typevlaue, this.commu.PEDistrict.value, this.commu.PEArea.value)
      }
    }
    else if (typevlaue == 'N') {
      this.nmandals = [];
      this.nvillages = [];
      this.commu.NMandal.setValue(null);
      this.commu.NVillage.setValue(null);
      if (this.commu.NDistrict.value && this.commu.NArea.value) {
        this.LoadMandals(typevlaue, this.commu.NDistrict.value, this.commu.NArea.value)
      }
    }

  }

  LoadMandals(type: string, distval: string, areaval: string) {
    let typevlaue: string = type;
   // if (this.Pincodedata.length == [].length) {
      this.showloader = true;

      const req = new InputRequest();
      req.INPUT_01 = areaval;
      req.INPUT_02 = distval;

      this.service.postData(req, "GetMandlas").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          if (typevlaue == 'P')
            this.pmandals = data.Details;
          else if (typevlaue == 'PE')
            this.pemandals = data.Details;
          else if (typevlaue == 'N')
            this.nmandals = data.Details;
        }

      },
        error => console.log(error));
    // }
    // else {
    //   if (typevlaue == 'P') {
    //     this.pmandals = this.Pincodedata.filter(m => m.id == this.commu.PArea.value);
    //     this.pmandals = this.pmandals.filter(
    //       (thing, i, arr) => arr.findIndex(t => t.mmC_CODE === thing.mmC_CODE) === i
    //     );
    //   }
    //   else if (typevlaue == 'PE') {
    //     this.pemandals = this.Pincodedata.filter(m => m.id == this.commu.PEArea.value)
    //     this.pemandals = this.pemandals.filter(
    //       (thing, i, arr) => arr.findIndex(t => t.mmC_CODE === thing.mmC_CODE) === i
    //     );
    //   }
    //   else if (typevlaue == 'N') {
    //     this.nmandals = this.Pincodedata.filter(m => m.id == this.commu.NArea.value);
    //     this.nmandals = this.nmandals.filter(
    //       (thing, i, arr) => arr.findIndex(t => t.mmC_CODE === thing.mmC_CODE) === i
    //     );
    //   }

    // }
  }

  MandalChange(type: string) {
    let typevlaue: string = type;

    if (typevlaue == 'P') {
      this.pvillages = [];
      this.commu.PVillage.setValue(null);
      if (this.commu.PDistrict.value && this.commu.PMandal.value) {
        this.LoadVillages(typevlaue, this.commu.PDistrict.value, this.commu.PMandal.value)
      }
    }
    else if (typevlaue == 'PE') {
      this.pevillages = [];
      this.commu.PEVillage.setValue(null);
      if (this.commu.PEDistrict.value && this.commu.PEMandal.value) {
        this.LoadVillages(typevlaue, this.commu.PEDistrict.value, this.commu.PEMandal.value)
      }
    }
    else if (typevlaue == 'N') {
      this.nvillages = [];
      this.commu.NVillage.setValue(null);
      if (this.commu.NDistrict.value && this.commu.NMandal.value) {
        this.LoadVillages(typevlaue, this.commu.NDistrict.value, this.commu.NMandal.value)
      }
    }

  }

  LoadVillages(type: string, distval: string, manval: string) {
    this.showloader = true;
    let typevlaue: string = type;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_02": distval, "INPUT_03": manval }

    this.service.postData(obj, "GetVillages").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (typevlaue == 'P')
          this.pvillages = data.Details;
        else if (typevlaue == 'PE')
          this.pevillages = data.Details;
        else if (typevlaue == 'N')
          this.nvillages = data.Details;



      }

    },
      error => console.log(error));
  }

  LoadStates() {
    this.service.getData("GetStates").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.states = data.Details;

      }

    },
      error => console.log(error));
  }

  PresentAsPerminentChange() {
    this.hideperaadr = !this.commu.PasPerAddr.value;

    if (this.commu.PasPerAddr.value) {

    }
    else {

    }

  }

  ResetPerminentDetails() {

  }

  LoadLocationTypes() {
    this.service.getData("GetWorkLocations").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.worklocations = data.Details;

      }

    },
      error => console.log(error));
  }

  worklocationchange(i) {
    this.locations = [];
    this.locationtypeid = '';
    this.sectionshow=false;
    this.fwork.controls[i].patchValue({

      LocationName: null,
      SectionName: null,

    });


    if (this.fwork.value[i].WorkLocType) {
      this.locationtypeid = this.fwork.value[i].WorkLocType.split(":")[0];
      this.LoadLocations(this.fwork.value[i].WorkLocType.split(":")[1]);
    }
    if(this.locationtypeid == "1")
    {
      this.sectionshow=true;
    }

    this.LoadSections();
    this.LoadDesignations();
  }

  LocationChange() {
    if (this.transfer.WorkLocType.value) {

      this.locations = [];
      this.locationtypeid = '';
      this.sectionshow=false;
      this.transfer.LocationName.setValue(null);
      this.transfer.ReportManager.setValue(null);
      this.transfer.EmpDesign.setValue(null);
      this.locationtypeid = this.transfer.WorkLocType.value.split(":")[0];
      this.LoadLocations(this.transfer.WorkLocType.value.split(":")[1]);
    }
    else if (this.transfer.WorkLocType_old.value) {
      this.locations = [];
      this.locationtypeid_old = '';
      this.transfer.LocationName.setValue(null);
      this.transfer.ReportManager.setValue(null);
      this.transfer.EmpDesign.setValue(null);
      this.locationtypeid_old = this.transfer.WorkLocTypeID_old.value;
      this.LoadLocations(this.transfer.WorkLocType_old.value);

    }
    else {


      this.locations = [];
      this.locationtypeid = '';
      this.sectionshow=false;
      this.work.LocationName.setValue(null);
      this.work.ReportManager.setValue(null);
      if (this.work.WorkLocType.value) {
        this.locationtypeid = this.work.WorkLocType.value.split(":")[0];
        this.LoadLocations(this.work.WorkLocType.value.split(":")[1]);
      }
    }

  }
  odjday: any; objmonth: any; objyear: any; conydm: any;
  //   onDateSelect(Event)
  //   {
  // var obj=Event;
  // this.odjday=obj.day;
  // this.objmonth=obj.month;
  // this.objyear="****";
  // this.conydm=this.objyear+"-"+this.objmonth+"-"+this.odjday;
  // //this.employeeContactForm.controls.EmpDOB.setValue(this.datef.parse(this.conydm));
  // this.contact.EmpDOB.setValue('2021-12-13');
  //   }
  LoadLocations(loctype: string) {
    this.showloader = true;
    
    // var data = { "INPUT_01": loctype };
    // this.service.postData(data, "GetLocations").subscribe(data => {
      const req = new InputRequest();

      req.DIRECTION_ID = "61"
      req.TYPEID = "ACTIVE_WAREHOUSES";
      req.INPUT_01 = loctype;
      this.service.postData(req, "DepartmentReports").subscribe(data => {
    
    
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.locations = data.Details;

      }

    },
      error => console.log(error));
  }


  LoadRManagers() {

    this.service.getData("GetRManagers").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.rmanagers = data.Details;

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



  //Employee Transfer Code
  TransferEmployee(row) {
    this.resetallforms();
    const data = row.data;
    this.GetEmployeeDetails(data.emP_CODE, 'Emptransfer');
    this.transferEmployee.show()
  }
  FillEmployeeTransferDetails(empdata: any) {
    this.transfer.EMPCODE.setValue(empdata.emP_CODE);
    this.transfer.EmpName_old.setValue(empdata.emP_NAME);
    this.transfer.EmpDOJ_old.setValue(this.datef.parse((empdata.joininG_DATE ? empdata.joininG_DATE : "").replace("T00:00:00", "")))
    if (empdata.worK_LOCATION_TYPE_ID) {
      this.transfer.WorkLocType_old.setValue(empdata.worK_LOCATION_TYPE)
      this.transfer.WorkLocTypeID_old.setValue(empdata.worK_LOCATION_TYPE_ID)
    }
    this.LocationChange();
    if (empdata.worK_LOCATION_CODE) {
      this.transfer.LocationName_old.setValue(empdata.worK_LOCATION)
      this.transfer.Locationid_old.setValue(empdata.worK_LOCATION_CODE)
    }
    this.transfer.SectionName_old.setValue(empdata.section + ":" + empdata.sectioN_NAME)
    //this.transfer.SectionName_old.setValue(empdata.sectioN_NAME)
    this.transfer.EmpDesign_old.setValue(empdata.designation)
    this.transfer.ReportManager_old.setValue(empdata.reportinG_OFFICER_NAME)
    this.transfer.IsEmpActive_old.setValue(empdata.iS_ACTIVE == 'Y' ? '1' : (empdata.iS_ACTIVE == 'N' ? '0' : null))
    this.transfer.EmpRemarks_old.setValue(empdata.remarks)
    this.transfer.EmpDesignID_old.setValue(empdata.designatioN_ID)


  }

  uploadFile(event) {
    this.seldocpath = "";
    this.seldoctype = "";
    this.Authstatus = 0;
    this.AadharAuthstatus = 0;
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

      if (filesize > 10615705) {
        Swal.fire('info', 'File size must be upto 10 MB', 'info');
        return false;
      }
      this.seldoccat = filetype;
      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype = 'IMAGE';
      else
        this.seldoctype = 'PDF';

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat);
          const blobUrl = URL.createObjectURL(blob);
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
      formData.append('pagename', "Employee_TransferCopy");

      this.service.UploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldocpath = '';
            //this.progressbar = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
            if (event.type === HttpEventType.UploadProgress)
              this.progress = Math.round(100 * event.loaded / event.total);
            else if (event.type === HttpEventType.Response) {
              this.message = 'Upload success.';
              this.uploadFinished(event.body, "EMP_TDOC");


            }
          }

        });


    }
  };

  preview_pohoto:any;
  progressP:any;
  dname:any;preview_PhyHCdoc:any;doc_change:boolean=false;
  uploadFileP(event,docName:any) {
    this.dname=docName;
    this.seldocpath = "";
    this.seldoctype = ""; 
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
          
          if(this.dname=="P") 
          {
            this.preview_PhyHCdoc = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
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
            
             if(this.dname=="P")
            {
              this.progressP = Math.round(100 * event.loaded / event.total);
            }
                     
          }            
          else if (event.type === HttpEventType.Response) {
            this.doc_change = true;          
            
           if(this.dname=="P")
            {
              this.messageP = 'Upload success.';
              this.uploadFinished(event.body, "P");
              
            } 
                  
          }
        }
        });
    }
  };
  messageP:any;
  SubmitTransferDetails() {
    this.worksubmi = true;
    // stop here if form is invalid
    if (this.employeetrnsferForm.invalid) {
      return false;
    }

    if (!this.transfer.EMPCODE.value) {
      Swal.fire('warning', "Employee Code Is Not Generated", 'warning');
      return false;
    }

    if (this.transfer.WorkLocType.value == '1' && !this.transfer.SectionName.value) {
      Swal.fire('warning', "Please Section Name", 'warning');
      return false;
    }

    // if (this.datef.GreaterEqualDate(this.transfer.Relievedate.value, this.transfer.ReportingDate.value)) {
    //   Swal.fire('warning', "Reporting Date Shoud be greater than Relieving Date", 'warning');
    //   return false;
    // }
    if (!this.Authstatus) {
      if (!this.transfer.EmpTranferDOC.value) {
        Swal.fire('warning', "Please upload Transfer Order Copy", 'warning');
        return false;
      }
    }

    this.showloader = true;

    const req = new InputRequest();

    req.INPUT_01 = this.transfer.WorkLocTypeID_old.value;
    req.INPUT_02 = this.transfer.Locationid_old.value;
    req.INPUT_03 = this.transfer.SectionName_old.value.split(":")[0];
    req.INPUT_04 = this.transfer.WorkLocType.value.split(":")[0];
    req.INPUT_05 = this.transfer.LocationName.value.split(":")[0];
    req.INPUT_06 = this.transfer.SectionName.value;
    req.INPUT_07 = this.transfer.ReportManager.value;
    req.INPUT_08 = this.datef.format(this.transfer.Relievedate.value);
    req.INPUT_09 = this.datef.format(this.transfer.ReportingDate.value);
    req.INPUT_10 = null;// Transfer reason
    req.INPUT_11 = null;// Transfer remarks
    req.INPUT_12 = this.logUserrole;
    req.INPUT_13 = this.transfer.EMPCODE.value;
    // req.INPUT_14 = this.transfer.EmpTranferDOC.value;
    if (this.Authstatus == 0) {
      req.INPUT_14 = this.transfer.EmpTranferDOC.value;
    }
    if (this.Authstatus == 1) {
      req.INPUT_14 = this.Docpath;

    }
    req.INPUT_15 = this.datef.format(this.transfer.EmpDOJ_old.value);
    req.INPUT_16 = this.transfer.EmpName_old.value;
    req.INPUT_17 = this.transfer.LocationName.value.split(":")[1];
    req.INPUT_18 = this.transfer.EmpDesign.value;
    req.INPUT_19 = this.transfer.EmpDesignID_old.value;



    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "Web";

    this.service.postData(req, "SaveEmpTransferWorkDetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          this.transferEmployee.hide();
          this.LoadEmployeeList();

          Swal.fire('success', "Employee Transfer Details Saved Successfully !!!", 'success');

        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }

  Docpriview(val) {

    // const blob = this.service.s_sd((val).split(',')[1], this.seldoccat);
    // const blobUrl = URL.createObjectURL(blob);
    // this.preview = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
    //this.preview = this.sanitizer.bypassSecurityTrustUrl(val);
    //this.preview = this.preview.changingThisBreaksApplicationSecurity;
    this.previewModal.show();

  }


  //// DigiLocker code
  filetype: any;
  CallDigilock(doc) {
    if (!this.FilesDD && !this.UploadFilesDD) {
      this.showloader = true;
      var pagename = "Employee_TransferCopy";
      //this.digiservice.Digilock(pagename,(function(a) {
      this.digiservice.Digilock(pagename, (a, b) => {
        if (b != "101") {
          this.filetype = doc;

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






  hideAadhaFilesList() {
    this.aAdharFilesList.hide();
  }
  ShowFiles(val, mimer, num, name) {
    this.showloader = true;
    this.digiservice.ShowFiles(val, mimer, num, name, this.Accesstoken, (a, b) => {
      this.Docpath = a;
      this.decryptFile1(this.Docpath);
      this.uri = b;

      this.viewbtnname = name.substring(0, 5);
      if (this.filetype == "uid") {
        if (this.viewbtnname == "Aadha") {
          this.FilesList.hide();
          this.AadharAuthstatus = "1";
          this.Authstatus = "";
        }
        else {
          this.FilesList.show();
          this.Authstatus = "";
          this.AadharAuthstatus = "";
          Swal.fire('info', "Select only Aadhar", 'info');
        }
      }
      else {
        this.Authstatus = "1";
        this.AadharAuthstatus = "";
        this.FilesList.hide();
      }

      this.showloader = false;
    });
  }



  pincde: any;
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
  datebt = []; year: any; month: any; day: any; splitdob: any; hno: any; strt: any; digaadh: any; lstdigt: any; checkvar: any;
  GetDetails(uri) {
    this.checkvar = "";
    this.showloader = true;
    this.digiservice.GetDetails(uri, this.Accesstoken, (a) => {
      console.log(a);
      if (a.Status == "Success") {

        //this.Details=a.CertIssuerData.Certificate.IssuedTo.Person;
        if (this.viewbtnname == "Aadha") {
          this.name = a.CertIssuerData.KycRes.UidData.Poi.name;
          this.gender = a.CertIssuerData.KycRes.UidData.Poi.gender;
          this.dob = a.CertIssuerData.KycRes.UidData.Poi.dob;
          this.pincde = a.CertIssuerData.KycRes.UidData.Poa.pc;
          this.hno = a.CertIssuerData.KycRes.UidData.Poa.house;
          this.strt = a.CertIssuerData.KycRes.UidData.Poa.street;
          this.digaadh = a.CertIssuerData.KycRes.UidData.uid;
          this.lstdigt = this.digaadh.substring(8, 12);

          this.employeeContactForm.controls.EmpName.setValue(this.name);
          if (this.gender == "M") {
            this.employeeContactForm.controls.EmpGender.setValue('1');
          }
          else if (this.gender == "F") {
            this.employeeContactForm.controls.EmpGender.setValue('2');
          }
          else {
            this.employeeContactForm.controls.EmpGender.setValue('4');
          }
          var datebt = this.dob.split('-');
          this.day = datebt[0];
          this.month = datebt[1];
          this.year = datebt[2];
          this.splitdob = this.year + "-" + this.month + "-" + this.day;
          this.employeeContactForm.controls.EmpDOB.setValue(this.datef.parse(this.splitdob));
          this.employeeCommuForm.controls.PPincode.setValue(this.pincde);
          this.employeeCommuForm.controls.PHNO.setValue(this.hno);
          this.employeeCommuForm.controls.PStrName.setValue(this.strt);
          this.employeeCommuForm.controls.Adhlstchck.setValue(this.lstdigt);

          this.employeeContactForm.controls['EmpDOB'].disable();
          this.employeeCommuForm.controls['PPincode'].disable();
          this.employeeCommuForm.controls['PHNO'].disable();
          this.employeeCommuForm.controls['PStrName'].disable();
          this.employeeContactForm.controls['EmpGender'].disable();
          this.employeeContactForm.controls['EmpName'].disable();

          this.PincodeDetails('P');
          this.checkvar = "1";
        }

        else {
          this.name = a.CertIssuerData.Certificate.IssuedTo.Person.name;
          this.gender = a.CertIssuerData.Certificate.IssuedTo.Person.gender;
          this.dob = a.CertIssuerData.Certificate.IssuedTo.Person.dob;
        }



        this.showloader = false;
        //this.DetailList.show();

      }
      else {
        this.showloader = false;
      }
    });
  }


  AadharAccesstoken: any;
  AadhGetDetails(uri) {
    this.showloader = true;
    this.digiservice.GetDetails(uri, this.Accesstoken, (a) => {
      console.log(a);
      if (a.Status == "Success") {

        //this.Details=a.CertIssuerData.Certificate.IssuedTo.Person;
        if (this.aadhviewbtnname == "Aadha") {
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
        //        this.DetailList.show();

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


  AadhDocDivClick(val) {
    this.AadhIssuedDocView = val;
  }


  hideFilesList() {
    this.FilesList.hide();
  }

  hideDetailList() {
    this.DetailList.hide();

  }

  Worklocationlist:any[];
  GetEmpWorkLocationDetailsview(emP_CODE: string) {
     
    const req = new InputRequest();
    req.INPUT_01 =emP_CODE;
    // var data = { 'INPUT_01': this.f.EmpAadhaar.value };
    this.service.postDataHome(req, "GetMultiplelocation").subscribe(data => {


      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Worklocationlist = data.Details;
         

      }
      


    },
      error => console.log(error));


  }
  scom:any[];
  GetSubCategory() {
     
    const req = new InputRequest();
    req.TYPEID ="SUB_COMMUNITY";
    req.DIRECTION_ID ="1";
    this.service.postData(req, "GetRegionMasterDetails").subscribe(data => {


      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.scom = data.Details;
         

      }
      


    },
      error => console.log(error));


  }

  
  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }

  
  Inactivemaster:any[];
  getInactiveReasonlist() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = "Emp_Inactive_Reason";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Inactivemaster = data.Details;
        this.showloader = false; 
       

      }
      else {
        this.showloader = false; 
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));

  }
  SubmitInactive()
  {
    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID="40";
    req.TYPEID="101";
    req.INPUT_01 =this.vempcode;
    req.INPUT_02=this.datef.format(this.empina.inadate.value);
    req.INPUT_03=this.empina.Reason.value;
    req.INPUT_04=this.empina.Remarks.value;
    this.service.postData(req, "CashReceipt40").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) { 
          Swal.fire('success', "Employee (" +this.vempcode+") Inactivated SUccessfully  !!!", 'success');
          
this.InactiveModal.hide();
this.reloadCurrentRoute();

           
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }
       

      }
      else {
        this.showloader = false; 
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
  }

  IsPhyHC:any;
  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }



  ViewEmployee(row) {
    const data = row.rowData;+
    this.GetEmpDetails_View(data);

    //this.GetEmployeeDetails(data.emP_CODE, 'view');
    //this.GetEmpFamilyDetails(data.emP_CODE, 'view');
    this.Employeeprofilemodal.show();
  }


  FamilyList = [];
  FamilyList_keys = [];

  EmpTransferList = [];
  EmpTransferList_keys = [];

  LeavesList = [];
  Leaves_List_keys = [];

  Loanslist = [];
  Loan_List_keys = [];


  propertielist = [];
  propertielist_decdoc = [];

  SuspentionList = [];
  SuspentionList_keys = [];

  IncrementList = [];
  IncrementList_keys = [];

  PunishmentList = [];
  PunishmentList_keys = [];

  ReinstatteList = [];
  ReinstatteList_keys = [];

  PromotionList = [];
  PromotionList_keys = [];

  AllocationList = [];
  AllocationList_keys = [];

  ReleivingList = [];
  ReleivingList_keys = [];



  

  GetEmpDetails_View(rowdata) {
    debugger;
    const req = new InputRequest();  

    req.DIRECTION_ID = "14";
    req.TYPEID = "ALL_SERVICE_REGISTER";

    req.INPUT_01 = rowdata.emP_CODE;
   
    req.CALL_SOURCE = "WEB";
    req.USER_NAME = this.logUsercode;

    this.showloader = true;
    this.service.postData(req, "SERVICE_PROFILE").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401")
      { Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}  
       if (data.StatusCode == "100")
       {

        this.IncrementList = data.Details['table7'];
        if (this.IncrementList.length > 0) {
          this.IncrementList_keys = Object.keys(this.IncrementList[0]);

          const index = this.IncrementList_keys.indexOf('trX_ID');
 

                  if (index !== -1) {
                             this.IncrementList_keys.splice(index, 1);
                    }
        }


        this.EmpTransferList = data.Details['table1'];
        if (this.EmpTransferList.length > 0) {
          this.EmpTransferList_keys = Object.keys(this.EmpTransferList[0]);
          const index = this.EmpTransferList_keys.indexOf('trX_ID');
 

              if (index !== -1) {
                          this.EmpTransferList_keys.splice(index, 1);
              }
         }

        this.SuspentionList = data.Details['table2'];
        if (this.SuspentionList.length > 0) {
          this.SuspentionList_keys = Object.keys(this.SuspentionList[0]);

          const index = this.SuspentionList_keys.indexOf('trX_ID');
 

          if (index !== -1) {
            this.SuspentionList_keys.splice(index, 1);
          }
        }


        this.PunishmentList = data.Details['table3'];
        if (this.PunishmentList.length > 0) {
          this.PunishmentList_keys = Object.keys(this.PunishmentList[0]);

          const index = this.PunishmentList_keys.indexOf('trX_ID');
 

          if (index !== -1) {
            this.PunishmentList_keys.splice(index, 1);
          }
        }


        this.ReinstatteList = data.Details['table4'];
        if (this.ReinstatteList.length > 0) {
          this.ReinstatteList_keys = Object.keys(this.ReinstatteList[0]);

          const index = this.ReinstatteList_keys.indexOf('trX_ID');
 

          if (index !== -1) {
            this.ReinstatteList_keys.splice(index, 1);
          }
        }


        this.PromotionList = data.Details['table5'];
        if (this.PromotionList.length > 0) {
          this.PromotionList_keys = Object.keys(this.PromotionList[0]);
          const index = this.PromotionList_keys.indexOf('trX_ID');
 

          if (index !== -1) {
            this.PromotionList_keys.splice(index, 1);
          }
        }

        this.AllocationList = data.Details['table6'];
        if (this.AllocationList.length > 0) {
          this.AllocationList_keys = Object.keys(this.AllocationList[0]);
          const index = this.AllocationList_keys.indexOf('trX_ID');
 

          if (index !== -1) {
            this.AllocationList_keys.splice(index, 1);
          }
        }

        //Empdetails table7

        this.familylist = data.Details['table8'];
        if (this.familylist.length > 0) {
          this.FamilyList_keys = Object.keys(this.familylist[0]);
          const index = this.FamilyList_keys.indexOf('trX_ID');
 

          if (index !== -1) {
            this.FamilyList_keys.splice(index, 1);
          }
        }


        this.ReleivingList = data.Details['table9'];
        if (this.ReleivingList.length > 0) {
          this.ReleivingList_keys = Object.keys(this.ReleivingList[0]);
          const index = this.ReleivingList_keys.indexOf('trX_ID');
 

          if (index !== -1) {
            this.ReleivingList_keys.splice(index, 1);
          }
        }


        this.LeavesList = data.Details['table10'];
        if (this.LeavesList.length > 0) {
          this.Leaves_List_keys = Object.keys(this.LeavesList[0]);

          const index = this.Leaves_List_keys.indexOf('trX_ID');
       
          
          if (index !== -1) {
            this.Leaves_List_keys.splice(index, 1);
          }
          const index1 = this.Leaves_List_keys.indexOf('sR_LEAVE_TYPE');
          if (index1 !== -1) {
            this.Leaves_List_keys.splice(index1, 1);
          }
        }

        this.Loanslist = data.Details['table12'];
        if (this.Loanslist.length > 0) {
          this.Loan_List_keys = Object.keys(this.Loanslist[0]);

          const index = this.Loan_List_keys.indexOf('trX_ID');
 

          if (index !== -1) {
            this.Loan_List_keys.splice(index, 1);
          }
        }


        this.propertielist = data.Details['table11'];

        this.propertielist_decdoc = [];
        this.propertielist.forEach((val, i) => {
          this.EmployeeAnnualPropertie = {
            Orderid: val.procedinG_NO,
            Orderdate: val.procedinG_DATE,
            year: val.financiaL_YEAR,
            docnumber: val.documenT_NO,
            document: val.document,//this.decryptFile_document(val.document, val.procedinG_NO),
          };

          this.propertielist_decdoc.push(this.EmployeeAnnualPropertie);


        })

        //propertielist_decdoc
        //EmployeeAnnualPropertie


        var empdata = data.Details['table'][0];

        this.vaadhaar = empdata.uiD_MASK;
        this.vempcode = empdata.emP_CODE;
        this.vempid = empdata.emP_ID;

        this.vemptype = empdata.categorY_NAME;
        this.vempname = empdata.emP_NAME;
        this.vdesignation = empdata.designation;
        this.vgender = empdata.gendeR_NAME;
        this.vdob = (empdata.dob ? empdata.dob : "").replace("T00:00:00", "");
        this.vdoj = (empdata.joininG_DATE ? empdata.joininG_DATE : "").replace("T00:00:00", "");
        this.veducation = empdata.educatioN_QUALIFICATION;
        this.vbloodgrp = empdata.blooD_GROUP1;
        this.vemail = empdata.emaiL_ID;
        this.vmobile = empdata.mobilE_NUMBER;
        this.vecno = empdata.emergencY_CONTACT_NO;
        this.vexpears = empdata.experiancE_YEARS;
        this.vexmonths = empdata.experiancE_MONTH;
        this.vnationality = empdata.nationality;
        this.vreligion = empdata.religion;
        this.vcommunity = empdata.communitY_NAME;
        this.vmstatus = empdata.martiaL_STATUS;
        this.vspouname = empdata.spousE_NAME;
        this.vanaadate = (empdata.anniversarY_DATE ? empdata.anniversarY_DATE : "").replace("T00:00:00", "");
        this.decryptFile(empdata.emP_PHOTO);
        this.vaadhaarphoto = empdata.emP_PHOTO;

        this.vpdistrict = empdata.preS_DISTRICT_NAME;
        this.vpru = empdata.preS_RURAL_URBAN_NAME;
        this.vpmandal = empdata.preS_MMC_NAME;
        this.vpvillage = empdata.preS_WARD_VILLAGE_NAME;
        this.vphno = empdata.preS_HOUSE_NO;
        this.vpstreett = empdata.preS_STREET_NAME;
        this.vplanmark = empdata.preS_LAND_MARK;
        this.vppincode = empdata.preS_PINCODE;

        this.vpedistrict = empdata.perM_DISTRICT_NAME;
        this.vperu = empdata.perM_RURAL_URBAN_NAME;
        this.vpemandal = empdata.perM_MMC_NAME;
        this.vpevillage = empdata.perM_WARD_VILLAGE_NAME;
        this.vpehno = empdata.perM_HOUSE_NO;
        this.vpestreett = empdata.perM_STREET_NAME;
        this.vpelanmark = empdata.perM_LAND_MARK;
        this.vpepincode = empdata.perM_PINCODE;

        this.vnstate = empdata.nativE_STATE_NAME;
        this.vndistrict = empdata.nativE_DISTRICT_NAME;
        this.vnru = empdata.nativE_RURAL_URBAN_NAME;
        this.vnmandal = empdata.nativE_MMC_NAME;
        this.vnvillage = empdata.nativE_WARD_VILLAGE_NAME;
        this.vnhno = empdata.nativE_HOUSE_NO;
        this.vnstreett = empdata.nativE_STREET_NAME;
        this.vnlanmark = empdata.nativE_LAND_MARK;
        this.vnpincode = empdata.nativE_PINCODE;

        this.vloctype = empdata.worK_LOCATION_TYPE;
        this.vlocname = empdata.worK_LOCATION;
        this.vsectionname = empdata.sectioN_NAME;
        this.vrmanager = empdata.reportinG_OFFICER_NAME;
        this.vastatus = empdata.iS_ACTIVE;

        this.vifsccode = empdata.ifsC_CODE;
        this.vaccname = empdata.accounT_HOLDER_NAME;
        this.vaccno = empdata.accounT_NUMBER_MASK;
        this.vbankname = empdata.banK_NAME;
        this.vbranch = empdata.banK_BRANCH;

        this.vuanno = empdata.uaN_NO;
        this.vpfno = empdata.pF_NO;
        this.vpfdate = (empdata.pF_DATE ? empdata.pF_DATE : "").replace("T00:00:00", "");
        this.vpfoffice = empdata.pF_OFFICE;
        this.vpfaccno = empdata.pF_AC_NO;
        this.vpanno = empdata.paN_NO;


        this.V_Height = empdata.height;
        this.V_Mothertongue = empdata.motheR_TONGUE;
        this.V_Nativeplace = empdata.emP_NATIVE_PLACE;
        this.V_identification1 = empdata.marK_IDENTIFICATION1;
        this.V_identification2 = empdata.marK_IDENTIFICATION2;



      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));


  }


}