import { HttpEventType } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { NgbDatepickerConfig } from '@ng-bootstrap/ng-bootstrap';
import { AgGridAngular } from 'ag-grid-angular';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { WHButtonRendererComponent } from 'src/app/custome-directives/whbutton-renderer.component';
import { InputRequest } from 'src/app/Interfaces/employee';
import { AadharValidateService } from 'src/app/Services/aadhar-validate.service';
import { CommonServices } from 'src/app/Services/common.services';
import { DigiServices } from 'src/app/Services/Digilocker.services';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-warehouse-insurance-details',
  templateUrl: './warehouse-insurance-details.component.html',
  styleUrls: ['./warehouse-insurance-details.component.css']
})




export class WarehouseInsuranceDetailsComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  logUserName: string = sessionStorage.getItem("logUserCode");
  logUserSectionID: string = sessionStorage.getItem("logUserSectionID");
  isWHManager: string = sessionStorage.getItem("isWHManager");

  @ViewChild('editModal') editModal: ModalDirective;
  @ViewChild('AprModal') AprModal: ModalDirective;


  public rowseledted: object;
  showloader: boolean = false;
  modeltitle: string = "Add";
  isAdmin: boolean = false;
  isEdit: boolean = false;
  frameworkComponents: any;
  public components;
  defaultColDef: any = [];
  gridColumnApi: any = [];
  gridApi: any = [];
  HTMappingForm: FormGroup;
  isSubmit: boolean = false;
  states: any = [];
  districts: any = [];
  urlist: any = [];
  nmandals: any = [];
  nvillages: any = [];
  public Emp_mob_isvalid: boolean = true;
  oursources: any = [];
  wh_history: any = [];
  htlist: any = [];
  hmlist: any = [];
  tslist: any = [];

  progress: number = 0;
  progressA: number = 0;
  message: string = "";
  
  UploadDocType: string = "";
  UploadDocPath: string = "";

  PanPattern = "[A-Z]{5}[0-9]{4}[A-Z]{1}";
  GstPattern = "^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$";
  IFSCPattern = "^[A-Z]{4}0[A-Z0-9]{6}$";

  vcomname: string = "";
  voffname: string = "";
  vmobile: string = "";
  vemail: string = "";
  vstartdate: string = "";
  venddate: string = "";
  vOSR: string = "";
  vpanno: string = "";
  vgstno: string = "";
  vstate: string = "";
  vdistrict: string = "";
  varea: string = "";
  vmandal: string = "";
  vvillage: string = "";
  vhno: string = "";
  vstreet: string = "";
  vlanmark: string = "";
  vpincode: string = "";
  vdocumentpath: string = "";
  vastatus: string = "";
  vremarks: string = "";
  vofficals: any = [];
  vhamalies: any = [];
  vtransports: any = [];
  ApprRejForm: FormGroup;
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

  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer' },
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME', cellRenderer: 'actionrender' },
    { headerName: 'Warehouse Address', width: 200, field: 'address' },
    { headerName: 'Regional Office', width: 120, field: 'region' },
    { headerName: 'Warehouse Type', width: 120, field: 'warehousE_TYPE' },
    { headerName: 'Total Storage Capacity', width: 170, field: 'totaL_STORAGE' },
    { headerName: 'Status', width: 100, field: 'iS_ACTIVE' },
    // { headerName: 'Action', unSortIcon: false, width: 70, hide: (this.IsPerAdd != "1"), cellRenderer: 'buttonRenderer' }
  ];

  constructor(private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private uidservice: AadharValidateService,
    private datef: CustomDateParserFormatter,
    private datecon: NgbDatepickerConfig,
    private sanitizer: DomSanitizer,
    private digiservice: DigiServices) {
    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
    }

    if (this.logUserAdmin == "1")
      this.isAdmin = true;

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

    this.frameworkComponents = {
      buttonRenderer: WHButtonRendererComponent,
    }

    let edithtml = "";
    let viewhtml = "";
    let ain = "";
    if (this.IsPerUpdate == "1")
      edithtml = '<span class="dropdown-item text-center EditClick"><i class="fa fa-pencil-square-o">Add Insurance</i></span>';
    if (this.IsPerView == "1")
      viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye">View</i></span>';
    if (this.IsPerUpdate == "1")
      ain = '<span class="dropdown-item text-center ainClick"><i class="fa fa-times-circle-o">Inactive</i></span>';
    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {

        var eSpan3 = document.createElement('div');


        eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + edithtml
        '</div>';





        return eSpan3;

      },
    };
  }
  //hT_STATUS
  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center EditClick" || params.event.target.classList.value == "fa fa-pencil-square-o") {
        this.EditHT(params);
      }
      // if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-eye") {
      //   this.ViewHT(params);
      // }
      // if (params.event.target.classList.value == "dropdown-item text-center ainClick" || params.event.target.classList.value == "fa fa-times-circle-o") {
      //   this.Inactive(params);
      // }


    }
    if (params.colDef.cellRenderer == "buttonRenderer") {
      //  this.HistoryHT(params);
    }
  }

  enhadd: boolean = false;
  ngOnInit(): void {
    let now: Date = new Date();
    this.LoadData();
    //this.editModal.show();
    this.TNHAmount = 0;
    this.THAmount = 0;
    this.enhadd = false;
    this.LoadInsurances();
    this.HTMappingForm = this.formBuilder.group({
      ICN: [null, Validators.required],
      StartDate: ['', Validators.required],
      EndDate: ['', Validators.required],

      IPD: ['', Validators.required],
      IPN: ['', Validators.required],
      PremiumAmount: ['', Validators.required],
      YPremiumAmount: [''],

      NHPremiumAmount: [''],
      HPremiumAmount: [''],
      EnhDate: [''],
      ENHPremiumAmount: [''],
      EHPremiumAmount: [''],
      isenhancement: [''],
      OutDoc: [''],

    });
    this.ApprRejForm = this.formBuilder.group({
      AprRej: [null, Validators.required],
      Remarks: ['', Validators.required],
      EnhDateC: [null],
      OutDoc1: [''],

    });
    this.GetInsurancelist();



    if (sessionStorage.getItem("logUserSectionID") == "1") {
      this.sectiontag = true;
      this.warehoustag = false;
      this.newtag=true;
    }
     if (sessionStorage.getItem("isWHManager") == "1") {
      this.sectiontag = false;
      this.warehoustag = true;
      this.newtag=false;
    }


  }
  newtag: boolean = false;
  warehoustag: boolean = false;
  sectiontag: boolean = false;
  EditHT(row) {
    this.HTMappingForm.reset();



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



    this.TNHAmount = 0;
    this.THAmount = 0;
    this.BEAmount = 0;
    this.rotag = false;
    this.Enhget = false;
    this.EnhancementList = [];
    this.rowseledted = {};
    this.reg.isenhancement.setValue('0');
    this.rowseledted = row.data;
    this.GetDetails();
    this.adden=true;
    this.editModal.show();
  }
  adden:boolean=true;
  ADDENHA(row) {
    debugger;
    this.adden=false;
    this.HTMappingForm.reset();
    this.TNHAmount = 0;
    this.THAmount = 0;
    this.BEAmount = 0;
    this.rotag = false;
    this.Enhget = false;
    this.EnhancementList = [];
    this.newtag=true;
    this.reg.ICN.setValue(row.insurancE_ID);
    this.reg.IPD.setValue(row.insurancE_DESCRIPTION);
    this.InsurancePolicyNumbers();
    this.reg.IPN.setValue(row.insurancE_POLICY_NO + '^' + row.policY_FROM_DATE + '^' + row.policY_TO_DATE);
    this.IPNChange();
    this.reg.HPremiumAmount.setValue(row.suM_INSURANCE_HAZ_AMT);
    this.reg.NHPremiumAmount.setValue(row.suM_INSURANCE_NHAZ_AMT);
    this.reg.PremiumAmount.setValue(row.suM_INSURANCE_AMOUNT);
    //this.reg.YPremiumAmount.setValue(row.yearlY_PREMIUM_AMOUNT);
    this.totcal();
    this.enhadd = true;
    this.EnhancementDetails(row.insurancE_POLICY_NO, row.insurancE_DESCRIPTION, row.warehousE_CODE, '1');
    this.reg.isenhancement.setValue('1');


  }
  EnhancementList: any[];
  EnhancementDetails(p_no, i_id, w_id, val) {
    debugger;
    if (val == '2') {
      this.HTMappingForm.reset();
      this.TNHAmount = 0;
      this.THAmount = 0;
      this.BEAmount = 0;
      this.rotag = false;
      this.enhadd = false;
    }
    
    const req = new InputRequest();
    this.EnhancementList = [];
    const rowsleted = this.rowseledted as any;
    req.INPUT_02 = p_no;
    req.INPUT_03 = i_id;

    req.INPUT_01 = w_id;
    req.INPUT_04 = "ENHANCEMENT";
    req.DIRECTION_ID = "36";
    req.TYPEID = "INSURANCE_COVERED_GET"
    this.service.postData(req, "FAFunds36").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        this.EnhancementList = data.Details;
        console.log(this.EnhancementList);

        for(var i=0;i<=this.EnhancementList.length-1;i++)
        {
          this.reg.HPremiumAmount.setValue( Number( this.reg.HPremiumAmount.value)  + Number(data.Details[i].enhancemenT_HAZ_AMT));
          this.reg.NHPremiumAmount.setValue( Number( this.reg.NHPremiumAmount.value)  +Number(data.Details[i].enhancemenT_NHAZ_AMT));

          
          
        }
        this.totcal();
        if (this.EnhancementDetails.length > 0) {
          this.Enhget = true;
        }
        else { this.EnhancementList = []; this.Enhget = false; }

      }
      else {
        this.Enhget = false;
        this.showloader = false;

      }


    },
      error => console.log(error));
  }

  THAmount: any; BEAmount: any;
  TNHAmount: any;
  totcal() {
    this.TNHAmount = 0;
    this.THAmount = 0;
    this.BEAmount = 0;
    this.reg.PremiumAmount.setValue(Number(this.reg.NHPremiumAmount.value) + Number(this.reg.HPremiumAmount.value) + Number(this.reg.ENHPremiumAmount.value) + Number(this.reg.EHPremiumAmount.value));


    this.TNHAmount = Number(this.reg.NHPremiumAmount.value) + Number(this.reg.ENHPremiumAmount.value);
    this.THAmount = Number(this.reg.HPremiumAmount.value) + Number(this.reg.EHPremiumAmount.value);
    this.BEAmount = Number(this.reg.HPremiumAmount.value) + Number(this.reg.NHPremiumAmount.value);
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;

    params.api.setRowData(this.oursources);
    //this.gridApi.sizeColumnsToFit();

  }


  LoadData() {
    const req = new InputRequest();
    req.INPUT_01 = null;
    req.INPUT_34 = this.workLocationCode;
    req.INPUT_02 = this.logUserrole;
    req.INPUT_03 = this.logUserName;
    this.service.postData(req, "GetWH_List").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.oursources = data.Details;
        this.gridApi.setRowData(this.oursources);
      }
    },
      error => console.log(error));

  }

  get reg() { return this.HTMappingForm.controls; }
  get apr() { return this.ApprRejForm.controls; }


  insurances: any[];
  LoadInsurances() {
    const req = new InputRequest();
    this.service.postData(req, "GetInsuranceList").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.insurances = data.Details;
      }
    },
      error => console.log(error));
  }
  SubmitOutDetails() {

    this.showloader = true;
    const rowsleted = this.rowseledted as any;
    if (this.HTMappingForm.invalid) {
      return false;
    }
    if (this.reg.isenhancement.value == '1' && this.reg.IPD.value == 'SFSP_Stocks') {
      if (!this.reg.NHPremiumAmount.value) {
        Swal.fire("info", "Record Insertion Failed ", "info"); return;
      }

      else if (!this.reg.HPremiumAmount.value) {
        Swal.fire("info", "Record Insertion Failed ", "info"); return;
      }

      else if (!this.reg.EnhDate.value) {
        Swal.fire("info", "Record Insertion Failed ", "info"); return;
      }

      else if (!this.reg.ENHPremiumAmount.value) {
        Swal.fire("info", "Record Insertion Failed ", "info"); return;
      }

      else if (!this.reg.EHPremiumAmount.value) {
        Swal.fire("info", "Record Insertion Failed ", "info"); return;
      }
    }



    const req = new InputRequest();
    req.DIRECTION_ID = "36";
    req.TYPEID = "103"
    req.INPUT_01 = this.reg.ICN.value;
    req.INPUT_04 = this.datef.format(this.reg.StartDate.value);
    req.INPUT_05 = this.datef.format(this.reg.EndDate.value);
    req.INPUT_06 = this.reg.IPD.value;
    req.INPUT_03 = this.reg.IPN.value.split('^')[0];
    req.INPUT_09 = this.reg.PremiumAmount.value;
    req.INPUT_08 = rowsleted.warehousE_CODE;
    req.INPUT_07 = rowsleted.warehousE_TYPE_CODE;

    req.INPUT_10 = this.reg.NHPremiumAmount.value;
    req.INPUT_11 = this.reg.HPremiumAmount.value;
    req.INPUT_12 = this.datef.format(this.reg.EnhDate.value);
    req.INPUT_13 = this.reg.ENHPremiumAmount.value;
    req.INPUT_14 = this.reg.EHPremiumAmount.value;
    req.INPUT_15 = this.UploadDocPath;

    req.INPUT_16 = this.reg.YPremiumAmount.value;
    this.service.postData(req, "FAFunds36").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        // this.cropyear = data.Details;

        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          Swal.fire("success", "Record Inserted Successfully", "success");
          this.editModal.hide();
        }
        else {
          this.showloader = false;
          Swal.fire("info", result.rtN_STATUS, "info");
        }

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", "Record Insertion Failed ", "info");
      }


    },
      error => console.log(error));
  }
  Table: boolean = false;
  GetList: any[];
  GetDetails() {
    const req = new InputRequest();
    const rowsleted = this.rowseledted as any;
    req.INPUT_01 = rowsleted.warehousE_CODE;
    req.DIRECTION_ID = "36";
    req.TYPEID = "INSURANCE_COVERED_GET"
    this.service.postData(req, "FAFunds36").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.GetList = data.Details;
        this.Table = true;
        console.log(this.GetList);
      }
      else {
        this.Table = false;
        this.GetList = [];
      }
    },
      error => console.log(error));

  }



  insurancelist: any[];
  GetInsurancelist() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "INSURANCE_COMPANY";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.insurancelist = data.Details.filter(doc => doc.iS_ACTIVE == '1')

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));

  }
  rotag: boolean = false;
  InsurancepolicyNo: any[];
  InsurancePolicyNumbers() {
    const req = new InputRequest();
    this.TNHAmount = 0;
    this.THAmount = 0;
    this.BEAmount = 0;
    this.rotag = false;
    this.reg.NHPremiumAmount.setValue('');
    this.reg.ENHPremiumAmount.setValue('');
    this.reg.HPremiumAmount.setValue('');
    this.reg.EHPremiumAmount.setValue('');
    this.reg.PremiumAmount.setValue('');
    this.reg.YPremiumAmount.setValue('');



    this.reg.IPN.setValue(null);
    this.reg.StartDate.setValue(null);
    this.reg.EndDate.setValue(null);
    this.reg.EnhDate.setValue(null);
    if (this.reg.IPD.value == 'SFSP_Stocks') {
      this.rotag = true;
    }

    this.InsurancepolicyNo = [];
    if (!this.reg.ICN.value || !this.reg.IPD.value) {
      return false;
    }


    const rowsleted = this.rowseledted as any;
    req.INPUT_01 = this.reg.ICN.value;
    req.INPUT_02 = "INSURANCE_POLICY_DROPDOWN";
    // req.INPUT_03 = this.reg.ICN.value;
    req.INPUT_03 = this.reg.IPD.value;
    req.INPUT_04 = rowsleted.warehousE_TYPE_CODE.toString();

    this.service.postData(req, "GetInsuranceByID").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.InsurancepolicyNo = data.Details;


      }
    },
      error => console.log(error));




  }

  disa: boolean = true;
  IPNChange() {
    if (this.reg.IPN.value) {
      this.reg.StartDate.setValue(this.datef.parse2((this.reg.IPN.value.split('^')[1] ? this.reg.IPN.value.split('^')[1] : "").replace("T00:00:00", "")));
      this.reg.EndDate.setValue(this.datef.parse2((this.reg.IPN.value.split('^')[2] ? this.reg.IPN.value.split('^')[2] : "").replace("T00:00:00", "")));
    }
  }
  FromDateChange() {
    this.reg.EndDate.setValue("");
    this.reg.StartDate.setValue("");
    this.reg.IPN.setValue(null);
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

      if (filesize > 10485760) {
        Swal.fire('info', 'File size must be upto 10 MB', 'info');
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


  SubmitEnhDetails() {
    debugger;

    const rowsleted = this.rowseledted as any;
    if (this.HTMappingForm.invalid) {
      return false;
    }
    if (this.reg.isenhancement.value == '1' && this.reg.IPD.value == 'SFSP_Stocks') {
      if (this.reg.NHPremiumAmount.value == '' || this.reg.NHPremiumAmount.value == null) {
        Swal.fire("info", "Enter Non Hazardous AMount ", "info"); return;
      }

      else if (Number(this.reg.HPremiumAmount.value) < 0) {
        Swal.fire("info", "Enter Hazardous Amount ", "info"); return;
      }

      // else if (this.reg.EnhDate.value == '' || this.reg.EnhDate.value == null) {
      //   Swal.fire("info", "Select Enhancement Date", "info"); return;
      // }

      else if (Number(this.reg.ENHPremiumAmount.value) < 0) {
        Swal.fire("info", "Enter Enhancement Non Hazardous AMount ", "info"); return;
      }

      else if (Number(this.reg.EHPremiumAmount.value) < 0) {
        Swal.fire("info", "Enter Enhancement  Hazardous AMount ", "info"); return;
      }
    }
    


    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "36";
    req.TYPEID = "106"
    req.INPUT_01 = this.reg.ICN.value;
    // req.INPUT_04 = this.datef.format(this.reg.StartDate.value);
    // req.INPUT_05 = this.datef.format(this.reg.EndDate.value);

    req.INPUT_03 = this.reg.IPN.value.split('^')[0];
    req.INPUT_04 = this.reg.IPD.value;
    //req.INPUT_07 = rowsleted.warehousE_TYPE_CODE;
    req.INPUT_05 = rowsleted.warehousE_CODE;
    req.INPUT_10 = this.reg.PremiumAmount.value;



    // req.INPUT_10 = this.reg.NHPremiumAmount.value;
    // req.INPUT_11 = this.reg.HPremiumAmount.value;
    req.INPUT_06 = this.datef.format(this.reg.EnhDate.value);
    req.INPUT_07 = this.reg.ENHPremiumAmount.value;
    req.INPUT_08 = this.reg.EHPremiumAmount.value;
    req.INPUT_09 = this.UploadDocPath;

    req.INPUT_11 = this.reg.YPremiumAmount.value;
    this.service.postData(req, "FAFunds36").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        // this.cropyear = data.Details;

        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          Swal.fire("success", "Record Inserted Successfully", "success");
          this.editModal.hide();
        }
        else {

          Swal.fire("info", result.rtN_STATUS, "info");
        }

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", "Record Insertion Failed ", "info");
      }


    },
      error => console.log(error));
  }
  Enhget: boolean = false;

  ApproveRejectSubmit() {

    const row = this.rowseledted as any;




    
    const req = new InputRequest();
    if (this.logUserSectionID == "1" && (this.logUserrole == "38" || this.logUserrole == "1")) {

      if (this.apr.AprRej.value == "1" && !this.UploadDocPathA   && this.logUserSectionID == '1'   && this.logUserrole != '38' && this.logUserrole != '1') {
        Swal.fire("info", "Please Upload Document", "info"); return false;

      }
      if (this.apr.AprRej.value == "2" && !this.apr.Remarks.value) {
        Swal.fire("info", "Please Enter Remarks", "info"); return false;
      }

      if (this.apr.AprRej.value == "1" && !this.apr.EnhDateC.value) {
        Swal.fire("info", "Please SelectEnhancement  Date", "info"); return false;
      }
      req.INPUT_03 = "GM"
    }
    else if (this.logUserSectionID == "1") {
      req.INPUT_03 = "SECTION"
    }
    req.DIRECTION_ID = "36";
    req.TYPEID = "107"
    req.INPUT_01 = this.apr.AprRej.value;

    req.INPUT_02 = this.logUsercode;
    req.INPUT_05 = this.trxID
    req.INPUT_04 = this.UploadDocPathA;
    req.INPUT_06 = this.apr.Remarks.value;
    req.INPUT_07 =this.datef.format( this.apr.EnhDateC.value);
    this.showloader = true;
    this.service.postData(req, "FAFunds36").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        // this.cropyear = data.Details;

        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          Swal.fire("success", "Status Updated  Successfully", "success");
          this.AprModal.hide(); this.editModal.show();
          this.adden=true;
          this.EnhancementDetails(row.insurancE_POLICY_NO, row.insurancE_DESCRIPTION, row.warehousE_CODE, '1');
        }
        else {

          Swal.fire("info", result.rtN_STATUS, "info");
        }

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", "Record Insertion Failed ", "info");
      }


    },
      error => console.log(error));
  }
  trxID: any;
  ipnumber: any;
  ApproveReject(row) {
    this.trxID = "";
    this.ipnumber = "";

    if (this.logUserSectionID == "1" && (this.logUserrole == "38" || this.logUserrole == "1")) {
      if(row.gM_STATUS != "0")
      {
        Swal.fire("info", "Section GM Approve/Reject Status Updation Completed", "info"); return;
      }
     
    }
    else if (this.logUserSectionID == "1") {
      if(row.sectioN_STATUS != "0")
      {
        Swal.fire("info", "Section Status Approve/Reject Updation Completed", "info"); return;
      }
    }
   
    this.ipnumber = row.insurancE_POLICY_NO;
    this.trxID = row.trX_ID;
    this.AprModal.show();

    this.editModal.hide();

  }
  AprModalClose() {
    this.AprModal.hide();

    this.editModal.show();
  }
  mapdocumentpath:any;
  
 downloadPdf(base64String, fileName) {
  
  const source = base64String; 
  const link = document.createElement("a");
  link.href = source;
  link.download = `${fileName}.pdf`
  link.click();
}

  decryptFile2(filepath, Doctype) {
    if (filepath) {
      this.service.decryptFile(filepath, "DecryptFile")
        .subscribe(data => {

          // if (Doctype == "view") {

          //   const blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");
          //   const blobUrl = URL.createObjectURL(blob);
          //   this.mapdocumentpath = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          //   window.open(this.mapdocumentpath, '_blank');

          // }
          
            let blob: any;
            console.log(data.docBase64);
   
            this.downloadPdf(data.docBase64, "AGREEMENT_doC");
    
            this.showloader = false;
          

        },
          error => {
            console.log(error);
          
            this.mapdocumentpath = "";

          });
    }
    else
       {}
  }

}

