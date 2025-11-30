import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpEventType } from '@angular/common/http';
import { AgGridAngular } from 'ag-grid-angular';
import { DSAPPButtonRendererComponent } from 'src/app/custome-directives/DSAPPbutton-renderer.component';
import { DomSanitizer } from '@angular/platform-browser';
import { DigiServices } from 'src/app/Services/Digilocker.services';

@Component({
  selector: 'app-imprest-approval',
  templateUrl: './imprest-approval.component.html',
  styleUrls: ['./imprest-approval.component.css']
})
export class ImprestApprovalComponent implements OnInit 
{

  logUsercode: string = sessionStorage.getItem("logUserCode");
  loguserrole: string = sessionStorage.getItem("logUserrole");
  ispwdchanged: string = sessionStorage.getItem("logUserisChnagePassword");
  Worklocname: string = sessionStorage.getItem("logUserworkLocationName");
  workLocationCode: string = sessionStorage.getItem("logUserworkLocationCode");
  radname="";
  SecCode: string = sessionStorage.getItem("logUserSectionID");
  Secname: string = sessionStorage.getItem("logUserSectionName");

  Worklocttype: string = sessionStorage.getItem("logUserworkLocationtype");

  @ViewChild('ReasonModal') public ReasonModal: ModalDirective;
  @ViewChild('viewModal1') public viewModal1: ModalDirective;
  @ViewChild('DsApprovalModal1') public DsApprovalModal1: ModalDirective;
  @ViewChild('historyempModal1') public historyempModal1: ModalDirective;
  @ViewChild('mrPreviewModal1') public mrPreviewModal1: ModalDirective;
  @ViewChild('DetailList') public DetailList: ModalDirective;
  @ViewChild('FilesList1') public FilesList1: ModalDirective;
  @ViewChild('apprModal1') public apprModal1: ModalDirective;
  
  public rowseledted: object;
  sections: any;
  Designationlist: any;
  public defaultColDef;

  SectionID: any;
  code: any;
  Accesstoken: any;
  FilesDD: any;
  Docpath: any;
  Authstatus: any;
  UploadFilesDD1: any;
  IssuedDocView: boolean = true;
  IssuedDocView1: boolean = true;
  viewbtnname: any;
  uri: any;
  DigiDetails: any[];
  showDocpath: any;
  hrefdata: any;
  Details: any;
  name: any;
  dob: any;
  gender: any;

  columnDefs1 = [
    { headerName: '#',unSortIcon: false, width:70, cellRenderer: 'rowIdRenderer', floatingFilter: false, },

    // {
    //   headerName: 'Request Id', width: 200, field: 'form_id', onCellClicked: this.makeCellClicked.bind(this),
    //   cellRenderer: function (params) {
    //     return '<u style="color:blue">' + params.value + '</u>';
    //   },
    // },

    { headerName: 'Request Id', maxWidth: 150, field: 'reQ_ID', cellRenderer: 'actionrender' },
  

    { headerName: 'WareHouse Name', width: 200, field: 'warehousE_NAME' },
    { headerName: 'From Section', width: 200, field: 'department' },
    { headerName: 'Requested Date', width: 200, field: 'requesT_DATE' },
    { headerName: 'Payment Status', width: 200, field: 'paymenT_STATUS_TEXT' },
    { headerName: 'Request/Payment', width: 200, field: 'requesT_PAYMENT' },
    

    {
      headerName: 'History', field: 'approvE_STATUS', cellRenderer: 'buttonRenderer', width:200,
    }
  ];

