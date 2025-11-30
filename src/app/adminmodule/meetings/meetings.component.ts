import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { HttpEventType } from '@angular/common/http';
import { DomSanitizer } from '@angular/platform-browser';
@Component({
  selector: 'app-meetings',
  templateUrl: './meetings.component.html',
  styleUrls: ['./meetings.component.css']
})
export class MeetingsComponent implements OnInit {
  @ViewChild('MOAModal') public MOAModal: ModalDirective;
  @ViewChild('RMOAModal') public RMOAModal: ModalDirective;
  @ViewChild('MeetingModal') public MeetingModal: ModalDirective;
  @ViewChild('MeetingInsModal') public MeetingInsModal: ModalDirective;
  @ViewChild('MeetingEdtModal') public MeetingEdtModal: ModalDirective;
  
  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserSectionID: string = sessionStorage.getItem("logUserSectionID");

  NgbDateStruct:any;gridApi:any;gridApi1:any;gridColumnApi:any;gridColumnApi1:any;frameworkComponents:any;
  public components;public components1;public defaultColDef;public defaultColDef1;public icons;
  showloader: boolean = false;MOAForm: FormGroup;RMOAForm: FormGroup;isSubmit: boolean = false;
  URMOAForm: FormGroup; UMOAForm: FormGroup;MeetingForm: FormGroup;

  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('AssetModal') public AssetModal: ModalDirective;
  @ViewChild('editModal') public editModal: ModalDirective;

  get RMOA() { return this.RMOAForm.controls }
  get Meeting() { return this.MeetingForm.controls }
  get MOA() { return this.MOAForm.controls; }  
  get URMOA() { return this.URMOAForm.controls }
  get UMOA() { return this.UMOAForm.controls; }
  
