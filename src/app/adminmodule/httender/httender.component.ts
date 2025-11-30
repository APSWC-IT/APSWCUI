import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { DomSanitizer } from '@angular/platform-browser';
import { MustMatch } from 'src/app/custome-directives/must-match.validator';
import { DigiServices } from 'src/app/Services/Digilocker.services';
import { HttpClient, HttpEventType } from '@angular/common/http';


@Component({
  selector: 'app-httender',
  templateUrl: './httender.component.html',
  styleUrls: ['./httender.component.css']
})
export class HTTenderComponent implements OnInit {

  frameworkComponents: any;
  frameworkComponents1: any;
  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  Secname: string = sessionStorage.getItem("logUserSectionName");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  WeighbridgeForm: FormGroup;
  employeeFamilyForm: FormGroup;
  employeeForm: FormGroup;
  preview_doc: any;
  preview_pohoto: any;

  seldocpath: any;
  RFMReg_id: any;
  RFMWhid: any;
  Worklocname: any;

  lradname = "1";
  seldoctype: string = "";
  seldoccat: string = "";
  StockDetails: any[];
  historylist: any[];
  public components;
  public components1;
  NgbDateStruct: any;
  HTTenderAddForm: FormGroup;
  AddLOneForm: FormGroup;
  AddEmployee: FormGroup;
  tltag: boolean = false;
  senddiv: boolean = false;
  tletag: boolean = false;
  isShown: boolean = false;
  showloader: boolean = false;
  addmemtag: boolean = false;
  L1add: boolean = false;
  lone: boolean = false;
  loneapr: boolean = false;
  memberstable: boolean = false;
  assignl1: boolean = true;
  pmandals: any[];
  pvillages: any[];
  districts: any[];
  Designationlist: any[];
  public defaultColDef;
  SectionID: any;
  showMaintenance: boolean = false;
  Image: any;
  Document: any;
  gridApi: any;
  gridColumnApi: any;
  gridApi1: any;
  gridColumnApi1: any;
  public whbsubmi: boolean = false;
  public empsubmi: boolean = false;

  WareHouseMasterForm: FormGroup;
  whb_maint_cmpny_dd: any[];
  urlist: any[];

  personDetails: any[];
  rfpdet: any[];
  PanPattern = "[A-Z]{5}[0-9]{4}[A-Z]{1}";

  Lonedetails: any[];
  memberlist: any[];


  lpname: string;
  lfname: string;
  lmobile: string;
  lmail: string;
  lwname: string;
  lsdate: string;

  csdate: string;
  cedate: string;

  sdpamount: string;
  tamount: string;


  ledate: string;
  ltname: string;
  ltdesc: string;
  lrfpamount: string;

  rno: string;
  rloc: string;
  rwtype: string;
  rwname: string;
  rwadd: string;
  rtname: string;
  rtdesc: string;
  ramount: string;
  ratvalue: string;
  rtsdate: string;
  rtedate: string;
  rremarks: string;
  rdoc: string;


  WHTypelist: any[];
  sections: any[];
  whlist: any[];
  l1isSubmit: boolean = false;
  isSubmit: boolean = false;
  familysubmi: boolean = false;
  istable: boolean = false;
  previewtagphoto: boolean = false;
  previewtagdoc: boolean = false
  Tendertypes = [{ "t_id": "HT_1", "t_value": "H&T Tenders" }];
  TenderLoc = [{ "L_type": "NEW", "L_name": "New Warehouse" }, { "L_type": "EXIST", "L_name": "Existing Warehouse" }];


  radname = "1";

  sec: any; desg: any; offnme: any; loctype: any; locname: any; officernme: any; whd: any; req: any;

  value: any;

  worklocations: any[];
  locations: any[];
  LDetails: any[];



  forwardeddivs: boolean = true;
  forwardeddivsl: boolean = true;
  lr: boolean = false;
  reqsection: string;
  reqdes: string;
  reqemployee: string;

  persoN_ID: string;
  l1_REQ_CODE: string;