  frameworkComponents1: any;
  public components1;
  gridApi1: any;
  submitbutton1: boolean = false;
  gridColumnApi1: any;
  loadimpresList: any[];
  showloader: boolean = false;
  Formaddarray: any[];
  progressbar1: boolean = false;
  message1: string = "";
  progress1: number = 0;
  submittedrsn: boolean = false;
  cancelrcd: any;
  Image: any;
  Document: any;
  forwardeddivs1: boolean = true;
 constructor(private router: Router, private service: CommonServices, private fb: FormBuilder,
    private sanitizer: DomSanitizer,
    private digiservice: DigiServices) { 
  if (!this.loguserrole || this.ispwdchanged == '0') {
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
        floatingFilter: true,
        resizable: true,
        suppressMenu: true,
        floatingFilterComponentParams: {
          suppressFilterButton: true,
          color: 'green',
        },
      };
  
      this.frameworkComponents1 = {
        buttonRenderer: DSAPPButtonRendererComponent,
      }
      this.components1 = {
        rowIdRenderer: function (params) {
          return '' + (params.rowIndex + 1);
        },
  
        actionrender: function (params) 
        {
            var eSpan3 = document.createElement('div');


            if (params.data.requesT_PAYMENT == "Request") 
            {
              
          if (params.data.status == "0") 
          {
            // if (params.data.department == ""||params.data.department == null) 
            // {
            //   eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            //   '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
            //   '<span class="dropdown-item text-center ApproveClick"><i class="fa fa-eye"></i>Approve/Reject</span>' +
            //   '<span class="dropdown-item text-center viewClick"><i class="fa fa-eye"></i> View</span>' +
            //   '<span class="dropdown-item text-center PreviewClick"><i class="fa fa-eye"></i> Preview</span>'+
             
            //   '</div>';
            // }
            //else{
              if(params.data.reversE_STATUS=="1")
              {
                eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
                '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
                '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' 
                // '<span class="dropdown-item text-center PreviewClick"><i class="fa fa-eye"></i> Preview</span>' +
                '</div>';
              }
           else{
                eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
              '<span class="dropdown-item text-center ApproveClick"><i class="fa fa-eye"></i>Approve/Reject</span>' +
              '<span class="dropdown-item text-center viewClick"><i class="fa fa-eye"></i> View</span>' +
              '<span class="dropdown-item text-center PreviewClick"><i class="fa fa-eye"></i> Preview</span>'+
              '<span class="dropdown-item text-center PUSHBACKClick"><i class="fa fa-eye"></i> Pushback</span>'+
              '</div>';
            //}
          }
        }
          if (params.data.status == "1") {
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
              '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
              '<span class="dropdown-item text-center PreviewClick"><i class="fa fa-eye"></i> Preview</span>' +
              '</div>';
          }
          if (params.data.status == "2") {
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
              '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
              '<span class="dropdown-item text-center PreviewClick"><i class="fa fa-eye"></i> Preview</span>' +
              '</div>';
          }
          if (params.data.status == "3") 
          {
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
              '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
              '<span class="dropdown-item text-center" payclick><i class="fa fa-money"></i> Pay</span>' +
              '<span class="dropdown-item text-center PreviewClick"><i class="fa fa-eye"></i> Preview</span>' 
              '</div>';
          }
          if (params.data.status == "5") 
          {
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
              '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
              
              '</div>';
               }
        }
        else
        {
          if (params.data.receipT_STATUS == "0"||params.data.receipT_STATUS == null) 
          {
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
              '<span class="dropdown-item text-center "><i class="fa fa-eye"></i> Generate Receipt</span>' 
              '</div>';
          }
          else 
          {
            eSpan3.innerHTML = '<u aria-expanded="false">' + params.value + '</u>' 
          }
        } 
          return eSpan3;
        },
      };
      this.LoadLocationTypes();
    }

  ngOnInit(): void
   {
    this.LoadimprestList();
    //this.LoadSections();
  }


