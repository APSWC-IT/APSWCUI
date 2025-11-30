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
import { TmplAstRecursiveVisitor } from '@angular/compiler';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { DomSanitizer } from '@angular/platform-browser';
import { DigiServices } from 'src/app/Services/Digilocker.services';

@Component({
  selector: 'app-chemical-management',
  templateUrl: './chemical-management.component.html',
  styleUrls: ['./chemical-management.component.css']
})
export class ChemicalManagementComponent implements OnInit {

  loguser: string = sessionStorage.getItem('logUserCode');
  loguserrole: string = sessionStorage.getItem('logUserrole');
  ispwdchanged: string = sessionStorage.getItem('logUserisChnagePassword');
  loguserid: string = sessionStorage.getItem('logUserworkLocationCode');
  Worklocname = sessionStorage.getItem('logUserworkLocationName');
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  logUserworkLocationCode: string = sessionStorage.getItem("logUserworkLocationCode");

  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer' },
    { headerName: 'WareHouse Name', width: 200, field: 'warehousE_NAME', cellRenderer: 'actionrender' },
    { headerName: 'Status', width: 200, field: 'statuS_TEXT', },

    { headerName: 'Sub Category Name', width: 200, field: 'subcategorY_NAME', },
    { headerName: 'No. of Units', width: 150, field: 'nO_OF_UNITS', },
    { headerName: 'Purchase Date', width: 150, field: 'purchasE_DATE', },
    { headerName: 'Expiry Date', width: 200, field: 'expirY_DATE', },
    { headerName: 'Maintenance Status', width: 300, field: 'maintenancE_STATUS', },
    { headerName: 'Maintenance upto', width: 300, field: 'maintenancE_UPTO', },
    { headerName: 'Inserted On', width: 300, field: 'inserteD_ON', },
    { headerName: 'Inserted By', width: 300, field: 'inserteD_BY', },
    {
      headerName: 'Action', field: 'value', hide: (this.IsPerAdd != "1"), floatingFilter: false, cellRenderer: 'buttonRenderer',
      cellRendererParams: {
        CancelClick: this.View.bind(this),
      },
    },
  ];

  preview: string = '';
  seldocpath: any;
  seldoctype: string = '';
  seldoccat: string = '';
  edDtl: boolean = true;
  fdDtl: boolean = false;
  submitted: boolean = false;
  showloader: boolean = false;
  previewdetails: boolean = true;
  next: boolean = true;
  AssetList: any[];
  NgbDateStruct: any;
  MaintenanceAvailableList: any[];
  imgesarr = [];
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
  frameworkComponents: any;
  public components;
  DeadStockList: any[];
  SectionID: any;
  showMaintenance: boolean = false;

  loc: boolean = false;

  Image: any;
  Document: any;
  public defaultColDef;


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


  sersubcat: any;
  units: any;
  serial: any;
  rate: any;
  purchase: any;
  expire: any;
  maintenance: any;
  maintenancedate: any;
  constructor(
    private router: Router,
    private service: CommonServices,
    private fb: FormBuilder,
    private datef: CustomDateParserFormatter,
    private digiservice: DigiServices,

    private sanitizer: DomSanitizer
  ) {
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
      buttonRenderer: DSButtonRendererComponent,
    };
    // this.components = {
    //   rowIdRenderer: function (params) {
    //     return '' + (params.rowIndex + 1);
    //   },
    // };
    //this.imgesarr.push({simages:""});


    let edithtml = "";
    let viewhtml = "";

    let sendhtml = "";
    let cancelhtml = "";
    let pushbackhtml = "";
    let donehtml = "";

    if (this.IsPerUpdate == "1") {
      edithtml = '<span class="dropdown-item text-center ApproveClick"><img src="assets/app-assets/images/approve-reject.svg" width="20"> Approve/Reject</span>';

      sendhtml = '<span class="dropdown-item text-center SendClicked"><i class="fa fa-paper-plane"></i> Send</span>';
      cancelhtml = '<span class="dropdown-item text-center Cancelclicked"><i class="fa fa-times"></i> Cancel</span>';
      pushbackhtml = '<span class="dropdown-item text-center PushbackClicked"><img src="assets/app-assets/images/push-back.svg" width="16"> Pushback</span>';

    }
    if (this.IsPerView == "1") {
      viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
        '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>';

      donehtml = '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>';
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
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + sendhtml + cancelhtml + viewhtml +

              '</div>';
          }

          else {

            if (params.data.approveD_STATUS == "1") {

              eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
                '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">'

              '</div>';
            }
            else {

              eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
                '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + viewhtml +

                '</div>';
            }
          }
        }
        if (params.data.geT_STATUS == "APPROVAL") {

          if (params.data.approvE_STATUS == "0" || params.data.approvE_STATUS == "1") {

            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + edithtml + viewhtml + pushbackhtml +
              '</div>';
          }


          if (params.data.approvE_STATUS == "3") {
            eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
              '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + viewhtml +


              '</div>';
          }

        }

        if (params.data.geT_STATUS == "DONE") {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + donehtml +

            '</div>';

        }
        return eSpan3;
      },
    }
  }

  @ViewChild('addModal') public addModal: ModalDirective;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('viewModal') public viewModal: ModalDirective;
  @ViewChild('previewModal') public previewModal: ModalDirective;
  @ViewChild('DetailList') public DetailList: ModalDirective;
  @ViewChild('FilesList') public FilesList: ModalDirective;
  @ViewChild('mrPreviewModal1') public mrPreviewModal1: ModalDirective;
  @ViewChild('SendApprovalModal') public SendApprovalModal: ModalDirective;
  @ViewChild('apprModal1') public apprModal1: ModalDirective;

  @ViewChild('cancelapprModal') public cancelapprModal: ModalDirective;

  minDate: any;
  rtype:boolean=false;
  ngOnInit(): void {
    let now: Date = new Date();
    this.NgbDateStruct = {
      year: now.getFullYear(),
      month: now.getMonth() + 1,
      day: now.getDate(),
    };

    const current = new Date();
    this.minDate = {
      year: current.getFullYear(),
      month: current.getMonth() + 1,
      day: current.getDate()
    };
    this.MaintenanceAvailableMethod();
    // this.GetCategoryDropdown();

    this.LoadLocationTypes();
    this.LoadAssetsList("REQUEST");
    this.LoadLocations();

    if(this.loguserid.includes("H"))
    {
      this.rtype=true;
    }
    else  
      this.rtype=true;
  }

  View(CancelRcd) {
    this.Image = '';
    this.Document = '';
    //CancelRcd.rowData.doC_PATH ? (this.decryptFile(CancelRcd.rowData.doC_PATH, "DS_DOC")) : "";
    //CancelRcd.rowData.imagE_PATH ? (this.decryptFile(CancelRcd.rowData.imagE_PATH, "DS_PHOTO")) : "";
    this.viewModal.show();
  }

  MaintenanceAvailableMethod() {
    this.MaintenanceAvailableList = [
      { MainID: '0', MainName: 'Yes' },
      { MainID: '1', MainName: 'No' },
    ];
  }

  ChangeMaintenance(a) {
    if (a == '0') {
      this.showMaintenance = true;
    } else if (a == '1') {
      this.showMaintenance = false;
    }
  }

  LoadAssetsList(val) {
    this.showloader = true;
    const req = new InputRequest();

    req.INPUT_01 = 'ASSET_MANAGEMENT';
    req.INPUT_02 = this.loguser;
    req.INPUT_03 = val;
   req.INPUT_04 = sessionStorage.getItem("logUserworkLocationCode");
    this.AssetList = [];
    this.service.postData(req, 'GetChemicalDetails').subscribe(
      (data) => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == '100') {
          this.AssetList = data.Details;
          this.gridApi.setRowData(this.AssetList);
          console.log(this.AssetList);
        } else {
          this.gridApi.setRowData(this.AssetList);
          // Swal.fire(
          //   'warning',
          //   'Assets not submitted for this Warehouse',
          //   'warning'
          // );
        }
      },
      (error) => console.log(error)
    );
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.AssetList);
  }

  GetSectionDropdown() {
    this.showloader = true;

    const req = new InputRequest();
    req.INPUT_01 = 'SECTION_DD';
    this.service.postData(req, 'GetDeadStockDetails').subscribe(
      (data) => {
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == '100') {
          this.sectiondd = data.Details;
          this.showloader = false;
        } else {
          this.showloader = false;

          Swal.fire('info', data.StatusMessage, 'info');
        }
      },
      (error) => console.log(error)
    );
  }

  Maintaindiv: boolean = false;


  GetCategoryDropdown() {
    this.showloader = true;

    const req = new InputRequest();
    req.INPUT_01 = 'CATEGORY_DD';
    this.service.postData(req, 'GetDeadStockDetails').subscribe(
      (data) => {
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == '100') {
          this.categorydd = data.Details;
          this.showloader = false;
          console.log(this.categorydd);
        } else {
          this.showloader = false;

          Swal.fire('info', 'Category Dropdown loading failed', 'info');
        }
      },
      (error) => console.log(error)
    );
  }

  GetSubCategoryDropdown(val) {
    this.showloader = true;
    //this.subf.AddSubCategory.setValue("");
    const req = new InputRequest();

    if (val == "Asset") {
      this.Maintaindiv = true;
    }
    else {
      this.Maintaindiv = false;
      req.INPUT_01 = "CHEMICALS";
    }

    this.service
      .postData(req, 'GetAssetmanagementSubcategoryDetails')
      .subscribe(
        (data) => {
          if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == '100') {
            this.SubCategorydd = data.Details;
            this.showloader = false;
            //this.SectionID=data.Details[0]["wM_SECTION"];
            console.log(this.SubCategorydd);
          } else {
            this.showloader = false;

            Swal.fire('info', 'Sub Category Dropdown loading failed', 'info');
          }
        },
        (error) => console.log(error)
      );
  }
  dataclicked(params) {
    //buttonRenderer
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center ApproveClick" || params.event.target.classList.value == "fa fa-close") {
        this.viewclicked1(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center historyClick" || params.event.target.classList.value == "fa fa-history") {
        this.History(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-history") {
        this.viewclicked(params);
      }

      else if (params.event.target.classList.value == "dropdown-item text-center SendClicked" || params.event.target.classList.value == "fa fa-history") {
        this.sendclicked(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center Cancelclicked" || params.event.target.classList.value == "fa fa-history") {
        this.cancelclicked(params);
      }




      else if (params.event.target.classList.value == "dropdown-item text-center PushbackClicked" || params.event.target.classList.value == "fa fa-history") {
        this.pushbackClicked1(params);
      }
    }

  }

  get subf() {
    return this.AssetManagementAddForm.controls;
  }

  get f() {
    return this.subf.commodities as FormArray;
  }

  //get f() { return this.subf.commodities as FormArray; }

  // AssetManagementAddForm = this.formBuilder.group({
  //   commodities: new FormArray([
  //     this.formBuilder.group({

  //     })
  //   ])

  // })

  AssetManagementAddForm = this.fb.group({
    // AddCategory: ['', Validators.required],

    AddSubCategory: ['', Validators.required],

    AddNoOfUnits: ['', Validators.required],
    PurchasedDate: ['', Validators.required],
    ExpiryDate: [''],
    obp: [''],
    MaintenanceAvailable: [''],
    Maintenanceupto: [''],
    Base64Image: [''],
    StockDOC: [''],
    ImagePath: [''],
    Editactive: [''],
    EditReason: [''],
    SerialNo: [''],
    RateUnit: [''],
    AddRemarks: [''],
    LocationName: [''],
    Godown: [''], Compart: [''],
    PROCEDING_DATE: [''],
    LoanRemarks: [''],
    action: [''],
    Priority: [''],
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

  sendApprovalform = this.fb.group({
    sdWorkLocType: [''],
    sdSectionName: [''],
    sdDesigName: [''],
    sdOffName: [''],
    sdoffremarks: [''],
    SENDDUE_DATE: [null],
    Saction: [null],
    SPriority: [null],
    SRemarks: ['']
  });

  AssetManagementViewForm = this.fb.group({
    // AddCategory: ['', Validators.required],

    srDUEDATE: [''],
    engApproverej: [''],
    engWorkLocType: [''],
    engSectionName: [''],
    engDesigName: [''],
    engOffName: [''],
    engoffremarks: [''],

    action: [''],
    Priority: [''],
    DATERemarks: ['']
  });

  get asset() {
    return this.AssetManagementAddForm.controls;
  }


  get assetv() {
    return this.AssetManagementViewForm.controls;
  }
  get im() {
    return this.asset.images as FormArray;
  }

  AddImage() {
    this.im.push(
      this.fb.group({
        ImagePath: [''],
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

  AddDeadStock(val) {
    if (val == "Asset") {
      this.Maintaindiv = true;
    }
    else {
      this.Maintaindiv = false;
    }
    this.GetSubCategoryDropdown(val);
    this.ImageDocClear();
    this.AssetManagementAddForm.reset();
    this.im.clear();
    this.im.reset();


    this.Authstatus = 0;
    this.Docpath = "";
    this.UploadFilesDD = "";
    this.FilesDD = "";

    this.AddImage();
    this.addModal.show();
    this.submitted = false;
    this.fdDtl = false;
    this.edDtl = true;
  }
 
  SubmitpurchaseDetails()
  {
    const req = new InputRequest();
    if (!this.subf.LocationName.value) {
      Swal.fire('error', 'select  Storage Location Name', 'error');
      return false;
    }

    //req.DIRECTION_ID="34";
    req.TYPEID="119";


    req.INPUT_01 =  this.logUserworkLocationCode;
    req.INPUT_02 = this.subf.AddSubCategory.value;
    req.INPUT_03 = this.subf.AddNoOfUnits.value;
    req.INPUT_04 = this.subf.SerialNo.value;
    req.INPUT_05 = this.subf.RateUnit.value;
    req.INPUT_06 = this.datef.format(this.subf.PurchasedDate.value);
    req.INPUT_07 = this.datef.format(this.subf.ExpiryDate.value);
    req.INPUT_08 = this.subf.obp.value;
    
    req.INPUT_09 = this.subf.LocationName.value.split(':')[0];
    req.INPUT_10 = this.subf.Godown.value;
    req.INPUT_11 = this.subf.Compart.value;
   
    req.CALL_SOURCE = 'Web';

    this.service.postData(req, 'ChemicalReports34').subscribe((data) => {
      this.Formaddarray = data.result;
      if (data.StatusCode == 100) {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', 'Data Submitted Successfully', 'success');
         this.reloadCurrentRoute();
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning'); return
        }
        
      } else {
        this.showloader = false;
        Swal.fire('info', data.StatusMessage, 'info');
      }
    });
  }

  SubmitAddDetails(val) {
    debugger;
    if (this.AssetManagementAddForm.invalid) {
      return false;
    }
    if(this.subf.obp.value == "1")
    {
        this.SubmitpurchaseDetails();
        return this.false;
    }
    this.submitted = true;
    let imglist: string[] = [];
    if (this.im.length > 0) {
      for (let i = 0; i < this.im.length; i++) {
        // if (!this.im.value[i].ImagePath) {
        //   Swal.fire('error', 'Please Upload Image', 'error');
        //   return false;
        // }
        imglist.push(this.im.value[i].ImagePath);
      }
    }
    
    if (
      this.subf.MaintenanceAvailable.value == '0' &&
      !this.subf.Maintenanceupto.value
    ) {
      Swal.fire('error', 'Maintenance Upto Date is required', 'error');
      return false;
    }
    if (
      this.datef.format(this.subf.PurchasedDate.value) >
      this.datef.format(this.subf.ExpiryDate.value)
    ) {
      Swal.fire(
        'error',
        'Expiry date should be greater than purchase date',
        'error'
      );
      return false;
    }
    if (
      this.datef.format(this.subf.PurchasedDate.value) >
      this.datef.format(this.subf.Maintenanceupto.value)
    ) {
      Swal.fire(
        'error',
        'Maintenance date should be greater than purchase date',
        'error'
      );
      return false;
    }
  

    

    if (val == "2") {

      if (!this.subf.srWorkLocType.value) {
        Swal.fire('error', 'select Location Type', 'error');
        return false;
      }
      if (!this.subf.srSectionName.value) {
        Swal.fire('error', 'select Forward To ', 'error');
        return false;
      }
      if (!this.subf.srDesigName.value) {
        Swal.fire('error', 'select Desigantion ', 'error');
        return false;
      }
      if (!this.subf.srOffName.value) {
        Swal.fire('error', 'select Employee ', 'error');
        return false;
      }
      if (!this.datef.format(this.subf.PROCEDING_DATE.value)) {
        Swal.fire('error', 'select due date ', 'error');
        return false;
      }
      if (!this.subf.Priority.value) {
        Swal.fire('error', 'select due date ', 'error');
        return false;
      }
      if (!this.subf.LoanRemarks.value) {
        Swal.fire('error', 'Enter Remarks ', 'error');
        return false;
      }


      if (val == "Asset") {

        if (!this.subf.MaintenanceAvailable.value) {
          Swal.fire('error', 'select Maintenance Available Status ', 'error');
          return false;
        }
      }

      const req = new InputRequest();

      req.INPUT_01 = 'ASSET_FORM_SUBMISSION';
      req.INPUT_02 = this.loguserid;
      req.INPUT_03 = null;
      //this.subf.AddCategory.value
      req.INPUT_04 = this.subf.AddSubCategory.value;
      req.INPUT_05 = this.subf.AddNoOfUnits.value;
      req.INPUT_06 = this.datef.format(this.subf.PurchasedDate.value);
      req.INPUT_07 = this.datef.format(this.subf.ExpiryDate.value);
      req.INPUT_08 = this.subf.MaintenanceAvailable.value;
      req.INPUT_09 = this.datef.format(this.subf.Maintenanceupto.value);
      req.INPUT_10 = imglist.join(',');

      if (this.Authstatus == "1") {
        req.INPUT_11 = this.Docpath
      }
      else {
        req.INPUT_11 = this.subf.StockDOC.value;
      }

      req.INPUT_12 = this.loguserrole;
      req.INPUT_13 = this.subf.SerialNo.value;

      req.USER_NAME = this.loguser;



      req.INPUT_15 = this.loguser;
      req.INPUT_16 = this.subf.srWorkLocType.value;
      req.INPUT_17 = this.subf.srSectionName.value;
      req.INPUT_18 = this.subf.srOffName.value;
      req.INPUT_19 = this.datef.format(this.subf.PROCEDING_DATE.value);
      req.INPUT_20 = this.subf.action.value;
      req.INPUT_21 = this.subf.Priority.value;
      req.INPUT_22 = this.subf.LoanRemarks.value;


      if (sessionStorage.getItem("logUserworkLocationCode").includes('H')) {
        req.INPUT_24 = sessionStorage.getItem("logUserSectionID");
        req.INPUT_14 = sessionStorage.getItem("logUserworkLocationName");
      }
      else {
        req.INPUT_14 = sessionStorage.getItem("logusertype");
        req.INPUT_23 = sessionStorage.getItem("logUserworkLocationCode");
      }
      req.INPUT_25 = this.subf.RateUnit.value;
      req.INPUT_26 = this.subf.AddRemarks.value;
      req.CALL_SOURCE = 'Web';

      this.service.postData(req, 'ChemicalInsertion').subscribe((data) => {
        this.Formaddarray = data.result;
        if (data.StatusCode == 100) {
          this.showloader = false;
          this.AssetManagementAddForm.reset();
          Swal.fire('success', 'Data Submitted Successfully', 'success');
          this.addModal.hide();
          this.reloadCurrentRoute();
          this.LoadAssetsList("REQUEST");
          this.ImageDocClear();
        } else {
          this.showloader = false;
          Swal.fire('info', data.StatusMessage, 'info');
        }
      });
    }
    else {
      this.sersubcat = this.subf.AddSubCategory.value;
      this.units = this.subf.AddNoOfUnits.value;
      this.serial = this.subf.SerialNo.value;
      this.rate = this.subf.RateUnit.value;
      this.purchase = this.datef.format(this.subf.PurchasedDate.value);
      this.expire = this.datef.format(this.subf.ExpiryDate.value);
      this.maintenance = this.subf.MaintenanceAvailable.value;
      this.maintenancedate = this.datef.format(this.subf.Maintenanceupto.value);
      this.fdDtl = true;
      this.edDtl = false;

    }
  }

  Mail() {
    const req = new InputRequest();

    req.INPUT_01 = '@gmail.com';
    req.INPUT_03 = 'Subject';
    req.INPUT_04 = 'Body';

    this.service.postData(req, 'SendMail').subscribe((data) => {
      if (data.StatusCode == 100) {
        this.showloader = false;
        Swal.fire('success', 'Mail sent Successfully', 'success');
      } else {
        this.showloader = false;
        Swal.fire('info', data.StatusMessage, 'info');
      }
    });
  }

  ImageDocClear() {
    this.message = '';
    this.message1 = '';
    this.progress = null;
    this.progress1 = null;

    // this.subf.AddCategory.setValue("");
    this.subf.AddSubCategory.setValue('');
    this.subf.AddNoOfUnits.setValue('');
    this.subf.PurchasedDate.setValue('');
    this.subf.ExpiryDate.setValue('');
    this.subf.MaintenanceAvailable.setValue('');
    this.subf.Maintenanceupto.setValue('');
  }

  hideaddModal() {
    this.AssetManagementAddForm.reset();
    this.addModal.hide();
    this.ImageDocClear();
  }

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
        return false;
      }

      if (imagesize > 2097152) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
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
      formData.append('pagename', 'AssetManagement');

      this.service
        .encryptUploadFile(formData, 'EncryptFileUpload')
        .subscribe((event) => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldocpath = '';
            this.progress1 = false;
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

              // Swal.fire('success', 'Uploaded Successfully', 'success');
              this.showloader = false;
            }
          }
        });
    }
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
      formData.append('pagename', 'AssetManagement');

      this.service
        .UploadFile(formData, 'EncryptFileUpload')

        .subscribe((event) => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldocpath = '';
            this.progress1 = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
            if (event.type === HttpEventType.UploadProgress)
              this.progress = Math.round((100 * event.loaded) / event.total);
            else if (event.type === HttpEventType.Response) {
              this.doc_change = true;
              this.message = 'Upload success.';
              this.uploadFinished(event.body, 'DS_DOC', '');
            }
          }
        });
    }
  }
  imagespath = [];
  public uploadFinished = (event, doctype, index) => {
    if (doctype == 'DS_PHOTO')
      this.imagespath.forEach((value) => {
        if (value.id == index.simages)
          this.imagespath = this.imagespath.filter(
            (m) => m.id != index.simages
          );
      });
    var obj = { id: index.simages, value: event.fullPath };
    this.imagespath.push(obj);
    Swal.fire('success', 'Uploaded Successfully', 'success');
    //this.f.push(event.fullPath);
    //this.subf.ImagePath.setValue();
    if (doctype == 'DS_DOC') this.subf.StockDOC.setValue(event.fullPath);
  };

  // decryptFile(filepath,Doctype) {
  //   if (filepath) {
  //     this.service.decryptFile(filepath, "DecryptFile")
  //       .subscribe(data => {

  //         if(Doctype=="DS_DOC"){
  //           this.Document=data.docBase64;
  //         }
  //         else
  //         {
  //           this.Image=data.docBase64;
  //         }

  //       },
  //         error => {
  //           console.log(error);
  //           this.Document="";
  //           this.Image="";
  //         });
  //   }
  //   else
  //   this.Document="";
  //   this.Image="";
  // }

  viewPDF(input): void {
    if (!input) {
      Swal.fire('info', 'File not uploaded for this record', 'info');
    } else {
      let pdfWindow = window.open('', '_blank');
      pdfWindow.document.write(
        `<iframe width='100%' height='100%' src='${encodeURI(input)}'></iframe>`
      );
    }
  }
  i = 0;
  addmoreimgesfun() {
    this.i = this.i + 1;
    this.imgesarr.push({ simages: this.i });
  }
  removeimages(id, ind) {
    //this.imgesarr = this.imgesarr.filter(m => m.id !=ind);
    this.imgesarr.splice(id, 1);

    this.imagespath.forEach((value) => {
      if (value.id == ind.simages)
        this.imagespath = this.imagespath.filter((m) => m.id != ind.simages);
    });
  }

  Base64path: any;
  foundarry: any;
  Getimages(ide) {
    for (var k = 0; k <= this.imagespath.length - 1; k++) {
      if (ide.simages == this.imagespath[k].id) {
        this.Base64path = this.imagespath[k].value;
        this.foundarry = 'found';
        return;
      } else {
        this.foundarry = 'notfound';
      }
    }
    if (this.foundarry == 'found') {
      this.decryptFile(this.Base64path);
      this.foundarry = '';
    }
    if (this.foundarry == 'notfound') {
      Swal.fire('info', 'Please upload image', 'info');
      this.foundarry = '';
      return;
    }
  }

  foundfunction() { }

  decryptFile(imagepth: string) {
    if (imagepth) {
      this.service.decryptFile(imagepth, 'DecryptFile').subscribe(
        (data) => {
          var ext = imagepth.split('.').pop();
          var filename = imagepth.replace(/^.*[\\\/]/, '');

          var newTab = window.open();
          newTab.document.body.innerHTML =
            '<img src=' + data.docBase64 + ' width="100%" height="100%">';
        },
        (error) => {
          console.log(error);
        }
      );
    } else {
    }
  }

  Addmoreimages1() {
    this.f.push(
      this.fb.group({
        ImagePath: [''],
      })
    );
  }
  RemoveSpaceReservation(ind) {
    this.f.removeAt(ind);
  }

  Docpriview(val) {
    // const blob = this.service.s_sd((val).split(',')[1], this.seldoccat);
    // const blobUrl = URL.createObjectURL(blob);
    // this.preview = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
    //this.preview = this.sanitizer.bypassSecurityTrustUrl(val);
    //this.preview = this.preview.changingThisBreaksApplicationSecurity;
    this.previewModal.show();
  }


  CallDigilock() {
    if (!this.FilesDD && !this.UploadFilesDD) {
      this.showloader = true;
      var pagename = "Assetmanagement";
      //this.digiservice.Digilock(pagename,(function(a) {
      this.digiservice.Digilock(pagename, (a, b) => {
        if (b != "101") {
          this.Accesstoken = b;
          this.FilesDD = a.UserFiles.items;
          if (a.UserUploadFiles)
            this.UploadFilesDD = a.UserUploadFiles.items;
          this.FilesList.show();
          this.showloader = false;
        }
        else {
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
    this.Docpath = "";

    this.digiservice.ShowFiles(val, mimer, num, name, this.Accesstoken, (a, b) => {
      this.Docpath = a;
      this.decryptFile1(this.Docpath);
      this.uri = b;
      this.Authstatus = "1";
      this.viewbtnname = name.substring(0, 5);
      this.FilesList.hide();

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


  radname = "1";
  reqapp(val) {
    if (val == '1') {
      this.radname = "1";
      this.LoadAssetsList("REQUEST");
    }
    if (val == '2') {
      this.radname = "2";
      this.LoadAssetsList("DONE");
    }
    if (val == '0') {
      this.radname = "0";
      this.LoadAssetsList("APPROVAL");
    }
  }


  worklocations: any;
  LoadLocationTypes() {
    this.service.getData("GetWorkLocations").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.worklocations = data.Details;

      }

    },
      error => console.log(error));
  }

  Offersli: any;
  loadofficers(offval) {
    const req = new InputRequest();

    if (offval == 'send') {
      this.Offersli = [];
      this.sendApprovalform.controls.sdOffName.setValue('');
      this.showloader = true;

      req.TYPEID = "DD_DESIGNATION";
      req.INPUT_01 = this.sendApprovalform.controls.sdDesigName.value;
      req.INPUT_02 = this.sendApprovalform.controls.sdSectionName.value;
      req.INPUT_03 = this.sendApprovalform.controls.sdWorkLocType.value;
      req.USER_NAME = this.loguser;
    }
    else {

      this.Offersli = [];
      this.subf.srOffName.setValue('');
      this.showloader = true;
      req.TYPEID = "DD_DESIGNATION";
      req.INPUT_01 = this.subf.srDesigName.value;
      req.INPUT_02 = this.subf.srSectionName.value;
      req.INPUT_03 = this.subf.srWorkLocType.value;
      req.USER_NAME = this.loguser;
    }
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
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


  Backfun() {
    this.worklocations = [];
    this.Offersli = [];
    this.Designationlist = [];
    this.sections = [];
    this.subf.srWorkLocType.setValue('');
    this.subf.srSectionName.setValue('');
    this.subf.srDesigName.setValue('');
    this.subf.srOffName.setValue('');
    this.LoadLocationTypes();
    this.fdDtl = false;
    this.edDtl = true;
  }

  sections: [];
  LoadSections(diff) {
    const req = new InputRequest();
    if (diff == "send") {
      this.sections = [];
      this.Offersli = [];
      this.Designationlist = [];
      this.sendApprovalform.controls.sdSectionName.setValue('');
      this.sendApprovalform.controls.sdDesigName.setValue('');
      this.sendApprovalform.controls.sdOffName.setValue('');
      req.INPUT_01 = this.sendApprovalform.controls.sdWorkLocType.value;
    }
    else {

      this.sections = [];
      this.Offersli = [];
      this.Designationlist = [];
      this.subf.srSectionName.setValue('');
      this.subf.srDesigName.setValue('');
      this.subf.srOffName.setValue('');
      req.INPUT_01 = this.subf.srWorkLocType.value;

    }
    this.service.postData(req, "Getregionsections").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.sections = data.Details;

      }

    },
      error => console.log(error));
  }
  Designationlist: [];
  sectionchange(secval) {


    if (secval == "Approve") {
      this.Designationlist = [];
      this.Offersli = [];
      this.subf.srDesigName.setValue('');
      this.subf.srOffName.setValue('');
      this.getdesignations(secval);

    }
    else {
      this.Designationlist = [];
      this.Offersli = [];
      this.sendApprovalform.controls.sdDesigName.setValue('');
      this.sendApprovalform.controls.sdOffName.setValue('');
      this.getdesignations(secval);
    }
  }

  getdesignations(desigval) {
    const req = new InputRequest();
    req.TYPEID = "DD_OFFICER_NAME";
    req.USER_NAME = this.loguser;
    this.showloader = true;
    if (desigval == 'Approve') {
      req.INPUT_01 = this.subf.srWorkLocType.value;
      req.INPUT_02 = this.subf.srSectionName.value;
    }
    else {
      req.INPUT_01 = this.sendApprovalform.controls.sdWorkLocType.value;
      req.INPUT_02 = this.sendApprovalform.controls.sdSectionName.value;
    }

    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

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
  Previewfunction() {

  }
  LocationChange(gtval) {

    this.LoadSections(gtval);
  }
  desgchange(nameval) {



    this.loadofficers(nameval);
  }
  certificates(val) {
    if (val == "1") {

      for (var k = 0; k <= this.im.length - 1; k++) {
        var newTab = window.open();
        newTab.document.body.innerHTML = '<img src=' + this.im[k] + ' width="100%" height="100%">';
      }
    }
    if (val == "2") {
      //this.base64sstringpath = this.subf.StockDOC.value;
      this.decryptFile(this.subf.StockDOC.value);
    }
  }
  reqid: any;



  viewclicked1(event) {
    // this.rowseledted = event.data;

    this.sersubcat = event.node.data.subcategorY_NAME;
    this.units = event.node.data.nO_OF_UNITS;
    this.serial = event.node.data.seriaL_NO;
    this.rate = event.node.data.rate;
    this.purchase = event.node.data.purchasE_DATE;
    this.expire = event.node.data.expirY_DATE;
    this.maintenance = event.node.data.maintenancE_STATUS;
    this.maintenancedate = event.node.data.maintenancE_UPTO;
    this.reqid = event.node.data.asseT_MANAGEMENT_ID;
    this.rstatus = event.node.data.statuS_TEXT;
    this.secname = event.node.data.froM_DEPARTMENT;
    this.desig = event.node.data.froM_OFFICER_DESIGNATION;
    this.offname = event.node.data.officeR_NAME;
    this.mrPreviewModal1.show();

  }
  rstatus: any;

  viewclicked(event) {
    // this.rowseledted = event.data;
    this.rejloc = false;
    this.loc = false;
    this.previewdetails = true;
    this.next = false;
    this.sersubcat = event.node.data.subcategorY_NAME;
    this.units = event.node.data.nO_OF_UNITS;
    this.serial = event.node.data.seriaL_NO;
    this.rate = event.node.data.rate;
    this.purchase = event.node.data.purchasE_DATE;
    this.expire = event.node.data.expirY_DATE;
    this.maintenance = event.node.data.maintenancE_STATUS;
    this.maintenancedate = event.node.data.maintenancE_UPTO;
    this.reqid = event.node.data.asseT_MANAGEMENT_ID;
    this.rstatus = event.node.data.statuS_TEXT;
    this.secname = event.node.data.froM_DEPARTMENT;
    this.desig = event.node.data.froM_OFFICER_DESIGNATION;
    this.offname = event.node.data.officeR_NAME;
    this.mrPreviewModal1.show();

  }


  SubmitDuedetails() {


    if (this.AssetManagementViewForm.controls.engApproverej.value == "1") {


      if (this.AssetManagementViewForm.controls.engWorkLocType.value == "" || this.AssetManagementViewForm.controls.engWorkLocType.value == null || this.AssetManagementViewForm.controls.engWorkLocType.value == undefined) {
        Swal.fire("info", "Please select Section Name", "info");
        this.showloader = false;
        return;
      }

      if (this.AssetManagementViewForm.controls.engSectionName.value == "" || this.AssetManagementViewForm.controls.engSectionName.value == null || this.AssetManagementViewForm.controls.engSectionName.value == undefined) {
        Swal.fire("info", "Please select Section Name", "info");
        this.showloader = false;
        return;
      }
      if (this.AssetManagementViewForm.controls.engDesigName.value == "" || this.AssetManagementViewForm.controls.engDesigName.value == null || this.AssetManagementViewForm.controls.engDesigName.value == undefined) {
        Swal.fire("info", "Please select Designation", "info");
        this.showloader = false;
        return;
      }


      if (this.AssetManagementViewForm.controls.engOffName.value == "" || this.AssetManagementViewForm.controls.engOffName.value == null || this.AssetManagementViewForm.controls.engOffName.value == undefined) {
        Swal.fire("info", "Please Select OfficerName", "info");
        this.showloader = false;
        return;
      }

      if (this.AssetManagementViewForm.controls.engoffremarks.value == "" || this.AssetManagementViewForm.controls.engoffremarks.value == null || this.AssetManagementViewForm.controls.engoffremarks.value == undefined) {
        Swal.fire("info", "Please enter Remarks", "info");
        this.showloader = false;
        return;
      }

    }

    if (this.AssetManagementViewForm.controls.engApproverej.value == "1") {
      const req = new InputRequest();
      this.showloader = true;
      req.TYPEID = "402";
      //req.INPUT_01 = this.whrd;
      req.INPUT_01 = this.reqid;
      req.INPUT_02 = this.AssetManagementViewForm.controls.engSectionName.value;
      req.INPUT_04 = this.AssetManagementViewForm.controls.engoffremarks.value;

      req.INPUT_07 = this.AssetManagementViewForm.controls.engWorkLocType.value;
      req.INPUT_06 = this.AssetManagementViewForm.controls.engOffName.value;
      req.INPUT_05 = sessionStorage.getItem("logUserworkLocationtype");


      req.INPUT_08 = this.datef.format(this.AssetManagementViewForm.controls.srDUEDATE.value);
      req.INPUT_09 = this.AssetManagementViewForm.controls.action.value;
      req.INPUT_10 = this.AssetManagementViewForm.controls.Priority.value;
      req.INPUT_11 = this.AssetManagementViewForm.controls.DATERemarks.value;
      req.INPUT_12 = sessionStorage.getItem("logUserworkLocationCode");
      req.INPUT_13 = this.AssetManagementViewForm.controls.engSectionName.value;
      req.USER_NAME = this.loguser;
      req.CALL_SOURCE = "WEB";
      this.service.postData(req, "ChemicalManagementFun").subscribe(data => {
        this.empaddarray = data;
        if (this.empaddarray.StatusCode == "100") {
          Swal.fire("success", "Request Forwarded to " + this.empaddarray.Details[0].officeR_NAME, "success");
          this.mrPreviewModal1.hide();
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


  }


  Back() {
    this.rejloc = false;
    this.loc = false;
    this.previewdetails = true;
    this.next = true;
  }

  rejloc: boolean = false; false; btntext: any;
  approverejectfun1(apprejval) {
    if (apprejval == "1") {
      this.btntext = "Next";
      this.rejloc = false;
      this.sections = [];
      this.Designationlist = [];
      this.AssetManagementViewForm.controls.engSectionName.setValue('');
      this.AssetManagementViewForm.controls.engDesigName.setValue('');
      this.AssetManagementViewForm.controls.engOffName.setValue('');
      this.LoadSections1();
    }
    if (apprejval == "0") {
      this.btntext = "Submit";
      this.sections = [];
      this.Designationlist = [];
      this.AssetManagementViewForm.controls.engSectionName.setValue('');
      this.AssetManagementViewForm.controls.engDesigName.setValue('');
      this.AssetManagementViewForm.controls.engOffName.setValue('');
      //this.LoadSections();
      this.rejloc = true;

    }
  }

  LoadSections1() {
    this.sections = [];
    const req = new InputRequest();
    req.INPUT_01 = this.AssetManagementViewForm.controls.engWorkLocType.value;
    this.service.postData(req, "Getregionsections").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.sections = data.Details;

      }

    },
      error => console.log(error));
  }


  LocationChange1() {

    this.AssetManagementViewForm.controls.engSectionName.setValue('');
    this.AssetManagementViewForm.controls.engDesigName.setValue('');
    this.AssetManagementViewForm.controls.engOffName.setValue('');

    this.Offersli = [];
    this.sections = [];
    this.Designationlist = [];
    this.LoadSections1();

  }
  sectionchange1() {
    this.Designationlist = [];
    this.Offersli = [];
    this.AssetManagementViewForm.controls.engDesigName.setValue('');
    this.AssetManagementViewForm.controls.engOffName.setValue('');
    this.getdesignations1();
  }
  getdesignations1() {

    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "DD_OFFICER_NAME";
    req.INPUT_01 = this.AssetManagementViewForm.controls.engWorkLocType.value;
    req.INPUT_02 = this.AssetManagementViewForm.controls.engSectionName.value;
    req.USER_NAME = this.loguser;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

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


  desigchange1() {
    this.Offersli = [];
    this.AssetManagementViewForm.controls.engOffName.setValue('');
    this.loadofficers1();
  }

  loadofficers1() {
    this.Offersli = [];
    this.AssetManagementViewForm.controls.engOffName.setValue('');
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "DD_DESIGNATION";
    req.INPUT_01 = this.AssetManagementViewForm.controls.engDesigName.value;
    req.INPUT_02 = this.AssetManagementViewForm.controls.engSectionName.value;
    req.INPUT_03 = this.AssetManagementViewForm.controls.engWorkLocType.value;
    req.USER_NAME = this.loguser;
    this.service.postData(req, "GetFamilynames").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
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
  historylist: any[];
  requestid: any;
  History(ROW): void {
    this.requestid = ROW.data.form_id;
    this.showloader = true;
    // const data = row.rowData;
    const req = new InputRequest();
    this.showloader = true;
    req.INPUT_01 = "DEADSTOCK_LIST";
    req.INPUT_03 = this.requestid;
    req.INPUT_02 = "HISTORY";
    this.service.postData(req, "GetDeadStockDetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        // this.historyempModal.show();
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
  sereqid: any; wheid: any; secname: any; desig: any; offname: any;
  sendclicked(event) {

    //this.wheid=event.data.wH_ID;
    this.sereqid = event.data.asseT_MANAGEMENT_ID;

    this.secname = event.data.froM_DEPARTMENT;
    this.desig = event.data.froM_OFFICER_DESIGNATION;

    // this.offname= event.data.officeR_NAME;
    this.SendApprovalModal.show();
  }
  relesesec: any;
  sec: any; desg: any; offnme: any; loctype: any; locname: any; officernme: any; whd: any; req: any;

  pushbackClicked1(event) {
    //this.wheid=event.data.wH_ID;



    this.sec = event.data.froM_DEPARTMENT;

    this.req = event.data.asseT_MANAGEMENT_ID;
    // this.desg=event.data.officeR_DESIGNATION;
    this.offnme = event.data.froM_OFFICER_CODE;
    this.loctype = event.data.froM_DEPT_ID;
    this.locname = event.data.froM_DEPT_TYPE;
    //this.officernme=event.data.officeR_NAME
    this.apprModal1.show();
  }

  pushbackokclick() {
    const req = new InputRequest();
    this.showloader = true;
    req.TYPEID = "404";
    req.INPUT_01 = this.req;
    // req.INPUT_02 =this.req;
    req.INPUT_02 = this.loctype;
    // req.INPUT_03 = this.loctype;

    req.INPUT_06 = this.offnme;
    req.INPUT_05 = sessionStorage.getItem("logUserworkLocationtype");
    req.INPUT_07 = this.locname;
    req.USER_NAME = this.loguser;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "ChemicalManagementFun").subscribe(data => {
      this.empaddarray = data;
      if (this.empaddarray.StatusCode == "100") {
        Swal.fire("success", "Record was pushbacked Successfully", "success");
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

  SubmitApprovalDetails1() {
    this.showloader = true;
    if (this.AssetManagementViewForm.controls.engApproverej.value == "" || this.AssetManagementViewForm.controls.engApproverej.value == null || this.AssetManagementViewForm.controls.engApproverej.value == undefined) {
      Swal.fire("info", "Please Select Approve/Reject", "info");
      this.showloader = false;
      return;
    }





    if (this.AssetManagementViewForm.controls.engApproverej.value == "1" && sessionStorage.getItem("logUserrole") == "1" && sessionStorage.getItem("logUserworkLocationCode") == "H0001" && sessionStorage.getItem("logUserSectionID") == "5") {



      const req = new InputRequest();
      this.showloader = true;
      req.TYPEID = "402";

      req.INPUT_01 = this.reqid;

      req.INPUT_05 = sessionStorage.getItem("logUserworkLocationtype");


      req.INPUT_12 = sessionStorage.getItem("logUserworkLocationCode");

      req.USER_NAME = this.loguser;
      req.CALL_SOURCE = "WEB";
      this.service.postData(req, "ChemicalManagementFun").subscribe(data => {
        this.empaddarray = data;
        if (this.empaddarray.StatusCode == "100") {
          Swal.fire("success", "Record updated successfully", "success");
          this.mrPreviewModal1.hide();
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
    else if (this.AssetManagementViewForm.controls.engApproverej.value == "1") {

      this.loc = true;
      this.rejloc = true;
      this.previewdetails = false;
      this.showloader = false;
      this.next = false;
    }
    if (this.AssetManagementViewForm.controls.engApproverej.value == "0") {
      this.loc = false;
      this.rejloc = true;
      this.previewdetails = true;
      this.showloader = false;
      this.next = true;
      if (this.AssetManagementViewForm.controls.engoffremarks.value == "" || this.AssetManagementViewForm.controls.engoffremarks.value == null || this.AssetManagementViewForm.controls.engoffremarks.value == undefined) {
        Swal.fire("info", "Please Enter Remarks", "info");
        this.showloader = false;
        return;
      }
    }
    if (this.AssetManagementViewForm.controls.engApproverej.value == "0") {
      const req = new InputRequest();
      this.showloader = true;
      req.TYPEID = "403";
      req.INPUT_02 = sessionStorage.getItem("logUserworkLocationCode");
      req.INPUT_01 = this.reqid;
      req.INPUT_04 = this.AssetManagementViewForm.controls.engoffremarks.value;
      req.INPUT_05 = sessionStorage.getItem("logUserworkLocationtype");
      req.USER_NAME = this.loguser;
      req.CALL_SOURCE = "WEB";
      this.service.postData(req, "ChemicalManagementFun").subscribe(data => {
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
  empaddarray: any;
  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }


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

    req.TYPEID = "405";
    req.INPUT_01 = this.sereqid;
    // req.INPUT_02=this.sereqid;
    req.INPUT_02 = this.sendApprovalform.controls.sdSectionName.value;
    req.INPUT_04 = this.sendApprovalform.controls.sdoffremarks.value;
    req.INPUT_06 = this.sendApprovalform.controls.sdOffName.value;
    // req.INPUT_08= this.Worklocname;
    req.INPUT_07 = this.sendApprovalform.controls.sdWorkLocType.value;

    req.INPUT_08 = this.datef.format(this.sendApprovalform.controls.SENDDUE_DATE.value);
    req.INPUT_09 = this.sendApprovalform.controls.Saction.value;
    req.INPUT_10 = this.sendApprovalform.controls.SPriority.value;
    req.INPUT_11 = this.sendApprovalform.controls.SRemarks.value;
    req.INPUT_12 = sessionStorage.getItem("logUserworkLocationCode");

    req.INPUT_05 = sessionStorage.getItem("logUserworkLocationtype");

    req.USER_NAME = this.loguser;

    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "ChemicalManagementFun").subscribe(data => {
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
  cancelsubmit() {

    const req = new InputRequest();

    this.showloader = true;
    req.TYPEID = "406";
    req.INPUT_01 = this.requestid;
    req.INPUT_08 = sessionStorage.getItem("logUserworkLocationtype");
    req.USER_NAME = this.loguser;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "ChemicalManagementFun").subscribe(data => {
      this.empaddarray = data;
      if (this.empaddarray.StatusCode == "100") {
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


  cancelclicked(event) {


    this.cancelapprModal.show();
    this.requestid = event.data.asseT_MANAGEMENT_ID;

  }
  locations:any[];

  LoadLocations() {
    this.subf.Godown.setValue('');
    this.subf.Compart.setValue('');
    this.Godownlist = [];
    

    this.Compartlist = [];
    this.showloader = true;
    var data = { "INPUT_01": 'Warehouse' };
    this.service.postData(data, "GetLocations").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.locations = data.Details;

      }

    },
      error => console.log(error));
  }



  
  Compartlist:any[];Stacklist:any[]; Godownlist:any[];

  LoadGodowns(val) {
    this.subf.Godown.setValue('');
    this.subf.Compart.setValue('');
    this.Godownlist = [];
    

    this.Compartlist = [];
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 = this.subf.LocationName.value.split(':')[0];
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Godownlist = data.Details;
      }

    },
      error => console.log(error));


  }
  ChangeGodown(val) {

    
    this.subf.Compart.setValue('');
    this.Compartlist = [];
    
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 =  this.subf.LocationName.value.split(':')[0];
    req.INPUT_03 = this.subf.Godown.value;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Compartlist = data.Details;
      }

    },
      error => console.log(error));
  }  

}