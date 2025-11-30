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
  selector: 'app-deadstockrgnapproval',
  templateUrl: './deadstockrgnapproval.component.html',
  styleUrls: ['./deadstockrgnapproval.component.css']
})
export class DeadstockrgnapprovalComponent implements OnInit {

  logUsercode: string = sessionStorage.getItem("logUserCode");
  loguserrole: string = sessionStorage.getItem("logUserrole");
  ispwdchanged: string = sessionStorage.getItem("logUserisChnagePassword");
  loguserid: string = sessionStorage.getItem("logUserworkLocationCode");
  Worklocname: string = sessionStorage.getItem("logUserworkLocationName");
  workLocationCode: string = sessionStorage.getItem("logUserworkLocationCode");

  SecCode: string = sessionStorage.getItem("logUserSectionID");
  Secname: string = sessionStorage.getItem("logUserSectionName");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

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
    { headerName: '#', unSortIcon: false, width: 70, cellRenderer: 'rowIdRenderer', floatingFilter: false, },

    // {
    //   headerName: 'Request Id', width: 200, field: 'form_id', onCellClicked: this.makeCellClicked.bind(this),
    //   cellRenderer: function (params) {
    //     return '<u style="color:blue">' + params.value + '</u>';
    //   },
    // },

    { headerName: 'Request Id', maxWidth: 150, field: 'form_id', cellRenderer: 'actionrender' },


    { headerName: 'WareHouse Name', width: 200, field: 'warehouse_name' },
    { headerName: 'From Department', width: 200, field: 'applicatioN_FORWARD' },
    { headerName: 'Requested Date', width: 200, field: 'submitted_date' },

