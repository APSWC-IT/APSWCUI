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
import { ViewhamaliesTransport, Viewgoodslist } from 'src/app/Interfaces/user';

@Component({
  selector: 'app-wagon-movement-request',
  templateUrl: './wagon-movement-request.component.html',
  styleUrls: ['./wagon-movement-request.component.css']
})
export class WagonMovementRequestComponent implements OnInit {

  @ViewChild('agGrid') public agGrid: AgGridAngular;
  @ViewChild('viewModal') public viewModal: ModalDirective;


  @ViewChild('DetailList') public DetailList: ModalDirective;
  @ViewChild('FilesList') public FilesList: ModalDirective;
  @ViewChild('previewModal') public previewModal: ModalDirective;


  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  logUserName: string = sessionStorage.getItem("logUserName");

  logusertype: string = sessionStorage.getItem("logusertype");
  regusertpe: string = sessionStorage.getItem("Regusertype");


  Username: string = sessionStorage.getItem("logUserName");
  HTMappingForm: FormGroup;
  goodsrequestForm: FormGroup;
  TransitForm: FormGroup;
  verificationform: FormGroup;
  TransportForm: FormGroup;
  QualtyForm: FormGroup;

  WagonRequestSubmit: boolean = false;
  goddssubmit: boolean = false;
  verificationSubmit: boolean = false;
  isgoodsrequest: boolean = false;
  istransitsubmit: boolean = false;
  transportsubmit: boolean = false;
  public whbsubmi: boolean = false;

  CommoList: any = [];
  DeposiList: any = [];
  Officers: any = [];
  worklocations: any[];
  hmlist: any = [];
  htlist: any = [];
  tslist: any = [];
  tspriclist: any[];

  RequestList: any[] = [];
  BookingList: any[];
  htpriclist: any[];
  defaultColDef: any = [];
  gridColumnApi: any = [];
  gridApi: any = [];
  Verificationdata: any = [];
  tokencommalist: any = [];


  gridColumnApi_Wagonrequest: any = [];
  gridApi_Wagonrequest: any = [];


  gridColumnApi_Gods: any = [];
  gridApi_Goods: any = [];

  gridColumnApi_Transport: any = [];
  gridApi_Transport: any = [];

  gridColumnApi_Hamalies: any = [];
  gridApi_Hamalies: any = [];

  gridColumnApi_Verification: any = [];
  gridApi_Verification: any = [];

  states: any = [];


  frameworkComponents: any;
  public components;
  public components_wagonRequest;
  public rowseledted: object;


  s_wM_TOKEN_ID: string = "";
  s_wagoN_MOVEMENT_TYPE: string = "";
  s_commoditY_ID: string = "";
  s_registratioN_ID: string = "";
  s_baG_WEIGHT: string = "";
  s_hT_REGISTRATION_ID: string = "";
  s_warehousE_CODE: string = "";


  sreqid: string = "";
  scomid: string = "";
  swagontype: string = "";

  IssuedDocView: boolean = true;
  preview: string = "";
  seldocpath: any;
  seldoctype: string = "";
  seldoccat: string = "";
  Uploadprogressdata: number = 0;
  Uploadmessage: string = "";
  progress: number = 0;
  message: string = "";
  UploadDocType: string = "";
  UploadDocPath: string = "";

  Accesstoken: any;
  FilesDD: any;
  Docpath: any;
  Authstatus: any;
  UploadFilesDD: any;
  viewbtnname: any;
  uri: any;
  DigiDetails: any[];
  showDocpath: any;
  hrefdata: any;
  name: any;
  dob: any;
  gender: any;


  vbookinG_ID: string = "";
  vcommodity: string = "";
  vwagoN_MOVEMENT_TYPE: string = "";
  vdistance: string = "";
  vbaG_WEIGHT: string = "";
  vnO_OF_BAGS: string = "";
  vtotaL_WEIGHT: string = "";
  vhT_CONTACT_NAME: string = "";
  vhT_Officer_Name: string = "";
  vLocation: string = "";
  vwM_TOKEN_ID: string = "";
  vregistratioN_NAME: string = "";
  voffname: string = "";
  vremarks: string = "";
  vofficals: any = [];
  vhamalies: any = [];
  vtransports: any = [];
  vgoodsrequest: any = [];
  vstatus: string = "";
  istransitrequest: boolean = false;
  isverificationrequest: boolean = false;

  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer' },
    {
      headerName: 'RequestID', width: 200, field: 'wM_TOKEN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id"
    },
    { headerName: 'Requested Date', width: 200, field: 'inserteD_ON' },
    { headerName: 'Warehouse Name', width: 150, field: 'warehousE_NAME', hide: (this.logusertype == "WAREHOUSE") },

    { headerName: 'Depositor', width: 300, field: 'registratioN_NAME' },
    { headerName: 'Commodity', width: 200, field: 'commodity' },
    { headerName: 'Stock Type', width: 120, field: 'wagoN_MOVEMENT_TYPE' },

