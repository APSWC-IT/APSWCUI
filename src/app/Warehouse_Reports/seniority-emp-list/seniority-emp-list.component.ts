import { Component, OnInit, ViewChild } from '@angular/core';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl, ValidatorFn } from '@angular/forms';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { CommonServices } from 'src/app/Services/common.services';
import { AgGridAngular } from 'ag-grid-angular';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { Router } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { HttpClient, HttpEventType } from '@angular/common/http';


@Component({
  selector: 'app-seniority-emp-list',
  templateUrl: './seniority-emp-list.component.html',
  styleUrls: ['./seniority-emp-list.component.css']
})
export class SeniorityEmpListComponent implements OnInit {




  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  Username: string = sessionStorage.getItem("logUserName");
  dynamicheader = [];
  DynamicData: any[];


  showloader: boolean = false;


  isSubmit: boolean = false;
  GridFill: any[];
  GridFillRowData: any[] = [];

  gridApi: any = [];
  defaultColDef: any = [];
  gridColumnApi: any = [];

  EmployeeForm: FormGroup;
  GetEmpForm: FormGroup;

  public components;

  constructor(private sanitizer: DomSanitizer, private formBuilder: FormBuilder, private service: CommonServices, private datef: CustomDateParserFormatter, private router: Router) {
    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };
  }
  columnDefs = [{ headerName: 'Sr No', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
  {
    headerName: 'Emp. Code', width: 200, field: 'emP_CODE', onCellClicked: this.EmpCodeClick.bind(this),
    cellRenderer: function (params) { return '<u style="color:blue">' + params.value + '</u>' }
  },
  { headerName: 'Employee Name S/Sri', width: 150, field: 'emP_NAME' },
  { headerName: 'Designation', width: 200, field: 'designation' },
  { headerName: 'Dt.of Birth', width: 150, field: 'datE_OF_BIRTH', 
    // cellRenderer: function (params) {
    //   return params.value === null?'':params.value.replace("T00:00:00", "");
    // } 
  },
  { headerName: 'Date of promotion Joining', width: 150, field: 'datE_OF_JOINING', 
  // cellRenderer: function (params) {
  //   return params.value === null?'':params.value.replace("T00:00:00", "");
  // } 
 },
  { headerName: 'Date of Retirement(60 yrs)', width: 150, field: 'datE_OF_RETIREMENT', 
  // cellRenderer: function (params) {
  //   return params.value === null?'':params.value.replace("T00:00:00", "");
  // } 
 },
  { headerName: 'Qualification', width: 150, field: 'qualification' },
  { headerName: 'Category', width: 200, field: 'category' },
  { headerName: 'Place of working', width: 100, field: 'placE_OF_WORKING' },
  { headerName: 'Region Name', width: 100, field: 'regioN_NAME' },
  { headerName: 'Additional Charge', width: 200, field: 'additionaL_CHARGE' },
  { headerName: 'Disciplinary Cases if Any', width: 150, field: 'disciplinarY_CASES_IF_ANY' },
  { headerName: 'Disciplinary Cases Remarks', width: 200, field: 'disciplinarY_CASES_IF_ANY_REMARKS' },
  {
    headerName: 'Disciplinary Cases Document', width: 200, field: 'documenT_PATH', onCellClicked: this.DisciplinaryClick.bind(this),
    cellRenderer: function (params) {
      return '<u style="color:blue">View</u>';
      //' + params.value + '
    }
  },
  //{ headerName: 'Disciplinary Cases Document', width: 100, field: 'documenT_PATH'},
  { headerName: 'Court Cases if Any', width: 100, field: 'courT_CASES_IF_ANY' },
  { headerName: 'Court Cases Remarks', width: 100, field: 'courT_CASES_IF_ANY_REMARKS' },
  {
    headerName: 'Court Cases Document', width: 200, field: 'courT_CASE_DOC', onCellClicked: this.CourtClick.bind(this),
    cellRenderer: function (params) {
      return '<u style="color:blue">View</u>';
      //' + params.value + '
    }
  },
    //{ headerName: 'Court Cases Document', width: 100, field: ''},

  ];
  ngOnInit(): void {
    this.getdesignationlist();
    this.EmployeeForm = this.formBuilder.group({
      EmpCode: [null, Validators.required],
      EmpName: [null, Validators.required],
      Designation: [null, Validators.required],
      DOB: [null, Validators.required],
      DOPJ: [null, Validators.required],
      DOR: [null, Validators.required],
      Qualification: [null, Validators.required],
      Category: [null, Validators.required],
      PoW: [null, Validators.required],
      RegionName: [null, Validators.required],
      AdditionalCharge: [null, Validators.required],
      DispCaseFlag: [null, Validators.required],
      DispCaseRem: [null, Validators.required],
      CourtCase: [null, Validators.required],
      CourtCaseRem: [null, Validators.required],
      DocUp: [null, Validators.required],
      SNO: [null, Validators.required],
      CourtCaseDocUp: [null, Validators.required],
    });
    this.GetEmpForm = this.formBuilder.group({
      EmpDesignation: [null, Validators.required],
    });
    this.GetData();
  }

  get EF() { return this.EmployeeForm.controls; }
  get ED() { return this.GetEmpForm.controls; }
  empSenList: any[];
  BindData(params) {

    //this.gridApi.refreshCells(params);

    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.empSenList);
  }
  GetData() {
    debugger
    this.GridFillRowData = [];
    this.DynamicData = [];
    const req = new InputRequest();
    req.DIRECTION_ID = "52";
    req.TYPEID = "GET_SENIORITY";
    if(this.ED.EmpDesignation.value != null && this.ED.EmpDesignation.value != "")
    {
      req.INPUT_01 =  this.ED.EmpDesignation.value; 
    }
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.empSenList = data.Details;
        this.gridApi.setRowData(this.empSenList);
      }
      else {
        this.gridApi.setRowData([]);
      }
    },
      error => console.log(error));

  }
  EmpCode: any; EmpName: any; Designation: any; DOB: any; DOPJ: any; DOR: any; Qualification: any;
  Category: any; PoW: any; RegionName: any; AdditionalCharge: any; DispCaseFlag: any; DispCaseRem: any;
  CourtCase: any; CourtCaseRem: any; DocUp: any; SNO: any; CourtCaseDocUp: any; HeadofficeBool: boolean = false;
  EmpCodeClick(event) {
    debugger
    this.EmpCode = event.node.data.emP_CODE;
    this.EmpName = event.node.data.emP_NAME;
    this.Designation = event.node.data.designation;
    this.DOB = event.node.data.datE_OF_BIRTH;
    this.DOPJ = event.node.data.datE_OF_JOINING;
    this.DOR = event.node.data.datE_OF_RETIREMENT;
    this.Qualification = event.node.data.qualification;
    this.Category = event.node.data.category;
    this.PoW = event.node.data.placE_OF_WORKING;
    if (this.PoW == "Head Office") {
      this.HeadofficeBool = true;
    }
    else {
      this.HeadofficeBool = false;
    }
    this.RegionName = event.node.data.regioN_NAME;
    this.AdditionalCharge = event.node.data.additionaL_CHARGE;
    this.DispCaseFlag = event.node.data.disciplinarY_CASES_IF_ANY;
    this.DispCaseRem = event.node.data.disciplinarY_CASES_IF_ANY_REMARKS;
    this.CourtCase = event.node.data.courT_CASES_IF_ANY;
    this.CourtCaseRem = event.node.data.courT_CASES_IF_ANY_REMARKS;
    this.DocUp = event.node.data.documenT_PATH;
    this.SNO = event.node.data.sno;
    this.CourtCaseDocUp = event.node.data.courT_CASE_DOC;
    this.EF.SNO.setValue(this.SNO);
    this.EF.EmpCode.setValue(this.EmpCode);
    this.EF.EmpName.setValue(this.EmpName);
    this.EF.Designation.setValue(this.Designation);
    // if(this.DOB != "")
    // {
    //   if(this.DOB != null)
    //   {
    //     this.EF.DOB.setValue(this.DOB.replace("T00:00:00", ""));
    //   }
    // }
    // if(this.DOPJ != "")
    // {
    //   if(this.DOPJ != null)
    //   {
    //     this.EF.DOPJ.setValue(this.DOPJ.replace("T00:00:00", ""));
    //   }
    // }
    // if(this.DOPJ != "")
    // {
    //   if(this.DOR != null)
    //   {
    //     this.EF.DOR.setValue(this.DOR.replace("T00:00:00", ""));
    //   }
    // }

    this.EF.DOB.setValue(this.datef.parse((this.DOB ? this.DOB : "").replace("T00:00:00", "")));
    this.EF.DOPJ.setValue(this.datef.parse((this.DOPJ ? this.DOPJ : "").replace("T00:00:00", "")));
    this.EF.DOR.setValue(this.datef.parse((this.DOR ? this.DOR : "").replace("T00:00:00", "")));


    // this.EF.DOB.setValue(this.DOB);
    // this.EF.DOPJ.setValue(this.DOPJ);
    // this.EF.DOR.setValue(this.DOR);
    this.EF.Qualification.setValue(this.Qualification);
    this.EF.Category.setValue(this.Category);
    this.EF.PoW.setValue(this.PoW);
    this.EF.RegionName.setValue(this.RegionName);
    this.EF.AdditionalCharge.setValue(this.AdditionalCharge);
    this.EF.DispCaseFlag.setValue(this.DispCaseFlag);
    this.EF.DispCaseRem.setValue(this.DispCaseRem);
    this.EF.CourtCase.setValue(this.CourtCase);
    this.EF.CourtCaseRem.setValue(this.CourtCaseRem);
    //this.EF.DocUp.setValue(this.DocUp);
    //this.EF.CourtCaseDocUp.setValue(this.CourtCaseDocUp);
    this.EmployeeModal.show();
  }
  EmployeeClose() {
    this.EmployeeForm.reset();
    this.EmployeeModal.hide();
  }
  @ViewChild('EmployeeModal') public EmployeeModal: ModalDirective;
  EmployeeDetailsSave() {
    debugger
    this.isSubmit = true;
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "52";
    req.TYPEID = "103";
    if (this.EF.EmpCode.value == "" || this.EF.EmpName.value == ""
      || this.EF.Designation.value == "" || this.EF.DOB.value == ""
      || this.EF.DOPJ.value == "" || this.EF.DOR.value == ""
      || this.EF.Qualification.value == "" || this.EF.Category.value == ""
      || this.EF.PoW.value == "" || this.EF.RegionName.value == ""
      || this.EF.AdditionalCharge.value == "" || this.EF.DispCaseFlag.value == ""
      || this.EF.CourtCase.value == ""
      || this.EF.EmpCode.value == null || this.EF.EmpName.value == null
      || this.EF.Designation.value == null || this.EF.DOB.value == null
      || this.EF.DOPJ.value == null || this.EF.DOR.value == null
      || this.EF.Qualification.value == null || this.EF.Category.value == null
      || this.EF.PoW.value == null || this.EF.RegionName.value == null
      || this.EF.AdditionalCharge.value == null || this.EF.DispCaseFlag.value == null
      || this.EF.CourtCase.value == null) {
      return false;
    }
    else {
      req.INPUT_01 = this.EF.EmpCode.value;
      req.INPUT_02 = this.EF.EmpName.value;
      req.INPUT_03 = this.EF.Designation.value;
      req.INPUT_04 = this.datef.format(this.EF.DOB.value);
      req.INPUT_05 = this.datef.format(this.EF.DOPJ.value);
      req.INPUT_06 = this.datef.format(this.EF.DOR.value);
      req.INPUT_07 = this.EF.Qualification.value;
      req.INPUT_08 = this.EF.Category.value;
      req.INPUT_09 = this.EF.PoW.value;
      req.INPUT_10 = this.EF.RegionName.value;
      req.INPUT_11 = this.EF.AdditionalCharge.value;
      req.INPUT_12 = this.EF.DispCaseFlag.value;
      req.INPUT_13 = this.EF.CourtCase.value;
      req.INPUT_14 = this.EF.DispCaseRem.value;
      req.INPUT_15 = this.EF.CourtCaseRem.value;
      req.INPUT_17 = this.EF.SNO.value;
      if (this.EF.DocUp.value == null || this.EF.DocUp.value == '') {
        req.INPUT_16 = this.DocUp;
      }
      else {
        req.INPUT_16 = this.EF.DocUp.value;
      }
      if (this.EF.CourtCaseDocUp.value == null || this.EF.CourtCaseDocUp.value == '') {
        req.INPUT_18 = this.CourtCaseDocUp;
      }
      else {
        req.INPUT_18 = this.EF.CourtCaseDocUp.value;
      }
      this.service.postData(req, "DepartmentReports").subscribe(data => {
        this.showloader = false;
        debugger
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
        if (data.StatusCode == "100") {
          let result = data.Details[0];
          Swal.fire('success', "Employee Details Saved Successfully !!!", 'success');
          this.EmployeeForm.reset();
          this.EmployeeModal.hide();
          this.GetData();
        }
        else {
          Swal.fire('warning', data.StatusMessage, 'warning');
        }
      },
        error => console.log(error));
    }
  }













  preview: string = "";
  seldocpath2: any;
  seldoctype2: any;
  hrefdata: any;

  progressbar: boolean = false;
  public progress: number;
  doc_change: boolean = false;
  public message: string;
  seldoccat2: string = "";



  uploadFile(event, i) {
    // this.Authstatus = "";
    debugger
    this.seldocpath2 = "";
    this.seldoctype2 = "";
    if (event.target.files && event.target.files[0]) {
      let filetype = event.target.files[0].type;
      let filesize = event.target.files[0].size;

      if (event.target.files.length === 0) {
        return false;
      }
      if (filetype != 'application/pdf' && filetype != 'application/PDF') {
        Swal.fire('info', 'Please upload pdf files only', 'info');
        if (i == 'CourtCaseDocUp') {
          this.EF.CourtCaseDocUp.setValue('');
        }
        else if (i == 'DocUp') {
          this.EF.DocUp.setValue('');
        }
        return false;
      }

      if (filesize > 10615705) {
        Swal.fire('info', 'File size must be upto 10 MB', 'info');
        this.EF.CourtCaseDocUp.setValue('');
        return false;
      }

      //   this.seldoccat2 = filetype;
      //   if (filetype == 'image/jpeg' || filetype == 'image/png')
      //     this.seldoctype2 = 'IMAGE';
      //   else
      //     this.seldoctype2 = 'PDF';

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype2 == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat2);
          const blobUrl = URL.createObjectURL(blob);
          this.seldocpath2 = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        }
        else {
          this.seldocpath2 = reader.result as string;
          this.preview = this.seldocpath2;
        }

      }
      reader.readAsDataURL(<File>event.target.files[0])

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', "SeniorityEmployee" + this.EF.EmpCode.value + "");

      this.service.UploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldocpath2 = '';
            this.progressbar = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
            if (event.type === HttpEventType.UploadProgress)
              this.progress = Math.round(100 * event.loaded / event.total);
            else if (event.type === HttpEventType.Response) {
              this.doc_change = true;
              this.message = 'Upload success.';
              this.uploadFinished(event.body, "SE_DOC", i);


            }
          }

        });


      // }
    };

  }




  public uploadFinished = (event, doctype, i) => {

    if (doctype == 'SE_DOC') {
      if (i == 'CourtCaseDocUp') {
        this.EF.CourtCaseDocUp.setValue(event.fullPath);
      }
      else if (i == 'DocUp') {
        this.EF.DocUp.setValue(event.fullPath);
      }
      //this.leg.si.setValue(event.fullPath);
      //this.decryptFile1(event.fullPath) ;
    }







  }

  showDocpath: any;
  decryptFile1(filepath) {
    debugger
    if (filepath) {
      this.service.decryptFile(filepath, "DecryptFile")
        .subscribe(data => {
          debugger
          let blob: any;
          console.log(data.docBase64);

          if (data.docBase64.includes('application/pdf')) {
            blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");

          }

          const blobUrl = URL.createObjectURL(blob);
          this.hrefdata = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          window.open(blobUrl, '_blank');
          //this.router.navigate([]).then(result => {  window.open(this.hrefdata, '_blank'); });

        },
          error => {
            console.log(error);
            this.showDocpath = "";
          });
    }
    else
      this.showDocpath = "";
  }

  DisciplinaryClick(event) {
    if (event.node.data.documenT_PATH == null || event.node.data.documenT_PATH == '') {
      Swal.fire('info', "No document uploaded", 'info')
    }
    else {
      this.decryptFile1(event.node.data.documenT_PATH);
    }
  }
  CourtClick(event) {
    if (event.node.data.courT_CASE_DOC == null || event.node.data.courT_CASE_DOC == '') {
      Swal.fire('info', "No document uploaded", 'info')
    }
    else {
      this.decryptFile1(event.node.data.courT_CASE_DOC);
    }
  }

  Downloadpdf() {
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "52";
    req.TYPEID = "GET_SENIORITY";
    if(this.ED.EmpDesignation.value != null && this.ED.EmpDesignation.value != "")
    {
      req.INPUT_01 =  this.ED.EmpDesignation.value; 
    }
    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "SeniorityEmployee" + ".pdf";
        document.body.appendChild(l);
        l.click();
        document.body.removeChild(l);


      }
      else
        Swal.fire('warning', data.Reason, 'warning');

    },
      error => console.log(error));


  }
  Desigtypes: any[];
  getdesignationlist() {
    debugger
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "DESIGNATION";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Desigtypes = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
  }


}