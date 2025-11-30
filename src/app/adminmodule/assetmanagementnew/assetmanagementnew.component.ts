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
  selector: 'app-assetmanagementnew',
  templateUrl: './assetmanagementnew.component.html',
  styleUrls: ['./assetmanagementnew.component.css'],
})
export class AssetmanagementnewComponent implements OnInit {
  loguser: string = sessionStorage.getItem('logUserCode');
  loguserrole: string = sessionStorage.getItem('logUserrole');
  ispwdchanged: string = sessionStorage.getItem('logUserisChnagePassword');
  loguserid: string = sessionStorage.getItem('logUserworkLocationCode');
  Worklocname = sessionStorage.getItem('logUserworkLocationName');
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer' },
    {
      headerName: 'Location Name', width: 200, field: 'warehousE_NAME', onCellClicked: this.WarehouseClick.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      }
    },
    //{ headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME'},
    { headerName: 'Sub Category Name', width: 200, field: 'iteM_NAME', },
    //asseT_MANAGEMENT_SUB_CATEGORY
    { headerName: 'No. of Units', width: 150, field: 'nO_OF_UNTIS', },
    { headerName: 'Serial No/Batch No', width: 150, field: 'seriaL_NO', },
    { headerName: 'Rate per Unit', width: 150, field: 'ratE_PER_UNIT', },
    { headerName: 'Purchase Date', width: 150, field: 'purchaseD_DATE', },
    { headerName: 'Expiry Date', width: 200, field: 'exP_DATE', },
    { headerName: 'Maintenance Status', width: 150, field: 'maintenancE_AVAILABLE_01', },
    { headerName: 'Asset Type', width: 150, field: 'asseT_TYPE', },
    { headerName: 'Maintenance upto', width: 300, field: 'maintenancE_UPTO', },
    { headerName: 'Assigned Date', width: 300, field: 'assaigneD_DATE', },
    { headerName: 'Inserted By', width: 300, field: 'inserteD_BY', },

 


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
  sersubcat:any;
  units:any;
  serial:any;
  rate:any;
  purchase:any;
  expire:any;
  maintenance:any;
  maintenancedate:any;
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
    };
    let viewhtml = "";
    let donehtml="";
    if (this.IsPerView == "1") {
      viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>' +
      '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>';
      donehtml= '<span class="dropdown-item text-center historyClick"><i class="fa fa-history"></i> History</span>';
    }
    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {
        var eSpan3 = document.createElement('div');
        eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
        '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +viewhtml+
        
      '</div>';
   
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
  minDate:any;
  ngOnInit(): void {
    this.AssetItemlist();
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
    this.LoadLocationTypes();
    this.LoadAssetsList();
  }
  View(CancelRcd) {
    this.Image = '';
    this.Document = '';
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
  LoadAssetsList() {
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "57";
    req.TYPEID = "ASSET_MANAGEMENT_GET";
    this.AssetList = [];
    this.service.postData(req, 'DepartmentReports').subscribe(
      (data) => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == '100') {
          this.AssetList = data.Details;
          this.gridApi.setRowData(this.AssetList);
          console.log(this.AssetList);
        } else {
          this.gridApi.setRowData(this.AssetList);
          Swal.fire(
            'warning',
            'Assets not submitted for this Warehouse',
            'warning'
          );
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

  Maintaindiv:boolean=false;

  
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
   
    if(val=="Asset")
    {
    this.Maintaindiv=true;
    }
    else{
      this.Maintaindiv=false;
      req.INPUT_01="CHEMICALS";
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
    MaintenanceAvailable: ['', Validators.required],
    Assettype: ['', Validators.required],
    Maintenanceupto: [''],
    Base64Image: [''],
    StockDOC: [''],
    StockIMG: [''],
    ImagePath: [''],
    Editactive: [''],
    EditReason: [''],
    SerialNo: [''],
    RateUnit: [''],
    AddRemarks:[''],
    PROCEDING_DATE: [''],
    LoanRemarks: [''],
    action: [''],
    Priority: [''],
    srWorkLocType: [''],
    srSectionName: [''],
    srDesigName: [''],
    srOffName: [''],
    assdate: [''],
  });
  get asset() {
    return this.AssetManagementAddForm.controls;
  }


  AddDeadStock(val) {
    this.IMG_PATH = '';
    this.DOC_PATH = '';
    if(val=="Asset")
{
this.Maintaindiv=true;
}
else{
  this.Maintaindiv=false;
}
this.GetSubCategoryDropdown(val);
    this.AssetManagementAddForm.reset();
    

    this.Authstatus = 0;
    this.Docpath = "";
    this.UploadFilesDD = "";
    this.FilesDD = "";
  
    this.addModal.show();
    this.submitted = false;
    this.fdDtl = false;
    this.edDtl = true;
  }
  viewbool:boolean = false;
  IMG_PATH:any;
  DOC_PATH:any;
  WarehouseClick(event) {
    debugger
    this.addModal.show();
    this.viewbool = true;
    if(event.node.data.maintenancE_AVAILABLE == '0')
    {
      this.Maintaindiv = true;
      this.showMaintenance = true;
    }
    //this.LoadSections(diff)
    this.subf.AddSubCategory.patchValue(event.node.data.asseT_MANAGEMENT_SUB_CATEGORY);
    this.subf.AddNoOfUnits.patchValue(event.node.data.nO_OF_UNTIS);
    this.subf.SerialNo.patchValue(event.node.data.seriaL_NO);
    this.subf.RateUnit.patchValue(event.node.data.ratE_PER_UNIT);
    this.subf.PurchasedDate.patchValue(event.node.data.purchaseD_DATE);
    this.subf.ExpiryDate.patchValue(event.node.data.exP_DATE);
    this.subf.MaintenanceAvailable.patchValue(event.node.data.maintenancE_AVAILABLE);
    this.subf.Assettype.patchValue(event.node.data.asseT_TYPE);
    this.subf.Maintenanceupto.patchValue(event.node.data.maintenancE_UPTO);
    //this.subf.StockDOC.patchValue(event.node.data.uploaD_DOCUMENT);
    //this.subf.StockIMG.patchValue(event.node.data.uploaD_IMAGE);
    this.subf.srWorkLocType.patchValue(event.node.data.locatioN_TYPE);
    
    this.IMG_PATH = event.node.data.uploaD_IMAGE;
    this.DOC_PATH = event.node.data.uploaD_DOCUMENT;

    this.LocationChange('Approve');
    this.subf.srSectionName.patchValue(event.node.data.locatioN_NAME);
    this.sectionchange('Approve');
    //this.subf.srDesigName.patchValue(Number(event.node.data.employeE_DESIGNATION));
    this.desgchange('Approve');
    //this.subf.srOffName.patchValue(event.node.data.emP_NAME);
    //this.subf.Priority.patchValue(event.node.data.);
    this.subf.assdate.patchValue(event.node.data.assaigneD_DATE);
    this.subf.LoanRemarks.patchValue(event.node.data.remarks);
    
    //event.node.data.uploaD_PROOF;
  } 
  SubmitAddDetails(val) {
    this.submitted = true;
    let imglist: string[] = [];

   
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

    
      if (!this.subf.srWorkLocType.value) {
        Swal.fire('error', 'select Location Type', 'error');
        return false;
      }
      if (!this.subf.srSectionName.value) {
        Swal.fire('error', 'select Forward To ', 'error');
        return false;
      }
      // if (!this.subf.srDesigName.value) {
      //   Swal.fire('error', 'select Desigantion ', 'error');
      //   return false;
      // }
      // if (!this.subf.srOffName.value) {
      //   Swal.fire('error', 'select Employee ', 'error');
      //   return false;
      // }
      
    
      
      const req = new InputRequest();
      req.DIRECTION_ID = '57';
      req.TYPEID = '106';
      req.INPUT_01 = this.subf.AddSubCategory.value;
      req.INPUT_02 = this.subf.AddNoOfUnits.value;
      req.INPUT_03 = this.subf.SerialNo.value;
      req.INPUT_04 = this.subf.RateUnit.value;
      req.INPUT_05 = this.datef.format(this.subf.PurchasedDate.value);
      req.INPUT_06 = this.datef.format(this.subf.ExpiryDate.value);
      req.INPUT_07 = this.subf.MaintenanceAvailable.value;
      req.INPUT_08 = this.subf.Assettype.value;
      req.INPUT_09 = this.datef.format(this.subf.Maintenanceupto.value);
      req.INPUT_10 = this.subf.StockDOC.value;
      req.INPUT_11 = this.subf.StockIMG.value;
      req.INPUT_12 = this.subf.srWorkLocType.value;
      req.INPUT_13 = this.subf.srSectionName.value;
      req.INPUT_14 = this.subf.srDesigName.value;
      req.INPUT_15 = this.subf.srOffName.value;
      req.INPUT_21 = this.subf.Priority.value;
      req.INPUT_16 =  this.datef.format(this.subf.assdate.value);
      req.INPUT_17 = this.subf.LoanRemarks.value;
      req.INPUT_18 = this.loguserid;
      req.CALL_SOURCE = 'Web';
      this.service.postData(req, 'DepartmentReports').subscribe((data) => {
        this.Formaddarray = data.result;
        if (data.StatusCode == 100) {
          this.showloader = false;
          this.AssetManagementAddForm.reset();
          Swal.fire('success', 'Data Submitted Successfully', 'success');
          this.addModal.hide();
          this.LoadAssetsList();
        } else {
          this.showloader = false;
          Swal.fire('info', data.StatusMessage, 'info');
        }
      });
    
  }
  hideaddModal() {
    this.AssetManagementAddForm.reset();
    this.viewbool = false;
    this.addModal.hide();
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
      formData.append('pagename', 'AssetManagementUploadDoc');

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
              this.uploadFinished(event.body, 'AM_DOC', '');
            }
          }
        });
    }
  }
  uploadFile1(event) {
    if (event.target.files && event.target.files[0]) {
      let filetype = event.target.files[0].type;
      let filesize = event.target.files[0].size;

      if (event.target.files.length === 0) {
        return false;
      }


      if (filetype != 'image/jpeg' && filetype != 'image/png') {
        Swal.fire('info', 'Please upload jpeg,jpg,png files only', 'info');
        return false;
      }

      if (filesize > 2097152) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        return false;
      }


      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();

      formData.append('file', fileToUpload, fileToUpload.name);
      formData.append('pagename', 'AssetManagementUploadImg');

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
              this.uploadFinished(event.body, 'AM_IMG', '');
            }
          }
        });
    }
  }
  imagespath = [];
  public uploadFinished = (event, doctype, index) => {
    if (doctype == 'AM_IMG')
    {
      this.subf.StockIMG.setValue(event.fullPath);
    }
    if (doctype == 'AM_DOC') 
    {
      this.subf.StockDOC.setValue(event.fullPath);
    }
  };

 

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



  decryptFile1(filepath) {
    if (filepath) {
      this.showloader = true;
      if(filepath == 'DOC')
      {
        filepath = this.DOC_PATH;
      }
      else if(filepath == 'IMG')
      {
        filepath = this.IMG_PATH;
      }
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
          window.open(blobUrl, '_blank');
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
      this.showloader = true;

      req.TYPEID = "DD_DESIGNATION";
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


  Backfun()
  {
this.worklocations=[];
this.Offersli=[];
this.Designationlist=[];
this.sections=[];
this.subf.srWorkLocType.setValue('');
this.subf.srSectionName.setValue('');
this.subf.srDesigName.setValue('');
this.subf.srOffName.setValue('');
this.LoadLocationTypes();
    this.fdDtl=false;
    this.edDtl=true;
  }

  sections: [];
  LoadSections(diff) {
    const req = new InputRequest();  
    if (diff == "send") 
    {
      this.sections=[];
      this.Offersli=[];
      this.Designationlist=[];
    }
    else {

      this.sections=[];
      this.Offersli=[];
      this.Designationlist=[];
      this.subf.srSectionName.setValue('');
      this.subf.srDesigName.setValue('');
      this.subf.srOffName.setValue('');
      req.INPUT_01 = this.subf.srWorkLocType.value;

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
      this.subf.srDesigName.setValue('');
      this.subf.srOffName.setValue('');
      this.getdesignations(secval);

    }
    else {
      this.Designationlist = [];
      this.Offersli=[];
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
  Previewfunction()
  {

  }
  LocationChange(gtval) 
  {
   
    this.LoadSections(gtval);
  }
  desgchange(nameval) {



    this.loadofficers(nameval);
  }
  reqid:any;

 

  viewclicked1(event) {
    // this.rowseledted = event.data;
 
      this.sersubcat=event.node.data.subcategorY_NAME;
      this.units =event.node.data.nO_OF_UNITS;
      this.serial =event.node.data.seriaL_NO;
      this.rate =event.node.data.rate;
      this.purchase=event.node.data.purchasE_DATE;
      this.expire =event.node.data.expirY_DATE;
      this.maintenance=  event.node.data.maintenancE_STATUS;
      this.maintenancedate= event.node.data.maintenancE_UPTO;
      this.reqid = event.node.data.asseT_MANAGEMENT_ID;
      this.rstatus=event.node.data.statuS_TEXT;
      this.secname= event.node.data.froM_DEPARTMENT;
      this.desig= event.node.data.froM_OFFICER_DESIGNATION;
      this.offname= event.node.data.officeR_NAME;
    this.mrPreviewModal1.show();

  }
  rstatus:any;

  viewclicked(event) {
    // this.rowseledted = event.data;
    this.rejloc =false;
    this.loc=false; 
    this.previewdetails=true;
    this.next=false;
      this.sersubcat=event.node.data.subcategorY_NAME;
      this.units =event.node.data.nO_OF_UNITS;
      this.serial =event.node.data.seriaL_NO;
      this.rate =event.node.data.rate;
      this.purchase=event.node.data.purchasE_DATE;
      this.expire =event.node.data.expirY_DATE;
      this.maintenance=  event.node.data.maintenancE_STATUS;
      this.maintenancedate= event.node.data.maintenancE_UPTO;
      this.reqid = event.node.data.asseT_MANAGEMENT_ID;
      this.rstatus=event.node.data.statuS_TEXT;
      this.secname= event.node.data.froM_DEPARTMENT;
      this.desig= event.node.data.froM_OFFICER_DESIGNATION;
      this.offname= event.node.data.officeR_NAME;
    this.mrPreviewModal1.show();

  }


  rejloc:boolean=false;false;btntext:any;

  

    historylist:any[];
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
    sereqid: any; wheid: any;secname:any;desig:any;offname:any;
    relesesec: any;
    sec: any; desg: any; offnme: any; loctype: any; locname: any; officernme: any; whd: any; req: any;
  empaddarray:any;
  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }
      AssetItemList:any[];
      AssetItemlist() {
        this.showloader = true;
        this.AssetItemList = [];
        const req = new InputRequest(); 
        req.DIRECTION_ID = '57';
        req.TYPEID = 'ASSET_ITEM_TYPE'; 
        //req.INPUT_01 = "AssetITEM_LIST";
        this.service.postData(req, "DepartmentReports").subscribe(data => {
          if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
            this.AssetItemList = data.Details;
            this.showloader = false;
          }
          else {
            this.showloader = false;
            Swal.fire("info", data.StatusMessage, "info");
          }
        },
          error => console.log(error));
      }
}
