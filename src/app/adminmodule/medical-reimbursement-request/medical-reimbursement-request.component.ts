import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControlName } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { HttpEventType } from '@angular/common/http';
import { EmployeeSalaryInputRequest, InputRequest } from 'src/app/Interfaces/employee';
import { AgGridAngular } from 'ag-grid-angular';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { DomSanitizer } from '@angular/platform-browser';
import { DigiServices } from 'src/app/Services/Digilocker.services';

@Component({
  selector: 'app-medical-reimbursement-request',
  templateUrl: './medical-reimbursement-request.component.html',
  styleUrls: ['./medical-reimbursement-request.component.css']
})
export class MedicalReimbursementRequestComponent implements OnInit {

  fdDtl: Boolean=false;
  edDtl: Boolean=true;
  bankholdername: any;
  accnumber: any;
  branchname: any;
  bankname: any;

  ifsccode: any;
  familrelation: any;
  relation: any;
  district: any;
  hospital: any;
  disease: any;
  treatmentamount: any;
  treatmenttype: any;
  remarks: any;
  base64sstringpath: any;
  tokens: any;
  regsdoc: any;
  Loanmonth: any;
  frameworkComponents: any;
  NgbDateStruct: any;
  Loantype: any;
  progressbar: boolean = false;
  message1: string = "";
  message2: string = "";
  message3: string = "";
  message4: string = "";
  message5: string = "";
  message6: string = "";
  message7: string = "";
  UploadDocType: string = "";
  UploadDocPath: string = "";
  progress1: number = 0;
  progress2: number = 0;
  progress3: number = 0;
  progress4: number = 0;
  progress5: number = 0;
  progress6: number = 0;
  progress7: number = 0;
  submitted: boolean = false;
  showloader: boolean = false;
  gridColumnApi: any = [];
  defaultColDef: any = [];
  Loantypes: any;
  gridApi: any = [];
  public rowseledted: object;

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  Worklocname = sessionStorage.getItem("logUserworkLocationName");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  Worklocttype: string = sessionStorage.getItem("logUserworkLocationtype");  
  SecCode: string = sessionStorage.getItem("logUserSectionID");
  Secname: string = sessionStorage.getItem("logUserSectionName");

  Workloctype: string = sessionStorage.getItem("logUserworkLocationtype");
  public components;
  districts: any;
  hospitaltypes: any;
  diseaselist: any;
  treatmentlist: any;
  Familyrelationlist: any;
  Familynameslist: any;
  hiderelname: boolean = false;
  historylist: any;
  Bankaccountdetails: any;
  apprtype: any;
  preview: string = "";
  seldocpath1: any;
  seldoctype1: string = "";
  seldoccat1: string = "";
  seldocpath2: any;
  seldoctype2: string = "";
  seldoccat2: string = "";
  seldocpath3: any;
  seldoctype3: string = "";
  seldoccat3: string = "";
  seldocpath4: any;
  seldoctype4: string = "";
  seldoccat4: string = "";
  seldocpath5: any;
  seldoctype5: string = "";
  seldoccat5: string = "";
  seldocpath6: any;
  seldoctype6: string = "";
  seldoccat6: string = "";
  seldocpath7: any;
  seldoctype7: string = "";
  seldoccat7: string = "";
  IssuedDocView1: boolean = true;
  @ViewChild('TaxPaymentModal') TaxPaymentModal: ModalDirective;
  @ViewChild('mrPreviewModal') mrPreviewModal: ModalDirective;
  @ViewChild('historyWarehousemodal') historyWarehousemodal: ModalDirective;
  @ViewChild('historyempModal') historyempModal: ModalDirective;
  @ViewChild('SendApprovalModal') SendApprovalModal: ModalDirective;
  @ViewChild('cancelapprModal') cancelapprModal: ModalDirective;
  
  @ViewChild('apprModal') apprModal: ModalDirective;
  @ViewChild('previewModal') public previewModal: ModalDirective;
  @ViewChild('previewModal1') public previewModal1: ModalDirective;

  @ViewChild('FilesList') public FilesList: ModalDirective;
  @ViewChild('viewpreviewModal1') public viewpreviewModal1: ModalDirective;
  
