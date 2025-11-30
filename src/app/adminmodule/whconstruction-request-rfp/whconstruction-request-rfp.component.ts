import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpEventType } from '@angular/common/http';
import { AgGridAngular } from 'ag-grid-angular';
import { DSButtonRendererComponent } from 'src/app/custome-directives/DSbutton-renderer.component';
import { TmplAstRecursiveVisitor } from '@angular/compiler';

@Component({
  selector: 'app-whconstruction-request-rfp',
  templateUrl: './whconstruction-request-rfp.component.html',
  styleUrls: ['./whconstruction-request-rfp.component.css']
})
export class WHConstructionRequestRFPComponent implements OnInit {


  logUsercode: string = sessionStorage.getItem("logUserCode");
  loguserrole: string = sessionStorage.getItem("logUserrole");
  ispwdchanged: string = sessionStorage.getItem("logUserisChnagePassword");
  loguserid: string = sessionStorage.getItem("logUserworkLocationCode");
  loguseradmin: string = sessionStorage.getItem("logUserAdmin");
  Username:string;


  columnDefs = [
    { headerName: 'S.No', width: 80, cellRenderer: 'rowIdRenderer', floatingFilter: false, },
    { headerName: 'Contractor Id', width: 200, field: 'contractoR_ID', cellRenderer: 'actionrender' },
    { headerName: 'Company Name', width: 250, field: 'constructioN_COMPANY_NAME' },
    // { headerName: 'Address', width: 200, field: 'contractoR_ADDRESS' },
    { headerName: 'Tender Reference Number', width: 200, field: 'tendeR_REF_NUM' },
    { headerName: 'Agreement Period(in years)', width: 250, field: 'aggremenT_PERIOD' },
    { headerName: 'Status', width: 200, field: 'iS_ACTIVE' }
    // { headerName: 'Branch Name', width: 150, field: 'contractoR_BRANCH_NAME' },
    // { headerName: 'Account Number', width: 200, field: 'contractoR_BANK_NUMBER' },
    // { headerName: 'PanCard Number', width: 150, field: 'paN_CARD_NUMBER' }
  ];


  showloader: boolean = false;
  submitted: boolean = false; Esubmitted: boolean = false;
  CTDETAILSLI: any = [];
  public progress: number;
  public message: string;
  public message1: string;
  doc_change: boolean = false;
  doc_change1: boolean = false;
  response: { dbPath: '' };
  gridApi: any;
  gridColumnApi: any;
  defaultColDef: any = [];
  frameworkComponents: any;
  public components;

  //view properties
  VCNAME: string = "";
  VCAddress: string = "";
  VCTRNUm: string = "";
  VCAPERIOD: string = "";
  VCPANNUM: string = "";
  VCStatus: string = "";
  VCIFSC: string = "";
  VCBName: string = "";
  VCBBName: string = "";
  VCHName: string = "";
  VCANUM: string = "";
  VCAGRDOC: string = "";