  columnDefs1 = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Meeting No.', width: 120, field: 'meetinG_NO' },
    { headerName: 'Date', width: 150, field: 'formaT_DATE' },
    { headerName: 'Agenda', width: 200, field: 'agenda' ,  onCellClicked: this.AgendaClick.bind(this),
      cellRenderer: function (params) {
        return params.value === null?'N/A':'<u style="color:blue;cursor:pointer;">View</u>';
      } 
    },
    { headerName: 'Minutes', width: 180, field: 'minutes' ,  onCellClicked: this.MinutesClick.bind(this),
      cellRenderer: function (params) {
        return params.value === null?'N/A':'<u style="color:blue;cursor:pointer;">View</u>';
      } 
    },
    { headerName: 'Action', width: 140,onCellClicked: this.EditClick.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">Edit</u>';
      } 
    },
  ];
  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Date', width: 150, field: 'formaT_DATE' },
    { headerName: 'Agenda', width: 200, field: 'agenda' ,  onCellClicked: this.RAgendaClick.bind(this),
      cellRenderer: function (params) {
        return params.value === null?'N/A':'<u style="color:blue;cursor:pointer;">View</u>';
      } 
    },
    { headerName: 'Minutes', width: 300, field: 'minutes' ,  onCellClicked: this.RMinutesClick.bind(this),
      cellRenderer: function (params) {
        return params.value === null?'N/A':'<u style="color:blue;cursor:pointer;">View</u>';
      } 
    },
    { headerName: 'Action', width: 150,onCellClicked: this.REditClick.bind(this),
    cellRenderer: function (params) {
      return '<u style="color:blue">Edit</u>';
    } },
  ];
  constructor(private service: CommonServices,private router: Router,private formBuilder: FormBuilder,private sanitizer: DomSanitizer,private EncrDecr: EncrDecrServiceService,private datef: CustomDateParserFormatter,) 
  {
    this.icons = {
      filter: ' '
    }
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
    this.defaultColDef1 = {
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
  }
  ngOnInit(): void {
    this.RMOAForm = this.formBuilder.group({
      RDate: [null],
      RAgenda: [null],
      RMinutes: [null],
      RMeetingType: [null],
    });
    this.MeetingForm = this.formBuilder.group({
      MeetingTypeRemarks: [null],
      MeetingTypeName: [null],
      MeetingTypeId: [null],
      MeetingTypeStatus: [null],
      MeetingType: [null],
    });
    this.MOAForm = this.formBuilder.group({
      MeetingNo: [null],
      Date: [null],
      Agenda: [null],
      Minutes: [null],
      MeetingType: [null],
    });
    this.URMOAForm = this.formBuilder.group({
      URMeetingType: [null],
    });
    this.UMOAForm = this.formBuilder.group({
      UMeetingType: [null],
    });
    this.GetMeetingTypeList("MOA");
    this.GetMeetingTypeList("RMOA");
  }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.RMOADetails);
  }
  BindData1(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi1;
    params.api.setRowData(this.MOADetails);
  }
  RMOADetails: any[]; MOADetails: any[];
  LoadDetails(x) {
    debugger
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "52";
    if (x == "moa") {
      req.TYPEID = "MEETING_APSWC";
      req.INPUT_01 = this.UMOA.UMeetingType.value;
      this.MOADetails = [];
    }
    else if (x == "rmoa") {
      req.TYPEID = "REVIEW_MEETING_APSWC";
      req.INPUT_01 = this.URMOA.URMeetingType.value;
      this.RMOADetails = [];
    }
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") {
        Swal.fire('warning', 'UnAuthorized User', 'warning');
        this.router.navigate(['/Login']);
        return;
      }
      if (data.StatusCode == "100") {
        if (x == "moa") {
          this.MOADetails = data.Details;
          this.gridApi1.setRowData(this.MOADetails);
        }
        else if (x == "rmoa") {
          this.RMOADetails = data.Details;
          this.gridApi.setRowData(this.RMOADetails);
        }
      }
      else {
        this.gridApi.setRowData([]);
        this.gridApi1.setRowData([]);
      }
    },
      error => console.log(error));
  }
  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }
  MOAClose()
  {
    this.MOAModal.hide();
    this.moaEditBool = false;
  }
  RMOAClose()
  {
    this.RMOAModal.hide();
    this.RmoaEditBool = false;
  }
  AddMeeting(x)
  {
    if(x == "moa")
    {
      this.MOAForm.reset();
      this.MOAModal.show();
    }
    else if(x == "rmoa")
    {
      this.RMOAForm.reset();
      this.RMOAModal.show();
    }
  }
  SaveMeeting(x)
  {
    debugger
    this.isSubmit = true;
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "52";
    if(x == "moa")
    {
      if (this.MOA.MeetingType.value == null || this.MOA.MeetingType.value == "") {
        Swal.fire("Meeting type required");
        return false;
      }
      if (this.MOA.MeetingNo.value == null || this.MOA.MeetingNo.value == "") {
        Swal.fire("Meeting no required");
        return false;
      }
      if (this.MOA.Date.value == null || this.MOA.Date.value == "") {
        Swal.fire("Meeting Date required");
        return false;
      }
      // if (this.MOA.Agenda.value == null || this.MOA.Agenda.value == "") {
      //   Swal.fire("Meeting Agenda required");
      //   return false;
      // }
      if (this.MOA.Minutes.value == null || this.MOA.Minutes.value == "") {
        Swal.fire("Meeting Minutes required");
        return false;
      }
      if(this.moaEditBool)
      {
        req.TYPEID = "106";
        req.INPUT_01 = this.MOA.MeetingNo.value;
        req.INPUT_02 = this.datef.format(this.MOA.Date.value);
        req.INPUT_03 = this.MOA.Agenda.value;
        req.INPUT_04 = this.MOA.Minutes.value;
        req.INPUT_05 = this.moaTrxID;
      }
      else
      {
        req.TYPEID = "104";
        req.INPUT_01 = this.MOA.MeetingType.value;
        req.INPUT_02 = this.MOA.MeetingNo.value;
        req.INPUT_03 = this.datef.format(this.MOA.Date.value);
        req.INPUT_04 = this.MOA.Agenda.value;
        req.INPUT_05 = this.MOA.Minutes.value;
      }
    }
    else if(x == "rmoa")
    {
      if (this.RMOA.RMeetingType.value == null || this.RMOA.RMeetingType.value == "") {
        Swal.fire("Review Meeting type requires");
        return false;
      }
      if (this.RMOA.RDate.value == null || this.RMOA.RDate.value == "") {
        Swal.fire("Review Meeting Date requires");
        return false;
      }
      if (this.RMOA.RAgenda.value == null || this.RMOA.RAgenda.value == "") {
        Swal.fire("Review Meeting Agenda requires");
        return false;
      }
      if (this.RMOA.RMinutes.value == null || this.RMOA.RMinutes.value == "") {
        Swal.fire("Review Meeting Minutes requires");
        return false;
      }
      if (this.RmoaEditBool) {
        req.TYPEID = "107";
        req.INPUT_01 = this.datef.format(this.RMOA.RDate.value);
        req.INPUT_02 = this.RMOA.RAgenda.value;
        req.INPUT_03 = this.RMOA.RMinutes.value;
        req.INPUT_04 = this.RmoaTrxID;
      }
      else {
        req.TYPEID = "105";
        req.INPUT_01 = this.RMOA.RMeetingType.value;
        req.INPUT_02 = this.datef.format(this.RMOA.RDate.value);
        req.INPUT_03 = this.RMOA.RAgenda.value;
        req.INPUT_04 = this.RMOA.RMinutes.value;
      }
    }
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        let result = data.Details[0];
        if(x == "rmoa")
        {
          if (this.RmoaEditBool) {
            Swal.fire('success', "Review Meeting Details Updated Successfully !!!", 'success');
          }
          else
          {
            Swal.fire('success', "Review Meeting Details Saved Successfully !!!", 'success');
          }
          this.RMOAForm.reset();
          this.RMOAModal.hide();
          this.LoadDetails('rmoa');   
        }
        else if(x == "moa")
        {
          if (this.moaEditBool) {
            Swal.fire('success', "Meeting Details Updated Successfully !!!", 'success');
          }
          else
          {
            Swal.fire('success', "Meeting Details Saved Successfully !!!", 'success');
          }
          this.MOAForm.reset();
          this.MOAModal.hide();
          this.LoadDetails('moa');  
        }
      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
      }
    },
      error => console.log(error));
  }











  
  // uploadFile(event,x)
  // {
  //   if(x=="Agenda")
  //   {

  //   }
  //   else if(x=="Minutes")
  //   {
      
  //   }
  //   else if(x=="RAgenda")
  //   {
      
  //   }
  //   else if(x=="RMinutes")
  //   {
      
  //   }
  // }
















  preview: string = "";
  seldocpath2:any;
  seldoctype2: any;
  progressbar: boolean = false;
  public progress: number;
  doc_change: boolean = false;
  public message: string;
  seldoccat2: string = "";
  uploadFile(event, x) {
    debugger
    this.seldocpath2 = "";
    this.seldoctype2 = "";
    this.showloader = true;
    if (event.target.files && event.target.files[0]) {
      let filetype = event.target.files[0].type;
      let filesize = event.target.files[0].size;
      if (event.target.files.length === 0) {
        return false;
      }
      if (filetype != 'application/pdf' && filetype != 'application/PDF') {
        Swal.fire('info', 'Please upload pdf files only', 'info');
        if (x == "Agenda") {
          this.MOAForm.controls.Agenda.setValue('');
        }
        else if (x == "Minutes") {
          this.MOAForm.controls.Minutes.setValue('');
        }
        else if (x == "RAgenda") {
          this.RMOAForm.controls.RAgenda.setValue('');
        }
        else if (x == "RMinutes") {
          this.RMOAForm.controls.RMinutes.setValue('');
        }
        return false;
      }
      // if (filesize > 10615705) {
      //   Swal.fire('info', 'File size must be upto 10 MB', 'info');
      //   this.RMOAForm.controls.upload.setValue('');
      //   return false;
      // }
      if (filesize > 52428800) {
        Swal.fire('info', 'File size must be upto 50 MB', 'info');
        this.RMOAForm.controls.RMinutes.setValue('');
        this.RMOAForm.controls.RAgenda.setValue('');
        this.MOAForm.controls.Minutes.setValue('');
        this.MOAForm.controls.Agenda.setValue('');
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
      formData.append('file', fileToUpload, fileToUpload.name);
      if(x=="Agenda")
    {
      formData.append('pagename', "MeetingAgenda");
    }
    else if(x=="Minutes")
    {
      formData.append('pagename', "MeetingMinutes");
    }
    else if(x=="RAgenda")
    {
      formData.append('pagename', "ReviewMeetingAgenda");
    }
    else if(x=="RMinutes")
    {
      formData.append('pagename', "ReviewMeetingMinutes");
    }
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
              if (x == "Agenda") {
                this.uploadFinished(event.body, "MeetingAgenda_DOC", x);
              }
              else if (x == "Minutes") {
                this.uploadFinished(event.body, "MeetingMinutes_DOC", x);
              }
              else if (x == "RAgenda") {
                this.uploadFinished(event.body, "ReviewMeetingAgenda_DOC", x);
              }
              else if (x == "RMinutes") {
                this.uploadFinished(event.body, "ReviewMeetingMinutes_DOC", x);
              }
            }
          }
        });
    };
      
    this.showloader = false;
            
  }

  public uploadFinished(event, doctype, x){
    debugger
    if (doctype == 'MeetingAgenda_DOC'){
      this.MOA.Agenda.setValue(event.fullPath);
    }
    else if (doctype == 'MeetingMinutes_DOC'){
      this.MOA.Minutes.setValue(event.fullPath);
    }
    else if (doctype == 'ReviewMeetingAgenda_DOC'){
      this.RMOA.RAgenda.setValue(event.fullPath);
    }
    else if (doctype == 'ReviewMeetingMinutes_DOC'){
      this.RMOA.RMinutes.setValue(event.fullPath);
    }
  }


  hrefdata: any;
 showDocpath: any;
  decryptFile1(filepath) {
    debugger
    this.showloader = true;
    if (filepath) {
      this.service.decryptFile(filepath, "DecryptFile")
        .subscribe(data => {
          let blob: any;
          //console.log(data.docBase64);
  
          if (data.docBase64.includes('application/pdf')) {
            blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");
  
          }
          
          const blobUrl = URL.createObjectURL(blob);
          this.hrefdata = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
          this.showloader = false;
          window.open(blobUrl, '_blank');
          //this.router.navigate([]).then(result => {  window.open(this.hrefdata, '_blank'); });
  
        },
          error => {
            console.log(error);
            this.showDocpath = "";
          });
          
    }
    else
    {
      this.showDocpath = "";
    }
    
    
  }

  AgendaClick(event)
  {
    this.decryptFile1(event.node.data.agenda);
  }
  MinutesClick(event)
  {
    this.decryptFile1(event.node.data.minutes);
  }
  RAgendaClick(event)
  {
    this.decryptFile1(event.node.data.agenda);
  }
  RMinutesClick(event)
  {
    this.decryptFile1(event.node.data.minutes);
  }
  moaEditBool:boolean=false;
  RmoaEditBool:boolean=false;
  moaTrxID:any;
  RmoaTrxID:any;
  EditClick(x)
  {
    debugger
    this.MOAModal.show();
    this.MOA.MeetingType.setValue(x.node.data.seQ_ID);
    this.MOA.MeetingNo.setValue(x.node.data.meetinG_NO);
    this.MOA.Date.setValue(this.datef.parse((x.node.data.date ? x.node.data.date : "").replace("T00:00:00", "")));
    //this.MOA.Date.setValue(event.node.data.date);
    this.moaTrxID = x.node.data.trX_ID;
    this.moaEditBool = true;
  }
  REditClick(x)
  {
    debugger
    this.RMOAModal.show();
    this.RMOA.RMeetingType.setValue(x.node.data.seQ_ID);
    this.RMOA.RDate.setValue(this.datef.parse((x.node.data.date ? x.node.data.date : "").replace("T00:00:00", "")));
    //this.RMOA.RDate.setValue(event.node.data.date);
    this.RmoaTrxID = x.node.data.trX_ID;
    this.RmoaEditBool = true;
  }





















  
  Meetinglist: any;
  RMeetinglist: any;
  RTitle:any;
  AddMeetingType(x) {
    if(x == "MOA")
    {
      this.ReviewMeetingBool = false;
      this.RTitle = "Meeting"
    }else if(x == "RMOA")
    {
      this.ReviewMeetingBool = true;
      this.RTitle = "Review Meeting"
    }
    this.MeetingModal.show();
    this.GetMeetingTypeList("X");
  }
  title:any;
  AddMeetingInsType()
  {
    if(this.ReviewMeetingBool)
    {
      this.title = "Add Review";
    }
    else if(!this.ReviewMeetingBool)
    {
      this.title = "Add";
    }
    this.MeetingEditBool = false;
    this.MeetingForm.reset();
    this.MeetingModal.hide();
    this.MeetingInsModal.show();
  }
  ReviewMeetingBool:boolean;
  GetMeetingTypeList(X) {
    debugger
    this.showloader = true;
    const req = new InputRequest();
    if(this.ReviewMeetingBool || X == "RMOA")
    {
      req.INPUT_01 = "RMEETINGS";
    }
    else if(!this.ReviewMeetingBool || X == "MOA")
    {
      req.INPUT_01 = "MEETINGS";
    }
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if(this.ReviewMeetingBool || X == "RMOA")
        {
          this.RMeetinglist = data.Details;
        }
        else if(!this.ReviewMeetingBool || X == "MOA")
        {
          this.Meetinglist = data.Details;
        }
        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));

  }
  MeetingEditBool:boolean=false;
  MeetingTypeEdit(MeetingID, MeetinNAME, MeetinACT, MeetingType) {
    this.MeetingInsModal.show();
    this.MeetingModal.hide();
    if(this.ReviewMeetingBool)
    {
      this.title = "Edit Review";
    }
    else if(!this.ReviewMeetingBool)
    {
      this.title = "Edit";
    }
    this.MeetingEditBool = true;
    const req = new InputRequest();
    this.Meeting.MeetingTypeName.setValue(MeetinNAME);
    this.Meeting.MeetingTypeStatus.setValue(MeetinACT);
    this.Meeting.MeetingTypeId.setValue(MeetingID);
    this.Meeting.MeetingType.setValue(MeetingType) 
    // this.f.WarehouseEDITId.setValue(CHEID);
    // this.f.WarehouseEDITtype.setValue(CHENAME);
    // this.f.WHactive.setValue(CHEACT.toString());
    // this.MeetingModal.show();
  }









  // MeetingSubmit() {
  //   this.showloader = true;
  //   const req = new InputRequest();
  //   req.INPUT_01 = "MEETINGS";
  //   // req.INPUT_02 = "Id";
  //   // req.INPUT_03 = "status";
  //   // req.INPUT_04 = this.MeetingForm.controls.MeetingTypeRemarks.value;
  //   req.INPUT_05 = this.logUserrole;
  //   req.CALL_SOURCE = "Web";
  //   this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
  //     this.Meetinglist = data.result;
  //     if (this.Meetinglist.StatusCode == "100") {
  //       Swal.fire("success", "Data Updated Successfully", "success");
  //       this.showloader = false;
  //     }
  //     else {
  //       Swal.fire("info", "Data Updation Failed", "info");
  //       this.showloader = false;
  //     }
  //   },
  //     error => console.log(error));
  //   this.showloader = false;
  // }



















  Meetinglist1: any;
  MeetingSubmit() {

    debugger
    if (this.MeetingEditBool) {
      this.showloader = true;
      const req = new InputRequest();
      if (this.ReviewMeetingBool) {
        req.INPUT_01 = "RMEETINGS";
      }
      else if (!this.ReviewMeetingBool) {
        req.INPUT_01 = "MEETINGS";
      }
      req.INPUT_02 = this.MeetingForm.controls.MeetingTypeId.value;
      req.INPUT_03 = this.MeetingForm.controls.MeetingTypeStatus.value;
      req.INPUT_04 = this.MeetingForm.controls.MeetingTypeRemarks.value;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.Meetinglist = data.result;
        if (this.Meetinglist.StatusCode == "100") {
          this.GetMeetingTypeList("X");
          this.MeetingInsModal.hide();
          this.MeetingForm.reset();
          this.MeetingModal.show();
          this.RmoaEditBool = false;
          this.moaEditBool = false;
          Swal.fire("success", "Data Updated Successfully", "success");
          this.showloader = false;
        }
        else {
          this.MeetingInsModal.hide();
          this.MeetingForm.reset();
          this.MeetingModal.show();
          this.RmoaEditBool = false;
          this.moaEditBool = false;
          Swal.fire("info", "Data Updation Failed", "info");
          this.showloader = false;
        }
      },
        error => console.log(error));
    }
    else {
      const req = new InputRequest();
      this.showloader = true;
      if (this.ReviewMeetingBool) {
        req.INPUT_01 = "RMEETINGS";
      }
      else if (!this.ReviewMeetingBool) {
        req.INPUT_01 = "MEETINGS";
      }
      req.INPUT_02 = this.MeetingForm.controls.MeetingTypeName.value;
      req.INPUT_03 = this.MeetingForm.controls.MeetingTypeRemarks.value;
      req.INPUT_04 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.Meetinglist1 = data.result;
        if (this.Meetinglist1.StatusCode == "100") {

          if (this.Meetinglist1.Details[0].rtN_ID == "1") {
            this.GetMeetingTypeList("X");
            this.MeetingInsModal.hide();
            this.MeetingForm.reset();
            this.MeetingModal.show();
            Swal.fire("success", "Data Added Successfully", "success");
            this.showloader = false;
          }
          else {
            this.MeetingInsModal.hide();
            this.MeetingForm.reset();
            this.MeetingModal.show();
            Swal.fire("info", "This Master Is Already Registered", "info");
            this.showloader = false;
          }
        }
        else {
          Swal.fire("info", this.Meetinglist1.StatusMessage, "info");
          this.showloader = false;
        }
      },
        error => console.log(error));
    }
  }

  minDate: string;
  getCurrentDate(): Date {
    return new Date();
  }

}