  @ViewChild('apprModal1') public apprModal1: ModalDirective;
  @ViewChild('mrviewModal1') public mrviewModal1: ModalDirective;
  
  
  columnDefs = [


    { headerName: '#',unSortIcon: false, maxWidth: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    { headerName: 'Request Id', maxWidth: 150, field: 'medicaL_REIM_ID', cellRenderer: 'actionrender' },

    { headerName: 'From Section', width: 200, field: 'froM_DEPARTMENT' },

    { headerName: 'Requested Date', width: 200, field: 'inserteD_ON' },

    { headerName: 'Payment Status', width: 200, field: 'paymenT_STATUS_TEXT' },

    { headerName: 'Status', width: 200, field: 'statuS_TEXT' }

  ];
  minDate:any;
  constructor(private formBuilder: FormBuilder,
    private service: CommonServices,
    private router: Router,
    private datef: CustomDateParserFormatter,
    private sanitizer: DomSanitizer, private digiservice: DigiServices) {
    if (!this.logUserrole || this.isPasswordChanged == "0") {

      this.router.navigate(['/Login']);
      return;
    }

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
    let edithtml = "";
    let viewhtml = "";
    let payhtml = "";
    let sendhtml="";
    let cancelhtml="";
    let pushbackhtml="";
    let donehtml="";
    let paymenrefdthtml="";
    if (this.IsPerUpdate == "1"){
      edithtml =     '<span class="dropdown-item text-center ApproveClick"><img src="assets/app-assets/images/approve-reject.svg" width="20"> Approve/Reject</span>';
           
      sendhtml=  '<span class="dropdown-item text-center SendClicked"><i class="fa fa-paper-plane"></i> Send</span>';
      cancelhtml=  '<span class="dropdown-item text-center Cancelclicked"><i class="fa fa-times"></i> Cancel</span>';
      pushbackhtml= '<span class="dropdown-item text-center PushbackClicked"><img src="assets/app-assets/images/push-back.svg" width="16"> Pushback</span>';
     // paymenrefdthtml='<span class="dropdown-item text-center paymentrefundClick"><img src="assets/app-assets/images/payment-refund.svg" width="20"> Payment Refund</span>';
    }
     if (this.IsPerView == "1") {
      viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
      '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>';
      payhtml =  '<span class="dropdown-item text-center"><i class="fa fa-money"></i> Pay</span>';
      donehtml= '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>';
    }



    this.components = {

      rowIdRenderer: function (params) {

        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {

        var eSpan3 = document.createElement('div');

        if (params.data.geT_STATUS == "REQUEST")
         {
           if (params.data.reversE_STATUS == "1")
           {
            
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +sendhtml+cancelhtml+viewhtml+
          //   '<span class="dropdown-item text-center SendClicked"><i class="fa fa-paper-plane"></i> Send</span>' +
          //   '<span class="dropdown-item text-center Cancelclicked"><i class="fa fa-times"></i> Cancel</span>'+
          //   '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
          //   '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>' 
          // // '<span class="dropdown-item text-center GGHClick"><i class="fa fa-eye"></i> Upload GGH/Aarogyasri</span>'
            '</div>';
        
        }
          else
          {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +viewhtml+
            // '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
            // '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>' 
          // '<span class="dropdown-item text-center GGHClick"><i class="fa fa-eye"></i> Upload GGH/Aarogyasri</span>'
            '</div>';
          }
        }
        if (params.data.geT_STATUS == "APPROVAL")
        {
       
        if (params.data.approvE_STATUS == "0"||params.data.approvE_STATUS == "1") 
        {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +edithtml+viewhtml+pushbackhtml+
          //   '<span class="dropdown-item text-center ApproveClick"><img src="assets/app-assets/images/approve-reject.svg" width="20"> Approve/Reject</span>' +
          //   '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
          //   '<span class="dropdown-item text-center PushbackClicked"><img src="assets/app-assets/images/push-back.svg" width="16"> Pushback</span>' 
          // // '<span class="dropdown-item text-center GGHClick"><i class="fa fa-eye"></i> Upload GGH/Aarogyasri</span>'
            '</div>';
        }
        // if (params.data.status == "1") {
        //   eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
        //     '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
        //     '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' 
          
        //     // '<span class="dropdown-item text-center GGHClick"><i class="fa fa-eye"></i> Upload GGH/Aarogyasri</span>'
        //     '</div>';
        // }

        // if (params.data.status == "2") {
        //   eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
        //     '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
        //     '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' 
       
        //     '</div>';
        // }

        if (params.data.approvE_STATUS == "3") {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +viewhtml+payhtml+
            // '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>'+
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
       
        if (params.data.geT_STATUS == "DONE")
        {
         eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
           '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +donehtml+
          //  '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>' 
         // '<span class="dropdown-item text-center GGHClick"><i class="fa fa-eye"></i> Upload GGH/Aarogyasri</span>'
           '</div>';

       }
        return eSpan3;
      },
    }
    

    this.LoadDistricts();
    this.GetDiseaselist();
    this.getfamilyrelation();
    this.LoadLocationTypes();
  }
  ngOnInit(): void {
  }


  paycellClicked1(event)
  {

  }
  wheid:any;sereqid:any
  sendclicked(event)
  {
    this.wheid=event.data.warehousE_ID;
    this.sereqid=event.data.medicaL_REIM_ID;
    this.secname= event.data.department;
    this.desig= event.data.officeR_DESIGNATION;
    this.offname= event.data.officeR_NAME;
    this.SendApprovalModal.show();
}

canfromdeptid:any;
cancelsubmit()
{




  
  const req = new InputRequest();  

  this.showloader = true;
  req.TYPEID = "107";
    req.INPUT_02 = this.requestid;
    req.INPUT_05=this.Worklocttype;
    req.INPUT_09=this.canfromdeptid;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
  this.service.postData(req, "SubmitCancelDetails").subscribe(data => {
    this.empaddarray = data;
    if (this.empaddarray.StatusCode == "100") 
    {
      Swal.fire("success", "Your Request was Cancelled Successfully", "success");
      this.SendApprovalModal.hide();
      this.showloader = false;
       this.reloadCurrentRoute();
    }
    else 
    {
     this.showloader = false;
      Swal.fire("info", data.StatusMessage, "info");
    }
  },
    error => console.log(error));
}

EmployeeMedicalpreviewForm=this.formBuilder.group({
  mdWorkLocType:[''],
  mdSectionName:[''],
  mdDesigName:[''],
  mdOffName:[''],
  PROCEDING_DATE:[''],
  action:[''],
  Priority:[''],
  mdRemarks:['']
});

Sendsubmit() 
{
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
  req.INPUT_01=this.sereqid;//warehouse id
  req.INPUT_02 =this.sendApprovalform.controls.sdSectionName.value;
  req.INPUT_04 = this.sendApprovalform.controls.sdoffremarks.value;
  req.INPUT_05 =this.Worklocttype; 
  req.INPUT_06 =this.sendApprovalform.controls.sdOffName.value;
  req.INPUT_10 = this.sendApprovalform.controls.sdWorkLocType.value;

  req.INPUT_11 =this.sendApprovalform.controls.SENDDUE_DATE.value;
  req.INPUT_12 = this.sendApprovalform.controls.Saction.value;
  req.INPUT_13 =this.sendApprovalform.controls.SPriority.value;
  req.INPUT_14 = this.sendApprovalform.controls.SRemarks.value;

  req.USER_NAME = this.logUsercode;
  req.CALL_SOURCE = "WEB";
  this.service.postData(req, "SaveSendDetails").subscribe(data => {
    this.empaddarray = data;
    if (this.empaddarray.StatusCode == "100") 
    {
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





  dataclicked(params) {
    //buttonRenderer
    if (params.colDef.cellRenderer == "actionrender") 
    {
      if (params.event.target.classList.value == "dropdown-item text-center ApproveClick" || params.event.target.classList.value == "fa fa-close") {
        this.makeCellClicked(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center historyClick" || params.event.target.classList.value == "fa fa-history") {
        this.HistoryEmployee(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-history") {
        this.viewclicked(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center payclick" || params.event.target.classList.value == "fa fa-history") {
        this.paycellClicked1(params);
      }

      if (params.event.target.classList.value == "dropdown-item text-center SendClicked" || params.event.target.classList.value == "fa fa-history") {
        this.sendclicked(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center Cancelclicked" || params.event.target.classList.value == "fa fa-history") {
        this.cancelclicked(params);
      }

      if (params.event.target.classList.value == "dropdown-item text-center PushbackClicked" || params.event.target.classList.value == "fa fa-history") {
        this.pushbackClicked1(params);
      }
     }
    
  }

  canreq:any;cansecname:any;candesig:any;canoffname:any;canfromworkloc:any;
  cancelclicked(event)
  {


    this.cancelapprModal.show();
    this.requestid = event.data.medicaL_REIM_ID;
        this.whid=event.data.warehousE_ID;
    this.cansecname=event.data.department;
       
        this.canreq=event.data.reQ_ID;
        this.candesig=event.data.officeR_DESIGNATION;
        this.canoffname=event.data.officeR_NAME;
        this.canfromworkloc=event.data.froM_DEPT_TYPE;
        this.canfromdeptid=event.data.froM_DEPT_ID
  }

  viewCloseEditModal(){
    this.viewpreviewModal1.hide();
  }

  type:any;medicalreqid:any;
  HistoryEmployee(row): void 
  {
    this.type = "history";
    this.showloader = true;
    const data = row.data;
    const req = new InputRequest();  
    this.medicalreqid = data.medicaL_REIM_ID;
    this.showloader = true;
    req.TYPEID = "EMP_MEDICAL";
    req.INPUT_02="HISTORY";
    req.INPUT_01 = this.medicalreqid;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.historyempModal.show();
        this.historylist = data.Details;
      }
      else {
        this.historylist = [];
        this.type = "";
        this.showloader = false;
        Swal.fire("info", "No History Found", "info");
      
        return false;
      }
    },
      error => console.log(error));
  }

  taxamount:any;taxname:any; warehsename:any; approvedstat:any;statsu:any;paysta:any;fundstat:any;sactstatus:any;stats:any;recstatus:any;
  paytext:any;reqtpe:any;releseoff:any;relesesec:any;
  reqid: any; Sactamt: any; Uploadby: any; bankbranch: any; whname: any; Itemtype: any; noofunits: any; amount: any; ttamount: any;bankholname: any; accno: any; ifsc: any;
  sec:any;desg:any;offnme:any;loctype:any;locname:any;officernme:any;whd:any;req:any;
 

  reqpaym:boolean=false;requestid:any;whid:any;samt:any;fromworkloc:any;
 
  viewclicked(event)
  {
    
    this.rowseledted = {};

    this.rowseledted = event.data;
    this.empname = event.node.data.emP_NAME;
    this.empcode = event.node.data.emP_CODE;
    this.uploadedby = event.node.data.ggH_UPLOAD_DEPARTMENT;
    this.deptstatus = event.node.data.applicatioN_STATUS;
    this.emptype = event.node.data.emP_TYPE;
    this.emprelation = event.node.data.familY_RELATION;

    this.familymemname = event.node.data.familY_NAME;
    this.distname = event.node.data.districT_NAME;

    this.disname = event.node.data.diseasE_NAME;
    this.treatamount = event.node.data.treatmenT_AMOUNT;
    this.treattype = event.node.data.treatmenT_TYPE;
    this.fromdept = event.node.data.department;
    this.MedicalPreviewform.controls.certificate1.setValue(event.node.data.applicatioN_MEDICAL_DOCUMENT);
    this.MedicalPreviewform.controls.certificate2.setValue(event.node.data.certificatE_OP_DOCUMENT);
    this.MedicalPreviewform.controls.certificate3.setValue(event.node.data.noN_DRAWAL_DOCUMENT);
    this.MedicalPreviewform.controls.certificate4.setValue(event.node.data.declaratioN_CERTIFICATE_DOCUMENT);
    this.MedicalPreviewform.controls.certificate5.setValue(event.node.data.emergencY_ADMISSION_DOCUMENT);
    this.MedicalPreviewform.controls.certificate6.setValue(event.node.data.essentialitY_CERTIFICATE_DOCUMENT);
    this.MedicalPreviewform.controls.certificate7.setValue(event.node.data.checK_LIST_DOCUMENT);
    this.bankholname = event.node.data.accounT_HOLDER_NAME;
    this.accno = event.node.data.accounT_NUMBER;
    this.ifsc = event.node.data.ifsC_CODE;
    this.bankbranch = event.node.data.banK_BRANCH;
    this.bankname = event.node.data.banK_NAME;
    this.medicaid=event.node.data.medicaL_REIM_ID;
    this.statsu= event.node.data.reQ_STATUS;
   this.viewpreviewModal1.show();
  }
  CloseEditModal12()
  {
    this.MedicalPreviewform.controls.ApprovalRegDoc.setValue('');
    this.MedicalPreviewform.reset();
    this.previewModal1.hide();
    this.reloadCurrentRoute();
  }

  History1(ROW): void {
  //   this.requestid = ROW.data.reQ_ID;
  //   this.showloader = true;
  //   // const data = row.rowData;
  //   const req = new InputRequest();  
  //   this.showloader = true;
  //   req.INPUT_01 = this.requestid;
  //   req.INPUT_02="HISTORY";
  //   this.service.postData(req, "GetTaxData").subscribe(data => {
  //     this.showloader = false;
  //     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
  //       this.historyempModal1.show();
  //       this.historylist1 = data.Details;
  //     }
  //     else {
  //       this.historylist1 = [];
  //       this.showloader = false;
  //       Swal.fire("info", "No History Found", "info");
  //     }
  //   },
  //     error => console.log(error));
   }

 
 
  makeCellClicked1(event) 
  {

  //  if(this.Sactamt==null||this.Sactamt=="")
  //  {
  //    this.submitbutton1=true;
  //  }
  //  else
  //  {
  //   this.submitbutton1=false;
  //  }

  //  this.locname=event.data.froM_DEPT_TYPE;
  //  this.requestid = event.data.reQ_ID;
  //  this.whid=event.data.warehousE_ID;
  // this.samt=event.data.santioN_AMT;
  //  this.secname=event.data.department;
  //  this.whd=event.data.warehousE_ID;
  //  this.req=event.data.reQ_ID;
  //  this.desig=event.data.officeR_DESIGNATION;
  //  this.offname=event.data.officeR_NAME;
  //  this.fromworkloc=event.data.froM_DEPT_TYPE;
  // this.releseoff=event.node.data.releasE_OFFICER;
  // this.relesesec=event.node.data.releasE_SECTION;
  // this.taxamount=event.node.data.taX_AMOUNT;
  // this.warehsename=event.node.data.warehousE_NAME;
  // this.reqtpe=event.node.data.requesT_PAYMENT;
  // this.sactstatus = event.node.data.paymenT_STATUS;
  // this.Uploadby = event.node.data.approved_by;
  // this.Sactamt = event.node.data.santioN_AMT;
  // this.recstatus=event.node.data.status;
  // this.statsu= event.node.data.reQ_STATUS;
  // this.reqid = event.node.data.reQ_ID;
  // this.DeadstockApprovalform.controls.reid.setValue(this.reqid);
  // this.remarks = event.node.data.remarks;
  // this.paytext=event.node.data.paymenT_STATUS_TEXT;
  // this.DeadstockpreviewForm.controls.document.setValue(event.node.data.doC_PATH);
  // this.bankholname = event.node.data.banK_HOLDER_NAME;
  // this.accno = event.node.data.accounT_NO;
  // this.ifsc = event.node.data.ifsC_CODE;
  // this.bankbranch = event.node.data.brancH_NAME;
  // this.bankname = event.node.data.banK_NAME;
  // this.mrPreviewModal1.show();
  // this.forwardeddivs1=false;


  // if (this.recstatus == 1) 
  // {
  //  if( this.sactstatus==1)
  //   {
  //      this.mrPreviewModal1.show();
  //     this.DeadstockpreviewForm.controls['SactAmnt'].disable();
  //     this.DeadstockpreviewForm.controls['ApprovalRegDoc'].disable();
  //     this.submitbutton1 = false;
  //     this.Authstatus = "";
  //     return false;
  //   }
  // else{
    
  //     this.showloader = false;
  //     this.Authstatus = "";
  //     this.mrPreviewModal1.show();
  //     this.submitbutton1 = true;
  //     this.DeadstockpreviewForm.controls['SactAmnt'].enable();
  //     this.DeadstockpreviewForm.controls['ApprovalRegDoc'].enable();
  //     return false;
  // }
  // }
  
  // else if (this.recstatus == 2) 
  //   {
  //       this.mrPreviewModal1.show();
  //       this.DeadstockpreviewForm.controls['SactAmnt'].disable();
  //       this.DeadstockpreviewForm.controls['ApprovalRegDoc'].disable();
  //       this.submitbutton1 = false;
  //       this.showloader = false;
  //       this.Authstatus = "";
  //       return false;
  //     }
  // else {
  
  //   if( this.sactstatus==1)
  //   {
  //     this.showloader = false;
  //     this.mrPreviewModal1.show();
  //     this.DeadstockpreviewForm.controls['SactAmnt'].disable();
  //     this.DeadstockpreviewForm.controls['ApprovalRegDoc'].disable();
  //     this.submitbutton1 = false;
  //     this.Authstatus = "";
  //     return false;
  //   }
  
  // else{
    
  //     this.showloader = false;
  //     this.Authstatus = "";
  //     this.mrPreviewModal1.show();
  //     this.submitbutton1 = true;
  //     this.DeadstockpreviewForm.controls['SactAmnt'].enable();
  //     this.DeadstockpreviewForm.controls['ApprovalRegDoc'].enable();
  //     return false;
  // }
  // }
  }
  
 
 
  pushbackClicked1(event)
  {
    this.sec=event.data.section;
    this.req=event.data.medicaL_REIM_ID;
    this.desg=event.data.officeR_DESIGNATION;
    this.offnme=event.data.officeR_CODE;
    this.loctype=event.data.froM_DEPT_ID;
    this.locname=event.data.froM_DEPT_TYPE;
    this.officernme=event.data.froM_OFFICER_CODE
    this.apprModal1.show();
  }
EmployeeMedicalrequestForm = this.formBuilder.group({

    PDistrict: [''],
    Hosname: [''],
    disease: [''],
    TreatmentAmount: [''],
    LoanRemarks: [''],
    AppendixRegDoc: [''],
    AppendixDocPath: [''],
    CERTIFICATEADocPath: [''],
    CERTIFICATEARegDoc: [''],
    NONDRAWALDocPath: [''],
    NONDRAWALRegDoc: [''],
    DECLARATIONDocPath: [''],
    DECLARATIONRegDoc: [''],
    EMERGENCYDocPath: [''],
    EMERGENCYRegDoc: [''],
    ESSENTIALITYDocPath: [''],
    ESSENTIALITYRegDoc: [''],
    CHECKLISTDocPath: [''],
    CHECKLISTRegDoc: [''],
    Familyrel: [''],
    Relname: [''],
    trttype: [''],
    Bankholdername: [''],
    Accno: [''],
    Bankname: [''],
    Ifsccode: [''],
    Branchname: [''],
    check: [''],
    mdWorkLocType:[''],
    mdSectionName:[''],
    mdDesigName:[''],
    mdOffName:['']
  });


  Offersli=[];



loadofficers(offval) 
{ const req = new InputRequest();  

if(offval=='send'){
  this.Offersli = []; 
  this.sendApprovalform.controls.sdOffName.setValue('');
  this.showloader = true;
  req.TYPEID = "DD_DESIGNATION";
  req.INPUT_01 = this.sendApprovalform.controls.sdDesigName.value;
  req.INPUT_02=this.sendApprovalform.controls.sdSectionName.value;
  req.INPUT_03=this.sendApprovalform.controls.sdWorkLocType.value;
  req.USER_NAME = this.logUsercode;
}
else
{
  this.Offersli = []; 
  this.EmployeeMedicalpreviewForm.controls.mdOffName.setValue('');
  this.showloader = true;
  req.TYPEID = "DD_DESIGNATION";
  req.INPUT_01 = this.EmployeeMedicalpreviewForm.controls.mdDesigName.value;
  req.INPUT_02=this.EmployeeMedicalpreviewForm.controls.mdSectionName.value;
  req.INPUT_03=this.EmployeeMedicalpreviewForm.controls.mdWorkLocType.value;
  req.USER_NAME = this.logUsercode;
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

  LoadDistricts() {
    this.service.getData("GetDistricts").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.districts = data.Details;
      }

    },
      error => console.log(error));
  }
  desgchange(nameval)
  {
  
this.loadofficers(nameval);
  }
 loc:boolean=false;submitbutton1:boolean=false;
  rejloc:boolean=false;
  LocationChange1() 
  {
    this.sections=[];
    this.Designationlist=[];
    this.Offersli=[];
    this.MedicalPreviewform.controls.medDesigName.setValue('');
    this.MedicalPreviewform.controls.medSectionName.setValue('');
    this.MedicalPreviewform.controls.demOffName.setValue('');
  this.LoadSections1();
}
ApprovaluploadFile(event) 
{
this.showloader=true;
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

    formData.append('file12', fileToUpload, fileToUpload.name);
    formData.append('pagename', "MedicalReimbursementApproval");

    this.service.encryptUploadFile(formData, "EncryptFileUpload")
      .subscribe(event => {
        if (event.status == '500') {
          this.showloader = false;
          this.seldocpath1 = '';
          this.progressbar = false;
          Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
          return;
        }
        else {
        if (event.type === HttpEventType.UploadProgress)
          this.progress1 = Math.round(100 * event.loaded / event.total);
        else if (event.type === HttpEventType.Response) {

          //this.message = 'Upload success.'
          this.ceruploadFinished1(event.body);
          //this.uploadFinished(this.regsdoc.tostring());
          Swal.fire('success',"Uploaded Successfully",'success')
          
          //this.progressbar = true;
          this.showloader=false;
        }
      }

      });
  }
}

public ceruploadFinished1 = (event) => {

  this.MedicalPreviewform.controls.ApprovalDocpath.setValue(event.fullPath);


}
CloseEditModal1(){
  this.previewModal1.hide();
  this.MedicalPreviewform.reset();
}

message: string = "";
progress: number = 0;
message12:string="";
progress12:number=0;
progressbar1: boolean = false;


MedicalPreviewform=this.formBuilder.group({
  mdApproverej:[''],
  medWorkLocType:[''],
  medSectionName:[''],
  medDesigName:[''],
  demOffName:[''],
  medoffremarks:[''],
  SactAmnt:[''],
  ApprovalDocpath:[''],
  ApprovalRegDoc:[''],
  certificate1:[''],
  certificate2:[''],
  certificate3:[''],
  certificate4:[''],
  certificate5:[''],
  certificate6:[''],
  certificate7:[''],
  MDDUDATE:[''],
  MDaction:[''],
  MDPriority:[''],
  MDRemarks:['']
})
@ViewChild('FilesList1') public FilesList1: ModalDirective;
code: any;
Accesstoken: any;
FilesDD: any;
Docpath: any;
Authstatus: any;
UploadFilesDD1:any;


viewPDF1(input): void {
  let pdfWindow = window.open('', '_blank')
  pdfWindow.document.write(`<iframe width='100%' height='100%' src='${encodeURI(input)}'></iframe>`)
}
hideFilesList1() {
  this.FilesList1.hide();
}
IssuedDocView: boolean = true;
DocDivClick1(val) {
  this.IssuedDocView = val;
}

showDocpath: any;hrefdata: any;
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


UploadFilesDD: any;
viewbtnname: any;
uri: any;
ShowFiles(val, mimer, num, name) {
  this.showloader = true;
  this.digiservice.ShowFiles(val, mimer, num, name, this.Accesstoken, (a, b) => {
    this.Docpath = a;
    this.decryptFile1(this.Docpath);
    this.uri = b;
    this.Authstatus = "1";
    this.viewbtnname = name.substring(0, 5);
    this.FilesList.hide();
    this.showloader = false;
  });
}

Details: any;
name: any;
dob: any;
gender: any;
@ViewChild('DetailList') public DetailList: ModalDirective;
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
  var path = this.showDocpath.split(',')
  var b = this.service.s_sd(path[1], 'application/pdf');
  var l = document.createElement('a');
  l.href = window.URL.createObjectURL(b);
  l.download = "Document" + ".pdf";
  document.body.appendChild(l);
  l.click();
  document.body.removeChild(l);
}
next:boolean=true;
previewdetails:boolean=true;
CallDigilock1() {
  if (!this.FilesDD && !this.UploadFilesDD1) {
    this.showloader = true;
    var pagename = "DeadStock_Approval";
    //this.digiservice.Digilock(pagename,(function(a) {
    this.digiservice.Digilock(pagename, (a, b) => {
      this.Accesstoken = b;
      this.FilesDD = a.UserFiles.items;
      if (a.UserUploadFiles)
        this.UploadFilesDD1 = a.UserUploadFiles.items;
      this.FilesList1.show();
      this.showloader = false;
    });
  }
  else {
    this.FilesList1.show();
  }
}



loadofficers1() {

  this.Offersli = []; 
  this.MedicalPreviewform.controls.demOffName.setValue('');
  this.showloader = true;
  const req = new InputRequest();  
  req.TYPEID = "DD_DESIGNATION";
  req.INPUT_01 = this.MedicalPreviewform.controls.medDesigName.value;
  req.INPUT_02=this.MedicalPreviewform.controls.medSectionName.value;
  req.INPUT_03=this.MedicalPreviewform.controls.medWorkLocType.value;
  req.USER_NAME = this.logUsercode;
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
getdesignations1() {

  this.showloader = true;
  const req = new InputRequest();  
  req.TYPEID = "DD_OFFICER_NAME";
  req.INPUT_01 = this.MedicalPreviewform.controls.medWorkLocType.value;
  req.INPUT_02 = this.MedicalPreviewform.controls.medSectionName.value;
  req.USER_NAME=this.logUsercode;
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

desigchange1()
{
  this.Offersli=[]; 
  this.MedicalPreviewform.controls.demOffName.setValue('');
  this.loadofficers1();
}


sectionchange1() {
  this.Designationlist = [];
  this.Offersli=[];
  this.MedicalPreviewform.controls.medDesigName.setValue('');
  this.MedicalPreviewform.controls.demOffName.setValue('');
  this.getdesignations1();
  //this.nameslist();

}

LoadSections1() 
{
  this.sections=[];
  const req=new InputRequest();
  req.INPUT_01=this.MedicalPreviewform.controls.medWorkLocType.value;
  this.service.postData(req, "Getregionsections").subscribe(data => {

    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.sections = data.Details;

    }

  },
    error => console.log(error));
}
submitbutton:boolean=false;btntext='Next';
  approverejectfun1(apprejval) 
   {
    if (apprejval == "1") {
      this.btntext="Next";
      this.rejloc =false;
      this.sections = [];
      this.Designationlist = [];
      this.MedicalPreviewform.controls.medSectionName.setValue('');
      this.MedicalPreviewform.controls.medDesigName.setValue('');
      this.MedicalPreviewform.controls.demOffName.setValue('');
      this.LoadSections1();
      //this.submitbutton1=true;
    }
    if (apprejval == "0") {
      this.btntext="Submit";
      this.sections = [];
      this.Designationlist = [];
      this.MedicalPreviewform.controls.medSectionName.setValue('');
      this.MedicalPreviewform.controls.medDesigName.setValue('');
      this.MedicalPreviewform.controls.demOffName.setValue('');
      this.rejloc = true;
      this.submitbutton1 = false;
    }
} 
empcode: any; emptype: any; emprelation; familymemname: any; distname: any; disname: any; treatamount: any; treattype: any; fromdept: any;
empname:any;uploadedby:any;deptstatus:any;sact:any;
  medicaid:any;sctamount:any;

  makeCellClicked(event) {
    this.sact=event.node.data.approveD_AMOUNT;
// if(this.sact==null||this.sact==""){
//   this.submitbutton1=true;
// }
// else{
//   this.submitbutton1=false;
// }
   this.rowseledted = {};
  
   this.desig=event.data.officeR_DESIGNATION;
   this.offname=event.data.officeR_NAME;
   this.fromworkloc=event.data.froM_DEPT_TYPE;
  this.releseoff=event.node.data.releasE_OFFICER;
  this.relesesec=event.node.data.releasE_SECTION;
    this.rowseledted = event.data;
    this.empname = event.node.data.emP_NAME;
    this.empcode = event.node.data.emP_CODE;
    this.uploadedby = event.node.data.ggH_UPLOAD_DEPARTMENT;
    this.deptstatus = event.node.data.applicatioN_STATUS;
    this.emptype = event.node.data.emP_TYPE;
    this.emprelation = event.node.data.familY_RELATION;
    this.familymemname = event.node.data.familY_NAME;
    this.distname = event.node.data.districT_NAME;
    this.disname = event.node.data.diseasE_NAME;
    this.treatamount = event.node.data.treatmenT_AMOUNT;
    this.treattype = event.node.data.treatmenT_TYPE;
    this.fromdept = event.node.data.froM_DEPARTMENT;
    this.MedicalPreviewform.controls.certificate1.setValue(event.node.data.applicatioN_MEDICAL_DOCUMENT);
    this.MedicalPreviewform.controls.certificate2.setValue(event.node.data.certificatE_OP_DOCUMENT);
    this.MedicalPreviewform.controls.certificate3.setValue(event.node.data.noN_DRAWAL_DOCUMENT);
    this.MedicalPreviewform.controls.certificate4.setValue(event.node.data.declaratioN_CERTIFICATE_DOCUMENT);
    this.MedicalPreviewform.controls.certificate5.setValue(event.node.data.emergencY_ADMISSION_DOCUMENT);
    this.MedicalPreviewform.controls.certificate6.setValue(event.node.data.essentialitY_CERTIFICATE_DOCUMENT);
    this.MedicalPreviewform.controls.certificate7.setValue(event.node.data.checK_LIST_DOCUMENT);
    this.bankholname = event.node.data.accounT_HOLDER_NAME;
    this.accno = event.node.data.accounT_NUMBER;
    this.ifsc = event.node.data.ifsC_CODE;
    this.bankbranch = event.node.data.banK_BRANCH;
    this.bankname = event.node.data.banK_NAME;
    this.medicaid=event.node.data.medicaL_REIM_ID;
    this.previewModal1.show();
    //this.approvaldocupload(event.node.data.medicaL_REIM_ID);
    }
    cancelmesgModal(){
this.cancelapprModal.hide();
    }
    Cancelreqclick(){
this.cancelapprModal.hide();
    }

certificates1(val) {
    this.base64sstringpath = "";
    if (val == "1") {
      this.base64sstringpath = this.MedicalPreviewform.controls.certificate1.value;
    }

    if (val == "2") {
      this.base64sstringpath = this.MedicalPreviewform.controls.certificate2.value;
    }
    if (val == "3") {
      this.base64sstringpath = this.MedicalPreviewform.controls.certificate3.value;
    }
    if (val == "4") {
      this.base64sstringpath = this.MedicalPreviewform.controls.certificate4.value;
    }
    if (val == "5") {
      this.base64sstringpath = this.MedicalPreviewform.controls.certificate5.value;
    }
    if (val == "6") {
      this.base64sstringpath = this.MedicalPreviewform.controls.certificate6.value;
    }
    if (val == "7") {
      this.base64sstringpath = this.MedicalPreviewform.controls.certificate7.value;
    }

    this.decryptFile(this.base64sstringpath);
  }

empaddarray:any;

hidehistorymasterModal1()
{
  this.historyempModal.hide();
}
Back()
{
  this.rejloc =false;
  this.loc=false;
  this.submitbutton1=false;
  this.previewdetails=true;
  this.next=true;
  this.MedicalPreviewform.reset();
}
SubmitDuedetails()
{
  if (this.MedicalPreviewform.controls.mdApproverej.value == "1") {
    

    if (this.MedicalPreviewform.controls.medWorkLocType.value == "" || this.MedicalPreviewform.controls.medWorkLocType.value == null || this.MedicalPreviewform.controls.medWorkLocType.value == undefined) {
      Swal.fire("info", "Please select Section Name", "info");
      this.showloader = false;
      return;
    }

    if (this.MedicalPreviewform.controls.medSectionName.value == "" || this.MedicalPreviewform.controls.medSectionName.value == null || this.MedicalPreviewform.controls.medSectionName.value == undefined) {
      Swal.fire("info", "Please select Section Name", "info");
      this.showloader = false;
      return;
    }
    if (this.MedicalPreviewform.controls.medDesigName.value == "" || this.MedicalPreviewform.controls.medDesigName.value == null || this.MedicalPreviewform.controls.medDesigName.value == undefined) {
      Swal.fire("info", "Please select Designation", "info");
      this.showloader = false;
      return;
    }


    if (this.MedicalPreviewform.controls.demOffName.value == "" || this.MedicalPreviewform.controls.demOffName.value == null || this.MedicalPreviewform.controls.demOffName.value == undefined) {
      Swal.fire("info", "Please Select OfficerName", "info");
      this.showloader = false;
      return;
    }

    if (this.MedicalPreviewform.controls.medoffremarks.value == "" || this.MedicalPreviewform.controls.medoffremarks.value == null || this.MedicalPreviewform.controls.medoffremarks.value == undefined) {
      Swal.fire("info", "Please enter Remarks", "info");
      this.showloader = false;
      return;
    }
   // this.sact=event.node.data.approveD_AMOUNT;
    if(this.sact==null||this.sact=="")
    {
    if (this.MedicalPreviewform.controls.SactAmnt.value == "" || this.MedicalPreviewform.controls.SactAmnt.value == null || this.MedicalPreviewform.controls.SactAmnt.value == undefined) {
      Swal.fire("info", "Please Enter Sanctioned Amount", "info");
      this.showloader = false;
      return false;
    }
  
    if (this.MedicalPreviewform.controls.ApprovalDocpath.value == "" || this.MedicalPreviewform.controls.ApprovalDocpath.value == null || this.MedicalPreviewform.controls.ApprovalDocpath.value == undefined) {
  
      Swal.fire("info", "Please Upload GGH/AAROGYASRI CERTIFICATE", "info");
      this.showloader = false;
      return false;
    }
    if (parseFloat(this.MedicalPreviewform.controls.SactAmnt.value) > parseFloat(this.treatamount)) {
      Swal.fire("info", "Requested Amount Lessthan Sanctioned Amount,Please Enter Valid Amount", "info");
      this.showloader = false;
      this.MedicalPreviewform.controls.SactAmnt.setValue('');
      return false;
    }
     // this.submitbutton1=true;
    }
}
if (this.MedicalPreviewform.controls.mdApproverej.value == "1") {
  const req = new InputRequest();  

  this.showloader = true;
  req.TYPEID = "206";
  req.INPUT_01=this.medicaid;
  req.INPUT_02 =this.MedicalPreviewform.controls.medSectionName.value;
  req.INPUT_04 = this.MedicalPreviewform.controls.medoffremarks.value;
  req.INPUT_05 =this.Worklocttype;

  req.INPUT_06 =  this.MedicalPreviewform.controls.demOffName.value;
  req.INPUT_10 = this.MedicalPreviewform.controls.medWorkLocType.value;
  req.INPUT_11=this.MedicalPreviewform.controls.SactAmnt.value;
  if(this.Worklocttype="Head Office")
  {
    req.INPUT_12=this.SecCode;
  }
  else
  {
    req.INPUT_12=this.workLocationCode;
  }
  req.INPUT_13=this.MedicalPreviewform.controls.ApprovalDocpath.value;

  req.INPUT_14=this.MedicalPreviewform.controls.MDDUDATE.value;
  req.INPUT_15=this.MedicalPreviewform.controls.MDaction.value;
  req.INPUT_16=this.MedicalPreviewform.controls.MDPriority.value;
  req.INPUT_17=this.MedicalPreviewform.controls.MDRemarks.value;


  req.USER_NAME = this.logUsercode;
  req.CALL_SOURCE = "WEB";
  this.service.postData(req, "SaveMedivcalDetails").subscribe(data => {
    this.empaddarray = data;
    if (this.empaddarray.StatusCode == "100") 
    {
      Swal.fire("success", "Request Forwarded to " + this.empaddarray.Details[0].officeR_NAME, "success");
      this.previewModal1.hide();
      this.showloader = false;
       this.LoadmedicalData();
    }
    else {

      this.showloader = false;
      Swal.fire("info", data.StatusMessage, "info");
  }
  },
    error => console.log(error));
}
}
SubmitApprovalDetails() 
{
  if (this.MedicalPreviewform.controls.mdApproverej.value == "" || this.MedicalPreviewform.controls.mdApproverej.value == null || this.MedicalPreviewform.controls.mdApproverej.value == undefined) {
    Swal.fire("info", "Please Select Approve/Reject", "info");
    this.showloader = false;
    return;
  }
  if (this.MedicalPreviewform.controls.mdApproverej.value == "1") 
  {
    if(this.sact==undefined||this.sact==""||this.sact==null||this.sact=="0")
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
 if (this.MedicalPreviewform.controls.mdApproverej.value == "0") 
  {
    this.loc = false;
    this.rejloc =true;
    this.previewdetails=true;
    this.showloader = false;
    this.next=true;
    if (this.MedicalPreviewform.controls.medoffremarks.value == "" || this.MedicalPreviewform.controls.medoffremarks.value == null || this.MedicalPreviewform.controls.medoffremarks.value == undefined) {
      Swal.fire("info", "Please Enter Remarks", "info");
      this.showloader = false;
      return;
    }
  }
 
  if (this.MedicalPreviewform.controls.mdApproverej.value == "0") {
    const req = new InputRequest();  
    this.showloader = true;
    req.TYPEID = "207";
    req.INPUT_01 = this.medicaid;
    if(this.Worklocttype="Head Office")
    {
      req.INPUT_02 = this.SecCode;
   
    }
    else
    {
      req.INPUT_02=this.workLocationCode;
    }
    req.INPUT_04 = this.MedicalPreviewform.controls.medoffremarks.value;
    req.INPUT_05 = this.Worklocttype;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "UpdateMedicalDetails").subscribe(data => {
      this.empaddarray = data;
      if (this.empaddarray.StatusCode == "100") {
        this.showloader = false;
        this.previewModal1.hide();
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




hidemesgModal1(){

}

pushbackokclick()
{
  const req = new InputRequest();  
  this.showloader = true;
  req.INPUT_01=this.req;
  req.INPUT_02 =this.loctype;
  req.INPUT_05 = this.locname;
  req.INPUT_06 = this.officernme;
  req.INPUT_10 =this.Worklocttype;
  req.USER_NAME = this.logUsercode; 
  req.CALL_SOURCE = "WEB";
  this.service.postData(req, "SavePushbackDetails").subscribe(data => {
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


hidepreviewTaxModalview(){

}

CloseEditModal(){

}

  // SubmitApprovalDetails() {

  //   if (this.MedicalPreviewform.controls.SactAmnt.value == "" || this.MedicalPreviewform.controls.SactAmnt.value == null || this.MedicalPreviewform.controls.SactAmnt.value == undefined) {

  //     Swal.fire("info", "Please Enter Sanctioned Amount", "info");
  //     return false;
  //   }

  //   if (this.MedicalPreviewform.controls.ApprovalDocpath.value == "" || this.MedicalPreviewform.controls.ApprovalDocpath.value == null || this.MedicalPreviewform.controls.ApprovalDocpath.value == undefined) {

  //     Swal.fire("info", "Please Upload Approval Document", "info");
  //     return false;
  //   }
   
  //     if (parseFloat(this.MedicalPreviewform.controls.SactAmnt.value) > parseFloat(this.treatamount)) {
  //       Swal.fire("info", "Please Enter Valid amount", "info");
  //       this.MedicalPreviewform.controls.SactAmnt.setValue('');
  //       return false;
  //     }

    
  //   const req = new EmployeeSalaryInputRequest();
  //   this.showloader = true;
  //   req.TYPEID = "208";
  //   req.INPUT_01 = this.medicaid;
  //   req.INPUT_02 = this.MedicalPreviewform.controls.SactAmnt.value;
  //   req.INPUT_03 = this.MedicalPreviewform.controls.ApprovalDocpath.value
  //   req.USER_NAME = this.logUsercode;
  //   req.INPUT_04 = this.SecCode;
  //   req.CALL_SOURCE = "WEB";
  //   this.service.postData(req, "SaveApprovalDetails").subscribe(data => {
  //     this.empaddarray = data;
  //     if (this.empaddarray.StatusCode == "100") {

  //       this.showloader = false; 
  //       //this.GGHApprovalModal.hide();
  //       Swal.fire("success", "Details Submitted Successfully", "success");
  //       this.reloadCurrentRoute();
  //     }
  //     else {
  //       this.showloader = false;
  //       Swal.fire("info", data.StatusMessage, "info");
  //       this.reloadCurrentRoute();
  //     }
  //   },

  //     error => console.log(error)
  //   );

  // }

ClosesendEditModal()
{
  this.sendApprovalform.reset();
  this.worklocations=[];
  this.sections=[];
  this.Designationlist=[];
  this.Offersli=[];
this.SendApprovalModal.hide();
}
  Designationlist:[];

  getdesignations(desigval) {
    const req = new InputRequest();  
    req.TYPEID = "DD_OFFICER_NAME";
    req.USER_NAME=this.logUsercode;
    this.showloader = true;
if(desigval=='Approve')
{
  req.INPUT_01 = this.EmployeeMedicalpreviewForm.controls.mdWorkLocType.value;
  req.INPUT_02 = this.EmployeeMedicalpreviewForm.controls.mdSectionName.value;
}
else
{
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

  desigchange()
  {
    this.loadofficers1();
  }
  sectionchange(secval) {
    
    
    if(secval=="Approve"){
      this.Designationlist = [];
      this.Offersli=[];
      this.EmployeeMedicalpreviewForm.controls.mdDesigName.setValue('');
      this.EmployeeMedicalpreviewForm.controls.mdOffName.setValue('');
      this.getdesignations(secval);
     
    }
    else
    {
      this.Designationlist = [];
      this.Offersli=[];
      this.sendApprovalform.controls.sdDesigName.setValue('');
      this.sendApprovalform.controls.sdOffName.setValue('');
      this.getdesignations(secval);
    }
    //this.nameslist();

  }

  sendApprovalform=this.formBuilder.group({
    sdWorkLocType:[''],
    sdSectionName:[''],
    sdDesigName:[''],
    sdOffName:[''],
    sdoffremarks:[''],
    SRemarks:[''],
    SPriority:[''],
    Saction:[''],
    SENDDUE_DATE:['']
  });

  GetHospitalstypes() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.EmployeeMedicalrequestForm.controls.PDistrict.value;
    this.service.postData(req, "GetHospitalslistbydistcode").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.hospitaltypes = data.Details;
      }
      else {
        this.showloader = false;
        this.EmployeeMedicalrequestForm.controls.Hosname.setValue('');
        Swal.fire("info", data.StatusMessage, "info");

      }
    },
      error => console.log(error));

  }


  GetDiseaselist() {
    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "TREATMENT";
    this.service.postData(req, "GetHospitalslist").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.diseaselist = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));

  }
  Treatmentchange() {

    this.getcgstorarogya();
  }


  Getbankaccountdetails() {

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.logUsercode;
    this.service.postData(req, "GetBankdetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Bankaccountdetails = data.Details;
        this.bankholdername = this.Bankaccountdetails[0].accounT_HOLDER_NAME;
        this.EmployeeMedicalrequestForm.controls.Bankholdername.setValue(this.bankholdername);
        this.accnumber = this.Bankaccountdetails[0].accounT_NUMBER;
        this.EmployeeMedicalrequestForm.controls.Accno.setValue(this.accnumber);
        this.branchname = this.Bankaccountdetails[0].banK_BRANCH;
        this.EmployeeMedicalrequestForm.controls.Branchname.setValue(this.accnumber);
        this.bankname = this.Bankaccountdetails[0].banK_NAME;
        this.EmployeeMedicalrequestForm.controls.Bankname.setValue(this.bankname);
        this.ifsccode = this.Bankaccountdetails[0].ifsC_CODE;
        this.EmployeeMedicalrequestForm.controls.Ifsccode.setValue(this.ifsccode);
        this.TaxPaymentModal.show();
      }
      else {
        this.showloader = false;
        Swal.fire("info", "Please Update the bank Details in Employee Details Portal ", "info");
        this.TaxPaymentModal.hide();
      }
    },
      error => console.log(error));


  }
  familyname: any;

  getfamilyrelation() {
    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "EMP_FAMILY";
    req.INPUT_01 = this.logUsercode;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.Familyrelationlist = data.Details;

      }
      else {
        this.showloader = false;
        Swal.fire("info", "No Family Details found", "info");
      }
    },
      error => console.log(error));


  }
  Familyrelationchange() 
  {
   this.seldoctype1="";
   this.seldoctype2="";
    this.seldoctype3="";
    this.seldoctype4="";
     this.seldoctype5="";
      this.seldoctype6="";
     this.seldoctype7="";
    if (this.EmployeeMedicalrequestForm.controls.Familyrel.value == "SELF") {
      this.Familynameslist = [];
      this.districts = [];
      this.diseaselist = [];
      this.hospitaltypes = [];
      this.worklocations=[];
      this.sections=[];
      this.Designationlist=[];
      this.Offersli=[];
      this.EmployeeMedicalrequestForm.controls.mdOffName.setValue('');
      this.EmployeeMedicalrequestForm.controls.mdSectionName.setValue('');
      this.EmployeeMedicalrequestForm.controls.mdWorkLocType.setValue('');
      this.EmployeeMedicalrequestForm.controls.mdDesigName.setValue('');
      this.EmployeeMedicalrequestForm.controls.PDistrict.setValue('');
      this.EmployeeMedicalrequestForm.controls.Hosname.setValue('');
      this.EmployeeMedicalrequestForm.controls.disease.setValue('');
      this.EmployeeMedicalrequestForm.controls.TreatmentAmount.setValue('');
      this.EmployeeMedicalrequestForm.controls.trttype.setValue('');
      this.EmployeeMedicalrequestForm.controls.AppendixDocPath.setValue('');
      this.EmployeeMedicalrequestForm.controls.AppendixRegDoc.setValue('');
      this.EmployeeMedicalrequestForm.controls.CERTIFICATEADocPath.setValue('');
      this.EmployeeMedicalrequestForm.controls.CERTIFICATEARegDoc.setValue('');
      this.EmployeeMedicalrequestForm.controls.NONDRAWALDocPath.setValue('');
      this.EmployeeMedicalrequestForm.controls.NONDRAWALRegDoc.setValue('');
      this.EmployeeMedicalrequestForm.controls.DECLARATIONDocPath.setValue('');
      this.EmployeeMedicalrequestForm.controls.DECLARATIONRegDoc.setValue('');
      this.EmployeeMedicalrequestForm.controls.EMERGENCYDocPath.setValue('');
      this.EmployeeMedicalrequestForm.controls.EMERGENCYRegDoc.setValue('');
      this.EmployeeMedicalrequestForm.controls.ESSENTIALITYDocPath.setValue('');
      this.EmployeeMedicalrequestForm.controls.ESSENTIALITYRegDoc.setValue('');
      this.EmployeeMedicalrequestForm.controls.CHECKLISTDocPath.setValue('');
      this.EmployeeMedicalrequestForm.controls.CHECKLISTRegDoc.setValue('');
      this.EmployeeMedicalrequestForm.controls.check.setValue('');
      this.progressbar = false;
      this.progress1 = null;
      this.message1 = null;
      this.progress2 = null;
      this.message2 = null;
      this.progress3 = null;
      this.message3 = null;
      this.progress4 = null;
      this.message4 = null;
      this.progress5 = null;
      this.message5 = null;
      this.progress6 = null;
      this.message6 = null;
      this.progress7 = null;
      this.message7 = null;
      this.progressbar = false;
      this.hiderelname = false;
      this.LoadLocationTypes();
      this.GetDiseaselist();
      this.LoadDistricts();
    
    }
    else {
      this.Familynameslist = [];
      this.districts = [];
      this.diseaselist = [];
      this.hospitaltypes = [];
      this.worklocations=[];
      this.sections=[];
      this.Designationlist=[];
      this.Offersli=[];
      this.EmployeeMedicalrequestForm.controls.mdOffName.setValue('');
      this.EmployeeMedicalrequestForm.controls.mdSectionName.setValue('');
      this.EmployeeMedicalrequestForm.controls.mdWorkLocType.setValue('');
      this.EmployeeMedicalrequestForm.controls.mdDesigName.setValue('');
      this.EmployeeMedicalrequestForm.controls.PDistrict.setValue('');
      this.EmployeeMedicalrequestForm.controls.Hosname.setValue('');
      this.EmployeeMedicalrequestForm.controls.disease.setValue('');
      this.EmployeeMedicalrequestForm.controls.TreatmentAmount.setValue('');
      this.EmployeeMedicalrequestForm.controls.trttype.setValue('');
      this.EmployeeMedicalrequestForm.controls.AppendixDocPath.setValue('');
      this.EmployeeMedicalrequestForm.controls.AppendixRegDoc.setValue('');
      this.EmployeeMedicalrequestForm.controls.CERTIFICATEADocPath.setValue('');
      this.EmployeeMedicalrequestForm.controls.CERTIFICATEARegDoc.setValue('');
      this.EmployeeMedicalrequestForm.controls.NONDRAWALDocPath.setValue('');
      this.EmployeeMedicalrequestForm.controls.NONDRAWALRegDoc.setValue('');
      this.EmployeeMedicalrequestForm.controls.DECLARATIONDocPath.setValue('');
      this.EmployeeMedicalrequestForm.controls.DECLARATIONRegDoc.setValue('');
      this.EmployeeMedicalrequestForm.controls.EMERGENCYDocPath.setValue('');
      this.EmployeeMedicalrequestForm.controls.EMERGENCYRegDoc.setValue('');
      this.EmployeeMedicalrequestForm.controls.ESSENTIALITYDocPath.setValue('');
      this.EmployeeMedicalrequestForm.controls.ESSENTIALITYRegDoc.setValue('');
      this.EmployeeMedicalrequestForm.controls.CHECKLISTDocPath.setValue('');
      this.EmployeeMedicalrequestForm.controls.CHECKLISTRegDoc.setValue('');
      this.EmployeeMedicalrequestForm.controls.check.setValue('');
      this.progress1 = null;
      this.message1 = null;
      this.progress2 = null;
      this.message2 = null;
      this.progress3 = null;
      this.message3 = null;
      this.progress4 = null;
      this.message4 = null;
      this.progress5 = null;
      this.message5 = null;
      this.progress6 = null;
      this.message6 = null;
      this.progress7 = null;
      this.message7 = null;
      this.progressbar = false;
      this.LoadLocationTypes();
      this.getfamilyname();
      this.LoadDistricts();
      this.GetDiseaselist();
    }
  }
  getfamilyname() {

    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "EMP_RELATION";
    req.INPUT_01 = this.logUsercode;
    req.INPUT_02 = this.EmployeeMedicalrequestForm.controls.Familyrel.value;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.hiderelname = true;
        this.Familynameslist = data.Details;
        this.familyname = this.Familynameslist[0].fM_NAME;
        this.EmployeeMedicalrequestForm.controls.Relname.setValue(this.familyname);

        if (this.Familynameslist.length > 1) {
          this.EmployeeMedicalrequestForm.controls['Relname'].enable();
        }
        else {
          this.EmployeeMedicalrequestForm.controls['Relname'].disable();
        }
      }
      else {
        this.showloader = false;
        this.hiderelname = false;
        //Swal.fire("info","your" +this.EmployeeMedicalrequestForm.controls.Familyrel.value+"is not eligible Because his age is >25" ,"info");
        Swal.fire("info", "No Data Found", "info");
      }
    },
      error => console.log(error));

  }

  Historyclick() {

    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "EMP_MEDICAL_HISTORY";
    req.INPUT_01 = this.logUsercode;
    this.service.postData(req, "GetFamilyrelation").subscribe(data => {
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
  hidehistorymasterModal() {
    this.historyWarehousemodal.hide();
  }
  radname:string="1"
  reqapp(val) {
    if (val == '1') {
      this.radname = "1";
      this.LoadmedicalData();
    }
    if (val == '2') {
      this.radname = "2";
      this.LoadmedicalData();
      //   this.Loaddonedata();
      // //  this.router.navigate(['/ImprestApproval']);
    }
    if (val == '0') {
      this.radname = "0";
      this.LoadmedicalData();
      //   this.LoadimprestList();
    }
  }


  getcgstorarogya() {

    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "TREATMENT_AMOUNT";
    req.INPUT_01 = this.EmployeeMedicalrequestForm.controls.TreatmentAmount.value;
    this.service.postData(req, "GetTreatmenttypebytrtamount").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.treatmentlist = data.Details;
        this.reg.trttype.setValue(this.treatmentlist[0].column1);
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));

  }

  hospitalchange() {
    for (var i = 0; i <= this.hospitaltypes.length - 1; i++) {
      if (this.EmployeeMedicalrequestForm.controls.Hosname.value == this.hospitaltypes[i].hospitaL_ID)
        this.hospital = this.hospitaltypes[i].hospitaL_NAME;
    }
  }


  diseasechange() {
    for (var i = 0; i <= this.diseaselist.length - 1; i++) {
      if (this.EmployeeMedicalrequestForm.controls.disease.value == this.diseaselist[i].treatmenT_ID)
        this.disease = this.diseaselist[i].treatmenT_NAME;
    }



  }



  Previewfunction()
  {
    
    this.showloader = true;

    if (this.EmployeeMedicalrequestForm.controls.Familyrel.value == "" || this.EmployeeMedicalrequestForm.controls.Familyrel.value == undefined || this.EmployeeMedicalrequestForm.controls.Familyrel.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Select Family Relation", 'info');
      return false;

    }

    if (this.EmployeeMedicalrequestForm.controls.Familyrel.value != "" || this.EmployeeMedicalrequestForm.controls.Familyrel.value != null || this.EmployeeMedicalrequestForm.controls.Familyrel.value != undefined) {
      if (this.EmployeeMedicalrequestForm.controls.Familyrel.value != "SELF") {
        if (this.EmployeeMedicalrequestForm.controls.Relname.value == "" || this.EmployeeMedicalrequestForm.controls.Relname.value == null || this.EmployeeMedicalrequestForm.controls.Relname.value == undefined) {
          Swal.fire("info", "Please Select Relation name", "info");
          this.showloader = false;
          return false;
        }
        else {
        }
      }
      else {
      }
    }
    if (this.EmployeeMedicalrequestForm.controls.PDistrict.value == "" || this.EmployeeMedicalrequestForm.controls.PDistrict.value == undefined || this.EmployeeMedicalrequestForm.controls.PDistrict.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Select district", 'info');
      return false;

    }


    if (this.EmployeeMedicalrequestForm.controls.Hosname.value == "" || this.EmployeeMedicalrequestForm.controls.Hosname.value == undefined || this.EmployeeMedicalrequestForm.controls.Hosname.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Select hospital", 'info');
      return false;

    }
    if (this.EmployeeMedicalrequestForm.controls.disease.value == "" || this.EmployeeMedicalrequestForm.controls.disease.value == undefined || this.EmployeeMedicalrequestForm.controls.disease.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Select Treatment type", 'info');
      return false;

    }

    if (this.EmployeeMedicalrequestForm.controls.TreatmentAmount.value == "" || this.EmployeeMedicalrequestForm.controls.TreatmentAmount.value == undefined || this.EmployeeMedicalrequestForm.controls.TreatmentAmount.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter TreatmentAmount", 'info');
      return false;

    }

    if (!this.EmployeeMedicalrequestForm.controls.AppendixDocPath.value) {
      this.showloader = false;
      Swal.fire('info', "Please Upload APPLICATION FOR MEDICAL REIMBURSEMENT-APPENDIX-2", 'info');
      return false;
    }

    if (!this.reg.CERTIFICATEADocPath.value) {
      this.showloader = false;
      Swal.fire('info', "Please Upload CERTIFICATE-A (OP)", 'info');
      return false;
    }


    if (!this.reg.NONDRAWALDocPath.value) {
      this.showloader = false;
      Swal.fire('info', "Please Upload NON DRAWAL CERTIFICATE", 'info');
      return false;
    }
    if (!this.reg.DECLARATIONDocPath.value) {
      this.showloader = false;
      Swal.fire('info', "Please Upload DECLARATION (DEPENDENCY)CERTIFICATE", 'info');
      return false;
    }
    if (!this.reg.EMERGENCYDocPath.value) {
      this.showloader = false;
      Swal.fire('info', "Please Upload EMERGENCY ADMISSION CERTIFICATE", 'info');
      return false;
    }
    if (!this.reg.ESSENTIALITYDocPath.value) {
      this.showloader = false;
      Swal.fire('info', "Please Upload ESSENTIALITY CERTIFICATE", 'info');
      return false;
    }
    if (!this.reg.CHECKLISTDocPath.value) {
      this.showloader = false;
      Swal.fire('info', "Please Upload CHECKLIST", 'info');
      return false;
    }

    if (this.EmployeeMedicalrequestForm.controls.check.value == "" || this.EmployeeMedicalrequestForm.controls.check.value == null || this.EmployeeMedicalrequestForm.controls.check.value == undefined) {
      Swal.fire("info", "Please Select the checkbox", "info");
      this.showloader = false;
      return false;
    }
    this.showloader = false;
    this.familrelation = this.EmployeeMedicalrequestForm.controls.Familyrel.value;
    this.relation = this.EmployeeMedicalrequestForm.controls.Relname.value;

    for (var i = 0; i <= this.districts.length - 1; i++) {
      if (this.EmployeeMedicalrequestForm.controls.PDistrict.value == this.districts[i].districT_CODE)
        this.district = this.districts[i].districT_NAME_ENG;

    }


    this.treatmentamount = this.EmployeeMedicalrequestForm.controls.TreatmentAmount.value;
    this.treatmenttype = this.EmployeeMedicalrequestForm.controls.trttype.value;
    this.remarks = this.EmployeeMedicalrequestForm.controls.LoanRemarks.value;

    this.bankholdername = this.EmployeeMedicalrequestForm.controls.Bankholdername.value;
    this.accnumber = this.EmployeeMedicalrequestForm.controls.Accno.value;
    this.branchname = this.EmployeeMedicalrequestForm.controls.Branchname.value;
    this.bankname = this.EmployeeMedicalrequestForm.controls.Bankname.value;
    this.ifsccode = this.EmployeeMedicalrequestForm.controls.Ifsccode.value;
    this.fdDtl = true;
    this.edDtl = false;
    
  }


  EmployeepreviewrequestForm = this.formBuilder.group({

    check: ['']
  })



  certificates(val) {
    this.base64sstringpath = "";
    if (val == "1") {
      this.base64sstringpath = this.EmployeeMedicalrequestForm.controls.AppendixDocPath.value;
    }

    if (val == "2") {
      this.base64sstringpath = this.EmployeeMedicalrequestForm.controls.CERTIFICATEADocPath.value;
    }
    if (val == "3") {
      this.base64sstringpath = this.EmployeeMedicalrequestForm.controls.NONDRAWALDocPath.value;
    }
    if (val == "4") {
      this.base64sstringpath = this.EmployeeMedicalrequestForm.controls.DECLARATIONDocPath.value;
    }
    if (val == "5") {
      this.base64sstringpath = this.EmployeeMedicalrequestForm.controls.EMERGENCYDocPath.value;
    }
    if (val == "6") {
      this.base64sstringpath = this.EmployeeMedicalrequestForm.controls.ESSENTIALITYDocPath.value;
    }
    if (val == "7") {
      this.base64sstringpath = this.EmployeeMedicalrequestForm.controls.CHECKLISTDocPath.value;
    }

    this.decryptFile(this.base64sstringpath);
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

  downloadPdf(base64String, fileName) {
    const source = base64String;//`data:application/pdf;base64,${base64String}`;
    const link = document.createElement("a");
    link.href = source;
    link.download = `${fileName}.pdf`
    link.click();
  }

  Submitcchange() {

  }

  viewPDF(input): void {
    var pdfResult = input;

    let pdfWindow = window.open("")
    pdfWindow.document.write("<iframe width='100%' height='100%' src='data:application/pdf;base64, " + encodeURI(pdfResult) + "'></iframe>")
  }

  Cancelclick() {
this.apprModal.hide();
  }

  hidepushbackmodal(){
    this.apprModal1.hide();
  }

  OKclick() {
    this.showloader = true;

    const req = new EmployeeSalaryInputRequest();


    req.INPUT_01 = this.logUsercode;//rowsleted.tokeN_ID this.dep.TokenNo.value;
    req.INPUT_02 = this.EmployeeMedicalrequestForm.controls.Hosname.value;
    req.INPUT_03 = this.EmployeeMedicalrequestForm.controls.disease.value;
    req.INPUT_04 = this.EmployeeMedicalrequestForm.controls.TreatmentAmount.value; //Receipt Out
    req.INPUT_05 = this.EmployeeMedicalrequestForm.controls.trttype.value;
    req.INPUT_06 = this.EmployeeMedicalrequestForm.controls.AppendixDocPath.value;
    req.INPUT_07 = this.EmployeeMedicalrequestForm.controls.CERTIFICATEADocPath.value;
    req.INPUT_08 = this.EmployeeMedicalrequestForm.controls.NONDRAWALDocPath.value;
    req.INPUT_09 = this.EmployeeMedicalrequestForm.controls.DECLARATIONDocPath.value;
    req.INPUT_10 = this.EmployeeMedicalrequestForm.controls.EMERGENCYDocPath.value;
    req.INPUT_11 = this.EmployeeMedicalrequestForm.controls.ESSENTIALITYDocPath.value;
    req.INPUT_12 = this.EmployeeMedicalrequestForm.controls.CHECKLISTDocPath.value;
    req.INPUT_13 = this.EmployeeMedicalrequestForm.controls.Familyrel.value;
    req.INPUT_14 = this.EmployeeMedicalrequestForm.controls.Relname.value;
    req.INPUT_15 = this.EmployeeMedicalrequestForm.controls.PDistrict.value;
    req.USER_NAME = this.logUsercode;
    req.INPUT_17 = this.EmployeeMedicalrequestForm.controls.Bankholdername.value;
    req.INPUT_18 = this.EmployeeMedicalrequestForm.controls.Accno.value;
    req.INPUT_19 = this.EmployeeMedicalrequestForm.controls.Branchname.value;
    req.INPUT_20 = this.EmployeeMedicalrequestForm.controls.Bankname.value;
    req.INPUT_21 = this.EmployeeMedicalrequestForm.controls.Ifsccode.value;
    req.INPUT_22=this.Worklocttype;
    req.INPUT_24=this.logUsercode;
    req.INPUT_25=this.EmployeeMedicalpreviewForm.controls.mdWorkLocType.value;
    req.INPUT_26=this.EmployeeMedicalpreviewForm.controls.mdOffName.value;
    req.INPUT_27=this.EmployeeMedicalpreviewForm.controls.mdSectionName.value;
    req.INPUT_28=this.SecCode;
    req.INPUT_29=this.workLocationCode;
    req.INPUT_30=this.datef.format(this.EmployeeMedicalpreviewForm.controls.PROCEDING_DATE.value);
    req.INPUT_31=this.EmployeeMedicalpreviewForm.controls.action.value;
    req.INPUT_32=this.EmployeeMedicalpreviewForm.controls.Priority.value;
    req.INPUT_33=this.EmployeeMedicalpreviewForm.controls.mdRemarks.value;

    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "SaveMedicalRequest").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.reloadCurrentRoute();
        Swal.fire('success', "Request Forwarded to "+data.Details[0].officeR_NAME+" and your ID is "+data.Details[0].medicaL_REIM_ID+"", 'success');
      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.showloader = false;
      }
    },
      error => console.log(error));
}

LocationChange(gtval) {

    this.LoadSections(gtval);
}

worklocations:any;secname:any;desig:any;offname:any;
LoadLocationTypes()
 {
 this.service.getData("GetWorkLocations").subscribe(data => {

   if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
     this.worklocations = data.Details;

   }

 },
   error => console.log(error));
}


sections:[];
LoadSections(diff) 
  {
    const req=new InputRequest();
    if(diff=="send")
    {
     this.sections=[];
     this.Designationlist=[];
     this.Offersli=[];
     this.sendApprovalform.controls.sdSectionName.setValue('');
     this.sendApprovalform.controls.sdDesigName.setValue('');
     this.sendApprovalform.controls.sdOffName.setValue('');
     req.INPUT_01=this.sendApprovalform.controls.sdWorkLocType.value;
    }
    else
    {
      this.sections=[];
      this.Designationlist=[];
      this.Offersli=[];
      this.EmployeeMedicalpreviewForm.controls.mdSectionName.setValue('');
      this.EmployeeMedicalpreviewForm.controls.mdDesigName.setValue('');
      this.EmployeeMedicalpreviewForm.controls.mdOffName.setValue('');
      req.INPUT_01=this.EmployeeMedicalpreviewForm.controls.mdWorkLocType.value;
     }
    this.service.postData(req, "Getregionsections").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.sections = data.Details;

      }

    },
      error => console.log(error));
  }

  Sumbitfun() 
  {
    if (this.EmployeeMedicalpreviewForm.controls.mdWorkLocType.value == "" || this.EmployeeMedicalpreviewForm.controls.mdWorkLocType.value == undefined || this.EmployeeMedicalpreviewForm.controls.mdWorkLocType.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Select Worklocation type", 'info');
      return false;

    }

    if (this.EmployeeMedicalpreviewForm.controls.mdSectionName.value == "" || this.EmployeeMedicalpreviewForm.controls.mdSectionName.value == undefined || this.EmployeeMedicalpreviewForm.controls.mdSectionName.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Select Section/Region", 'info');
      return false;

    }
    if (this.EmployeeMedicalpreviewForm.controls.mdDesigName.value == "" || this.EmployeeMedicalpreviewForm.controls.mdDesigName.value == undefined || this.EmployeeMedicalpreviewForm.controls.mdDesigName.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please select Designation", 'info');
      return false;

    }
    if (this.EmployeeMedicalpreviewForm.controls.mdOffName.value == "" || this.EmployeeMedicalpreviewForm.controls.mdOffName.value == undefined || this.EmployeeMedicalpreviewForm.controls.mdOffName.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Selectg Officer Name", 'info');
      return false;

    }
    this.apprModal.show()


  }


  get reg() { return this.EmployeeMedicalrequestForm.controls }





  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    this.LoadmedicalData();
  }
  VAL:any;
  LoadmedicalData() {
    this.tokens=[];
    if(this.radname=="1"){
      this.VAL="REQUEST";
    }
    if(this.radname=="0"){
      this.VAL="APPROVAL";
    }
    if(this.radname=="2"){
      this.VAL="DONE";
    }

    this.showloader = true;
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.logUsercode, "INPUT_02":  this.VAL,"TYPEID":'EMP_MEDICAL' }

    this.service.postData(obj, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.tokens = data.Details;
        this.gridApi.setRowData(this.tokens);
      }
      else {

        console.log(data.StatusMessage);
        this.tokens=[];
        this.gridApi.setRowData(this.tokens);

      }
    },
      error => console.log(error));
  }
  Taxclick() {
    this.EmployeepreviewrequestForm.reset();
    this.EmployeeMedicalrequestForm.reset();
    this.submitted = false;
    this.Getbankaccountdetails();
  this.edDtl=true;
  this.fdDtl=false;
    this.EmployeeMedicalrequestForm.controls.Familyrel.setValue('');
    this.EmployeeMedicalrequestForm.controls.PDistrict.setValue('');
    this.EmployeeMedicalrequestForm.controls.Hosname.setValue('');
    this.EmployeeMedicalrequestForm.controls.disease.setValue('');

  }

  hideTaxModal() 
  {
    this.progressbar = false;
    this.submitted = false;
  this.edDtl=true;
  this.fdDtl=false;
    this.reloadCurrentRoute();
    this.TaxPaymentModal.hide();
    this.EmployeeMedicalrequestForm.reset();

  }
  Backfun()
  {
    this.worklocations=[];
    this.Offersli=[];
    this.Designationlist=[];
    this.sections=[];
    this.EmployeeMedicalpreviewForm.controls.mdWorkLocType.setValue('');
    this.EmployeeMedicalpreviewForm.controls.mdDesigName.setValue('');
    this.EmployeeMedicalpreviewForm.controls.mdSectionName.setValue('');
    this.EmployeeMedicalpreviewForm.controls.mdOffName.setValue('');
    this.LoadLocationTypes();
    this.fdDtl=false;
    this.edDtl=true;
  }

  hidepreviewTaxModal() {

    this.submitted = false;
    //  this.EmployeeLoanrequestForm.reset();


    this.EmployeepreviewrequestForm.reset();
    this.mrPreviewModal.hide();
  }


  hidemesgModal() {


    this.apprModal.hide();
  }


  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }

  uploadFile(event) {
    this.seldocpath1 = "";
    this.seldoctype1 = "";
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

      this.seldoccat1 = filetype;
      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype1 = 'IMAGE';
      else
        this.seldoctype1 = 'PDF';

      if (filesize > 2615705) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        this.seldoctype1="";
        this.progressbar = false;
        return false;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype1 == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat1);
          const blobUrl = URL.createObjectURL(blob);
          this.seldocpath1 = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        }
        else {
          this.seldocpath1 = reader.result as string;
          this.preview = this.seldocpath1;
        }

      }
      reader.readAsDataURL(<File>event.target.files[0])

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', "MedicalReimbursementRequest");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldoctype1 = '';
            this.progressbar = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
          if (event.type === HttpEventType.UploadProgress)
            this.progress1 = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {
            this.message1 = 'Upload success.'
            this.uploadFinished(event.body);
            //this.uploadFinished(this.regsdoc.tostring());
            this.progressbar = true;
          }
        }
        });
    }
  }


  certificateuploadFile(event) {
    this.seldocpath2 = "";
    this.seldoctype2 = "";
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

      this.seldoccat2 = filetype;
      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype2 = 'IMAGE';
      else
        this.seldoctype2 = 'PDF';
      if (filesize > 2615705) {
        this.seldoctype2="";
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        this.progressbar = false;
        return false;
      }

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

      formData.append('file1', fileToUpload, fileToUpload.name);
      formData.append('pagename', "MedicalReimbursementRequest");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldoctype2 = '';
            this.progressbar = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
else{
          if (event.type === HttpEventType.UploadProgress)
            this.progress2 = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {

            this.message2 = 'Upload success.'
            this.ceruploadFinished(event.body);
            //this.uploadFinished(this.regsdoc.tostring());
            this.progressbar = true;
          }
        }
        });
    }
  }

  NONDRAWALuploadFile(event) {
    this.seldocpath3 = "";
    this.seldoctype3 = "";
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

      this.seldoccat3 = filetype;
      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype3 = 'IMAGE';
      else
        this.seldoctype3 = 'PDF';

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype3 == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat3);
          const blobUrl = URL.createObjectURL(blob);
          this.seldocpath3 = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        }
        else {
          this.seldocpath3 = reader.result as string;
          this.preview = this.seldocpath3;
        }

      }
      reader.readAsDataURL(<File>event.target.files[0])

      if (filesize > 2615705) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        this.progressbar = false;
        return false;
      }

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file3', fileToUpload, fileToUpload.name);
      formData.append('pagename', "MedicalReimbursementRequest");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          
          if (event.status == '500') {
            this.showloader = false;
            this.seldoctype3 = '';
            this.progressbar = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
    else
{
          if (event.type === HttpEventType.UploadProgress)
            this.progress3 = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {

            this.message3 = 'Upload success.'
            this.nondrawaluploadFinished(event.body);
            //this.uploadFinished(this.regsdoc.tostring());
            this.progressbar = true;
          }
        }
        });
    }
  }

  DECLARATIONuploadFile(event) {
    this.seldocpath4 = "";
    this.seldoctype4 = "";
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

      this.seldoccat4 = filetype;
      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype4 = 'IMAGE';
      else
        this.seldoctype4 = 'PDF';

      if (filesize > 2615705) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        this.progressbar = false;
        return false;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype4 == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat4);
          const blobUrl = URL.createObjectURL(blob);
          this.seldocpath4 = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        }
        else {
          this.seldocpath4 = reader.result as string;
          this.preview = this.seldocpath4;
        }

      }
      reader.readAsDataURL(<File>event.target.files[0])

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file4', fileToUpload, fileToUpload.name);
      formData.append('pagename', "MedicalReimbursementRequest");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          
          if (event.status == '500') {
            this.showloader = false;
            this.seldoctype4 = '';
            this.progressbar = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
else{
          if (event.type === HttpEventType.UploadProgress)
            this.progress4 = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {

            this.message4 = 'Upload success.'
            this.decuploadFinished(event.body);
            //this.uploadFinished(this.regsdoc.tostring());
            this.progressbar = true;
          }
        }
        });
    }
  }
  EMERGENCYuploadFile(event) {
    this.seldocpath5 = "";
    this.seldoctype5 = "";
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

      this.seldoccat5 = filetype;
      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype5 = 'IMAGE';
      else
        this.seldoctype5 = 'PDF';

      if (filesize > 2615705) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        this.progressbar = false;
        return false;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype5 == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat5);
          const blobUrl = URL.createObjectURL(blob);
          this.seldocpath5 = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        }
        else {
          this.seldocpath5 = reader.result as string;
          this.preview = this.seldocpath5;
        }

      }
      reader.readAsDataURL(<File>event.target.files[0])

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file5', fileToUpload, fileToUpload.name);
      formData.append('pagename', "MedicalReimbursementRequest");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldoctype5 = '';
            this.progressbar = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
