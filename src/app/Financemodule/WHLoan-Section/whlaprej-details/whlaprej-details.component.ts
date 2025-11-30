import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AgGridAngular } from 'ag-grid-angular';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { WHBEditBtnCRendererComponent } from 'src/app/custome-directives/whbankeditbtn-render.component';
import { InputRequest, EmployeeSalaryInputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-whlaprej-details',
  templateUrl: './whlaprej-details.component.html',
  styleUrls: ['./whlaprej-details.component.css']
})
export class WHLAPREJDetailsComponent implements OnInit {




  // logUsercode: string = sessionStorage.getItem("logUserCode");
  // loguserrole: string = sessionStorage.getItem("logUserrole");
  // ispwdchanged: string = sessionStorage.getItem("logUserisChnagePassword");
  // loguserid: string = sessionStorage.getItem("logUserworkLocationCode");


  loguseradmin: string = sessionStorage.getItem("logUserAdmin");

  logUserrole: string = sessionStorage.getItem("logUserrole");
  Worklocname = sessionStorage.getItem("logUserworkLocationName");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  workLocationType = sessionStorage.getItem("logUserworkLocationType");
  SecCode: string = sessionStorage.getItem("logUserSectionID");
  Secname: string = sessionStorage.getItem("logUserSectionName");

  // columnDefs = [

  //   { headerName: 'S.No', width: 90, cellRenderer: 'rowIdRenderer', floatingFilter: false, },
  //   { headerName: 'Request Id', width: 90, cellRenderer: 'requesT_ID', floatingFilter: false, },
  //   { headerName: 'From Department', width: 200, field: 'department' },
  //   { headerName: 'Location Name', width: 200, field: 'constructioN_LOCATION_NAME' },
  //   { headerName: 'Requested Date', width: 200, field: 'inserteD_ON' },
  //   {
  //     headerName: 'Action',unSortIcon: false,field:'status', cellRenderer: 'buttonRenderer',
  //     cellRendererParams: 
  //     {
  //       nextClick: this.EditBankStatus.bind(this),
  //     historyClick: this.History.bind(this)
  //     },
  //   }


  columnDefs = [


    { headerName: 'S.No', width: 90, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    { headerName: 'Request Id', maxWidth: 150, field: 'requesT_ID', cellRenderer: 'actionrender' },
    { headerName: 'From Department', width: 150, field: 'department' },
    { headerName: 'Location Name', width: 150, field: 'constructioN_LOCATION_NAME' },
    { headerName: 'Requested Date', width: 150, field: 'inserteD_ON' }
    // {
    //   headerName: 'Action',unSortIcon: false, field: 'status', width: 200, cellRenderer: 'buttonRenderer',
    //   cellRendererParams:
    //   {
    //     nextClick: this.EditBankStatus.bind(this),
    //     historyClick: this.History.bind(this),
    //     previewClick: this.previewfun.bind(this),

    //   },
    // }
  ];



  showloader: boolean = false; APRSubmit: boolean = false; PushSubmit: boolean = false;
  gridApi: any;
  gridColumnApi: any;
  defaultColDef: any = [];
  frameworkComponents: any;
  public components;
  WHCREQDetailsLi: any = [];
  sections: any = [];
  REQID: string;
  Sectionval = "";
  APREJval = "";
  WHRemarks = "";
  forwardeddivs: boolean = false;

  // Approve or Reject Properties
  APRLocTli: any = []; APRForli: any = []; APRDesigli: any = []; APREMPli: any = []; Rejhide: boolean = true;

  // @ViewChild('addModal') public addModal: ModalDirective;
  @ViewChild('DsApprovalModal') public DsApprovalModal: ModalDirective;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('historyempModal') historyempModal: ModalDirective;
  @ViewChild('mrPreviewModal') mrPreviewModal: ModalDirective;
  @ViewChild('WHAPRModal') WHAPRModal: ModalDirective;
  @ViewChild('WHPUSHModal') WHPUSHModal: ModalDirective;

  constructor(
    private fb: FormBuilder,
    private service: CommonServices, private router: Router,
  ) {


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
    this.frameworkComponents = {
      buttonRenderer: WHBEditBtnCRendererComponent,
    }

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {
        var eSpan3 = document.createElement('div');
        if (params.data.status == "0") {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
            '<span class="dropdown-item text-center nextClick" ><i class="fa fa-eye"></i>Approve/Reject</span>' +
            '<span class="dropdown-item text-center pushbackClick" ><i class="fa fa-eye"></i>Pushback</span>' +
            '<span class="dropdown-item text-center historyClick"><i class="fa fa-eye"></i>History</span>' +
            '<span class="dropdown-item text-center previewClick"><i class="fa fa-eye"></i>Preview</span>' +
            '</div>';
        }
        else {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
            '<span class="dropdown-item text-center historyClick"><i class="fa fa-eye"></i>History</span>' +
            '<span class="dropdown-item text-center previewClick"><i class="fa fa-eye"></i>Preview</span>' +
            '</div>';
        }

        return eSpan3;
      }
    };

  }