    { headerName: 'Total Weight(MT)', width: 120, field: 'totaL_WEIGHT' },
    { headerName: 'Location', width: 120, field: 'location' },
    { headerName: 'registratioN_ID', width: 200, hide: true, field: 'registratioN_ID' },
    { headerName: 'commoditY_ID', width: 200, hide: true, field: 'commoditY_ID' },
    { headerName: 'IsTrans', width: 200, hide: true, field: 'transiT_STATUS' },
    { headerName: 'IsDocUpdate', width: 200, hide: true, field: 'uploaD_DOC_STATUS' },
  ];



  columnDefs_qf = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Requested ID', width: 100, hide: (this.IsPerAdd != "1"), field: 'wM_TOKEN_ID', onCellClicked: this.makeCellClickedqc.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "wM_TOKEN_ID", headerTooltip: "Click On Requested Id And Proceed",
    },
    // { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME', },
    { headerName: 'Commodity Group', width: 100, field: 'commoditY_GROUP', },
    { headerName: 'Commodity Name', width: 200, field: 'commodity', },

    { headerName: 'Requested Date', width: 150, field: 'inserteD_ON', },

    { headerName: 'WRID', width: 100, field: 'wM_TOKEN_ID', hide: true }


  ];

  columnDefs_Wagonrequest = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer' },
    {
      headerName: 'RequestID', width: 200, field: 'wM_TOKEN_ID',
      cellRenderer: 'actionrender',
    },
    { headerName: 'Requested Date', width: 200, field: 'inserteD_ON' },
    { headerName: 'Warehouse Name', width: 150, field: 'warehousE_NAME', hide: (this.logusertype == "WAREHOUSE") },

    { headerName: 'Depositor', width: 300, field: 'registratioN_NAME' },
    { headerName: 'Commodity', width: 200, field: 'commodity' },
    { headerName: 'Stock Type', width: 120, field: 'wagoN_MOVEMENT_TYPE' },

    { headerName: 'Total Weight(MT)', width: 120, field: 'totaL_WEIGHT' },
    { headerName: 'Location', width: 120, field: 'location' },
    { headerName: 'registratioN_ID', width: 200, hide: true, field: 'registratioN_ID' },
    { headerName: 'commoditY_ID', width: 200, hide: true, field: 'commoditY_ID' },
    { headerName: 'IsTrans', width: 200, hide: true, field: 'transiT_STATUS' },
    { headerName: 'IsDocUpdate', width: 200, hide: true, field: 'uploaD_DOC_STATUS' },
    { headerName: 'Status', width: 120, field: 'status' },

  ];


  columnDefs_transportrequest = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer' },
    {
      headerName: 'RequestID', width: 200, field: 'wM_TOKEN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.WagonTransportClick.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id"
    },
    { headerName: 'Requested Date', width: 200, field: 'inserteD_ON' },

    { headerName: 'Depositor', width: 300, field: 'registratioN_NAME' },
    { headerName: 'Commodity', width: 200, field: 'commodity' },
    { headerName: 'Stock Type', width: 120, field: 'wagoN_MOVEMENT_TYPE' },

    { headerName: 'Total Weight(MT)', width: 120, field: 'totaL_WEIGHT' },
    { headerName: 'Location', width: 120, field: 'location' },
    { headerName: 'registratioN_ID', width: 200, hide: true, field: 'registratioN_ID' },
    { headerName: 'commoditY_ID', width: 200, hide: true, field: 'commoditY_ID' },
    { headerName: 'IsTrans', width: 200, hide: true, field: 'transiT_STATUS' },
    { headerName: 'IsDocUpdate', width: 200, hide: true, field: 'uploaD_DOC_STATUS' },

  ];


  columnDefs_transitrequest = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer' },
    {
      headerName: 'RequestID', width: 200, field: 'wM_TOKEN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.TransitClick.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id"
    },
    { headerName: 'Requested Date', width: 200, field: 'inserteD_ON' },

    { headerName: 'Depositor', width: 300, field: 'registratioN_NAME' },
    { headerName: 'Commodity', width: 200, field: 'commodity' },
    { headerName: 'Stock Type', width: 120, field: 'wagoN_MOVEMENT_TYPE' },

    { headerName: 'Total Weight(MT)', width: 120, field: 'totaL_WEIGHT' },
    { headerName: 'Location', width: 120, field: 'location' },
    { headerName: 'registratioN_ID', width: 200, hide: true, field: 'registratioN_ID' },
    { headerName: 'commoditY_ID', width: 200, hide: true, field: 'commoditY_ID' },
    { headerName: 'IsTrans', width: 200, hide: true, field: 'transiT_STATUS' },
    { headerName: 'IsDocUpdate', width: 200, hide: true, field: 'uploaD_DOC_STATUS' },
    { headerName: 'htcontractid', width: 200, hide: true, field: 'hT_REGISTRATION_ID' },
  ];

  columnDefs_verificationrequest = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer' },
    {
      headerName: 'RequestID', width: 200, field: 'wM_TOKEN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.verificationClick.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id"
    },
    { headerName: 'Requested Date', width: 200, field: 'inserteD_ON' },

    { headerName: 'Depositor', width: 300, field: 'registratioN_NAME' },
    { headerName: 'Commodity', width: 200, field: 'commodity' },
    { headerName: 'Stock Type', width: 120, field: 'wagoN_MOVEMENT_TYPE' },

    { headerName: 'Total Weight(MT)', width: 120, field: 'totaL_WEIGHT' },
    { headerName: 'Location', width: 120, field: 'location' },
    { headerName: 'registratioN_ID', width: 200, hide: true, field: 'registratioN_ID' },
    { headerName: 'commoditY_ID', width: 200, hide: true, field: 'commoditY_ID' },
    { headerName: 'IsTrans', width: 200, hide: true, field: 'transiT_STATUS' },
    { headerName: 'IsDocUpdate', width: 200, hide: true, field: 'uploaD_DOC_STATUS' },
    { headerName: 'htcontractid', width: 200, hide: true, field: 'hT_REGISTRATION_ID' },
  ];


  constructor(private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private uidservice: AadharValidateService,
    private datef: CustomDateParserFormatter,
    private datecon: NgbDatepickerConfig,
    private sanitizer: DomSanitizer,
    private digiservice: DigiServices) {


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

    // this.frameworkComponents = {
    //   buttonRenderer: WHButtonRendererComponent,
    // }


    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    }


    let viewhtml = "";
    let closetml = "";
    if (this.IsPerAdd == "1") {
      viewhtml = '<span class="dropdown-item text-center viewclick"><i class="fa fa-eye"></i> view</span>';
      closetml = '<span class="dropdown-item text-center closeclick"><i class="fa fa-close"></i> Close Request</span>';
    }
    if (this.IsPerView == "1") {
      viewhtml = '<span class="dropdown-item text-center viewclick"><i class="fa fa-eye"></i> view</span>';
    }


    this.components_wagonRequest = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },

      actionrender: function (params) {
        var eSpan3 = document.createElement('div');
        if (params.data.requesT_CLOSE == "0") {
          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
            closetml + viewhtml +
            '</div>';
        }
        else {

          eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
            '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
            viewhtml +
            '</div>';
        }

        return eSpan3;
      }

    }
  }
  showloader: boolean = false;
  NgbDateStruct: any;
  ngOnInit(): void {
    this.getTime();
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }


    this.HTMappingForm = this.formBuilder.group({

      DepositorName: [null, Validators.required],
      CommodityName: [null, Validators.required],
      MovementType: [null, Validators.required],
      Officer: [null],
      //Distance: [null, Validators.required],
      Bags: [null],
      Weight: [null],
      TotalWeight: [null, Validators.required],
      trucksheetNo: [null, Validators.required],
      ronumber: [null, Validators.required],
      WHCode: [''],
      isgovtwh: ['', Validators.required],
      WHLocation: [null],
      privateWH: [null],
      WHRemarks: [null],
      withinstate: [null],
      State: [null],
      Warehouseid: [null],
      ToOfficer: [null],
      Variety: [null, Validators.required],
      grade: [null, Validators.required],
      CropYear: [null, Validators.required],
      Comisurancevalue: [null, Validators.required],
    });



    this.goodsrequestForm = this.formBuilder.group({
      RegDoc: ['', Validators.required],
      DocPath: ['', Validators.required],
      Bookingid: ['', Validators.required],
      girdate: ['', Validators.required],
      radname: [null, Validators.required],
      not: ['', Validators.required],
 
      CropYear: ['', Validators.required],
    });

    this.TransitForm = this.formBuilder.group({
      hmservices: new FormArray([
        this.formBuilder.group({
          ServiceName: [null, Validators.required],
          HMPrice: ['', Validators.required]
        })
      ]),

    });


    this.verificationform = this.formBuilder.group({
      UploadRegDoc: ['', Validators.required],
      UploadDocPath: ['', Validators.required],
      Remarks: ['', Validators.required],
      Verweight: ['', Validators.required],
    });

    this.TransportForm = this.formBuilder.group({
      TrasportName: ['', Validators.required],
      TransportPrice: ['', Validators.required],
      HTComName: ['', Validators.required],
    });

    this.QualtyForm = this.formBuilder.group({
      //Tknid: [null, Validators.required],
      //DepositorName: [null, Validators.required],
      commoditygroup: ['', Validators.required],
      //commodity: [null, Validators.required],
      grade: [null, Validators.required],
      Variety: [null, Validators.required],
      IsActpt_reject: [''],
      reject_rmks: [''],
      Qparms: new FormArray([
        this.formBuilder.group({
          PramID: ['', Validators.required],
          PramName: ['', Validators.required],
          pramvalue: ['', Validators.required],
          pramentervalue: ['', Validators.required],




        })
      ]),

      QExam: new FormArray([
        this.formBuilder.group({

          godown: ['', Validators.required],
          com: ['', Validators.required],
          stack: ['', Validators.required],
          token: ['', Validators.required],


        })
      ])

    });
this.LoadDistricts();

    if (this.logusertype == "WAREHOUSE") {
      this.LoadDepositors();
      this.LoadOfficers();
      this.LoadHTCompanyServices();
    }
    else {
      this.DeposiList = [
        {
          "registratioN_ID": this.logUsercode, "name": this.Username
        }
      ]
      this.reg.DepositorName.setValue(this.logUsercode);
      this.HTMappingForm.controls['DepositorName'].disable();
      this.Loadwarehouses();
    }
    this.LoadLocations();
    this.LoadStates();
    this.LoadData_VerificationOfficers();
    this.LoadData();