  reqapp(val){
    if(val=='1')
    {
    
      //this.router.navigate(['/PropertyWaterTaxPayment']);
      window.location.href = this.service.sidemenuurl + '/PropertyWaterTaxPayment';
    }
    else{
      //this.router.navigate(['/ImprestApproval']);
      window.location.href = this.service.sidemenuurl + '/ImprestApproval';
    }
    }
  Backclick()
  {
    //this.router.navigate(['/PropertyWaterTaxPayment']);
    window.location.href = this.service.sidemenuurl + '/PropertyWaterTaxPayment';
  }
  BindData1(params) 
  {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;
    params.api.setRowData(this.loadimpresList);
  }
  hidemesgModal()
  {
this.apprModal1.hide();
  }
  sec:any;desg:any;offnme:any;whd:any;req:any;loctype:any;locname:any;officernme:any;
  pushbackClicked1(event)
  {

this.sec=event.data.section;
this.whd=event.data.warehousE_ID;
this.req=event.data.reQ_ID;
this.desg=event.data.officeR_DESIGNATION;
this.offnme=event.data.officeR_CODE;
this.loctype=event.data.froM_DEPT_ID;
this.locname=event.data.froM_DEPT_TYPE;
this.officernme=event.data.officeR_NAME
this.apprModal1.show();
  }
  