  @ViewChild('agGrid') agGrid: AgGridAngular;
  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'RFP request ID', width: 200, field: 'reQ_ID', cellRenderer: 'actionrender' },

    { headerName: 'Status', width: 400, field: 'statuS_TEXT' },
    { headerName: 'L1 Status', width: 200, field: 'rfP_L1_STATUS_TEXT' },

    { headerName: 'Amount', width: 150, field: 'amount' },
    { headerName: 'Tender Start Date', width: 150, field: 'starT_DATE' },
    { headerName: 'Tender End Date', width: 150, field: 'enD_DATE' },
    { headerName: 'Remarks', width: 300, field: 'remarks' },


  ];

  columnDefs1 = [
    { headerName: 'Person Name', width: 200, field: 'persoN_NAME' },
    { headerName: 'Firm Name', width: 200, field: 'firM_NAME' },
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME' },
    { headerName: 'Warehouse Type', width: 200, field: 'warehousE_TYPE_NAME' },
    { headerName: 'Paid Amount', width: 150, field: 'paiD_AMOUNT' },
    { headerName: 'Mobile Number', width: 150, field: 'mobilE_NO' },
    { headerName: 'Email', width: 150, field: 'emaiL_ID' },


  ];
  columnDefs2 = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'RFP request ID', width: 200, field: 'reQ_ID', cellRenderer: 'actionrender1' },

    { headerName: 'Status', width: 400, field: 'statuS_TEXT' },
    { headerName: 'L1 Status', width: 200, field: 'rfP_L1_STATUS_TEXT' },

    { headerName: 'Amount', width: 150, field: 'amount' },
    { headerName: 'Tender Start Date', width: 150, field: 'starT_DATE' },
    { headerName: 'Tender End Date', width: 150, field: 'enD_DATE' },
    { headerName: 'Remarks', width: 300, field: 'remarks' },


  ];



  constructor(
    private router: Router,
    private service: CommonServices,
    private formBuilder: FormBuilder,
    private datef: CustomDateParserFormatter,
    private digiservice: DigiServices,

    private sanitizer: DomSanitizer
  ) {


    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      //       actionrender1: function (params) {

      //         var eSpan3 = document.createElement('div');
      // if(params.data.rfP_L1_STATUS == 1)
      // {
      //         eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
      //           '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +

      //           '<span class="dropdown-item text-center AddL1"><i class="fa fa-plus"></i> Assign L1 Details</span>' +      
      //           '<span class="dropdown-item text-center viewl1"><i class="fa fa-eye"></i> View L1</span>' +
      //           '<span class="dropdown-item text-center HistoryClick"><i class="fa fa-history"></i> History</span>' +
      //           '</div>';
      // } 

      // if(params.data.rfP_L1_STATUS == 0)
      // {
      //         eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
      //           '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +

      //           '<span class="dropdown-item text-center AddL1"><i class="fa fa-plus"></i> Add L1 Details</span>' +      

      //           '<span class="dropdown-item text-center HistoryClick"><i class="fa fa-history"></i> History</span>' +
      //           '</div>';
      // } 
      // else
      // {
      //           eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
      //   '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +


      //   '<span class="dropdown-item text-center HistoryClick"><i class="fa fa-history"></i> History</span>' +
      //   '</div>';
      // }

      //         return eSpan3;

      //       },

      actionrender1: function (params) {

        var eSpan3 = document.createElement('div');
        debugger;
        if (params.data.geT_TEXT == "REQUEST") {
          if (params.data.l1_REVERSE_STATUS == "1") {
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
              '<span class="dropdown-item text-center l1SendClicked"><i class="fa fa-paper-plane"></i> Send</span>' +
              '<span class="dropdown-item text-center l1Cancelclicked"><i class="fa fa-ban"></i> Cancel</span>' +
              '<span class="dropdown-item text-center HistoryClick"><i class="fa fa-history"></i> History</span>' +
              '</div>';
          }
          else if (params.data.rfP_L1_STATUS == "1") {
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +

              '<span class="dropdown-item text-center AddL1"><i class="fa fa-plus"></i> Assign L1 Details</span>' +
              '<span class="dropdown-item text-center viewl1"><i class="fa fa-eye"></i> View L1</span>' +
              '<span class="dropdown-item text-center HistoryClick"><i class="fa fa-history"></i> History</span>' +
              '</div>';
          }
          else if (params.data.rfP_L1_STATUS == "0") {
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +

              '<span class="dropdown-item text-center AddL1"><i class="fa fa-plus"></i> Add L1 Details</span>' +

              '<span class="dropdown-item text-center HistoryClick"><i class="fa fa-history"></i> History</span>' +
              '</div>';
          }
          else {
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +

              '<span class="dropdown-item text-center HistoryClick"><i class="fa fa-history"></i> History</span>' +
              '</div>';
          }
        }
        else if (params.data.geT_TEXT == "APPROVAL") {

          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
            '<span class="dropdown-item text-center l1ApproveRej"><i class="fa fa-edit"></i>L1 Approve/Reject</span>' +
            '<span class="dropdown-item text-center l1PushbackClicked"><i class="fa fa-edit"></i>Push Back</span>' +
            '<span class="dropdown-item text-center HistoryClick"><i class="fa fa-history"></i> History</span>' +
            '</div>';

        }
        else {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +

            '<span class="dropdown-item text-center HistoryClick"><i class="fa fa-history"></i> History</span>' +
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


  @ViewChild('DetailList') public DetailList: ModalDirective;
  @ViewChild('FilesList') public FilesList: ModalDirective;
  @ViewChild('addModal') public addModal: ModalDirective;
  @ViewChild('previewModal') public previewModal: ModalDirective;
  @ViewChild('AddMember') public AddMember: ModalDirective;
  @ViewChild('AddLOneModel') public AddLOneModel: ModalDirective;
  @ViewChild('historyWarehousemodal') public historyWarehousemodal: ModalDirective;
  @ViewChild('LOneDetailsModel') public LOneDetailsModel: ModalDirective;
  @ViewChild('RFPDetailsModel') public RFPDetailsModel: ModalDirective;


  @ViewChild('DsApprovalModal') public DsApprovalModal: ModalDirective;
  @ViewChild('L1ApprovalModal') public L1ApprovalModal: ModalDirective;
  @ViewChild('apprModal1') public apprModal1: ModalDirective;
  @ViewChild('cancelapprModal') public cancelapprModal: ModalDirective;



  ngOnInit(): void {

    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.HTTenderAddForm = this.formBuilder.group({
      RFPNumber: ['', Validators.required],
      Tenderat: ['', Validators.required],
      PDistrict: [null],
      PArea: [null],
      PMandal: [null],
      PVillage: [null],
      HouseNo: [''],
      PStrName: [''],
      PLandmark: [''],
      PPincode: [''],
      WHtype: [''],
      Whname: [''],
      TenderDec: ['', Validators.required],

      PurchasedDate: ['', Validators.required],
      ExpiryDate: ['', Validators.required],
      SaleAmount: ['', Validators.required],
      AppTenderValue: ['', Validators.required],
      StockDOC: [''],
      Remarks: ['', Validators.required],

    });


    this.AddLOneForm = this.formBuilder.group({
      ldpname: ['', Validators.required],
      SecurityDeposite: ['', Validators.required],
      Address: ['', Validators.required],
      WHCCAPeriod: [null, Validators.required],
      TenderValue: ['', Validators.required],
      startDate: ['', Validators.required],
      EndDate: ['', Validators.required],
      Description: ['', Validators.required],
      Amountrel: ['', Validators.required],
      PANNo: ['', [Validators.required, Validators.minLength(10), Validators.pattern(this.PanPattern)]],
      ExpectedstartDate: ['', Validators.required],
      ExpectedEndDate: ['', Validators.required],
      Bankholdername: ['', Validators.required],
      Accno: ['', Validators.required],
      CAccno: ['', Validators.required],
      AccLength: [],
      Ifsccode: ['', Validators.required],
      Bankname: ['', Validators.required],
      Branchname: ['', Validators.required],
      WHCCADOC: ['', Validators.required],
      WHCCRemarks: ['', Validators.required],


    });
    this.AddEmployee = this.formBuilder.group({
      EmployeeDetails: new FormArray([
        this.formBuilder.group({
          WorkLocType: [null, Validators.required],
          dsSectionName: [null, Validators.required],
          dsDesigName: [null, Validators.required],
          dsOffName: [null, Validators.required],

        })
      ])
    });


    this.employeeFamilyForm = this.formBuilder.group({

      familymembers: new FormArray([
        this.formBuilder.group({
          milDes: ['', Validators.required],
          milAmt: ['', Validators.required],
          MilDate: ['', Validators.required],

        })
      ])
    });



    this.WeighbridgeForm = this.formBuilder.group({
      WHBridgeDetails: new FormArray([
        this.formBuilder.group({
          pname: ['', Validators.required],
          FirmName: ['', Validators.required],
          Amount: ['', Validators.required],

          Mobile: ['', [Validators.required, Validators.minLength(10), Validators.pattern('[6-9]\\d{9}')]],
          Email: ['', Validators.required],
        })
      ])
    })






    if (sessionStorage.getItem("logUserSectionID") == null || sessionStorage.getItem("logUserSectionID") == "") {
      this.router.navigate(['/Login']);
    }
    else {

      this.Loadl1Details("REQUEST");
    }

  }
  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender" || params.colDef.cellRenderer == "actionrender1") {
      if (params.event.target.classList.value == "dropdown-item text-center Add" || params.event.target.classList.value == "fa fa-add") {
        this.AddMembersDiv(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center viewrfp" || params.event.target.classList.value == "fa fa-eye") {
        this.ViewRFP(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center editrfp" || params.event.target.classList.value == "fa fa-edit") {
        this.EditRfp(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center AddL1" || params.event.target.classList.value == "fa fa-add") {
        this.AddLOne(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center viewl1" || params.event.target.classList.value == "fa fa-eye") {
        this.ViewL1(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center HistoryClick" || params.event.target.classList.value == "fa fa-history") {
        this.History(params);
      }
      // if (params.event.target.classList.value == "dropdown-item text-center ApproveRej" || params.event.target.classList.value == "fa fa-edit") {
      //   this.Approvediv(params);
      // }
      if (params.event.target.classList.value == "dropdown-item text-center l1ApproveRej" || params.event.target.classList.value == "fa fa-edit") {
        this.L1Approvediv(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center HistoryClick" || params.event.target.classList.value == "fa fa-history") {
        this.History(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center PushbackClicked" || params.event.target.classList.value == "fa fa-edit") {
        this.pushbackClicked1(params, "r");
      }
      if (params.event.target.classList.value == "dropdown-item text-center l1PushbackClicked" || params.event.target.classList.value == "fa fa-edit") {
        this.pushbackClicked1(params, "l");
      }
      if (params.event.target.classList.value == "dropdown-item text-center SendClicked" || params.event.target.classList.value == "fa fa-paper-plane") {
        this.sendclicked(params, "r");
      }
      if (params.event.target.classList.value == "dropdown-item text-center Cancelclicked" || params.event.target.classList.value == "fa fa-ban") {
        this.cancelclicked(params, "r");
      }
      if (params.event.target.classList.value == "dropdown-item text-center l1SendClicked" || params.event.target.classList.value == "fa fa-paper-plane") {
        this.sendclicked(params, "l");
      }
      if (params.event.target.classList.value == "dropdown-item text-center l1Cancelclicked" || params.event.target.classList.value == "fa fa-ban") {
        this.cancelclicked(params, "l");
      }

    }
    if (params.colDef.cellRenderer == "buttonRenderer") {
      // this.HistoryWareHouse(params);
    }

  }



  progress: number = 0;
  message: string = "";
  UploadDocType: string = "";
  UploadDocPath: string = "";
  preview: string = "";

  get whbf() { return this.WeighbridgeForm.controls }

  get f() { return this.whbf.WHBridgeDetails as FormArray; }
  get fm() { return this.employeeFamilyForm.controls; }
  get fam() { return this.fm.familymembers as FormArray; }

  AddOutSourcing() {

    this.resetallData();
    this.isSubmit = false;

    this.progress = 0;
    this.message = "";

    this.seldoctype = "";
    this.tltag = false;
    this.tletag = false;
    this.addModal.show();
  }
  AddMembersDiv(rfpdet) {
    debugger;
    this.addmemtag = true;
    if (rfpdet.data.apR_STATUS != "Approved") {
      Swal.fire('info', rfpdet.data.statuS_TEXT, 'info');
      return false;
    }
    if (rfpdet.data.rfP_L1_STATUS == "1") {

      this.addmemtag = false;

    }

    this.RFMReg_id = "";
    this.RFMWhid = ""; 

    this.RFMReg_id = rfpdet.data.reQ_ID;
    this.RFMWhid = rfpdet.data.warehousE_ID;
    this.showloader = true;
    this.memberstable = false;
    const req = new InputRequest();  

    req.DIRECTION_ID = "17";
    req.TYPEID = "FIRM_PERSONS";

    req.INPUT_02 = this.RFMReg_id;

    this.service.postData(req, "GetTendersList").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.memberlist = data.Details;

        this.memberstable = true;
      }
      else {
        // Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(data.Details);

      }
    },
      error => console.log(error));


    this.WeighbridgeForm.reset();
    this.f.reset();
    this.f.clear();
    this.f.push(this.formBuilder.group({
      pname: ['', Validators.required],
      FirmName: ['', Validators.required],
      Amount: ['', Validators.required],

      Mobile: ['', [Validators.required, Validators.minLength(10), Validators.pattern('[6-9]\\d{9}')]],
      Email: ['', Validators.email],


    }));


    this.AddMember.show();
  }

  hideaddL1Modal() {
    this.AddLOneModel.hide();
  }

  resetallData() {
    this.HTTenderAddForm.reset();
    this.AddLOneForm.reset();
    this.AddEmployee.reset();

    this.progress = 0;
    this.message = "";
    this.UploadDocType = "";
    this.UploadDocPath = "";
    this.seldocpath = "";
    // this.fam.push(this.formBuilder.group({
    //   milDes: ['', Validators.required],
    //   milAmt: ['', Validators.required],
    //   MilDate: ['', Validators.required],

    // }));



  }
  resetloneData() {
    this.AddLOneForm.reset();
    this.lone = false;


  }
  onSelectFile(event) {
    let url: string;
    if (event.target.files && event.target.files[0]) {
      let imagetype = event.target.files[0].type;
      let imagesize = event.target.files[0].size;
      debugger;
      if (imagetype != 'image/jpeg' && imagetype != 'image/png' && imagetype != 'application/pdf') {
        Swal.fire('info', 'Please upload jpeg,jpg,png,pdf files only', 'info');
        return false;
      }
      if (imagetype == 'application/pdf') {
        this.seldoctype = 'PDF';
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
          this.preview_doc = this.sanitizer.bypassSecurityTrustUrl(blobUrl);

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
      formData.append('pagename', "HTTenderDetails");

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
          if (event.type === HttpEventType.UploadProgress)
            this.progress = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {

            this.message = 'Upload success.'
            this.uploadFinished(event.body);
          }
        }

        });
    }
  }



  SubmitDetails() {
    this.isSubmit = true;
    // stop here if form is invalid
    if (this.HTTenderAddForm.invalid) {
      return false;
    }
    if (this.ht.Tenderat.value == "EXIST") {
      if (!this.ht.WHtype.value || this.ht.WHtype.value == "" || this.ht.WHtype.value == null) {
        Swal.fire('warning', "Please select Warehouse type", 'warning');
        return false;
      }
      else if (!this.ht.Whname.value || this.ht.Whname.value == "" || this.ht.Whname.value == null) {
        Swal.fire('warning', "Please select Warehouse name", 'warning');
        return false;
      }
    }
    if (this.ht.Tenderat.value == "NEW") {
      if (!this.ht.PDistrict.value || this.ht.PDistrict.value == "" || this.ht.PDistrict.value == null) {
        Swal.fire('warning', "Please select District", 'warning');
        return false;
      }
      else if (!this.ht.PArea.value || this.ht.PArea.value == "" || this.ht.PArea.value == null) {
        Swal.fire('warning', "Please select Area Type", 'warning');
        return false;
      }
      else if (!this.ht.PMandal.value || this.ht.PMandal.value == "" || this.ht.PMandal.value == null) {
        Swal.fire('warning', "Please select Mandal", 'warning');
        return false;
      }
      else if (!this.ht.PVillage.value || this.ht.PVillage.value == "" || this.ht.PVillage.value == null) {
        Swal.fire('warning', "Please select Village", 'warning');
        return false;
      }
      else if (!this.ht.HouseNo.value || this.ht.HouseNo.value == "" || this.ht.HouseNo.value == null) {
        Swal.fire('warning', "Please Enter House Number", 'warning');
        return false;
      }
      else if (!this.ht.PStrName.value || this.ht.PStrName.value == "" || this.ht.PStrName.value == null) {
        Swal.fire('warning', "Please Enter Streat Name", 'warning');
        return false;
      }
      else if ((!this.ht.PPincode.value || this.ht.PPincode.value == "" || this.ht.PPincode.value == null) && this.ht.PPincode.value.length != 6) {
        Swal.fire('warning', "Please Enter valid Pincode", 'warning');
        return false;
      }
    }

    if (!this.seldocpath) {
      Swal.fire('warning', "Please upload the document", 'warning');
      return false;
    }

    if (this.datef.GreaterDate(this.ht.PurchasedDate.value, this.ht.ExpiryDate.value)) {
      Swal.fire('warning', "Expire Date Should be greater than Start Date", 'warning');
      return false;
    }


    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "17";
    req.TYPEID = "301";
    req.INPUT_01 = this.ht.Whname.value;

    req.INPUT_02 = this.ht.WHtype.value;
    req.INPUT_03 = this.ht.SaleAmount.value;
    req.INPUT_04 = this.datef.format(this.ht.PurchasedDate.value);
    req.INPUT_05 = this.datef.format(this.ht.ExpiryDate.value);

    req.INPUT_06 = this.ht.Remarks.value;
    req.INPUT_07 = this.seldocpath;
    req.INPUT_08 = this.logUserrole;

    req.INPUT_10 = this.ht.TenderDec.value;


    req.INPUT_11 = this.ht.AppTenderValue.value;
    req.INPUT_12 = this.ht.Tenderat.value;
    req.INPUT_13 = this.ht.PArea.value;
    req.INPUT_14 = this.ht.HouseNo.value;
    req.INPUT_15 = this.ht.PStrName.value;
    req.INPUT_16 = this.ht.PLandmark.value;
    req.INPUT_19 = this.ht.PDistrict.value;
    req.INPUT_20 = this.ht.PMandal.value;
    req.INPUT_21 = this.ht.PVillage.value;
    req.INPUT_17 = this.ht.PPincode.value;
    req.INPUT_22 = sessionStorage.getItem("logUserSectionID");
    req.INPUT_23 = this.ht.RFPNumber.value;
    req.INPUT_24 = sessionStorage.getItem("logUserworkLocationName");
    req.INPUT_25 = sessionStorage.getItem("logUserDesigName");
    req.INPUT_26 = sessionStorage.getItem("logUserfirstName");
    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "GetTendersList").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Tender Details  Saved Successfully !!!", 'success');
         


        this.resetallData();
        this.isSubmit = false;


        this.addModal.hide();
        this.LoadDetails("REQUEST");

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));


  }


  SubmitL1Details() {
    this.l1isSubmit = true;


    // stop here if form is invalid
    if (this.AddLOneForm.invalid) {
      return false;
    }

    if (this.htl.Accno.value != this.htl.CAccno.value) {
      Swal.fire('warning', "Bank Account Number And Confirm Bank Account Number Must Be Same", 'warning');
      return false;
    }

    if (this.datef.GreaterDate(this.htl.startDate.value, this.htl.EndDate.value)) {
      Swal.fire('warning', "Contract End Date Should be greater than Contract Start Date", 'warning');
      return false;
    }

    if (this.datef.GreaterDate(this.htl.ExpectedstartDate.value, this.htl.ExpectedEndDate.value)) {
      Swal.fire('warning', "Contract Expected End Date Should be greater than Contract Expected Start Date", 'warning');
      return false;
    }
    if (!this.seldocpath) {
      Swal.fire('warning', "Please upload the Agreement document", 'warning');
      return false;
    }



    this.showloader = true;
    const req = new InputRequest();  

    let Sectionlist: string[] = [];
    let DEsglist: string[] = [];
    let Emplist: string[] = [];

    for (let i = 0; i < this.fe.length; i++) {
      Sectionlist.push(this.fe.value[i].dsSectionName);
      DEsglist.push(this.fe.value[i].dsDesigName);
      Emplist.push(this.fe.value[i].dsOffName);
    }
    req.DIRECTION_ID = "17";
    req.TYPEID = "305";



    req.INPUT_01 = this.RFMReg_id;
    req.INPUT_02 = sessionStorage.getItem("logUserworkLocationCode");

    req.INPUT_03 = this.htl.ldpname.value;
    req.INPUT_04 = this.lfname

    req.INPUT_05 = this.lpname;
    req.INPUT_06 = this.lmobile

    req.INPUT_07 = this.lmail;
    req.INPUT_08 = this.htl.TenderValue.value;
    req.INPUT_09 = this.logUserName;
    req.INPUT_10 = this.htl.SecurityDeposite.value;
    req.INPUT_11 = this.datef.format(this.htl.startDate.value);
    req.INPUT_12 = this.datef.format(this.htl.EndDate.value);
    req.INPUT_13 = this.datef.format(this.htl.ExpectedstartDate.value);
    req.INPUT_14 = this.datef.format(this.htl.ExpectedEndDate.value);
    req.INPUT_15 = this.htl.Amountrel.value;

    req.INPUT_16 = this.htl.Bankname.value;
    req.INPUT_17 = this.htl.Branchname.value;
    req.INPUT_18 = this.htl.Accno.value;
    req.INPUT_19 = this.htl.Ifsccode.value;
    req.INPUT_20 = this.htl.Bankholdername.value;
    req.INPUT_21 = this.htl.PANNo.value;
    req.INPUT_22 = sessionStorage.getItem("logUserSectionID");
    req.INPUT_24 = sessionStorage.getItem("logUserworkLocationtype");

    req.INPUT_25 = this.htl.Address.value;
    req.INPUT_26 = this.htl.WHCCAPeriod.value;
    req.INPUT_27 = this.seldocpath;
    req.INPUT_28 = this.htl.WHCCRemarks.value;



    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "GetTendersList").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "L1 Details  Saved Successfully !!!", 'success');
        
        this.lone = false;
        this.AddLOneModel.hide();
        this.AddLOneForm.reset();
        this.LoadDetails("REQUEST");

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));


  }
  public createImgPath = (serverPath: string) => {

    return `${this.service.filebaseUrl.replace("api/FilesUpload", "")}${serverPath}`;

  }

  public uploadFinished = (event) => {
    this.seldocpath = event.fullPath;
  }
  LoadPersonDetails() {
    debugger;
    this.showloader = true;
    const req = new InputRequest();  

    req.DIRECTION_ID = "17";
    req.TYPEID = "FIRM_PERSONS";

    req.INPUT_02 = this.RFMReg_id
    req.INPUT_03 = this.htl.ldpname.value;

    this.service.postData(req, "GetTendersList").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.personDetails = data.Details;

        this.lpname = data.Details[0].persoN_NAME;
        this.lfname = data.Details[0].firM_NAME;
        this.lmobile = data.Details[0].mobilE_NO;
        this.lmail = data.Details[0].emaiL_ID;
        this.lwname = data.Details[0].warehousE_NAME;
        this.lrfpamount = data.Details[0].paiD_AMOUNT;

        this.lsdate = data.Details[0].starT_DATE;
        this.ledate = data.Details[0].enD_DATE;
        this.ltdesc = data.Details[0].tendeR_DESCRIPTION;
        this.ltname = data.Details[0].tendeR_NAME;
        this.lone = true;
      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(data.Details);

      }




    },
      error => console.log(error));
  }
  ViewRFP(rfpdet) {

    this.rno = rfpdet.data.rfP_NUMBER;
    this.rloc = rfpdet.data.existinG_NEW;
    if (this.rloc == "NEW") {
      this.isShown = true;

    }
    else {
      this.isShown = false;

    }
    this.rwtype = rfpdet.data.warehousE_TYPE_NAME;
    this.rwname = rfpdet.data.warehousE_NAME;
    this.rwadd = rfpdet.data.dooR_NO + "," + rfpdet.data.streE_NAME + "," + rfpdet.data.landmark + "," + rfpdet.data.warD_VILLAGE_NAME + "," + rfpdet.data.mmC_NAME + "," + rfpdet.data.districT_NAME + "," + rfpdet.data.pincode;
    this.rtname = rfpdet.data.tendeR_NAME;
    this.rtdesc = rfpdet.data.tendeR_DESCRIPTION;
    this.ramount = rfpdet.data.amount;
    this.ratvalue = rfpdet.data.approximatioN_TEN_VALUE;
    this.rtsdate = rfpdet.data.starT_DATE;
    this.rtedate = rfpdet.data.enD_DATE;
    this.rremarks = rfpdet.data.remarks;
    this.preview_doc = rfpdet.data.document;
    debugger;
    if (this.preview_doc.includes('pdf')) {

      this.decryptFile1(this.preview_doc, "pdf");
      this.previewtagdoc = true;
      this.previewtagphoto = false;
    }
    else {
      this.previewtagphoto = true;
      this.previewtagdoc = false;

    }
    this.RFPDetailsModel.show();
  }


  EditRfp(rfpdet) {




    this.ht.RFPNumber.setValue(rfpdet.data.rfP_NUMBER);
    this.ht.Tenderat.setValue(rfpdet.data.existinG_NEW);
    if (rfpdet.data.existinG_NEW == "NEW") {
      this.tltag = true;
      this.LoadDistricts();


      this.ht.HouseNo.setValue(rfpdet.data.dooR_NO);
      this.ht.PStrName.setValue(rfpdet.data.streE_NAME);
      this.ht.PLandmark.setValue(rfpdet.data.landmark);
      this.ht.PPincode.setValue(rfpdet.data.pincode);
      this.ht.PDistrict.setValue(rfpdet.data.distincT_CODE);
      this.LoadurFlags();
      this.ht.PArea.setValue(rfpdet.data.ruraL_URBAN);
      this.DistrictChange();
      this.ht.PMandal.setValue(rfpdet.data.mmC_CODE);
      this.MandalChange();
      this.ht.PVillage.setValue(rfpdet.data.warD_VILLAGE_CODE);
    }
    else {
      this.tltag = false;
      this.LoadWhDetails('WHTYPE');

      this.ht.WHtype.setValue(rfpdet.data.warehousE_TYPE_NAME);
      this.LoadWarehouses('Warehouses');
      this.ht.Whname.setValue(rfpdet.data.warehousE_NAME);
    }


    this.ht.TenderDec.setValue(rfpdet.data.tendeR_DESCRIPTION);
    this.ht.SaleAmount.setValue(rfpdet.data.amount);
    this.ht.AppTenderValue.setValue(rfpdet.data.approximatioN_TEN_VALUE);
    this.ht.PurchasedDate.setValue(this.datef.parse((rfpdet.data.starT_DATE ? rfpdet.data.starT_DATE : "").replace("T00:00:00", "")))
    this.ht.ExpiryDate.setValue(this.datef.parse((rfpdet.data.enD_DATE ? rfpdet.data.enD_DATE : "").replace("T00:00:00", "")))

    this.ht.Remarks.setValue(rfpdet.data.remarks);

    if (rfpdet.data.document.includes('pdf')) {

      this.decryptFile1(rfpdet.data.document, "pdf");
      this.previewtagdoc = true;
      this.previewtagphoto = false;
    }
    else {
      this.decryptFile1(rfpdet.data.document, "png");
      this.previewtagphoto = true;
      this.previewtagdoc = false;
    }

    this.addModal.show();
  }
  decryptFile1(previewpath, type) {
    if (previewpath) {
      this.showloader = true;
      this.service.decryptFile(previewpath, "DecryptFile")
        .subscribe(data => {
          if (type == "pdf") {
            let blob: any; 

            blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");

            const blobUrl = URL.createObjectURL(blob);
            this.preview_doc = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          }
          else {
            this.seldocpath = data.docBase64;
          }
          this.showloader = false;

        },
          error => {
            console.log(error);
            this.preview_doc = "";
            this.showloader = false;
          });
    }
    else
      this.preview_doc = "";
  }
  ViewL1(rfpdet) {


    this.loneapr = false;
    this.lone = false;
    this.Lonedetails = [];
    this.lpname = "";
    this.lfname = "";
    this.lmobile = "";
    this.lmail = "";
    this.lwname = "";
    this.lrfpamount = "";

    this.lsdate = "";
    this.ledate = "";
    this.ltdesc = "";
    this.ltname = "";
    this.csdate = "";
    this.cedate = "";

    this.sdpamount = "";
    this.tamount = "";
    this.resetallData();
    this.htl.ldpname.setValue(null);
    if (rfpdet.data.apR_STATUS != "Approved") {
      Swal.fire('info', rfpdet.data.statuS_TEXT, 'info');
      return false;
    }
    else if (rfpdet.data.rfP_L1_STATUS == "1") {
      //start
      this.L1Details(rfpdet);
      //end
    }

    else {
      Swal.fire('warning', "L1 Assign Pending", 'warning');
    }
  }
  AddLOne(rfpdet) {

    this.loneapr = false;
    this.lone = false;
    this.Lonedetails = [];
    this.lpname = "";
    this.lfname = "";
    this.lmobile = "";
    this.lmail = "";
    this.lwname = "";
    this.lrfpamount = "";

    this.lsdate = "";
    this.ledate = "";
    this.ltdesc = "";
    this.ltname = "";
    this.csdate = "";
    this.cedate = "";

    this.sdpamount = "";
    this.tamount = "";
    this.resetallData();
    this.htl.ldpname.setValue(null);

    if (rfpdet.data.rfP_L1_STATUS == "1") {
      //start
      //this.L1Details(rfpdet);
      //end
      this.assignl1 = false;
    }
    else {
      this.assignl1 = true;
    }
    //else {
    this.showloader = true;

    // this.LoadSections();
    this.LoadLocationTypes();
    const req = new InputRequest();  

    req.DIRECTION_ID = "17";
    req.TYPEID = "FIRM_PERSONS";
    this.RFMReg_id = rfpdet.data.reQ_ID;
    this.RFMWhid = rfpdet.data.warehousE_ID;
    req.INPUT_02 = rfpdet.data.reQ_ID;

    this.service.postData(req, "GetTendersList").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Lonedetails = data.Details;
        this.loneapr = true;
        this.lone = false;
        this.AddLOneModel.show();
      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.AddLOneModel.hide();
        this.gridApi.setRowData(data.Details);

      }
    },
      error => console.log(error));
    // }




  }
  LoadDetails(val) {

    this.showloader = true;
    const req = new InputRequest();  
    this.StockDetails = [];
    req.DIRECTION_ID = "17";
    req.TYPEID = "RFP_DETAILS";
    req.INPUT_02 = val;
    req.INPUT_01 = this.logUserName;


    this.service.postData(req, "GetTendersList").subscribe(data => {
      this.showloader = false;
      this.istable = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.StockDetails = data.Details;

        this.gridApi.setRowData(this.StockDetails);
        //console.log(this.StockDetails);

      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(data.Details);

      }




    },
      error => console.log(error));


  }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;

    params.api.setRowData(this.StockDetails);

  }

  BindData1(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;

    params.api.setRowData(this.memberlist);

  }
  BindData2(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;

    params.api.setRowData(this.StockDetails);

  }

  LoanapprejApprovalform = this.formBuilder.group({
    dsApproverej: [''],
    dsSectionName: [''],
    dsDesigName: [''],
    dsOffName: [''],
    dsoffremarks: [''],
    WorkLocType: ['']

  });

  L1apprejApprovalform = this.formBuilder.group({
    l1Approverej: [''],
    l1SectionName: [''],
    l1DesigName: [''],
    l1OffName: [''],
    l1offremarks: [''],
    l1WorkLocType: ['']

  });


  LoadWarehouses(val) {
    this.ht.Whname.setValue(null);
    this.ht.PurchasedDate.setValue(this.datef.format(null));
    this.ht.ExpiryDate.setValue(this.datef.format(null));

    this.LoadWhDetails(val);
  }
  LoadWhDetails(val) {

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_08 = this.ht.WHtype.value;
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if (val == "WHTYPE")
          this.WHTypelist = data.Details;
        else
          this.whlist = data.Details;
      }

    },
      error => console.log(error));


  }
  get ht() { return this.HTTenderAddForm.controls; }
  get htl() { return this.AddLOneForm.controls; }
  get em() { return this.AddEmployee.controls; }
  get fe() { return this.em.EmployeeDetails as FormArray; }

  Docpriview(val) {
    this.previewModal.show();
  }

  hideaddModal() {
    this.addModal.hide();
  }

  hideaddMember() {
    this.AddMember.hide();
  }




  SubmitWHBDetails() {
    this.empsubmi = true;
    if (this.WeighbridgeForm.invalid) {
      return false;
    }
    this.showloader = true;
    let whblicenclist: string[] = [];
    let whbcmpnylist: string[] = [];
    let whbperiodlist: string[] = [];
    let whbvaluelist: string[] = [];
    let whbcmmncedatelist: string[] = [];
    let whbmanfbylist: string[] = [];
    let whbcapacitylist: string[] = [];

    for (let i = 0; i < this.f.length; i++) {

      whblicenclist.push(this.f.value[i].pname);
      whbmanfbylist.push(this.f.value[i].FirmName);
      whbcapacitylist.push(this.f.value[i].Amount);
      whbcmmncedatelist.push(this.f.value[i].Mobile);
      whbcmpnylist.push(this.f.value[i].Email);
    }


    const req = new InputRequest();  
    req.INPUT_02 = this.RFMReg_id;
    req.INPUT_03 = this.RFMWhid;
    req.DIRECTION_ID = "17";
    req.TYPEID = "304";
    req.INPUT_04 = whbmanfbylist.join(',');
    req.INPUT_05 = whblicenclist.join(',');
    req.INPUT_06 = whbcapacitylist.join(',');
    req.INPUT_07 = whbcmmncedatelist.join(',');
    req.INPUT_08 = whbcmpnylist.join(',');

    req.USER_NAME = this.logUserName;
    req.INPUT_09 = this.logUserrole;
    req.CALL_SOURCE = "Web";

    this.service.postData(req, "GetTendersList").subscribe(data => {

      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        debugger;
        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          Swal.fire('success', "Tender Members Details Saved Successfully !!!", 'success');

          this.WeighbridgeForm.reset();
          this.AddMember.hide();
          this.f.reset();
          this.f.clear();
          // this.addModal.hide();
          // this.LoadWareHousList();

        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));

  }
  resetallforms() {
    this.WeighbridgeForm.reset();
    this.whbsubmi = false;
    this.empsubmi = false;
  }



  AddWHB() {
    this.f.push(this.formBuilder.group({
      pname: ['', Validators.required],
      FirmName: ['', Validators.required],
      Amount: ['', Validators.required],
      Mobile: ['', Validators.required],
      Email: ['', Validators.required],
    }));

  }

  RemoveWHB(index) {
    this.f.removeAt(index);
  }

  L1Details(rfpdet) {

    this.showloader = true;
    this.LoadSections();
    const req1 = new InputRequest();

    req1.DIRECTION_ID = "17";
    req1.TYPEID = "L1_DETAILS";
    this.RFMReg_id = rfpdet.data.reQ_ID;
    this.RFMWhid = rfpdet.data.warehousE_ID;
    req1.INPUT_02 = rfpdet.data.reQ_ID;

    this.service.postData(req1, "GetTendersList").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.loneapr = false;
        this.lone = true;

        this.lpname = data.Details[0].persoN_NAME;
        this.lfname = data.Details[0].firM_NAME;
        this.lmobile = data.Details[0].mobilE_NO;
        this.lmail = data.Details[0].emaiL_ID;
        this.lwname = data.Details[0].warehousE_NAME;
        this.lrfpamount = data.Details[0].paiD_AMOUNT;

        this.csdate = data.Details[0].l1_START_DATE;
        this.cedate = data.Details[0].l1_END_DATE;

        this.sdpamount = data.Details[0].seC_DEPOSIT;
        this.tamount = data.Details[0].tendoR_AMOUNT;

        this.ltdesc = data.Details[0].tendeR_DESCRIPTION;
        this.ltname = data.Details[0].tendeR_NAME;


        this.LOneDetailsModel.show();
      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(data.Details);

      }

    },
      error => console.log(error));



  }

  History(Row) {

    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "RFP_REQ_HISTORY";
    req.INPUT_01 = Row.data.reQ_ID;
    this.service.postData(req, "GetTendersList").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.historyWarehousemodal.show();
        this.historylist = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", "No history Found", "info");
        this.historyWarehousemodal.hide();
      }
    },
      error => console.log(error));

  }


  hideaddL1DetailsModal() {
    this.LOneDetailsModel.hide();
  }
  hideaddRFPDetailsModal() {
    this.rno = ""
    this.rloc = ""
    this.rwtype = ""
    this.rwname = ""
    this.rwadd = ""
    this.rtname = ""
    this.rtdesc = ""
    this.ramount = ""
    this.ratvalue = ""
    this.rtsdate = ""
    this.rtedate = ""
    this.rremarks = ""
    this.preview_doc = ""
    this.previewtagphoto = false;
    this.previewtagdoc = false;
    this.RFPDetailsModel.hide();

  }

  DistrictChange() {
    this.pmandals = [];
    this.pvillages = [];
    this.ht.PMandal.setValue("");
    this.ht.PVillage.setValue("");
    if (this.ht.PDistrict.value && this.ht.PArea.value) {
      this.LoadMandals(this.ht.PDistrict.value, this.ht.PArea.value)
    }
  }
  TenderLocChange() {

    if (this.ht.Tenderat.value == "NEW") {
      this.LoadDistricts();
      this.LoadurFlags();
      this.tltag = true;
      this.tletag = false;
    }
    if (this.ht.Tenderat.value == "EXIST") {
      this.LoadWhDetails('WHTYPE');
      this.tltag = false;
      this.tletag = true;
    }
  }

  LoadMandals(distval: string, areaval: string) {
    this.showloader = true;

    const req = new InputRequest();  
    req.INPUT_01 = areaval;
    req.INPUT_02 = distval;

    this.service.postData(req, "GetMandlas").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.pmandals = data.Details;

      }

    },
      error => console.log(error));
  }


  LoadDistricts() {
    this.service.getData("GetDistricts").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.districts = data.Details;

      }

    },
      error => console.log(error));
  }

  MandalChange() {
    this.pvillages = [];
    this.ht.PVillage.setValue(null);
    if (this.ht.PDistrict.value && this.ht.PMandal.value) {
      this.LoadVillages(this.ht.PDistrict.value, this.ht.PMandal.value)
    }
  }

  LoadVillages(distval: string, manval: string) {
    this.showloader = true;

    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_02": distval, "INPUT_03": manval }

    this.service.postData(obj, "GetVillages").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.pvillages = data.Details;
      }

    },
      error => console.log(error));
  }
  LoadurFlags() {
    this.service.getData("GetAreaTypes").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.urlist = data.Details;

      }

    },
      error => console.log(error));
  }


  GetIFSCDetails() {
    if (this.htl.Ifsccode.value.length == 11) {
      this.showloader = true;
      var data = { 'INPUT_01': this.htl.Ifsccode.value };
      this.service.postData(data, "GetIFSCCodeDetails").subscribe(data => {
        this.showloader = false;

        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          let result = data.Details[0];

          this.htl.Bankname.setValue(result.banK_NAME);
          this.htl.Branchname.setValue(result.branch);
          this.htl.AccLength.setValue(result.aC_LEANTH);
        }
        else
          Swal.fire('warning', data.StatusMessage, 'warning');

      },
        error => console.log(error));
    }

  }

  AddEmpl() {
    this.fe.push(this.formBuilder.group({
      WorkLocType: [null, Validators.required],
      dsSectionName: [null, Validators.required],
      dsDesigName: [null, Validators.required],
      dsOffName: [null, Validators.required],

    }));
  }

  RemoveEMp(index) {
    this.fe.removeAt(index);
  }

  LoadSections() {


    this.service.getData("GetSections").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.sections = data.Details;

      }

    },
      error => console.log(error));
  }

  getdesignations(i) {
    debugger;


    this.Designationlist = [];

    this.fe.controls[i].patchValue({

      dsDesigName: null,
      dsOffName: null

    });
    if (this.fe.value[i].dsSectionName) {
      const req = new InputRequest();  
      req.TYPEID = "DD_OFFICER_NAME";
      req.USER_NAME = sessionStorage.getItem("logUserCode");
      req.INPUT_01 = this.fe.value[i].WorkLocType;
      req.INPUT_02 = this.fe.value[i].dsSectionName;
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
    this.showloader = false;

  }

  LoadLocationTypes() {
    this.worklocations = [];
    this.locations = [];
    this.Designationlist = [];

    this.service.getData("GetWorkLocations").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.worklocations = data.Details;

      }

    },
      error => console.log(error));
  }



  SubmitL1Employee() {
    this.l1isSubmit = true;
    if (this.AddEmployee.invalid) {
      return false;
    }
    this.showloader = true;
    let sectionlist: string[] = [];
    let designationlist: string[] = [];
    let officerlist: string[] = [];
    let workloclist: string[] = [];


    for (let i = 0; i < this.fe.length; i++) {
      workloclist.push(this.fe.value[i].WorkLocType);
      sectionlist.push(this.fe.value[i].dsSectionName);
      designationlist.push(this.fe.value[i].dsDesigName);
      officerlist.push(this.fe.value[i].dsOffName);

    }


    const req = new InputRequest();  

    req.INPUT_02 = this.RFMReg_id;
    req.INPUT_03 = this.RFMWhid;
    req.DIRECTION_ID = "17";
    req.TYPEID = "308";
    req.INPUT_06 = sectionlist.join(',');
    req.INPUT_04 = designationlist.join(',');
    req.INPUT_05 = officerlist.join(',');


    req.USER_NAME = this.logUserName;
    req.INPUT_07 = this.logUserrole;
    req.CALL_SOURCE = "Web";

    this.service.postData(req, "GetTendersList").subscribe(data => {

      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        debugger;
        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          Swal.fire('success', "Tender Members Details Saved Successfully !!!", 'success');

          this.employeeForm.reset();
          this.AddLOneModel.hide();

          this.fe.reset();
          this.fe.clear();
          this.fe.push(this.formBuilder.group({
            WorkLocType: [null, Validators.required],
            dsSectionName: [null, Validators.required],
            dsDesigName: [null, Validators.required],
            dsOffName: [null, Validators.required],

          }));
          // this.addModal.hide();
          // this.LoadWareHousList();

        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));

  }

  AddFalimy() {
    this.fam.push(this.formBuilder.group({
      milDes: ['', Validators.required],
      milAmt: ['', Validators.required],
      MilDate: ['', Validators.required],

    }));
  }

  RemoveFalimy(index) {
    this.fam.removeAt(index);
  }
  SubmitFamilyDetails() {

    this.familysubmi = true;
    if (this.employeeFamilyForm.invalid) {
      return false;
    }
    this.showloader = true;
    let mildeslist: string[] = [];
    let milamtlist: string[] = [];
    let mildatelist: string[] = [];


    for (let i = 0; i < this.fam.length; i++) {

      mildeslist.push(this.fam.value[i].milDes);
      milamtlist.push(this.fam.value[i].milAmt);
      mildatelist.push(this.datef.format(this.fam.value[i].MilDate));

    }
    const req = new InputRequest();  

    req.INPUT_01 = this.RFMReg_id;
     
    req.DIRECTION_ID = "17";
    req.TYPEID = "320";
    req.INPUT_02 = mildeslist.join(',');
    req.INPUT_03 = milamtlist.join(',');
    req.INPUT_04 = mildatelist.join(',');


    req.USER_NAME = this.logUserName;
   
    req.CALL_SOURCE = "Web";

    this.service.postData(req, "GetTendersList").subscribe(data => {

      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        debugger;
        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          Swal.fire('success', "Tender Milestones Details Saved Successfully !!!", 'success');

          this.employeeFamilyForm.reset();
         // this.AddLOneModel.hide();

          this.fam.reset();
          this.fam.clear();
          this.fam.push(this.formBuilder.group({
            milDes: ['', Validators.required],
            milAmt: ['', Validators.required],
            MilDate: ['', Validators.required],

          }));
          // this.addModal.hide();
          // this.LoadWareHousList();

        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');

      }
      else
      Swal.fire('warning', "Insertion failed", 'warning');

    },
      error => console.log(error));

  }