this.GetCropYearlist();
    this.loadtokenlist();

  }
  warehousechange() {
    this.HTMappingForm.controls.Officer.setValue(null);
    //this.HTMappingForm.controls.HTComName.setValue('');
    this.HTMappingForm.controls.CommodityName.setValue(null);
    this.Officers = [];
    this.CommoList = [];
    this.htlist = [];
    if (this.reg.Warehouseid.value) {

      this.LoadOfficers();
      this.LoadHTCompanyServices();
      this.LoadCommodities('Commodity');

    }
  }
  dataclicked(params) {
    //buttonRenderer
    if (params.colDef.cellRenderer == "actionrender") {

      if (params.event.target.classList.value == "dropdown-item text-center viewclick" || params.event.target.classList.value == "fa fa-eye") {
        this.GetContractDetails(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center closeclick" || params.event.target.classList.value == "fa fa-close") {
        this.closerequest(params);
      }
    }
  }




  get reg() { return this.HTMappingForm.controls; }
  get qualty() { return this.goodsrequestForm.controls; }

  get transreg() { return this.TransitForm.controls; }

  get h() { return this.transreg.hmservices as FormArray; }

  get Uploaddoc() { return this.verificationform.controls; }

  get transportreg() { return this.TransportForm.controls; }

  get qualtych() { return this.QualtyForm.controls; }
  get QP() { return this.qualtych.Qparms as FormArray; }



  BindData(params) {
    this.gridApi_Verification = params.api;
    this.gridColumnApi_Verification = params.columnApi;
    //this.LoadData();
    //params.api.setRowData(this.Verificationdata);
    this.LoadData_VerificationOfficers();
  }
  BindData1(params) {
    this.gridApi_Hamalies = params.api;
    this.gridColumnApi_Hamalies = params.columnApi;
    //this.LoadData();
    params.api.setRowData(this.RequestList?.filter(dep => (dep.loadinG_UNLOADING_STATUS == "0" && dep.transporT_STATUS == "1")));

  }


  BindData5(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.Tokenlist);

  }
  BindData2(params) {
    this.gridApi_Transport = params.api;
    this.gridColumnApi_Transport = params.columnApi;
    //this.LoadData();
    params.api.setRowData(this.RequestList?.filter(dep => (dep.transporT_STATUS == "0")));

  }
  BindData3(params) {
    this.gridApi_Goods = params.api;
    this.gridColumnApi_Gods = params.columnApi;
    //this.LoadData();
    params.api.setRowData(this.RequestList?.filter(dep => (dep.requesT_CLOSE == "0")));

  }

  BindData4(params) {
    this.gridApi_Wagonrequest = params.api;
    this.gridColumnApi_Wagonrequest = params.columnApi;
    //this.LoadData();
    params.api.setRowData(this.RequestList);

  }
  getSelectedRows(): void {
    const selectedNodes = this.agGrid.api.getSelectedNodes();
    const selectedData = selectedNodes.map(node => node.data);
    this.sreqid = selectedData.map(node => `${node.wM_TOKEN_ID}`).join(',');
    this.scomid = selectedData.map(node => `${node.commoditY_ID}`).join(',');
  }


  Tokenlist: any[];
  loadtokenlist() {
    this.showloader = true;

    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode, "TYPEID": "WAGON_QUALITY_IN" }

    this.service.postData(obj, "ReceiptWagon").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Tokenlist = data.Details;
        this.gridApi.setRowData(this.Tokenlist);
        this.showloader = false;

      }
      else {
        this.gridApi.setRowData(this.Tokenlist);
        this.showloader = false;
      }

    },

      error => console.log(error));
    this.showloader = false;


  }
  //Load Data
  LoadData() {
    const req = new InputRequest();
    req.DIRECTION_ID = "12";
    req.TYPEID = "WAGON_MOVEMENT_GET";
    req.INPUT_01 = this.logusertype == "WAREHOUSE" ? this.workLocationCode : this.logUsercode;
    req.INPUT_02 = this.logusertype;
    this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (data.Details != null) {
          this.RequestList = data.Details;

          this.gridApi_Wagonrequest.setRowData(this.RequestList);
          this.gridApi_Goods.setRowData(this.RequestList?.filter(dep => (dep.requesT_CLOSE == "0")));
          this.gridApi_Transport.setRowData(this.RequestList?.filter(dep => (dep.transporT_STATUS == "0")));
          this.gridApi_Hamalies.setRowData(this.RequestList?.filter(dep => (dep.loadinG_UNLOADING_STATUS == "0" && dep.transporT_STATUS == "1")));
        }
      }
    },
      error => console.log(error));
    //this.gridApi.setRowData(this.RequestList);

  }
  //Load Data
  LoadData_VerificationOfficers() {
    this.Verificationdata = [];
    const req = new InputRequest();
    req.DIRECTION_ID = "12";
    req.TYPEID = "OUT_VERIFICATION_OFFICER_GET";
    req.INPUT_01 = this.logusertype == "WAREHOUSE" ? this.workLocationCode : this.logUsercode;
    req.INPUT_02 = this.logusertype;
    this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Verificationdata = data.Details;
        this.gridApi_Verification.setRowData(this.Verificationdata);
      }
    },
      error => console.log(error));
    //this.gridApi_Verification.setRowData(this.Verificationdata);

  }
  LoadCommodities(val) {
    this.CommoList = [];
    const req = new InputRequest();

    this.showloader = true;
    if (this.logusertype == "WAREHOUSE") {
      req.INPUT_01 = val;
      //req.INPUT_02 = this.workLocationCode;
      req.INPUT_03 = this.reg.DepositorName.value;
    }
    else {

      this.reg.CropYear.setValue(null);
      this.reg.Variety.setValue(null);
    
      this.reg.grade.setValue(null);
      this.reg.Comisurancevalue.setValue(null);
      this.reg.CommodityName.setValue(null);

      req.INPUT_01 = val;
      //req.INPUT_02 = this.reg.Warehouseid.value;
      req.INPUT_03 = this.reg.DepositorName.value;
    }
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.CommoList = data.Details;
      }
    },
      error => {
        console.log(error);
        this.showloader = false;
      })

  }

  LoadDepositors() {
    this.showloader = true;
    const req = new InputRequest();
    this.DeposiList = [];

    req.INPUT_01 = "Farmers"; 
    //req.INPUT_02 = this.workLocationCode;
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.DeposiList = data.Details?.filter(dep => (dep.registratioN_ID.substring(0, 3) == 'STA'
          || dep.registratioN_ID.substring(0, 3) == 'CEN' || dep.registratioN_ID.substring(0, 3) == 'PSU'));
      }
    },
      error => {
        console.log(error);
        this.showloader = false;
      })
  }

  loadwarehouseids = [];
  Loadwarehouses() {
    const req = new InputRequest();
    req.DIRECTION_ID = "1";
    req.TYPEID = "LOCATION_LIST";
    req.INPUT_01 = "Warehouse_depositer";
    req.INPUT_02 = this.logUsercode;
    this.loadwarehouseids = [];
    this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.loadwarehouseids = data.Details;
      }
    },
      error => console.log(error));

  }

  LoadStates() {
    const req = new InputRequest();
    req.DIRECTION_ID = "12";
    req.TYPEID = "STATES";
    this.states = [];
    if (this.logusertype == "WAREHOUSE") {
      req.INPUT_01 = this.workLocationCode;
    }
    else {
      req.INPUT_01 = this.reg.Warehouseid.value;
    }
    this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.states = data.Details;
      }
    },
      error => console.log(error));

  }
  LoadOfficers() {
    const req = new InputRequest();
    this.Officers = [];
    req.DIRECTION_ID = "12";
    req.TYPEID = "GET_OFFICER_NAME";
    if (this.logusertype == "WAREHOUSE") {
      req.INPUT_01 = this.workLocationCode;
    }
    else {
      req.INPUT_01 = this.reg.Warehouseid.value;
    }
    this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Officers = data.Details;
      }
    },
      error => console.log(error));

  }

  ToOfficers: any[];
  Load_ToOfficers(ToWH) {
    const req = new InputRequest();

    this.ToOfficers = [];

    req.DIRECTION_ID = "12";
    req.TYPEID = "GET_OFFICER_NAME";
    req.INPUT_01 = ToWH;
    this.reg.ToOfficer.setValue(null);

    this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.ToOfficers = data.Details;
      }
    },
      error => console.log(error));

  }
  LoadLocations() {

    var whid = "";
    if (this.logusertype == "WAREHOUSE") {
      whid = this.workLocationCode;
    }
    else {
      whid = this.reg.Warehouseid.value;
    }
    const req = new InputRequest();
    req.DIRECTION_ID = "14";
    req.TYPEID = "LOCATION";
    this.worklocations = [];
    this.service.postData(req, "SR_GETALLLOCATIONS").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.worklocations = data.Details?.filter(dep => (dep.id != whid));
      }

    },
      error => console.log(error));
  }
  LoadBookings(row) {


    const req = new InputRequest();

    //const rowsleted = this.rowseledted as any;
    const rowsleted = row.data;
    debugger;
    this.BookingList = [];
    req.DIRECTION_ID = "12";
    if (rowsleted.wagoN_MOVEMENT_TYPE == "Receipt In") {
      req.TYPEID = "IN_WAGON_CHECK";
    }
    else {
      req.TYPEID = "OUT_WAGON_CHECK";
    }


    req.INPUT_01 = this.workLocationCode;
    req.INPUT_02 = rowsleted.registratioN_ID;
    req.INPUT_03 = rowsleted.commoditY_ID;

    this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.BookingList = data.Details;
      }
      else {
        Swal.fire('warning', "No Space Available for Goods Request.....", 'warning');
      }
    },
      error => console.log(error));

  }
  LoadHTCompanyServices() {
    this.showloader = true;

    let obj: any;
    if (this.logusertype == "WAREHOUSE") {
      obj = { "INPUT_01": this.workLocationCode }
    }
    else {
      obj = { "INPUT_01": this.reg.Warehouseid.value }
    }

    this.htlist = [];

    this.service.postData(obj, "GetWHHTContractors").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.htlist = data.Details;
      }
    },
      error => console.log(error));
  }
  LoadContractors_Transport_Servisec() {


    this.showloader = true;
    let obj: any = {
      "INPUT_01": this.workLocationCode, "INPUT_02": "2",
      "INPUT_03": this.s_wagoN_MOVEMENT_TYPE == "Receipt In" ? "Inward" : "Outward", "INPUT_04": this.transportreg.HTComName.value
    }
    this.tslist = [];
    this.transportreg.TrasportName.setValue(null);

    this.service.postData(obj, "GetHTServicesList").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.tslist = data.Details;
      }
    },
      error => console.log(error));
  }
  LoadContractors_Servisec() {
    this.showloader = true;
    let obj: any = {
      "INPUT_01": this.workLocationCode, "INPUT_02": "1",
      "INPUT_03": this.s_wagoN_MOVEMENT_TYPE == "Receipt In" ? "Inward" : "Outward", "INPUT_04": this.s_hT_REGISTRATION_ID
    }
    this.hmlist = [];

    this.service.postData(obj, "GetHTServicesList").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.hmlist = data.Details;
      }
    },
      error => console.log(error));
  }
  GetPrice(index) {

    this.htpriclist = [];
    this.showloader = true;
    let obj: any = {
      "INPUT_01": this.workLocationCode, "INPUT_02": "1", "INPUT_03": this.s_wagoN_MOVEMENT_TYPE == "Receipt In" ? "Inward" : "Outward",
      "INPUT_04": this.h.value[index].ServiceName, "INPUT_05": this.s_baG_WEIGHT, "INPUT_06": this.s_hT_REGISTRATION_ID
    }

    this.service.postData(obj, "GetHTServicesPrice").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.htpriclist = data.Details;
      }
    },
      error => console.log(error));

  }
  GetTonPrice() {
    this.htpriclist = [];
    debugger;
    this.showloader = true;
    const req = new InputRequest();

    let obj: any = {
      "DIRECTION_ID": "12",
      "TYPEID": "SERVICE_PRICE_DP",
      "INPUT_01": this.workLocationCode,
      "INPUT_02": this.transportreg.HTComName.value,
      "INPUT_03": this.transportreg.TrasportName.value,
    }

    this.service.postData(obj, "SR_Common_Insert_Save").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.tspriclist = data.Details;
      }
    },
      error => console.log(error));

  }
  caltotwt() {
    if (this.reg.Bags.value && this.reg.Bags.value) {
      this.reg.TotalWeight.setValue(((Number(this.reg.Bags.value) * this.reg.Weight.value) / 1000).toFixed(3));
    }
    else { this.reg.TotalWeight.setValue(''); }
  }
  GetContractDetails(row) {
    debugger;
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "12";
    req.TYPEID = "Get_token_wagon_movement";
    req.INPUT_01 = row.data.wM_TOKEN_ID;
    this.service.postData(req, "SERVICE_PROFILE").subscribe(data => {

      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {


        var requestdata = data.Details['table'][0];

        this.vcommodity = requestdata.commodity;
        this.vwagoN_MOVEMENT_TYPE = requestdata.wagoN_MOVEMENT_TYPE1;
        this.vdistance = requestdata.distance;
        this.vbaG_WEIGHT = requestdata.baG_WEIGHT;
        this.vnO_OF_BAGS = requestdata.nO_OF_BAGS;
        this.vtotaL_WEIGHT = requestdata.totaL_WEIGHT;
        this.vhT_Officer_Name = requestdata.officeR_NAME;
        this.vregistratioN_NAME = requestdata.registratioN_NAME;
        this.vLocation = requestdata.location;
        this.vdistance = requestdata.distance;
        this.vwM_TOKEN_ID = requestdata.wM_TOKEN_ID;
        this.vremarks = requestdata.remarks;
        this.vstatus = requestdata.status;


        this.vhamalies = data.Details['table1'];

        this.vtransports = data.Details['table2'];

        this.vhT_CONTACT_NAME = data.Details['table2'][0].contacT_NAME

        if (data.Details['table2'][0] != null) {
          this.vhT_CONTACT_NAME = data.Details['table2'][0].contacT_NAME

        }
        this.vgoodsrequest = data.Details['table3'];


        this.viewModal.show();

      }
    },
      error => console.log(error));

  }


  SubmitHTDetails() {
    if (this.logusertype == "DEPOSITER") {
      if (!this.reg.Warehouseid.value) {
        Swal.fire('warning', "Please Select Warehouse Name", 'warning');
        return false;
      }
    }
    this.WagonRequestSubmit = true;

    if (this.HTMappingForm.invalid) {
      return false;
    }


    //
    if (this.reg.isgovtwh.value == "0" && !this.reg.WHLocation.value) {
      Swal.fire('warning', "Please Select Wrehouse", 'warning');
      return false;
    }

    if (this.reg.isgovtwh.value == "0" && !this.reg.ToOfficer.value) {
      Swal.fire('warning', "Please Select Supervisor", 'warning');
      return false;
    }

    if (this.reg.isgovtwh.value == "1" && !this.reg.State.value) {
      Swal.fire('warning', "Please Select State", 'warning');
      return false;
    }

    if (this.reg.isgovtwh.value == "1" && !this.reg.privateWH.value) {
      Swal.fire('warning', "Please Enter Private Warehouse Name", 'warning');
      return false;
    }
    if (this.reg.isgovtwh.value == "1" && !this.reg.WHRemarks.value) {
      Swal.fire('warning', "Please Enter Remarks", 'warning');
      return false;
    }
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = (this.logusertype == "DEPOSITER" ? this.reg.Warehouseid.value : this.workLocationCode);
    req.INPUT_02 = this.reg.MovementType.value;
    req.INPUT_03 = this.reg.DepositorName.value;
    //req.INPUT_04 = this.reg.Distance.value;
    req.INPUT_05 = this.reg.Bags.value;
    req.INPUT_06 = this.reg.Weight.value;
    req.INPUT_07 = this.reg.TotalWeight.value;
    req.INPUT_08 = this.reg.CommodityName.value.split(":")[0];
    req.INPUT_09 = null;
    req.INPUT_10 = this.reg.WHLocation.value;
    req.INPUT_11 = this.reg.State.value;
    req.INPUT_12 = this.reg.Officer.value;
    //req.INPUT_13 = null;
    req.INPUT_14 = this.reg.isgovtwh.value;
    req.INPUT_15 = this.reg.WHRemarks.value;
    req.INPUT_16 = this.reg.privateWH.value;
    req.INPUT_17 = this.reg.ToOfficer.value;
    req.INPUT_18 = this.reg.trucksheetNo.value;

    req.INPUT_19 = this.reg.ronumber.value;

     
    req.INPUT_20 = this.reg.Variety.value.split(":")[0];
    req.INPUT_21 = this.reg.grade.value.split(":")[0];
    req.INPUT_22 =this.reg.CropYear.value.split(":")[0];
    req.INPUT_23 = this.reg.Comisurancevalue.value;


    req.DIRECTION_ID = "12";
    req.TYPEID = "106";
    req.INPUT_35 = "Error Occured while Wagon Movement Request Insert Details";

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    console.log(req,"SubmitDetails")
    this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        Swal.fire('success', "Wagon Movement Request Raised & Token " + data.Details[0].tokeN_ID + "  Generated Successfully !!!", 'success');

        this.resetwagonrequest();
        this.HTMappingForm.controls['DepositorName'].enable();
        this.LoadData();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));


  }

  GenerateRequest() {

    debugger;
    this.goddssubmit = true;
    //const rowsleted = this.rowseledted as any;
    // if (!this.qualty.DocPath.value && this.Authstatus != "1") {
    //   Swal.fire('warning', "Please Upload Document", 'warning');
    //   return false;
    // }
    if (!this.qualty.radname.value) {
      Swal.fire('warning', "Please select Goods In/Out Request Date", 'warning');
      return false;
    }
    if (!this.qualty.not.value && this.qualty.not.value == "0") {
      Swal.fire('warning', "Please enter no of trucks", 'warning');
      return false;
    }
    if (this.qualty.radname.value == "0") {
      if (!this.qualty.girdate.value) {
        Swal.fire('warning', "Please select Goods In/Out Request Date", 'warning');
        return false;
      }
    }

    if (!this.qualty.CropYear.value) {
      Swal.fire('warning', "Please select Crop Year", 'warning');
      return false;
    }
   
    this.showloader = true;
    
    const rowsleted = this.rowseledted as any;
    const req = new InputRequest();
    req.INPUT_01 = this.s_warehousE_CODE;
    req.INPUT_02 = this.s_registratioN_ID;
    req.INPUT_03 = this.qualty.Bookingid.value;
    req.INPUT_04 = this.s_wagoN_MOVEMENT_TYPE == "Receipt In" ? "1" : "2";
    req.INPUT_05 = (this.Authstatus == 1 ? this.Docpath : this.qualty.DocPath.value);
    req.INPUT_06 = this.s_registratioN_ID.substring(0, 3);
    req.INPUT_07 = this.s_commoditY_ID;
    req.INPUT_08 = this.s_wM_TOKEN_ID;
    if (this.qualty.radname.value == "0") {
      req.INPUT_09 = this.datef.format(this.qualty.girdate.value);
    }
    req.INPUT_10 =  this.qualty.not.value;
    req.INPUT_21 = this.qualty.CropYear.value;
    req.INPUT_19 = rowsleted.varietY_ID;
    req.INPUT_20 = rowsleted.gradE_ID; 
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    console.log(req,"Generate Request")

    this.service.postData(req, "Savereceiptin").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Authstatus == "";

        if (this.s_wagoN_MOVEMENT_TYPE == "Receipt In") {
          Swal.fire('success', "Goods IN Deatils Saved & Token " + data.Details[0].tokeN_ID + " Generated Successfully !!!", 'success');
          // this.resetgoodsrequest()
          // this.LoadData();
          //window.location.href = this.service.sidemenuurl + '/WagonGateIn';
          window.location.href = this.service.sidemenuurl + '/ReceiptInWagon';
          //this.router.navigate(['/WagonGateIn']);
        }
        else {
          Swal.fire('success', "Goods Out Request Token " + data.Details[0].tokeN_ID + " Generated Successfully !!!", 'success');
          // this.resetgoodsrequest()
          // this.LoadData();
          //window.location.href = this.service.sidemenuurl + '/OutGateIn';
          window.location.href = this.service.sidemenuurl + '/DepositorReceiptOut';
          //this.router.navigate(['/OutGateIn']);

        }

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));


  }
  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }


  resetforms() {

  }

  resetwagonrequest() {
    this.HTMappingForm.reset();

    this.reg.DepositorName.setValue("");
    this.reg.CommodityName.setValue("");
    this.reg.MovementType.setValue("");
    this.reg.Officer.setValue("");
    this.reg.ToOfficer.setValue("");
    this.reg.Bags.setValue("");
    this.reg.Weight.setValue("");
    this.reg.TotalWeight.setValue("");
    this.reg.isgovtwh.setValue("");

    this.reg.isgovtwh.setValue("");
    this.reg.privateWH.setValue("");
    this.reg.WHLocation.setValue("");

    this.CommoList = [];

    this.WagonRequestSubmit = false;


  }
  resetgoodsrequest() {
    this.goodsrequestForm.reset();

    this.BookingList = [];

    this.qualty.DocPath.setValue("");
    this.qualty.RegDoc.setValue("");

    this.progress = 0;
    this.message = "";

    this.isgoodsrequest = false;

  }

  resettransport() {
    this.transportreg.HTComName.setValue("");

    this.transportreg.TransportPrice.setValue("");
    this.transportreg.TrasportName.setValue("");

    // this.h.reset();
    // this.h.clear();
    // this.h.push(this.formBuilder.group({
    //   ServiceName: [null, Validators.required],
    //   HMPrice: ['', Validators.required]
    // }));

    this.transportsubmit = false;

    this.istransportrequest = false;
  }
  resettransit() {

    this.h.reset();
    this.h.clear();
    this.h.push(this.formBuilder.group({
      ServiceName: [null, Validators.required],
      HMPrice: ['', Validators.required]
    }));

    this.istransitsubmit = false;

    this.istransitrequest = false;
  }
  resetverification() {

    this.verificationform.reset();


    this.Uploaddoc.UploadDocPath.setValue("");
    this.Uploaddoc.UploadRegDoc.setValue("");

    this.Uploaddoc.Verweight.setValue("");

    this.Uploaddoc.Remarks.setValue("");

    this.Uploadmessage = "";
    this.Uploadprogressdata = 0;

    this.isverificationrequest = false;
    this.verificationSubmit = false;

  }

  isgovdisable: boolean = false;
  movementchange(value) {
    if (value == "0") {

      // if (this.reg.MovementType.value == "OUT") {
      //   Swal.fire('warning', "You cann't make wagon request for Receipt Out for APSWC Warehouse...!", 'warning');
      //   this.reg.isgovtwh.setValue("");
      // }

      this.reg.ToOfficer.setValue(null);
      this.reg.WHLocation.setValue(null);
    }
    else {

      // this.isgovdisable=false;

      // this.reg.isgovtwh.setValue("0");
      // this.reg.WHLocation.setValue("");
      this.reg.State.setValue(null);
      this.reg.privateWH.setValue("");
      this.reg.WHRemarks.setValue("");
    }
  }
  istransportrequest: boolean = false;

  TransitClick(event) {
    if (this.IsPerAdd == "1") {
      if (event.node.selected == true) {
        

        this.istransitrequest = true;

        this.rowseledted = {};
        this.rowseledted = event.node.data;
        const rowsleted = this.rowseledted as any;

        this.s_wM_TOKEN_ID = event.data.wM_TOKEN_ID;
        this.s_wagoN_MOVEMENT_TYPE = event.data.wagoN_MOVEMENT_TYPE;
        this.s_commoditY_ID = event.data.commoditY_ID;
        this.s_registratioN_ID = event.data.registratioN_ID;
        this.s_baG_WEIGHT = event.data.baG_WEIGHT;
        this.s_hT_REGISTRATION_ID = event.data.hT_REGISTRATION_ID;
        this.s_warehousE_CODE = event.data.warehousE_CODE;
        this.LoadContractors_Servisec();

      }
    }
  }
  WagonTransportClick(event) {

    if (this.IsPerAdd == "1") {
      if (event.node.selected == true) {
        
        this.rowseledted = {};
        this.rowseledted = event.node.data;
        const rowsleted = this.rowseledted as any;
        this.istransportrequest = true;

        this.s_wM_TOKEN_ID = event.data.wM_TOKEN_ID;
        this.s_wagoN_MOVEMENT_TYPE = event.data.wagoN_MOVEMENT_TYPE;
        this.s_commoditY_ID = event.data.commoditY_ID;
        this.s_registratioN_ID = event.data.registratioN_ID;
        this.s_baG_WEIGHT = event.data.baG_WEIGHT;
        this.s_warehousE_CODE = event.data.warehousE_CODE;


      }
    }
  }
  makeCellClicked(row) {
    this.qualty.Bookingid.setValue(null);
    if (this.IsPerAdd == "1") {
      this.isgoodsrequest = true;

      this.rowseledted = {};
      this.rowseledted = row.data;
      const rowsleted = this.rowseledted as any;
      const rowdata = row.data;


      this.s_wM_TOKEN_ID = rowdata.wM_TOKEN_ID;
      this.s_wagoN_MOVEMENT_TYPE = rowdata.wagoN_MOVEMENT_TYPE;
      this.s_commoditY_ID = rowdata.commoditY_ID;
      this.s_registratioN_ID = rowdata.registratioN_ID;
      this.s_baG_WEIGHT = rowdata.baG_WEIGHT;
      this.s_warehousE_CODE = rowdata.warehousE_CODE;

      this.LoadBookings(row);
      //this.rowseledted = event.node.data;
    }

  }

  closerequest(row) {

    const rowdata = row.data;
    this.rowseledted = {};
    this.rowseledted = row.data;
    const rowsleted = this.rowseledted as any;

    Swal.fire({
      title: 'Are you sure?',
      text: "You want to Close the Wagon Request " + rowdata.wM_TOKEN_ID + " !",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'No',
      confirmButtonText: 'Yes'
    }).then((result) => {
      if (result.isConfirmed) {

        const req = new InputRequest();

        //const rowsleted = this.rowseledted as any;
        const rowsleted = row.data;


        req.DIRECTION_ID = "12";
        req.TYPEID = "110";


        req.INPUT_01 = this.workLocationCode;
        req.INPUT_02 = rowsleted.wM_TOKEN_ID;

        this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
          this.showloader = false;
          if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
            Swal.fire('success', "Wagon Request Closed Successfully !!!", 'success');
            this.LoadData();
          }
          else {
            Swal.fire('warning', data.StatusMessage, 'warning');
          }
        },
          error => console.log(error));

      }

    });


  }

  WagonrequestClick(event) {
    this.isgoodsrequest = true;
    debugger;
    this.GetContractDetails(event);
    //this.rowseledted = event.node.data;





  }
  verificationClick(event) {
    if (this.IsPerAdd == "1") {
      if (event.node.selected == true) {
        this.rowseledted = {};
        this.rowseledted = event.data;
        const rowsleted = this.rowseledted as any;
        this.isverificationrequest = true;

        this.s_wM_TOKEN_ID = event.data.wM_TOKEN_ID;
        this.s_wagoN_MOVEMENT_TYPE = event.data.wagoN_MOVEMENT_TYPE;
        this.s_commoditY_ID = event.data.commoditY_ID;
        this.s_registratioN_ID = event.data.registratioN_ID;
        this.s_baG_WEIGHT = event.data.baG_WEIGHT;
        this.s_warehousE_CODE = event.data.warehousE_CODE;

      }
    }
  }
  AddHmService() {
    this.h.push(this.formBuilder.group({
      ServiceName: [null, Validators.required],
      HMPrice: ['', Validators.required]
    }));
  }


  RemoveHmService(index) {
    this.h.removeAt(index);
  }

  SubmitTransportDetails() {

    this.transportsubmit = true;

    debugger;

    if (this.TransportForm.invalid) {
      return false;
    }



    this.showloader = true;
    const req = new InputRequest();

    req.INPUT_02 = this.s_wM_TOKEN_ID;
    req.INPUT_01 = this.workLocationCode
    req.INPUT_03 = this.transportreg.HTComName.value;
    req.INPUT_04 = this.transportreg.TrasportName.value;
    req.INPUT_05 = this.transportreg.TransportPrice.value;
    req.INPUT_06 = "2";
    req.INPUT_07 = "TRANSPORT";


    req.DIRECTION_ID = "12";
    req.TYPEID = "109";

    req.INPUT_35 = "Error Occured Wagon Request Upload Details";

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        Swal.fire('success', "Transport Details Saved Successfully !!!", 'success');
        this.resettransport();
        this.LoadData();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));


  }

  SubmitTransitDetails() {

    this.istransitsubmit = true;

    debugger;

    if (this.TransitForm.invalid) {
      return false;
    }


    this.showloader = true;

    let seridlist: string[] = [];
    let sertypelist: string[] = [];
    let serpricelist: string[] = [];
    let serweitlist: string[] = [];
    let sercatlist: string[] = [];

    for (let i = 0; i < this.h.length; i++) {
      seridlist.push(this.h.value[i].ServiceName);
      sertypelist.push(this.s_wagoN_MOVEMENT_TYPE == "Receipt In" ? "Inward" : "OutWard");
      sercatlist.push("1");
      serpricelist.push(this.h.value[i].HMPrice);
    }

    const req = new InputRequest();

    req.INPUT_01 = this.workLocationCode;
    req.INPUT_02 = this.s_wM_TOKEN_ID;
    req.INPUT_03 = this.s_hT_REGISTRATION_ID;
    req.INPUT_04 = seridlist.join(',');
    req.INPUT_07 = serpricelist.join(',');
    req.INPUT_09 = sertypelist.join(',');
    req.INPUT_08 = sercatlist.join(',');


    req.DIRECTION_ID = "12";
    req.TYPEID = "107";


    req.INPUT_35 = "Error Occured while Wagon Movement Transit Insert Details";

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        Swal.fire('success', "Transit Details Saved Successfully !!!", 'success');
        this.resettransit();
        this.LoadData();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));


  }
  SubmitDocuments() {
    this.verificationSubmit = true;

    debugger;

    if (this.verificationform.invalid) {
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();

    req.INPUT_01 = this.s_wM_TOKEN_ID;
    req.INPUT_02 = (this.Authstatus == 1 ? this.UploadDocPath : this.Uploaddoc.UploadDocPath.value);
    req.INPUT_03 = this.Uploaddoc.Remarks.value;
    req.INPUT_04 = this.Uploaddoc.Verweight.value;
    req.INPUT_05 = this.workLocationCode;


    req.DIRECTION_ID = "12";
    req.TYPEID = "108";


    req.INPUT_35 = "Error Occured Wagon Verification Details";

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SR_Common_Insert_Save").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        Swal.fire('success', "Data Saved Successfully !!!", 'success');
        this.resetverification();
        this.LoadData();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));


  }


  uploadFile(event, reqtype) {
    this.seldocpath = "";
    this.seldoctype = "";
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

      this.seldoccat = filetype;

      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype = 'IMAGE';
      else
        this.seldoctype = 'PDF';

      if (filesize > 2615705) {
        Swal.fire('info', 'File size must be upto 2 MB', 'info');
        return false;
      }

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
      formData.append('pagename', "WagonReceiptInOutRequest");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldoctype = '';
            this.progress = 0;
            // this.Rdoc_change1=false;

            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {

            if (reqtype == "INOUT") {
              if (event.type === HttpEventType.UploadProgress)
                this.progress = Math.round(100 * event.loaded / event.total);
              else if (event.type === HttpEventType.Response) {
                this.message = 'Upload success.'
                this.uploadINOUTFinished(event.body);
              }

            }
            else {
              if (event.type === HttpEventType.UploadProgress)
                this.Uploadprogressdata = Math.round(100 * event.loaded / event.total);
              else if (event.type === HttpEventType.Response) {
                this.Uploadmessage = 'Upload success.'
                this.uploadFinished(event.body);
              }
            }
          }
        });
    }
  }
  public uploadINOUTFinished = (event) => {
    this.qualty.DocPath.setValue(event.fullPath);
  }
  public uploadFinished = (event) => {
    this.Uploaddoc.UploadDocPath.setValue(event.fullPath);
  }
  public createImgPath = (serverPath: string) => {

    return `${this.service.filebaseUrl.replace("api/FilesUpload", "")}${serverPath}`;

  }





  Docpriview(val) {

    // const blob = this.service.s_sd((val).split(',')[1], this.seldoccat);
    // const blobUrl = URL.createObjectURL(blob);
    // this.preview = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
    //this.preview = this.sanitizer.bypassSecurityTrustUrl(val);
    //this.preview = this.preview.changingThisBreaksApplicationSecurity;
    this.previewModal.show();

  }

  //// DigiLocker code
  CallDigilock() {
    if (!this.FilesDD && !this.UploadFilesDD) {
      this.showloader = true;
      var pagename = "Goods_In_Request";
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

  //QualityChecking


  isSubmit: boolean = false;
  istable: boolean = false;


  Qparms: FormArray;

  dep_comf_list: any[];
  comd_vartylist: any[];
  gradelist: any[];
  qualtypramlist: any[];
  comdtylist: any[];
  isactive_flag: boolean = false;

  WToken: any;

  makeCellClickedqc(event) {
    debugger;
    if (this.IsPerAdd == "1") {

      this.WToken = "";
      this.comd_vartylist = [];
      this.gradelist = [];
      this.istable = false;
      this.isactive_flag = false;
      this.qualtypramlist = [];
      this.qualtych.Variety.setValue(null);
      this.qualtych.commoditygroup.setValue("");
      this.qualtych.grade.setValue(null);
      this.qualtych.IsActpt_reject.setValue("");
      this.qualtych.reject_rmks.setValue("");
      this.showloader = true;
      if (event.node.selected == true) {
        this.rowseledted = {};
        this.loadvarieties(event.node.data, "VARIETY")
        this.rowseledted = event.node.data;
        this.WToken = event.node.data.wM_TOKEN_ID;

      }
    }


  }

  onSelectionChanged(event) {
    var rowCount = event.api.getSelectedNodes().length;
    //window.alert('selection changed, ' + rowCount + ' rows selected');
  }

  loadvarieties(slctddata: any, val) {
    debugger;

    const req = new InputRequest();
    if (val == "VARIETY") {

      req.INPUT_01 = slctddata.commoditY_CODE.trim();
      req.INPUT_02 = slctddata.commoditY_ID.trim();
      req.INPUT_04 = val;
    }
    else {
      this.gradelist = [];
      req.INPUT_01 = slctddata.commoditY_CODE.trim();
      req.INPUT_02 = slctddata.commoditY_ID.trim();
      req.INPUT_03 = this.qualtych.Variety.value.split(":")[0];
      req.INPUT_04 = val;
    }
    this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (val == "VARIETY")
          this.comd_vartylist = data.Details;
        else {
          this.gradelist = data.Details;

        }

      }
      else {
        this.showloader = false;
      }

    },

      error => console.log(error));
    this.showloader = false;

  }

  loadgrades(val) {


    this.gradelist = [];
    this.istable = false;
    this.qualtypramlist = [];
    this.qualtych.grade.setValue(null);
    if (this.qualtych.Variety.value) {
      this.showloader = true;
      this.loadvarieties(this.rowseledted, val)
    }
  }
  LoadQualtyprams() {

    this.qualtych.commoditygroup.setValue("");
    const rowsleted = this.rowseledted as any;
    this.qualtypramlist = [];
    this.QP.reset();
    this.QP.clear();
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = rowsleted.commoditY_CODE.trim();
    req.INPUT_02 = rowsleted.commoditY_ID.trim();
    req.INPUT_03 = this.qualtych.Variety.value.split(":")[0];
    req.INPUT_04 = this.qualtych.grade.value.split(":")[0];
    this.qualtych.commoditygroup.setValue(rowsleted.commoditY_GROUP);
    this.service.postData(req, "GetQualityPrameters").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.qualtypramlist = data.Details;
        this.AddQp();
        this.LoadGodown();
        this.FillQPDetails(this.qualtypramlist);
        this.showloader = false;
        // this.AddQE();

      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.showloader = false;
      }

    },

      error => console.log(error));
    this.showloader = false;



  }


  isactive() {

    if (this.qualtych.IsActpt_reject.value == '0')
      this.isactive_flag = true;
    else
      this.isactive_flag = false;



  }
  AddQp() {
    this.QP.push(this.formBuilder.group({
      PramID: ['', Validators.required],
      PramName: ['', Validators.required],
      pramvalue: ['', Validators.required],
      pramentervalue: [''],


    }));

  }


  FillQPDetails(QPdata: any) {
    for (let i = 0; i < QPdata.length; i++) {
      if (i != 0) {
        this.QP.push(this.formBuilder.group({
          PramID: ['', Validators.required],
          PramName: ['', Validators.required],
          pramvalue: ['', Validators.required],
          pramentervalue: [''],


        }));
      }

      this.QP.controls[i].patchValue({
        PramID: QPdata[i].qtY_ID,
        PramName: QPdata[i].qtY_NAME,
        pramvalue: QPdata[i].percentage,
      });

    }
    this.istable = true;
  }


  SaveQualityChecking(stype) {
    this.isSubmit = true;

    const savetype: string = stype;

    // stop here if form is invalid
    if (this.QualtyForm.invalid) {
      return false;
    }
    // if (!this.qualty.IsActpt_reject.value) {      
    //     Swal.fire('warning', "Please Select Goods Status", 'warning');
    //     return false;    
    // }

    // if (this.qualty.IsActpt_reject.value=='0') {
    //   if (!this.qualty.reject_rmks.value) {
    //     Swal.fire('warning', "Please Enter Rejected Remarks", 'warning');
    //     return false;
    //   }
    // }


    for (let i = 0; i < this.QP.length; i++) {
      if (!this.QP.value[i].pramentervalue) {
        Swal.fire('warning', "Please Enter All Quality Parameters", 'warning');
        return false;
      }
    }

    let QP_idlist: string[] = [];
    let QP_namelist: string[] = [];
    let QP_ACTUALlist: string[] = [];
    let QP_ENTERlist: string[] = [];

    let QE_Glist: string[] = [];
    let QE_Clist: string[] = [];
    let QE_Slist: string[] = [];
    let QE_Tlist: string[] = [];


    for (let i = 0; i < this.QP.length; i++) {
      if (!this.QP.value[i].pramentervalue) {
        Swal.fire('warning', "Please Enter All Quality Parameters", 'warning');
        return false;
      }
      QP_idlist.push(this.QP.value[i].PramID);
      QP_namelist.push(this.QP.value[i].PramName);
      QP_ACTUALlist.push(this.QP.value[i].pramvalue);
      QP_ENTERlist.push(this.QP.value[i].pramentervalue);
    }

    for (let i = 0; i < this.QE.length; i++) {

      QE_Glist.push(this.QE.value[i].godown);
      QE_Clist.push(this.QE.value[i].com);
      QE_Slist.push(this.QE.value[i].stack);
      QE_Tlist.push(this.QE.value[i].token);

    }

    const rowsleted = this.rowseledted as any;
    //const bcount: string = rowsleted.bookinG_COUNT;
    const req = new InputRequest();


    req.INPUT_01 = QE_Tlist.join(',');
    req.INPUT_02 = rowsleted.bookinG_ID;//booking id
    req.INPUT_03 = rowsleted.reservatioN_ID//regist id
    req.INPUT_04 = this.workLocationCode;//WHID
    req.INPUT_05 = rowsleted.commoditY_CODE;
    req.INPUT_06 = rowsleted.commoditY_GROUP;
    req.INPUT_07 = rowsleted.commoditY_ID;
    req.INPUT_08 = rowsleted.commodity;
    req.INPUT_09 = this.qualtych.Variety.value.split(":")[0];
    req.INPUT_10 = this.qualtych.Variety.value.split(":")[1];
    req.INPUT_11 = this.qualtych.grade.value.split(":")[0];
    req.INPUT_12 = this.qualtych.grade.value.split(":")[1];
    req.INPUT_13 = QP_namelist.join(',');
    req.INPUT_14 = QP_idlist.join(',');
    req.INPUT_15 = QP_ACTUALlist.join(',');//percentage
    req.INPUT_16 = QP_ENTERlist.join(',');
    req.INPUT_17 = "1";//Receipt In
    req.INPUT_18 = savetype;//this.qualty.IsActpt_reject.value;
    req.INPUT_19 = this.qualtych.reject_rmks.value;
    req.INPUT_20 = rowsleted.registratioN_TYPE;//reg type
    req.INPUT_21 = rowsleted.wM_TOKEN_ID;//wagon request id
    req.INPUT_22 = QE_Glist.join(',');//gowdownlist
    req.INPUT_23 = QE_Clist.join(',');//compartment list
    req.INPUT_24 = QE_Slist.join(',');//stack list
    req.CALL_SOURCE = "WEB";
    req.USER_NAME = this.logUsercode;
    this.service.postData(req, "SaveQualityChecking").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];

        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Quality Checking Details Saved Successfully !!!", 'success');

        if (savetype == '1')
          //window.location.href = this.service.sidemenuurl + '/Stacking';
          window.location.href = this.service.sidemenuurl + '/GateInnew';
        //this.router.navigate(['/Stacking']);
        else
          this.reloadCurrentRoute();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));




  }




  //old--req
  LoadDep_ComodityDetails() {
    this.dep_comf_list = [];
    this.qualtypramlist = [];
    this.comd_vartylist = [];
    this.gradelist = [];
    this.istable = false;
    this.qualtych.DepositorName.setValue(null);
    this.qualtych.commoditygroup.setValue(null);
    this.qualtych.commodity.setValue(null);
    this.qualtych.Variety.setValue(null);
    this.qualtych.grade.setValue(null);

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.qualtych.Tknid.value;
    req.INPUT_02 = "COMDLISTOFTKN";
    this.service.postData(req, "WeighmentTokenList").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.dep_comf_list = data.Details;
        this.showloader = false;

      }
      else {
        //Swal.fire('warning', data.StatusMessage, 'warning');
        console.log(data.StatusMessage);
        this.showloader = false;
      }

    },

      error => console.log(error));
    this.showloader = false;

  }

  changedepstrname() {

    //alert(this.qualty.DepositorName.value.split(":")[1]);
    this.istable = false;
    this.qualtypramlist = [];
    this.comd_vartylist = [];
    this.gradelist = [];
    this.comdtylist = [];
    this.qualtych.commoditygroup.setValue(null);
    this.qualtych.commodity.setValue(null);
    this.qualtych.Variety.setValue(null);
    this.qualtych.grade.setValue(null);
    if (this.qualtych.DepositorName.value) {
      this.comdtylist = this.dep_comf_list.filter(m => m.bookinG_ID == this.qualtych.DepositorName.value.split(":")[1]);
      this.fillcommoditys(this.comdtylist);
    }


  }
  fillcommoditys(slctddata: any) {
    this.qualtych.commoditygroup.setValue(slctddata.commoditY_CODE);
    this.qualtych.commodity.setValue(slctddata.commodity_id);

  }
  changecmodtygrup() {

    this.comd_vartylist = [];
    this.gradelist = [];
    this.istable = false;

    this.qualtych.commodity.setValue(null);
    this.qualtych.Variety.setValue(null);
    this.qualtych.grade.setValue(null);


  }


  //Changed Code
  get QE() { return this.qualtych.QExam as FormArray; }

  AddQE() {
    this.QE.push(this.formBuilder.group({
      godown: ['', Validators.required],
      com: ['', Validators.required],
      stack: ['', Validators.required],
      token: ['', Validators.required],


    }));

  }

  RemoveQE(index) {
    this.QE.removeAt(index);
  }
  Godownlist: any[];
  LoadGodown() {
    this.showloader = true;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.WToken, "TYPEID": "WAGON_GODOWNS" }

    this.service.postData(obj, "ReceiptWagon").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Godownlist = data.Details;

      }
      else {



      }
    },
      error => console.log(error));
  }

  Comlist: any[];


  g: any;
  c: any;
  s: any;
  LoadCommodity(val) {
    this.showloader = true;
    this.g = val;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.WToken, "INPUT_02": val, "TYPEID": "WAGON_COMPARTMENTS" }

    this.service.postData(obj, "ReceiptWagon").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Comlist = data.Details;

      }
      else {



      }
    },
      error => console.log(error));
  }
  selecttokens: any[];
  tokensinse: any[];
  //tokencommalist: any = [];
  LoadcomTokens(val, i) {
    this.showloader = true;
    this.StackChecking(i);

    this.s = val;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.WToken, "INPUT_02": this.g, "INPUT_03": this.c, "INPUT_04": val, "TYPEID": "WAGON_STACK_QUALITY" }

    this.service.postData(obj, "ReceiptWagon").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.selecttokens = data.Details;


        this.QE.controls[i].patchValue({
          token: this.selecttokens[0].tokeN_ID

        });



      }
      else {



      }
    },
      error => console.log(error));
  }

  Stacklist: any[];
  LoadStack(val) {
    this.c = val;

    this.showloader = true;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.WToken, "INPUT_02": this.g, "INPUT_03": this.c, "TYPEID": "WAGON_STACKS" }

    this.service.postData(obj, "ReceiptWagon").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Stacklist = data.Details;

      }
      else {



      }
    },
      error => console.log(error));
  }
  Duplicate: any;
  id: number;
  StackChecking(k) {
    // this.Duplicate="1"
    let QE_Glist: string[] = [];
    let QE_Clist: string[] = [];
    let QE_Slist: string[] = [];
    let QE_Tlist: string[] = [];

    this.id = this.QE.length - 1;


    for (let i = 0; i < this.id; i++) {

      QE_Glist.push(this.QE.value[i].godown);
      QE_Clist.push(this.QE.value[i].com);
      QE_Slist.push(this.QE.value[i].stack);
      QE_Tlist.push(this.QE.value[i].token);



    }

    if (this.id != 0) {
      if ((QE_Glist.indexOf(this.QE.value[k].godown) !== -1) && (QE_Clist.indexOf(this.QE.value[k].com) !== -1) && (QE_Slist.indexOf(this.QE.value[k].stack) !== -1)) {
        Swal.fire('warning', "Already this stack submitted", 'warning'); this.RemoveQE(k); return;
      }
    }
  }



  insurancelist:any[];comd_vartylistreq:any[];gradelistreq:any[];
  loadvarietiesReq(val) {


    const req = new InputRequest();  
    if (val == "VARIETY") {

      this.reg.CropYear.setValue(null);
      this.reg.Variety.setValue(null);
    
      this.reg.grade.setValue(null);
      this.reg.Comisurancevalue.setValue(null);

      req.INPUT_01 = this.reg.CommodityName.value.split(":")[1];
      req.INPUT_02 = this.reg.CommodityName.value.split(":")[0];
      req.INPUT_04 = val;
    }
   else if (val == "INSURANCE") {

    req.INPUT_01 = this.reg.CommodityName.value.split(":")[1];
    req.INPUT_02 = this.reg.CommodityName.value.split(":")[0];
      
     // req.INPUT_06 =   slctddata.starT_DATE.replace("T00:00:00", "");
      req.INPUT_04 = "GRADE";
      req.INPUT_07 = val;
      req.INPUT_08 = this.reg.DepositorName.value;
      req.INPUT_09 = this.reg.Variety.value.split(":")[0];
      req.INPUT_10 = this.reg.grade.value.split(":")[0];
    }
    else {
      this.gradelistreq = [];


      req.INPUT_01 = this.reg.CommodityName.value.split(":")[1];
      req.INPUT_02 = this.reg.CommodityName.value.split(":")[0];
      req.INPUT_03 = this.reg.Variety.value.split(":")[0];
      req.INPUT_04 = val;
    }
    this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if (val == "VARIETY")
          this.comd_vartylistreq = data.Details;
       else if (val == "INSURANCE")
       {
          this.insurancelist = data.Details;
         // this.qualty.Comisurancevalue.setValue(data.Details[0].insurancE_VALUE);
       }
        else {
          this.gradelistreq = data.Details;

        }

      }
      else {
        //Swal.fire('warning', data.StatusMessage, 'warning');
        console.log(data.StatusMessage);
        this.showloader = false;
      }

    },

      error => console.log(error));
    this.showloader = false;

  }

  loadgradesReq(val) {

    
    this.gradelistreq = [];
    this.istable = false;
    this.reg.CropYear.setValue("");
    this.qualtypramlist = [];
    this.reg.grade.setValue(null);
    this.reg.Comisurancevalue.setValue(null);
    
    if (this.reg.Variety.value) {
      this.showloader = true;
      this.loadvarietiesReq(val)
    }
  }


  cropchange()
  {
if(this.reg.CropYear.value)
{
    this.reg.Comisurancevalue.setValue(this.reg.CropYear.value.split(":")[1]);
}
  }
  
  cropyearlist:any[];
  GetCropYearlist() {


    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = "CROP_YEAR";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.cropyearlist = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));

  }
  districts:any[];
  
  LoadDistricts() {
    this.service.getData("GetDistricts").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.districts = data.Details;

      }

    },
      error => console.log(error));
  }
  // maxDate:string;
  // getTime() {
  //   debugger;
  //   this.showloader = true;
  //   const req = new InputRequest();
  //   req.DIRECTION_ID = "57";
  //   req.TYPEID = "GET_DATE";
  //   this.service.postData(req, "DepartmentReports").subscribe(data => {
  //       this.showloader = false;
  //       if (data.statusCode == "401") {
  //           Swal.fire('warning', 'UnAuthorized User', 'warning');
  //           this.router.navigate(['/Login']);
  //           return;
  //       }
  //       if (data.StatusCode == "100") {
  //           this.maxDate = data.Details[0].currdate.split('-').reverse().join('-');
  //       } else {
  //           Swal.fire('warning', data.StatusMessage, 'warning');
  //       }
  //   }, error => console.log(error));
  // }

  maxDate: string;
  minDate: string;

  subtractDays(dateString: string, days: number): string {
      // Split the input date string into day, month, and year components
      const [day, month, year] = dateString.split('-').map(Number);

      // Create a Date object
      const date = new Date(year, month - 1, day);

      // Subtract the specified number of days
      date.setDate(date.getDate() - days);

      // Format the resulting date into "yyyy-mm-dd" format
      const formattedDate = [
          date.getFullYear(),
          String(date.getMonth() + 1).padStart(2, '0'),
          String(date.getDate()).padStart(2, '0')
      ].join('-');

      return formattedDate;
  }


      getTime() {
          debugger;
          this.showloader = true;
          const req = new InputRequest();
          req.DIRECTION_ID = "57";
          req.TYPEID = "GET_DATE";
          this.service.postData(req, "DepartmentReports").subscribe(data => {
              this.showloader = false;
              if (data.statusCode == "401") {
                  Swal.fire('warning', 'UnAuthorized User', 'warning');
                  this.router.navigate(['/Login']);
                  return;
              }
              if (data.StatusCode == "100") {
                  //this.minDate = this.subtractDays(data.Details[0].currdate, 15);
                //if(this.logUserName == "APSWC0249")
                // if(this.logUserName == "APSWC0027")
                // {
                //   this.minDate = "2025-02-03";
                // }
                // else 
                // if(this.logUserName == "APSWC0253")
                // {
                //   this.minDate = "2025-04-25";
                // }
                // else if(this.logUserName == "APSWC0176")
                // {
                //   this.minDate = "2025-03-16";
                // }
                // else if(this.logUserName == "APSWC0183")
                // {
                //   this.minDate = "2025-01-31";
                // }
                // else if(this.logUserName == "APSWC0123")
                // {
                //   this.minDate = "2025-03-27";
                // }
                // if(this.logUserName == "APSWC0176")
                // {
                //   this.minDate = "2025-06-13";
                // }
                // else if(this.logUserName == "APSWC0437")
                // {
                //   this.minDate = "2025-07-04";
                // }
                // else if(this.logUserName == "APSWC0276")
                // {
                //   this.minDate = "2025-04-05";
                // }
                // else if(this.logUserName == "APSWC0286")
                // {
                //   this.minDate = "2025-02-12";
                // }
                // else if(this.logUserName == "APSWC0277")
                // {
                //   this.minDate = "2025-01-23";
                // }
                // else if(this.logUserName == "APSWC0479")
                // {
                //   this.minDate = "2024-11-01";
                // }
                // else if(this.logUserName == "APSWC0119")
                // {
                //   this.minDate = "2025-06-07";
                // }
                // else 
                if(this.logUserName == "APSWC0027")
                {
                  this.minDate = "2025-06-23";
                }
                // else if(this.logUserName == "APSWC0176")
                // {
                //   this.minDate = "2025-06-13";
                // }
                else
                {
                  this.minDate = this.subtractDays(data.Details[0].currdate, 15);
                }
                this.maxDate = data.Details[0].currdate.split('-').reverse().join('-');
              } else {
                  Swal.fire('warning', data.StatusMessage, 'warning');
              }
          }, error => console.log(error));
      }
  
  


}