    {
      headerName: 'History', field: 'status', hide: (this.IsPerAdd != "1"), cellRenderer: 'buttonRenderer', width: 300,
      // cellRendererParams: {
      //   ApproveClick: this.Approve.bind(this),
      //   ViewClick: this.History.bind(this),
      // },
    }
  ];

  frameworkComponents: any;
  public components;
  gridApi: any;
  submitbutton: boolean = false;
  gridColumnApi: any;
  DeadStockList: any[];
  showloader: boolean = false;
  Formaddarray: any[];
  progressbar: boolean = false;
  message: string = "";
  progress: number = 0;
  submittedrsn: boolean = false;
  cancelrcd: any;
  Image: any;
  Document: any;
  forwardeddivs: boolean = true;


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

    this.frameworkComponents = {
      buttonRenderer: DSAPPButtonRendererComponent,
    }

    let viewhtml = "";
    let prevviewhtml = "";
    let payhtml = "";
    let approvehtml = "";
    if (this.IsPerUpdate == "1")
      payhtml = '<span class="dropdown-item text-center"><i class="fa fa-eye"></i> Pay</span>';
    if (this.IsPerUpdate == "1") {
      prevviewhtml = '<span class="dropdown-item text-center PreviewClick"><i class="fa fa-eye"></i> Preview</span>';
      approvehtml = '<span class="dropdown-item text-center ApproveClick"><i class="fa fa-eye"></i>Approve/Reject</span>';
    }
    if (this.IsPerView == "1")
      viewhtml = '<span class="dropdown-item text-center viewClick"><i class="fa fa-eye"></i> View</span>';

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },

      actionrender: function (params) {

        var eSpan3 = document.createElement('div');
        
        if (params.data.status == "0") {

          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + approvehtml + viewhtml + prevviewhtml + '</div>';
        }
        if (params.data.status == "1") {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + viewhtml + prevviewhtml + '</div>';
        }

        if (params.data.status == "2") {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + viewhtml + prevviewhtml + '</div>';
        }

        if (params.data.status == "3") {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + payhtml + viewhtml + prevviewhtml + '</div>';
        }
        return eSpan3;

      },
    };
  }
  @ViewChild('ReasonModal') public ReasonModal: ModalDirective;
  @ViewChild('viewModal') public viewModal: ModalDirective;
  @ViewChild('DsApprovalModal') public DsApprovalModal: ModalDirective;
  @ViewChild('historyempModal') public historyempModal: ModalDirective;
  @ViewChild('mrPreviewModal') public mrPreviewModal: ModalDirective;
  @ViewChild('DetailList') public DetailList: ModalDirective;
  @ViewChild('FilesList') public FilesList: ModalDirective;

  ngOnInit(): void {
    this.LoadDeadStockList();
    this.LoadSections();
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.DeadStockList);
  }


  DeadstockpreviewForm = this.fb.group({
    photo: [''],
    document: [''],
    SactAmnt: [''],
    ApprovalRegDoc: [''],
    ApprovalDocpath: ['']

  })

  base64sstringpath: any;

  certificates(val) {

    if (val == "1") {
      for (var k = 0; k <= this.imagelis.length - 1; k++) {
        var newTab = window.open();
        newTab.document.body.innerHTML = '<img src=' + this.imagelis[k] + ' width="100%" height="100%">';
      }
    }
    if (val == "2") {
      this.base64sstringpath = this.DeadstockpreviewForm.controls.document.value;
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
            // var newTab = window.open();
            //  newTab.document.body.innerHTML ='<img src='+data.docBase64+' width="100%" height="100%">'; 
            this.imagelis.push(data.docBase64);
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
    this.mrPreviewModal.hide();
  }
  approvalstatus: any;
  SubmitApprovalDetails() {

    if (this.DeadstockpreviewForm.controls.SactAmnt.value == "" || this.DeadstockpreviewForm.controls.SactAmnt.value == null || this.DeadstockpreviewForm.controls.SactAmnt.value == undefined) {
      Swal.fire("info", "Please Enter Sanctioned Amount", "info");
      return false;
    }

    if (this.DeadstockpreviewForm.controls.ApprovalDocpath.value == "" || this.DeadstockpreviewForm.controls.ApprovalDocpath.value == null || this.DeadstockpreviewForm.controls.ApprovalDocpath.value == undefined) {

      Swal.fire("info", "Please Upload Approval Note", "info");
      return false;
    }
    if (parseFloat(this.DeadstockpreviewForm.controls.SactAmnt.value) > parseFloat(this.ttamount)) {
      Swal.fire("info", "Requested Amount Lessthan Sanctioned Amount,Please Enter Valid Amount", "info");
      this.DeadstockpreviewForm.controls.SactAmnt.setValue('');
      return false;
    }
    const req = new InputRequest();  
    this.showloader = true;

    req.INPUT_01 = this.reqid;
    req.INPUT_02 = this.DeadstockpreviewForm.controls.SactAmnt.value;
    req.INPUT_03 = (this.Authstatus == 1 ? this.Docpath : this.DeadstockpreviewForm.controls.ApprovalDocpath.value);
    req.INPUT_04 = null;
    req.USER_NAME = this.logUsercode;
    if(this.Secname=="null"||this.Secname=="")
    {
      req.INPUT_05 = this.Worklocname;
   
    }
  else{
      req.INPUT_05 = this.Secname;
   
    }
  
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "SaveServicereqApprovalDetails").subscribe(data => {
      this.empaddarray = data;
      if (this.empaddarray.StatusCode == "100") {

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


  approvedstat: any;statsu:any;paysta:any;fundstat:any;
  makeCellClicked(event) {

    //for approval doc sec
    this.approvalstatus = event.node.data.approveD_STATUS;
    this.Uploadby = event.node.data.approved_by;
    this.Sactamt = event.node.data.approveD_AMOUNT;
    this.paysta=event.node.data.paymenT_SANCTIONED;
    this.fundstat=event.node.data.repaymenT_AMOUNT;
    this.statsu= event.node.data.requesT_STATUS ;
    if (this.Secname == "M & QC Section") 
    {
      if (this.approvalstatus == 1 || this.approvalstatus == 2) {
        myInstance = [];
        this.imagelis = [];
        this.rowseledted = {};
        this.rowseledted = event.data;
        this.whname = event.node.data.suB_ITEM_NAME;
        this.Itemtype = event.node.data.iteM_type_NAME;
        this.noofunits = event.node.data.no_of_units;
        this.amount = event.node.data.amount_per_unit;
        this.ttamount = event.node.data.chargeS_AMOUNT;
        this.remarks = event.node.data.remarks;
        this.DeadstockpreviewForm.controls.photo.setValue(event.node.data.imagE1_PATH);
        this.base64sstringpath = event.node.data.imagE1_PATH;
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
        this.mrPreviewModal.show();
        this.DeadstockpreviewForm.controls['SactAmnt'].disable();
        this.DeadstockpreviewForm.controls['ApprovalRegDoc'].disable();
        this.submitbutton = false;
        this.Authstatus = "";
        return false;
      }
      else {
        myInstance = [];
        this.imagelis = [];
        this.rowseledted = {};
        this.rowseledted = event.data;
        this.whname = event.node.data.suB_ITEM_NAME;
        this.Itemtype = event.node.data.iteM_type_NAME;
        this.noofunits = event.node.data.no_of_units;
        this.amount = event.node.data.amount_per_unit;
        this.ttamount = event.node.data.chargeS_AMOUNT;
        this.remarks = event.node.data.remarks;
        this.DeadstockpreviewForm.controls.photo.setValue(event.node.data.imagE1_PATH);
        this.base64sstringpath = event.node.data.imagE1_PATH;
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
        this.showloader = false;
        this.Authstatus = "";
        this.mrPreviewModal.show();
        this.submitbutton = true;
        this.DeadstockpreviewForm.controls['SactAmnt'].enable();
        this.DeadstockpreviewForm.controls['ApprovalRegDoc'].enable();
        return false;
      }

    }
    else {
      myInstance = []
      this.imagelis = [];
      this.rowseledted = {};
      this.rowseledted = event.data;
      this.whname = event.node.data.suB_ITEM_NAME;
      this.Itemtype = event.node.data.iteM_type_NAME;
      this.noofunits = event.node.data.no_of_units;
      this.amount = event.node.data.amount_per_unit;
      this.ttamount = event.node.data.chargeS_AMOUNT;
      this.remarks = event.node.data.remarks;
      this.DeadstockpreviewForm.controls.photo.setValue(event.node.data.imagE1_PATH);
      this.base64sstringpath = event.node.data.imagE1_PATH;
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
      this.submitbutton = false;
      this.showloader = false;
      this.Authstatus = "";
      this.mrPreviewModal.show();
      return false;

    }

  }


  Applicartionidlist: any;



  dataclicked(params) {
    //buttonRenderer
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center ApproveClick" || params.event.target.classList.value == "fa fa-close") {
        this.Approve(params);
      }

      if (params.event.target.classList.value == "dropdown-item text-center historyClick" || params.event.target.classList.value == "fa fa-history") {
        this.History(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center PreviewClick" || params.event.target.classList.value == "fa fa-history") {
        this.makeCellClicked(params);
      }


    }
    if (params.colDef.cellRenderer == "buttonRenderer") {
      this.History(params);
    }
  }




  Sumbitfun() {

  }

  viewPDF(input): void {
    let pdfWindow = window.open('', '_blank')
    pdfWindow.document.write(`<iframe width='100%' height='100%' src='${encodeURI(input)}'></iframe>`)
  }

  requestid: any; historylist: any;

  History(ROW): void {
    this.requestid = ROW.data.form_id;
    this.showloader = true;
    // const data = row.rowData;
    const req = new InputRequest();  
    this.showloader = true;
    req.INPUT_01 = this.requestid;
    req.TYPEID = "208";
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


  hidehistorymasterModal() {
    this.historylist = [];
    this.historyempModal.hide();
  }


  Approve(ROW) {

    this.requestid = ROW.data.form_id;
    this.DsApprovalModal.show();
    // Swal.fire({
    //   title: 'Are you sure?Do you want to approve this record?',
    //   showCancelButton: true,
    //   confirmButtonText: `Save`,
    // }).then((result) => {
    //   if (result.isConfirmed) {
    //     this.ApproveAPI(CancelRcd);
    //   } else {
    //     Swal.fire('info', 'Changes are not saved', 'info')
    //   }
    // })
  }




  empaddarray: any;
  submit() {



    if (this.Secname == "High Level Management") {
      this.forwardeddivs = false;
      if (this.DeadstockApprovalform.controls.dsApproverej.value == "" || this.DeadstockApprovalform.controls.dsApproverej.value == null || this.DeadstockApprovalform.controls.dsApproverej.value == undefined) {
        Swal.fire("info", "Please Select Approve/Reject", "info");
        this.showloader = false;
        return;
      }
      if (this.DeadstockApprovalform.controls.dsoffremarks.value == "" || this.DeadstockApprovalform.controls.dsoffremarks.value == null || this.DeadstockApprovalform.controls.dsoffremarks.value == undefined) {
        Swal.fire("info", "Please Enter Remarks", "info");
        this.showloader = false;
        return;
      }


    }
else
{
    this.showloader = true;
    if (this.DeadstockApprovalform.controls.dsApproverej.value == "" || this.DeadstockApprovalform.controls.dsApproverej.value == null || this.DeadstockApprovalform.controls.dsApproverej.value == undefined) {
      Swal.fire("info", "Please Select Approve/Reject", "info");
      this.showloader = false;
      return;
    }
    if (this.DeadstockApprovalform.controls.dsApproverej.value == "1") {
      this.forwardeddivs = true;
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
      this.forwardeddivs = false;
      if (this.DeadstockApprovalform.controls.dsoffremarks.value == "" || this.DeadstockApprovalform.controls.dsoffremarks.value == null || this.DeadstockApprovalform.controls.dsoffremarks.value == undefined) {
        Swal.fire("info", "Please Enter Remarks", "info");
        this.showloader = false;
        return;
      }
    }
  }
    if (this.DeadstockApprovalform.controls.dsApproverej.value == "1") {
      const req = new InputRequest();  

      this.showloader = true;
      req.TYPEID = "206";
      req.INPUT_01 = this.requestid;
      req.INPUT_02 = this.DeadstockApprovalform.controls.dsSectionName.value;
      req.INPUT_04 = this.DeadstockApprovalform.controls.dsoffremarks.value;
      req.INPUT_05 = this.DeadstockApprovalform.controls.dsOffName.value;
      req.INPUT_06 = this.DeadstockApprovalform.controls.dsDesigName.value;
      req.USER_NAME = this.logUsercode;
      req.CALL_SOURCE = "WEB";

      this.service.postData(req, "SaveDeadstockApproveDetails").subscribe(data => {
        this.empaddarray = data;
        if (this.empaddarray.StatusCode == "100") 
        {
          if (this.Secname == "High Level Management") {
            this.showloader = false;
              this.DsApprovalModal.hide();
            this.reloadCurrentRoute();
            Swal.fire("success", "Approved Successfully", "success");
          }
         else{
          Swal.fire("success", "Request Forwarded to " + this.empaddarray.Details[0].officeR_NAME, "success");
          this.DsApprovalModal.hide();
          this.showloader = false;
          //this.addModal.hide();
           this.reloadCurrentRoute();
        }
      }
        else {

          if (this.Secname == "High Level Management") {
            this.showloader = false;

            this.DsApprovalModal.hide();
            Swal.fire("info", data.StatusMessage, "info");

          }



else{



          this.showloader = false;
          Swal.fire("info", data.StatusMessage, "info");
        }
      }
      },
        error => console.log(error));
    }
    if (this.DeadstockApprovalform.controls.dsApproverej.value == "0") {
      const req = new InputRequest();  

      this.showloader = true;
      req.TYPEID = "207";
      req.INPUT_01 = this.requestid;

      if(this.Secname=="null"||this.Secname=="")
      {
        req.INPUT_02 = this.Worklocname;
     
      }
    else{
        req.INPUT_02 = this.Secname;
     
      }

      req.INPUT_03 = this.DeadstockApprovalform.controls.dsoffremarks.value;
      req.USER_NAME = this.logUsercode;
      req.CALL_SOURCE = "WEB";

      this.service.postData(req, "updateDeadstockApproveDetails").subscribe(data => {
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
            this.LoadDeadStockList();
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
    dsoffremarks: ['']

  });
  approverejectfun(apprejval) 
  {
    if (apprejval == "1") {
      this.sections = [];
      this.Designationlist = [];
      this.DeadstockApprovalform.controls.dsSectionName.setValue('');
      this.DeadstockApprovalform.controls.dsDesigName.setValue('');
      this.DeadstockApprovalform.controls.dsOffName.setValue('');
      this.LoadSections();
      this.forwardeddivs = true;
    }
    if (apprejval == "0") {

      this.sections = [];
      this.Designationlist = [];
      this.DeadstockApprovalform.controls.dsSectionName.setValue('');
      this.DeadstockApprovalform.controls.dsDesigName.setValue('');
      this.DeadstockApprovalform.controls.dsOffName.setValue('');
      this.LoadSections();
      this.forwardeddivs = false;
    }
    
  } sectionchange() {
    this.Designationlist = [];
    this.DeadstockApprovalform.controls.dsDesigName.setValue('');
    this.DeadstockApprovalform.controls.dsOffName.setValue('');
    this.getdesignations();
    //this.nameslist();

  }


  LoadSections() {
    this.service.getData("GetSections").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.sections = data.Details;

      }

    },
      error => console.log(error));
  }

  getdesignations() {

    this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "DD_DESIGNATION";
    req.INPUT_01 = this.DeadstockApprovalform.controls.dsSectionName.value;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.Designationlist = data.Details;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
        this.Designationlist = "";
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
            this.LoadDeadStockList();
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

  LoadDeadStockList() {

    this.showloader = true; 
    const req = new InputRequest();  
    if(this.Secname=="null"||this.Secname=="")
    {
      req.INPUT_02 = this.Worklocname;
   
    }
  else{
      req.INPUT_02 = this.Secname;
   
    }
    req.TYPEID = "210";
    this.DeadStockList = [];
    this.service.postData(req, "GetDeadstockhistory1").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.DeadStockList = data.Details;
        this.gridApi.setRowData(this.DeadStockList);
        console.log(this.DeadStockList);
      }
      else {
        console.log(data.StatusMessage);
        this.gridApi.setRowData(this.DeadStockList);

      }
    },
      error => console.log(error));

  }
  CloseEditModal() {
    this.DeadstockApprovalform.reset();
    this.DsApprovalModal.hide();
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
        this.progressbar = false;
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

    this.DeadstockpreviewForm.controls.ApprovalDocpath.setValue(event.fullPath);


  }

  //// DigiLocker code
  CallDigilock() {
    if (!this.FilesDD && !this.UploadFilesDD) {
      this.showloader = true;
      var pagename = "DeadStock_Approval";
      //this.digiservice.Digilock(pagename,(function(a) {
      this.digiservice.Digilock(pagename, (a, b) => {
        this.Accesstoken = b;
        this.FilesDD = a.UserFiles.items;
        if (a.UserUploadFiles)
          this.UploadFilesDD = a.UserUploadFiles.items;
        this.FilesList.show();
        this.showloader = false;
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

  DocDivClick(val) {
    this.IssuedDocView = val;
  }

  hideFilesList() {
    this.FilesList.hide();
  }

  hideDetailList() {
    this.DetailList.hide();

  }
}