lreqapp(val) {
  if (val == '1') {
    this.lradname = "1";
    this.Loadl1Details("REQUEST");
  }
  if (val == '2') {
    this.lradname = "2";
    this.Loadl1Details("DONE");

  }
  if (val == '0') {
    this.lradname = "0";
    this.Loadl1Details("APPROVAL");
  }
}

Loadl1Details(val) {
  this.showloader = true;
  const req = new InputRequest();  
  req.DIRECTION_ID = "17";
  req.TYPEID = "L1_DETAILS";
  req.INPUT_02 = val;
  req.INPUT_01 = this.logUserName;
  this.service.postData(req, "GetTendersList").subscribe(data => {
    this.showloader = false;
    this.istable = true;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.StockDetails = data.Details;
      this.gridApi1.setRowData(this.StockDetails);
    }
    else {

      this.gridApi1.setRowData(data.Details);

    }
  },
    error => console.log(error));
}
LoadLocations1(loctype: string) {
  this.showloader = true;
  this.locations = [];
  this.Designationlist = [];

  this.LoanapprejApprovalform.controls.dsDesigName.setValue('');
  this.L1apprejApprovalform.controls.l1DesigName.setValue('');
  this.LoanapprejApprovalform.controls.dsOffName.setValue('');
  this.L1apprejApprovalform.controls.l1OffName.setValue('');
  this.L1apprejApprovalform.controls.l1SectionName.setValue('');
  this.LoanapprejApprovalform.controls.dsSectionName.setValue('');

  var data = { "INPUT_01": loctype };
  this.service.postData(data, "Getregionsections").subscribe(data => {
    this.showloader = false;

    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.locations = data.Details;

    }

  },
    error => console.log(error));
}
LoadLocations(i) {
  this.showloader = true;
  this.locations = [];
  this.Designationlist = [];

  this.fe.controls[i].patchValue({
    dsSectionName: null,
    dsDesigName: null,
    dsOffName: null

  });

  var data = { "INPUT_01": this.fe.value[i].WorkLocType };
  this.service.postData(data, "Getregionsections").subscribe(data => {
    this.showloader = false;

    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.locations = data.Details;

    }

  },
    error => console.log(error));
}

