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
  selector: 'app-litication-module',
  templateUrl: './litication-module.component.html',
  styleUrls: ['./litication-module.component.css']
})
export class LiticationModuleComponent implements OnInit {
name:any;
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
  progressbar1: boolean = false;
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
  @ViewChild('caseclosepreviewModal') caseclosepreviewModal: ModalDirective;
  @ViewChild('apprModal') apprModal: ModalDirective;
  @ViewChild('previewModal') public previewModal: ModalDirective;
  @ViewChild('previewModal1') public previewModal1: ModalDirective;
  @ViewChild('FilesList') public FilesList: ModalDirective;
  @ViewChild('viewpreviewModal1') public viewpreviewModal1: ModalDirective;
  @ViewChild('apprModal1') public apprModal1: ModalDirective;
  @ViewChild('LoanApprovalModal') public LoanApprovalModal: ModalDirective;
  @ViewChild('mrviewModal1') public mrviewModal1: ModalDirective;
  @ViewChild('casehearmodal') public casehearmodal: ModalDirective;
  @ViewChild('casecloseModal') public casecloseModal: ModalDirective;
  @ViewChild('caseupdateviewClick') public caseupdateviewClick: ModalDirective;
  columnDefs =
   [
    { headerName: '#',unSortIcon: false, maxWidth: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    { headerName: 'Request Id', maxWidth: 150, field: 'liT_ID', cellRenderer: 'actionrender' },
    { headerName: 'Case type', width: 200, field: 'casE_TYPE' },
    { headerName: 'Case Number', width: 200, field: 'casE_NO' },
    { headerName: 'Case Registration Date', width: 200, field: 'casE_ENTRY_DATE' },
    { headerName: 'Status', width: 200, field: 'statuS_TEXT' }
  ];
constructor(private formBuilder: FormBuilder,
    private service: CommonServices,
    private router: Router,
    private datef: CustomDateParserFormatter,
    private sanitizer: DomSanitizer, private digiservice: DigiServices) {
    if (!this.logUserrole || this.isPasswordChanged == "0") {

      this.router.navigate(['/Login']);
      return;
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
    let donehtml="";
    let updatehtml="";
    let closehtml="";
    let updateviewhtnl="";
      
       if (this.IsPerUpdate == "1")
       {
         debugger;
       updatehtml='<span class="dropdown-item text-center updateClick"><i class="fa fa-pencil-square-o" aria-hidden="true"></i> Update Case Details</span>';
       closehtml='<span class="dropdown-item text-center closeClick"><i class="fa fa-times" aria-hidden="true"></i> Case close</span>';
       updateviewhtnl= '<span class="dropdown-item text-center caseupdateviewClick"><i class="fa fa-eye"></i> Case View Details</span>';
       edithtml ='<span class="dropdown-item text-center ApproveClick"><img src="assets/app-assets/images/approve-reject.svg" width="20"> Proceed/Cancel</span>';
      }
     if (this.IsPerView == "1") {
      viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
      '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>';
       donehtml= '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>';
    }

    this.casehearingForm = this.formBuilder.group({
      //FamilyCount:['0'],
      familymembers: new FormArray([
        this.formBuilder.group({
          Advocatename: [null, Validators.required],
          herdate: [null, Validators.required],
          pofhear: [null, Validators.required],
          casebrief: [null,Validators.required],
          casestat:[null,Validators.required],
          hearngRemarks:[null,Validators.required],
          casebriefDocPath:[''],
          caseRegDoc:[null]
        })
      ])
    });

    this.components = {

      rowIdRenderer: function (params) {

        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {

        var eSpan3 = document.createElement('div');

        // if (params.data.geT_STATUS == "REQUEST")
        // {
       
          if (params.data.approveD_STATUS == "0"||params.data.approveD_STATUS == "1") 
          {
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +viewhtml+updatehtml+closehtml+updateviewhtnl+
              '</div>';
          }

      //   if (params.data.approveD_STATUS == "3") 
      //   {
      //     eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
      //     '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +viewhtml+updatehtml+closehtml+updateviewhtnl+
      //     '</div>';
      //   }

       if (params.data.approveD_STATUS == "5") 
        {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +viewhtml+updateviewhtnl+
          '</div>';
        }
      //   else{
      //     eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
      //     '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +viewhtml+
      //     '</div>';
      //   }
          
        //}
//         if (params.data.geT_STATUS == "APPROVAL")
//         {
       
//         if (params.data.approveD_STATUS == "0"||params.data.approveD_STATUS == "1") 
//         {
//           eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
//             '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +edithtml+viewhtml+
//             '</div>';
//         }
// }
       
//         if (params.data.geT_STATUS == "DONE")
//         {
//          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
//            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +donehtml+
//       '</div>';

//        }
        return eSpan3;
      },
    }
      this.LoadLocationTypes();
      this.getcourtnames();
      this.getcasetypes();
      this.getrespondenttypes();
      //this.Loadpayment();
  }
  casehearingForm: FormGroup;
  public familysubmi: boolean = false;
  get fam() { return this.casehearingForm.controls; }

  AddFalimy() {
    this.f.push(this.formBuilder.group({
      Advocatename: [null, Validators.required],
      herdate: [null, Validators.required],
      pofhear: [null, Validators.required],
      casebrief: [null,Validators.required],
      hearngRemarks:[null,Validators.required],
      casebriefDocPath:[''],
      caseRegDoc:[null],
      casestat:[null,Validators.required]
    }));
  }
  RemoveFalimy(index) 
  {
    this.f.removeAt(index);
  }

  

  get f() { return this.fam.familymembers as FormArray; }
  
  caseApprovalform = this.formBuilder.group(
    {
    Proceedcancel:[''],
    offremarks: [''],
   });
   
   casecloseform = this.formBuilder.group(
    {
      closeremarks:[''],
   });
   
  SubmitcaseDetails()
  {
   

    let hearingdatelist:string[]=[];
    let advocatelist:string[]=[];
    let pofherlist:string[]=[];
    let casebrieflist:string[]=[];
    let casestalist:string[]=[];
    let remarkslist:string[]=[];
    for(var i=0;i<this.f.length;i++)
    {
      if(!this.f.value[i].Advocatename)
      {
        Swal.fire('info', "please enter advocate name", 'info');
        this.showloader=false;
        return;
      }
      if(!this.datef.format(this.f.value[i].herdate))
      {
        Swal.fire('info', "please select hearing date", 'info');
        this.showloader=false;
        return;
      }
      if(!this.f.value[i].pofhear)
      {
        Swal.fire('info', "please enter purpose of hearing", 'info');
        this.showloader=false;
        return;
      }
      if(this.f.value[i].pofhear.indexOf(',')>-1)
      {
        this.f.value[i].pofhear.replace(' ');
      }
      if(!this.f.value[i].casebriefDocPath)
      {
        Swal.fire('info', "please upload case brief details document", 'info');
        this.showloader=false;
        return;
      }
      if(!this.f.value[i].casestat)
      {
        Swal.fire('info', "please enter case status", 'info');
        this.showloader=false;
        return;
      }
      if(!this.f.value[i].hearngRemarks){
        Swal.fire('info', "please enter remarks", 'info');
        this.showloader=false;
        return;
      }
      if(this.f.value[i].hearngRemarks.indexOf(',')>-1)
      {
        this.f.value[i].hearngRemarks.replace(' ');
      }
      advocatelist.push(this.f.value[i].Advocatename);
      hearingdatelist.push(this.datef.format(this.f.value[i].herdate));
      pofherlist.push(this.f.value[i].pofhear);
      casebrieflist.push(this.f.value[i].casebriefDocPath);
      casestalist.push(this.f.value[i].casestat);
      remarkslist.push(this.f.value[i].hearngRemarks);
    }
    
  this.showloader = true;
  const req = new InputRequest();  
  req.INPUT_01 =this.litid;
  req.INPUT_02 =hearingdatelist.join(',');
  req.INPUT_04=pofherlist.join(',');
  req.INPUT_03 =advocatelist.join(',');
  req.INPUT_05 =casebrieflist.join(',');
  req.INPUT_06 =casestalist.join(',');
  req.INPUT_07=remarkslist.join(',');
  req.USER_NAME=this.logUsercode;
  req.CALL_SOURCE = "WEB";
  this.service.postData(req, "Casehearingupdate").subscribe(data => {
    this.showloader = false;

    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.reloadCurrentRoute();
      Swal.fire('success', "Case hearing Details Submitted Successfully", 'success');
    }
    else {
      Swal.fire('warning', data.StatusMessage, 'warning');
      this.showloader = false;
    }
  },
    error => console.log(error));



  }

  caseclosesubmit()
  {
    if (this.casecloseform.controls.closeremarks.value == "" || this.casecloseform.controls.closeremarks.value == undefined || this.casecloseform.controls.closeremarks.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Remarks", 'info');
      return false;
    }  
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 =this.lntid;//rowsleted.tokeN_ID this.dep.TokenNo.value;
    req.INPUT_02=this.formdeptidL;
    req.INPUT_04 = this.casecloseform.controls.closeremarks.value; //Receipt Out
    req.USER_NAME=this.logUsercode;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "Casecloseinsert").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.reloadCurrentRoute();
        Swal.fire('success', "Details Submitted Successfully", 'success');
      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.showloader = false;
      }
    },
      error => console.log(error));
  }

  submit()
  {
     
    this.showloader = true;
if(this.caseApprovalform.controls.Proceedcancel.value=='1'){
  if (this.caseApprovalform.controls.Proceedcancel.value == "" || this.caseApprovalform.controls.Proceedcancel.value == undefined || this.caseApprovalform.controls.Proceedcancel.value == null) {
    this.showloader = false;
    Swal.fire('info', "Please Select Proceed/Cancel", 'info');
    return false;
  }
  if (this.caseApprovalform.controls.offremarks.value == "" || this.caseApprovalform.controls.offremarks.value == undefined || this.caseApprovalform.controls.offremarks.value == null) {
    this.showloader = false;
    Swal.fire('info', "Please Enter Reamrks", 'info');
    return false;
  }

  this.showloader = true;
  const req = new InputRequest();  
  req.INPUT_01 =this.litid;//rowsleted.tokeN_ID this.dep.TokenNo.value;
  req.INPUT_04 = this.caseApprovalform.controls.offremarks.value; //Receipt Out
  req.INPUT_05 = this.Worklocttype;
  if(this.Worklocttype="Head Office")
  {
    req.INPUT_07 =this.SecCode;
  }
  else
  {
    req.INPUT_07=this.workLocationCode;
  }
  req.USER_NAME=this.logUsercode;
  req.CALL_SOURCE = "WEB";
  this.service.postData(req, "Caseproceedinsert").subscribe(data => {
    this.showloader = false;

    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.reloadCurrentRoute();
      Swal.fire('success', "Details Submitted Successfully", 'success');
    }
    else {
      Swal.fire('warning', data.StatusMessage, 'warning');
      this.showloader = false;
    }
  },
    error => console.log(error));
}
if(this.caseApprovalform.controls.Proceedcancel.value=='0'){
  if (this.caseApprovalform.controls.Proceedcancel.value == "" || this.caseApprovalform.controls.Proceedcancel.value == undefined || this.caseApprovalform.controls.Proceedcancel.value == null) {
    this.showloader = false;
    Swal.fire('info', "Please Select Proceed/Cancel", 'info');
    return false;
  }
  if (this.caseApprovalform.controls.offremarks.value == "" || this.caseApprovalform.controls.offremarks.value == undefined || this.caseApprovalform.controls.offremarks.value == null) {
    this.showloader = false;
    Swal.fire('info', "Please Enter Reamrks", 'info');
    return false;
  }
  this.showloader = true;
  const req = new InputRequest();  
  req.INPUT_01 =this.litid;
  req.INPUT_04 = this.caseApprovalform.controls.offremarks.value;
  req.INPUT_05 = this.Worklocttype;
  if(this.Worklocttype="Head Office")
  {
    req.INPUT_07 =this.SecCode;
  }
  else
  {
    req.INPUT_07=this.workLocationCode;
  }

  req.USER_NAME=this.logUsercode;
  req.CALL_SOURCE = "WEB";
  this.service.postData(req, "casecancelinsert").subscribe(data => {
    this.showloader = false;

    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.reloadCurrentRoute();
      Swal.fire('success', "Details Submitted Successfully", 'success');
    }
    else {
      Swal.fire('warning', data.StatusMessage, 'warning');
      this.showloader = false;
    }
  },
    error => console.log(error));


} 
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






  dataclicked(params) {
    //buttonRenderer
    if (params.colDef.cellRenderer == "actionrender") 
    {
      if (params.event.target.classList.value == "dropdown-item text-center ApproveClick" || params.event.target.classList.value == "fa fa-close") {
        this.makeCellClicked(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center updateClick") {
        this.updateCellClicked(params);
      }
      

      if (params.event.target.classList.value == "dropdown-item text-center historyClick" || params.event.target.classList.value == "fa fa-history") {
        this.HistoryEmployee(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-history") {
        this.viewclicked(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center caseupdateviewClick") {
        this.updateviewclicked(params);
      }
      
      
      
      
      if (params.event.target.classList.value == "dropdown-item text-center payclick" || params.event.target.classList.value == "fa fa-history") {
        this.paycellClicked1(params);
      }

      if (params.event.target.classList.value == "dropdown-item text-center SendClicked" || params.event.target.classList.value == "fa fa-history") {
        this.sendclicked(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center closeClick" || params.event.target.classList.value == "fa fa-history") {
        this.cancelclicked(params);
      }

      
     }
    
  }

  canreq:any;cansecname:any;candesig:any;canoffname:any;canfromworkloc:any;
 
  updateCellClicked(event)
  {
    this.litid=event.node.data.liT_ID;
    this.casehearmodal.show();
  }
  lntid:any;formdeptidL:any;
  cancelclicked(event)
  {

this.lntid=event.node.data.liT_ID;
this.formdeptidL=event.node.data.froM_DEPT_ID;
    this.casecloseModal.show();

  }

  viewCloseEditModal(){
    this.viewpreviewModal1.hide();
  }

  type:any;lntreqid:any;
  HistoryEmployee(row): void 
  {
    this.type = "history";
    this.showloader = true;
    const data = row.data;
    const req = new InputRequest();  
    this.lntreqid = data.liT_ID;
    this.showloader = true;
    req.DIRECTION_ID='4';
    req.TYPEID = "107";
    req.INPUT_01 = this.lntreqid;
    this.service.postData(req, "SR_GETALLLOCATIONS").subscribe(data => {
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
casetpe:any;caseno:any;caseyer:any;petname:any;petadres:any;cottype:any;cseregdate:any;remak:any;
cntaffdt:any;ptadvc:any;wpno:any;category:any;
  viewclicked(event)
  {
    this.rowseledted = {};
    this.rowseledted = event.data;
    this.casetpe = event.node.data.casE_TYPE;
    this.caseno = event.node.data.casE_NO;
    this.caseyer = event.node.data.casE_YEAR;
    this.petname = event.node.data.pitioneR_NAME;
    this.petadres = event.node.data.pitioneR_ADRRESS;
    this.cottype = event.node.data.courT_TYPE;
    this.cseregdate = event.node.data.casE_ENTRY_DATE;
    this.remak=event.node.data.remarks;
    this.cntaffdt=event.node.data.counteR_AFFIDIVIT1;
    this.ptadvc=event.node.data.petitioN_ADVOCATE;
    this.wpno=event.node.data.wriT_PETITION_NO;
    this.category=event.node.data.category;

    this.MedicalPreviewform.controls.certificate1.setValue(event.node.data.filE_UPLOAD);
    this.previewModal1.show();
  }

  viewcaseupdatelist:any;
  updateviewclicked(event)
  {
    this.showloader = true;
    const req = new InputRequest();  
    this.showloader = true;
    req.DIRECTION_ID="4";
    req.TYPEID = "106";
    req.INPUT_01 =event.data.liT_ID;
    this.service.postData(req, "SR_GETALLLOCATIONS").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.caseclosepreviewModal.show();
        this.viewcaseupdatelist = data.Details;
      }
      else {
        this.viewcaseupdatelist = [];
        this.caseclosepreviewModal.hide();
        this.showloader = false;
        Swal.fire("info", "No Data Found", "info");
      
        return false;
      }
    },
      error => console.log(error));
  }
  CloseEditModal12()
  {
    this.MedicalPreviewform.reset();
    this.previewModal1.hide();
  }
  caseCloseModal(){
    
    this.caseclosepreviewModal.hide();
  }
  ClosehearModal(){
  this.reloadCurrentRoute();
    //this.casehearmodal.hide();
  }
  EmployeeMedicalrequestForm = this.formBuilder.group({
    Countaffdvt:[''],
    Casetpe:[''],
    Caseno:[''],
    Caseyear:[''],
    Ptitonername:[''],
    Courttpe:[''],
    PROCEDING_DATE:[''],
    litigateRemarks:[''],
    petitionaddresss:[''],
    resptype:[''],
    PtitonerADVC:[''],
    writpetno:[''],
    Categoryno:[''],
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
else{
  this.Offersli = []; 
  this.EmployeeMedicalrequestForm.controls.mdOffName.setValue('');
  this.showloader = true;
  req.TYPEID = "DD_DESIGNATION";
  req.INPUT_01 = this.EmployeeMedicalrequestForm.controls.mdDesigName.value;
  req.INPUT_02=this.EmployeeMedicalrequestForm.controls.mdSectionName.value;
  req.INPUT_03=this.EmployeeMedicalrequestForm.controls.mdWorkLocType.value;
  req.USER_NAME = this.logUsercode;
}


  this.service.postData(req, "GetFamilynames").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.Offersli = data.Details;
    }
    else {
      this.showloader = false;
      Swal.fire("info", "No Data Found", "info");
      this.Offersli = null;
    }
  },
    error => console.log(error));
  }

encryptdata:any;
Loadpayment() {
  this.service.getData("testpayment").subscribe(data => {

    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.districts = data.Details;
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

  

  loc:boolean=true;submitbutton1:boolean=true;


  LocationChange1() {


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
         // this.seldocpath = '';
         // this.progressbar = false;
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
  certificate7:['']
 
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
  this.loadofficers1();
}


sectionchange1() {
  this.Designationlist = [];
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
submitbutton:boolean=false;
  approverejectfun1(apprejval) 
   {
    if (apprejval == "1") {
      this.sections = [];
      this.Designationlist = [];
      this.MedicalPreviewform.controls.medSectionName.setValue('');
      this.MedicalPreviewform.controls.medDesigName.setValue('');
      this.MedicalPreviewform.controls.demOffName.setValue('');
      this.LoadSections1();
      this.loc = true;
      //this.submitbutton1=true;
    }
    if (apprejval == "0") {

      this.sections = [];
      this.Designationlist = [];
      this.MedicalPreviewform.controls.medSectionName.setValue('');
      this.MedicalPreviewform.controls.medDesigName.setValue('');
      this.MedicalPreviewform.controls.demOffName.setValue('');
      //this.LoadSections();
      this.loc = false;
      this.submitbutton1=false;
    }
} 
empcode: any; emptype: any; emprelation; familymemname: any; distname: any; disname: any; treatamount: any; treattype: any; fromdept: any;
empname:any;uploadedby:any;deptstatus:any;sact:any;
  medicaid:any;sctamount:any;
  litid:any;
  makeCellClicked(event) {
    this.litid=event.node.data.liT_ID;
    this.LoanApprovalModal.show();
    }
    cancelmesgModal(){
this.cancelapprModal.hide();
    }
    Cancelreqclick(){
this.cancelapprModal.hide();
    }

certificates1() {
    this.base64sstringpath = "";
      this.base64sstringpath = this.MedicalPreviewform.controls.certificate1.value;
    this.decryptFile(this.base64sstringpath);
  }

  casebriefclick(document) {
    this.base64sstringpath = "";
      this.base64sstringpath = document;
    this.decryptFile(this.base64sstringpath);
  }

empaddarray:any;

hidehistorymasterModal1()
{
  this.historyempModal.hide();
}

hidemesgModal1(){

}

hidepreviewTaxModalview(){

}

CloseEditModal()
{
this.casecloseModal.hide();
this.casecloseform.reset();
}
ClosesendEditModal()
{
  this.sendApprovalform.reset();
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
  req.INPUT_01 = this.EmployeeMedicalrequestForm.controls.mdWorkLocType.value;
  req.INPUT_02 = this.EmployeeMedicalrequestForm.controls.mdSectionName.value;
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
      this.EmployeeMedicalrequestForm.controls.mdDesigName.setValue('');
      this.EmployeeMedicalrequestForm.controls.mdOffName.setValue('');
      this.getdesignations(secval);
     
    }
    else
    {
      this.Designationlist = [];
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
    sdoffremarks:['']
  });

  // Hospitalload() {

  //   this.hospitaltypes = [];

  //   this.GetHospitalstypes();

  // }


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


  familyname: any;
  COURTlist:any;
  getcourtnames() {
    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID='6';
    req.TYPEID = "COURT_MASTER_DD";
    req.INPUT_01='COURT_TYPE';
    this.service.postData(req, "GetlitigationmasterDetails").subscribe(data => {
      this.showloader = false;
      debugger;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.COURTlist = data.Details;

      }
      else {
        this.showloader = false;
        Swal.fire("info", "No data found for court type", "info");
      }
    },
      error => console.log(error));


  }
  caselist:any;SECTIONLISTT:any;
  getcasetypes() {
    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID='6';
    req.TYPEID = "COURT_MASTER_DD";
    req.INPUT_01='CASE_TYPE';
    this.service.postData(req, "GetlitigationmasterDetails").subscribe(data => {
      this.showloader = false;
      debugger;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.caselist = data.Details;

      }
      else {
        this.showloader = false;
        Swal.fire("info", "No data found", "info");
      }
    },
      error => console.log(error));


  }

  getrespondenttypes() {
    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID='6';
    req.TYPEID = "SECTION";
    this.service.postData(req, "GetlitigationmasterDetails").subscribe(data => {
      this.showloader = false;
      debugger;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.SECTIONLISTT = data.Details;

      }
      else {
        this.showloader = false;
        Swal.fire("info", "No data found for case type", "info");
      }
    },
      error => console.log(error));


  }

  Familyrelationchange() {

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
      this.LoadlitigationData();
    }
    if (val == '2') {
      this.radname = "2";
      this.LoadlitigationData();
      //   this.Loaddonedata();
      // //  this.router.navigate(['/ImprestApproval']);
    }
    if (val == '0') {
      this.radname = "0";
      this.LoadlitigationData();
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



  Litsubmit() {
    this.showloader = true;

    if (this.EmployeeMedicalrequestForm.controls.Casetpe.value == "" || this.EmployeeMedicalrequestForm.controls.Casetpe.value == undefined || this.EmployeeMedicalrequestForm.controls.Casetpe.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Select Case type", 'info');
      return false;
    }
    if (this.EmployeeMedicalrequestForm.controls.Caseno.value == "" || this.EmployeeMedicalrequestForm.controls.Caseno.value == undefined || this.EmployeeMedicalrequestForm.controls.Caseno.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Case number", 'info');
      return false;
    }
  if (this.EmployeeMedicalrequestForm.controls.Caseyear.value == "" || this.EmployeeMedicalrequestForm.controls.Caseyear.value == undefined || this.EmployeeMedicalrequestForm.controls.Caseyear.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please enter Case Year", 'info');
      return false;
    }
    if (this.EmployeeMedicalrequestForm.controls.Caseyear.value.length<4) {
      this.showloader = false;
      Swal.fire('info', "Please enter valid Year", 'info');
      return false;
    }

    if (this.EmployeeMedicalrequestForm.controls.Ptitonername.value == "" || this.EmployeeMedicalrequestForm.controls.Ptitonername.value == undefined || this.EmployeeMedicalrequestForm.controls.Ptitonername.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please enter petitioner name", 'info');
      return false;

    }
   if (this.EmployeeMedicalrequestForm.controls.petitionaddresss.value == "" || this.EmployeeMedicalrequestForm.controls.petitionaddresss.value == undefined || this.EmployeeMedicalrequestForm.controls.petitionaddresss.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Petitioner Address", 'info');
      return false;
    }
    if (this.EmployeeMedicalrequestForm.controls.resptype.value == "" || this.EmployeeMedicalrequestForm.controls.resptype.value == undefined || this.EmployeeMedicalrequestForm.controls.resptype.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please select Respondent", 'info');
      return false;
    }
    
    if (this.EmployeeMedicalrequestForm.controls.Courttpe.value == "" || this.EmployeeMedicalrequestForm.controls.Courttpe.value == undefined || this.EmployeeMedicalrequestForm.controls.Courttpe.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Select court type", 'info');
      return false;
    }
    if (this.datef.format(this.EmployeeMedicalrequestForm.controls.PROCEDING_DATE.value) == "" ||this.datef.format(this.EmployeeMedicalrequestForm.controls.PROCEDING_DATE.value) == undefined ||this.datef.format( this.EmployeeMedicalrequestForm.controls.PROCEDING_DATE.value) == null) {
      this.showloader = false;
      Swal.fire('info', "Please Select Case Registration Date", 'info');
      return false;
    }

    if (!this.EmployeeMedicalrequestForm.controls.Countaffdvt.value) {
      this.showloader = false;
      Swal.fire('info', "Please select Yes/No", 'info');
      return false;
    }

    if (this.EmployeeMedicalrequestForm.controls.LoanRemarks.value == "" ||this.EmployeeMedicalrequestForm.controls.LoanRemarks.value == undefined ||this.EmployeeMedicalrequestForm.controls.LoanRemarks.value == null) {
      this.showloader = false;
      Swal.fire('info', "Please Enter Remarks", 'info');
      return false;
    }
    // if (this.EmployeeMedicalrequestForm.controls.mdWorkLocType.value == "" || this.EmployeeMedicalrequestForm.controls.mdWorkLocType.value == undefined || this.EmployeeMedicalrequestForm.controls.mdWorkLocType.value == null) {
    //   this.showloader = false;
    //   Swal.fire('info', "Please Select  Worklocation type", 'info');
    //   return false;
    // }
    // if (this.EmployeeMedicalrequestForm.controls.mdSectionName.value == "" || this.EmployeeMedicalrequestForm.controls.mdSectionName.value == undefined || this.EmployeeMedicalrequestForm.controls.mdSectionName.value == null) {
    //   this.showloader = false;
    //   Swal.fire('info', "Please Select Section/Region", 'info');
    //   return false;

    // }
    // if (this.EmployeeMedicalrequestForm.controls.mdDesigName.value == "" || this.EmployeeMedicalrequestForm.controls.mdDesigName.value == undefined || this.EmployeeMedicalrequestForm.controls.mdDesigName.value == null) {
    //   this.showloader = false;
    //   Swal.fire('info', "Please select Designation", 'info');
    //   return false;

    // }
    // if (this.EmployeeMedicalrequestForm.controls.mdOffName.value == "" || this.EmployeeMedicalrequestForm.controls.mdOffName.value == undefined || this.EmployeeMedicalrequestForm.controls.mdOffName.value == null) {
    //   this.showloader = false;
    //   Swal.fire('info', "Please Select Officer Name", 'info');
    //   return false;

    // }
    if (!this.EmployeeMedicalrequestForm.controls.AppendixDocPath.value) {
      this.showloader = false;
      Swal.fire('info', "Please Upload Document", 'info');
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.EmployeeMedicalrequestForm.controls.Casetpe.value;//rowsleted.tokeN_ID this.dep.TokenNo.value;
    req.INPUT_02 = this.EmployeeMedicalrequestForm.controls.Caseno.value;
    req.INPUT_03 =this.datef.format(this.EmployeeMedicalrequestForm.controls.Caseyear.value);
    req.INPUT_04 = this.EmployeeMedicalrequestForm.controls.Ptitonername.value; //Receipt Out
    req.INPUT_05 = this.EmployeeMedicalrequestForm.controls.petitionaddresss.value;
    req.INPUT_06 = this.EmployeeMedicalrequestForm.controls.Courttpe.value;
    req.INPUT_07 =this.datef.format(this.EmployeeMedicalrequestForm.controls.PROCEDING_DATE.value);
    req.INPUT_08=this.Worklocttype;
    // if(this.Worklocttype="Head Office")
    // {
    //   req.INPUT_09 =this.SecCode;
    // }
    // else
    // {
    //   req.INPUT_09=this.workLocationCode;
    // }
    req.INPUT_10=this.logUsercode;
   // req.INPUT_13=this.EmployeeMedicalrequestForm.controls.mdWorkLocType.value;
    //req.INPUT_14=this.EmployeeMedicalrequestForm.controls.mdSectionName.value;
    //req.INPUT_15=this.EmployeeMedicalrequestForm.controls.mdOffName.value;
    //req.INPUT_17=this.EmployeeMedicalrequestForm.controls.mdDesigName.value;
    req.INPUT_18=this.EmployeeMedicalrequestForm.controls.LoanRemarks.value;
    req.INPUT_19= this.EmployeeMedicalrequestForm.controls.AppendixDocPath.value;
    req.INPUT_21=this.EmployeeMedicalrequestForm.controls.resptype.value;
    req.INPUT_22=this.EmployeeMedicalrequestForm.controls.Countaffdvt.value;
  
    req.INPUT_23= this.EmployeeMedicalrequestForm.controls.writpetno.value;
    req.INPUT_24=this.EmployeeMedicalrequestForm.controls.PtitonerADVC.value;
    req.INPUT_25=this.EmployeeMedicalrequestForm.controls.Categoryno.value;
    
    
    req.USER_NAME=this.logUsercode;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "LitigationSubmission").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        //this.LoadloanData();
        this.reloadCurrentRoute();
        // this.TaxPaymentForm.reset();
        // this.TaxPaymentModal.hide();
        Swal.fire('success', "Request Forwarded to "+data.Details[0].officeR_NAME+" and your ID is "+data.Details[0].lT_ID+"", 'success');

      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.showloader = false;
      }
    },
      error => console.log(error));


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

    this.reloadCurrentRoute();
  }

  hidepushbackmodal(){
    this.apprModal1.hide();
  }

 

