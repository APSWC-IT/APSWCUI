import { Component, OnInit, ViewChild } from '@angular/core';

import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { HttpEventType } from '@angular/common/http';
import Swal from 'sweetalert2';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { DomSanitizer } from '@angular/platform-browser';
import { DigiServices } from 'src/app/Services/Digilocker.services';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { NULL_EXPR } from '@angular/compiler/src/output/output_ast';
//import { Console } from 'console';


@Component({
  selector: 'app-sped',
  templateUrl: './sped.component.html',
  styleUrls: ['./sped.component.css']
})
export class SPEDComponent implements OnInit {
  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('AddSection') public AddSection: ModalDirective;

  @ViewChild('LetOutR') public LetOutR: ModalDirective;


  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  logusertype: string = sessionStorage.getItem("logusertype");
  regusertpe: string = sessionStorage.getItem("Regusertype");

  @ViewChild('previewModal') public previewModal: ModalDirective;
  @ViewChild('DetailList') public DetailList: ModalDirective;
  @ViewChild('FilesList') public FilesList: ModalDirective;
  @ViewChild('millermodel') public millermodel: ModalDirective;
  
  @ViewChild('SRHmodel') public SRHmodel: ModalDirective;
  
  @ViewChild('SRHEditmodel') public SRHEditmodel: ModalDirective;

  @ViewChild('SPRR') public SPRR: ModalDirective;

  @ViewChild('inactive') public inactive: ModalDirective;


  @ViewChild('viewModal') public viewModal: ModalDirective;