  ngOnInit(): void {
    this.LoadWHLREQDetailsLi();
  }
  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center nextClick" || params.event.target.classList.value == "fa fa-close") {
        this.EditBankStatus(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center pushbackClick" || params.event.target.classList.value == "fa fa-close") {
        this.Pushbackstatus(params);
      }

      if (params.event.target.classList.value == "dropdown-item text-center historyClick" || params.event.target.classList.value == "fa fa-eye") {
        this.History(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center previewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.previewfun(params);
      }
    }
  }
  
  BackWHcons(){
    //this.router.navigate(['/WHConstructionRequest']);
    window.location.href = this.service.sidemenuurl + '/WHConstructionRequest';
  }
  CloseWHPUSHModal() {
    this.WHPUSHModal.hide();
  }
  PFDEPTID: any; PDTYPE: any; POFFICER: any; PTODeptid: any;
  Pushbackstatus(row) {
    this.REQID = row.data.requesT_ID;
    this.PFDEPTID = row.data.froM_DEPT_ID;
    this.PDTYPE = row.data.froM_DEPT_TYPE;
    this.POFFICER = row.data.officeR_CODE;
    this.PTODeptid = row.data.tO_DEPT_ID;
    this.WHPUSHModal.show();
  }

  pushsubmit() {
    this.PushSubmit = true;

    if (this.WHpushFORM.invalid) {
      return false;
    }

    Swal.fire({
      title: 'Are you sure ? Do you want to Pushback this WareHouse Request Details.',
      showCancelButton: true,
      confirmButtonText: `Pushback`,
    }).then((result) => {
      if (result.isConfirmed) {
        const req = new InputRequest();  
        req.TYPEID = "112";
        req.INPUT_01 = this.REQID;
        req.INPUT_02 = this.PFDEPTID;
        req.INPUT_04 = this.pushf.pushremarks.value;//remarks
        req.INPUT_05 = this.workLocationType;//department type
        req.INPUT_06 = this.POFFICER;//officer code
        req.INPUT_10 = this.PDTYPE;
        req.INPUT_11 = this.PTODeptid;
        req.USER_NAME = this.logUsercode;
        req.CALL_SOURCE = "WEB";
        this.service.postData(req, "WHSaveemployeeloanApproveDetails").subscribe(data => {
          this.empaddarray = data;
          if (this.empaddarray.StatusCode == "100") {
            this.showloader = false;
            this.WHPUSHModal.hide(); this.LoadWHLREQDetailsLi();
            Swal.fire("success", data.StatusMessage, "success");
          }
          else {
            this.showloader = false;
            Swal.fire("info", data.StatusMessage, "info");
          }
        },
          error => console.log(error));
      }
      else {
        this.WHPUSHModal.hide();
      }
    })

  }

  get pushf() {
    return this.WHpushFORM.controls;
  }

  WHpushFORM = this.fb.group({
    pushremarks: ['', Validators.required]
  });

  // Approve or reject dropdowns

  get aprf() {
    return this.WHAPRFORM.controls;
  }

  WHAPRFORM = this.fb.group({
    dsApproverej: [''],
    loctionName: [''],
    dsSectionName: [''],
    dsDesigName: [''],
    dsOffName: [''],
    dsoffremarks: ['']
  });
  CloseWHAPRModal() {
    this.WHAPRModal.hide();
  }
  GETLocationTypes() {
    this.service.getData("GetWorkLocations").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.APRLocTli = data.Details;
      }
    },
      error => console.log(error));
  }

  APRLOCchange() {
    this.APRLoadSections();
  }

  APRLoadSections() {
    this.APRForli = null; this.APRDesigli = null; this.APREMPli = null;
    this.aprf.dsSectionName.setValue('');
    this.aprf.dsDesigName.setValue('');
    this.aprf.dsOffName.setValue('');
    const req = new InputRequest();  
    req.INPUT_01 = this.aprf.loctionName.value;
    this.service.postData(req, "Getregionsections").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.APRForli = data.Details;
      }
    },
      error => console.log(error));
  }

  Aprsectionchange() {
    this.Aprgetdesignations();
  }

  Aprgetdesignations() {
    this.APRDesigli = null; this.APREMPli = null;
    this.aprf.dsDesigName.setValue('');
    this.aprf.dsOffName.setValue('');
    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "DD_OFFICER_NAME";
    req.INPUT_01 = this.aprf.loctionName.value;
    req.INPUT_02 = this.aprf.dsSectionName.value;
    req.USER_NAME = this.logUsercode;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.APRDesigli = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.APRDesigli = null;
      }
    },
      error => console.log(error));

  }
  dsApproverejch() {
    if (this.aprf.dsApproverej.value == "1") {
      this.Rejhide = true;
    }
    else if (this.aprf.dsApproverej.value == "0") {
      this.Rejhide = false;
    }
  }

  APRdesignch() {
    this.APREMPli = null; this.aprf.dsOffName.setValue('');
    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "DD_DESIGNATION";
    req.INPUT_01 = this.aprf.dsDesigName.value;
    req.INPUT_02 = this.aprf.dsSectionName.value;
    req.INPUT_03 = this.aprf.loctionName.value;
    req.USER_NAME = this.logUsercode;

    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.APREMPli = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.APREMPli = null;
      }
    },
      error => console.log(error));
  }

  Aprejsubmit() {

    this.APRSubmit = true;

    const req = new InputRequest();  

    if (this.aprf.dsApproverej.value == "" || this.aprf.dsApproverej.value == null || this.aprf.dsApproverej.value == undefined) {
      Swal.fire("info", "Please select Approve or Reject", "info"); return;
    }
    if (this.aprf.dsApproverej.value == "1") {

      if (this.aprf.loctionName.value == "" || this.aprf.loctionName.value == null || this.aprf.loctionName.value == undefined) {
        Swal.fire("info", "Please select location type", "info"); return;
      }
      if (this.aprf.dsSectionName.value == "" || this.aprf.dsSectionName.value == null || this.aprf.dsSectionName.value == undefined) {
        Swal.fire("info", "Please select Section", "info"); return;
      }
      if (this.aprf.dsDesigName.value == "" || this.aprf.dsDesigName.value == null || this.aprf.dsDesigName.value == undefined) {
        Swal.fire("info", "Please select Designation", "info"); return;
      }
      if (this.aprf.dsOffName.value == "" || this.aprf.dsOffName.value == null || this.aprf.dsOffName.value == undefined) {
        Swal.fire("info", "Please select Employee Name", "info"); return;
      }

      req.TYPEID = "108";
      req.INPUT_01 = this.REQID;
      req.INPUT_02 = this.aprf.dsSectionName.value;
      req.INPUT_04 = this.aprf.dsoffremarks.value;
      req.INPUT_05 = this.aprf.loctionName.value;
      req.INPUT_06 = this.aprf.dsOffName.value;
      req.INPUT_07 = this.workLocationType;
    }
    if (this.aprf.dsApproverej.value == "0") {
      req.TYPEID = "109";
      req.INPUT_01 = this.REQID;
      if (this.workLocationType.toUpperCase() == "HEAD OFFICE") {
        req.INPUT_02 = this.SecCode;
      }
      else {
        req.INPUT_02 = this.workLocationCode;
      }
      // req.INPUT_02 = this.SecCode;
      req.INPUT_04 = this.aprf.dsoffremarks.value;
      req.INPUT_05 = this.workLocationType;
    }

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "WHSaveemployeeloanApproveDetails").subscribe(data => {
      this.empaddarray = data;
      if (this.empaddarray.StatusCode == "100") {
        this.showloader = false;
        this.WHAPRModal.hide();
        Swal.fire("success", data.StatusMessage, "success");
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
  }

  WHLoanApprovalpreviewForm = this.fb.group({
    dsApproverej: [''],
    dsSectionName: [''],
    dsDesigName: [''],
    dsOffName: [''],
    ddsoffremarks: [''],
    photo: ['']
  });

  base64sstringpath: any;
  certificates() {

    this.base64sstringpath = this.WHLoanApprovalpreviewForm.controls.photo.value;
    this.decryptFile(this.base64sstringpath);
  }

  downloadPdf(base64String, fileName) {
    const source = base64String;//`data:application/pdf;base64,${base64String}`;
    const link = document.createElement("a");
    link.href = source;
    link.download = `${fileName}.pdf`
    link.click();
  }

  decryptFile(imagepth: string) {
    if (imagepth) {
      //this.pdf="wwwroot\\MedicalReimbursementRequest\\14-06-2021\\sample_14_06_2021_10_49_59.pdf";
      this.service.decryptFile(imagepth, "DecryptFile")
        .subscribe(data => {
          var ext = imagepth.split('.').pop();
          var filename = imagepth.replace(/^.*[\\\/]/, '');
          if (ext == "pdf") {
            this.downloadPdf(data.docBase64, filename);
          }
          else {
            var newTab = window.open();
            newTab.document.body.innerHTML = '<img src=' + data.docBase64 + ' width="100%" height="100%">';

          }

        },
          error => {
            console.log(error);
          });
    }
    else {

    }
  }
  bankname: any; bankholname: any; accno: any; ifsc: any; bankbranch: any; statname: any; remarks: any;
  reqamount: any; empcode: any; empname: any; whcpcty; any; whconstrtaraa: any;
  previewfun(row) {

    this.forwardeddivs = true;
    const data = row.data;
    this.WHLoanApprovalpreviewForm.controls.photo.setValue(row.data.reQ_DOCUMENT);
    this.REQID = data.requesT_ID;
    this.APREJval = null;
    this.bankname = data.banK_NAME;
    this.bankholname = data.accounT_HOLDER_NAME
    this.accno = data.banK_ACCOUNT_NUM;
    this.ifsc = data.ifsC_CODE;
    this.bankbranch = data.banK_BRANCH;
    this.mrPreviewModal.show();
    this.statname = data.requesT_STATUS;
    this.remarks = data.remarks;
    this.reqamount = data.estimatioN_AMOUNT;
    this.empcode = data.emP_CODE;
    this.empname = data.emP_NAME;
    this.whcpcty = data.wH_CONS_CAPACITY;
    this.whconstrtaraa = data.wH_CONS_AREA;
  }

  EditBankStatus(row) {
    this.WHAPRFORM.reset();
    const data = row.data;
    this.REQID = data.requesT_ID;
    this.GETLocationTypes();
    this.WHAPRModal.show();
  }

  hidehistorymasterModal() {
    this.historyempModal.hide();
  }
  hidepreviewTaxModal() {
    this.WHLoanApprovalpreviewForm.reset();
    this.mrPreviewModal.hide();

  }

  EDITBDetails() {

  }

  Sectionch() {
    this.APREJval = null;
  }
  whloanapprejApprovalform = this.fb.group({
    dsApproverej: [''],
    dsSectionName: [''],
    dsDesigName: [''],
    dsOffName: [''],
    dsoffremarks: ['']
  })
  CloseDsApprovalModal() {
    this.DsApprovalModal.hide();
  }
  sectionchange() {
    this.Designationlist = [];
    this.whloanapprejApprovalform.controls.dsDesigName.setValue('');

    this.whloanapprejApprovalform.controls.dsOffName.setValue('');
    this.getdesignations();
    //this.nameslist();

  }
  Designationlist: [];
  getdesignations() {

    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "DD_DESIGNATION";
    req.INPUT_01 = this.whloanapprejApprovalform.controls.dsSectionName.value;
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

  approverejectfun(apprejval) {
    // if (this.Secname == "High Level Management") {

    //   if (apprejval == "1" || apprejval == "0") {
    //     this.forwardeddivs = false;
    //   }
    // }

    // else {
    if (apprejval == "1") {

      this.sections = [];
      this.Designationlist = [];
      this.whloanapprejApprovalform.controls.dsSectionName.setValue('');
      this.whloanapprejApprovalform.controls.dsDesigName.setValue('');
      this.whloanapprejApprovalform.controls.dsOffName.setValue('');
      this.LoadSections();
      this.forwardeddivs = true;

    }
    else {

      this.sections = [];
      this.Designationlist = [];
      this.whloanapprejApprovalform.controls.dsSectionName.setValue('');
      this.whloanapprejApprovalform.controls.dsDesigName.setValue('');
      this.whloanapprejApprovalform.controls.dsOffName.setValue('');
      this.LoadSections();
      this.forwardeddivs = false;

    }
  }


  //}
  EClosemodal() {
    this.sections = null;
    this.Sectionval = null;
    this.APREJval = null;
    this.WHRemarks = null;
    this.DsApprovalModal.hide();
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.WHCREQDetailsLi);
  }
  empaddarray: any;

  submit() {
    this.showloader = true;
    if (this.Secname == "High Level Management") {
      this.forwardeddivs = false;
      if (this.whloanapprejApprovalform.controls.dsApproverej.value == "" || this.whloanapprejApprovalform.controls.dsApproverej.value == null || this.whloanapprejApprovalform.controls.dsApproverej.value == undefined) {
        Swal.fire("info", "Please Select Approve/Reject", "info");
        this.showloader = false;
        return;
      }
      if (this.whloanapprejApprovalform.controls.dsoffremarks.value == "" || this.whloanapprejApprovalform.controls.dsoffremarks.value == null || this.whloanapprejApprovalform.controls.dsoffremarks.value == undefined) {
        Swal.fire("info", "Please Enter Remarks", "info");
        this.showloader = false;
        return;
      }


    }
    else {


      if (this.whloanapprejApprovalform.controls.dsApproverej.value == "" || this.whloanapprejApprovalform.controls.dsApproverej.value == null || this.whloanapprejApprovalform.controls.dsApproverej.value == undefined) {
        Swal.fire("info", "Please Select Approve/Reject", "info");
        this.showloader = false;
        return;
      }
      if (this.whloanapprejApprovalform.controls.dsApproverej.value == "1") {
        this.forwardeddivs = true;
        if (this.whloanapprejApprovalform.controls.dsSectionName.value == "" || this.whloanapprejApprovalform.controls.dsSectionName.value == null || this.whloanapprejApprovalform.controls.dsSectionName.value == undefined) {
          Swal.fire("info", "Please select Section Name", "info");
          this.showloader = false;
          return;
        }
        if (this.whloanapprejApprovalform.controls.dsoffremarks.value == "" || this.whloanapprejApprovalform.controls.dsoffremarks.value == null || this.whloanapprejApprovalform.controls.dsoffremarks.value == undefined) {
          Swal.fire("info", "Please Enter Remarks", "info");
          this.showloader = false;
          return;
        }


        if (this.whloanapprejApprovalform.controls.dsOffName.value == "" || this.whloanapprejApprovalform.controls.dsOffName.value == null || this.whloanapprejApprovalform.controls.dsOffName.value == undefined) {
          Swal.fire("info", "Please Select OfficerName", "info");
          this.showloader = false;
          return;
        }

        if (this.whloanapprejApprovalform.controls.dsDesigName.value == "" || this.whloanapprejApprovalform.controls.dsDesigName.value == null || this.whloanapprejApprovalform.controls.dsDesigName.value == undefined) {
          Swal.fire("info", "Please Select Designation", "info");
          this.showloader = false;
          return;
        }
      }
      if (this.whloanapprejApprovalform.controls.dsApproverej.value == "0") {
        this.forwardeddivs = false;
        if (this.whloanapprejApprovalform.controls.dsoffremarks.value == "" || this.whloanapprejApprovalform.controls.dsoffremarks.value == null || this.whloanapprejApprovalform.controls.dsoffremarks.value == undefined) {
          Swal.fire("info", "Please Enter Remarks", "info");
          this.showloader = false;
          return;
        }
      }

    }
    if (this.whloanapprejApprovalform.controls.dsApproverej.value == "1") {
      const req = new EmployeeSalaryInputRequest; 

      this.showloader = true;

      req.TYPEID = "108";
      req.INPUT_01 = this.REQID;
      req.INPUT_02 = this.whloanapprejApprovalform.controls.dsSectionName.value;// this.requestcode;
      req.INPUT_04 = this.whloanapprejApprovalform.controls.dsoffremarks.value;
      req.INPUT_05 = this.whloanapprejApprovalform.controls.dsOffName.value;
      req.INPUT_06 = this.whloanapprejApprovalform.controls.dsDesigName.value;
      req.USER_NAME = this.logUsercode;
      req.CALL_SOURCE = "WEB";

      this.service.postData(req, "WHSaveemployeeloanApproveDetails").subscribe(data => {
        this.empaddarray = data;
        if (this.empaddarray.StatusCode == "100") {
          if (this.Secname == "High Level Management") {
            this.showloader = false;

            this.DsApprovalModal.hide();
            this.reloadCurrentRoute();
            Swal.fire("success", "Approved Successfully", "success");

          }
          else {
            this.showloader = false;

            this.DsApprovalModal.hide();
            Swal.fire("success", "Request Forwarded to " + this.empaddarray.Details[0].officeR_NAME, "success");
            //this.addModal.hide();

            this.reloadCurrentRoute();
          }
        }
        else {

          if (this.Secname == "High Level Management") {
            this.showloader = false;

            this.DsApprovalModal.hide();
            Swal.fire("info", "Rejected Successfully", "info");

          }
          else {
            this.showloader = false;
            Swal.fire("info", data.StatusMessage, "info");
          }
        }
      },
        error => console.log(error));
    }
    if (this.whloanapprejApprovalform.controls.dsApproverej.value == "0") {
      const req = new EmployeeSalaryInputRequest; 

      this.showloader = true;
      req.TYPEID = "109";
      req.INPUT_01 = this.REQID;//this.requestcode;
      req.INPUT_02 = this.SecCode;
      req.INPUT_03 = this.whloanapprejApprovalform.controls.dsoffremarks.value;
      req.USER_NAME = this.logUsercode;
      req.CALL_SOURCE = "WEB";

      this.service.postData(req, "WHupdateemployeeloanApproveDetails").subscribe(data => {
        this.empaddarray = data;
        if (this.empaddarray.StatusCode == "100") {

          this.showloader = false;

          this.DsApprovalModal.hide();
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
  }

  requestid: any; historylist: any;
  History(ROW): void {

    this.requestid = ROW.data.requesT_ID;
    this.showloader = true;
    // const data = row.rowData;
    const req = new InputRequest();  
    this.showloader = true;
    req.INPUT_01 = this.requestid;

    this.service.postData(req, "GetWhhistory").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.historyempModal.show();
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


  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }

  LoadWHLREQDetailsLi() {
    this.showloader = true;
    const req = new InputRequest();  
    // alert(this.workLocationType);
    if (this.workLocationType.toUpperCase() == "HEAD OFFICE") {
      req.INPUT_02 = this.SecCode;
    }
    else {
      req.INPUT_02 = this.workLocationCode;
    }

    this.service.postData(req, "GETFWHLREQUESTLIST").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.WHCREQDetailsLi = d.Details;
        this.gridApi.setRowData(this.WHCREQDetailsLi);
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }

  LoadSections() {
    this.showloader = true;
    this.service.getData("GetSections").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.showloader = false;
        this.sections = data.Details;

      }
      this.showloader = false;
    },
      error => console.log(error));
  }
}