LocationChange(gtval) {
  this.sections=[];
  this.Designationlist=[];
  this.Offersli=[];
  this.EmployeeMedicalrequestForm.controls.mdSectionName.setValue('');
  this.EmployeeMedicalrequestForm.controls.mdDesigName.setValue('');
  this.EmployeeMedicalrequestForm.controls.mdOffName.setValue('');
    this.LoadSections(gtval);
}

worklocations:any;secname:any;desig:any;offname:any;
LoadLocationTypes() {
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
      
      req.INPUT_01=this.sendApprovalform.controls.sdWorkLocType.value;
    }
    else{
      
      this.sections=[];
      
      req.INPUT_01=this.EmployeeMedicalrequestForm.controls.mdWorkLocType.value;
     
    }
    this.service.postData(req, "Getregionsections").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.sections = data.Details;

      }

    },
      error => console.log(error));
  }

  Sumbitfun() {

    this.apprModal.show()


  }


  get reg() { return this.EmployeeMedicalrequestForm.controls }





  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    this.LoadlitigationData();
  }
  VAL:any;
  LoadlitigationData() {
    this.tokens=[];
    // if(this.radname=="1"){
    //   this.VAL="REQUEST";
    // }
    // if(this.radname=="0"){
    //   this.VAL="APPROVAL";
    // }
    // if(this.radname=="2"){
    //   this.VAL="DONE";
    // }
     this.VAL="REQUEST";
    this.showloader = true;
    let obj: any = {"DIRECTION_ID":"104","TYPEID":"PETITIONER_GET","INPUT_01": this.logUsercode,"INPUT_02":this.VAL}
    debugger;
    this.service.postData(obj, "GetlitigationDetails").subscribe(data => {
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
    this.TaxPaymentModal.show();
  }

  hideTaxModal() {
    this.progressbar = false;
    this.submitted = false;
    //  this.EmployeeLoanrequestForm.reset();
    this.reloadCurrentRoute();
    this.TaxPaymentModal.hide();
    this.EmployeeMedicalrequestForm.reset();

  }

  hidepreviewTaxModal() {

    this.submitted = false;
    //  this.EmployeeLoanrequestForm.reset();


   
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
      formData.append('pagename', "litigationmanagementmoduleRequest");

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
            this.message1 = 'Upload success.'
            this.uploadFinished(event.body);
            //this.uploadFinished(this.regsdoc.tostring());
            this.progressbar = true;
          }
        }

        });
    }
  }


  uploadvcasebriefFile(event,index) {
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
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        this.progressbar1 = false;
        return false;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype1 == "PDF") {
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
      formData.append('pagename', "litigationmanagementmodulevcasebrief");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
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
            this.progress12 = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {
            this.message12 = 'Upload success.'
            this.uploadcasebrief(event.body,index);
            //this.uploadFinished(this.regsdoc.tostring());
            this.progressbar = true;
            Swal.fire('success','Uploaded Successfully','success');
          }
        }

        });
    }
  }


  








  public uploadFinished = (event) => {
    this.EmployeeMedicalrequestForm.controls.AppendixDocPath.setValue(event.fullPath);


  }

  public uploadcasebrief = (event,ind) => {
    this.f.controls[ind].patchValue({
      casebriefDocPath:event.fullPath
    })
    //this.f.controls.AppendixDocPath.setValue(event.fullPath);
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


  ngOnInit(): void {
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
  }

}
