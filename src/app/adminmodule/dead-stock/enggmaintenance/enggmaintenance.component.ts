import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpEventType } from '@angular/common/http';
import { AgGridAngular } from 'ag-grid-angular';
import { DSButtonRendererComponent } from 'src/app/custome-directives/DSbutton-renderer.component';
import { DomSanitizer } from '@angular/platform-browser';
import { analyzeAndValidateNgModules, TmplAstRecursiveVisitor } from '@angular/compiler';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { DigiServices } from 'src/app/Services/Digilocker.services';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { TechnicalDeadStockRegisterComponent } from 'src/app/Warehouse_Reports/technical-dead-stock-register/technical-dead-stock-register.component';

@Component({
  selector: 'app-enggmaintenance',
  templateUrl: './enggmaintenance.component.html',
  styleUrls: ['./enggmaintenance.component.css']
})
export class EnggmaintenanceComponent implements OnInit {
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  loguserrole: string = sessionStorage.getItem("logUserrole");
  ispwdchanged: string = sessionStorage.getItem("logUserisChnagePassword");
  loguserid: string = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  Worklocttype: string = sessionStorage.getItem("logUserworkLocationtype");
  SecCode: string = sessionStorage.getItem("logUserSectionID");
  Secname: string = sessionStorage.getItem("logUserSectionName");
  Workloctype: string = sessionStorage.getItem("logUserworkLocationtype");
  public components;
  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 70, cellRenderer: 'rowIdRenderer', floatingFilter: false, },

    // {
    //   headerName: 'Request Id', width: 200, field: 'form_id', onCellClicked: this.makeCellClicked.bind(this),
    //   cellRenderer: function (params) {
    //     return '<u style="color:blue">' + params.value + '</u>';
    //   },
    // },

    { headerName: 'Request Id', maxWidth: 150, field: 'form_id', cellRenderer: 'actionrender' },


    // { headerName: 'WareHouse Name', width: 200, field: 'warehouse_name' },
    { headerName: 'From section', width: 200, field: 'froM_DEPARTMENT' },
    { headerName: 'Requested Date', width: 200, field: 'inserteD_ON' },

    { headerName: 'Payment Status', width: 200, field: 'paymenT_STATUS_TEXT' },
    { headerName: 'Refund Amount', width: 200, field: 'repaymenT_AMOUNT' },
    { headerName: 'Status', width: 200, field: 'statuS_TEXT' },

  ];



  // columnDefs = [
  //   { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false, },
  //   { headerName: 'WareHouse Name', width: 200, field: 'warehouse_name',cellRenderer: 'actionrender'},
  //   { headerName: 'Sub Category Name', width: 200, field: 'suB_ITEM_NAME' },
  //   { headerName: 'Item Type', width: 200, field: 'iteM_type_NAME' },
  //   { headerName: 'Status', width: 200, field: 'forM_STATUS' },
  //   { headerName: 'Sanctioned Amount', width: 200, field: 'approveD_AMOUNT' },

  //   { headerName: 'Payment Status', width: 200, field: 'paymenT_SANCTIONED' },
  //   { headerName: 'Refund Amount', width: 200, field: 'repaymenT_AMOUNT' },





  // { headerName: 'Rejected Remarks',  width: 300, field: 'rejecteD_REMARKS'  },
  // { headerName: 'Recent Action at Designation', width: 300, field: 'officeR_DESIGNATION'  },
  // { headerName: 'Recent Action at Name', width: 300, field: 'officeR_NAME'  },
  // {
  //   headerName: 'Action',unSortIcon: false,field: 'ediT_STATUS', cellRenderer: 'buttonRenderer',
  //   cellRendererParams: {
  //     CancelClick: this.Cancel.bind(this),

  imglist: string[] = [];

  modeltitle: string = "Add";
  submitted: boolean = false;
  showloader: boolean = false;
  sectiondd: any[];
  categorydd: any[];
  SubCategorydd: any[];
  Itemdropdown: any[];
  public progress: number;
  public message: string;
  public message1: string;
  doc_change: boolean = false;
  doc_change1: boolean = false;
  response: { dbPath: '' };
  Base64Image: any;
  StockDOC: any;
  ImagePath: any;
  Formaddarray: any;
  progress1: any;
  response1: { dbPath: '' };
  gridApi: any;
  gridColumnApi: any;
  defaultColDef: any = [];
  frameworkComponents: any;

  DeadStockList: any[];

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
  seldocpath: any;
  seldoctype: string = "";
  seldoccat: string = "";
  seldocpath2: any;
  seldoctype2: string = "";
  seldoccat2: string = "";
  NgbDateStruct: any;
  minDate:any;
  constructor(private router: Router,
    private service: CommonServices,
    private sanitizer: DomSanitizer,
    private digiservice: DigiServices,
    private fb: FormBuilder,private datef: CustomDateParserFormatter) {

    if (!this.loguserrole || this.ispwdchanged == '0') {
      this.router.navigate(['/Login']);
      return;
    }

    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    const current = new Date();
    this.minDate = {
      year: current.getFullYear(),
      month: current.getMonth() + 1,
      day: current.getDate()
    };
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
      buttonRenderer: DSButtonRendererComponent,
    }
    let edithtml = "";
    let viewhtml = "";
    let payhtml = "";
    let sendhtml="";
    let cancelhtml="";
    let pushbackhtml="";
    let donehtml="";
    let paymenrefdthtml="";
    if (this.IsPerUpdate == "1"){
      edithtml =   '<span class="dropdown-item text-center ApproveClick"><img src="assets/app-assets/images/approve-reject.svg" width="20"> Approve/Reject</span>';
           
      sendhtml=  '<span class="dropdown-item text-center SendClicked"><i class="fa fa-paper-plane"></i> Send</span>';
      cancelhtml=  '<span class="dropdown-item text-center Cancelclicked"><i class="fa fa-times"></i> Cancel</span>';
      pushbackhtml='<span class="dropdown-item text-center PushbackClicked"><img src="assets/app-assets/images/push-back.svg" width="16"> Pushback</span>';
      paymenrefdthtml='<span class="dropdown-item text-center paymentrefundClick"><img src="assets/app-assets/images/payment-refund.svg" width="20"> Payment Refund</span>';
    }
     if (this.IsPerView == "1") {
      viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
      '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>';
      payhtml = '<span class="dropdown-item text-center"><i class="fa fa-money"></i> Pay</span>';
      donehtml= '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>';
    }




    this.components = {

      rowIdRenderer: function (params) {

        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {

        var eSpan3 = document.createElement('div');

        if (params.data.geT_STATUS == "REQUEST") {
          if (params.data.reversE_STATUS == "1") {
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +sendhtml+cancelhtml+viewhtml+
            //   '<span class="dropdown-item text-center SendClicked"><i class="fa fa-paper-plane"></i> Send</span>' +
            //   '<span class="dropdown-item text-center Cancelclicked"><i class="fa fa-times"></i> Cancel</span>' +
            //   '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
            //   '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>'
            // // '<span class="dropdown-item text-center GGHClick"><i class="fa fa-eye"></i> Upload GGH/Aarogyasri</span>'
            '</div>';
          }

          else {

            if (params.data.approveD_STATUS == "1") {

              eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
                '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +paymenrefdthtml+
                // '<span class="dropdown-item text-center paymentrefundClick"><img src="assets/app-assets/images/payment-refund.svg" width="20"> Payment Refund</span>' +


                '</div>';
            }
            else {

              eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
                '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +viewhtml+
                // '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
                // '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>'
              // '<span class="dropdown-item text-center GGHClick"><i class="fa fa-eye"></i> Upload GGH/Aarogyasri</span>'
              '</div>';
            }
          }
        }
        if (params.data.geT_STATUS == "APPROVAL") {

          if (params.data.approvE_STATUS == "0"|| params.data.approvE_STATUS == "1") { 

            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +edithtml+viewhtml+pushbackhtml+
              // '<span class="dropdown-item text-center ApproveClick"><img src="assets/app-assets/images/approve-reject.svg" width="20"> Approve/Reject</span>' +
              // '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
              // '<span class="dropdown-item text-center PushbackClicked"><img src="assets/app-assets/images/push-back.svg" width="16"> Pushback</span>'
            // '<span class="dropdown-item text-center GGHClick"><i class="fa fa-eye"></i> Upload GGH/Aarogyasri</span>'
            '</div>';
          }
          // if (params.data.approvE_STATUS == "1") {
          //   eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          //     '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
          //     '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>'

          //   // '<span class="dropdown-item text-center GGHClick"><i class="fa fa-eye"></i> Upload GGH/Aarogyasri</span>'
          //   '</div>';
          // }

          // if (params.data.status == "2") {
          //   eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          //     '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
          //     '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>'

          //   '</div>';
          // }

          if (params.data.approvE_STATUS == "3") {
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +viewhtml+payhtml+
            //   '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>'

            // '<span class="dropdown-item text-center"><i class="fa fa-money"></i> Pay</span>'

            '</div>';
          }
          // if (params.data.status == "4") {
          //   eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          //     '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
          //     '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
          //     '<span class="dropdown-item text-center PreviewClick"><i class="fa fa-eye"></i> Preview</span>' 


          //     '</div>';
          // }
        }
        
        if (params.data.geT_STATUS == "DONE") {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +donehtml+
            // '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>'
          // '<span class="dropdown-item text-center GGHClick"><i class="fa fa-eye"></i> Upload GGH/Aarogyasri</span>'
          '</div>';

        }
        return eSpan3;
      },
    }
  }




  @ViewChild('addModal') public addModal: ModalDirective;

  @ViewChild('PreviewModal') public PreviewModal: ModalDirective;
  @ViewChild('mrPreviewModal') public mrPreviewModal: ModalDirective;
  @ViewChild('apprModal') public apprModal: ModalDirective;
  @ViewChild('historyempModal') public historyempModal: ModalDirective;
  @ViewChild('DetailList') public DetailList: ModalDirective;
  @ViewChild('FilesList') public FilesList: ModalDirective;
  @ViewChild('previewModal') public previewModal: ModalDirective;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('refundModal') public refundModal: ModalDirective;
  @ViewChild('mrPreviewModal1') public mrPreviewModal1: ModalDirective;

  @ViewChild('apprModal1') public apprModal1: ModalDirective;

  @ViewChild('SendApprovalModal') public SendApprovalModal: ModalDirective;
  @ViewChild('cancelapprModal') public cancelapprModal: ModalDirective;
  @ViewChild('viewPreviewModal') public viewPreviewModal: ModalDirective;
   
  ngOnInit(): void {
    this.LoadDeadStockList();
    this.GetSubCategoryDropdown();
    this.GetItemDropdown();
    this.LoadLocationTypes();
  }
    LocationChange(gtval) 
  {
   
    this.LoadSections(gtval);
  }
  sendApprovalform = this.fb.group({
    sdWorkLocType: [''],
    sdSectionName: [''],
    sdDesigName: [''],
    sdOffName: [''],
    sdoffremarks: [''],
    SENDDUE_DATE:[null],
    Saction:[null],
    SPriority:[null],
    SRemarks:['']
  });
  sections: [];
  LoadSections(diff) {
    const req = new InputRequest();  
    if (diff == "send") 
    {
      this.sections=[];
      this.Offersli=[];
      this.Designationlist=[];
      this.sendApprovalform.controls.sdSectionName.setValue('');
      this.sendApprovalform.controls.sdDesigName.setValue('');
      this.sendApprovalform.controls.sdOffName.setValue('');
      req.INPUT_01 = this.sendApprovalform.controls.sdWorkLocType.value;
    }
    else {

      this.sections=[];
      this.Offersli=[];
      this.Designationlist=[];
      this.EnggMaintenanceAddForm.controls.srSectionName.setValue('');
      this.EnggMaintenanceAddForm.controls.srDesigName.setValue('');
      this.EnggMaintenanceAddForm.controls.srOffName.setValue('');
      req.INPUT_01 = this.EnggMaintenanceAddForm.controls.srWorkLocType.value;

    }
    this.service.postData(req, "Getregionsections").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.sections = data.Details;

      }

    },
      error => console.log(error));
  }
  Designationlist: [];
  sectionchange(secval) {


    if (secval == "Approve") {
      this.Designationlist = [];
      this.Offersli=[];
      this.EnggMaintenanceAddForm.controls.srDesigName.setValue('');
      this.EnggMaintenanceAddForm.controls.srOffName.setValue('');
      this.getdesignations(secval);

    }
    else {
      this.Designationlist = [];
      this.Offersli=[];
      this.sendApprovalform.controls.sdDesigName.setValue('');
      this.sendApprovalform.controls.sdOffName.setValue('');
      this.getdesignations(secval);
    }
  }

  getdesignations(desigval) {
    const req = new InputRequest();  
    req.TYPEID = "DD_OFFICER_NAME";
    req.USER_NAME = this.loguserid;
    this.showloader = true;
    if (desigval == 'Approve') {
      req.INPUT_01 = this.EnggMaintenanceAddForm.controls.srWorkLocType.value;
      req.INPUT_02 = this.EnggMaintenanceAddForm.controls.srSectionName.value;
    }
    else {
      req.INPUT_01 = this.sendApprovalform.controls.sdWorkLocType.value;
      req.INPUT_02 = this.sendApprovalform.controls.sdSectionName.value;
    }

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

  submitbutton: boolean = false; loc: boolean = false; submitbutton1: boolean = false; secname: any; desig: any; offname: any;

  sectionchange1() {
    this.Designationlist = [];
    this.Offersli=[];
    this.DeadstockpreviewForm.controls.engDesigName.setValue('');
    this.DeadstockpreviewForm.controls.engOffName.setValue('');
    this.getdesignations1();
  }
  progressbar1: boolean = false;
  rejloc:boolean=false;
  btntext="Next";
  approverejectfun1(apprejval) 
  {
  if (apprejval == "1") 
  {
    this.btntext="Next";
    this.rejloc =false;
       this.sections = [];
      this.Designationlist = [];
       this.DeadstockpreviewForm.controls.engSectionName.setValue('');
       this.DeadstockpreviewForm.controls.engDesigName.setValue('');
       this.DeadstockpreviewForm.controls.engOffName.setValue('');
    this.LoadSections1();
 }
    if (apprejval == "0") {
this.btntext="Submit";
      this.sections = [];
      this.Designationlist = [];
      this.DeadstockpreviewForm.controls.engSectionName.setValue('');
      this.DeadstockpreviewForm.controls.engDesigName.setValue('');
      this.DeadstockpreviewForm.controls.engOffName.setValue('');
      //this.LoadSections();
      this.rejloc = true;
      this.submitbutton1 = false;
    }
  }




  hideRefundModal() {
    this.DeadstockrefundForm.reset();
    this.refundModal.hide();
  }

  base64sstringpath: any;;


  desgchange(nameval) {



    this.loadofficers(nameval);
  }



  worklocations: any;
  LoadLocationTypes() {
    this.service.getData("GetWorkLocations").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.worklocations = data.Details;

      }

    },
      error => console.log(error));
  }

  Offersli: any;
  loadofficers(offval) {
    const req = new InputRequest();  

    if (offval == 'send') 
    {
      this.Offersli = [];
      this.sendApprovalform.controls.sdOffName.setValue('');
      this.showloader = true;

      req.TYPEID = "DD_DESIGNATION";
      req.INPUT_01 = this.sendApprovalform.controls.sdDesigName.value;
      req.INPUT_02 = this.sendApprovalform.controls.sdSectionName.value;
      req.INPUT_03 = this.sendApprovalform.controls.sdWorkLocType.value;
      req.USER_NAME = this.loguserid;
    }
    else {

      this.Offersli = [];
      this.EnggMaintenanceAddForm.controls.srOffName.setValue('');
      this.showloader = true;
      req.TYPEID = "DD_DESIGNATION";
      req.INPUT_01 = this.EnggMaintenanceAddForm.controls.srDesigName.value;
      req.INPUT_02 = this.EnggMaintenanceAddForm.controls.srSectionName.value;
      req.INPUT_03 = this.EnggMaintenanceAddForm.controls.srWorkLocType.value;
      req.USER_NAME = this.loguserid;
    }
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Offersli = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.Offersli = null;
      }
    },
      error => console.log(error));
  }
  certificates(val) {
    if (val == "1") {

      for (var k = 0; k <= this.imagelis.length - 1; k++) {
        var newTab = window.open();
        newTab.document.body.innerHTML = '<img src=' + this.imagelis[k] + ' width="100%" height="100%">';
      }
    }
    if (val == "2") {
      this.base64sstringpath = this.subf.StockDOC.value;
      this.decryptFile(this.base64sstringpath);
    }
  }
  imagelis = [];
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

            this.imagelis.push(data.docBase64);

            // var newTab = window.open();
            // newTab.document.body.innerHTML = '<img src=' + data.docBase64 + ' width="100%" height="100%">';
          }

        },
          error => {
            console.log(error);
          });
    }
    else {

    }
  }

  reqid: any; Sactamt: any; Uploadby: any; bankname: any; bankbranch: any; whname: any; Itemtype: any; noofunits: any; amount: any; ttamount: any; remarks: any; bankholname: any; accno: any; ifsc: any;
  approvalstatus: any; whrd: any;
  
  makeCellClicked(event) 
  {
    this.DeadstockpreviewForm.reset();
    this.whrd= event.node.data.wH_ID;
    this.secname= event.node.data.froM_DEPARTMENT;
    this.desig=event.node.data.officeR_DESIGNATION;
    this.offname=event.node.data.officeR_NAME;
    this.Sactamt = event.node.data.santioN_AMT;
    this.subitem = event.node.data.suB_ITEM_NAME;
    this.Itemtype = event.node.data.warehousE_ITEM_NAME;
    this.noofunits = event.node.data.nO_OF_UNITS;
    this.amount = event.node.data.amounT_PER_UNIT;
    this.ttamount = event.node.data.chargeS_AMOUNT;
    this.remarks = event.node.data.remarks;
    this.stat = event.node.data.reQ_STATUS
    this.approvalstatus = event.node.data.approveD_STATUS;
    this.Uploadby = event.node.data.releasE_OFFICER;
    this.Sactamt = event.node.data.santioN_AMT;
    this.releaseofficer = event.node.data.releasE_SECTION;
    this.DeadstockpreviewForm.controls.photo.setValue(event.node.data.imagE1_PATH);
    this.base64sstringpath = event.node.data.imagE1_PATH;
    myInstance = [];
    this.imagelis = [];
    var myInstance: string[] = this.base64sstringpath.split(',');
    for (var st = 0; st <= myInstance.length - 1; st++) {
      this.decryptFile(myInstance[st]);
    }
    this.DeadstockpreviewForm.controls.document.setValue(event.node.data.documenT_PATH);
    this.bankholname = event.node.data.accounT_HOLDER_NAME;
    this.accno = event.node.data.banK_ACCOUNT_NO;
    this.ifsc = event.node.data.ifsC_CODE
    this.bankbranch = event.node.data.banK_BRACH_NAME;
    this.bankname = event.node.data.banK_NAME;
    this.reqid = event.node.data.form_id;

    this.Authstatus = "";

    this.DeadstockpreviewForm.controls.document.setValue(event.node.data.documenT_PATH);
    this.bankholname = event.node.data.accounT_HOLDER_NAME;
    this.accno = event.node.data.banK_ACCOUNT_NO;
    this.ifsc = event.node.data.ifsC_CODE
    this.bankbranch = event.node.data.banK_BRACH_NAME;
    this.bankname = event.node.data.banK_NAME;
    this.reqid = event.node.data.form_id;
    this.submitbutton = false;
    this.showloader = false;
    this.Authstatus = "";
    this.mrPreviewModal1.show();


  }
  requestid: any;
  History(ROW): void {
  this.requestid = ROW.data.form_id;
    this.showloader = true;
    // const data = row.rowData;
    const req = new InputRequest();  
    this.showloader = true;
    req.INPUT_01 = "DEADSTOCK_LIST";
    req.INPUT_03 = this.requestid;
    req.INPUT_02="HISTORY";
    this.service.postData(req, "GetDeadStockDetails").subscribe(data => {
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

  hidepreview() {
    this.viewPreviewModal.hide();
  }
  hidappModal1(){
    this.apprModal1.hide();
  }

  cancelModal(){
    this.cancelapprModal.hide();
  }
  subitem: any; sact: any; releaseofficer: any; stat: any;
  viewclicked1(event) {
    // this.rowseledted = event.data;

    this.subitem = event.node.data.suB_ITEM_NAME;
    this.Itemtype = event.node.data.warehousE_ITEM_NAME;
    this.noofunits = event.node.data.nO_OF_UNITS;
    this.amount = event.node.data.amounT_PER_UNIT;
    this.ttamount = event.node.data.chargeS_AMOUNT;
    this.remarks = event.node.data.remarks;
    this.stat = event.node.data.reQ_STATUS
    //for approval doc sec
    this.approvalstatus = event.node.data.approveD_STATUS;

    this.Uploadby = event.node.data.releasE_OFFICER;
    this.Sactamt = event.node.data.santioN_AMT;
    this.releaseofficer = event.node.data.releasE_SECTION;




    this.DeadstockpreviewForm.controls.photo.setValue(event.node.data.imagE1_PATH);
    this.base64sstringpath = event.node.data.imagE1_PATH;
    myInstance = [];
    this.imagelis = [];

    var myInstance: string[] = this.base64sstringpath.split(',');
    for (var st = 0; st <= myInstance.length - 1; st++) {
      this.decryptFile(myInstance[st]);
    }
    this.DeadstockpreviewForm.controls.document.setValue(event.node.data.documenT_PATH);
    this.bankholname = event.node.data.accounT_HOLDER_NAME;
    this.accno = event.node.data.banK_ACCOUNT_NO;
    this.ifsc = event.node.data.ifsC_CODE
    this.bankbranch = event.node.data.banK_BRACH_NAME;
    this.bankname = event.node.data.banK_NAME;
    this.reqid = event.node.data.form_id;

    this.Authstatus = "";

    this.DeadstockpreviewForm.controls.document.setValue(event.node.data.documenT_PATH);
    this.bankholname = event.node.data.accounT_HOLDER_NAME;
    this.accno = event.node.data.banK_ACCOUNT_NO;
    this.ifsc = event.node.data.ifsC_CODE
    this.bankbranch = event.node.data.banK_BRACH_NAME;
    this.bankname = event.node.data.banK_NAME;
    this.reqid = event.node.data.form_id;
    this.submitbutton = false;
    this.showloader = false;
    this.Authstatus = "";
    this.viewPreviewModal.show();

  }



  dataclicked(params) {
    //buttonRenderer
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center ApproveClick" || params.event.target.classList.value == "fa fa-close") {
        this.makeCellClicked(params);
      }
     else if (params.event.target.classList.value == "dropdown-item text-center historyClick" || params.event.target.classList.value == "fa fa-history") {
        this.History(params);
      }
     else if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-history") {
        this.viewclicked1(params);
      }
     else if (params.event.target.classList.value == "dropdown-item text-center payclick" || params.event.target.classList.value == "fa fa-history") {
        this.paycellClicked1(params);
      }

     else if (params.event.target.classList.value == "dropdown-item text-center SendClicked" || params.event.target.classList.value == "fa fa-history") {
        this.sendclicked(params);
      }
     else if (params.event.target.classList.value == "dropdown-item text-center Cancelclicked" || params.event.target.classList.value == "fa fa-history") {
        this.cancelclicked(params);
      }
     else if (params.event.target.classList.value == "dropdown-item text-center paymentrefundClick" || params.event.target.classList.value == "fa fa-close") {
        this.paymentrefndClick(params);
      }



     else if (params.event.target.classList.value == "dropdown-item text-center PushbackClicked" || params.event.target.classList.value == "fa fa-history") {
        this.pushbackClicked1(params);
      }
    }

  }


  canreq: any; cansecname: any; candesig: any; canoffname: any; canfromworkloc: any; canfromdeptid: any; whid: any;
  cancelclicked(event) {


    this.cancelapprModal.show();
    this.requestid = event.data.form_id;
        this.whid=event.data.wH_ID;
    this.cansecname=event.data.department;
       
        this.canreq=event.data.forM_ID;

        this.candesig=event.data.officeR_DESIGNATION;
        this.canoffname=event.data.officeR_NAME;
        this.canfromworkloc=event.data.froM_DEPT_TYPE;
        this.canfromdeptid=event.data.froM_DEPT_ID;
      }


        cancelsubmit()
        {
          
          const req = new InputRequest();  
        
          this.showloader = true;
            req.INPUT_02 = this.requestid;
            req.INPUT_08=this.Worklocttype;
            req.USER_NAME = this.logUsercode;
            req.CALL_SOURCE = "WEB";
          this.service.postData(req, "SubmitserviceCancelDetails").subscribe(data => {
            this.empaddarray = data;
            if (this.empaddarray.StatusCode == "100") 
            {
              Swal.fire("success", "Your Request was Cancelled Successfully", "success");
              this.SendApprovalModal.hide();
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

  taxamount: any; taxname: any; warehsename: any; approvedstat: any; statsu: any; paysta: any; fundstat: any; sactstatus: any; stats: any; recstatus: any;
  paytext: any; reqtpe: any; releseoff: any; relesesec: any;
  sec: any; desg: any; offnme: any; loctype: any; locname: any; officernme: any; whd: any; req: any;




  empaddarray: any;
  Sendsubmit() {
    if (this.sendApprovalform.controls.sdWorkLocType.value == "" || this.sendApprovalform.controls.sdWorkLocType.value == null || this.sendApprovalform.controls.sdWorkLocType.value == undefined) {
      Swal.fire("info", "Please select Worklocationtype Name", "info");
      this.showloader = false;
      return;
    }
    if (this.sendApprovalform.controls.sdSectionName.value == "" || this.sendApprovalform.controls.sdSectionName.value == null || this.sendApprovalform.controls.sdSectionName.value == undefined) {
      Swal.fire("info", "Please select Section", "info");
      this.showloader = false;
      return;
    }


    if (this.sendApprovalform.controls.sdDesigName.value == "" || this.sendApprovalform.controls.sdDesigName.value == null || this.sendApprovalform.controls.sdDesigName.value == undefined) {
      Swal.fire("info", "Please Select Designation", "info");
      this.showloader = false;
      return;
    }

    if (this.sendApprovalform.controls.sdOffName.value == "" || this.sendApprovalform.controls.sdOffName.value == null || this.sendApprovalform.controls.sdOffName.value == undefined) {
      Swal.fire("info", "Please Select Officername", "info");
      this.showloader = false;
      return;
    }

    if (this.sendApprovalform.controls.sdoffremarks.value == "" || this.sendApprovalform.controls.sdoffremarks.value == null || this.sendApprovalform.controls.sdoffremarks.value == undefined) {
      Swal.fire("info", "Please enter Remarks", "info");
      this.showloader = false;
      return;
    }
    const req = new InputRequest();  
    this.showloader = true;
    req.INPUT_01 = this.wheid;//warehouse id
    req.INPUT_02=this.sereqid;
    req.INPUT_03 = this.sendApprovalform.controls.sdSectionName.value;
    req.INPUT_04 = this.sendApprovalform.controls.sdoffremarks.value;
    req.INPUT_05 =this.sendApprovalform.controls.sdOffName.value;
    req.INPUT_08= this.Worklocttype;
    req.INPUT_10 = this.sendApprovalform.controls.sdWorkLocType.value;

    req.INPUT_11 = this.sendApprovalform.controls.SENDDUE_DATE.value;
    req.INPUT_12 = this.sendApprovalform.controls.Saction.value;
    req.INPUT_13 =this.sendApprovalform.controls.SPriority.value;
    req.INPUT_14 =this.sendApprovalform.controls.SRemarks.value;

    req.USER_NAME = this.logUsercode;

    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "SaveserviceSendDetails").subscribe(data => {
      this.empaddarray = data;
      if (this.empaddarray.StatusCode == "100") {
        Swal.fire("success", "Request Sent to " + this.empaddarray.Details[0].officeR_NAME, "success");
        this.SendApprovalModal.hide();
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
  cancelmesgModal(){
this.cancelapprModal.hide();
  }

Cancelreqclick(){
this.cancelapprModal.hide();
}
  pushbackClicked1(event) {


    this.sec=event.data.froM_DEPARTMENT;
this.whd=event.data.wH_ID;
this.req=event.data.form_id;
this.desg=event.data.officeR_DESIGNATION;
this.offnme=event.data.officeR_CODE;
this.loctype=event.data.froM_DEPT_ID;
this.locname=event.data.depT_TYPE;
this.officernme=event.data.officeR_NAME
this.apprModal1.show();
  }
  sereqid: any; wheid: any;
  sendclicked(event) {
   
    this.wheid=event.data.wH_ID;
    this.sereqid=event.data.form_id;

    this.secname= event.data.froM_DEPARTMENT;
    this.desig= event.data.officeR_DESIGNATION;
    this.offname= event.data.officeR_NAME;
    this.SendApprovalModal.show();
  }

  paycellClicked1(event) {

  }


  formid: any;
  paymentrefndClick(row) {
    this.DeadstockrefundForm.reset();
    this.formid = row.data.form_id;
    this.refundModal.show();
    this.DeadstockrefundForm.controls.SACTmnt.setValue(row.data.approveD_AMOUNT);


  }
  fdDtl:boolean=false;
  edDtl:boolean=true;
  balanceamount() 
  {
    this.DeadstockrefundForm.controls.BALAmnt.setValue(parseFloat(this.DeadstockrefundForm.controls.SACTmnt.value) - parseFloat(this.DeadstockrefundForm.controls.INVAmnt.value));
  }
  downloadPdf(base64String, fileName) {

    // const blob = this.service.s_sd((base64String).split(',')[1], "application/pdf");
    //     const blobUrl = URL.createObjectURL(blob);    
    const source = base64String;//`data:application/pdf;base64,${base64String}`;
    const link = document.createElement("a");
    link.href = source;
    link.download = `${fileName}.pdf`
    link.click();
  }
  Cancel(CancelRcd) {

    Swal.fire({
      title: 'Are you sure?Do you want to cancel this record?',
      showCancelButton: true,
      confirmButtonText: `Save`,
    }).then((result) => {
      if (result.isConfirmed) {
        this.CancelAPI(CancelRcd);
      } else {
        Swal.fire('info', 'Changes are not saved', 'info')
      }
    })
  }
  next:boolean=true;
  CancelAPI(CancelRcd) {
    const req = new InputRequest();  

    req.INPUT_01 = "CANCEL_RECORD";
    req.INPUT_02 = "WH-EMPLOYE";
    req.INPUT_03 = CancelRcd.rowData.form_id;
    req.INPUT_04 = this.loguserid;
    req.INPUT_06 = "3";
    req.CALL_SOURCE = "Web";
    req.USER_NAME = this.logUsercode;

    this.service.postData(req, "DeadStockInsertion").subscribe(data => {
      this.Formaddarray = data.result;
      if (data.StatusCode == 100) {
        this.showloader = false;
        Swal.fire("success", "Record Cancelled Successfully", "success");
        this.LoadDeadStockList();
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    });
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.DeadStockList);
  }
  VAL: any;
  LoadDeadStockList() {
    this.DeadStockList = [];
    this.showloader = true;
    const req = new InputRequest();  


    if (this.radname == "1") {
      this.VAL = "REQUEST";
    }
    if (this.radname == "0") {
      this.VAL = "APPROVAL";
    }
    if (this.radname == "2") {
      this.VAL = "DONE";
    }

    req.INPUT_01 = "DEADSTOCK_LIST";
    req.INPUT_02 = this.VAL;
    req.INPUT_03 = this.logUsercode;
    this.service.postData(req, "GetDeadStockDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.DeadStockList = data.Details;
        this.gridApi.setRowData(this.DeadStockList);
        console.log(this.DeadStockList);
      }
      else {
        this.DeadStockList = [];
        //Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(this.DeadStockList);
      }
    },
      error => console.log(error));

  }

  GetSectionDropdown() {
    this.showloader = true;

    const req = new InputRequest();  
    req.INPUT_01 = "SECTION_DD";
    this.service.postData(req, "GetDeadStockDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.sectiondd = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));

  }

  GetCategoryDropdown() {
    this.showloader = true;

    const req = new InputRequest();  
    req.INPUT_01 = "CATEGORY_DD";
    this.service.postData(req, "GetDeadStockDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.categorydd = data.Details;
        this.showloader = false;
        console.log(this.categorydd);
      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));

  }



  DeadstockpreviewForm = this.fb.group({
    srDUEDATE:[''],
    engApproverej: [''],
    engWorkLocType: [''],
    engSectionName: [''],
    engDesigName: [''],
    engOffName: [''],
    engoffremarks: [''],
    ApprovalRegDoc: [null],
    SactAmnt: [null],
    ApprovalDocpath: [null],
    photo: [''],
    document: [''],
    Approvalnote:[null],
    Approvalregnote:[null],
    action:[''],
    Priority:[''],
    DATERemarks:['']
    });

  LocationChange1() {
this.DeadstockpreviewForm.controls.SactAmnt.setValue('');
this.DeadstockpreviewForm.controls.engSectionName.setValue('');
this.DeadstockpreviewForm.controls.engDesigName.setValue('');
this.DeadstockpreviewForm.controls.engOffName.setValue('');
this.DeadstockpreviewForm.controls.Approvalregnote.setValue('');
this.DeadstockpreviewForm.controls.Approvalnote.setValue('');
this.progressbar1=false;
this.Offersli=[];
this.sections=[];
this.Designationlist=[];
    this.LoadSections1();

  }


 getdesignations1() {

    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "DD_OFFICER_NAME";
    req.INPUT_01 = this.DeadstockpreviewForm.controls.engWorkLocType.value;
    req.INPUT_02 = this.DeadstockpreviewForm.controls.engSectionName.value;
    req.USER_NAME = this.loguserid;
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
  LoadSections1() {
    this.sections = [];
    const req = new InputRequest();  
    req.INPUT_01 = this.DeadstockpreviewForm.controls.engWorkLocType.value;
    this.service.postData(req, "Getregionsections").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.sections = data.Details;

      }

    },
      error => console.log(error));
  }

  desigchange1() 
  {
  this.Offersli=[];
  this.DeadstockpreviewForm.controls.engOffName.setValue('');
    this.loadofficers1();
  }

  hidepreviewTaxModal12() 
  {
    this.loc = false;
    this.rejloc =false;
    this.previewdetails=true;
    this.showloader = false;
    this.next=true;
    this.submitbutton1=false;
    this.DeadstockpreviewForm.reset();
    this.mrPreviewModal1.hide();
  }

  previewdetails:boolean=true;
  SubmitDuedetails()
  {
 

    if (this.DeadstockpreviewForm.controls.engApproverej.value == "1") {


      if (this.DeadstockpreviewForm.controls.engWorkLocType.value == "" || this.DeadstockpreviewForm.controls.engWorkLocType.value == null || this.DeadstockpreviewForm.controls.engWorkLocType.value == undefined) {
        Swal.fire("info", "Please select Section Name", "info");
        this.showloader = false;
        return;
      }

      if (this.DeadstockpreviewForm.controls.engSectionName.value == "" || this.DeadstockpreviewForm.controls.engSectionName.value == null || this.DeadstockpreviewForm.controls.engSectionName.value == undefined) {
        Swal.fire("info", "Please select Section Name", "info");
        this.showloader = false;
        return;
      }
      if (this.DeadstockpreviewForm.controls.engDesigName.value == "" || this.DeadstockpreviewForm.controls.engDesigName.value == null || this.DeadstockpreviewForm.controls.engDesigName.value == undefined) {
        Swal.fire("info", "Please select Designation", "info");
        this.showloader = false;
        return;
      }


      if (this.DeadstockpreviewForm.controls.engOffName.value == "" || this.DeadstockpreviewForm.controls.engOffName.value == null || this.DeadstockpreviewForm.controls.engOffName.value == undefined) {
        Swal.fire("info", "Please Select OfficerName", "info");
        this.showloader = false;
        return;
      }

      if (this.DeadstockpreviewForm.controls.engoffremarks.value == "" || this.DeadstockpreviewForm.controls.engoffremarks.value == null || this.DeadstockpreviewForm.controls.engoffremarks.value == undefined) {
        Swal.fire("info", "Please enter Remarks", "info");
        this.showloader = false;
        return;
      }
      //this.sact=event.node.data.approveD_AMOUNT;
      if (this.Sactamt == null || this.Sactamt == "") 
      {
        if (this.DeadstockpreviewForm.controls.SactAmnt.value == "" || this.DeadstockpreviewForm.controls.SactAmnt.value == null || this.DeadstockpreviewForm.controls.SactAmnt.value == undefined) {
          Swal.fire("info", "Please Enter Sanctioned Amount", "info");
          this.showloader = false;
          return false;
        }

        if (this.DeadstockpreviewForm.controls.Approvalnote.value == "" || this.DeadstockpreviewForm.controls.Approvalnote.value == null || this.DeadstockpreviewForm.controls.Approvalnote.value == undefined) {

          Swal.fire("info", "Please Upload note", "info");
          this.showloader = false;
          return false;
        }
        if (parseFloat(this.DeadstockpreviewForm.controls.SactAmnt.value) > parseFloat(this.ttamount)) {
          Swal.fire("info", "Requested Amount Lessthan Sanctioned Amount,Please Enter Valid Amount", "info");
          this.showloader = false;
          this.DeadstockpreviewForm.controls.SactAmnt.setValue('');
          return false;
        }
        // this.submitbutton1=true;
      }
    }
   
    if (this.DeadstockpreviewForm.controls.engApproverej.value == "1") {
      const req = new InputRequest();  
      this.showloader = true;
      req.TYPEID = "206";
      req.INPUT_01 = this.whrd;
      req.INPUT_02 = this.reqid;
      req.INPUT_03 = this.DeadstockpreviewForm.controls.engSectionName.value;
      req.INPUT_04 = this.DeadstockpreviewForm.controls.engoffremarks.value;
      req.INPUT_05 = this.DeadstockpreviewForm.controls.engOffName.value;
      req.INPUT_08 = this.Worklocttype;
      req.INPUT_10 = this.DeadstockpreviewForm.controls.engWorkLocType.value;
      req.INPUT_11 = this.DeadstockpreviewForm.controls.SactAmnt.value;
      req.INPUT_12 = this.DeadstockpreviewForm.controls.Approvalnote.value;
      req.INPUT_13 = this.DeadstockpreviewForm.controls.srDUEDATE.value;
      req.INPUT_14 = this.DeadstockpreviewForm.controls.action.value;
      req.INPUT_15 = this.DeadstockpreviewForm.controls.Priority.value;
      req.INPUT_16 = this.DeadstockpreviewForm.controls.DATERemarks.value;
      req.USER_NAME = this.logUsercode;
      req.CALL_SOURCE = "WEB";
      this.service.postData(req, "SaveDeadstockApproveDetails").subscribe(data => {
        this.empaddarray = data;
        if (this.empaddarray.StatusCode == "100") {
          Swal.fire("success", "Request Forwarded to " + this.empaddarray.Details[0].officeR_NAME, "success");
          this.mrPreviewModal1.hide();
          this.showloader = false;
          this.LoadDeadStockList();
        }
        else {

          this.showloader = false;
          Swal.fire("info", data.StatusMessage, "info");
        }
      },
        error => console.log(error));
    }
   

  }

  SubmitApprovalDetails1() 
  {
    this.showloader = true;
     if (this.DeadstockpreviewForm.controls.engApproverej.value == "" || this.DeadstockpreviewForm.controls.engApproverej.value == null || this.DeadstockpreviewForm.controls.engApproverej.value == undefined) {
      Swal.fire("info", "Please Select Approve/Reject", "info");
      this.showloader = false;
      return;
    }


    if (this.DeadstockpreviewForm.controls.engApproverej.value == "1") 
    {
      if(this.Sactamt==undefined||this.Sactamt==""||this.Sactamt==null||this.Sactamt=="0")
      {
      this.submitbutton1=true;}
    else
    {
      this.submitbutton1=false;
    }
      this.loc = true;
      this.rejloc =true;
      this.previewdetails=false;
      this.showloader = false;
      this.next=false;
    } 
if (this.DeadstockpreviewForm.controls.engApproverej.value == "0") 
{
  this.loc = false;
  this.rejloc =true;
  this.previewdetails=true;
  this.showloader = false;
  this.next=true;
    if (this.DeadstockpreviewForm.controls.engoffremarks.value == "" || this.DeadstockpreviewForm.controls.engoffremarks.value == null || this.DeadstockpreviewForm.controls.engoffremarks.value == undefined) {
      Swal.fire("info", "Please Enter Remarks", "info");
      this.showloader = false;
      return;
    }
  }
  if (this.DeadstockpreviewForm.controls.engApproverej.value == "0") {
    const req = new InputRequest();  
    this.showloader = true;
    req.TYPEID = "207";
    req.INPUT_02 = this.reqid;
    req.INPUT_04 = this.DeadstockpreviewForm.controls.engoffremarks.value;
    req.INPUT_05 = this.Worklocttype;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "updateDeadstockApproveDetails").subscribe(data => {
      this.empaddarray = data;
      if (this.empaddarray.StatusCode == "100") {
        this.showloader = false;
        this.mrPreviewModal1.hide();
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

  Back()
  {
    this.rejloc =false;
    this.loc=false;
    this.submitbutton1=false;
    this.previewdetails=true;
    this.next=true;
  }

   loadofficers1()
    {
    this.Offersli = [];
    this.DeadstockpreviewForm.controls.engOffName.setValue('');
    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "DD_DESIGNATION";
    req.INPUT_01 = this.DeadstockpreviewForm.controls.engDesigName.value;
    req.INPUT_02 = this.DeadstockpreviewForm.controls.engSectionName.value;
    req.INPUT_03 = this.DeadstockpreviewForm.controls.engWorkLocType.value;
    req.USER_NAME = this.loguserid;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Offersli = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.Offersli = null;
      }
    },
      error => console.log(error));
  }



  GetSubCategoryDropdown() {
    this.showloader = true;
    this.subf.AddSubCategory.setValue("");
    const req = new InputRequest();  
    req.INPUT_01 = "SUBCATEGORY_DD";
    this.service.postData(req, "GetDeadStockDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.SubCategorydd = data.Details;
        this.showloader = false;
        // this.SectionID=data.Details[0]["wM_SECTION"];
        console.log(this.SubCategorydd);
      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));

  }

  Getsectionofficercode() {

    this.Itemdropdown = [];
this.worklocations=[];
this.sections=[];
this.Offersli=[];
this.Designationlist=[];
    this.progress = null;
    this.message = null

    this.progress1 = null;
    this.message1 = null;
    this.subf.srWorkLocType.setValue('');
    this.subf.srSectionName.setValue('');
    this.subf.srDesigName.setValue('');
    this.subf.srOffName.setValue('');
    
    this.subf.AddItem.setValue('');
    this.subf.AddNoOfUnits.setValue('')
    this.subf.AddAmountperUnit.setValue('');
    this.subf.AddTotalAmount.setValue('');

    this.subf.ImagePath.setValue('');
    this.subf.StockDOC.setValue('');
    this.subf.Base64Image.setValue('');

    this.subf.SectionID.setValue('');
    this.subf.maincategory.setValue('');
    this.LoadLocationTypes();
    this.GetItemDropdown();

    for (var i = 0; i < this.SubCategorydd.length; i++) {

      if (this.EnggMaintenanceAddForm.controls.AddSubCategory.value == this.SubCategorydd[i].sub_item_id) {
        this.EnggMaintenanceAddForm.controls.SectionID.setValue(this.SubCategorydd[i].wM_SECTION);
        this.EnggMaintenanceAddForm.controls.maincategory.setValue(this.SubCategorydd[i].main_item_id);

        return;
      }
      else {

      }
    }
  }

  GetItemDropdown() {
    this.showloader = true;

    const req = new InputRequest();  
    req.INPUT_01 = "ITEM_DD";
    this.service.postData(req, "GetDeadStockDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Itemdropdown = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));

  }


  get subf() { return this.EnggMaintenanceAddForm.controls; }

  


  EnggMaintenanceAddForm = this.fb.group({
    //SectionName: ['', Validators.required],
    //AddCategory: ['', Validators.required],
    AddSubCategory: ['', Validators.required],
    AddItem: ['', Validators.required],
    supply:['',Validators.required],
    AddNoOfUnits: ['', Validators.required],
    AddAmountperUnit: ['', Validators.required],
    AddTotalAmount: ['', Validators.required],
    AddRemarks: ['', Validators.required],
    Base64Image: [''],
    StockDOC: [''],
    ImagePath: [''],
    PROCEDING_DATE:[''],
    LoanRemarks:[''],
    action:[''],
    Priority:[''],
    imagep: [''],
    ApprovalDocpath: [''],
    Editactive: [''],
    EditReason: [''],
    SectionID: [''],
    maincategory: [''],
    Bankholdername: [''],
    Accno: [''],
    Ifsccode: [''],
    Bankname: [''],
    Branchname: [''],
    check: [''],
    srWorkLocType: [''],
    srSectionName: [''],
    srDesigName: [''],
    srOffName: [''],
  
    images: new FormArray([
      this.fb.group({
        ImagePath: [''],
        ImageType: [''],
        ImagCategory: [''],
        ImageBase64: [''],
        PrevPath: [''],
      }),
    ]),
  });
  get asset() {
    return this.EnggMaintenanceAddForm.controls;
  }

  get im() {
    return this.asset.images as FormArray;
  }

  Backfun()
  {
this.worklocations=[];
this.Offersli=[];
this.Designationlist=[];
this.sections=[];
this.EnggMaintenanceAddForm.controls.srWorkLocType.setValue('');
this.EnggMaintenanceAddForm.controls.srSectionName.setValue('');
this.EnggMaintenanceAddForm.controls.srDesigName.setValue('');
this.EnggMaintenanceAddForm.controls.srOffName.setValue('');
this.LoadLocationTypes();
    this.fdDtl=false;
    this.edDtl=true;
  }
  AddImage() {
    this.im.push(
      this.fb.group({
        ImagePath: ['', Validators.required],
        ImageType: [''],
        ImagCategory: [''],
        ImageBase64: [''],
        PrevPath: [''],
      })
    );
  }

  RemoveImage(index) {
    this.im.removeAt(index);
  }
  AddDeadStock() 
  {
    this.addModal.show();
    this.ImageDocClear();
    this.EnggMaintenanceAddForm.reset();
    this.Authstatus = 0;
    this.Docpath = "";
    this.UploadFilesDD = "";
    this.FilesDD = "";
    this.modeltitle = "Add";
    this.Getbankaccountdetails();
    this.im.clear();
    this.im.reset();
    this.AddImage();
    this.seldoctype2="";
    this.submitted = false;
    this.edDtl=true;
    this.fdDtl=false;
  }


  Bankaccountdetails: any;

  Getbankaccountdetails() 
  {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.logUsercode;
    this.service.postData(req, "GetBankdetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Bankaccountdetails = data.Details;
        this.EnggMaintenanceAddForm.controls.Bankholdername.setValue(this.Bankaccountdetails[0].accounT_HOLDER_NAME)
        this.EnggMaintenanceAddForm.controls.Accno.setValue(this.Bankaccountdetails[0].accounT_NUMBER);
        this.EnggMaintenanceAddForm.controls.Branchname.setValue(this.Bankaccountdetails[0].banK_BRANCH);
        this.EnggMaintenanceAddForm.controls.Bankname.setValue(this.Bankaccountdetails[0].banK_NAME);
        this.EnggMaintenanceAddForm.controls.Ifsccode.setValue(this.Bankaccountdetails[0].ifsC_CODE);
        this.addModal.show();
      }
      else 
      {
        this.showloader = false;
      //  Swal.fire("info", "Please Update the bank Details in Employee Details Portal ", "info");
       // this.addModal.hide();
      }
    },
      error => console.log(error));
  }

  hidemesgModal1() {

  }
  pushbackokclick()
  {
 const req = new InputRequest();  
    this.showloader = true;
    req.INPUT_01=this.whd;
    req.INPUT_02 =this.req;
    req.INPUT_03 = this.loctype;

    req.INPUT_05 = this.offnme;
    req.INPUT_08=this.Worklocttype;
    req.INPUT_10 =this.locname;
    req.USER_NAME = this.logUsercode; 
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "SaveservicePushbackDetails").subscribe(data => {
      this.empaddarray = data;
      if (this.empaddarray.StatusCode == "100") 
      {
        Swal.fire("success", "Record was pushback to " + this.officernme, "success");
        this.apprModal1.hide();
        this.showloader = false;
        //this.addModal.hide();
         this.reloadCurrentRoute();
      }
    //}
      else {
     this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
  
    }
    },
      error => console.log(error));
  
  }
  ClosesendEditModal() 
  {
this.sendApprovalform.reset();
this.SendApprovalModal.hide();
  }

  Sumbitfun() 
  {
    if (this.EnggMaintenanceAddForm.controls.srWorkLocType.value == "" || this.EnggMaintenanceAddForm.controls.srWorkLocType.value == undefined || this.EnggMaintenanceAddForm.controls.srWorkLocType.value == null) {
      Swal.fire("info", "Please Select Location Type", "info");
      this.showloader = false;
      return false;
    } 

    if (this.EnggMaintenanceAddForm.controls.srSectionName.value == "" || this.EnggMaintenanceAddForm.controls.srSectionName.value == undefined || this.EnggMaintenanceAddForm.controls.srSectionName.value == null) {
      Swal.fire("info", "Please Select Section(Forward To)", "info");
      this.showloader = false;
      return false;

    } 
   if (this.EnggMaintenanceAddForm.controls.srDesigName.value == "" || this.EnggMaintenanceAddForm.controls.srDesigName.value == undefined || this.EnggMaintenanceAddForm.controls.srDesigName.value == null) {
      Swal.fire("info", "Please Select Designation", "info");
      this.showloader = false;
      return false;
    } 
    if (this.EnggMaintenanceAddForm.controls.srOffName.value == "" || this.EnggMaintenanceAddForm.controls.srOffName.value == undefined || this.EnggMaintenanceAddForm.controls.srOffName.value == null) {
      Swal.fire("info", "Please Select Officer Name", "info");
      this.showloader = false;
      return false;
    } 
    this.apprModal.show();
  }

  OKclick() 
  {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = "FORM_SUBMISSION";
    req.INPUT_02 = this.subf.AddSubCategory.value;
    req.INPUT_03 = this.subf.AddItem.value;
    req.INPUT_04 = this.subf.AddTotalAmount.value;
    req.INPUT_05 = this.subf.AddRemarks.value;
    req.INPUT_06 = this.imglist.join(',');
    req.INPUT_08 = this.subf.StockDOC.value;
    req.INPUT_09 = this.subf.AddNoOfUnits.value;
    req.INPUT_10 = this.subf.AddAmountperUnit.value;
    req.INPUT_11 = this.loguserid;
    req.INPUT_12 = this.subf.maincategory.value;
    req.INPUT_13 = this.subf.srSectionName.value;
    req.INPUT_14 = this.loguserrole;
    req.INPUT_16 = this.subf.srOffName.value;
    req.INPUT_17 = this.subf.srWorkLocType.value;
    req.INPUT_18 = this.Workloctype;
    if(this.Workloctype=="Head Office"){
      req.INPUT_19=this.SecCode;
    }
    else{
      req.INPUT_19=this.workLocationCode;
    }
    req.INPUT_21 = this.subf.Ifsccode.value;
    req.INPUT_20 = this.subf.Accno.value;
    req.INPUT_23 = this.subf.Bankname.value;
    req.INPUT_22 = this.subf.Branchname.value;
    req.INPUT_24 = this.subf.Bankholdername.value;
    req.INPUT_25=this.subf.SectionID.value;
    req.INPUT_26 =this.datef.format(this.subf.PROCEDING_DATE.value);
    req.INPUT_27 = this.subf.action.value;
    req.INPUT_28 = this.subf.Priority.value;
    req.INPUT_29=this.subf.LoanRemarks.value;
    req.CALL_SOURCE = "Web";
    req.USER_NAME = this.logUsercode;
    this.service.postData(req, "DeadStockInsertion").subscribe(data => {
      this.Formaddarray = data.Details;
      if (data.StatusCode == 100) {
        this.showloader = false;
        this.EnggMaintenanceAddForm.reset();
        Swal.fire('success', "Request Forwarded to "+this.Formaddarray[0].officeR_NAME+" and the ID is "+this.Formaddarray[0].wM_FORM_ID+"", 'success');
        this.reloadCurrentRoute();
      }
      else {
        this.showloader = false;
        Swal.fire("info", "Error Occured while Save the Details", "info");
      }
    });


  }

  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }

  Cancelclick() 
  {
    this.apprModal.hide();
  }

  Submitcchange() {

  }
  hidemesgModal() {
    this.apprModal.hide();
  }
  dedsubcat: any; itemtpe: any; nofunit: any; amntprunit: any; ttlamnt: any; remak: any;
  sersubcat: any; itemt: any;
  radname = "1";
  reqapp(val) {
    if (val == '1') {
      this.radname = "1";
      this.LoadDeadStockList();
    }
    if (val == '2') {
      this.radname = "2";
      this.LoadDeadStockList();
    }
    if (val == '0') {
      this.radname = "0";
      this.LoadDeadStockList();
    }
  }





  Previewfunction() 
  {
    
    // this.submitted = true;
    if (this.EnggMaintenanceAddForm.controls.AddSubCategory.value == "" || this.EnggMaintenanceAddForm.controls.AddSubCategory.value == undefined || this.EnggMaintenanceAddForm.controls.AddSubCategory.value == null) {
      Swal.fire("info", "Please select Subcategory ", "info");
      this.showloader = false;
      return false;

    }
    if (this.EnggMaintenanceAddForm.controls.AddItem.value == "" || this.EnggMaintenanceAddForm.controls.AddItem.value == null || this.EnggMaintenanceAddForm.controls.AddItem.value == undefined) {
      Swal.fire("info", "Please Select itemtype ", "info");
      this.showloader = false;
      return false;

    } if (!this.subf.supply.value) {
      Swal.fire("info", "Please enter no of units ", "info");
      this.showloader = false;
      return false;

    } if (!this.subf.supply.value) {
      Swal.fire("info", "Please Enter Amount/Unit ", "info");
      this.showloader = false;
      return false;

    } 
    
    if (this.EnggMaintenanceAddForm.controls.AddRemarks.value == "" || this.EnggMaintenanceAddForm.controls.AddRemarks.value == undefined || this.EnggMaintenanceAddForm.controls.AddRemarks.value == null) {
      Swal.fire("info", "Please Enter Remarks", "info");
      this.showloader = false;
      return false;

     } 
     //if (!this.EnggMaintenanceAddForm.controls.StockDOC.value) {
    //   Swal.fire("info", "Please Upload Document ", "info");
    //   this.showloader = false;
    //   return false;

    // }

    // this.imglist = [];
    // for (let JK = 0; JK < this.im.length; JK++) {
    //   if (!this.im.value[JK].ImagePath) {
    //     Swal.fire('info', 'Please Upload Image', 'info');
    //     return false;
    //   }
    //   this.imglist.push(this.im.value[JK].ImagePath);
    // }
    // // var myInstance:string[]=this.base64sstringpath.split(',');
    // for (var st = 0; st <= this.imglist.length - 1; st++) {
    //   this.decryptFile(this.imglist[st]);
    // }
    if (this.EnggMaintenanceAddForm.invalid) {
      return false;
    }

    // if (!this.EnggMaintenanceAddForm.controls.StockDOC.value) {
    //   Swal.fire("info", "Please Upload Document ", "info");
    //   this.showloader = false;
    //   return false;

    // }

    if (this.EnggMaintenanceAddForm.controls.check.value == "" || this.EnggMaintenanceAddForm.controls.check.value == undefined || this.EnggMaintenanceAddForm.controls.check.value == null) {
      Swal.fire("info", "Please Select checkbox", "info");
      this.showloader = false;
      return false;
    }


    for (var i = 0; i <= this.SubCategorydd.length - 1; i++) {
      if (this.subf.AddSubCategory.value == this.SubCategorydd[i].sub_item_id) {
        this.dedsubcat = this.SubCategorydd[i].sub_item_name;
        break;
      }
    }
    for (var j = 0; j <= this.Itemdropdown.length - 1; j++) {
      if (this.subf.AddItem.value == this.Itemdropdown[j].item_id) {
        this.itemtpe = this.Itemdropdown[j].item_name;
        break;
      }
    }
    this.sersubcat = this.dedsubcat;
    this.itemt = this.itemtpe;
    this.nofunit = this.subf.AddNoOfUnits.value;
    this.amntprunit = this.subf.AddAmountperUnit.value;
    this.ttlamnt = this.subf.AddTotalAmount.value;
    this.remak = this.subf.AddRemarks.value;
    this.bankholname = this.subf.Bankholdername.value;
    this.accno = this.subf.Accno.value;
    this.ifsc = this.subf.Ifsccode.value;
    this.bankname = this.subf.Bankname.value;
    this.bankbranch = this.subf.Branchname.value;
    this.fdDtl=true;
    this.edDtl=false;
  }
  ImageDocClear() {
    this.message = "";
    this.message1 = "";
    this.progress = null;
    this.progress1 = null;

    this.subf.AddSubCategory.setValue("");
    this.subf.AddItem.setValue("");
    this.subf.AddTotalAmount.setValue("");
    this.subf.AddRemarks.setValue("");
    this.subf.AddNoOfUnits.setValue("");
    this.subf.AddAmountperUnit.setValue("");
    this.subf.AddNoOfUnits.setValue("");
    this.subf.maincategory.setValue("");
  }

  hideaddModal() {
    this.EnggMaintenanceAddForm.reset();
    this.modeltitle = "Add";
    this.addModal.hide();
    this.ImageDocClear();
    this.edDtl=true;
    this.fdDtl=false;
    this.seldoctype2="";
  }
  imgesarr = [];
  uploadImage(event, index) {
    this.showloader = true;
    let imgindex = index;
    this.seldocpath = '';
    this.seldoctype = '';
    for (var i = 0; i < this.imgesarr.length - 1; i++) { }
    let url: string;
    if (event.target.files && event.target.files[0]) {
      let imagetype = event.target.files[0].type;
      let imagesize = event.target.files[0].size;

      if (imagetype != 'image/jpeg' && imagetype != 'image/png') {
        Swal.fire('info', 'Please upload jpeg,jpg,png files only', 'info');
        this.EnggMaintenanceAddForm.controls.imagep.setValue('');
        this.showloader = false;
        return false;
      }

      if (imagesize > 2097152) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        this.EnggMaintenanceAddForm.controls.imagep.setValue('');
        this.showloader = false;
        return false;
      }

      this.seldoccat = imagetype;
      if (imagetype == 'image/jpeg' || imagetype == 'image/png')
        this.seldoctype = 'IMAGE';
      else this.seldoctype = 'PDF';

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype == 'PDF') {
          const result = reader.result as string;
          const blob = this.service.s_sd(result.split(',')[1], this.seldoccat);
          const blobUrl = URL.createObjectURL(blob);
          this.seldocpath = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          this.im.controls[imgindex].patchValue({
            ImageBase64: this.seldocpath,
            ImageType: this.seldoctype,
            PrevPath: this.seldocpath,
          });
        } else {
          this.seldocpath = reader.result as string;
          this.preview = this.seldocpath;
          this.im.controls[imgindex].patchValue({
            ImageBase64: this.seldocpath,
            ImageType: this.seldoctype,
            PrevPath: this.seldocpath,
          });
        }
      };
      reader.readAsDataURL(<File>event.target.files[0]);

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', 'ServiceRequest');

      this.service
        .encryptUploadFile(formData, 'EncryptFileUpload')
        .subscribe((event) => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldocpath = '';
            this.progressbar = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
          if (event.type === HttpEventType.UploadProgress) {
            this.progress1 = Math.round((100 * event.loaded) / event.total);
          } else if (event.type === HttpEventType.Response) {
            this.message1 = 'Upload success.';
            this.im.controls[imgindex].patchValue({
              ImagePath: event.body.fullPath
            });

            Swal.fire('success', 'Uploaded Successfully', 'success');
            this.showloader = false;
          }
        }
        });
    }
  }

  uploadFile(event) {
    this.Authstatus = "";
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
        this.EnggMaintenanceAddForm.controls.StockDOC.setValue('');
        return false;
      }

      if (filesize > 10615705) {
        Swal.fire('info', 'File size must be upto 10 MB', 'info');
        this.EnggMaintenanceAddForm.controls.StockDOC.setValue('');
        return false;
      }

      this.seldoccat2 = filetype;
      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype2 = 'IMAGE';
      else
        this.seldoctype2 = 'PDF';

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
      formData.append('pagename', "DeadStockformsubmission");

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
            this.uploadFinished(event.body, "DS_DOC");


          }
        }

        });


    }
  };

  public uploadFinished = (event, doctype) => {
    if (doctype == 'DS_PHOTO')
      this.subf.ImagePath.setValue(event.fullPath);


    if (doctype == 'DS_DOC')
      this.subf.StockDOC.setValue(event.fullPath);

  }


  CalcTotAmnt(a) {
    this.subf.AddTotalAmount.setValue(this.subf.AddNoOfUnits.value * this.subf.AddAmountperUnit.value);
  }


  hidehistorymasterModal() {
    this.historylist = [];
    this.historyempModal.hide();
  }
  historylist; any;



  DSHistory(): void {

    this.showloader = true;
    // const data = row.rowData;
    const req = new InputRequest();  
    this.showloader = true;
    req.INPUT_01 = this.logUsercode;

    req.TYPEID = "209";
    this.service.postData(req, "GetDeadstockhistory1").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.historyempModal.show();
        this.historylist = data.Details;
      }
      else {
        this.historylist = "";
        this.showloader = false;
        Swal.fire("info", "No History Found", "info");
      }
    },
      error => console.log(error));
  }





  CallDigilock() {
    if (!this.FilesDD && !this.UploadFilesDD) {
      this.showloader = true;
      var pagename = "enggmaintenance";
      //this.digiservice.Digilock(pagename,(function(a) {
      this.digiservice.Digilock(pagename, (a, b) => {
        if(b != "101")
        {
        this.Accesstoken = b;
        this.FilesDD = a.UserFiles.items;
        if (a.UserUploadFiles)
          this.UploadFilesDD = a.UserUploadFiles.items;
        this.FilesList.show();
        this.showloader = false;
        }
        else
        {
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
      this.subf.StockDOC.setValue(a);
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


        },
          error => {
            console.log(error);
            this.showDocpath = "";
          });
    }
    else
      this.showDocpath = "";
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


  Docpriview(val) {

    // const blob = this.service.s_sd((val).split(',')[1], this.seldoccat);
    // const blobUrl = URL.createObjectURL(blob);
    // this.preview = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
    //this.preview = this.sanitizer.bypassSecurityTrustUrl(val);
    //this.preview = this.preview.changingThisBreaksApplicationSecurity;
    this.previewModal.show();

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

  hideDetailList() {
    this.DetailList.hide();

  }
  hidepreviewModal() {
    this.PreviewModal.hide();

  }

  refundarray: any;
  progressbar: boolean = false;


  DeadstockrefundForm = this.fb.group({
    RFDAmnt: [''],
    ApprovalRegDoc: [''],
    ApprovalDocpath: [''],
    SACTmnt: [''],
    INVAmnt: [''],
    BALAmnt: ['']

  });




  ApprovaluploadFile(event) {

    if (event.target.files && event.target.files[0]) {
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
        this.progressbar = false;
        return false;
      }

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', "Servicerequestpaymentrefund");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
           // this.seldocpath = '';
            this.progressbar = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
          if (event.type === HttpEventType.UploadProgress)
            this.progress = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {

            this.message = 'Upload success.'
            this.ceruploadFinished(event.body);
            //this.uploadFinished(this.regsdoc.tostring());
            this.progressbar = true;
          }
        }

        });
    }
  }
  public ceruploadFinished = (event) => {

    this.DeadstockrefundForm.controls.ApprovalDocpath.setValue(event.fullPath);
  }

  public ceruploadFinished1 = (event) => {

    this.DeadstockpreviewForm.controls.Approvalnote.setValue(event.fullPath);
  }



  ApprovaluploadFile1(event) {

    if (event.target.files && event.target.files[0]) {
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
        this.progressbar1 = false;
        return false;
      }

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file12', fileToUpload, fileToUpload.name);
      formData.append('pagename', "Servicerequest");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
           // this.seldocpath = '';
            this.progressbar1 = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
          if (event.type === HttpEventType.UploadProgress)
            this.progress1 = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {

            this.message1 = 'Upload success.'
            this.ceruploadFinished1(event.body);
            //this.uploadFinished(this.regsdoc.tostring());
            this.progressbar1 = true;
          }
        }

        });
    }
  }

  SubmitApprovalDetails() {

    if (this.DeadstockrefundForm.controls.INVAmnt.value == "" || this.DeadstockrefundForm.controls.INVAmnt.value == null || this.DeadstockrefundForm.controls.INVAmnt.value == undefined) {
      Swal.fire("info", "Please Enter Invoice Amount", "info");
      return false;
    }

    if (this.DeadstockrefundForm.controls.ApprovalDocpath.value == "" || this.DeadstockrefundForm.controls.ApprovalDocpath.value == null || this.DeadstockrefundForm.controls.ApprovalDocpath.value == undefined) {

      Swal.fire("info", "Please Upload Payment refund Note", "info");
      return false;
    }

    const req = new InputRequest();  
    this.showloader = true;

    req.INPUT_01 = this.formid;
    req.INPUT_02 = this.DeadstockrefundForm.controls.INVAmnt.value;
    req.INPUT_03 = (this.Authstatus == 1 ? this.Docpath : this.DeadstockrefundForm.controls.ApprovalDocpath.value);
    req.INPUT_04 = this.DeadstockrefundForm.controls.BALAmnt.value;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "servicerequestRefunddetails").subscribe(data => {
      this.refundarray = data;
      if (this.refundarray.StatusCode == "100") {

        this.showloader = false;
        Swal.fire("success", "Details Submitted Successfully", "success");
        this.reloadCurrentRoute();
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.reloadCurrentRoute();
      }
    },

      error => console.log(error)
    );

  }
}