else{
          if (event.type === HttpEventType.UploadProgress)
            this.progress5 = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {

            this.message5 = 'Upload success.'
            this.emeruploadFinished(event.body);
            //this.uploadFinished(this.regsdoc.tostring());
            this.progressbar = true;
          }
        }

        });
    }
  }
  ESSENTIALITYuploadFile(event) {
    this.seldocpath6 = "";
    this.seldoctype6 = "";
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

      this.seldoccat6 = filetype;
      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype6 = 'IMAGE';
      else
        this.seldoctype6 = 'PDF';

      if (filesize > 2615705) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        this.progressbar = false;
        return false;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype6 == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat6);
          const blobUrl = URL.createObjectURL(blob);
          this.seldocpath6 = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        }
        else {
          this.seldocpath6 = reader.result as string;
          this.preview = this.seldocpath6;
        }

      }
      reader.readAsDataURL(<File>event.target.files[0])

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file6', fileToUpload, fileToUpload.name);
      formData.append('pagename', "MedicalReimbursementRequest");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldoctype6 = '';
            this.progressbar = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
else{

          if (event.type === HttpEventType.UploadProgress)
            this.progress6 = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {

            this.message6 = 'Upload success.'
            this.essenuploadFinished(event.body);
            //this.uploadFinished(this.regsdoc.tostring());
            this.progressbar = true;
          }
        }
        });
    }
  }
  CHECKLISTuploadFile(event) {
    this.seldocpath7 = "";
    this.seldoctype7 = "";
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

      this.seldoccat7 = filetype;
      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype7 = 'IMAGE';
      else
        this.seldoctype7 = 'PDF';

      if (filesize > 2615705) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        this.progressbar = false;
        return false;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype7 == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat7);
          const blobUrl = URL.createObjectURL(blob);
          this.seldocpath7 = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        }
        else {
          this.seldocpath7 = reader.result as string;
          this.preview = this.seldocpath7;
        }

      }
      reader.readAsDataURL(<File>event.target.files[0])

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file7', fileToUpload, fileToUpload.name);
      formData.append('pagename', "MedicalReimbursementRequest");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldoctype7 = '';
            this.progressbar = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
