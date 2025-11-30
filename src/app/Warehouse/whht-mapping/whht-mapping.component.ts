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
  selector: 'app-whht-mapping',
  templateUrl: './whht-mapping.component.html',
  styleUrls: ['./whht-mapping.component.css']
})
export class WhhtMappingComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");  
  logUserName: string = sessionStorage.getItem("logUserCode");

  showloader: boolean = true;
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
  message: string = "";
  UploadDocType: string = "";
  UploadDocPath: string = "";
  

  PanPattern = "[A-Z]{5}[0-9]{4}[A-Z]{1}";
  GstPattern = "^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$";
  IFSCPattern = "^[A-Z]{4}0[A-Z0-9]{6}$";
  mapdocumentpath: any;
  vcomname: string = "";
  voffname: string = "";
  vmobile: string = "";
  vemail: string = "";
  vstartdate: string = "";
  venddate: string = "";
  vOSR:string="";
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
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer' },
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME', cellRenderer: 'actionrender' },
    { headerName: 'Contractor Name', width: 200, field: 'contacT_NAME' },
    { headerName: 'Authorized Person Name ', width: 200, field: 'officiaL_NAME' },
    { headerName: 'Warehouse Address', width: 200, field: 'address' },
    { headerName: 'Regional Office', width: 120, field: 'region' },
    { headerName: 'Warehouse Type', width: 120, field: 'warehousE_TYPE' },
    { headerName: 'Total Storage Capacity', width: 170, field: 'totaL_STORAGE' },
    { headerName: 'Status', width: 100, field: 'iS_ACTIVE' },
    { headerName: 'Action',unSortIcon: false, width: 70, hide: (this.IsPerAdd != "1"), cellRenderer: 'buttonRenderer' }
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
    let ain="";  let upl="";
    if (this.IsPerUpdate == "1")
      edithtml = '<span class="dropdown-item text-center EditClick"><i class="fa fa-pencil-square-o">Add</i></span>';
    if (this.IsPerView == "1")
      viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye">View</i></span>';
    if (this.IsPerUpdate == "1")
    ain = '<span class="dropdown-item text-center ainClick"><i class="fa fa-times-circle-o">Inactive</i></span>';

    if (this.IsPerUpdate == "1")
    upl = '<span class="dropdown-item text-center uploadClick"><i class="fa fa-ellipsis-v">Techinical Bid Document</i></span>';
    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {

        var eSpan3 = document.createElement('div');

        // if (params.data.hT_STATUS == "0") {
        //   ain="";
            
        // }
        if(params.data.hT_STATUS == "0")
        {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + edithtml + 
          '</div>';
        }
        else  if(params.data.biD_STATUS != "1")
        {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">'+  viewhtml + ain  + upl + 
          '</div>';
        }
        else{
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +  viewhtml + ain +
          '</div>';
        }


         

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
      if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.ViewHT(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center ainClick" || params.event.target.classList.value == "fa fa-times-circle-o") {
        this.Inactive(params);
      }

      if (params.event.target.classList.value == "dropdown-item text-center uploadClick" || params.event.target.classList.value == "fa fa-ellipsis-v") {
        this.Upload(params);
      }
       

    }
    if (params.colDef.cellRenderer == "buttonRenderer") {
      this.HistoryHT(params);
    }
  }

  @ViewChild('agGrid') public agGrid: AgGridAngular;
  @ViewChild('editModal') public editModal: ModalDirective;
  @ViewChild('historyModal') public historyModal: ModalDirective;
  @ViewChild('viewModal') public viewModal: ModalDirective;
  @ViewChild('DetailList') public DetailList: ModalDirective;
  @ViewChild('FilesList') public FilesList: ModalDirective;
  @ViewChild('previewModal') public previewModal: ModalDirective;
  @ViewChild('BidDoc') public BidDoc: ModalDirective;
  
  ngOnInit(): void {
    let now: Date = new Date();

    this.HTMappingForm = this.formBuilder.group({
      HTComName: [null, Validators.required],
      StartDate: ['', Validators.required],
      EndDate: ['', Validators.required],
      OSR: ['', Validators.required],
      TransportPrice: ['', Validators.required],
      OutDoc: [''],
      oldOutDoc: [''],
      WHCode: [''],
      hmservices: new FormArray([
        this.formBuilder.group({
          ServiceName: [null, Validators.required],
          HMPrice: ['', Validators.required],
          HMUptoKg: ['', Validators.required],
          upmore: ['', Validators.required],
        })
      ]),
      tsservices: new FormArray([
        this.formBuilder.group({
          TrasportName: [null],
          TransportPrice: ['']
        })
      ]),
    });
    this.LoadContractors();
    this.LoadHMServices();
    this.LoadTSServices();
    this.LoadData();
  }

  get reg() { return this.HTMappingForm.controls; }
  get h() { return this.reg.hmservices as FormArray; }
  get t() { return this.reg.tsservices as FormArray; }

  AddHmService() {
    this.h.push(this.formBuilder.group({
      ServiceName: [null, Validators.required],
      HMPrice: ['', Validators.required],
      HMUptoKg: ['', Validators.required],
      upmore: ['', Validators.required],
    }));
  }

  RemoveHmService(index) {
    this.h.removeAt(index);
  }
  inatag:boolean=false;
  Inactive(row)
  { 
this.inatag=true;
    this.GetContractDetails(row, 'view');
 
  }


  ActiveInactive()

  {
    Swal.fire({
      title: 'Are you sure you want to Inactive the warehouse H&T Contractor Mapping?',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Inactive',
      denyButtonText: `Don't Inactive`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {  
        this.InactiveHT();
      } else if (result.isDenied) {
        return false
      }
    })   
  }
  AddTSService() {
    this.t.push(this.formBuilder.group({
      TrasportName: [null],
      TransportPrice: ['']
    }));
  }

  RemoveTSService(index) {
    this.t.removeAt(index);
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
    req.INPUT_34=this.workLocationCode;
    req.INPUT_02=this.logUserrole;
    req.INPUT_03=this.logUserName;
    this.service.postData(req, "GetWH_List").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.oursources = data.Details;
        this.gridApi.setRowData(this.oursources);
      }
    },
      error => console.log(error));

  }
  mob_uid_validate(mobilephone) {
    if (mobilephone.length === 10)
      this.Emp_mob_isvalid = this.uidservice.validatemob(mobilephone);
  }

  AddHT() {
    this.modeltitle = "Add";
    this.resetallData();
    this.isSubmit = false;
    this.isEdit = false;
    this.progress = 0;
    this.message = "";
    this.AddHmService();
    this.Authstatus = "";
    this.editModal.show();
  }

  HistoryHT(row) {
    this.showloader = true;
 const req = new InputRequest();  
    if (row == 'all') {
      this.isEdit = true;
      req.INPUT_01 = null;
    }
    else {
      this.isEdit = false;
      req.INPUT_01 = row.data.warehousE_CODE;
    }

    //req.INPUT_02 = "OUTSOURCING";

    this.service.postData(req, "GetHTMapHistoryDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.wh_history = data.Details;

        for (let i = 0; i < this.wh_history.length; i++) {
          let colname = this.wh_history[i].columN_NAME;
          let oldvalue = this.wh_history[i].olD_VALUE;
          let newvalue = this.wh_history[i].neW_VALUE;
          if ((colname == "AGREMENT_DOCUMENT") && oldvalue) {
            this.decryptHistoryFile(oldvalue, i, 'oldvalue');
          }
          if ((colname == "AGREMENT_DOCUMENT") && newvalue) {
            this.decryptHistoryFile(newvalue, i, 'newvalue');
          }
        }

        this.historyModal.show();
      }

    },
      error => console.log(error));


  }

  EditHT(row) {
    this.inatag=false;

    if(row.data.hT_STATUS == "1")
    {
      Swal.fire('warning'," This Warehouse Was Already Mapped With H&T Contractor", 'warning'); return;
    }
    this.isEdit = false;
    this.isSubmit = false;
    this.modeltitle = "Add";
    this.resetallData();
   // this.AddHmService();
    //this.AddTSService();
    this.reg.WHCode.setValue(row.data.warehousE_CODE);
    //this.GetContractDetails(row, 'edit');
    this.Authstatus = "";
    this.GetHMServiceslist();
    this.editModal.show();
  }

  ViewHT(row) {
   
    if(row.data.hT_STATUS == "0")
    {
      Swal.fire('warning',"Warehouse And H&T Contractor Mapping Was Pending", 'warning'); return;
    }
    this.inatag=false;
    this.GetContractDetails(row, 'view');
  }