pagechange(page) {
  if (page == "rfp") {
    //this.router.navigate(['/RFPApproveReject']);
    window.location.href = this.service.sidemenuurl + '/RFPApproveReject';
  }
  else if (page == "wcd") {

    //this.router.navigate(['/WHConstructionRequestRFP']);
    window.location.href = this.service.sidemenuurl + '/WHConstructionRequestRFP';
  }
  else if (page == "wcr") {

    //this.router.navigate(['/WHConstructionRequest']);
    window.location.href = this.service.sidemenuurl + '/WHConstructionRequest';
  }
  else if (page == "loan") {

    //this.router.navigate(['/WHCReqLoanDetails']);
    window.location.href = this.service.sidemenuurl + '/WHCReqLoanDetails';
  }
  else if (page == "l1") {


  }
  else if (page == "pwcr") {

    //this.router.navigate(['/WarehouseConstructionPayment']);
    window.location.href = this.service.sidemenuurl + '/WarehouseConstructionPayment';
  }
}



hidepushbackmodal() {
  this.apprModal1.hide();
}

reloadCurrentRoute() {
  let currentUrl = this.router.url;
  this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
    this.router.navigate([currentUrl]);
  });
}


Cancelclick() {

  this.reloadCurrentRoute();
}


pushbackClicked1(event, val) {
  this.value = "";
  this.value = val;
  this.sec = event.data.froM_DEPT_ID;
  this.req = event.data.reQ_ID;
  this.l1_REQ_CODE = "";
  this.persoN_ID = "";
  this.l1_REQ_CODE = event.data.l1_REQ_CODE;
  this.persoN_ID = event.data.persoN_ID;

  this.desg = event.data.froM_DESINGNATION;
  this.offnme = event.data.froM_OFFICER_CODE;
  this.loctype = event.data.froM_DEPT_ID;
  this.locname = event.data.froM_DEPT_TYPE;
  this.officernme = event.data.froM_OFFICER_NAME
  this.apprModal1.show();


}