else{
          if (event.type === HttpEventType.UploadProgress)
            this.progress7 = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {

            this.message7 = 'Upload success.'
            this.checkuploadFinished(event.body);
            //this.uploadFinished(this.regsdoc.tostring());
            this.progressbar = true;
          }
        }
        });
    }
  }








  public uploadFinished = (event) => {
    this.EmployeeMedicalrequestForm.controls.AppendixDocPath.setValue(event.fullPath);


  }


  public ceruploadFinished = (event) => {

    this.EmployeeMedicalrequestForm.controls.CERTIFICATEADocPath.setValue(event.fullPath);


  }



  public nondrawaluploadFinished = (event) => {
    this.EmployeeMedicalrequestForm.controls.NONDRAWALDocPath.setValue(event.fullPath);


  }


  public decuploadFinished = (event) => {
    this.EmployeeMedicalrequestForm.controls.DECLARATIONDocPath.setValue(event.fullPath);


  }


  public emeruploadFinished = (event) => {
    this.EmployeeMedicalrequestForm.controls.EMERGENCYDocPath.setValue(event.fullPath);

  }


  public essenuploadFinished = (event) => {

    this.EmployeeMedicalrequestForm.controls.ESSENTIALITYDocPath.setValue(event.fullPath);

  }


  public checkuploadFinished = (event) => {
    this.EmployeeMedicalrequestForm.controls.CHECKLISTDocPath.setValue(event.fullPath);


  }
  // this.EmployeeLoanrequestForm.controls.DocPath.setValue(event.fullPath);

  onSelectionChanged(event) {
    var rowCount = event.api.getSelectedNodes().length;
  }

  Docpriview(val) {

    // const blob = this.service.s_sd((val).split(',')[1], this.seldoccat);
    // const blobUrl = URL.createObjectURL(blob);
    // this.preview = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
    //this.preview = this.sanitizer.bypassSecurityTrustUrl(val);
    this.preview = val;
    this.previewModal.show();

  }
}