  OKclick()
  {
    const req = new InputRequest();  
    this.showloader = true;
    req.TYPEID = "105";
    req.INPUT_01=this.whd;
    //req.INPUT_03=this.sec;
    req.INPUT_02 =this.req;
    req.INPUT_04 = this.DeadstockApprovalform.controls.dsoffremarks.value;
    req.INPUT_05 = this.offnme;
    req.INPUT_06 = this.desg;
    req.INPUT_08 =this.Worklocttype;
    req.INPUT_03=this.loctype;
    req.INPUT_10=this.locname;
    req.USER_NAME = this.logUsercode; 
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "SaveimprestpushbackDetails").subscribe(data => {
      this.empaddarray = data;
      if (this.empaddarray.StatusCode == "100") 
      {
        Swal.fire("success", "Record was pushback to " + this.officernme, "success");
        this.DsApprovalModal1.hide();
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
Cancelclick()
{
  this.reloadCurrentRoute();
}
  DeadstockpreviewForm = this.fb.group({
    photo: [''],
    document: [''],
    SactAmnt: [''],
    ApprovalRegDoc: [''],
    ApprovalDocpath: [''],
    reid:[""]

  })

  base64sstringpath: any;

  certificates1(val) {

      this.base64sstringpath = this.DeadstockpreviewForm.controls.document.value;
      this.decryptFile(this.base64sstringpath);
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
            var newTab = window.open();
             newTab.document.body.innerHTML ='<img src='+data.docBase64+' width="100%" height="100%">'; 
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
  reqid: any; Sactamt: any; Uploadby: any; bankname: any; bankbranch: any; whname: any; Itemtype: any; noofunits: any; amount: any; ttamount: any; remarks: any; bankholname: any; accno: any; ifsc: any;
  hidepreviewTaxModal() {
    this.imagelis = [];
    this.mrPreviewModal1.hide();
  }
  approvalstatus: any;empaddarray:any;
  SubmitApprovalDetails1() 
  {
    if (this.DeadstockpreviewForm.controls.SactAmnt.value == "" || this.DeadstockpreviewForm.controls.SactAmnt.value == null || this.DeadstockpreviewForm.controls.SactAmnt.value == undefined) {
      Swal.fire("info", "Please Enter Sanctioned Amount", "info");
      return false;
    }

    if (this.DeadstockpreviewForm.controls.ApprovalDocpath.value == "" || this.DeadstockpreviewForm.controls.ApprovalDocpath.value == null || this.DeadstockpreviewForm.controls.ApprovalDocpath.value == undefined) {

      Swal.fire("info", "Please Upload Approval Note", "info");
      return false;
    }
    if (parseFloat(this.DeadstockpreviewForm.controls.SactAmnt.value) > parseFloat(this.taxamount)) {
      Swal.fire("info", "Requested Amount Lessthan Sanctioned Amount,Please Enter Valid Amount", "info");
      this.DeadstockpreviewForm.controls.SactAmnt.setValue('');
      return false;
    }
    const req = new InputRequest();  
    this.showloader = true;
    req.INPUT_02 = this.DeadstockApprovalform.controls.reid.value;
   req.INPUT_06= this.DeadstockpreviewForm.controls.SactAmnt.value;
    req.INPUT_07 = (this.Authstatus == 1 ? this.Docpath : this.DeadstockpreviewForm.controls.ApprovalDocpath.value);
    req.USER_NAME = this.logUsercode;
    req.INPUT_05 = this.SecCode;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "SaveimprestApprovalDetails").subscribe(data => {
      this.empaddarray = data;
      if (this.empaddarray.StatusCode == "100") {

        this.showloader = false;
        Swal.fire("success", "Details Submitted Successfully", "success");
        this.reloadCurrentRoute();
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
       // this.reloadCurrentRoute();
      }
    },

      error => console.log(error)
    );

  }
taxamount:any;taxname:any; warehsename:any; approvedstat:any;statsu:any;paysta:any;fundstat:any;sactstatus:any;stats:any;recstatus:any;
paytext:any;reqtpe:any;releseoff:any;relesesec:any;       

makeCellClicked1(event) 
{
this.releseoff=event.node.data.releasE_OFFICER;
this.relesesec=event.node.data.releasE_SECTION;
this.taxamount=event.node.data.taX_AMOUNT;
this.warehsename=event.node.data.warehousE_NAME;
this.reqtpe=event.node.data.requesT_PAYMENT;
this.sactstatus = event.node.data.paymenT_STATUS;
this.Uploadby = event.node.data.approved_by;
this.Sactamt = event.node.data.santioN_AMT;
this.recstatus=event.node.data.status;
this.statsu= event.node.data.reQ_STATUS;
this.reqid = event.node.data.reQ_ID;
this.DeadstockApprovalform.controls.reid.setValue(this.reqid);
this.remarks = event.node.data.remarks;
this.paytext=event.node.data.paymenT_STATUS_TEXT;
this.DeadstockpreviewForm.controls.document.setValue(event.node.data.doC_PATH);
this.bankholname = event.node.data.banK_HOLDER_NAME;
this.accno = event.node.data.accounT_NO;
this.ifsc = event.node.data.ifsC_CODE;
this.bankbranch = event.node.data.brancH_NAME;
this.bankname = event.node.data.banK_NAME;

if (this.recstatus == 1) 
{
 if( this.sactstatus==1)
  {
     this.mrPreviewModal1.show();
    this.DeadstockpreviewForm.controls['SactAmnt'].disable();
    this.DeadstockpreviewForm.controls['ApprovalRegDoc'].disable();
    this.submitbutton1 = false;
    this.Authstatus = "";
    return false;
  }
else{
  
    this.showloader = false;
    this.Authstatus = "";
    this.mrPreviewModal1.show();
    this.submitbutton1 = true;
    this.DeadstockpreviewForm.controls['SactAmnt'].enable();
    this.DeadstockpreviewForm.controls['ApprovalRegDoc'].enable();
    return false;
}
}

else if (this.recstatus == 2) 
  {
      this.mrPreviewModal1.show();
      this.DeadstockpreviewForm.controls['SactAmnt'].disable();
      this.DeadstockpreviewForm.controls['ApprovalRegDoc'].disable();
      this.submitbutton1 = false;
      this.showloader = false;
      this.Authstatus = "";
      return false;
    }
else {

  if( this.sactstatus==1)
  {
    this.showloader = false;
    this.mrPreviewModal1.show();
    this.DeadstockpreviewForm.controls['SactAmnt'].disable();
    this.DeadstockpreviewForm.controls['ApprovalRegDoc'].disable();
    this.submitbutton1 = false;
    this.Authstatus = "";
    return false;
  }

else{
  
    this.showloader = false;
    this.Authstatus = "";
    this.mrPreviewModal1.show();
    this.submitbutton1 = true;
    this.DeadstockpreviewForm.controls['SactAmnt'].enable();
    this.DeadstockpreviewForm.controls['ApprovalRegDoc'].enable();
    return false;
}
}
}
 Applicartionidlist: any;
  dataclicked1(params) {
    //buttonRenderer
    if (params.colDef.cellRenderer == "actionrender") 
    {
      if (params.event.target.classList.value == "dropdown-item text-center ApproveClick" || params.event.target.classList.value == "fa fa-close") {
        this.Approve1(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center historyClick" || params.event.target.classList.value == "fa fa-history") {
        this.History1(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center PreviewClick" || params.event.target.classList.value == "fa fa-history") {
        this.makeCellClicked1(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center payclick" || params.event.target.classList.value == "fa fa-history") {
        this.paycellClicked1(params);
      }
     if (params.event.target.classList.value == "dropdown-item text-center PUSHBACKClick" || params.event.target.classList.value == "fa fa-history") {
        this.pushbackClicked1(params);
      }
     }
    if (params.colDef.cellRenderer == "buttonRenderer") 
    {
      this.History1(params);
    }
  }
  paycellClicked1(event)
  {

  }
  Requestclick()
  {

  }

Sumbitfun() {

  }

  viewPDF1(input): void {
    let pdfWindow = window.open('', '_blank')
    pdfWindow.document.write(`<iframe width='100%' height='100%' src='${encodeURI(input)}'></iframe>`)
  }

  requestid: any; historylist1: any;

  History1(ROW): void {
    this.requestid = ROW.data.reQ_ID;
    this.showloader = true;
    // const data = row.rowData;
    const req = new InputRequest();  
    this.showloader = true;
    req.INPUT_01 = this.requestid;
    req.TYPEID = "TAX_REQ_HISTORY";
    this.service.postData(req, "GetIMPRESThistory").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.historyempModal1.show();
        this.historylist1 = data.Details;
      }
      else {
        this.historylist1 = "";
        this.showloader = false;
        Swal.fire("info", "No History Found", "info");
      }
    },
      error => console.log(error));
  }
 hidehistorymasterModal() {
    this.historylist1 = [];
    this.historyempModal1.hide();
  }

whid:any;offname:any;desig:any;secname:any;fromworkloc:any;
  Approve1(ROW) 
  {
   this.requestid = ROW.data.reQ_ID;
    this.whid=ROW.data.warehousE_ID;

    this.secname=ROW.data.department;
    this.whd=ROW.data.warehousE_ID;
    this.req=ROW.data.reQ_ID;
    this.desig=ROW.data.officeR_DESIGNATION;
    this.offname=ROW.data.officeR_NAME;
    this.fromworkloc=ROW.data.froM_DEPT_TYPE;
this.DsApprovalModal1.show();
  }

  submit1() 
  {
//     if (this.Secname == "High Level Management") {
//       this.forwardeddivs = false;
//       if (this.DeadstockApprovalform.controls.dsApproverej.value == "" || this.DeadstockApprovalform.controls.dsApproverej.value == null || this.DeadstockApprovalform.controls.dsApproverej.value == undefined) {
//         Swal.fire("info", "Please Select Approve/Reject", "info");
//         this.showloader = false;
//         return;
//       }
//       if (this.DeadstockApprovalform.controls.dsoffremarks.value == "" || this.DeadstockApprovalform.controls.dsoffremarks.value == null || this.DeadstockApprovalform.controls.dsoffremarks.value == undefined) {
//         Swal.fire("info", "Please Enter Remarks", "info");
//         this.showloader = false;
//         return;
//       }


//     }
// else
// {
    this.showloader = true;
    if (this.DeadstockApprovalform.controls.dsApproverej.value == "" || this.DeadstockApprovalform.controls.dsApproverej.value == null || this.DeadstockApprovalform.controls.dsApproverej.value == undefined) {
      Swal.fire("info", "Please Select Approve/Reject", "info");
      this.showloader = false;
      return;
    }
    if (this.DeadstockApprovalform.controls.dsApproverej.value == "1") {
      this.forwardeddivs1 = true;
      if (this.DeadstockApprovalform.controls.dsSectionName.value == "" || this.DeadstockApprovalform.controls.dsSectionName.value == null || this.DeadstockApprovalform.controls.dsSectionName.value == undefined) {
        Swal.fire("info", "Please select Section Name", "info");
        this.showloader = false;
        return;
      }
      if (this.DeadstockApprovalform.controls.dsoffremarks.value == "" || this.DeadstockApprovalform.controls.dsoffremarks.value == null || this.DeadstockApprovalform.controls.dsoffremarks.value == undefined) {
        Swal.fire("info", "Please Enter Remarks", "info");
        this.showloader = false;
        return;
      }


      if (this.DeadstockApprovalform.controls.dsOffName.value == "" || this.DeadstockApprovalform.controls.dsOffName.value == null || this.DeadstockApprovalform.controls.dsOffName.value == undefined) {
        Swal.fire("info", "Please Select OfficerName", "info");
        this.showloader = false;
        return;
      }

      if (this.DeadstockApprovalform.controls.dsDesigName.value == "" || this.DeadstockApprovalform.controls.dsDesigName.value == null || this.DeadstockApprovalform.controls.dsDesigName.value == undefined) {
        Swal.fire("info", "Please Select Designation", "info");
        this.showloader = false;
        return;
      }
    }

    if (this.DeadstockApprovalform.controls.dsApproverej.value == "0") 
    {
      this.forwardeddivs1 = false;
      if (this.DeadstockApprovalform.controls.dsoffremarks.value == "" || this.DeadstockApprovalform.controls.dsoffremarks.value == null || this.DeadstockApprovalform.controls.dsoffremarks.value == undefined) {
        Swal.fire("info", "Please Enter Remarks", "info");
        this.showloader = false;
        return;
      }
    }

    if (this.DeadstockApprovalform.controls.dsApproverej.value == "5") {
      this.forwardeddivs1 = true;
      if (this.DeadstockApprovalform.controls.dsSectionName.value == "" || this.DeadstockApprovalform.controls.dsSectionName.value == null || this.DeadstockApprovalform.controls.dsSectionName.value == undefined) {
        Swal.fire("info", "Please select Section Name", "info");
        this.showloader = false;
        return;
      }
      if (this.DeadstockApprovalform.controls.dsoffremarks.value == "" || this.DeadstockApprovalform.controls.dsoffremarks.value == null || this.DeadstockApprovalform.controls.dsoffremarks.value == undefined) {
        Swal.fire("info", "Please Enter Remarks", "info");
        this.showloader = false;
        return;
      }


      if (this.DeadstockApprovalform.controls.dsOffName.value == "" || this.DeadstockApprovalform.controls.dsOffName.value == null || this.DeadstockApprovalform.controls.dsOffName.value == undefined) {
        Swal.fire("info", "Please Select OfficerName", "info");
        this.showloader = false;
        return;
      }

      if (this.DeadstockApprovalform.controls.dsDesigName.value == "" || this.DeadstockApprovalform.controls.dsDesigName.value == null || this.DeadstockApprovalform.controls.dsDesigName.value == undefined) {
        Swal.fire("info", "Please Select Designation", "info");
        this.showloader = false;
        return;
      }
    }

    if (this.DeadstockApprovalform.controls.dsApproverej.value == "1") {
      const req = new InputRequest();  

      this.showloader = true;
      req.TYPEID = "102";
      req.INPUT_01=this.whid;
      req.INPUT_03=this.DeadstockApprovalform.controls.dsSectionName.value;
      req.INPUT_02 = this.requestid;
      req.INPUT_04 = this.DeadstockApprovalform.controls.dsoffremarks.value;
      req.INPUT_05 = this.DeadstockApprovalform.controls.dsOffName.value;
      req.INPUT_06 = this.DeadstockApprovalform.controls.dsDesigName.value;
      req.INPUT_08 =this.Worklocttype;
      req.INPUT_10 = this.DeadstockApprovalform.controls.WorkLocType.value;
      req.USER_NAME = this.logUsercode;
      req.CALL_SOURCE = "WEB";
      this.service.postData(req, "SaveimprestreqDetails").subscribe(data => {
        this.empaddarray = data;
        if (this.empaddarray.StatusCode == "100") 
        {
          Swal.fire("success", "Request Forwarded to " + this.empaddarray.Details[0].officeR_NAME, "success");
          this.DsApprovalModal1.hide();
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
    if (this.DeadstockApprovalform.controls.dsApproverej.value == "0") {
      const req = new InputRequest();  
      this.showloader = true;
      req.TYPEID = "103";
      req.INPUT_02 = this.requestid;
      req.INPUT_05 = this.SecCode;
      req.INPUT_04 = this.DeadstockApprovalform.controls.dsoffremarks.value;
      req.USER_NAME = this.logUsercode;
      req.CALL_SOURCE = "WEB";
      this.service.postData(req, "updateimprestapproval").subscribe(data => {
        this.empaddarray = data;
        if (this.empaddarray.StatusCode == "100") {
          this.showloader = false;
          this.DsApprovalModal1.hide();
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

  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }


  ApproveAPI(CancelRcd) {
    const req = new InputRequest();  

    req.INPUT_01 = "CANCEL_RECORD";
    req.INPUT_02 = "REGIONAL";
    req.INPUT_03 = CancelRcd.rowData.form_id;
    req.INPUT_04 = CancelRcd.rowData.wH_ID;
    req.INPUT_07 = CancelRcd.rowData.region_code;
    req.INPUT_06 = "1";
    req.CALL_SOURCE = "Web";
    req.USER_NAME = this.logUsercode;

    this.service.postData(req, "DeadStockInsertion").subscribe(data => {
      this.Formaddarray = data.result;
      if (data.StatusCode == 100) {
        this.showloader = false;
        Swal.fire('success', 'Record Approved Successfully', 'success').then((result) => {
          if (result.isConfirmed) {
            this.LoadimprestList();
          }
          else if (result.isDenied) {
          }
        })
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    });
  }

  Reject(CancelRcd) {
    this.cancelrcd = CancelRcd;
    this.DeadStockRejectReasonForm.reset();
    this.ReasonModal.show();
  }

  hideReasonModal() {
    this.DeadStockRejectReasonForm.reset();
    this.ReasonModal.hide();
  }

  get subfrsn() { return this.DeadStockRejectReasonForm.controls; }

   DeadStockRejectReasonForm = this.fb.group({
    RejectReason: ['', Validators.required],
  });

   DeadstockApprovalform = this.fb.group({
    dsApproverej: [''],
    dsSectionName: [''],
    dsDesigName: [''],
    dsOffName: [''],
    dsoffremarks: [''],
    reid:[''],
    WorkLocType:['']
  });
  approverejectfun1(apprejval) 
   {
    if (apprejval == "1") {
      this.sections = [];
      this.Designationlist = [];
      this.DeadstockApprovalform.controls.dsSectionName.setValue('');
      this.DeadstockApprovalform.controls.dsDesigName.setValue('');
      this.DeadstockApprovalform.controls.dsOffName.setValue('');
      this.LoadSections1();
      this.forwardeddivs1 = true;
    }
    if (apprejval == "0") {

      this.sections = [];
      this.Designationlist = [];
      this.DeadstockApprovalform.controls.dsSectionName.setValue('');
      this.DeadstockApprovalform.controls.dsDesigName.setValue('');
      this.DeadstockApprovalform.controls.dsOffName.setValue('');
      //this.LoadSections();
      this.forwardeddivs1 = false;
    }
    
} 
  sectionchange1() {
    this.Designationlist = [];
    this.DeadstockApprovalform.controls.dsDesigName.setValue('');
    this.DeadstockApprovalform.controls.dsOffName.setValue('');
    this.getdesignations1();
    //this.nameslist();

  }
  LocationChange1() {


    this.LoadSections1();

}

worklocations:any;
LoadLocationTypes() {
 this.service.getData("GetWorkLocations").subscribe(data => {

   if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
     this.worklocations = data.Details;

   }

 },
   error => console.log(error));
}
  LoadSections1() 
  {
    this.sections=[];
    const req=new InputRequest();
    req.INPUT_01=this.DeadstockApprovalform.controls.WorkLocType.value;
    this.service.postData(req, "Getregionsections").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.sections = data.Details;

      }

    },
      error => console.log(error));
  }

  getdesignations1() {

    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "DD_OFFICER_NAME";
    req.INPUT_01 = this.DeadstockApprovalform.controls.WorkLocType.value;
    req.INPUT_02 = this.DeadstockApprovalform.controls.dsSectionName.value;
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
  RejectAPI() {
    this.submittedrsn = true;
    if (this.DeadStockRejectReasonForm.invalid) {
      return false;
    }
    const req = new InputRequest();  

    req.INPUT_01 = "CANCEL_RECORD";
    req.INPUT_02 = "REGIONAL";
    req.INPUT_03 = this.cancelrcd.rowData.form_id;
    req.INPUT_04 = this.cancelrcd.rowData.wH_ID;
    req.INPUT_05 = this.subfrsn.RejectReason.value;
    req.INPUT_06 = "2";
    req.INPUT_07 = this.cancelrcd.rowData.region_code;
    req.CALL_SOURCE = "Web";
    req.USER_NAME = this.logUsercode;

    this.service.postData(req, "DeadStockInsertion").subscribe(data => {
      this.Formaddarray = data.result;
      if (data.StatusCode == 100) {
        this.showloader = false;
        Swal.fire('success', 'Record Rejected Successfully', 'success').then((result) => {
          if (result.isConfirmed) {
            this.LoadimprestList();
            this.hideReasonModal();
          }
          else if (result.isDenied) {
          }
        })
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    });
  }

  LoadimprestList() {

    this.showloader = true; 
    const req = new InputRequest();  
    if(this.Secname=="null"||this.Secname=="")
    {
      req.INPUT_02 = this.workLocationCode;
       req.USER_NAME=this.logUsercode;
     }
  else{
      req.INPUT_02 = this.SecCode;
      req.USER_NAME=this.logUsercode;
  }

    this.loadimpresList = [];
    this.service.postData(req, "GetImprestDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.loadimpresList = data.Details;
        this.gridApi1.setRowData(this.loadimpresList);
        console.log(this.loadimpresList);
      }
      else {
        console.log(data.StatusMessage);
         this.gridApi1.setRowData(this.loadimpresList);
        
      }
    },
      error => console.log(error));

  }
  CloseEditModal() {
    this.DeadstockApprovalform.reset();
    this.DsApprovalModal1.hide();
  }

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
        this.progressbar1 = false;
        return false;
      }

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', "ServicerequestApproval");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            doctype = '';
            this.progress1 = 0;
            this.progressbar1=false;
           // this.Rdoc_change1=false;

            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
else{
          if (event.type === HttpEventType.UploadProgress)
            this.progress1 = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {

            this.message1 = 'Upload success.'
            this.ceruploadFinished(event.body);
            //this.uploadFinished(this.regsdoc.tostring());
            this.progressbar1 = true;
          }
        }
        });
    }
  }
  public ceruploadFinished = (event) => {

    this.DeadstockpreviewForm.controls.ApprovalDocpath.setValue(event.fullPath);


  }

  //// DigiLocker code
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

  ShowFiles(val, mimer, num, name) {
    this.showloader = true;
    this.digiservice.ShowFiles(val, mimer, num, name, this.Accesstoken, (a, b) => {
      this.Docpath = a;
      this.decryptFile1(this.Docpath);
      this.uri = b;
      this.Authstatus = "1";
      this.viewbtnname = name.substring(0, 5);
      this.FilesList1.hide();
      this.showloader = false;
    });
  }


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

  DocDivClick1(val) {
    this.IssuedDocView = val;
  }

  hideFilesList1() {
    this.FilesList1.hide();
  }

  hideDetailList() {
    this.DetailList.hide();

  }
  Offersli:any[];

 


  loadofficers1() {

    this.Offersli = []; 
    this.DeadstockApprovalform.controls.dsOffName.setValue('');
    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "DD_DESIGNATION";
    req.INPUT_01 = this.DeadstockApprovalform.controls.dsDesigName.value;
    req.INPUT_02=this.DeadstockApprovalform.controls.dsSectionName.value;
  req.INPUT_03=this.DeadstockApprovalform.controls.WorkLocType.value;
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

  desigchange1()
  {
    this.loadofficers1();
  }
get app(){return this.DeadstockApprovalform.controls;}

}