  // SpaceReservPrevForm: FormGroup;
  showloader: boolean = false;
  isSubmit: boolean = false;
  commsubmi: boolean = false;
  ctype: boolean = false;
  DepForm: FormGroup;
  SPR: FormGroup;
  Miller: FormGroup;
  SRH: FormGroup;
  SRHSS: FormGroup;
  message: string = "";
  progress: number = 0;
  preview: any;

  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Depositor ID', width: 100, field: 'registereD_ID', onCellClicked: this.makeCellClicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "Depositor ID", headerTooltip: "Depositor ID",
    },

    { headerName: 'Warehouse Name', width: 100, field: 'warehousE_NAME', hide: (this.logusertype == "WAREHOUSE") },
    { headerName: 'Depositor Name', width: 200, field: 'name' },
    { headerName: 'Commodity Name', width: 200, field: 'commodity' },
    { headerName: 'Request Date', width: 150, field: 'bookinG_DATE' },
    { headerName: 'Reservation Start Date', width: 100, field: 'starT_DATE' },
    { headerName: 'Reservation End Date', width: 100, field: 'enD_DATE' },
    { headerName: 'Reserved', width: 200, field: 'reserved' },
    { headerName: 'Occupied', width: 150, field: 'occupied' },
    { headerName: 'Balance', width: 200, field: 'remaining' },
    { headerName: 'Depositor Type', width: 150, field: 'registratioN_NAME' },
    { headerName: 'Request ID', width: 160, field: 'bookinG_ID' },


  ];


  columnDefsM = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },

    { headerName: 'Millar Name', width: 350, field: 'milleR_NAME' },
    { headerName: 'Millar Code', width: 150, field: 'milleR_CODE' },
    { headerName: 'District', width: 150, field: 'districT_NAME' },
    { headerName: 'Mandal', width: 150, field: 'mmC_NAME' },
    { headerName: 'Village', width: 150, field: 'warD_VILLAGE_NAME' },
    { headerName: 'Address', width: 150, field: 'address' },

  ];


  columnDefsLR = [
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Booking ID', width: 100, field: 'bookinG_ID', onCellClicked: this.makeCellClickedLR.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "Booking ID", headerTooltip: "Booking ID",
    }, 
    { headerName: 'Depositor Name', width: 200, field: 'name' },
    { headerName: 'Commodity', width: 200, field: 'commodity' },
    
    { headerName: 'Compartment', width: 200, field: 'compartmenT_NAME' },
    { headerName: 'Godown No', width: 200, field: 'godowN_NAME' },
    { headerName: 'Reservation Start Date', width: 100, field: 'starT_DATE' }, 
    { headerName: 'Reserved Quantity', width: 100, field: 'reserveD_QUANTITY' },
    { headerName: 'Contract Type', width: 100, field: 'contracT_TYPE_NAME' },  


  ];

 


  DepositorrowData = [];
  public defaultColDef;
  dipositors: any = [];
  transports: any = [];
  gridColumnApi: any = [];
  gridApi: any = [];

  gridColumnApiLR: any = [];
  gridApiLR: any = [];

  gridColumnApiM: any = [];
  gridApiM: any = [];
  frameworkComponents: any;
  public components;
  selbookids: string = "";
  seldepids: string = "";
  selregtypes: string = "";
  commtype: string = "";
  selcomids: any = [];
  selwarehse: any = [];
  seldocpath: any;
  seldoctype: string = "";
  seldoccat: string = "";

  SectionID: any;
  code: any;
  Accesstoken: any;
  FilesDD: any;
  Docpath: any;
  Authstatus: any;
  UploadFilesDD: any;
  hided: boolean = true;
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
  SPInactive: FormGroup;
  LetOutForm: FormGroup;
  
  UpdateForm: FormGroup;
  SpaceReservForm: FormGroup;
  isactive_flag: boolean;
  isWarehouseMap: boolean;
  currWarehouseID: string;
  indexval: any;
  isLayout: boolean;
  layoutdata: any;
  WLmodal: any;
  Commoditylist: any[];
  Commodityrate_list: any[];
  rebatelist: any[];
  RUserType: string;
  type: string;
  cmgrp: any;
  comid: any;
  splitdob: string;
  RUserCode: string;
  gradelist: any[];
  vartyid: string;
  comd_vartylist: any;
  insurancelist: any[];
  myDisabledCondition: boolean = true;
  //DisabledCondition: boolean = true;
  grdeid: any;

  constructor(private datef: CustomDateParserFormatter, private router: Router, private service: CommonServices, private formBuilder: FormBuilder, private sanitizer: DomSanitizer,
    private digiservice: DigiServices) {
    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
    }

    
    this.SRHSS = this.formBuilder.group({
      srdate: [null, Validators.required],
      eddate: [null, Validators.required],
      tw: [null, Validators.required],
      bw: [null],
      nob: [null],
      SPrice: [null, Validators.required],


      SumStackDetails: new FormArray([
        this.formBuilder.group({
          bookinG_ID: [''],
          commoditY_GROUP: [''],
          commodity: [''],
          nO_OF_BAGS: [''],
          neT_WEIGHT: [''],
          price: [''],
          registratioN_NAME: [null],
          reserveD_QUANTITY: [''],
          starT_DATE: [null],
          enD_DATE: [null],
          contracT_TYPE_NAME:[null],
          reS_END_DATE:[null],
        })
      ])
    });
    

    this.SPR = this.formBuilder.group({
      srdate: [null, Validators.required],
      eddate: [null, Validators.required],
      tw: [null, Validators.required],
      bw: [null],
      nob: [null],
      SPrice: [null, Validators.required],

      
      depstoragetype1:[null, Validators.required],
      isinsurance1:[null, Validators.required],
      InsuranceCollection1:[null, Validators.required],
      istax1:[null, Validators.required],
      CGST1:[null, Validators.required],
      SGST1:[null, Validators.required],
      isrebate1:[null, Validators.required],
      Rebate1:[null, Validators.required],
      isexamption1:[null, Validators.required],
      OverAboveExamption1:[null, Validators.required],
      isquality1:[null, Validators.required],
      isstorageloss1:[null, Validators.required],
      NoOfDays1:[null, Validators.required],
      AcceptableLoss1:[null, Validators.required],

      SumStackDetails: new FormArray([
        this.formBuilder.group({
          bookinG_ID: [''],
          commoditY_GROUP: [''],
          commodity: [''],
          invoicE_MODE: [''],
          reserveD_QUANTITY: [''],
          commoditygroup: [''],
          Comisurancevalue: [null],
          InvoiceMode: [''],
          startdate: [null],
          CommodityType: [''],
          enddate: [null],
          SPrice: [''],
          InvoiceBasedOn: [''],
          storagetype: [''],
          isinsurance: [null],
          InsuranceCollection: [''],
          istax: [null],
          CGST: [''],
          SGST: [''],
          isrebate: [null],
          Rebate: [null],
          isexamption: [null],
          OverAboveExamption: [''],
          isquality: [null],
          issupervision: [null],
          SupervisionCharges: [''],
          issepinsinvoice: [null],
          isstorageloss: [null],
          selectedStack: [''],
          NoOfDays: [''],
          AcceptableLoss: [''],
          numberofbags: [''],
          BagWeight: [''],
          TotalWeight: [''],
          TotalArea: [''],
          contracT_TYPE: [''],
        })
      ])
    });
    this.DepForm = this.formBuilder.group({
      girdate: ['', Validators.required],
      ConsignmentNo: [''],
      ConsignmentD: [null],
      ConsignmentT: [null],
      ConsignmentS: [null],
      Consignment: [''],
      radname: [null, Validators.required],
      radtrans: [null, Validators.required],
      centype: [null, Validators.required],
      DocPath: [''],
      RegDoc: [''],

    });
    this.UpdateForm = this.formBuilder.group({
      StartDate: [null, Validators.required],
      EndDate: [null, Validators.required],
      BagWeight: [null, Validators.required],
      ReservedQuantity: [null, Validators.required],
      ResEndDate: [null, Validators.required],
    });
    this.Miller = this.formBuilder.group({
      millername: ['', Validators.required],
      millercode: ['', Validators.required],
      PDistrict: [null, Validators.required],
      PArea: [null, Validators.required],
      PMandal: [null, Validators.required],
      PVillage: [null],
      PHNO: [''],
      PStrName: [''],
      PLandmark: [''],
      PPincode: ['', [Validators.required, Validators.minLength(6)]],
    });
    this.SRH = this.formBuilder.group({
      WHtype: [null],
      WHName: [null, Validators.required],
      Depositor: [null, Validators.required],
      ResId: [null, Validators.required],
    });
    this.SPInactive = this.formBuilder.group({

      inadate: [null, Validators.required],

    });

    this.LetOutForm = this.formBuilder.group({

      LRDate: [null, Validators.required],
      Remarks: ['', Validators.required],

    });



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




    this.SpaceReservForm = this.formBuilder.group({
      // storagetype:['', Validators.required],
      // InvoiceMode:['', Validators.required],
      // commoditygroup:['', Validators.required],
      // commodity:['', Validators.required],
      // CommodityType:['', Validators.required],
      // startdate: ['', Validators.required],
      // enddate: ['', Validators.required],
      // Comisurancevalue:['', Validators.required],
      // SPrice:['', Validators.required],
      // numberofbags:['', Validators.required],
      // BagWeight:['', Validators.required],
      // //SPrice:['', Validators.required],
      // TotalArea:['', Validators.required],
      // TotalWeight:['', Validators.required],
      commodities: new FormArray([
        this.formBuilder.group({
          commoditygroup: [''],
          commodity: [''],
          //Variety:[''],
          Comisurancevalue: [null],
          // Grade:[''],

          InvoiceMode: [''],
          startdate: [null],
          CommodityType: [''],
          enddate: [null],
          SPrice: [''],
          InvoiceBasedOn: [''],
          storagetype: [''],
          isinsurance: [null],
          InsuranceCollection: [''],
          istax: [null],
          CGST: [''],
          SGST: [''],
          isrebate: [null],
          Rebate: [null],
          isexamption: [null],
          OverAboveExamption: [''],
          isquality: [null],
          issupervision: [null],
          SupervisionCharges: [''],
          issepinsinvoice: [null],
          isstorageloss: [null],
          //islockhandover:[null],
          selectedStack: [''],
          NoOfDays: [''],
          AcceptableLoss: [''],
          numberofbags: [''],
          BagWeight: [''],
          TotalWeight: [''],
          TotalArea: [''],

        })
      ])


    })




    //this.LoadInvoiceMode();
    this.loadContractlist();
    //this.loadWHcapcity();

    this.showloader = false;
    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {
        let Extend = "";

        let Inactive = "";
        let giReq = "";
        let dReq = "";
        Extend = '<span class="dropdown-item text-center addClick"><i class="fa fa-plus"></i> Extension</span>';
        dReq = '<span class="dropdown-item text-center Ded"><i class="fa fa-minus"></i>Extension/Deduction</span>';
        Inactive = '<span class="dropdown-item text-center editClick"><i class="fa fa-ban"></i> Inactive</span>';
        giReq = '<span class="dropdown-item text-center GoodsIn"><i class="fa fa-rocket"></i> GoodsIn Request</span>';



        var eSpan3 = document.createElement('div');

        eSpan3.innerHTML = '<u style="color:blue"  class="ow-anywhere" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + dReq +
          '</div>';

        return eSpan3;
      },




    };
  }
  NgbDateStruct: any;

  dataclicked(params) {
    //buttonRenderer
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center addClick" || params.event.target.classList.value == "fa fa-plus") {
        this.makeCellClicked(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center editClick" || params.event.target.classList.value == "fa fa-ban") {
        this.makeCellClicked(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center GoodsIn" || params.event.target.classList.value == "fa fa-rocket") {
        this.makeCellClicked(params);
      }
      else if (params.event.target.classList.value == "dropdown-item text-center Ded" || params.event.target.classList.value == "fa fa-minus") {
        this.makeCellClicked(params);
      }
    }
  }
  ssrh:boolean=false;;
  ngOnInit(): void {
    let now: Date = new Date();
    this.dep.radtrans.setValue("0");
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
    // this.LoadConsignment();

 
    if(this.logUserrole =="33" || this.logUserrole == '2')
    { 
      this.ssrh=true;
    }
    else if(sessionStorage.getItem("logUserworkLocationCode") == "H0001" && (sessionStorage.getItem("logUserSectionID") == "1" ||  sessionStorage.getItem("logUserSectionID") == "10" ))
    { 
      this.ssrh=true;
    }
    else{
      this.ssrh=false;
    }

  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //params.api.setRowData(this.DepositorrowData);
    //this.gridApi.sizeColumnsToFit();
    this.LoadDepositorList();
  }

  BindDataM(params) {
    this.gridApiM = params.api;
    this.gridColumnApiM = params.columnApi;

    this.LoadMillerList()
  }


  BindDataLR(params) {
    this.gridApiLR = params.api;
    this.gridColumnApiLR = params.columnApi;
    //params.api.setRowData(this.LetoutData);
      // this.LetOutRelease()
  }



  get dep() { return this.DepForm.controls; }
  get subf() { return this.SpaceReservForm.controls; }
  // get depform() { return this.DepositorSpaceReservForm.controls; }

  get s() { return this.SPR.controls; }
  get c() { return this.s.SumStackDetails as FormArray; }

  get f() { return this.subf.commodities as FormArray; }

  get ina() { return this.SPInactive.controls; }

  get lr() { return this.LetOutForm.controls; }

  get srh() { return this.SRHSS.controls; }
  get dl() { return this.srh.SumStackDetails as FormArray; }
  get u() { return this.UpdateForm.controls; }
  
  

  SumStackDetails

  public rowseledted: object;
  LevelID: any;
  recid: any;
   
  makeCellClicked(event) {
    let val = 4;
    this.LevelID = val;
    
    if (this.IsPerAdd == "1") {
      this.rowseledted = {};
      if (event.node.selected == true) {

        this.dep.radtrans.setValue("0");

        this.rowseledted = event.node.data;
        this.selbookids = event.node.data.bookinG_ID;
        this.seldepids = event.node.data.registereD_ID;
        this.selregtypes = event.node.data.registratioN_TYPE;

        this.selcomids = event.node.data.commoditY_ID;
        this.selwarehse = event.node.data.warehousE_CODE;
        this.commtype = event.node.data.commoditY_TYPE;
        this.recid = event.node.data.reC_ID; 
        
        

        if (val == 2) {
          this.InactiveApp();
        }
        else if (val == 1) {

          this.LoadSPaceResData(event.node.data.bookinG_ID, event.node.data.commoditY_ID, event.node.data.registereD_ID);
        }
        else if (val == 4) {
          this.c.reset();
          this.c.clear();
          this.SPRR.show();
          this.ExtDed = false;
          this.LoadSpacereservations();
        }
        else
          window.scrollTo(0, document.body.scrollHeight);



        if (event.node.data.registereD_ID == 'STA00001') {
          this.ctype = true;
          this.dep.centype.setValue(null);
        }
        else {
          this.ctype = false;
          this.dep.centype.setValue((event.node.data.commoditY_TYPE).toUpperCase());
        }

        //  if(event.node.data.remaining <= 20 )
        //  {
        //    Swal.fire('info', "Remaining Quantity for this Space Reservation ID is " + event.node.data.remaining + " Only", 'info');
        //    return false;
        //  }


      }
    }
  }
  InactiveApp() {
    Swal.fire({
      title: 'Do you want to Inactivate the Space Reservation/Request ' + this.selbookids,
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Yes',
      denyButtonText: `No`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        this.Inactive();
      } else if (result.isDenied) {

      }
    })
  }

  getSelectedRows(): void {
    const selectedNodes = this.agGrid.api.getSelectedNodes();
    const selectedData = selectedNodes.map(node => node.data);
    this.selbookids = selectedData.map(node => `${node.bookinG_ID}`).join(',');
    this.seldepids = selectedData.map(node => `${node.registereD_ID}`).join(',');
    this.selregtypes = selectedData.map(node => `${node.registratioN_TYPE}`).join(',');
    this.selcomids = selectedData.map(node => `${node.commoditY_ID}`).join(',');
    this.selwarehse = selectedData.map(node => `${node.warehousE_CODE}`).join(',');

  }

  AddMiller() {
    this.Miller.reset();

    this.millermodel.show();
  }
  dropdown: boolean = false;
  ConChang() {
    if (!this.dep.ConsignmentS.value && !this.dep.ConsignmentT.value) {
      Swal.fire('warning', "Please Select Consignment Type", 'warning');
      return false;
    }
    if (this.dep.ConsignmentT.value == "Partial" && this.dep.ConsignmentS.value != "1") {
      this.dropdown = true;
    }
    else {
      this.dropdown = false;
    }

  }
  ConChangType() {
    this.dep.ConsignmentS.setValue(null);
    this.dropdown = false;
  }

  LoadDepositorList() {
    this.showloader = true;

    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": (this.logusertype == "WAREHOUSE" ? this.workLocationCode : this.logUsercode), "INPUT_02": this.logusertype }

    this.service.postData(obj, "GetSpaceReservationDetails").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.dipositors = data.Details;
        console.log(this.dipositors);
        this.gridApi.setRowData(this.dipositors);

      }
      else
        this.gridApi.setRowData(this.dipositors);

    },
      error => console.log(error));
  }

  millerlist: any[];
  LoadMillerList() {
    this.showloader = true;

    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "TYPEID": "RICE_MILLERS_MASTER", "INPUT_01": (this.logusertype == "WAREHOUSE" ? this.workLocationCode : this.logUsercode), "INPUT_02": this.logusertype }

    this.service.postData(obj, "MillerData").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.millerlist = data.Details;

        this.gridApiM.setRowData(this.millerlist);
      }
      else
        this.gridApiM.setRowData(this.millerlist);

    },
      error => console.log(error));
  }


  consignlist: any[];
  LoadConsignment() {
    this.showloader = true;

    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "TYPEID": "PENDING_CONSIGNER_NO", "INPUT_01": (this.logusertype == "WAREHOUSE" ? this.workLocationCode : this.logUsercode), "INPUT_02": this.logusertype }

    this.service.postData(obj, "MillerData").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.consignlist = data.Details;


      }



    },
      error => console.log(error));
  }


  uploadFile(event) {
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
      formData.append('pagename', "ReceiptInRequest");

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
            if (event.type === HttpEventType.UploadProgress)
              this.progress = Math.round(100 * event.loaded / event.total);
            else if (event.type === HttpEventType.Response) {
              this.message = 'Upload success.'
              this.uploadFinished(event.body);
            }
          }

        });
    }
  }
  public uploadFinished = (event) => {
    this.dep.DocPath.setValue(event.fullPath);
  }

  // get prevsubf() { return this.SpaceReservForm.controls; }
  // get prevf() { return this.prevsubf.commodities as FormArray; }

  get commu() { return this.Miller.controls; }
  get SRHH() { return this.SRH.controls; }

  reservsubmi: boolean = true;

  SaveGateInDetails() {
    if (this.dep.radtrans.value == "1") {
      Swal.fire({
        title: 'Are Sure is it Book Transfer Transaction ,Yes?',
        icon: 'info',
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: 'Save',
        denyButtonText: `Don't save`,
      }).then((result) => {
        /* Read more about isConfirmed, isDenied below */
        if (result.isConfirmed) {
          // Swal.fire('Saved!', '', 'success')

          this.submitfinal();


        } else if (result.isDenied) {
          // Swal.fire('Changes are not saved', '', 'info')
          return false
        }
      })
    }
    else {
      this.submitfinal();
    }

  }


  submitfinal() {
    // this.getSelectedRows();
    this.isSubmit = true;
    const rowsleted = this.rowseledted as any;

    // if(rowsleted.remaining <= 0)
    // {
    //   Swal.fire('warning', "Space Reservation Quantity Exceded", 'warning');
    //   return false;
    // }
    debugger;
    if (!this.selbookids) {
      Swal.fire('warning', "Please Select at least One Depositor", 'warning');
      return false;
    }

    // if (!this.dep.DocPath.value && this.Authstatus != "1") {
    //   Swal.fire('warning', "Please Upload Document", 'warning');
    //   return false;
    // }

    // if (!this.dep.ConsignmentT.value) {
    //   Swal.fire('warning', "Please Consignment Type ", 'warning');
    //   return false;
    // }

    // if (!this.dep.ConsignmentS.value) {
    //   Swal.fire('warning', "Please Shipment Number ", 'warning');
    //   return false;
    // }
    // if (!this.dep.Consignment.value) {
    //   Swal.fire('warning', "Please Consignment Name ", 'warning');
    //   return false;
    // }

    if (!this.dep.radname.value) {
      Swal.fire('warning', "Please select Goods In Request Date", 'warning');
      return false;
    }
    if (!this.dep.centype.value) {
      Swal.fire('warning', "Please select Goods In Request Commodity Type", 'warning');
      return false;
    }

    if (this.dep.radname.value == "0") {
      if (!this.dep.girdate.value) {
        Swal.fire('warning', "Please select Goods In Request Date", 'warning');
        return false;
      }
    }

    // if(this.dropdown==true)
    // {
    //   if (!this.dep.ConsignmentD.value) {
    //     Swal.fire('warning', "Please select  Consignment Number", 'warning');
    //     return false;
    //   }
    // }
    // else{
    //   if (!this.dep.ConsignmentNo.value) {
    //     Swal.fire('warning', "Please enter  Consignment Number", 'warning');
    //     return false;
    //   }
    // }
    this.showloader = true;
    const req = new InputRequest();

    req.INPUT_01 = (this.logusertype == 'WAREHOUSE' ? this.workLocationCode : this.selwarehse);
    req.INPUT_02 = this.seldepids;
    req.INPUT_03 = this.selbookids;
    req.INPUT_04 = "1";
    req.INPUT_05 = (this.Authstatus == 1 ? this.Docpath : this.dep.DocPath.value);
    req.INPUT_06 = this.selregtypes;
    req.INPUT_07 = this.selcomids;
    if (this.dep.radname.value == "0") {
      req.INPUT_09 = this.datef.format(this.dep.girdate.value);
    }

    req.INPUT_11 = this.dep.Consignment.value;
    req.INPUT_12 = this.dep.ConsignmentT.value;
    req.INPUT_13 = this.dep.ConsignmentS.value;
    //INPUT_14 used in receipt out
    req.INPUT_15 = this.dep.radname.value;
    // if(this.dropdown==true)
    // {

    // req.INPUT_10 = this.dep.ConsignmentD.value;

    // }
    // else{

    // req.INPUT_10 = this.dep.ConsignmentNo.value;
    // }


    req.INPUT_21 = this.dep.radtrans.value;


    req.INPUT_22 = this.dep.centype.value;


    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "Savereceiptin").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Authstatus == "";
        Swal.fire('success', "Goods IN Deatils Saved & Token " + data.Details[0].tokeN_ID + " Generated Successfully !!!", 'success');
        //this.reloadCurrentRoute();
        if (this.logusertype == "WAREHOUSE") {
          if (this.dep.centype.value.toUpperCase().includes('NON'))
            //this.router.navigate(['/FerGateIn']);
            window.location.href = this.service.sidemenuurl + '/FerGateIn';
          else if (this.selregtypes.includes('STA') || this.selregtypes.includes('PSU') || this.selregtypes.includes('CEN'))
            //this.router.navigate(['/GateIn']);
            window.location.href = this.service.sidemenuurl + '/GateIn';
          else
            //this.router.navigate(['/OGateIn']);
            window.location.href = this.service.sidemenuurl + '/OGateIn';
          
        }
        else
          this.reloadCurrentRoute();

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


  reqapp(val) {
    if (val == '1') {
      // this.radname = "1";
      this.hided = false;

    }

    if (val == '0') {
      //  this.radname = "0";
      this.hided = true;
    }
  }





  districts: any = [];
  urlist: any = [];
  pmandals: any = [];
  pvillages: any = [];
  Pincodedata: any = [];
  states: any = [];
  PincodeDetails(type: string) {
    this.Pincodedata = [];
    let typevlaue: string = type;
    let pin = typevlaue == "P" ? this.commu.PPincode.value : typevlaue == "PE" ? this.commu.PEPincode.value : this.commu.NPincode.value;

    if (pin.length == "6") {
      this.districts = [];
      this.urlist = [];
      this.pmandals = [];

      this.pvillages = [];

      if (typevlaue == 'P') {
        this.commu.PDistrict.setValue(null);
        this.commu.PArea.setValue(null);
        this.commu.PMandal.setValue(null);
      }

      this.showloader = true;
      const req = new InputRequest();
      req.INPUT_01 = typevlaue == "P" ? this.commu.PPincode.value : typevlaue == "PE" ? this.commu.PEPincode.value : this.commu.NPincode.value;
      this.service.postData(req, "GetPincodeDetails").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.Pincodedata = data.Details;

          if (data.Details.length == 1) {
            if (typevlaue == 'P') {
              this.districts = [{ districT_CODE: data.Details[0].districT_CODE, districT_NAME_ENG: data.Details[0].districT_NAME }];
              this.urlist = data.Details;
              this.pmandals = data.Details;
              this.commu.PDistrict.setValue(data.Details[0].districT_CODE);
              this.commu.PArea.setValue(data.Details[0].id);
              this.commu.PMandal.setValue(data.Details[0].mmC_CODE);
              this.MandalChange(typevlaue);
            }

          }
          else {
            const distinctThings = data.Details.filter(
              (thing, i, arr) => arr.findIndex(t => t.districT_CODE === thing.districT_CODE) === i
            );
            for (let i = 0; i < distinctThings.length; i++) {
              distinctThings[i].districT_NAME_ENG = distinctThings[i]['districT_NAME'];
              delete distinctThings[i].districT_NAME;

            }


            const distinctRU = data.Details.filter(
              (thing, i, arr) => arr.findIndex(t => t.id === thing.id) === i
            );

            if (typevlaue == 'P') {

              this.districts = distinctThings;
              this.urlist = distinctRU;
            }

          }

        }
        else {

          this.LoadDistricts(); // load districts
          this.LoadurFlags(); // load areas
        }

      },
        error => console.log(error));
    }
  }

  LoadDistricts() {
    this.service.getData("GetDistricts").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.districts = data.Details;

      }

    },
      error => console.log(error));
  }

  LoadurFlags() {
    this.service.getData("GetAreaTypes").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.urlist = data.Details;

      }

    },
      error => console.log(error));
  }

  DistrictChange(type: string) {
    let typevlaue: string = type;
    if (typevlaue == 'P') {
      this.pmandals = [];
      this.pvillages = [];
      this.commu.PMandal.setValue(null);
      this.commu.PVillage.setValue(null);
      if (this.commu.PDistrict.value && this.commu.PArea.value) {
        this.LoadMandals(typevlaue, this.commu.PDistrict.value, this.commu.PArea.value)
      }
    }


  }

  LoadMandals(type: string, distval: string, areaval: string) {
    let typevlaue: string = type;
    if (this.Pincodedata.length == [].length) {
      this.showloader = true;

      const req = new InputRequest();
      req.INPUT_01 = areaval;
      req.INPUT_02 = distval;

      this.service.postData(req, "GetMandlas").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          if (typevlaue == 'P')
            this.pmandals = data.Details;

        }

      },
        error => console.log(error));
    }
    else {
      if (typevlaue == 'P') {
        this.pmandals = this.Pincodedata.filter(m => m.id == this.commu.PArea.value);
        this.pmandals = this.pmandals.filter(
          (thing, i, arr) => arr.findIndex(t => t.mmC_CODE === thing.mmC_CODE) === i
        );
      }


    }
  }

  MandalChange(type: string) {
    let typevlaue: string = type;

    if (typevlaue == 'P') {
      this.pvillages = [];
      this.commu.PVillage.setValue(null);
      if (this.commu.PDistrict.value && this.commu.PMandal.value) {
        this.LoadVillages(typevlaue, this.commu.PDistrict.value, this.commu.PMandal.value)
      }
    }


  }

  LoadVillages(type: string, distval: string, manval: string) {
    this.showloader = true;
    let typevlaue: string = type;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_02": distval, "INPUT_03": manval }

    this.service.postData(obj, "GetVillages").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (typevlaue == 'P')
          this.pvillages = data.Details;

      }

    },
      error => console.log(error));
  }

  LoadStates() {
    this.service.getData("GetStates").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.states = data.Details;

      }

    },
      error => console.log(error));
  }

  SubmitMillerDetails() {

    const req = new InputRequest();
    if (this.Miller.invalid) {
      return false;
    }
    this.showloader = true;
    req.TYPEID = "415";
    req.INPUT_01 = this.workLocationCode;
    req.INPUT_02 = this.commu.millercode.value;
    req.INPUT_03 = this.commu.millername.value;
    req.INPUT_04 = this.commu.PDistrict.value;
    req.INPUT_05 = this.commu.PMandal.value;
    req.INPUT_06 = this.commu.PVillage.value;
    req.INPUT_07 = this.commu.PArea.value;

    req.INPUT_08 = this.commu.PHNO.value + '_' + this.commu.PStrName.value;
    req.INPUT_09 = this.commu.PLandmark.value;
    req.INPUT_10 = this.commu.PPincode.value;




    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "MillerData").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Authstatus == "";
        Swal.fire('success', "Miller Details Added Successfully !!!", 'success');

        this.reloadCurrentRoute();


      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
      }

    },
      error => console.log(error));
  }


  keyPress(event) {
    var charCode = (event.which) ? event.which : event.keyCode;
    // Only Numbers 0-9
    if ((charCode == 44)) {
      event.preventDefault();
      return false;
    } else {
      return true;
    }
  }

  RUserName: any;

  SpaceReserveData: any[];
  LoadSPaceResData(bookingid: string, commodityid: string, resid: string) {
    this.showloader = true;

    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": bookingid, "INPUT_02": commodityid, "INPUT_03": resid, "TYPEID": "SPACE_INACTIVE" }

    this.service.postData(obj, "SpaceReservationInactive").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.SpaceReserveData = data.Details;
        console.log(data.Details);
        this.FillPreviewForm(data.Details[0]);
      }

    },
      error => console.log(error));
  }


  AddSpaceReservPrev() {
    this.f.push(this.formBuilder.group({
      commoditygroup: [''],
      commodity: [''],
      //Variety:[''],
      Comisurancevalue: [null],
      //Grade:[''],
      InvoiceMode: [''],
      startdate: [null],
      CommodityType: [''],
      enddate: [null],
      SPrice: [''],
      InvoiceBasedOn: [''],
      storagetype: [''],
      isinsurance: [null],
      InsuranceCollection: [''],
      istax: [null],
      CGST: [''],
      SGST: [''],
      isrebate: [null],
      Rebate: [''],
      isexamption: [null],
      OverAboveExamption: [''],
      isquality: [null],
      issupervision: [null],
      SupervisionCharges: [''],
      issepinsinvoice: [null],
      isstorageloss: [null],
      //islockhandover:[null],
      selectedStack: [''],
      NoOfDays: [''],
      AcceptableLoss: [''],
      numberofbags: [''],
      BagWeight: [''],
      TotalWeight: [''],
      TotalArea: [''],

    }));
    if (this.f.length > 1) {
      this.invModelist = this.invModelist.filter(m => m.iteM_ID != "4");
    }
  }

  trxID: any;

  FillPreviewForm(data) {

    this.f.clear();
    this.f.reset();
    this.trxID = "";

    this.AddSpaceReservPrev();


    this.trxID = data.trX_ID;



    this.f.controls[0].patchValue({

      storagetype: data.contracT_TYPE + ":" + data.contracT_NAME,
      InvoiceMode: data.invoicE_MODE + ":" + data.invoicE_NAME,
    });
    this.ChnageInvMode(0);
    this.loadComiditydetails();


    this.f.controls[0].patchValue({
      commoditygroup: data.commoditY_CODE + ":" + data.commoditY_GROUP,
      //commodity:  data.reC_ID+":"+data.commodity,

      CommodityType: data.commoditY_TYPE,

    });
    this.LoadCommodity(0);

    this.f.controls[0].patchValue({
      commodity: data.reC_ID + ":" + data.commodity_id + ":" + data.commodity,



    });



    this.f.controls[0].patchValue({


      isinsurance: (data.iS_INSURANCE_COLLECTED == "1" ? "Yes" : "No"),
      //InsuranceCollection: data.InsuranceCollection,
      istax: (data.iS_TAX_APPLICABLE == "1" ? "Yes" : "No"),
      CGST: data.CGST,
      SGST: data.SGST,
      isrebate: (data.iS_REBATE_APPLICABLE == "1" ? "Yes" : "No"),
      Rebate: data.rebate,
      isexamption: (data.iS_EXCEMPTION == "1" ? "Yes" : "No"),
      OverAboveExamption: data.excemptioN_PERCENTAGE,
      isquality: (data.iS_RESPONSIBLE_QUALITY == "1" ? "Yes" : "No"),
      issupervision: (data.iS_SUPER_VISION_APPLICABLE == "1" ? "Yes" : "No"),
      //   SupervisionCharges: data.SupervisionCharges,
      issepinsinvoice: (data.iS_SEPERATE_INSURANCE_INVOICE == "1" ? "Yes" : "No"),
      isstorageloss: (data.iS_STORAGE_LOSS_APPLICABLE == "1" ? "Yes" : "No"),
      //islockhandover: (data.islockhandover == "1" ? "Yes" : "No"),
      //    selectedStack: data.selectedStack,
      //    NoOfDays: data.NoOfDays,
      //    AcceptableLoss: data.AcceptableLoss,
      numberofbags: data.nO_OF_BAGS,
      BagWeight: data.baG_WEIGHT,
      TotalWeight: data.TotalWeight,
      TotalArea: data.TotalArea == null ? "0.0" : data.TotalArea,
    });


    this.viewModal.show();
  }


  Inactive() {
    const req = new InputRequest();

    this.showloader = true;
    req.TYPEID = "102";
    req.INPUT_01 = this.selbookids
    req.INPUT_02 = this.selcomids
    req.INPUT_03 = this.seldepids



    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SpaceReservationInactive").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Authstatus == "";
        Swal.fire('success', "Space Reservation Inactivated Successfully", 'success');

        this.reloadCurrentRoute();


      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
      }

    },
      error => console.log(error));
  }



  SpaceReservationExtension() {
    const req = new InputRequest();

    this.showloader = true;
    if (this.LevelID == 4) {
      req.TYPEID = "105";
      req.INPUT_01 = this.selbookids
      req.INPUT_02 = this.datef.format(this.s.startdate.value);
      req.INPUT_03 = "";

    }
    else {
      req.TYPEID = "105";
      req.INPUT_01 = this.selbookids
      req.INPUT_02 = this.datef.format(this.f.value[0].startdate);
      req.INPUT_03 = this.datef.format(this.f.value[0].enddate);
      // req.INPUT_03 = this.subf.storagetype.value;
      // req.INPUT_04 = this.subf.InvoiceMode.value;
      //req.INPUT_05 = this.subf.commoditygroup.value;
      // req.INPUT_06 = this.subf.commodity.value;
      // req.INPUT_07 = this.subf.CommodityType.value;
      // req.INPUT_08 = this.subf.Comisurancevalue.value;
      // req.INPUT_09 = this.subf.SPrice.value;
      req.INPUT_04 = this.f.value[0].numberofbags;
      req.INPUT_05 = this.f.value[0].BagWeight;
      req.INPUT_06 = this.f.value[0].TotalWeight;
      req.INPUT_07 = this.f.value[0].SPrice.split(':')[0];
      req.INPUT_08 = this.f.value[0].SPrice.split(':')[1];
      req.INPUT_09 = this.trxID;
    }


    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SpaceReservationInactive").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Authstatus == "";
        Swal.fire('success', "Data Submitted Successfully", 'success');

        this.reloadCurrentRoute();


      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
      }

    },
      error => console.log(error));
  }
  contractlist: any = [];
  loadContractlist() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "CONTRACT_TYPE"
    this.service.postData(req, "GetQuantity_contract_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.contractlist = data.Details;
      }
      else
        console.log(data);

    },

      error => console.log(error));
  }
  compartmentname: any;
  godows: any;
  stacks: any;
  selectedstacklist: any;
  distgodownlist: any;
  total: any;
  Bags: any;
  Bag: any;
  tBags: any;
  ChnageInvMode(i) {
    this.compartmentname = "";
    this.godows = "";
    this.stacks = "";
    this.f.controls[i].patchValue({
      // storagetype: null,
      // isinsurance: null,
      // InsuranceCollection: null,
      // istax: null,
      // CGST: null,
      // SGST: null,
      // isrebate: null,
      // Rebate: null,
      // isexamption: null,
      // OverAboveExamption: null,
      // isquality: null,
      // issupervision: null,
      // SupervisionCharges: null,
      // issepinsinvoice: null,
      // isstorageloss: null,
      NoOfDays: null,
      // AcceptableLoss: null,
      numberofbags: null,
      BagWeight: null,
      TotalWeight: null,
      TotalArea: null,
    });
    this.selectedstacklist = [];
    this.distgodownlist = [];
    if (this.f.value[i].InvoiceMode?.split(':')[0] == "4") {
      this.total = "Godown/Compartment";
    }
    else {
      this.total = "Total";
    }
    if (this.f.value[i].InvoiceMode?.split(':')[0] == "2" || this.f.value[i].InvoiceMode?.split(':')[0] == "7") {
      this.Bag = "Bag"; this.Bags = "Bags"; this.tBags = "";
    }
    else {
      this.Bag = "Bale"; this.Bags = "Bales";

    }
    if (this.f.value[i].InvoiceMode?.split(':')[0] == "4" || this.f.value[i].InvoiceMode?.split(':')[0] == "7") {

      this.LoadLayoutData(i);


      this.f.controls[i].patchValue({
        storagetype: "3:Area",
        SPrice: '',

      });
    }
    else {
      this.selectedstacklist = [];
      this.f.controls[i].patchValue({
        selectedStack: null

      });
    }

  }
  LoadLayoutData(ival) {
    this.showloader = true;
    this.isactive_flag = false;
    this.isWarehouseMap = false;
    const req = new InputRequest();

    req.INPUT_01 = this.currWarehouseID;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    //console.log(req);
    this.indexval = ival;
    this.service.postData(req, "GetCompartmentlistforleased").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        if (data.Details.length > 1) {

          this.isLayout = false;
          this.isWarehouseMap = true;
          this.layoutdata = data.Details;
          this.distgodownlist = this.layoutdata.filter(
            (thing, i, arr) => arr.findIndex(t => t.godowN_NAME === thing.godowN_NAME) === i
          );
          this.distgodownlist.sort(this.sortByProperty('godowN_ID'));
          this.WLmodal.show();

        }


      }


    },
      error => console.log(error));
  }
  sortByProperty(property) {
    return function (a, b) {
      if (a[property] > b[property])
        return 1;
      else if (a[property] < b[property])
        return -1;

      return 0;
    }
  }

  LoadCommodity(i) {

    this.Commoditylist = [];
    this.Commodityrate_list = [];
    this.rebatelist = [];
    this.selectedstacklist = [];
    this.f.controls[i].patchValue({

      //storagetype: null,
      isinsurance: null,
      InsuranceCollection: null,
      istax: null,
      CGST: null,
      SGST: null,
      isrebate: null,
      Rebate: null,
      isexamption: null,
      OverAboveExamption: null,
      isquality: null,
      issupervision: null,
      SupervisionCharges: null,
      issepinsinvoice: null,
      isstorageloss: null,
      NoOfDays: null,
      AcceptableLoss: null,
      numberofbags: null,
      BagWeight: null,
      TotalWeight: null,
      TotalArea: null,
      selectedStack: null,
    });
    if (this.f.value[i].commoditygroup) {
      this.showloader = true;
      const req = new InputRequest();

      req.INPUT_01 = this.f.value[i].commoditygroup.split(":")[0];
      req.INPUT_02 = "COMMODITY";
      this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.Commoditylist = data.Details;

          for (let i = 0; i < this.Commoditylist.length; i++) {
            this.Commoditylist[i].BindingValue = (this.Commoditylist[i]['reC_ID'] + ":" + this.Commoditylist[i]['commoditY_CODE'] + ":" + this.Commoditylist[i]['commoditY_NAME'] + ":" + this.Commoditylist[i]['packagE_TYPE'] + ":" + this.Commoditylist[i]['neT_WEIGHT']);

          }


        }

      },

        error => console.log(error));
    }

  }

  LoadRebate(i) {
    this.LoadAgroNonAgro(i);
    this.loadvarieties(i, 'VARIETY');
    this.Commodityrate_list = [];
    this.rebatelist = [];

    this.f.controls[i].patchValue({
      // InvoiceMode: null,
      startdate: null,
      CommodityType: null,
      enddate: null,
      SPrice: null,
      InvoiceBasedOn: null,
      //  storagetype: null,
      isinsurance: null,
      InsuranceCollection: null,
      istax: null,
      CGST: null,
      SGST: null,
      isrebate: null,
      Rebate: null,
      isexamption: null,
      OverAboveExamption: null,
      isquality: null,
      issupervision: null,
      SupervisionCharges: null,
      issepinsinvoice: null,
      isstorageloss: null,
      NoOfDays: null,
      AcceptableLoss: null,
      numberofbags: null,
      BagWeight: null,
      TotalWeight: null,
      TotalArea: null,
      selectedStack: null,

    });


    if (this.f.value[i].commodity) {
      this.showloader = true;
      const req = new InputRequest();
      req.INPUT_01 = this.f.value[i].commoditygroup.split(":")[0];
      req.INPUT_02 = this.f.value[i].commodity.split(":")[1];
      req.INPUT_03 = this.RUserType;
      this.service.postData(req, "GetRebateDetails").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.rebatelist = data.Details;
        }
      },
        error => console.log(error));

    }





  }
  Commodityagrolist: any[];
  LoadAgroNonAgro(i) {
    this.showloader = true;
    const req = new InputRequest();

    req.INPUT_01 = this.f.value[i].commoditygroup.split(":")[0];
    req.INPUT_02 = this.f.value[i].commodity.split(":")[1];
    req.INPUT_03 = "AGRO_NON_AGRO";
    this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Commodityagrolist = data.Details;

        this.f.controls[i].patchValue({
          CommodityType: data.Details[0].commoditY_TYPE,
        });

      }

    },

      error => console.log(error));
  }

  loadvarieties(i, val) {

    const req = new InputRequest();

    if (val == "VARIETY") {

      this.f.controls[i].patchValue({

        grade: null,
        Comisurancevalue: null

      });

      if (this.type == "DEPOSITOR" ? (this.cmgrp && this.comid) : (this.f.value[i].commoditygroup && this.f.value[i].commodity)) {

        req.INPUT_01 = this.type == "DEPOSITOR" ? this.cmgrp : this.f.value[i].commoditygroup.split(":")[0];
        req.INPUT_02 = this.type == "DEPOSITOR" ? this.comid : this.f.value[i].commodity.split(":")[1];
        req.INPUT_04 = val;
      }

    }
    else if (val == "INSURANCE") {

      this.f.controls[i].patchValue({

        Comisurancevalue: null

      });
      if (this.f.value[i].commoditygroup && this.f.value[i].commodity) {

        req.INPUT_01 = this.type == "DEPOSITOR" ? this.cmgrp : this.f.value[i].commoditygroup.split(":")[0];
        req.INPUT_02 = this.type == "DEPOSITOR" ? this.comid : this.f.value[i].commodity.split(":")[1];
        // req.INPUT_03 = this.type=="DEPOSITOR"?this.vartyid: this.f.value[i].Variety;
        //req.INPUT_05 = this.type=="DEPOSITOR"?this.grdeid:this.f.value[i].Grade
        req.INPUT_06 = this.type == "DEPOSITOR" ? this.splitdob : this.datef.format(this.f.value[i].startdate);
        req.INPUT_04 = "GRADE";
        req.INPUT_07 = val;
        req.INPUT_08 = this.RUserCode;
      }

    }

    else {
      this.f.controls[i].patchValue({

        Comisurancevalue: null
      });
      if (this.type == "DEPOSITOR" ? (this.cmgrp && this.comid) : (this.f.value[i].commoditygroup && this.f.value[i].commodity)) {
        this.gradelist = [];
        req.INPUT_01 = this.type == "DEPOSITOR" ? this.cmgrp : this.f.value[i].commoditygroup.split(":")[0];
        req.INPUT_02 = this.type == "DEPOSITOR" ? this.comid : this.f.value[i].commodity.split(":")[1];
        req.INPUT_03 = this.type == "DEPOSITOR" ? this.vartyid : this.f.value[i].Variety;
        req.INPUT_04 = val;
      }
    }
    this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (val == "VARIETY")
          this.comd_vartylist = data.Details;
        else if (val == "INSURANCE")
          this.insurancelist = data.Details;
        else {
          this.gradelist = data.Details;

        }

      }
      else {
        //Swal.fire('warning', data.StatusMessage, 'warning');
        console.log(data.StatusMessage);
        this.showloader = false;
      }

    },

      error => console.log(error));


  }
  Calculated_amt(i) {

    this.f.controls[i].patchValue({
      TotalWeight: ""
    });

    if ((this.f.value[i].InvoiceMode.split(":")[0] == '2' || this.f.value[i].InvoiceMode.split(":")[0] == '7' || this.f.value[i].InvoiceMode.split(":")[0] == '8') && this.f.value[i].numberofbags && this.f.value[i].BagWeight) {
      let val = (((this.f.value[i].BagWeight) * (this.f.value[i].numberofbags)) / 1000).toFixed(3);
      this.f.controls[i].patchValue({
        TotalWeight: val
      });
    }

    if ((this.f.value[i].InvoiceMode.split(":")[0] == '3' || '4') && this.f.value[i].TotalArea) {
      // let val = ((this.f.value[i].TotalArea) / 6).toFixed(3);
      // this.f.controls[i].patchValue({
      //   TotalWeight: val
      // });
    }



  }
  invModelist: any = [];
  LoadInvoiceMode() {
    this.showloader = true;
    const req = new InputRequest();

    this.service.getData("GetInvoiceModeDetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.invModelist = data.Details;
      }

    },

      error => console.log(error));

  }
  Commoditygrouplist: any = [];
  loadComiditydetails() {
    this.showloader = true;
    const req = new InputRequest();

    this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Commoditygrouplist = data.Details;
      }
    },
      error => console.log(error));


  }
  Rbags: any;
  Rquantity: any;
  RTotalRes: any;
  LoadSpacereservations() {
    this.showloader = true;
    this.Is_Excemption="";
    this.Rbags = "0";
    this.Rquantity = "0";
    this.RTotalRes = "0";
    const req = new InputRequest();
    req.TYPEID = "DETECTION_GET";
    req.INPUT_01 = this.workLocationCode;
    req.INPUT_02 = this.selbookids;
    req.INPUT_03 = this.seldepids;
    req.INPUT_04 = this.selcomids;

    this.service.postData(req, "GetImprest").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Commoditygrouplist = data.Details;
        this.Rbags = this.Commoditygrouplist[0].nO_OF_BAGS_LEFTOVER;
        this.Rquantity = this.Commoditygrouplist[0].weighT_LEFTOVER;
        this.RTotalRes = this.Commoditygrouplist[0].totaL_QUANTITY;
        this.Is_Excemption=this.Commoditygrouplist[0].iS_EXCEMPTION;
        this.FIllingSPR(this.Commoditygrouplist)
      }
    },
      error => console.log(error));


  }
  Is_Excemption:any;

  FIllingSPR(data) {
    for (let i = 0; i < data.length; i++) {




      this.c.push(this.formBuilder.group({
        bookinG_ID: [''],
        commoditY_GROUP: [''],
        commodity: [''],
        invoicE_MODE: [''],
        reserveD_QUANTITY: [''],
        commoditygroup: [''],
        Comisurancevalue: [null],
        InvoiceMode: [''],
        startdate: [null],
        CommodityType: [''],
        enddate: [null],
        SPrice: [''],
        InvoiceBasedOn: [''],
        storagetype: [''],
        isinsurance: [null],
        InsuranceCollection: [''],
        istax: [null],
        CGST: [''],
        SGST: [''],
        isrebate: [null],
        Rebate: [null],
        isexamption: [null],
        OverAboveExamption: [''],
        isquality: [null],
        issupervision: [null],
        SupervisionCharges: [''],
        issepinsinvoice: [null],
        isstorageloss: [null],
        selectedStack: [''],
        NoOfDays: [''],
        AcceptableLoss: [''],
        numberofbags: [''],
        BagWeight: [''],
        TotalWeight: [''],
        TotalArea: [''],
        contracT_TYPE:[''],
      }));





      this.c.controls[i].patchValue({

        bookinG_ID: data[i].bookinG_ID,
        commoditY_GROUP: data[i].commoditY_GROUP,
        commodity: data[i].commodity,
        invoicE_MODE: data[i].invoicE_MODE,
        reserveD_QUANTITY: data[i].reserveD_QUANTITY,
        contracT_TYPE: data[i].contracT_TYPE,
        AcceptableLoss: data[i].registereD_ID,
        numberofbags: data[i].nO_OF_BAGS_LEFTOVER,
        BagWeight: data[i].commoditY_TYPE,
        TotalWeight: data[i].weighT_LEFTOVER,
        CGST: data[i].trX_ID,
        startdate: data[i].starT_DATE.replace("T00:00:00", ""),
      });


    }
  }





  LoadCommodity_Rate(i) {
    debugger;
    this.LoadInsurancevalue(i, 'INSURANCE');
    this.f.controls[i].patchValue({

      SPrice: null,

      numberofbags: null,
      BagWeight: null,
      TotalWeight: null,
      TotalArea: null,
    });

    if (this.selcomids) {
      this.Commodityrate_list = [];
      this.showloader = true;
      const req = new InputRequest();
      // req.INPUT_01 = this.f.value[i].commodity.split(":")[0];
      // req.INPUT_02 = "RATE";
      // req.INPUT_03 = this.datef.format(this.f.value[i].startdate);


      req.INPUT_01 = this.recid;
      req.INPUT_02 = "RATE";
      req.INPUT_03 = this.datef.format(this.s.srdate.value);
      this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.Commodityrate_list = data.Details;
          for (let i = 0; i < this.Commodityrate_list.length; i++) {
            this.Commodityrate_list[i].BindingValue = (this.Commodityrate_list[i]['ratE_TYPE'] + ":" + this.Commodityrate_list[i]['rate']);
          }
        }
      },
        error => console.log(error));

    }

  }

  LoadInsurancevalue(i, val) {
    this.insurancelist = [];
    this.f.controls[i].patchValue({
      Comisurancevalue: null
    });

    if (this.type == "DEPOSITOR" ? this.grdeid : this.f.value[i].startdate) {
      this.showloader = true;
      this.loadvarieties(i, val)
    }
  }

  SpaceDeductionSubmit() {
    this.showloader = true;
    const req = new InputRequest();
   
    if (this.datef.GreaterDate(this.s.srdate.value, this.s.eddate.value)) {
      Swal.fire('warning', "End Date Must Be less than Start Date", 'warning');
      return false;
    }
    if (this.s.depstoragetype1.value == null || this.s.depstoragetype1.value == "") {
      Swal.fire('warning', "Please select storage type", 'warning');
      return false;
    }
    if(this.srtag == true)
    {
      if (this.s.isinsurance1.value == null || this.s.isinsurance1.value == "") {
        Swal.fire('warning', "Please select is insurance required", 'warning');
        return false;
      }
      if(this.s.isinsurance1.value == "1")
      {
        if (this.s.InsuranceCollection1.value == null || this.s.InsuranceCollection1.value == "") {
          Swal.fire('warning', "Please enter insurance %", 'warning');
          return false;
        }
      }
      if (this.s.istax1.value == null || this.s.istax1.value == "") {
        Swal.fire('warning', "Please select is insurance required", 'warning');
        return false;
      }
      if(this.s.istax1.value == "1")
      {
        if (this.s.CGST1.value == null || this.s.CGST1.value == "") {
          Swal.fire('warning', "Please enter CGST %", 'warning');
          return false;
        }
        if (this.s.SGST1.value == null || this.s.SGST1.value == "") {
          Swal.fire('warning', "Please enter SGST %", 'warning');
          return false;
        }
      }
      if (this.s.isrebate1.value == null || this.s.isrebate1.value == "") {
        Swal.fire('warning', "Please select is is rebate required", 'warning');
        return false;
      }
      if(this.s.isrebate1.value == "1")
      {
        if (this.s.Rebate1.value == null || this.s.Rebate1.value == "") {
          Swal.fire('warning', "Please enter rebate %", 'warning');
          return false;
        }
      }

      if (this.s.isquality1.value == null || this.s.isquality1.value == "") {
        Swal.fire('warning', "Please select is is quality required", 'warning');
        return false;
      }

      if (this.s.isexamption1.value == null || this.s.isexamption1.value == "") {
        Swal.fire('warning', "Please select is examption required", 'warning');
        return false;
      }
      if(this.s.isexamption1.value == "1")
      {
        if (this.s.OverAboveExamption1.value == null || this.s.OverAboveExamption1.value == "") {
          Swal.fire('warning', "Please enter rebate %", 'warning');
          return false;
        }
      }

      if (this.s.isstorageloss1.value == null || this.s.isstorageloss1.value == "") {
        Swal.fire('warning', "Please select is storage loss required", 'warning');
        return false;
      }
      if(this.s.isstorageloss1.value == "1")
      {
        if (this.s.NoOfDays1.value == null || this.s.NoOfDays1.value == "") {
          Swal.fire('warning', "Please enter no of days", 'warning');
          return false;
        }
        if (this.s.AcceptableLoss1.value == null || this.s.AcceptableLoss1.value == "") {
          Swal.fire('warning', "Please enter acceptable loss %", 'warning');
          return false;
        }
      }

    
    }
    req.TYPEID = "108";
    req.INPUT_01 = this.selbookids;
    req.INPUT_02 = this.datef.format(this.s.srdate.value);
    req.INPUT_04 = this.s.nob.value;
    req.INPUT_05 = this.s.bw.value;
    req.INPUT_06 = this.s.tw.value;
    req.INPUT_07 = this.s.SPrice.value.split(":")[0];
    req.INPUT_08 = this.s.SPrice.value.split(":")[1];
    req.INPUT_09 = this.selcomids;
    req.INPUT_10 = this.seldepids;
    req.INPUT_11 = this.workLocationCode;
    req.INPUT_12 = this.gbid;
    req.INPUT_13 = this.datef.format(this.s.eddate.value);
    debugger;
    if(this.s.depstoragetype1.value== "Space Reservation")
    {
      req.INPUT_14 = "1";
    }
    else if(this.s.depstoragetype1.value == "GWT")
    {
      req.INPUT_14 = "2";
    }
    else if(this.s.depstoragetype1.value == "Area")
    {
      req.INPUT_14 = "3";
    }
    else if(this.s.depstoragetype1.value == "Private Storage Charges")
    {
      req.INPUT_14 = "4";
    }
    req.INPUT_15 = this.s.isinsurance1.value;
    req.INPUT_16 = this.s.InsuranceCollection1.value;
    req.INPUT_17 = this.s.istax1.value;
    req.INPUT_18 = this.s.CGST1.value;
    req.INPUT_19 = this.s.SGST1.value;
    req.INPUT_20 = this.s.isrebate1.value;
    req.INPUT_21 = this.s.Rebate1.value;
    req.INPUT_22 = this.s.isquality1.value;
    req.INPUT_23 = this.s.OverAboveExamption1.value;
    req.INPUT_24 = this.s.isstorageloss1.value;
    req.INPUT_25 = this.s.NoOfDays1.value;
    req.INPUT_26 = this.s.isexamption1.value;
    req.INPUT_27 = this.s.AcceptableLoss1.value;
    
    this.service.postData(req, "GETFerReceiptInGateIN").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', data.Details[0].rtN_ID, 'success');
          this.reloadCurrentRoute();
        }
      }
    },
      error => console.log(error));
  }

  Calculated_amt_Ded(i) {


    this.s.tw.setValue('');

    let val = (((this.s.bw.value) * (this.s.nob.value)) / 1000).toFixed(3);
    this.s.tw.setValue(val);




  }
  SPRInactive() {
    this.showloader = true;
    const req = new InputRequest();
    if (!this.ina.inadate.value) {
      Swal.fire('warning', "Select Inactive Date", 'warning');
      return;
    }


    req.INPUT_01 = this.gbid;
    req.INPUT_02 = this.datef.format(this.ina.inadate.value);
    req.TYPEID = "113";
    this.service.postData(req, "GETFerReceiptInGateIN").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', data.Details[0].rtN_ID, 'success');
          this.reloadCurrentRoute();
        }
        else {
          Swal.fire('warning', result.rtN_STATUS, 'warning'); return;
        }
      }
    },
      error => console.log(error));
  }


  gbid: any;
  rqunatityainact: any;

  InactiveSPR(i) {
    debugger;
    this.gbid = "";
    this.rqunatityainact = "";
    this.ina.inadate.setValue(null);


 
//if((this.c.value[i].contracT_TYPE) =='GWT')
//{
  if(this.c.length  == 1)
  {
if(Number(this.Rquantity) != 0 )
{  
  Swal.fire('warning', "Please Kill the Existing Stock", 'warning'); return;

}
  }
  
//}
// else  if(this.Is_Excemption != "1")
// {
//   this.rqunatityainact = (Number(this.RTotalRes) - this.c.value[i].reserveD_QUANTITY).toFixed(3)

//   if (Number(this.rqunatityainact) < Number(this.c.value[i].TotalWeight)) {
//     Swal.fire('warning', "Existing Stock Is Exceeded Total Space Reservation", 'warning'); return;

//   }
// }
   
    this.gbid = this.c.value[i].CGST;
    this.ExtDed = false;
    this.inactive.show();
  }
  ExtDed: boolean = false;
  invtag: boolean = false;
  twtag: boolean = false;
  srtag: boolean = false;
  Extension_Deduction(i) {
    this.ExtDed = true;
    this.Inde = i;
    this.gbid = "";
    this.gbid = this.c.value[i].CGST;
    // if (this.c.value[i].contracT_TYPE == "GWT") {
    //   this.srtag = true;
    // }
    // else
    // {
    //   this.srtag = false;
    // }
    if (this.c.value[i].invoicE_MODE == "MT") {
      this.twtag = false;
      this.invtag = false;

    }
    else {
      this.twtag = true;
      this.invtag = true;
    }
  }
  LR: boolean = false;
  LR1: boolean = false;


  LetoutData: any[];
  LetOutRelease() {
    this.LR = false;
    this.LR1 = true;

    this.showloader = true;

    const req = new InputRequest();
    req.TYPEID = "SPACE_BOOKING_LETOUT";
    req.DIRECTION_ID = "34";
    req.INPUT_01 = this.workLocationCode;
    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }

       if (data.StatusCode == "100") {
        this.LetoutData = data.Details;

        this.gridApiLR.setRowData(this.LetoutData);
        this.LetOutR.show();

      }
      else
      {
        this.gridApiLR.setRowData(this.LetoutData);

        this.LetOutR.hide();
      }

    },
      error => console.log(error));
  }

  SubmitLOR() {
  
    if (!this.lr.LRDate.value) {
      Swal.fire('warning', "Select Letout Release Date", 'warning'); return;

    }
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "137";
    req.DIRECTION_ID = "34";
    
    const rowsleted = this.rowseledted as any;
    req.INPUT_01 = this.workLocationCode;
    req.INPUT_02 =  rowsleted.bookinG_ID;
    req.INPUT_03 =rowsleted.commodity_id; 
    req.INPUT_04 = this.datef.format(this.lr.LRDate.value);
    req.INPUT_05 =  this.lr.Remarks.value;
    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }

       if (data.StatusCode == "100") {
        
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', 'LetOut Released Successfully', 'success');
          this.reloadCurrentRoute();
        }
      }
      else
      {
        Swal.fire('warning', "Record Updation Failed", 'warning');
      }

    },
      error => console.log(error));
  }


  bookinG_ID: string = "";
  commoditY_GROUP: string = "";
  commodity: string = "";
  compartmenT_NAME: string = "";
  godowN_NAME: string = "";
  reserveD_QUANTITY: string = "";
  starT_DATE: any;
  invoicE_MODE_NAME: string = "";
  name1: string = ""; 
  makeCellClickedLR(event) {
    this.LR = true; 
    this.LR1 = false; 
    this.LetOutForm.reset();
      this.rowseledted = {};
      if (event.node.selected == true) { 

        this.rowseledted = event.node.data;
        this.bookinG_ID = event.node.data.bookinG_ID;
        this.commoditY_GROUP = event.node.data.commoditY_GROUP;
        this.commodity = event.node.data.commodity;

        this.compartmenT_NAME = event.node.data.compartmenT_NAME;
        this.godowN_NAME = event.node.data.godowN_NAME;
        this.name1 = event.node.data.name;
        this.reserveD_QUANTITY = event.node.data.reserveD_QUANTITY;
        this.starT_DATE = event.node.data.starT_DATE;
this.invoicE_MODE_NAME = event.node.data.invoicE_MODE_NAME;


      }
    
  } 


  whtype:boolean=false;

  SubmitSRH()
  {
    this.SRHmodel.show();

    this.dl.clear();
    this.dl.reset();
    if(this.logUserrole =="33" || this.logUserrole == '2')
    {
      this.whtype=false;
    this.LoadWHname();
    }
    else if(sessionStorage.getItem("logUserworkLocationCode") == "H0001" && (sessionStorage.getItem("logUserSectionID") == "1" ||  sessionStorage.getItem("logUserSectionID") == "10" ))
    {
      this.whtype=true;
      this.LoadWhDetails();
    }
    else{
      Swal.fire('warning', 'You does not have permission for this module', 'warning'); return;
    }
    
  }
  whlist = [];
  Deposlist = [];
  Reslist = [];
  LoadWHname(){
    debugger;
    this.SRHH.Depositor.setValue('');
    this.SRHH.ResId.setValue('');
    this.Deposlist = [];
    this.Reslist=[];

    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "WAREHOUSE";
    req.DIRECTION_ID = "41";
    if(this.logUserrole =="33" || this.logUserrole == '2')
    {
      req.INPUT_01 = this.workLocationCode;
    }
    else if(sessionStorage.getItem("logUserworkLocationCode") == "H0001" && (sessionStorage.getItem("logUserSectionID") == "1" ||  sessionStorage.getItem("logUserSectionID") == "10" ))
    {
      req.INPUT_01 = this.SRHH.WHtype.value;
    }
   
    this.service.postData(req, "PendingToken41").subscribe(data => {
      this.showloader = false;
  
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.whlist = data.Details;
        }
      },
        error => console.log(error));
    }
    LoadDepositor(){
      //debugger
      this.Deposlist = [];
      this.SRHH.ResId.setValue('');
       
      this.Reslist=[];
      this.SRHH.Depositor.setValue('');
      this.showloader = true;
      const req = new InputRequest();
      req.TYPEID = "WH_DEPOSITOR_LIST";
      req.DIRECTION_ID = "41";
      req.INPUT_01 = this.SRHH.WHName.value;
      this.service.postData(req, "PendingToken41").subscribe(data => {
        this.showloader = false;
          if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
            this.Deposlist = data.Details;
          }
        },
          error => console.log(error));
      }
      ReservationLoad(){
        this.showloader = true;
        this.Reslist=[];
        this.SRHH.ResId.setValue('');
        const req = new InputRequest();
        req.TYPEID = "WH_SPACE_RESER_LIST";
        req.INPUT_01 = this.SRHH.WHName.value;
        req.INPUT_02 = this.SRHH.Depositor.value;
        req.DIRECTION_ID = "41";
        this.service.postData(req, "PendingToken41").subscribe(data => {
          this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
              this.Reslist = data.Details;
              //this.
            }
          },
            error => console.log(error));
        }
        DataList:any = [];
        LoadData(){
          this.showloader = true;
          const req = new InputRequest();
          req.TYPEID = "WH_SPACE_RESER_SPELLS_LIST";
          req.INPUT_01 = this.SRHH.WHName.value;
          req.INPUT_02 = this.SRHH.Depositor.value;
          req.INPUT_03 = this.SRHH.ResId.value;
          req.DIRECTION_ID = "41";
          this.service.postData(req, "PendingToken41").subscribe(data => {
            this.showloader = false;
              if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } 
              if (data.StatusCode == "100") {
                this.DataList = data.Details;
                



        this.dl.clear();
        for (let i = 0; i < this.DataList.length; i++) {
        this.dl.push(this.formBuilder.group({
         
          bookinG_ID:[null, Validators.required],
          commoditY_GROUP:[null, Validators.required],
          commodity:[null, Validators.required],
          nO_OF_BAGS:[null, Validators.required],
          neT_WEIGHT:[null, Validators.required],
          price:[null, Validators.required],
          registratioN_NAME: [null, Validators.required],
          reserveD_QUANTITY:[null, Validators.required],
          starT_DATE: [null, Validators.required],
          enD_DATE: [null, Validators.required],
          contracT_TYPE_NAME:[null, Validators.required],
          reS_END_DATE:[null, Validators.required],
        }));
        this.dl.controls[i].patchValue({
          
          bookinG_ID: this.DataList[i].bookinG_ID,
          commoditY_GROUP: this.DataList[i].commoditY_GROUP,
          commodity: this.DataList[i].commodity,
          nO_OF_BAGS: this.DataList[i].nO_OF_BAGS,
          neT_WEIGHT: this.DataList[i].baG_WEIGHT,
          price: this.DataList[i].price,
          registratioN_NAME: this.DataList[i].registratioN_NAME,
          reserveD_QUANTITY: this.DataList[i].reserveD_QUANTITY,
          starT_DATE: this.DataList[i].starT_DATE,
          enD_DATE: this.DataList[i].enD_DATE,
          contracT_TYPE_NAME: this.DataList[i].contracT_TYPE_NAME,
          reS_END_DATE: this.DataList[i].reS_END_DATE,
          
        });
      }
    }
    },
    error => console.log(error));
  }
  closeclick() {
    this.SRHmodel.hide();
    this.dl.clear();
    this.dl.reset();
    this.SRH.reset();
  }
  editClick(i) {
    this.SRHEditmodel.show();
    this.EditIndex = i;
    this.UpdateForm.reset();
  }
  EditIndex = 0;  
  startdate = "";
  UpdateClick() {
    debugger
      if(!this.u.StartDate.value)
      {
        Swal.fire("info", "please select start date", "info");return false;
      }
      if(!this.u.EndDate.value)
      {
        Swal.fire("info", "Please select end date", "info");return false;
      }

      if(!this.u.BagWeight.value)
      {
        Swal.fire("info", "Please  enter bag weight", "info");return false;
      }
      if(!this.u.ReservedQuantity.value)
      {
        Swal.fire("info", "Please enter reserved quantity", "info");return false;
      }
      if (this.datef.GreaterDate(this.u.StartDate.value, this.u.EndDate.value)) {
        Swal.fire('info', "End Date Must Be greater than Start Date", 'warning');
        return false;
      }
      if(this.u.ResEndDate.value)
      {
        if (this.datef.GreaterDate(this.u.StartDate.value, this.u.ResEndDate.value)) {
          Swal.fire('info', "Reserve End Date Must Be greater than Start Date", 'warning');
          return false;
        }
      }
      
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "101";
    req.DIRECTION_ID = "41";
    req.INPUT_01 = this.DataList[this.EditIndex].trX_ID;
    req.INPUT_02 = this.datef.format(this.u.StartDate.value);
    this.startdate = this.datef.format(this.u.StartDate.value);
    req.INPUT_03 = this.datef.format(this.u.EndDate.value);
    req.INPUT_04 = this.u.BagWeight.value;
    req.INPUT_05 = this.u.ReservedQuantity.value;
    req.INPUT_06 = this.datef.format(this.u.ResEndDate.value);
    this.service.postData(req, "PendingToken41").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") 
      { 
        Swal.fire('warning', 'UnAuthorized User', 'warning'); 
        this.router.navigate(['/Login']); 
        return; 
      }
      if (data.StatusCode == "100") {
        Swal.fire('Data Updated Sucessfully!');
        this.SRHEditmodel.hide();
        this.LoadData();
        this.DataList = data.Details;
      }
      else{
        Swal.fire('Update failed!');
      }
    },
      error => console.log(error));

  }
  deleteClick(i)
  {





    Swal.fire({
      title: 'Do you want to Delete the Reservation?',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Yes',
      denyButtonText: `No`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        



        this.showloader = true;
        const req = new InputRequest();
        req.TYPEID = "102";
        req.DIRECTION_ID = "41";
        req.INPUT_01 = this.DataList[i].trX_ID;
        this.service.postData(req, "PendingToken41").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401")  
        { 
          Swal.fire('warning', 'UnAuthorized User', 'warning'); 
          this.router.navigate(['/Login']); 
          return; 
        }
        if (data.StatusCode == "100") {
          Swal.fire('Data deleted Sucessfully!');
          this.LoadData();
        }
        else{
          Swal.fire('Deletion failed!');
        }
      },
        error => console.log(error));


      } else if (result.isDenied) {
        return;
      }
    })
















    
  }


  WH_R_Offices:any[];

  LoadWhDetails() {
    this.service.getData("GetWH_Regionalofficers").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WH_R_Offices = data.Details;
      } else
        Swal.fire('warning', data.StatusMessage, 'warning');



    },
      error => console.log(error));


  }
  Inde:number;
  STChange()
  {
    debugger
    //this.s.SPrice.value.split(":")[1];
    if(this.c.value[this.Inde].contracT_TYPE == this.s.depstoragetype1.value)
    {
      this.srtag = false;
    }
    else if(this.c.value[this.Inde].contracT_TYPE != this.s.depstoragetype1.value)
    {
      this.srtag = true;
    }
  }
}