pushbackokclick() {
  const req = new InputRequest();  
  this.showloader = true; 
  req.INPUT_03 = this.loctype;
  req.INPUT_05 = this.offnme;
  req.INPUT_06 = this.officernme;
  req.INPUT_10 = this.Worklocname;
  req.INPUT_08 = sessionStorage.getItem("logUserworkLocationtype");
  req.USER_NAME = this.logUsercode;
  req.DIRECTION_ID = "17";
  if (this.value == "l") {
    req.TYPEID = "312";
    req.INPUT_11 = this.req;
    req.INPUT_02 = this.l1_REQ_CODE;
    req.INPUT_12 = this.persoN_ID;

  }
  else {
    req.TYPEID = "309";
    req.INPUT_02 = this.req;
  }
  req.CALL_SOURCE = "WEB";
  this.service.postData(req, "GetTendersList").subscribe(data => {

    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      Swal.fire("success", "Record was pushback to " + this.officernme, "success");
      this.apprModal1.hide();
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




sendclicked(event, val) {
  const data = event.data;
  this.value = "";
  this.value = val;
  this.RFMReg_id = "";
  this.RFMWhid = "";
  this.reqsection = "";
  this.reqemployee = "";
  this.reqdes = "";
  this.sec = "";
  this.req = "";
  this.desg = "";
  this.offnme = ""; this.loctype = "";
  this.offnme = ""; this.officernme = "";
  this.locname = "";

  this.senddiv = false;
  this.l1_REQ_CODE = "";
  this.persoN_ID = "";


  this.l1_REQ_CODE = event.data.l1_REQ_CODE;
  this.persoN_ID = event.data.persoN_ID;

  this.RFMReg_id = data.reQ_ID;
  this.RFMWhid = data.warehousE_ID;
  this.reqsection = data.froM_DEPT_TYPE + "," + data.froM_DEPARTMENT;
  this.reqdes = data.froM_DESINGNATION;
  this.reqemployee = data.froM_OFFICER_NAME;

  this.sec = event.data.froM_DEPT_ID;
  this.req = event.data.reQ_ID;
  this.desg = event.data.froM_DESINGNATION;
  this.offnme = event.data.froM_OFFICER_CODE;
  this.loctype = event.data.froM_DEPT_ID;
  this.locname = event.data.froM_DEPT_TYPE;
  this.officernme = event.data.froM_OFFICER_NAME
  //this.LoanapprejApprovalform.controls.dsApproverej.setValue("");
  this.LoadLocationTypes();
  if (this.value == "r") {
    this.DsApprovalModal.show();
  }
  else {
    this.L1ApprovalModal.show();
  }

}
cancelmesgModal() {
  this.cancelapprModal.hide();
}
Cancelreqclick() {
  this.cancelapprModal.hide();
}
cancelclicked(event, val) {
  this.value = "";
  this.value = val;
  this.sec = "";
  this.req = "";
  this.desg = "";
  this.offnme = ""; this.loctype = "";
  this.offnme = ""; this.officernme = "";
  this.locname = "";
  this.cancelapprModal.show();
  this.l1_REQ_CODE = "";
  this.persoN_ID = "";


  this.l1_REQ_CODE = event.data.l1_REQ_CODE;
  this.persoN_ID = event.data.persoN_ID;
  this.sec = event.data.froM_DEPT_ID;
  this.req = event.data.reQ_ID;
  this.desg = event.data.froM_DESINGNATION;
  this.offnme = event.data.froM_OFFICER_CODE;
  this.loctype = event.data.froM_DEPT_ID;
  this.locname = event.data.froM_DEPT_TYPE;
  this.officernme = event.data.froM_OFFICER_NAME
}


hidehistorymasterModal() {
  this.historyWarehousemodal.hide();
}
cancelsubmit() {

  const req = new InputRequest();  

  this.showloader = true;
  req.DIRECTION_ID = "17";
  if (this.value == "l") {
    req.TYPEID = "314";
    req.INPUT_11 = this.req;
    req.INPUT_02 = this.l1_REQ_CODE;
    req.INPUT_12 = this.persoN_ID;
  }
  else {
    req.TYPEID = "311";
    req.INPUT_02 = this.req;
  }

  req.INPUT_08 = sessionStorage.getItem("logUserworkLocationtype");
  req.USER_NAME = this.logUsercode;
  req.CALL_SOURCE = "WEB";
  this.service.postData(req, "GetTendersList").subscribe(data => {

    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      Swal.fire("success", "Your Request was Cancelled Successfully", "success");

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


L1Approvediv(row) {
  const data = row.data;
  if (data.rfP_L1_STATUS == "0") {
    Swal.fire("info", "L1 Not Assigned", "info");

    return false;
  }



  this.RFMReg_id = "";
  this.RFMWhid = "";
  this.reqsection = "";
  this.reqemployee = "";
  this.reqdes = "";
  this.l1_REQ_CODE = "";
  this.persoN_ID = "";

  this.senddiv = true;
  this.RFMReg_id = data.reQ_ID;
  this.l1_REQ_CODE = data.l1_REQ_CODE;
  this.persoN_ID = data.persoN_ID;
  this.RFMWhid = data.warehousE_ID;
  this.reqsection = data.froM_DEPT_TYPE + "," + data.froM_DEPARTMENT;
  this.reqdes = data.froM_DESINGNATION;
  this.reqemployee = data.froM_OFFICER_NAME;

  this.LoadLocationTypes();

  this.L1ApprovalModal.show();

}

sectionchange(val) {
  this.Designationlist = [];
  this.LoanapprejApprovalform.controls.dsDesigName.setValue('');
  this.L1apprejApprovalform.controls.l1DesigName.setValue('');
  this.LoanapprejApprovalform.controls.dsOffName.setValue('');
  this.L1apprejApprovalform.controls.l1OffName.setValue('');

  this.getdesignationsa(val);

  //this.nameslist();

}



getdesignationsa(val) {

  this.showloader = true;
  const req = new InputRequest();  
  req.TYPEID = "DD_OFFICER_NAME";
  req.USER_NAME = sessionStorage.getItem("logUserCode");
  if (val == "RFP") {
    req.INPUT_01 = this.LoanapprejApprovalform.controls.WorkLocType.value;
    req.INPUT_02 = this.LoanapprejApprovalform.controls.dsSectionName.value;
  }
  else {
    req.INPUT_01 = this.L1apprejApprovalform.controls.l1WorkLocType.value;
    req.INPUT_02 = this.L1apprejApprovalform.controls.l1SectionName.value;
  }
  this.service.postData(req, "GetFamilynames").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

      this.Designationlist = data.Details;
    }
    else {
      this.showloader = false;
      Swal.fire("info", data.StatusMessage, "info");

    }
  },
    error => console.log(error));

}
approverejectfun(apprejval) {
  if (apprejval == "1") {

    this.sections = [];
    this.Designationlist = [];
    this.worklocations = [];
    this.LoanapprejApprovalform.controls.dsSectionName.setValue('');
    this.LoanapprejApprovalform.controls.dsDesigName.setValue('');
    this.LoanapprejApprovalform.controls.dsOffName.setValue('');
    this.LoanapprejApprovalform.controls.WorkLocType.setValue('');
    this.LoadLocationTypes();

    this.forwardeddivs = true;

  }
  else if (apprejval == "2") {

    this.sections = [];
    this.Designationlist = [];
    this.worklocations = [];
    this.LoanapprejApprovalform.controls.dsSectionName.setValue('');
    this.LoanapprejApprovalform.controls.dsDesigName.setValue('');
    this.LoanapprejApprovalform.controls.dsOffName.setValue('');
    this.LoanapprejApprovalform.controls.WorkLocType.setValue('');

    this.forwardeddivs = false;

  }
  else {

    this.sections = [];
    this.Designationlist = [];
    this.worklocations = [];
    this.LoanapprejApprovalform.controls.dsSectionName.setValue('');
    this.LoanapprejApprovalform.controls.dsDesigName.setValue('');
    this.LoanapprejApprovalform.controls.dsOffName.setValue('');
    this.LoanapprejApprovalform.controls.WorkLocType.setValue('');

    this.forwardeddivs = false;

  }
}

CloseDsApprovalModal() {
  this.DsApprovalModal.hide();
}

CloseL1ApprovalModal() {
  this.L1ApprovalModal.hide();
}
l1approverejectfun(apprejval) {
  if (apprejval == "1") {

    this.sections = [];
    this.Designationlist = [];
    this.worklocations = [];
    this.L1apprejApprovalform.controls.l1SectionName.setValue('');
    this.L1apprejApprovalform.controls.l1DesigName.setValue('');
    this.L1apprejApprovalform.controls.l1OffName.setValue('');
    this.L1apprejApprovalform.controls.l1WorkLocType.setValue('');
    this.LoadLocationTypes();
    this.forwardeddivsl = true;

  }
  else {

    this.sections = [];
    this.Designationlist = [];
    this.worklocations = [];
    this.L1apprejApprovalform.controls.l1SectionName.setValue('');
    this.L1apprejApprovalform.controls.l1DesigName.setValue('');
    this.L1apprejApprovalform.controls.l1OffName.setValue('');
    this.L1apprejApprovalform.controls.l1WorkLocType.setValue('');
    this.LoadLocationTypes();
    this.forwardeddivsl = false;

  }
}

LocationChange(flag: string) {
  if (flag == "L1") {
    this.LoadLocations1(this.L1apprejApprovalform.controls.l1WorkLocType.value);
  }
  else {
    this.LoadLocations1(this.LoanapprejApprovalform.controls.WorkLocType.value);

  }



}
submit() {

  this.showloader = true;
  if (this.senddiv == true) {
    if (this.LoanapprejApprovalform.controls.dsApproverej.value == "" || this.LoanapprejApprovalform.controls.dsApproverej.value == null || this.LoanapprejApprovalform.controls.dsApproverej.value == undefined) {
      Swal.fire("info", "Please Select Approve/Reject", "info");
      this.showloader = false;
      return;
    }
  }
  if (this.LoanapprejApprovalform.controls.dsApproverej.value == "1" || this.senddiv == false) {
    if (this.LoanapprejApprovalform.controls.dsSectionName.value == "" || this.LoanapprejApprovalform.controls.dsSectionName.value == null || this.LoanapprejApprovalform.controls.dsSectionName.value == undefined) {
      Swal.fire("info", "Please select Section Name", "info");
      this.showloader = false;
      return;
    }
    if (this.LoanapprejApprovalform.controls.dsoffremarks.value == "" || this.LoanapprejApprovalform.controls.dsoffremarks.value == null || this.LoanapprejApprovalform.controls.dsoffremarks.value == undefined) {
      Swal.fire("info", "Please Enter Remarks", "info");
      this.showloader = false;
      return;
    }


    if (this.LoanapprejApprovalform.controls.dsOffName.value == "" || this.LoanapprejApprovalform.controls.dsOffName.value == null || this.LoanapprejApprovalform.controls.dsOffName.value == undefined) {
      Swal.fire("info", "Please Select OfficerName", "info");
      this.showloader = false;
      return;
    }

    if (this.LoanapprejApprovalform.controls.dsDesigName.value == "" || this.LoanapprejApprovalform.controls.dsDesigName.value == null || this.LoanapprejApprovalform.controls.dsDesigName.value == undefined) {
      Swal.fire("info", "Please Select Designation", "info");
      this.showloader = false;
      return;
    }
  }

  if (this.LoanapprejApprovalform.controls.dsApproverej.value == "0" || this.LoanapprejApprovalform.controls.dsApproverej.value == "2") {
    if (this.LoanapprejApprovalform.controls.dsoffremarks.value == "" || this.LoanapprejApprovalform.controls.dsoffremarks.value == null || this.LoanapprejApprovalform.controls.dsoffremarks.value == undefined) {
      Swal.fire("info", "Please Enter Remarks", "info");
      this.showloader = false;
      return;
    }
  }
  if (this.LoanapprejApprovalform.controls.dsApproverej.value == "1" || this.senddiv == false) {
    const req = new InputRequest();  

    this.showloader = true;
    req.DIRECTION_ID = "17";
    if (this.senddiv == false) {
      req.TYPEID = "310";
    }
    else {
      req.TYPEID = "302";
    }

    req.INPUT_01 = "";
    req.INPUT_02 = this.RFMReg_id;
    req.INPUT_03 = this.LoanapprejApprovalform.controls.dsSectionName.value;
    req.INPUT_04 = this.LoanapprejApprovalform.controls.dsoffremarks.value;
    req.INPUT_05 = this.LoanapprejApprovalform.controls.dsOffName.value;
    req.USER_NAME = sessionStorage.getItem("logUserCode");
    req.INPUT_08 = sessionStorage.getItem("logUserworkLocationName");
    req.INPUT_09 = sessionStorage.getItem("logUserSectionID");
    req.INPUT_10 = this.LoanapprejApprovalform.controls.WorkLocType.value;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "GetTendersList").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.DsApprovalModal.hide();
        Swal.fire("success", "Approved Successfully", "success");
        this.reloadCurrentRoute();
      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');


      }
    },
      error => console.log(error));
    this.showloader = false;
  }
  if (this.LoanapprejApprovalform.controls.dsApproverej.value == "0") {
    const req = new InputRequest();  

    this.showloader = true;
    req.DIRECTION_ID = "17";
    req.TYPEID = "303";
    req.INPUT_02 = this.RFMReg_id;
    req.INPUT_05 = this.Secname;
    req.INPUT_04 = this.LoanapprejApprovalform.controls.dsoffremarks.value;
    req.USER_NAME = sessionStorage.getItem("logUserCode");;
    req.INPUT_08 = sessionStorage.getItem("logUserworkLocationName");//depttype
    req.INPUT_09 = sessionStorage.getItem("logUserSectionID"); //sectionid

    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "GetTendersList").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.DsApprovalModal.hide();
        Swal.fire("success", "Rejected Successfully", "success");
        this.reloadCurrentRoute();

      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.DsApprovalModal.hide();



      }


    },
      error => console.log(error));
    this.showloader = false;

  }
}