  IFSCPattern = "^[A-Z]{4}[A-Z0-9]{7}$";
  ALphaPattern = "^[a-zA-Z_ ]*$";
  NumberPattern = "^[0-9]*$";
  AlphaNumPattern = "^[a-zA-Z0-9]*$";

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private service: CommonServices

  ) {


    if (!this.loguserrole || this.ispwdchanged == "0") {
      this.router.navigate(['/Login']);
    }
    else {
      if (this.loguseradmin == "1" || this.ispwdchanged == "1") {
        this.Username = sessionStorage.getItem("logUserCode");
      }
      else {
        this.router.navigate(['/Login']);
      }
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

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {
        var eSpan3 = document.createElement('div');
        eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
          '<span class="dropdown-item text-center editClick"><i class="fa fa-edit"></i>Edit</span>' +
          '<span class="dropdown-item text-center viewClick"><i class="fa fa-eye"></i>View</span>' +
          '</div>';
        return eSpan3;
      }
    };

  }

  @ViewChild('addModal') public addModal: ModalDirective;
  @ViewChild('EDModal') public EDModal: ModalDirective;
  @ViewChild('VModal') public VModal: ModalDirective;
  @ViewChild('agGrid') agGrid: AgGridAngular;

  ngOnInit(): void {
    this.loadCTDetails();
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.CTDETAILSLI);
  }

  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center editClick" || params.event.target.classList.value == "fa fa-edit") {
        this.Editcontractdetails(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center viewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.Viewcontractdetails(params);
      }
    }
  }

  EClosemodal() {
    this.WHCEDITForm.reset();
    this.EDModal.hide();
  }

  VClosemodal() {
    this.VModal.hide();
  }

  Editcontractdetails(row) {
   let Isacive = row.data.iS_ACTIVE1;
    this.EWHCF.EWHCname.setValue(row.data.constructioN_COMPANY_NAME);
    this.EWHCF.EWHCTRNO.setValue(row.data.tendeR_REF_NUM);
    this.EWHCF.EWHAPERIOD.setValue(row.data.aggremenT_PERIOD);
    this.EWHCF.EWHINActive.setValue(Isacive.toString());
    this.EWHCF.WHCID.setValue(row.data.contractoR_ID)
    this.EDModal.show();
  }

  pagechange(page){
    if(page == "rfp")
    {
      //this.router.navigate(['/RFPApproveReject']);
      window.location.href = this.service.sidemenuurl + '/RFPApproveReject';
    }
    else if(page == "wcd")
    {
      
      
    }
    else if(page == "wcr")
    {
      
      //this.router.navigate(['/WHConstructionRequest']);
      window.location.href = this.service.sidemenuurl + '/WHConstructionRequest';
    }
    else if(page == "loan")
    {
      
      //this.router.navigate(['/WHCReqLoanDetails']);
      window.location.href = this.service.sidemenuurl + '/WHCReqLoanDetails';
    }
    else if(page == "pwcr")
    {
      
      //this.router.navigate(['/WarehouseConstructionPayment']);
      window.location.href = this.service.sidemenuurl + '/WarehouseConstructionPayment';
    }
  
  }

  Viewcontractdetails(row) {
    this.VCNAME = row.data.constructioN_COMPANY_NAME;
    this.VCAddress = row.data.constructioN_COMPANY_NAME;
    this.VCAPERIOD = row.data.aggremenT_PERIOD;
    this.VCPANNUM = row.data.paN_CARD_NUMBER;
    this.VCTRNUm = row.data.tendeR_REF_NUM;
    this.VCStatus = row.data.iS_ACTIVE;
    this.VCIFSC = row.data.contractoR_IFSC_CODE;
    this.VCHName = row.data.accounT_HOLDER_NAME;
    this.VCBName = row.data.contractoR_BRANCH_NAME;
    this.VCANUM = row.data.contractoR_BANK_NUMBER;
    this.VCBBName = row.data.contractoR_BRANCH_NAME;
    this.VCAGRDOC = row.data.contractoR_AGGREMENT_DOC;
    this.VModal.show();
  }

  loadCTDetails() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.logUsercode;
    this.service.postData(req, "GETFWHCTDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.CTDETAILSLI = d.Details;
        this.gridApi.setRowData(this.CTDETAILSLI);
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }

  get EWHCF() {
    return this.WHCEDITForm.controls;
  }

  WHCEDITForm = this.fb.group({
    EWHCname: [''],
    EWHCTRNO: [''],
    EWHAPERIOD: [''],
    EWHINActive: [''],
    EWHRemarks: [''],
    WHCID:[]
  });

  get WHCF() { return this.WHCContractorAddForm.controls; }

  WHCContractorAddForm = this.fb.group({
    WHCCname: ['', [Validators.required, Validators.pattern(this.ALphaPattern), Validators.maxLength(100)]],
    WHCCAddress: ['', [Validators.required, Validators.maxLength(150)]],
    WHCCBAnumber: ['', [Validators.required, Validators.pattern(this.NumberPattern), Validators.maxLength(50)]],
    WHCCIFSC: ['', [Validators.required, Validators.pattern(this.IFSCPattern), Validators.maxLength(11)]],
    WHCCBBname: ['', Validators.required],
    WHCCPan: ['', [Validators.required, Validators.pattern(this.AlphaNumPattern), Validators.maxLength(10)]],
    WHCCTRNO: ['', [Validators.required, Validators.pattern(this.AlphaNumPattern), Validators.maxLength(15)]],
    WHCCAPeriod: ['', Validators.required],
    WHCCADOC: ['', Validators.required],
    BankName: ['', Validators.required],
    WHCCBCAnumber: ['', [Validators.required, Validators.pattern(this.NumberPattern), Validators.maxLength(50)]],
    AccLength: [],
    WHCAHName: ['', [Validators.required, Validators.pattern(this.ALphaPattern), Validators.maxLength(70)]],
    WHCCRemarks: ['', Validators.required]
  });

  Addwarehousecons() {
    this.WHCContractorAddForm.reset();
    this.addModal.show();
  }
  certificates(){

  }
  Closemodal() {
    this.WHCContractorAddForm.reset();
    this.addModal.hide();
  }

  EAddDetails() {
    this.Esubmitted = true;
    if (this.WHCEDITForm.invalid) {
      return false;
    }
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01=this.EWHCF.WHCID.value;
    req.INPUT_02 = this.EWHCF.EWHINActive.value;
    req.INPUT_03 = this.EWHCF.EWHRemarks.value;
    req.INPUT_04 = this.loguserrole;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "UPDFWHCONTRDETAILS").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.WHCEDITForm.reset();
        this.EDModal.hide();
        Swal.fire("success", d.StatusMessage, "success");
        this.loadCTDetails();
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }

  GetIFSCDetails() {
    if (this.WHCF.WHCCIFSC.value.length == 11) {
      this.showloader = true;
      var data = { 'INPUT_01': this.WHCF.WHCCIFSC.value };
      this.service.postData(data, "GetIFSCCodeDetails").subscribe(data => {
        this.showloader = false;

        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          let result = data.Details[0];

          this.WHCF.BankName.setValue(result.banK_NAME);
          this.WHCF.WHCCBBname.setValue(result.branch);
          this.WHCF.AccLength.setValue(result.aC_LEANTH);
          this.WHCF.BankName.disable();
          this.WHCF.WHCCBBname.disable();
        }
        else {
          this.WHCF.BankName.enable();
          this.WHCF.WHCCBBname.enable();
          Swal.fire('warning', data.StatusMessage, 'warning');
        }


      },
        error => console.log(error));
    }

  }

  SubmitAddDetails() {
    this.submitted = true;
    if (this.WHCContractorAddForm.invalid) {
      return false;
    }
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.WHCF.WHCCname.value;
    req.INPUT_02 = this.WHCF.WHCCAddress.value;
    req.INPUT_03 = this.WHCF.WHCCBAnumber.value;
    req.INPUT_04 = this.WHCF.WHCCIFSC.value;
    req.INPUT_05 = this.WHCF.WHCCBBname.value;
    req.INPUT_06 = this.WHCF.WHCCPan.value;
    req.INPUT_07 = this.WHCF.WHCCTRNO.value;
    req.INPUT_08 = this.WHCF.WHCCAPeriod.value;
    req.INPUT_09 = this.WHCF.WHCCADOC.value;
    req.INPUT_10 = '1';
    req.INPUT_11 = this.WHCF.WHCCRemarks.value;
    req.INPUT_12 = this.loguserrole;
    req.INPUT_13 = this.WHCF.WHCAHName.value;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = 'Web';
    this.service.postData(req, "SaveFWHCContractorDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.WHCContractorAddForm.reset();
        this.addModal.hide();
        Swal.fire("success", d.StatusMessage, "success");
        this.loadCTDetails();
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");

      }
    }, error => console.log(error));
  }

  uploadFile(event) {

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

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', "WHCContractorsubmission");

      this.service.UploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            //this.seldoctype = '';
            this.progress = 0;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
else{

          if (event.type === HttpEventType.UploadProgress)
            this.progress = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {
            this.doc_change = true;
            this.message = 'Upload success.';
            this.uploadFinished(event.body, "DOC");
          }
        }
        });


    }
  };

  public uploadFinished = (event, doctype) => {
    if (doctype == 'DOC')
      this.WHCF.WHCCADOC.setValue(event.fullPath);



  }

}