hamalieslist:any[];
WHID:any;
contacT_NAME:any;osR_PERCENTAGE:any;starT_DATE:any;enD_DATE:any;
  GetContractDetails(row, ptype: string) {
    this.showloader = true;
    const rtype: string = ptype;
    const req = new InputRequest();  
    req.INPUT_01 = row.data.warehousE_CODE;
    this.WHID=row.data.warehousE_CODE;
   
    this.service.postData(req, "GetHTMappingDetails").subscribe(data => {
      this.showloader = false; 
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
       
        this.contacT_NAME=data.Details[0].contacT_NAME
        this.osR_PERCENTAGE=data.Details[0].osR_PERCENTAGE
        this.starT_DATE=data.Details[0].starT_DATE
        this.enD_DATE=data.Details[0].enD_DATE
       this.hamalieslist= data.Details;
        if (rtype == 'edit')
          this.FillEditContractDetails(data.Details);
        else if (rtype == 'view')
          this.FillViewContractDetails(data.Details);
      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
      }

    },
      error => console.log(error));
  }


  resetallData() {
    this.HTMappingForm.reset();
    this.h.clear();
    this.h.reset();
    this.t.clear();
    this.t.reset();
    this.progress = 0;
    this.message = "";
    this.UploadDocType = "";
    this.UploadDocPath = "";
  }

  FillEditContractDetails(data) {
    this.reg.HTCode.setValue(data.hT_REGISTRATION_ID)
    this.reg.HTComName.setValue(data.contacT_NAME);
    this.reg.OffiName.setValue(data.officiaL_NAME);
    this.reg.CMobile.setValue(data.mobileno);
    this.reg.CEmail.setValue(data.emaiL_ADDRESS);
    this.reg.StartDate.setValue(this.datef.parse((data.starT_DATE ? data.starT_DATE : "").replace("T00:00:00", "")))
    this.reg.EndDate.setValue(this.datef.parse((data.enD_DATE ? data.enD_DATE : "").replace("T00:00:00", "")))
    this.reg.PANNo.setValue(data.paN_NO);
    this.reg.GSTNo.setValue(data.gstiN_NO);
    this.reg.NState.setValue(data.statE_CODE);
    this.reg.NDistrict.setValue(data.districT_CODE)
    this.reg.NArea.setValue(data.ruraL_URBAN)

    this.DistrictChange();
    this.reg.NMandal.setValue(data.mmC_CODE);

    this.MandalChange();
    this.reg.NVillage.setValue(data.warD_VILLAGE_CODE);

    this.reg.NHNO.setValue(data.dooR_NO);
    this.reg.NStrName.setValue(data.streaT_NAME);
    this.reg.NLandmark.setValue(data.lanD_MARK);
    this.reg.NPincode.setValue(data.pincode);
    this.reg.oldOutDoc.setValue(data.agremenT_DOCUMENT);
    this.reg.IsOutActive.setValue(data.iS_ACTIVE)
    this.reg.OutRemarks.setValue(data.remarks)

    this.editModal.show();
  }

  FillViewContractDetails(data) {

    this.vhamalies = data.filter(x => x.hamalieS_TRANSPORT_ID == 1);
    this.vtransports = data.filter(x => x.hamalieS_TRANSPORT_ID == 2);

    this.vcomname = data[0].contacT_NAME;
    this.vstartdate = data[0].starT_DATE;
    this.venddate = data[0].enD_DATE;
    this.vOSR = data[0].osR_PERCENTAGE;
     data[0].agremenT_DOCUMENT ? (this.decryptFile2(data[0].agremenT_DOCUMENT, "view")) : "";
     data[0].technicaL_BID ? (this.decryptFile2(data[0].technicaL_BID, "view2")) : "";
     

    this.viewModal.show();
  }
  mapdocumentpath2:any;
   
  decryptFile2(filepath, Doctype) {
    if (filepath) {
      this.service.decryptFile(filepath, "DecryptFile")
        .subscribe(data => {

          if (Doctype == "view") {
            this.mapdocumentpath = "";
            const blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");
            const blobUrl = URL.createObjectURL(blob);
            this.mapdocumentpath = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
            

          }
          if (Doctype == "view2") {
            this.mapdocumentpath2 = "";
            const blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");
            const blobUrl = URL.createObjectURL(blob);
            this.mapdocumentpath2 = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
            

          }
          

        },
          error => {
            console.log(error);
          
            this.mapdocumentpath = "";
            this.mapdocumentpath2 = "";

          });
    }
    else
       {}
  }

  CloseEditModal() {
    this.LoadData();
    this.editModal.hide();
  }

  SubmitHTDetails() {
    this.isSubmit = true;

    debugger;
    // stop here if form is invalid
    if (this.HTMappingForm.invalid) {
      return false;
    }
    if(!this.UploadDocPath)
    {
      Swal.fire('warning', "Please Upload Document", 'warning');
      return false;
    }

    if (this.datef.GreaterDate(this.reg.StartDate.value, this.reg.EndDate.value)) {
      Swal.fire('warning', "End Date Should be greater than Start Date", 'warning');
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();  

    let seridlist: string[] = [];
    let sertypelist: string[] = [];
    let serpricelist: string[] = [];
    let serweitlist: string[] = [];
    let sercatlist: string[] = [];
    let seruptolist: string[] = [];

    for (let i = 0; i < this.h.length; i++) {
      seridlist.push(this.h.value[i].ServiceName.split(":")[0]);
      sertypelist.push(this.h.value[i].ServiceName.split(":")[1]);
      sercatlist.push(this.h.value[i].ServiceName.split(":")[2]);
      serpricelist.push(this.h.value[i].HMPrice);
      serweitlist.push(this.h.value[i].HMUptoKg);
      seruptolist.push(this.h.value[i].upmore);
     
    }
   // for (let i = 0; i < this.t.length; i++) {
      seridlist.push("HT00019")//this.t.value[i].TrasportName.split(":")[0]);
      sertypelist.push("2");
      sercatlist.push("Inward");   //this.t.value[i].TrasportName.split(":")[2];
      serpricelist.push(this.reg.TransportPrice.value);  //this.t.value[i].TransportPrice
      serweitlist.push("");
      seruptolist.push("");
   // }

   

    req.INPUT_01 = this.reg.WHCode.value;
    req.INPUT_02 = this.reg.HTComName.value.split(":")[0];
    req.INPUT_03 =  sercatlist.join(',');  //this.reg.HTComName.value.split(":")[1];
    req.INPUT_04 = this.datef.format(this.reg.StartDate.value);
    req.INPUT_05 = this.datef.format(this.reg.EndDate.value);
    req.INPUT_06 = seridlist.join(',');
    req.INPUT_07 =    serpricelist.join(',');
    req.INPUT_08 = serweitlist.join(',');
    req.INPUT_09 = sertypelist.join(',');
    req.INPUT_10 = this.reg.OSR.value;
    req.INPUT_11 = this.UploadDocPath;
    req.INPUT_12 = seruptolist.join(',');

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SaveWHHTMapping").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Warehouse And H&T Contractor Mapping Details Saved Successfully !!!", 'success');
        this.editModal.hide();
        this.LoadData();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }

  InactiveHT() {
    this.isSubmit = true;
    // stop here if form is invalid
   
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 =this.WHID; 
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "InactiveHTDetails").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Inactivated Warehouse and H&T Contractor Successfully", 'success');
        this.LoadData();
        this.viewModal.hide();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }

  UpdateHTDetails() {
    this.isSubmit = true;
    // stop here if form is invalid
    if (this.HTMappingForm.invalid) {
      return false;
    }

    if (!this.Emp_mob_isvalid) {
      return false;
    }

    if (this.reg.IsOutActive.value == "0" && !this.reg.OutRemarks.value) {
      Swal.fire('warning', "Remarks is Required ", 'warning');
      return false;
    }

    if (this.datef.GreaterDate(this.reg.StartDate.value, this.reg.EndDate.value)) {
      Swal.fire('warning', "End Date Should be greater than Start Date", 'warning');
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.reg.NHNO.value;
    req.INPUT_02 = this.reg.NState.value;
    req.INPUT_03 = this.reg.NDistrict.value;
    req.INPUT_04 = this.reg.NMandal.value;
    req.INPUT_05 = this.reg.NVillage.value;
    req.INPUT_06 = this.reg.NArea.value;
    req.INPUT_07 = this.reg.NStrName.value;
    req.INPUT_08 = this.reg.NLandmark.value;
    req.INPUT_09 = this.reg.NPincode.value;
    req.INPUT_10 = this.UploadDocPath ? this.UploadDocPath : this.reg.oldOutDoc.value;
    req.INPUT_11 = this.reg.CMobile.value;
    req.INPUT_12 = this.reg.CEmail.value;
    req.INPUT_13 = this.reg.HTCode.value;
    req.INPUT_14 = this.reg.OutRemarks.value;
    req.INPUT_15 = this.reg.IsOutActive.value;


    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "UpdateHTDetails").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Outsourcing Agency Details Updated Successfully !!!", 'success');
        this.LoadData();
        this.editModal.hide();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }

  uploadFile(event) {

    this.message = "";
    this.UploadDocType = "";
    this.UploadDocPath = "";
    if (event.target.files && event.target.files[0]) {
      let filetype = event.target.files[0].type;
      let filesize = event.target.files[0].size;
      let doctype = "";
      if (event.target.files.length === 0) {
        return false;
      }
      if (filetype != 'application/pdf' && filetype != 'application/PDF') {
        Swal.fire('info', 'Please uploadpdf files only', 'info');
        return false;
      }

      if (filetype != 'image/jpeg' || filetype != 'image/png')
        doctype = 'IMAGE';
      else
        doctype = 'PDF';

      if (filesize > 2615705) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        return false;
      }

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();


      formData.append('file', fileToUpload, fileToUpload.name);

      formData.append('regid', "HTContracts");
      formData.append('category', this.reg.PANNo.value);
      formData.append('pagename', "HTContracts");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
             doctype = '';
            this.progress = 0;
            //this.progressbar=false;
           // this.Rdoc_change1=false;

            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
else{
     
          if (event.type === HttpEventType.UploadProgress)

            this.progress = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {
            this.message = 'Upload success.';
            this.UploadDocType = doctype;

            this.uploadFinished(event.body);
          }
        }
        });
    }
  }

  public createImgPath = (serverPath: string) => {

    return `${this.service.filebaseUrl.replace("api/FilesUpload", "")}${serverPath}`;

  }

  public uploadFinished = (event) => {
    this.UploadDocPath = event.fullPath;
  }

  LoadContractors() {
    const req = new InputRequest();  
    this.service.postData(req, "GetHTContractorsDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.htlist = data.Details;
      }
    },
      error => console.log(error));
  }

  LoadHMServices() {
    const req = new InputRequest();  
    req.INPUT_01 = "1";
    this.service.postData(req, "GetHTServicesDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.hmlist = data.Details;
      }
    },
      error => console.log(error));
  }

  LoadTSServices() {
    const req = new InputRequest();  
    req.INPUT_01 = "2";
    this.service.postData(req, "GetHTServicesDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.tslist = data.Details;
      }
    },
      error => console.log(error));
  }

  DistrictChange() {
    this.nmandals = [];
    this.nvillages = [];
    this.reg.NMandal.setValue(null);
    this.reg.NVillage.setValue(null);
    if (this.reg.NDistrict.value && this.reg.NArea.value) {
      this.LoadMandals(this.reg.NDistrict.value, this.reg.NArea.value)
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
        this.nmandals = data.Details;
      }

    },
      error => console.log(error));
  }

  MandalChange() {
    this.nvillages = [];
    this.reg.NVillage.setValue(null);
    if (this.reg.NDistrict.value && this.reg.NMandal.value) {
      this.LoadVillages(this.reg.NDistrict.value, this.reg.NMandal.value)
    }
  }

  LoadVillages(distval: string, manval: string) {
    this.showloader = true;
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_02": distval, "INPUT_03": manval }

    this.service.postData(obj, "GetVillages").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.nvillages = data.Details;
      }

    },
      error => console.log(error));
  }

  viewPDF(input): void {
    let pdfWindow = window.open('', '_blank')
    pdfWindow.document.write(`<iframe width='100%' height='100%' src='${encodeURI(input)}'></iframe>`)
  }

  decryptFile(filepath, vtype) {
    const docvtype = vtype;
    if (filepath) {
      this.service.decryptFile(filepath, "DecryptFile")
        .subscribe(data => {

          if (docvtype == 'view')
            this.vdocumentpath = data.docBase64;
        },
          error => {
            console.log(error);

          });
    }

  }

  decryptHistoryFile(filepath, i, ftype) {
    const coltype: string = ftype;
    const indx = i;
    if (coltype == 'oldvalue')
      this.wh_history[indx].olD_VALUE = "";
    else
      this.wh_history[indx].neW_VALUE = "";

    if (filepath) {
      this.service.decryptFile(filepath, "DecryptFile")
        .subscribe(data => {

          if (coltype == 'oldvalue')
            this.wh_history[indx].olD_VALUE = data.docBase64;
          else
            this.wh_history[indx].neW_VALUE = data.docBase64;
        })
    }
  };

  //// DigiLocker code
  CallDigilock() {
    if (!this.FilesDD && !this.UploadFilesDD) {
      this.showloader = true;
      var pagename = "WHHT_Mapping";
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
  hmserviceslist:any[];
   GetHMServiceslist() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = null;
    req.INPUT_02 = "ACTIVE";
    this.service.postData(req, "GetHamaliesServices").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.hmserviceslist = data.Details;
        const hdata = data.Details;
        this.FillHamaliServices(hdata);

      }

    },
      error => console.log(error));

  }

  servdd:boolean=true;
  FillHamaliServices(hamaliData: any) {
  
    debugger;

    for (let i = 0; i < hamaliData.length; i++) 
    {
      this.h.push(this.formBuilder.group({
        ServiceName: [null, Validators.required],
        HMPrice: ['', Validators.required],
        HMUptoKg: ['', Validators.required],
        upmore: ['', Validators.required],
      }));
      
    
      

        this.h.controls[i].patchValue({

          ServiceName: hamaliData[i].servicE_ID +":"+hamaliData[i].hamalieS_TRANSPORT +":"+hamaliData[i].servicE_TYPE ,
        // ServiceName: hamaliData[i].servicE_NAME,
          HMPrice: hamaliData[i].rate,
          HMUptoKg: hamaliData[i].uptO_KG,
          upmore: hamaliData[i].uptO_MORE,
           
        }); 
    }

  }

  seldocpath:any;
  seldoctype:any;
  seldoccat:any;
  preview:any;
  
  uploadFileM(event) {

    this.message = "";
    this.UploadDocType = "";
    this.seldocpath = "";
    this.seldoctype = "";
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
        this.seldoctype = 'IMAGE';
      else
        this.seldoctype = 'PDF';

      // if (filesize > 2615705) {
      //   Swal.fire('info', 'File size must be upto 2 MB', 'info');
      //   return false;
      // }

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat);
          const blobUrl = URL.createObjectURL(blob);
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

      formData.append('regid', "HTContracts");
      formData.append('category', "HTContracts");
      formData.append('pagename', "HTContracts");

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
            this.message = 'Upload success.';
            this.UploadDocType = this.seldoctype;

            this.uploadFinished(event.body);
          }
        }

        });
    }
  }

  Docpriview(val) {
 
    this.previewModal.show();

  }
  UploadBidDOc()
  {
    this.isSubmit = true;
    // stop here if form is invalid
    

    if (!this.UploadDocPath) {
      Swal.fire('warning', "Please Upload The Document", 'warning');
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.warehousE_CODE
    req.INPUT_02 = this.hT_REGISTRATION_ID
    req.INPUT_03 = this.UploadDocPath;
    req.DIRECTION_ID="37";
    req.TYPEID="102";
    


    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Bid DOcument Updated Successfully !!!", 'success');
        this.LoadData();
        this.BidDoc.hide();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }
  hT_REGISTRATION_ID:any;
  warehousE_CODE:any;
  Upload(row)
{
  this.hT_REGISTRATION_ID="";
  this.warehousE_CODE="";

  this.hT_REGISTRATION_ID=row.data.hT_REGISTRATION_ID;
  this.warehousE_CODE=row.data.warehousE_CODE;

  this.message = "";
    this.UploadDocType = "";
    this.seldocpath = "";
    this.seldoctype = "";
    this.progress=0;
    this.UploadDocPath="";
  this.BidDoc.show();
}
}