l1submit() {

  this.showloader = true;
  if (this.senddiv == true) {
    if (this.L1apprejApprovalform.controls.l1Approverej.value == "" || this.L1apprejApprovalform.controls.l1Approverej.value == null || this.L1apprejApprovalform.controls.l1Approverej.value == undefined) {
      Swal.fire("info", "Please Select Approve/Reject", "info");
      this.showloader = false;
      return;
    }
  }
  if (this.L1apprejApprovalform.controls.l1Approverej.value == "1" || this.senddiv == false) {
    if (this.L1apprejApprovalform.controls.l1SectionName.value == "" || this.L1apprejApprovalform.controls.l1SectionName.value == null || this.L1apprejApprovalform.controls.l1SectionName.value == undefined) {
      Swal.fire("info", "Please select Section Name", "info");
      this.showloader = false;
      return;
    }
    if (this.L1apprejApprovalform.controls.l1offremarks.value == "" || this.L1apprejApprovalform.controls.l1offremarks.value == null || this.L1apprejApprovalform.controls.l1offremarks.value == undefined) {
      Swal.fire("info", "Please Enter Remarks", "info");
      this.showloader = false;
      return;
    }


    if (this.L1apprejApprovalform.controls.l1OffName.value == "" || this.L1apprejApprovalform.controls.l1OffName.value == null || this.L1apprejApprovalform.controls.l1OffName.value == undefined) {
      Swal.fire("info", "Please Select OfficerName", "info");
      this.showloader = false;
      return;
    }

    if (this.L1apprejApprovalform.controls.l1DesigName.value == "" || this.L1apprejApprovalform.controls.l1DesigName.value == null || this.L1apprejApprovalform.controls.l1DesigName.value == undefined) {
      Swal.fire("info", "Please Select Designation", "info");
      this.showloader = false;
      return;
    }
  }

  if (this.L1apprejApprovalform.controls.l1Approverej.value == "0") {
    if (this.L1apprejApprovalform.controls.l1offremarks.value == "" || this.L1apprejApprovalform.controls.l1offremarks.value == null || this.L1apprejApprovalform.controls.l1offremarks.value == undefined) {
      Swal.fire("info", "Please Enter Remarks", "info");
      this.showloader = false;
      return;
    }
  } if (this.L1apprejApprovalform.controls.l1Approverej.value == "1" || this.senddiv == false) {
    const req = new InputRequest();  

    this.showloader = true;
    req.DIRECTION_ID = "17";

    if (this.senddiv == false) {

      req.TYPEID = "313";
    }
    else {
      req.TYPEID = "306";
    }
    req.INPUT_01 = "";
    req.INPUT_02 = this.l1_REQ_CODE;

    req.INPUT_03 = this.L1apprejApprovalform.controls.l1SectionName.value;
    req.INPUT_04 = this.L1apprejApprovalform.controls.l1offremarks.value;
    req.INPUT_05 = this.L1apprejApprovalform.controls.l1OffName.value;
    req.USER_NAME = sessionStorage.getItem("logUserCode");
    req.INPUT_08 = sessionStorage.getItem("logUserworkLocationName");
    req.INPUT_09 = sessionStorage.getItem("logUserSectionID");
    req.INPUT_10 = this.L1apprejApprovalform.controls.l1WorkLocType.value;
    req.INPUT_11 = this.RFMReg_id;
    req.INPUT_12 = this.persoN_ID;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "GetTendersList").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.DsApprovalModal.hide();
        this.L1ApprovalModal.hide();

        this.reloadCurrentRoute();
        Swal.fire("success", "Approved Successfully", "success");
      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');

        this.reloadCurrentRoute();

      }
    },
      error => console.log(error));
    this.showloader = false;
  }
  if (this.L1apprejApprovalform.controls.l1Approverej.value == "0" || this.L1apprejApprovalform.controls.l1Approverej.value == "2") {
    const req = new InputRequest();  

    this.showloader = true;
    req.DIRECTION_ID = "17";
    req.TYPEID = "307";
    req.INPUT_02 = this.l1_REQ_CODE;
    req.INPUT_05 = this.Secname;
    req.INPUT_04 = this.L1apprejApprovalform.controls.l1offremarks.value;
    req.USER_NAME = sessionStorage.getItem("logUserCode");;
    req.INPUT_08 = sessionStorage.getItem("logUserworkLocationName");//depttype
    req.INPUT_09 = sessionStorage.getItem("logUserSectionID"); //sectionid
    req.INPUT_11 = this.RFMReg_id;
    req.INPUT_12 = this.persoN_ID;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "GetTendersList").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.DsApprovalModal.hide();
        this.L1ApprovalModal.hide();

        this.reloadCurrentRoute();
        Swal.fire("success", "Rejected Successfully", "success");


      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.DsApprovalModal.hide();
        this.L1ApprovalModal.hide();

        this.reloadCurrentRoute();


      }


    },
      error => console.log(error));
    this.showloader = false;

  }
}

  

}

 
