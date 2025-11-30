import { Component, OnInit, ViewChild } from '@angular/core';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { FormGroup, FormBuilder, FormArray, Validators, FormControlName } from '@angular/forms';
import { ModalModule } from 'ngx-bootstrap/modal';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import { swalProviderToken } from '@sweetalert2/ngx-sweetalert2/lib/di';
import Swal from 'sweetalert2';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { FloatingFilterComponent } from 'ag-grid-community/dist/lib/components/framework/componentTypes';
import { ThemeService } from 'ng2-charts';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { MustMatch } from 'src/app/custome-directives/must-match.validator';
import { WHBEditBtnCRendererComponent } from 'src/app/custome-directives/whbankeditbtn-render.component';
import { AgGridAngular } from 'ag-grid-angular';

//import { Router } from '@angular/router';
@Component({
  selector: 'app-warehouseregistrationmaster',
  templateUrl: './warehouseregistrationmaster.component.html',
  styleUrls: ['./warehouseregistrationmaster.component.css']
})
export class WarehouseregistrationmasterComponent implements OnInit {
  logUsercode: string = sessionStorage.getItem("logUserCode");

  logUserrole: string = sessionStorage.getItem("logUserrole");
  Distvalue = [];
  length = 11;
  weighbridgeeditsubmit: boolean = false;
  weighbridgeadd: boolean = false;
  Weighbridgelist: any;
  commoditygrparry: any[]
  Quantitytypes: any;
  Storagetypes: any;
  commoditygrouparray: any;
  ddl: any;
  Varietytypes; any;
  regaarray: any;
  Username: string;
  QPcommodityVarietyarry: any[];
  QPCOMMODITYgrpNAME = [];
  reg1dist: any;
  regseldel: any;
  regionname: any;
  COMMODITYNAME = [];
  commoditygrpname = [];
  commodityEDITvardiv: boolean = false
  commGroupEDITdiv: boolean = false;
  editActdctdiv: boolean = false;
  Farmerslist: any[];
  editRemarksdiv: boolean = false;
  eidtupdatebtn: boolean = false;
  Regiontypesmasterwithdist: any;
  commGroupdiv: boolean = false;
  commdgrpivdivvalidation: boolean = false;
  commoditylistypes: any;
  comdEDITsubmitted: boolean = false;
  commdivdiv: boolean = false;
  commeditdiv: boolean = false;
  Deeoeditsubmit: boolean = false;
  isWarehouseType: boolean = false;
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  seldselarr = [];
  unique: any;
  regionsubmitted: boolean = false;
  uniquelocations = [];
  commodityvardiv: boolean = false;
  commdivdivvalidationvar: boolean = false;
  commddlvar: any;
  QPCOMMODITYNAME = [];
  QPGradetypes: any;
  Qualityparameterslist: any;
  Chemicallist: any;
  DEEsubmitted: any;
  qid = [];
  cmdst = [];
  cmoigrp = [];
  vartie = [];
  grds = [];

  IFSCPattern = "^[A-Z]{4}[A-Z0-9]{7}$";
  ALphaPattern = "^[a-zA-Z_ ]*$";
  NumberPattern = "^[0-9]*$";
  ACNOMAXLEN: number = 50;
  ACNOMINLEN: number = 12;

  gridApi: any;
  gridColumnApi: any;
  defaultColDef: any = [];
  frameworkComponents: any;
  public components;
  WHEBBNAME = "";
  WHEBNAME = "";
  BActive = "";
  WHERemarks = "";
  BUniqueid = "";

  //View  Properties

  VIFSC = "";
  VBName = "";
  VBBName = "";
  VAHName = "";
  VBANUM = "";
  VSTATUS = "";
  VLTYPE = "";
  VATYPE = "";
  VAODATE = "";

  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  columnDefs = [
    // {
    //   headerName: 'Action',unSortIcon: false, cellRenderer: 'buttonRenderer',
    //   cellRendererParams: {
    //     clicked: this.EditBankStatus.bind(this)
    //     //viewClick: this.EditBankStatus.bind(this)
    //   }, minWidth: 150,
    // },
    { headerName: 'S.No', width: 90, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'ID', width: 200, field: 'uniquE_ID', cellRenderer: 'actionrender' },
    { headerName: 'Scheme Name', width: 200, field: 'loaN_TYPE' },
    { headerName: 'Account Type', width: 200, field: 'accounT_TYPE' },
    { headerName: 'Account Open Date', width: 200, field: 'accounT_OPENED_DATE' },
    // { headerName: 'IFSC Code', width: 150, field: 'ifsC_CODE' },
    // { headerName: 'Account Holder Name', width: 200, field: 'accounT_HOLDER_NAME' },
    { headerName: 'Status', width: 200, field: 'iS_ACTIVE' }
    // {
    //   headerName: 'Action',unSortIcon: false, cellRenderer: 'buttonRenderer',
    //   cellRendererParams: {
    //     historyClick: this.EditBankStatus.bind(this)
    //     //viewClick: this.EditBankStatus.bind(this)
    //   }, minWidth: 150,
    // }
  ];



  @ViewChild('addWarehouseModal') addWarehouseModal: ModalDirective;
  @ViewChild('editWarehouseModal') editWarehouseModal: ModalDirective;
  @ViewChild('historyWarehousemodal') historyWarehousemodal: ModalDirective;
  @ViewChild('regiondistmodal') regiondistmodal: ModalDirective;

  @ViewChild('addcommodityparameterModal') addcommodityparameterModal: ModalDirective;

  @ViewChild('addQualityparameterModal') addQualityparameterModal: ModalDirective;
  @ViewChild('editQualityparameterModal') editQualityparameterModal: ModalDirective;

  @ViewChild('editcommodityparameterModal') editcommodityparameterModal: ModalDirective;
  @ViewChild('SSaddModal') SSaddModal: ModalDirective;
  

  @ViewChild('addWeighbridgeModal') addWeighbridgeModal: ModalDirective;
  @ViewChild('addDEEOModal') addDEEOModal: ModalDirective;
  @ViewChild('editWeighbridgeModal') editWeighbridgeModal: ModalDirective;
  @ViewChild('editDEEOSModal') editDEEOSModal: ModalDirective;
  @ViewChild('WHBaddModal') WHBaddModal: ModalDirective;
  @ViewChild('WHBEditModal') WHBEditModal: ModalDirective;
  @ViewChild('WHBVModal') WHBVModal: ModalDirective;
  @ViewChild('historyWHBmodal') historyWHBmodal: ModalDirective;
  @ViewChild('AddInsurancePolicyType') AddInsurancePolicyType: ModalDirective;


  @ViewChild('agGrid') agGrid: AgGridAngular;
  NgbDateStruct: any; minDate: any;
  constructor(private formBuilder: FormBuilder,
    private service: CommonServices,
    private router: Router, private datef: CustomDateParserFormatter) {


    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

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
    this.frameworkComponents = {
      buttonRenderer: WHBEditBtnCRendererComponent,
    }

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {
        var eSpan3 = document.createElement('div');
        eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' +
          '<span class="dropdown-item text-center editClick"><i class="fa fa-edit"></i>Edit</span>' +
          '<span class="dropdown-item text-center viewClick"><i class="fa fa-eye"></i>View</span>' +
          '</div>';

        return eSpan3;
      }
    };


    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
    }


    else {
      if (this.logUserAdmin == "1" || this.isPasswordChanged == "1") {


        this.Username = sessionStorage.getItem("logUserCode");

      }
      else {


        this.router.navigate(['/Login']);
      }
    }
    this.Load_WH_Regional_offices();

  }


  WH_R_Offices: any;

  // UsersList:IDropdownSettings[];
  submitted: boolean = false; B_submitted: boolean = false;
  EDITsubmitted: boolean = false;
  QPEDITsubmitted: boolean = false;
  QPsubmitted: boolean = false;
  commsubmited: boolean = false;
  Warehouseaddremarks: any;
  regionadddropdown: boolean = false;
  regioneditdrpdwn: boolean = false;
  Warehouseaddtype: any;
  Regiontypes: any;
  WreHousetypes: any;
  showloader: boolean = false;
  Commoditytypes: any;
  Title: any;
  WHaddarray: any;
  wheditarray: any;
  MasterHistlist: any;
  Shedtypes: any;
  Gatetypes: any;
  Transporttypes: any;
  Godowntypes: any;
  compartTYPES: any;
  staacktypes: any;
  patchtypes: any;
  stcknotypes: any;
  trucktypes: any;
  Gradetypes: any;
  pcategorytypes: any;
  Districtname = [];
  commodityVARTname = [];
  commdsubmited: boolean = false;
  regiondistricts: IDropdownSettings[];
  dropdownSettings = {};
  editreiondistricts: IDropdownSettings[];
  editdropdownSettings = {};
  regdist: IDropdownSettings[];
  dropdownList = [];
  selectedItems = [];
  selectedItems1 = [];
  QPcommoditygrparry: any[];
  selectedIregistertems = [];
  getregionsbydistcode: any;
  selectedItems11 = [];
  commdivdivvalidation: boolean = false;
  commoditygradename = [];
  p: number = 1;
  ngOnInit(): void {
    var myInstance: string[] = [];

    this.dropdownSettings = {
      singleSelection: true,
      idField: 'districT_CODE',
      textField: 'districT_NAME_ENG',
      selectAllText: 'Select All',
      unSelectAllText: 'UnSelect All',
      itemsShowLimit: 3,
      allowSearchFilter: true
    };


    this.editdropdownSettings = {
      singleSelection: false,
      idField: 'iteM_ID',
      textField: 'iteM_NAME',
      selectAllText: 'Select All',
      unSelectAllText: 'UnSelect All',
      itemsShowLimit: 3,
      allowSearchFilter: true
    };
    this.CommodityEDITForm.controls['CommodityEDITFormddl'].disable();

    this.WarehouseEDITform.controls['commEDITddlvar'].disable();
    this.WarehouseEDITform.controls['commgrpEDITddl'].disable();
  }

  QualityParameterAddForm = this.formBuilder.group({

    QPcommddlQ: ['', Validators.required],
    QPcommgrpddl: ['', Validators.required],
    QPcommvarddl: ['', Validators.required],
    QPGradeddl: ['', Validators.required],
    QpName: ['', Validators.required],
    QPValue: ['', Validators.required],
    QPDescription: ['', Validators.required],
    QPPercentage: ['', Validators.required],
    QPCharacterstics: ['', Validators.required],
    QPRemarks: ['', Validators.required]
  });

  QualityParameterEDITForm = this.formBuilder.group({

    QpEDITCommodity: [''],
    QPeditGroupname: [''],
    QPeditVariety: [''],
    QPeditgrade: [''],
    QPeditName: [''],
    QPeditvalue: [''],
    QPeditdescription: [''],
    QPeditPercentage: [''],
    QPeditCharacterstics: [''],
    QPactive: ['', Validators.required],
    QPEDITremarks: ['', Validators.required]
  });

  WarehouseRegioneditform = this.formBuilder.group({

    newregddl: ['', Validators.required],

    WarehouseregionEDITremarks: ['', Validators.required]

  });


  IPTypeform = this.formBuilder.group({

    IPTypeID: ['', Validators.required],

    IPType: ['', Validators.required],
    IPTremarks: ['', Validators.required],
    IPTYear: ['', Validators.required],
    Active: [''],
  });

  Warehouseaddform = this.formBuilder.group({

    Warehouseaddtype: ['', Validators.required],
    WarehouseIsHired: [''],
    Warehouseaddremarks: ['', Validators.required],
    commddl: [''],
    commddlvar: [''],
    commgrpddl: [''],
    MeasuredInA: [''],
    gstper: [''],
  });


  WarehouseEDITform = this.formBuilder.group({
    WarehouseEDITId: [''],
    WarehouseEDITtype: [''],
    WarehouseIsHired: [''],
    WHactive: ['', Validators.required],
    WarehouseEDITremarks: ['', Validators.required],
    commEDITddl: [''],
    commEDITddlvar: [''],
    commgrpEDITddl: [],
    MeasuredIn: [''],
    gstper: ['']
  });

  commodityGroupAddForm = this.formBuilder.group({

    commddddltype: ['', Validators.required],
    comdgrpnametype: ['', Validators.required],
    comdpkgtype: ['', Validators.required],
    comdWeight: ['', Validators.required],
    comdRate: ['', Validators.required],
    comdhighrated1: ['', Validators.required],
    comdhighrated2: ['', Validators.required],
    comdremarks: ['', Validators.required],
    addcomdact: ['', Validators.required],
    TransStartDate: ['', Validators.required],
    TransEndDate: ['', Validators.required]
  });


  CommodityEDITForm = this.formBuilder.group({

    CommodityEDITFormddl: [''],
    editCommodityGroupid: [''],
    editCommodityGroupname: [''],
    editPackageType: [''],
    editNetWeight: [''],
    editStandardRate: [''],
    editHighrated1: [''],
    editHighrated2: [''],
    edittransstdate: [''],
    edittransenddate: [''],
    editinsuranc: [''],
    comdeditactive: ['', Validators.required],

    commdEDITremarks: ['', Validators.required],
    unqid: ['']
  });


  WeighbridgeAddForm = this.formBuilder.group({

    Weighbridgenametype: ['', Validators.required],
    MaintenanceStartDate: ['', Validators.required],
    MaintenanceEndDate: ['', Validators.required],
    MaintenancePeriod: ['', Validators.required],
    MaintenanceValue: ['', Validators.required],
    Weighbridgeremarks: ['', Validators.required]

  })
  WeighbridgeEDITForm = this.formBuilder.group({

    Weighbridgecmpid: [''],
    WeighbridgeCompanyname: [''],
    MaintenanceStartDate: [''],
    MaintenanceEndDate: [''],
    MaintenancePeriod: [''],
    MaintenanceValue: [''],
    weighbridgeactive: ['', Validators.required],
    weighbridgeeditremarks: ['', Validators.required]


  })


  hideregistmasterModal() {

    this.WHRegionEdit(this.WarehouseEDITform.controls.WarehouseEDITId.value, this.WarehouseEDITform.controls.WarehouseEDITtype.value, this.WarehouseEDITform.controls.WHactive.value)
    this.regiondistmodal.hide();

  }
  onItemSelect(item: any) {
    this.showloader = true;
    this.Distvalue.push({
      distcode: item.districT_CODE,
      DistNAME: item.districT_NAME_ENG
    })


  }



  onItemaddDeSelect(item: any) {

    this.Distvalue = this.Distvalue.filter(m => m.distcode != item.distcode);
  }

  onItemEditSelect(item: any) {

    this.seldselarr = this.seldselarr.filter(m => m != item.iteM_ID);

  }

  onItemEditDeSelect(item: any) {
    this.getregionlist();

    this.regiondistmodal.show();

    this.seldselarr.push(item.iteM_ID);

  }

  onDeSelectAll(item: any) {

    this.seldselarr = [];

    for (var del = 0; del < this.selectedItems11.length; del++) {
      this.seldselarr.push(

        this.selectedItems11[del].iteM_ID

      );

    }

    this.regiondistmodal.show();
  }
  onSelectAll(items: any) {
    this.seldselarr = [];
  }

  getInactivedist() {

    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "INACTIVE_DISTRICTS";
    this.service.postData(req, "GetRegionMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.regiondistricts = data.Details;

        this.showloader = false;
        // for(var i=0;i<this.emptypes.length;i++){

        //   this.emphistcount=this.emphistcount+this.emptypes[i].hiS_COUNT;
        // }
      }
      else {
        this.showloader = false;

        //Swal.fire("info", "no District Found for mapping if you want to add districts please delselect the districts in another Region ", "info");
      }


    },
      error => console.log(error));

  }



  Load_WH_Regional_offices() {

    this.service.getData("GetWH_Regionalofficers").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WH_R_Offices = data.Details;

      } else
        Swal.fire('warning', data.StatusMessage, 'warning');



    },
      error => console.log(error));


  }
  DistList: any;
  LoadDistrictschange() {
    this.showloader = true;
    this.Deeaddform.controls.PEDistrict.setValue('');
    this.Deeaddform.controls.PEArea.setValue('');
    this.Deeaddform.controls.PEVillage.setValue('');
    this.DistList = [];
    this.urlist = [];
    this.pemandals = [];
    this.pvillages = [];
    const req = new InputRequest();
    req.INPUT_01 = this.Deeaddform.controls.Region_Type.value;


    this.service.postData(req, "GetRegionDistricts").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.DistList = data.Details;
        this.LoadurFlags();

      }
    },
      error => console.log(error));


  }





  getregionlist() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "REGIONAL";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Regiontypes = data.Details;

        //this.getregionmasterwithdist();
        this.showloader = false;
        this.editActdctdiv = false;
        this.editRemarksdiv = false;
        this.eidtupdatebtn = false;
        // for(var i=0;i<this.emptypes.length;i++){

        //   this.emphistcount=this.emphistcount+this.emptypes[i].hiS_COUNT;
        // }
      }
      else {
        this.editActdctdiv = false;
        this.editRemarksdiv = false;
        this.eidtupdatebtn = false;
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));
  }



  // getregiondistrictslist() {
  //   this.showloader = true;

  //   this.service.getData("GetDistricts").subscribe(data => {

  //     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
  //       this.regiondistricts = data.Details;

  //       this.editreiondistricts=data.Details;
  //       this.regionadddropdown=true;

  //     }
  //     else {
  //       this.showloader = false;
  //       Swal.fire("info", data.StatusMessage, "info");
  //       this.regionadddropdown=false;
  //     }


  //   },
  //     error => console.log(error));
  // }

  getwarehouselist() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "WH_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WreHousetypes = data.Details;

        this.showloader = false;
        // for(var i=0;i<this.emptypes.length;i++){

        //   this.emphistcount=this.emphistcount+this.emptypes[i].hiS_COUNT;
        // }
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));

  }

  stocktypes: any;
  Getstocklist() {


    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "ST_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.stocktypes = data.Details;

        this.showloader = false;
        // for(var i=0;i<this.emptypes.length;i++){

        //   this.emphistcount=this.emphistcount+this.emptypes[i].hiS_COUNT;
        // }
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));

  }


  GetGodownlist() {


    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "GODOWN_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Godowntypes = data.Details;

        this.showloader = false;
        // for(var i=0;i<this.emptypes.length;i++){

        //   this.emphistcount=this.emphistcount+this.emptypes[i].hiS_COUNT;
        // }
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));

  }

  Getcompartmentlist() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "COMPARTMENT_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.compartTYPES = data.Details;

        this.showloader = false;
        // for(var i=0;i<this.emptypes.length;i++){

        //   this.emphistcount=this.emphistcount+this.emptypes[i].hiS_COUNT;
        // }
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));


  }


  Getshedslist() {


    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "SH_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Shedtypes = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));

  }


  Getgatenolist() {


    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "GATE_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Gatetypes = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));

  }


  GetModeoftransportlist() {


    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "TRANSPORT_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Transporttypes = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));

  }

  getstacklist() {


    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "STACK_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.staacktypes = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));

  }


  Getpatchlist() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "PACK_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.patchtypes = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));


  }

  Getstacknolist() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "STACKNO_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.stcknotypes = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));


  }

  Gettrucktypelist() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "TRUCK_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.trucktypes = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));


  }

  GetGradeslist() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "GRADE_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Gradetypes = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));


  }




  GetpCategorylist() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "PCATEGORY_TYPE";

    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.pcategorytypes = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", "Error While Getting Master Details", "info");
      }


    },
      error => console.log(error));


  }



  GetCommoditieslist() {


    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "COMMODITY_LIST";
    this.service.postData(req, "Getcommodities").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.commoditylistypes = data.Details;

        this.showloader = false;
        // for(var i=0;i<this.emptypes.length;i++){

        //   this.emphistcount=this.emphistcount+this.emptypes[i].hiS_COUNT;
        // }
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));

  }


  GetcommoditiesGrouplist() {

    this.uniquelocations = [];
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "COMMODITY_VIEW";
    this.service.postData(req, "Getcommodities").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Commoditytypes = data.Details;

        this.GetCommoditieslist();

        // this.unique = [...new Set(this.Commoditytypes.map( item => item.storagE_TYPE))];
        // for(var i=0;i<this.unique.length;i++){


        //   this.uniquelocations.push({"Uniquecommodity":this.unique[i].toString()});
        // }


        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));




  }

  GetStoragetypeslist() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "CONTRACT_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Storagetypes = data.Details;

        this.showloader = false;
        // for(var i=0;i<this.emptypes.length;i++){

        //   this.emphistcount=this.emphistcount+this.emptypes[i].hiS_COUNT;
        // }
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));


  }
  GetQuantitylist() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "QUANTITY_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Quantitytypes = data.Details;

        this.showloader = false;
        // for(var i=0;i<this.emptypes.length;i++){

        //   this.emphistcount=this.emphistcount+this.emptypes[i].hiS_COUNT;
        // }
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));


  }


  GetVarietylist() {

    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "VARIETY_VIEW";
    this.service.postData(req, "GetVarietylist").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Varietytypes = data.Details;
        this.GetCommoditieslist();
        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));


  }


  Getqualityparameters() {
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "QUALITY_PARAMETERS";
    this.service.postData(req, "GetVarietylist").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Qualityparameterslist = data.Details;
        this.GetCommoditieslist();
        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));



  }



  GetFarmerslist() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "FARMER_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Farmerslist = data.Details;
        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));



  }


  GetWeighbridgelist() {
    this.showloader = true;
    const req = new InputRequest();
    this.service.postData(req, "GetWeighbridgedata").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Weighbridgelist = data.Details;
        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));
    this.showloader = false;


  }


  GetIFSCDetails() {
    if (this.dee.IFSC.value.length == 11) {
      this.showloader = true;
      var data = { 'INPUT_01': this.dee.IFSC.value };
      this.service.postData(data, "GetIFSCCodeDetails").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          let result = data.Details[0];
          this.dee.Branchname.setValue(result.branch);
          this.dee.Bankname.setValue(result.banK_NAME);
          this.dee.acclength.setValue(result.aC_LEANTH);
          this.Deeaddform.controls['Branchname'].disable();
          this.Deeaddform.controls['Bankname'].disable();
        }
        else {
          this.Deeaddform.controls['Branchname'].enable();
          this.Deeaddform.controls['Bankname'].enable();
          Swal.fire('warning', data.StatusMessage, 'warning');
        }
      },
        error => console.log(error));
    }

  }

  Pincodedata: any;
  PincodeDetails() {


    if (this.dee.PEPincode.value.length == "6") {
      if (this.Deeaddform.controls.Region_Type.value == null || this.Deeaddform.controls.Region_Type.value == undefined || this.Deeaddform.controls.Region_Type.value == "") {
        Swal.fire('info', "Please Select Region", 'info');
        this.showloader = false;
        return false;

      }

      this.DistList = [];
      this.urlist = [];
      this.pemandals = [];
      this.pvillages = [];
      this.districts = [];
      this.urlist = [];
      this.pemandals = [];
      this.dee.PEDistrict.setValue(null);
      this.dee.PEArea.setValue(null);
      this.dee.PEMandal.setValue(null);
      this.showloader = true;
      const req = new InputRequest();
      req.INPUT_02 = this.Deeaddform.controls.Region_Type.value;
      req.INPUT_01 = this.dee.PEPincode.value;
      this.service.postData(req, "GetPincodeDetails").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.Pincodedata = data.Details;

          if (data.Details.length == 1) {

            //this.districts = [{ districT_CODE: data.Details[0].districT_CODE, districT_NAME: data.Details[0].districT_NAME }];
            this.districts = data.Details;
            this.urlist = data.Details;

            this.pemandals = data.Details;
            this.dee.PEDistrict.setValue(data.Details[0].districT_CODE?.toString());
            this.dee.PEArea.setValue(data.Details[0].id);
            this.dee.PEMandal.setValue(data.Details[0].mmC_CODE);
            if (this.dee.PEDistrict.value && this.dee.PEMandal.value) {
              this.LoadVillages(this.dee.PEDistrict.value, this.dee.PEMandal.value)
            }


          }
          {

            this.LoadDistricts();
            this.LoadurFlags();
          }





        }
        {

          this.LoadDistricts();
          this.LoadurFlags();
        }

      },
        error => console.log(error));
    }


  }



  GetChemicalslist() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "CHEMICALS";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Chemicallist = data.Details;
        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));

  }

  GetImprestlist() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "IMPREST_PAYMENT";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Chemicallist = data.Details;
        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));

  }

  insurancelist: any[];
  GetInsurancelist() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "INSURANCE_COMPANY";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.insurancelist = data.Details;
        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));

  }

  GSTlist: any[];
  GetGSTlist() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "INV_GST_PERCENTAGE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.GSTlist = data.Details;
        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));

  }


  DEEOSdate: any;
  GetDEEOlist() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "DEEO";
    this.service.postData(req, "GetDEEODetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.DEEOSdate = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;
        this.DEEOSdate = [];
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
  }

  REgions: any;
  GetREGIONALlist() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "REGIONAL";
    this.service.postData(req, "GetDEEODetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.REgions = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;
        this.DEEOSdate = [];
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
  }



  de = 0 + 1; wb = 0 + 1; far = 0 + 1; qualprt = 0 + 1; var = 0 + 1; Qtc = 0 + 1; strg = 0 + 1; comd = 0 + 1; comdg = 0 + 1; re = 0 + 1; Wr = 0 + 1; shc = 0 + 1; otc = 0 + 1; com = 0 + 1; gt = 0 + 1; trns = 0 + 1; GOD = 0 + 1; comp = 0 + 1; sta = 0 + 1; pt = 0 + 1; stkno = 0 + 1; trk = 0 + 1; GRD = 0 + 1; pctg = 0 + 1; che = 0 + 1; imp = 0 + 1; ins = 0 + 1; gst = 0 + 1; ss = 0 + 1;

  ipt = 0 + 1;
  Weighbridgeclick() {

    if (this.wb == 1) {
      this.GetWeighbridgelist();
      this.wb++;
    }
    else {
      this.showloader = false;
      this.wb = 0;
    }
  }



  Farmerclick() {

    if (this.far == 1) {
      this.GetFarmerslist();
      this.far++;
    }
    else {
      this.showloader = false;
      this.far = 0;
    }
  }

  Regionclick() {

    if (this.re == 1) {
     // this.GetREGIONALlist();
     this.getregionlist();
      this.re++;
    }
    else {
      this.showloader = false;
      this.re = 0;
    }

  }
  Wahouseclick() {

    if (this.Wr == 1) {
      this.getwarehouselist();
      this.Wr++;
    }
    else {

      this.Wr = 0;
      this.showloader = false;
    }

  }
  Shedclick() {

    if (this.shc == 1) {
      this.Getshedslist();
      this.shc++;
    }
    else {

      this.shc = 0;
      this.showloader = false;
    }

  }
  Gatenoclick() {

    if (this.gt == 1) {
      this.Getgatenolist();
      this.gt++;
    }
    else {

      this.gt = 0;
      this.showloader = false;
    }


  }
  transportclick() {

    if (this.trns == 1) {
      this.GetModeoftransportlist();
      this.trns++;
    }
    else {

      this.trns = 0;
      this.showloader = false;
    }

  }
  Godownclick() {

    if (this.GOD == 1) {
      this.GetGodownlist();
      this.GOD++;
    }
    else {

      this.GOD = 0;
      this.showloader = false;
    }

  }
  Compartmentclick() {

    if (this.comp == 1) {
      this.Getcompartmentlist();
      this.comp++;
    }
    else {

      this.comp = 0;
      this.showloader = false;
    }

  }
  Stackclick() {

    if (this.sta == 1) {
      this.getstacklist();
      this.sta++;
    }
    else {

      this.sta = 0;
      this.showloader = false;
    }


  }
  Patchclick() {

    if (this.pt == 1) {
      this.Getpatchlist();
      this.pt++;
    }
    else {

      this.pt = 0;
      this.showloader = false;
    }


  }

  Stacknoclick() {

    if (this.stkno == 1) {
      this.Getstacknolist();
      this.stkno++;
    }
    else {

      this.stkno = 0;
      this.showloader = false;
    }



  }

  Truckclick() {

    if (this.trk == 1) {
      this.Gettrucktypelist();
      this.trk++;
    }
    else {

      this.trk = 0;
      this.showloader = false;
    }



  }

  Gradeclick() {

    if (this.GRD == 1) {
      this.GetGradeslist();
      this.GRD++;
    }
    else {

      this.GRD = 0;
      this.showloader = false;
    }



  }

  pcategoryclick() {

    if (this.pctg == 1) {
      this.GetpCategorylist();
      this.pctg++;
    }
    else {

      this.pctg = 0;
      this.showloader = false;
    }


  }

  Commodityclick() {


    if (this.comd == 1) {
      this.GetCommoditieslist();
      this.comd++;
    }
    else {

      this.comd = 0;
      this.showloader = false;
    }


  }
  Commoditygroupclick() {

    if (this.comdg == 1) {
      this.GetcommoditiesGrouplist();
      this.comdg++;
    }
    else {

      this.comdg = 0;
      this.showloader = false;
    }


  }

  Storageclick() {


    if (this.strg == 1) {
      this.GetStoragetypeslist();
      this.strg++;
    }
    else {

      this.strg = 0;
      this.showloader = false;
    }



  }
  Quantityclick() {
    if (this.Qtc == 1) {
      this.GetQuantitylist();
      this.Qtc++;
    }
    else {

      this.Qtc = 0;
      this.showloader = false;
    }


  }
  Varietyclick() {

    if (this.var == 1) {
      this.GetVarietylist();
      this.var++;
    }
    else {

      this.var = 0;
      this.showloader = false;
    }
  }

  Qualityparametersclick() {

    if (this.qualprt == 1) {
      this.Getqualityparameters();
      this.qualprt++;
    }
    else {

      this.qualprt = 0;
      this.showloader = false;
    }

  }

  Chemicalclick() {

    if (this.che == 1) {
      this.GetChemicalslist();
      this.che++;
    }
    else {
      this.showloader = false;
      this.che = 0;
    }
  }

  Imprestclick() {

    if (this.imp == 1) {
      this.GetImprestlist();
      this.imp++;
    }
    else {
      this.showloader = false;
      this.imp = 0;
    }
  }


  Insuranceclick() {

    if (this.ins == 1) {
      this.GetInsurancelist();
      this.ins++;
    }
    else {
      this.showloader = false;
      this.ins = 0;
    }
  }

  DEEOclick() {
    if (this.de == 1) {
      this.GetDEEOlist();
      this.de++;
    }
    else {
      this.showloader = false;
      this.de = 0;
    }
  }


  GSTclick() {

    if (this.gst == 1) {
      this.GetGSTlist();
      this.gst++;
    }
    else {
      this.showloader = false;
      this.gst = 0;
    }
  }

  changeCommodity() {

    this.QPcommoditygrparry = [];
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "COMMODITY_CODE_VIEW";
    req.INPUT_01 = this.QualityParameterAddForm.controls.QPcommddlQ.value;
    this.service.postData(req, "Getcommoditygrpbycomdty").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.QPcommoditygrparry = data.Details;
        this.QualityParameterAddForm.controls.QPcommgrpddl.setValue('');

        this.showloader = false;
      }
      else {
        this.commoditygrparry = [];
        this.QPcommodityVarietyarry = [];
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));


  }

  QPchangeCommoditygroup() {

    this.QPcommodityVarietyarry = [];
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "VARIETY";
    req.INPUT_01 = this.QualityParameterAddForm.controls.QPcommddlQ.value;
    req.INPUT_02 = this.QualityParameterAddForm.controls.QPcommgrpddl.value;
    this.service.postData(req, "Getcommoditygrpbycomdty").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.QPcommodityVarietyarry = data.Details;


        this.QualityParameterAddForm.controls.QPcommvarddl.setValue('');


        this.showloader = false;
      }
      else {
        this.commoditygrparry = [];
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));

  }

  QPVarietychange() {


    this.GetGradeslist();
    this.QualityParameterAddForm.controls.QPGradeddl.setValue('');

  }
  QPGradechange() {



  }
  commoditygroupchange() {


  }

  COMMODITYGROUPFUNCTION(val: any) {
    this.commoditygrparry = [];
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "COMMODITY_CODE_VIEW";
    req.INPUT_01 = val.toString();
    this.service.postData(req, "Getcommoditygrpbycomdty").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.commoditygrparry = data.Details;


        this.showloader = false;
      }
      else {
        this.commoditygrparry = [];
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));

  }

  commoditychange(val: string) {

    this.COMMODITYGROUPFUNCTION(this.Warehouseaddform.controls.commddlvar.value);

  }

  CommodityEDITclick() {

    this.showloader = true;
    const req = new InputRequest();
    this.comdEDITsubmitted = true;
    if (this.CommodityEDITForm.invalid) {
      this.showloader = false;
      return;
    }
    this.showloader = true;
    req.INPUT_01 = this.CommodityEDITForm.controls.CommodityEDITFormddl.value;
    req.INPUT_02 = this.CommodityEDITForm.controls.editCommodityGroupid.value;
    req.INPUT_03 = this.CommodityEDITForm.controls.comdeditactive.value;
    req.INPUT_04 = this.CommodityEDITForm.controls.commdEDITremarks.value;
    req.INPUT_06 = this.CommodityEDITForm.controls.unqid.value;
    req.USER_NAME = this.Username;
    req.INPUT_05 = this.logUserrole;

    req.CALL_SOURCE = "Web";
    this.service.postData(req, "").subscribe(data => {
      this.WHaddarray = data.result;
      // this.empaddarray=data.result;
      if (this.WHaddarray.StatusCode == "100") {

        if (this.WHaddarray.Details[0].rtN_ID == "1") {
          this.comdg = 0;
          this.WarehouseEDITform.reset();
          this.Warehouseaddform.reset();
          this.WarehouseRegioneditform.reset();
          this.CommodityEDITForm.reset();
          this.commodityGroupAddForm.reset();
          this.editcommodityparameterModal.hide();
          this.GetcommoditiesGrouplist();

          this.showloader = false;
          Swal.fire("success", "Data Updated Successfully", "success");

          // this.f.Godownswarehsetype.setValue(editid);
        }
        else {
          Swal.fire("info", "Data Updation Failed", "info");
          this.Warehouseaddform.reset();
          this.WarehouseEDITform.reset();
          this.WarehouseRegioneditform.reset();
          this.CommodityEDITForm.reset();
          this.commodityGroupAddForm.reset();
          this.editcommodityparameterModal.hide();
          this.showloader = false;


        }
      }

      else {
        Swal.fire("info", this.WHaddarray.StatusMessage, "info");
        this.editcommodityparameterModal.hide();
        this.showloader = false;
      }
    },
      error => console.log(error));
    this.showloader = false;
  }



  Weighbridgeaddclick() {

    this.showloader = true;
    const req = new InputRequest();
    this.weighbridgeadd = true;
    if (this.WeighbridgeAddForm.invalid) {
      this.showloader = false;
      return;
    }
    req.INPUT_01 = "WB_COMPANIES";
    req.INPUT_02 = this.WeighbridgeAddForm.controls.Weighbridgenametype.value;;
    req.INPUT_03 = this.WeighbridgeAddForm.controls.Weighbridgeremarks.value;
    req.INPUT_04 = this.datef.format(this.WeighbridgeAddForm.controls.MaintenanceStartDate.value);

    req.INPUT_05 = this.datef.format(this.WeighbridgeAddForm.controls.MaintenanceEndDate.value);
    req.INPUT_06 = this.WeighbridgeAddForm.controls.MaintenancePeriod.value;

    req.INPUT_07 = this.WeighbridgeAddForm.controls.MaintenanceValue.value;
    req.INPUT_08 = this.logUserrole;
    req.USER_NAME = this.Username;

    req.CALL_SOURCE = "Web";
    this.service.postData(req, "SaveWeighbridgeDetails").subscribe(data => {
      this.WHaddarray = data;
      if (this.WHaddarray.StatusCode == "100") {

        if (this.WHaddarray.Details[0].rtN_ID == "1") {
          this.wb = 0;
          this.WarehouseEDITform.reset();
          this.Warehouseaddform.reset();
          this.addWeighbridgeModal.hide();
          this.WeighbridgeAddForm.reset();
          this.WeighbridgeEDITForm.reset();
          //this.QualityParameterAddForm.reset();
          this.GetWeighbridgelist();
          this.QualityParameterEDITForm.reset();
          this.QualityParameterAddForm.reset();
          this.commodityvardiv = false;
          this.commdivdivvalidationvar = false;
          this.showloader = false;
          Swal.fire("success", "Data Added Successfully", "success");

          // this.f.Godownswarehsetype.setValue(editid);
        }
        else {
          Swal.fire("info", "This Master IsAlready Registered", "info");

          this.Warehouseaddform.reset();
          this.WarehouseEDITform.reset();
          this.QualityParameterEDITForm.reset();
          this.QualityParameterAddForm.reset();
          this.WeighbridgeAddForm.reset();
          this.WeighbridgeEDITForm.reset();
          this.addWeighbridgeModal.hide();

          this.showloader = false;

        }
      }

      else {
        Swal.fire("info", this.WHaddarray.StatusMessage, "info");
        this.QualityParameterEDITForm.reset();
        this.QualityParameterAddForm.reset();
        this.WeighbridgeAddForm.reset();
        this.WeighbridgeEDITForm.reset();
        this.addWeighbridgeModal.hide();

        this.showloader = false;

      }
    },
      error => console.log(error));

    this.showloader = false;

  }

  districts: any; urlist: any; pemandals: any; pvillages: any;



  LoadDistricts() {
    const req = new InputRequest();
    req.INPUT_01 = this.Deeaddform.controls.Region_Type.value;


    this.service.postData(req, "GetRegionDistricts").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.DistList = data.Details;
        this.LoadurFlags();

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



  LoadMandals(distval: string, areaval: string) {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = areaval;
    req.INPUT_02 = distval;

    this.service.postData(req, "GetMandlas").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.pemandals = data.Details;

      }

    },
      error => console.log(error));
  }


  LoadVillages(distval: string, manval: string) {
    this.showloader = true;

    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_02": distval, "INPUT_03": manval }

    this.service.postData(obj, "GetVillages").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.pvillages = data.Details;



      }

    },
      error => console.log(error));
  }


  DistrictChange(type: string) {

    this.pemandals = [];
    this.pvillages = [];
    this.dee.PEMandal.setValue("");
    this.dee.PEVillage.setValue("");
    if (this.dee.PEDistrict.value && this.dee.PEArea.value) {
      this.LoadMandals(this.dee.PEDistrict.value, this.dee.PEArea.value)
    }



  }
  MandalChange(type: string) {
    this.pvillages = [];
    this.dee.PEVillage.setValue("");
    if (this.dee.PEDistrict.value && this.dee.PEMandal.value) {
      this.LoadVillages(this.dee.PEDistrict.value, this.dee.PEMandal.value)

    }



  }
  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }
  // updateEmpmasterregs
  AddPolicyType() {
    const req = new InputRequest();
    this.submitted = true;
    if (this.IPTypeform.invalid) {
      this.showloader = false;
      return;
    }

    this.showloader = true;

    this.showloader = true;

    req.CALL_SOURCE = "Web";
    if (this.iptEdit) {
      req.INPUT_05 = "POLICY_TYPE";
      req.DIRECTION_ID = '47';
      req.TYPEID = "106";
      req.INPUT_04 = this.IPTypeform.controls.IPTypeID.value;
      req.INPUT_01 = this.IPTypeform.controls.IPType.value;
      req.INPUT_03 = this.IPTypeform.controls.Active.value;
      req.INPUT_02 = this.IPTypeform.controls.IPTYear.value;
      req.USER_NAME = this.Username;
      this.service.postData(req, "LWC47").subscribe(data => {
        // this.WHaddarray = data.result;
        if (data.StatusCode == "100") {

          if (data.Details[0].rtN_ID == "1") {
            this.reloadCurrentRoute();
            this.ipt = 0;
            this.IPTypeform.reset();
            this.AddInsurancePolicyType.hide();

            this.GetIPTlist();
         

            this.showloader = false;
            Swal.fire("success", "Data Editted Successfully", "success");
          }
          else {
            Swal.fire("info", "This Master IsAlready Registered", "info");

            this.IPTypeform.reset();

            this.showloader = false;

            this.AddInsurancePolicyType.hide();

          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.AddInsurancePolicyType.hide();

          this.showloader = false;

        }
      },
        error => console.log(error));
    }
    else {
      req.INPUT_01 = "POLICY_TYPE";

      req.INPUT_02 = this.IPTypeform.controls.IPTypeID.value;
      req.INPUT_03 = this.IPTypeform.controls.IPType.value;
      req.INPUT_04 = this.IPTypeform.controls.IPTremarks.value;
      req.INPUT_05 = this.IPTypeform.controls.IPTYear.value;
      req.USER_NAME = this.Username;

      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.ipt = 0;
            this.reloadCurrentRoute();
            this.IPTypeform.reset();

            this.GetIPTlist();

            this.showloader = false;
            Swal.fire("success", "Data Added Successfully", "success");
          }
          else {
            Swal.fire("info", "This Master IsAlready Registered", "info");

            this.IPTypeform.reset();

            this.showloader = false;

            this.AddInsurancePolicyType.hide();

          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.AddInsurancePolicyType.hide();

          this.showloader = false;

        }
      },
        error => console.log(error));
    }


  }
  insuranceTypelist: any[];
  InsurancePolicyTypeclick() {

    if (this.ipt == 1) {
      this.GetIPTlist();
      this.ipt++;
    }
    else {
      this.showloader = false;
      this.ipt = 0;
    }
  }

  GetIPTlist() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "POLICY_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.insuranceTypelist = data.Details;

        //this.getregionmasterwithdist();
        this.showloader = false;
        this.editActdctdiv = false;
        this.editRemarksdiv = false;
        this.eidtupdatebtn = false;

      }
      else {

        this.editActdctdiv = false;
        this.editRemarksdiv = false;
        this.eidtupdatebtn = false;
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));
  }

  Warehouseaddclick() {

    debugger
    const req = new InputRequest();
    this.submitted = true;
    if (this.Warehouseaddform.invalid) {
      this.showloader = false;
      return;
    }
    if (this.isWarehouseType && !this.Warehouseaddform.controls.WarehouseIsHired.value) {
      Swal.fire("info", "Please Select Is Hired", "info");
      return false;
    }
    this.showloader = true;
    if (this.Title == "Region") {
      this.showloader = true;
      req.INPUT_01 = "REGIONAL";

      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_04 = this.logUserrole;

      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.re = 0;
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.getregionlist();

            this.commodityvardiv = false;
            this.commdivdivvalidationvar = false;
            this.showloader = false;
            Swal.fire("success", "Data Added Successfully", "success");

            // this.f.Godownswarehsetype.setValue(editid);
          }
          else {
            Swal.fire("info", "This Master IsAlready Registered", "info");

            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;

            this.addWarehouseModal.hide();

          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();

          this.showloader = false;

        }
      },
        error => console.log(error));

    }
    if (this.Title == "Warehouse") {
      req.INPUT_01 = "WH_TYPE";
      this.showloader = true;
      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_04 = this.logUserrole;
      req.INPUT_05 = this.Warehouseaddform.controls.WarehouseIsHired.value;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        // this.empaddarray=data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.Wr = 0;
            this.getwarehouselist();

            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            Swal.fire("success", "Data Added Successfully", "success");
            this.showloader = false;
            // this.f.Godownswarehsetype.setValue(editid);
          }
          else {
            Swal.fire("info", "This Master IsAlready Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();

          this.showloader = false;

        }
      },
        error => console.log(error));

    }

    if (this.Title == "Shed") {
      this.showloader = true;
      req.INPUT_01 = "SH_TYPE";

      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_04 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        // this.empaddarray=data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.shc = 0;
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.Getshedslist();

            this.showloader = false;
            Swal.fire("success", "Data Added Successfully", "success");

            // this.f.Godownswarehsetype.setValue(editid);
          }
          else {
            Swal.fire("info", "This Master IsAlready Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
            this.addWarehouseModal.hide();

          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();

          this.showloader = false;

        }
      },
        error => console.log(error));

    }

    if (this.Title == "Gate") {
      this.showloader = true;
      req.INPUT_01 = "GATE_TYPE";

      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_04 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        // this.empaddarray=data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.gt = 0;
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.Getgatenolist();

            this.showloader = false;
            Swal.fire("success", "Data Added Successfully", "success");

            // this.f.Godownswarehsetype.setValue(editid);
          }
          else {
            Swal.fire("info", "This Master IsAlready Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
            this.addWarehouseModal.hide();

          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();

          this.showloader = false;

        }
      },
        error => console.log(error));
      this.showloader = false;
    }
    if (this.Title == "Mode Of Transport") {
      this.showloader = true;
      req.INPUT_01 = "TRANSPORT_TYPE";

      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_04 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        // this.empaddarray=data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.trns = 0;
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.GetModeoftransportlist();

            this.showloader = false;
            Swal.fire("success", "Data Added Successfully", "success");

            // this.f.Godownswarehsetype.setValue(editid);
          }
          else {
            Swal.fire("info", "This Master IsAlready Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
            this.addWarehouseModal.hide();

          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();

          this.showloader = false;

        }
      },
        error => console.log(error));

    }

    if (this.Title == "Godown") {
      this.showloader = true;
      req.INPUT_01 = "GODOWN_TYPE";

      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_04 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        // this.empaddarray=data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.GOD = 0;
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.GetGodownlist();

            this.showloader = false;
            Swal.fire("success", "Data Added Successfully", "success");

            // this.f.Godownswarehsetype.setValue(editid);
          }
          else {
            Swal.fire("info", "This Master IsAlready Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
            this.addWarehouseModal.hide();

          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();

          this.showloader = false;

        }
      },
        error => console.log(error));
      this.showloader = false;
    }

    if (this.Title == "Compartment") {
      this.showloader = true;
      req.INPUT_01 = "COMPARTMENT_TYPE";

      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_04 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        // this.empaddarray=data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.comp = 0;
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.Getcompartmentlist();

            this.showloader = false;
            Swal.fire("success", "Data Added Successfully", "success");

            // this.f.Godownswarehsetype.setValue(editid);
          }
          else {
            Swal.fire("info", "This Master IsAlready Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
            this.addWarehouseModal.hide();

          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();

          this.showloader = false;

        }
      },
        error => console.log(error));
      this.showloader = false;
    }
    if (this.Title == "Stack") {
      this.showloader = true;
      req.INPUT_01 = "STACK_TYPE";

      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_04 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        // this.empaddarray=data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.sta = 0;
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.getstacklist();

            this.showloader = false;
            Swal.fire("success", "Data Added Successfully", "success");

            // this.f.Godownswarehsetype.setValue(editid);
          }
          else {
            Swal.fire("info", "This Master IsAlready Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
            this.addWarehouseModal.hide();

          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();

          this.showloader = false;

        }
      },
        error => console.log(error));
      this.showloader = false;
    }
    if (this.Title == "Packing") {
      this.showloader = true;
      req.INPUT_01 = "PACK_TYPE";

      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_04 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        // this.empaddarray=data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.pt = 0;
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.Getpatchlist();

            this.showloader = false;
            Swal.fire("success", "Data Added Successfully", "success");

            // this.f.Godownswarehsetype.setValue(editid);
          }
          else {
            Swal.fire("info", "This Master IsAlready Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
            this.addWarehouseModal.hide();

          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();

          this.showloader = false;

        }
      },
        error => console.log(error));
      this.showloader = false;
    }
    if (this.Title == "Stackno") {
      this.showloader = true;
      req.INPUT_01 = "STACKNO_TYPE";

      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_04 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        // this.empaddarray=data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.stkno = 0;
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.Getstacknolist();

            this.showloader = false;
            Swal.fire("success", "Data Added Successfully", "success");

            // this.f.Godownswarehsetype.setValue(editid);
          }
          else {
            Swal.fire("info", "This Master IsAlready Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
            this.addWarehouseModal.hide();

          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();

          this.showloader = false;

        }
      },
        error => console.log(error));
      this.showloader = false;
    }

    if (this.Title == "Truck") {
      this.showloader = true;
      req.INPUT_01 = "TRUCK_TYPE";

      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_04 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        // this.empaddarray=data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.trk = 0;
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.Gettrucktypelist();

            this.showloader = false;
            Swal.fire("success", "Data Added Successfully", "success");

            // this.f.Godownswarehsetype.setValue(editid);
          }
          else {
            Swal.fire("info", "This Master IsAlready Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
            this.addWarehouseModal.hide();

          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();
          this.showloader = false;
        }
      },
        error => console.log(error));
      this.showloader = false;
    }

    if (this.Title == "Grade") {
      this.showloader = true;
      req.INPUT_01 = "GRADE_TYPE";

      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_04 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        // this.empaddarray=data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.GRD = 0;
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.GetGradeslist();

            this.showloader = false;
            Swal.fire("success", "Data Added Successfully", "success");

            // this.f.Godownswarehsetype.setValue(editid);
          }
          else {
            Swal.fire("info", "This Master IsAlready Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
            this.addWarehouseModal.hide();

          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();
          this.showloader = false;
        }
      },
        error => console.log(error));
      this.showloader = false;
    }

    if (this.Title == "Category") {
      this.showloader = true;
      req.INPUT_01 = "PCATEGORY_TYPE";

      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_04 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        // this.empaddarray=data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.pctg = 0;
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.GetpCategorylist();

            this.showloader = false;
            Swal.fire("success", "Data Added Successfully", "success");

            // this.f.Godownswarehsetype.setValue(editid);
          }
          else {
            Swal.fire("info", "This Master IsAlready Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
            this.addWarehouseModal.hide();

          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();
          this.showloader = false;
        }
      },
        error => console.log(error));
      this.showloader = false;
    }

    if (this.Title == "Commodity") {
      this.showloader = true;
      req.INPUT_01 = "STORAGE_TYPE";
      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_04 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        // this.empaddarray=data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.comd = 0;
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.GetCommoditieslist();

            this.showloader = false;
            Swal.fire("success", "Data Added Successfully", "success");

            // this.f.Godownswarehsetype.setValue(editid);
          }
          else {
            Swal.fire("info", "This Master IsAlready Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
            this.addWarehouseModal.hide();

          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();
          this.showloader = false;
        }
      },
        error => console.log(error));
      this.showloader = false;
    }


    if (this.Title == "Contract") {
      this.showloader = true;
      req.INPUT_01 = "CONTRACT_TYPE";
      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.INPUT_04 = this.logUserrole;
      req.USER_NAME = this.Username;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.strg = 0;
            this.GetStoragetypeslist();
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.WarehouseRegioneditform.reset();
            this.addWarehouseModal.hide();
            Swal.fire("success", "Data Added Successfully", "success");
            this.showloader = false;
          }
          else {
            Swal.fire("info", "This Master IsAlready Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.WarehouseRegioneditform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();
          this.showloader = false;
        }
      },
        error => console.log(error));

    }
    if (this.Title == "Quantity") {
      this.showloader = true;
      req.INPUT_01 = "QUANTITY_TYPE";
      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.INPUT_04 = this.logUserrole;
      req.USER_NAME = this.Username;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.Qtc = 0;
            this.GetQuantitylist();
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.WarehouseRegioneditform.reset();
            this.addWarehouseModal.hide();
            Swal.fire("success", "Data Added Successfully", "success");
            this.showloader = false;
          }
          else {
            Swal.fire("info", "This Master Is Already Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.WarehouseRegioneditform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();
          this.showloader = false;
        }
      },
        error => console.log(error));

    }



    if (this.Title == "Commodity Variety") {
      var ccm = this.Warehouseaddform.controls.commddlvar.value;
      var ccmg = this.Warehouseaddform.controls.commgrpddl.value;
      if (ccm == null || ccm == undefined || ccm == "") {
        this.commdivdivvalidationvar = true;
        this.showloader = false;
        return false;
      }
      if (ccmg == null || ccmg == undefined || ccmg == "") {
        this.commdgrpivdivvalidation = true;
        this.commdivdivvalidationvar = false;
        this.showloader = false;
        return false;
      }

      for (var i = 0; i < this.commoditylistypes.length; i++) {
        if (this.Warehouseaddform.controls.commddlvar.value == this.commoditylistypes[i].iteM_ID) {
          this.COMMODITYNAME = [];
          var commoditynamebyid = this.commoditylistypes[i].iteM_NAME;
          this.COMMODITYNAME.push(commoditynamebyid);
        }
        else {


        }

      }
      for (var i = 0; i < this.commoditygrparry.length; i++) {
        if (this.Warehouseaddform.controls.commgrpddl.value == this.commoditygrparry[i].commoditY_CODE) {
          this.commoditygrpname = [];
          var commoditygrpnamebyid = this.commoditygrparry[i].commodity;
          this.commoditygrpname.push(commoditygrpnamebyid);
        }

      }


      this.showloader = true;
      req.INPUT_01 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_02 = this.Warehouseaddform.controls.commgrpddl.value;
      req.INPUT_03 = this.commoditygrpname.toString();
      req.INPUT_04 = this.COMMODITYNAME.toString();
      req.INPUT_05 = this.Warehouseaddform.controls.commddlvar.value;
      req.INPUT_06 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.INPUT_07 = this.logUserrole;
      req.USER_NAME = this.Username;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "SavecommodityVarietyMaster").subscribe(data => {
        this.WHaddarray = data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.var = 0;
            this.GetVarietylist();
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.WarehouseRegioneditform.reset();
            this.addWarehouseModal.hide();
            Swal.fire("success", "Data Added Successfully", "success");
            this.showloader = false;
          }
          else {
            Swal.fire("info", "This Master Is Already Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.WarehouseRegioneditform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();
          this.showloader = false;
        }
      },
        error => console.log(error));

    }


    if (this.Title == "Farmer") {
      this.showloader = true;
      req.INPUT_01 = "FARMER_TYPE";
      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.INPUT_04 = this.logUserrole;
      req.USER_NAME = this.Username;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.far = 0;
            this.GetFarmerslist();
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.WarehouseRegioneditform.reset();
            this.addWarehouseModal.hide();
            Swal.fire("success", "Data Added Successfully", "success");
            this.showloader = false;
          }
          else {
            Swal.fire("info", "This Master Is Already Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.WarehouseRegioneditform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();
          this.showloader = false;
        }
      },
        error => console.log(error));

    }

    if (this.Title == "Chemical") {
      if (!this.Warehouseaddform.controls.MeasuredInA.value) {
        Swal.fire("info", "Please Select Measured In", "info"); return;
      }
      else {
        if (this.Warehouseaddform.controls.MeasuredInA.value == "1") {
          req.INPUT_07 = "Kilo Grams";
        }
        else if (this.Warehouseaddform.controls.MeasuredInA.value == "0") {
          req.INPUT_07 = "Liters";
        }
      }
      this.showloader = true;
      req.INPUT_01 = "CHEMICALS";
      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.INPUT_04 = this.logUserrole;
      req.USER_NAME = this.Username;

      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.che = 0;
            this.GetChemicalslist();
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.WarehouseRegioneditform.reset();
            this.addWarehouseModal.hide();
            Swal.fire("success", "Data Added Successfully", "success");
            this.showloader = false;
          }
          else {
            Swal.fire("info", "This Master Is Already Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.WarehouseRegioneditform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();
          this.showloader = false;
        }
      },
        error => console.log(error));

    }

    if (this.Title == "Imprest Payment") {
      this.showloader = true;
      req.INPUT_01 = "IMPREST_PAYMENT";
      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.INPUT_04 = this.logUserrole;
      req.USER_NAME = this.Username;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.imp = 0;
            this.GetImprestlist();
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.WarehouseRegioneditform.reset();
            this.addWarehouseModal.hide();
            Swal.fire("success", "Data Added Successfully", "success");
            this.showloader = false;
          }
          else {
            Swal.fire("info", "This Master Is Already Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.WarehouseRegioneditform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();
          this.showloader = false;
        }
      },
        error => console.log(error));

    }

    if (this.Title == "Insurance Company") {
      this.showloader = true;
      req.INPUT_01 = "INSURANCE_COMPANY";
      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;
      req.INPUT_04 = this.logUserrole;
      req.USER_NAME = this.Username;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.ins = 0;
            this.GetInsurancelist();
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.WarehouseRegioneditform.reset();
            this.addWarehouseModal.hide();
            Swal.fire("success", "Data Added Successfully", "success");
            this.showloader = false;
          }
          else {
            Swal.fire("info", "This Master Is Already Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.WarehouseRegioneditform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();
          this.showloader = false;
        }
      },
        error => console.log(error));

    }


    if (this.Title == "GST Master") {
      this.showloader = true;
      req.INPUT_01 = "INV_GST_PERCENTAGE";
      req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
      req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;

      req.INPUT_08 = this.Warehouseaddform.controls.gstper.value;
      req.INPUT_04 = this.logUserrole;
      req.USER_NAME = this.Username;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "employeemasterreg").subscribe(data => {
        this.WHaddarray = data.result;
        if (this.WHaddarray.StatusCode == "100") {

          if (this.WHaddarray.Details[0].rtN_ID == "1") {
            this.gst = 0;
            this.GetGSTlist();
            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.WarehouseRegioneditform.reset();
            this.addWarehouseModal.hide();
            Swal.fire("success", "Data Added Successfully", "success");
            this.showloader = false;
          }
          else {
            Swal.fire("info", "This Master Is Already Registered", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.WarehouseRegioneditform.reset();
            this.addWarehouseModal.hide();
            this.showloader = false;
          }
        }

        else {
          Swal.fire("info", this.WHaddarray.StatusMessage, "info");
          this.addWarehouseModal.hide();
          this.showloader = false;
        }
      },
        error => console.log(error));

    }

    // if (this.Title == "Storage Status Master") {
    //   this.showloader = true;
    //   req.INPUT_01 = "INV_SS_PERCENTAGE";
    //   req.INPUT_02 = this.Warehouseaddform.controls.Warehouseaddtype.value;
    //   req.INPUT_03 = this.Warehouseaddform.controls.Warehouseaddremarks.value;

    //   req.INPUT_08 = this.Warehouseaddform.controls.gstper.value;
    //   req.INPUT_04 = this.logUserrole;
    //   req.USER_NAME = this.Username;
    //   req.CALL_SOURCE = "Web";
    //   this.service.postData(req, "employeemasterreg").subscribe(data => {
    //     this.WHaddarray = data.result;
    //     if (this.WHaddarray.StatusCode == "100") {

    //       if (this.WHaddarray.Details[0].rtN_ID == "1") {
    //         this.gst = 0;
    //         this.GetGSTlist();
    //         this.WarehouseEDITform.reset();
    //         this.Warehouseaddform.reset();
    //         this.WarehouseRegioneditform.reset();
    //         this.addWarehouseModal.hide();
    //         Swal.fire("success", "Data Added Successfully", "success");
    //         this.showloader = false;
    //       }
    //       else {
    //         Swal.fire("info", "This Master Is Already Registered", "info");
    //         this.Warehouseaddform.reset();
    //         this.WarehouseEDITform.reset();
    //         this.WarehouseRegioneditform.reset();
    //         this.addWarehouseModal.hide();
    //         this.showloader = false;
    //       }
    //     }

    //     else {
    //       Swal.fire("info", this.WHaddarray.StatusMessage, "info");
    //       this.addWarehouseModal.hide();
    //       this.showloader = false;
    //     }
    //   },
    //     error => console.log(error));

    // }

  }




  WarehouseEDITclick() {
    this.showloader = true;

    const req = new InputRequest();

    this.EDITsubmitted = true;


    if (this.WarehouseEDITform.invalid) {
      this.showloader = false;
      return;

    }
    if (this.Title == "Region") {
      req.INPUT_01 = "REGIONAL";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.re = 0;
            this.getregionlist();

            this.WarehouseEDITform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");



        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
    }


    if (this.Title == "Warehouse") {

      req.INPUT_01 = "WH_TYPE";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.Wr = 0;
            this.getwarehouselist();

            this.WarehouseEDITform.reset();

            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");



        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
    }

    if (this.Title == "shed") {

      req.INPUT_01 = "SH_TYPE";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.shc = 0;
            this.Getshedslist();

            this.WarehouseEDITform.reset();

            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");
          this.showloader = false;


        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;
    }

    if (this.Title == "Gate") {

      req.INPUT_01 = "GATE_TYPE";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.gt = 0;
            this.Getgatenolist();

            this.WarehouseEDITform.reset();

            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");
          this.showloader = false;


        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;
    }

    if (this.Title == "Mode Of Transport") {

      req.INPUT_01 = "TRANSPORT_TYPE";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.trns = 0;
            this.GetModeoftransportlist();

            this.WarehouseEDITform.reset();

            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");
          this.showloader = false;


        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;
    }

    if (this.Title == "Godown") {

      req.INPUT_01 = "GODOWN_TYPE";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.GOD = 0;
            this.GetGodownlist();

            this.WarehouseEDITform.reset();

            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");
          this.showloader = false;


        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;
    }

    if (this.Title == "Compartment") {

      req.INPUT_01 = "COMPARTMENT_TYPE";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.comp = 0;
            this.Getcompartmentlist();

            this.WarehouseEDITform.reset();

            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");
          this.showloader = false;


        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;
    }
    if (this.Title == "Stack") {

      req.INPUT_01 = "STACK_TYPE";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.sta = 0;
            this.getstacklist();

            this.WarehouseEDITform.reset();

            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");
          this.showloader = false;


        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;
    }
    if (this.Title == "Packing") {

      req.INPUT_01 = "PACK_TYPE";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.pt = 0;
            this.Getpatchlist();

            this.WarehouseEDITform.reset();

            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");
          this.showloader = false;


        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;
    }
    if (this.Title == "Stackno") {

      req.INPUT_01 = "STACKNO_TYPE";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.stkno = 0;
            this.Getstacknolist();

            this.WarehouseEDITform.reset();

            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");
          this.showloader = false;


        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;
    }
    if (this.Title == "Truck") {

      req.INPUT_01 = "TRUCK_TYPE";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.trk = 0;
            this.Gettrucktypelist();

            this.WarehouseEDITform.reset();

            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");

          this.showloader = false;

        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;
    }
    if (this.Title == "Grade") {

      req.INPUT_01 = "GRADE_TYPE";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.GRD = 0;
            this.GetGradeslist();

            this.WarehouseEDITform.reset();

            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");

          this.showloader = false;

        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;
    }
    if (this.Title == "Category") {

      req.INPUT_01 = "PCATEGORY_TYPE";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.pctg = 0;
            this.GetpCategorylist();

            this.WarehouseEDITform.reset();

            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");

          this.showloader = false;


        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;
    }
    if (this.Title == "Commodity") {

      req.INPUT_01 = "STORAGE_TYPE";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.comd = 0;
            this.GetCommoditieslist();

            this.WarehouseEDITform.reset();

            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");

          this.showloader = false;


        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;
    }

    if (this.Title == "Contract") {

      req.INPUT_01 = "CONTRACT_TYPE";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.strg = 0;
            this.GetStoragetypeslist();
            this.WarehouseEDITform.reset();
            this.WarehouseRegioneditform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            this.showloader = false;

            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            this.WarehouseRegioneditform.reset();
            this.showloader = false;

          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");

          this.showloader = false;


        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;

    }

    if (this.Title == "Quantity") {

      req.INPUT_01 = "QUANTITY_TYPE";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.Qtc = 0;
            this.GetQuantitylist();
            this.WarehouseEDITform.reset();
            this.WarehouseRegioneditform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            this.showloader = false;

            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            this.WarehouseRegioneditform.reset();
            this.showloader = false;

          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");
          this.showloader = false;



        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;

    }


    if (this.Title == "Farmer") {

      req.INPUT_01 = "FARMER_TYPE";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.far = 0;
            this.GetFarmerslist();
            this.WarehouseEDITform.reset();
            this.WarehouseRegioneditform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            this.showloader = false;

            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            this.WarehouseRegioneditform.reset();
            this.showloader = false;

          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");
          this.showloader = false;



        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;

    }

    if (this.Title == "Commodity Variety") {

      req.INPUT_01 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_02 = this.WarehouseEDITform.controls.commEDITddlvar.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.commgrpEDITddl.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_05 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_06 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateCommodityVariety").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.var = 0;
            this.GetVarietylist();
            this.WarehouseEDITform.reset();
            this.WarehouseRegioneditform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            Swal.fire("success", "Data Updated Successfully", "success");

            this.showloader = false;
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            this.WarehouseRegioneditform.reset();

            this.showloader = false;
          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");
          this.showloader = false;


        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;

    }

    if (this.Title == "Chemical") {
      if (!this.WarehouseEDITform.controls.MeasuredIn.value) {
        Swal.fire("info", "Please Select Measured In", "info"); return;
      }
      else {
        if (this.WarehouseEDITform.controls.MeasuredIn.value == "1") {
          req.INPUT_07 = "Kilo Grams";
        }
        else if (this.WarehouseEDITform.controls.MeasuredIn.value == "0") {
          req.INPUT_07 = "Liters";
        }
      }

      req.INPUT_01 = "CHEMICALS";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;

      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.che = 0;
            this.GetChemicalslist();
            this.WarehouseEDITform.reset();
            this.WarehouseRegioneditform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            this.showloader = false;

            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            this.WarehouseRegioneditform.reset();
            this.showloader = false;

          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");
          this.showloader = false;



        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;

    }

    if (this.Title == "Imprest Payment") {

      req.INPUT_01 = "IMPREST_PAYMENT";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.imp = 0;
            this.GetImprestlist();
            this.WarehouseEDITform.reset();
            this.WarehouseRegioneditform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            this.showloader = false;

            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            this.WarehouseRegioneditform.reset();
            this.showloader = false;

          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");
          this.showloader = false;



        }
        // this.f.editemptype.setValue(editname);
      },
        error => console.log(error));
      this.showloader = false;

    }


    if (this.Title == "Insurance Company") {
      this.showloader = true;
      req.INPUT_01 = "INSURANCE_COMPANY";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;
      req.USER_NAME = this.Username;
      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.WHaddarray = data.result;
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.ins = 0;
            this.GetInsurancelist();
            this.WarehouseEDITform.reset();
            this.WarehouseRegioneditform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            this.showloader = false;

            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            this.WarehouseRegioneditform.reset();
            this.showloader = false;

          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");
          this.showloader = false;



        }
      },
        error => console.log(error));

    }


    if (this.Title == "GST Master") {
      this.showloader = true;
      req.INPUT_01 = "INV_GST_PERCENTAGE";
      req.INPUT_02 = this.WarehouseEDITform.controls.WarehouseEDITId.value;
      req.INPUT_03 = this.WarehouseEDITform.controls.WHactive.value;
      req.INPUT_04 = this.WarehouseEDITform.controls.WarehouseEDITremarks.value;

      req.INPUT_08 = this.WarehouseEDITform.controls.gstper.value;


      req.INPUT_05 = this.logUserrole;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
        this.WHaddarray = data.result;
        this.wheditarray = data.result;
        if (this.wheditarray.StatusCode == "100") {
          if (this.wheditarray.Details[0].rtN_ID == "1") {
            this.gst = 0;
            this.GetGSTlist();
            this.WarehouseEDITform.reset();
            this.WarehouseRegioneditform.reset();
            this.Warehouseaddform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            this.showloader = false;

            Swal.fire("success", "Data Updated Successfully", "success");
          }
          else {
            Swal.fire("info", "Data Updation Failed", "info");
            this.Warehouseaddform.reset();
            this.WarehouseEDITform.reset();
            this.addWarehouseModal.hide();
            this.editWarehouseModal.hide();
            this.WarehouseRegioneditform.reset();
            this.showloader = false;

          }
          // this.f.Godownswarehsetype.setValue(editid);
        }

        else {
          Swal.fire("info", this.wheditarray.StatusMessage, "info");
          this.showloader = false;



        }
      },
        error => console.log(error));

    }



  }

  warehouseregionclick() {


    this.showloader = true;

    const req = new InputRequest();
    this.regionsubmitted = true;
    if (this.WarehouseRegioneditform.invalid) {
      this.showloader = false;
      return;

    }
    req.INPUT_01 = this.WarehouseEDITform.controls.WarehouseEDITId.value;;
    req.INPUT_02 = this.seldselarr.toString();
    req.INPUT_03 = this.WarehouseRegioneditform.controls.newregddl.value;
    req.INPUT_04 = this.WarehouseRegioneditform.controls.WarehouseregionEDITremarks.value;
    req.INPUT_05 = this.logUserrole;
    req.USER_NAME = this.Username;
    req.CALL_SOURCE = "Web";
    this.service.postData(req, "updateEmpmasterregs").subscribe(data => {
      this.regaarray = data.result;
      // this.empaddarray=data.result;
      if (this.regaarray.StatusCode == "100") {

        if (this.regaarray.Details[0].rtN_ID == "1") {

          this.Warehouseaddform.reset();

          this.regiondistmodal.hide();
          this.regionaldistricts(req.INPUT_01);

          this.seldselarr = [];

          this.showloader = false;
          Swal.fire("success", "Data updated Successfully", "success");
          // this.f.Godownswarehsetype.setValue(editid);
        }
        else {
          Swal.fire("info", this.regaarray.StatusMessage, "info");
          this.Warehouseaddform.reset();

          //  this.addWarehouseModal.hide();
          this.showloader = false;
          this.regiondistmodal.hide();

        }
      }

      else {
        Swal.fire("info", this.regaarray.StatusMessage, "info");
        this.regiondistmodal.hide();
        this.showloader = false;

      }
    },
      error => console.log(error));
  }




  AddWeighbridgetype() {

    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset();
    this.QPEDITsubmitted = false;
    this.QPsubmitted = false;
    this.weighbridgeadd = false;
    this.WeighbridgeAddForm.reset();
    this.WeighbridgeEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.addWeighbridgeModal.show();
    this.WeighbridgeAddForm.controls.MaintenancePeriod.setValue('');
  }



  WeighBridgeEdit(weid, wename, westdate, weenddate, weiperiod, weivalue, weiact) {

    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset();
    this.QPEDITsubmitted = false;
    this.QPsubmitted = false;
    this.weighbridgeadd = false;
    this.WeighbridgeEDITForm.controls.Weighbridgecmpid.setValue(weid);
    this.WeighbridgeEDITForm.controls.WeighbridgeCompanyname.setValue(wename);
    this.WeighbridgeEDITForm.controls.MaintenanceStartDate.setValue(westdate);
    this.WeighbridgeEDITForm.controls.MaintenanceEndDate.setValue(weenddate);
    this.WeighbridgeEDITForm.controls.MaintenancePeriod.setValue(weiperiod);
    this.WeighbridgeEDITForm.controls.MaintenanceValue.setValue(weivalue);

    this.WeighbridgeEDITForm.controls.weighbridgeactive.setValue(weiact.toString());
    this.editWeighbridgeModal.show();
  }
  Deeoddclick() {
    this.showloader = true;
    const req = new InputRequest();
    this.DEEsubmitted = true;

    if (this.dee.acclength.value != this.dee.regaccno.value.length) {
      Swal.fire('info', "please enter valid Account no", 'info');
      this.showloader = false;
      return false;
    }


    if (this.dee.regaccno.value.length != this.dee.regconaccno.value.length) {
      Swal.fire('info', "Acc no And Confirm Acc no is not Matched", 'info');
      this.showloader = false;
      return false;
    }

    if (this.Deeaddform.invalid) {
      this.showloader = false;
      return;
    }

    // if(this.Deeaddform.controls.Region_Type.value==""||this.Deeaddform.controls.Region_Type.value==null||this.Deeaddform.controls.Region_Type.value==undefined){
    //   Swal.fire("info","please Select Region Name","info");
    //   return;
    // }

    //  if(this.Deeaddform.controls.regbakholname.value==""||this.Deeaddform.controls.regbakholname.value==null||this.Deeaddform.controls.regbakholname.value==undefined){
    //    Swal.fire("info","please enter Bankholder Name","info");
    //    return;
    //  }
    //  if(this.Deeaddform.controls.regaccno.value==""||this.Deeaddform.controls.regaccno.value==null||this.Deeaddform.controls.regaccno.value==undefined){
    //   Swal.fire("info","please enter Account Number","info");
    //   return;
    // }if(this.Deeaddform.controls.IFSC.value==""||this.Deeaddform.controls.IFSC.value==null||this.Deeaddform.controls.IFSC.value==undefined){
    //   Swal.fire("info","please enter Ifsccode","info");
    //   return;
    // }if(this.Deeaddform.controls.Bankname.value==""||this.Deeaddform.controls.Bankname.value==null||this.Deeaddform.controls.Bankname.value==undefined){
    //   Swal.fire("info","please enter BankName","info");
    //   return;
    // }if(this.Deeaddform.controls.Branchname.value==""||this.Deeaddform.controls.Branchname.value==null||this.Deeaddform.controls.Branchname.value==undefined){
    //   Swal.fire("info","please enter BranchName","info");
    //   return;
    // }
    // if(this.Deeaddform.controls.Lat.value==""||this.Deeaddform.controls.Lat.value==null||this.Deeaddform.controls.Lat.value==undefined){
    //   Swal.fire("info","please enter BranchName","info");
    //   return;
    // }
    // if(this.Deeaddform.controls.Longitude.value==""||this.Deeaddform.controls.Longitude.value==null||this.Deeaddform.controls.Longitude.value==undefined){
    //   Swal.fire("info","please enter BranchName","info");
    //   return;
    // }


    if (this.type == "DEEO") {
      req.INPUT_15 = "DEEO";

    }
    if (this.type == "REGION") {
      req.INPUT_15 = "REGIONAL";

    }

    if (this.Deeaddform.controls.PEArea.value == 'R' && !this.Deeaddform.controls.PEVillage.value) {
      Swal.fire('warning', "Please Select Village", 'warning');
      return false;
    }

    req.INPUT_01 = this.Deeaddform.controls.DEEOtype.value;
    req.INPUT_02 = this.Deeaddform.controls.impamount.value;
    req.INPUT_03 = this.datef.format(this.Deeaddform.controls.imprestdate.value);
    req.INPUT_04 = this.Deeaddform.controls.PEDistrict.value;
    req.INPUT_05 = this.Deeaddform.controls.PEArea.value;
    req.INPUT_06 = this.Deeaddform.controls.PEMandal.value;
    req.INPUT_07 = this.Deeaddform.controls.PEVillage.value;
    req.INPUT_08 = this.Deeaddform.controls.PEHNO.value;
    req.INPUT_09 = this.Deeaddform.controls.PEStrName.value;
    req.INPUT_10 = this.Deeaddform.controls.PELandmark.value;
    req.INPUT_11 = this.Deeaddform.controls.PEPincode.value;
    req.INPUT_13 = this.Deeaddform.controls.DEEEOremarks.value;
    req.INPUT_14 = this.logUserrole;
    req.INPUT_16 = this.Deeaddform.controls.regbakholname.value;
    req.INPUT_17 = this.Deeaddform.controls.regaccno.value;
    req.INPUT_18 = this.Deeaddform.controls.IFSC.value;
    req.INPUT_19 = this.Deeaddform.controls.Bankname.value;
    req.INPUT_20 = this.Deeaddform.controls.Branchname.value;
    req.INPUT_21 = this.Deeaddform.controls.Lat.value;
    req.INPUT_22 = this.Deeaddform.controls.Longitude.value;
    req.INPUT_23 = this.Deeaddform.controls.Region_Type.value;
    req.USER_NAME = this.Username;
    req.CALL_SOURCE = "Web";
    this.service.postData(req, "SaveImprestmaster").subscribe(data => {
      this.WHaddarray = data.result;
      if (this.WHaddarray.StatusCode == "100") {

        if (this.WHaddarray.Details[0].rtN_ID == "1") {


          this.WarehouseEDITform.reset();
          this.Warehouseaddform.reset();
          this.addDEEOModal.hide();

          if (this.type == "REGION") {
            this.re = 0;
            this.getregionlist();
            this.showloader = false;
          }

          if (this.type == "DEEO") {
            this.imp = 0;
            this.GetDEEOlist();
            this.showloader = false;
          }

          this.QualityParameterEDITForm.reset();
          this.Deeaddform.reset();
          this.QualityParameterAddForm.reset();
          this.commodityvardiv = false;
          this.commdivdivvalidationvar = false;
          this.showloader = false;
          Swal.fire("success", "Data Added Successfully", "success");

        }
        else {
          Swal.fire("info", "This Master Is Already Registered", "info");

          this.Deeaddform.reset();
          this.addDEEOModal.hide();

          this.showloader = false;

        }
      }

      else {
        Swal.fire("info", this.WHaddarray.StatusMessage, "info");
        this.addDEEOModal.hide();
        this.showloader = false;

      }
    },
      error => console.log(error));
  }
  QualityParameteraddclick() {

    this.showloader = true;
    const req = new InputRequest();
    this.QPsubmitted = true;
    if (this.QualityParameterAddForm.invalid) {
      this.showloader = false;
      return;
    }
    for (var i = 0; i < this.Gradetypes.length; i++) {
      if (this.QualityParameterAddForm.controls.QPGradeddl.value == this.Gradetypes[i].iteM_ID) {
        this.commoditygradename = [];
        var commoditygradenamebyid = this.Gradetypes[i].iteM_NAME;
        this.commoditygradename.push(commoditygradenamebyid);
      }


    }

    for (var i = 0; i < this.commoditylistypes.length; i++) {
      if (this.QualityParameterAddForm.controls.QPcommddlQ.value == this.commoditylistypes[i].iteM_ID) {
        this.QPCOMMODITYNAME = [];

        this.QPCOMMODITYNAME.push(this.commoditylistypes[i].iteM_NAME);
      }
      else {


      }

    }

    for (var i = 0; i < this.QPcommodityVarietyarry.length; i++) {
      if (this.QualityParameterAddForm.controls.QPcommvarddl.value == this.QPcommodityVarietyarry[i].varietY_ID) {
        this.commodityVARTname = [];
        var commodityVARTnamebyid = this.QPcommodityVarietyarry[i].varietY_NAME;
        this.commodityVARTname.push(commodityVARTnamebyid);
      }

    }

    for (var i = 0; i < this.QPcommoditygrparry.length; i++) {
      if (this.QualityParameterAddForm.controls.QPcommgrpddl.value == this.QPcommoditygrparry[i].commoditY_CODE) {
        this.QPCOMMODITYgrpNAME = [];
        var QPcommodityGrpnamebyid = this.QPcommoditygrparry[i].commodity;
        this.QPCOMMODITYgrpNAME.push(QPcommodityGrpnamebyid);
      }
    }
    req.INPUT_01 = this.QualityParameterAddForm.controls.QPGradeddl.value;
    req.INPUT_02 = this.commoditygradename.toString();

    req.INPUT_03 = this.QualityParameterAddForm.controls.QPcommvarddl.value;
    req.INPUT_04 = this.commodityVARTname.toString();

    req.INPUT_05 = this.QualityParameterAddForm.controls.QPcommgrpddl.value;
    req.INPUT_06 = this.QPCOMMODITYgrpNAME.toString();

    req.INPUT_07 = this.QPCOMMODITYNAME.toString();
    req.INPUT_08 = this.QualityParameterAddForm.controls.QPcommddlQ.value;
    req.INPUT_09 = this.QualityParameterAddForm.controls.QPRemarks.value;


    req.INPUT_10 = this.logUserrole;
    req.INPUT_11 = this.QualityParameterAddForm.controls.QpName.value;

    req.INPUT_12 = this.QualityParameterAddForm.controls.QPDescription.value;
    req.INPUT_13 = this.QualityParameterAddForm.controls.QPValue.value;

    req.INPUT_14 = this.QualityParameterAddForm.controls.QPPercentage.value;


    req.INPUT_15 = this.QualityParameterAddForm.controls.QPCharacterstics.value;

    req.USER_NAME = this.Username;

    req.CALL_SOURCE = "Web";
    this.service.postData(req, "SaveQualityParameter").subscribe(data => {
      this.WHaddarray = data.result;
      if (this.WHaddarray.StatusCode == "100") {

        if (this.WHaddarray.Details[0].rtN_ID == "1") {
          this.qualprt = 0;
          this.WarehouseEDITform.reset();
          this.Warehouseaddform.reset();
          this.addQualityparameterModal.hide();
          //this.QualityParameterAddForm.reset();
          this.Getqualityparameters();
          this.QualityParameterEDITForm.reset();
          this.QualityParameterAddForm.reset();
          this.commodityvardiv = false;
          this.commdivdivvalidationvar = false;
          this.showloader = false;
          Swal.fire("success", "Data Added Successfully", "success");

          // this.f.Godownswarehsetype.setValue(editid);
        }
        else {
          Swal.fire("info", "This Master IsAlready Registered", "info");

          this.Warehouseaddform.reset();
          this.WarehouseEDITform.reset();
          this.QualityParameterEDITForm.reset();
          this.QualityParameterAddForm.reset();
          this.addQualityparameterModal.hide();

          this.showloader = false;

        }
      }

      else {
        Swal.fire("info", this.WHaddarray.StatusMessage, "info");
        this.QualityParameterEDITForm.reset();
        this.QualityParameterAddForm.reset();
        this.addQualityparameterModal.hide();

        this.showloader = false;

      }
    },
      error => console.log(error));

  }


  QualityparameterEDITclick() {

    this.showloader = true;

    const req = new InputRequest();

    this.QPEDITsubmitted = true;


    if (this.QualityParameterEDITForm.invalid) {
      this.showloader = false;
      return;

    }
    req.INPUT_01 = this.vartie.toString();
    req.INPUT_02 = this.cmoigrp.toString();
    req.INPUT_03 = this.grds.toString();
    req.INPUT_04 = this.cmdst.toString();
    req.INPUT_08 = this.qid.toString();
    req.INPUT_05 = this.QualityParameterEDITForm.controls.QPactive.value;
    req.INPUT_06 = this.QualityParameterEDITForm.controls.QPEDITremarks.value;
    req.USER_NAME = this.Username;
    req.INPUT_07 = this.logUserrole;
    req.CALL_SOURCE = "Web";
    this.service.postData(req, "updateQualityParameter").subscribe(data => {
      this.wheditarray = data.result;
      if (this.wheditarray.StatusCode == "100") {
        if (this.wheditarray.Details[0].rtN_ID == "1") {
          this.qualprt = 0;
          this.Getqualityparameters();
          this.QualityParameterEDITForm.reset();
          this.QualityParameterAddForm.reset();
          this.WarehouseEDITform.reset();
          this.Warehouseaddform.reset();
          this.editQualityparameterModal.hide();
          this.editWarehouseModal.hide();
          this.showloader = false;
          Swal.fire("success", "Data Updated Successfully", "success");
        }
        else {
          Swal.fire("info", "Data Updation Failed", "info");
          this.Warehouseaddform.reset();
          this.WarehouseEDITform.reset();
          this.QualityParameterEDITForm.reset();
          this.QualityParameterAddForm.reset();
          this.editQualityparameterModal.hide();
          this.editWarehouseModal.hide();
          this.showloader = false;
        }
        // this.f.Godownswarehsetype.setValue(editid);
      }

      else {
        Swal.fire("info", this.wheditarray.StatusMessage, "info");
        this.showloader = false;
        this.editQualityparameterModal.hide();

      }
      // this.f.editemptype.setValue(editname);
    },
      error => console.log(error));
    this.showloader = false;
  }



  Weighbridgeeditclick() {

    this.WeighbridgeAddForm.reset();

    this.showloader = true;

    const req = new InputRequest();

    this.weighbridgeeditsubmit = true;


    if (this.WeighbridgeEDITForm.invalid) {
      this.showloader = false;
      return;

    }
    req.INPUT_01 = "WB_COMPANIES";;
    req.INPUT_02 = this.WeighbridgeEDITForm.controls.Weighbridgecmpid.value;
    req.INPUT_03 = this.WeighbridgeEDITForm.controls.weighbridgeeditremarks.value;
    req.INPUT_04 = this.WeighbridgeEDITForm.controls.weighbridgeactive.value;
    req.INPUT_05 = this.logUserrole;
    req.USER_NAME = this.Username;
    req.CALL_SOURCE = "Web";
    this.service.postData(req, "updateWeighbridgedetails").subscribe(data => {
      this.wheditarray = data.result;
      if (this.wheditarray.StatusCode == "100") {
        if (this.wheditarray.Details[0].rtN_ID == "1") {
          this.wb = 0;
          this.GetWeighbridgelist();
          this.QualityParameterEDITForm.reset();
          this.QualityParameterAddForm.reset();
          this.WarehouseEDITform.reset();
          this.Warehouseaddform.reset();

          this.editWeighbridgeModal.hide();
          this.showloader = false;
          Swal.fire("success", "Data Updated Successfully", "success");
        }
        else {
          Swal.fire("info", "Data Updation Failed", "info");
          this.Warehouseaddform.reset();
          this.WarehouseEDITform.reset();
          this.QualityParameterEDITForm.reset();
          this.QualityParameterAddForm.reset();

          this.editWeighbridgeModal.hide();

          this.showloader = false;
        }
        // this.f.Godownswarehsetype.setValue(editid);
      }

      else {
        Swal.fire("info", this.wheditarray.StatusMessage, "info");
        this.showloader = false;
        this.editWeighbridgeModal.hide();


      }
      // this.f.editemptype.setValue(editname);
    },
      error => console.log(error));
    this.showloader = false;

  }


  DEEOeditclick() {



    this.showloader = true;

    const req = new InputRequest();

    this.Deeoeditsubmit = true;


    if (this.DEEOEDITForm.invalid) {
      this.showloader = false;
      return;

    }

    if (this.type == "REGION") {
      req.INPUT_01 = "REGIONAL";

    }

    if (this.type == "DEEO") {
      req.INPUT_01 = "DEEO";
    }


    req.INPUT_02 = this.DEEOEDITForm.controls.id.value;
    req.INPUT_03 = this.DEEOEDITForm.controls.deeoactive.value;
    req.INPUT_04 = this.DEEOEDITForm.controls.deeoeditremarks.value;
    req.INPUT_05 = this.logUserrole;
    req.USER_NAME = this.Username;
    req.CALL_SOURCE = "Web";
    this.service.postData(req, "UpdateImprestmaster").subscribe(data => {
      this.wheditarray = data.result;
      if (this.wheditarray.StatusCode == "100") {
        if (this.wheditarray.Details[0].rtN_ID == "1") {
          if (this.type == "REGION") {
            this.re = 0;
            this.GetREGIONALlist();

          }

          if (this.type == "DEEO") {
            this.imp = 0;
            this.GetDEEOlist();
          }


          //this.QualityParameterEDITForm.reset();
          //this.QualityParameterAddForm.reset();
          this.DEEOEDITForm.reset();
          this.editDEEOSModal.hide();
          this.showloader = false;
          Swal.fire("success", "Data Updated Successfully", "success");
        }
        else {
          Swal.fire("info", "Data Updation Failed", "info");
          this.DEEOEDITForm.reset();
          this.editDEEOSModal.hide();

          this.showloader = false;
        }
        // this.f.Godownswarehsetype.setValue(editid);
      }

      else {
        Swal.fire("info", this.wheditarray.StatusMessage, "info");
        this.showloader = false;
        this.editDEEOSModal.hide();


      }
      // this.f.editemptype.setValue(editname);
    },
      error => console.log(error));
  }

  AddDEEO() {
    this.Title = "District Executive Engineer";
    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset();
    this.type = "DEEO";
    this.QPEDITsubmitted = false;
    this.QPsubmitted = false;
    this.QPcommoditygrparry = [];
    this.QPcommodityVarietyarry = [];
    this.QualityParameterAddForm.reset();
    this.addDEEOModal.show();

  }

  leng: number = 11;

  Deeaddform = this.formBuilder.group({
    Region_Type: [''],
    acclength: [''],
    DEEOtype: [''],
    imprestdate: ['', Validators.required,],
    impamount: ['', Validators.required],
    PEDistrict: [null, Validators.required],
    PEArea: [null, Validators.required],
    PEMandal: [null, Validators.required],
    PEVillage: [null],
    PEStrName: [''],
    PEHNO: [''],
    PELandmark: [''],
    PEPincode: ['', [Validators.required, Validators.minLength(6)]],
    DEEEOremarks: ['', Validators.required],
    regbakholname: [''],
    regaccno: ['', [Validators.required]],
    IFSC: [''],
    Bankname: [''],
    Branchname: [''],
    Lat: [''],
    Longitude: [''],
    regconaccno: ['']
  });


  DEEOEDITForm = this.formBuilder.group({
    DEEONME: [''],
    IMPDATE: [''],
    IMPAMOUT: [''],
    distname: [''],
    area: [''],
    mndal: [''],
    VILAGE: [''],
    DRNO: [''],
    strretnme: [''],
    Landmak: [''],
    editpin: [''],
    deeoactive: ['', Validators.required],
    deeoeditremarks: ['', Validators.required],
    accn: [''],
    bamkholname: [''],
    ifsc: [''],
    banknme: [''],
    brnchname: [''],
    Lat: [''],
    Longitude: [''],
    id: [''],
    regnme: ['']
  });



  AddQualityparametertype() {
    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset();
    this.QPEDITsubmitted = false;
    this.QPsubmitted = false;
    this.QPcommoditygrparry = [];
    this.QPcommodityVarietyarry = [];
    this.QualityParameterAddForm.reset();
    this.QualityParameterAddForm.controls.QPcommddlQ.setValue('');
    this.QualityParameterAddForm.controls.QPcommgrpddl.setValue('');
    this.QualityParameterAddForm.controls.QPcommvarddl.setValue('');
    this.QualityParameterAddForm.controls.QPGradeddl.setValue('');
    this.addQualityparameterModal.show();

  }
  hidequalityparameteraddModal() {
    this.QPsubmitted = false;
    this.QPEDITsubmitted = false;
    this.QualityParameterAddForm.reset();
    this.addQualityparameterModal.hide();
    this.editQualityparameterModal.hide();
    this.QualityParameterEDITForm.reset();
    this.QPEDITsubmitted = false;
    this.QPsubmitted = false;
  }



  hideeditWeighbridgeModal() {
    this.WeighbridgeEDITForm.reset();
    this.QPsubmitted = false;
    this.QPEDITsubmitted = false;
    this.weighbridgeadd = false;
    this.weighbridgeeditsubmit = false;
    this.editWeighbridgeModal.hide();
    this.QualityParameterEDITForm.reset();
    this.QPEDITsubmitted = false;
    this.QPsubmitted = false;
  }


  hideWeighbridgeModal() {
    this.QPsubmitted = false;
    this.QPEDITsubmitted = false;
    this.weighbridgeadd = false;
    this.weighbridgeeditsubmit = false;
    this.QualityParameterAddForm.reset();

    this.addWeighbridgeModal.hide();
    this.QualityParameterEDITForm.reset();
    this.QPEDITsubmitted = false;
    this.QPsubmitted = false;
  }






  hideeditQualityparameterModal() {

    this.QPsubmitted = false;
    this.QPEDITsubmitted = false;
    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset();
    this.addQualityparameterModal.hide();
    this.editQualityparameterModal.hide();

  }

  WHQualityparameterEdit(t1, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, t13, t14, t15) {
    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset();
    this.QPEDITsubmitted = false;
    this.QPsubmitted = false;

    this.qid = [];
    this.cmdst = [];
    this.cmoigrp = [];
    this.vartie = [];
    this.grds = [];

    this.qid.push(t11);
    this.cmdst.push(t15);
    this.cmoigrp.push(t14);
    this.vartie.push(t13);
    this.grds.push(t12);

    this.QualityParameterEDITForm.controls.QpEDITCommodity.setValue(t1);
    this.QualityParameterEDITForm.controls.QPeditGroupname.setValue(t2);
    this.QualityParameterEDITForm.controls.QPeditVariety.setValue(t3);
    this.QualityParameterEDITForm.controls.QPeditgrade.setValue(t4);
    this.QualityParameterEDITForm.controls.QPeditName.setValue(t5);
    this.QualityParameterEDITForm.controls.QPeditvalue.setValue(t6);
    this.QualityParameterEDITForm.controls.QPeditdescription.setValue(t7);
    this.QualityParameterEDITForm.controls.QPeditPercentage.setValue(t8);
    this.QualityParameterEDITForm.controls.QPeditCharacterstics.setValue(t9);
    this.QualityParameterEDITForm.controls.QPactive.setValue(t10.toString());
    this.editQualityparameterModal.show();

  }

  AddStoragetype() {

    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.Title = "Contract";
    this.submitted = false;
    this.addWarehouseModal.show();
    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset();
    this.regionadddropdown = false;;
    this.regioneditdrpdwn = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;

    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;

  }
  WHpStorageEdit(stgid, stgname, stgact) {
    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset();
    this.commdivdivvalidation = false;
    const req = new InputRequest();
    this.Title = "Contract";
    this.EDITsubmitted = false;
    req.INPUT_01 = "CONTRACT_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.f.WarehouseEDITId.setValue(stgid);
        this.f.WarehouseEDITtype.setValue(stgname);
        this.f.WHactive.setValue(stgact.toString());
        this.editWarehouseModal.show();
      }
    },
      error => console.log(error));
    this.regionadddropdown = false;;
    this.regioneditdrpdwn = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;

    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.WarehouseRegioneditform.reset();
  }


  AddVarietytype() {

    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset();
    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.Title = "Commodity Variety";
    this.submitted = false;
    this.addWarehouseModal.show();
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = true;
    this.isWarehouseType = false;
    this.commGroupdiv = true;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;

    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.Warehouseaddform.controls.commddlvar.setValue('');
    this.Warehouseaddform.controls.commgrpddl.setValue('');
    this.GetCommoditieslist();
    this.commoditygrparry = [];
  }


  WHVarietyEdit(cmdstgid, cmdgrpid, varietY_ID, varietY_NAME, cmdvaract) {

    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset();
    //this.GetCommoditieslist();
    this.WarehouseEDITform.controls.commEDITddlvar.setValue(cmdstgid);
    this.COMMODITYGROUPFUNCTION(cmdstgid);
    this.commdivdivvalidation = false;
    const req = new InputRequest();
    this.Title = "Commodity Variety";
    this.EDITsubmitted = false;
    req.TYPEID = "VARIETY_VIEW";
    this.service.postData(req, "GetVarietylist").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.commgrpEDITddl.setValue(cmdgrpid.toString());
        this.f.WarehouseEDITId.setValue(varietY_ID);
        this.f.WarehouseEDITtype.setValue(varietY_NAME);
        this.f.WHactive.setValue(cmdvaract.toString());
        this.editWarehouseModal.show();
      }
    },
      error => console.log(error));
    this.regionadddropdown = false;;
    this.regioneditdrpdwn = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.commodityvardiv = true;
    this.commdivdivvalidationvar = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.WarehouseRegioneditform.reset();
    this.commodityvardiv = false;
    this.commGroupdiv = false;

    this.commodityEDITvardiv = true;
    this.commGroupEDITdiv = true;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;

  }



  AddFarmertype() {

    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.Title = "Farmer";
    this.isWarehouseType = false;
    this.submitted = false;
    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset(); this.regionadddropdown = false;;
    this.regioneditdrpdwn = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.addWarehouseModal.show();
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;



  }


  AddQuantitytype() {

    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.Title = "Quantity";
    this.isWarehouseType = false;
    this.submitted = false;
    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset(); this.regionadddropdown = false;;
    this.regioneditdrpdwn = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.addWarehouseModal.show();
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.isWarehouseType = false;
  }

  WHFarmerEdit(FARID, FARNAME, FARACT) {


    this.commdivdivvalidation = false;
    const req = new InputRequest();
    this.Title = "Farmer";
    this.EDITsubmitted = false;
    req.INPUT_01 = "FARMER_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(FARID);
        this.f.WarehouseEDITtype.setValue(FARNAME);
        this.f.WHactive.setValue(FARACT.toString());
        this.editWarehouseModal.show();
      }
    },
      error => console.log(error));
    this.regionadddropdown = false;;
    this.regioneditdrpdwn = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.WarehouseRegioneditform.reset();
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.isWarehouseType = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
  }



  WHQuantityEdit(qtyid, qtyname, qtyact) {

    this.commdivdivvalidation = false;
    const req = new InputRequest();
    this.Title = "Quantity";
    this.EDITsubmitted = false;
    req.INPUT_01 = "QUANTITY_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(qtyid);
        this.f.WarehouseEDITtype.setValue(qtyname);
        this.f.WHactive.setValue(qtyact.toString());
        this.editWarehouseModal.show();
      }
    },
      error => console.log(error));
    this.regionadddropdown = false;;
    this.regioneditdrpdwn = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.WarehouseRegioneditform.reset();
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.isWarehouseType = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
  }


  AddCommoditygrouptpype() {

    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.Title = "CommodityGroup";
    this.submitted = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.addcommodityparameterModal.show();
    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    //    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset(); this.commdsubmited = false
    this.comdEDITsubmitted = false;
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.isWarehouseType = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.isWarehouseType = false;
    this.ddl = "commoditygroupadd";
    this.commodityGroupAddForm.controls.commddddltype.setValue('');
  }
  isChemical: boolean = false;
  AddChemical() {

    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.Title = "Chemical";
    this.isChemical = true;
    this.submitted = false;
    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset(); this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.addWarehouseModal.show();
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.isWarehouseType = false;


  }

  ChemicalEdit(CHEID, CHENAME, CHEACT) {


    this.commdivdivvalidation = false;
    const req = new InputRequest();
    this.Title = "Chemical";
    this.EDITsubmitted = false;
    req.INPUT_01 = "CHEMICALS";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(CHEID);
        this.f.WarehouseEDITtype.setValue(CHENAME);
        this.f.WHactive.setValue(CHEACT.toString());
        this.editWarehouseModal.show();
      }
    },
      error => console.log(error));
    this.regionadddropdown = false;;
    this.regioneditdrpdwn = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.WarehouseRegioneditform.reset();
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.isChemical = true;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.commdgrpivdivvalidation = false;
    this.isWarehouseType = false;
    this.commdivdivvalidationvar = false;
  }

  AddImprest() {

    this.isChemical = false;
    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.Title = "Imprest Payment";
    this.submitted = false;
    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset(); this.regionadddropdown = false;;
    this.regioneditdrpdwn = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.addWarehouseModal.show();
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.isWarehouseType = false;

  }


  AddInsurancePolicyTypeModal() {
    this.iptEdit = false;
    this.IPTypeform.reset();
    this.AddInsurancePolicyType.show();
  }

  AddInsurance() {

    this.isChemical = false;
    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.Title = "Insurance Company";
    this.submitted = false;
    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset(); this.regionadddropdown = false;;
    this.regioneditdrpdwn = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.addWarehouseModal.show();
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.isWarehouseType = false;


  }



  AddGST() {

    this.isChemical = false;
    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.Title = "GST Master";
    this.submitted = false;
    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset(); this.regionadddropdown = false;;
    this.regioneditdrpdwn = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.addWarehouseModal.show();
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.isWarehouseType = false;


  }

  ImprestEdit(IMPID, IMPNAME, IMPACT) {


    this.commdivdivvalidation = false;
    const req = new InputRequest();
    this.Title = "Imprest Payment";
    this.EDITsubmitted = false;
    req.INPUT_01 = "IMPREST_PAYMENT";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(IMPID);
        this.f.WarehouseEDITtype.setValue(IMPNAME);
        this.f.WHactive.setValue(IMPACT.toString());
        this.editWarehouseModal.show();
      }
    },
      error => console.log(error));
    this.regionadddropdown = false;;
    this.regioneditdrpdwn = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.WarehouseRegioneditform.reset();
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.isWarehouseType = false;
  }

  commoditygroupEdit(storageid, comdgrpid, comdgrpname, comdpackage, comdntwt, comdrate, comdrate1, comdrate2, comdact, startd, enddate, unqid, insurance) {
    this.Warehouseaddform.reset();
    this.WarehouseEDITform.reset();
    this.commdsubmited = false
    this.comdEDITsubmitted = false;
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset();
    this.WarehouseRegioneditform.reset();
    this.CommodityEDITForm.controls.CommodityEDITFormddl.setValue(storageid);

    this.CommodityEDITForm.controls.editCommodityGroupid.setValue(comdgrpid);
    this.CommodityEDITForm.controls.editCommodityGroupname.setValue(comdgrpname);
    this.CommodityEDITForm.controls.editPackageType.setValue(comdpackage);
    this.CommodityEDITForm.controls.editNetWeight.setValue(comdntwt);
    this.CommodityEDITForm.controls.editStandardRate.setValue(comdrate);
    this.CommodityEDITForm.controls.editHighrated1.setValue(comdrate1);
    this.CommodityEDITForm.controls.editHighrated2.setValue(comdrate2);
    this.CommodityEDITForm.controls.comdeditactive.setValue(comdact.toString());


    this.CommodityEDITForm.controls.edittransstdate.setValue(startd);
    this.CommodityEDITForm.controls.edittransenddate.setValue(enddate);

    this.CommodityEDITForm.controls.editinsuranc.setValue(insurance);
    this.CommodityEDITForm.controls.unqid.setValue(unqid);

    this.EDITsubmitted = false;

    this.editcommodityparameterModal.show();

  }

  AddCommoditytpype() {
    this.commdivdivvalidation = false;
    this.Title = "Commodity";
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset();
    this.submitted = false;
    this.addWarehouseModal.show();
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.isWarehouseType = false;
  }
  CommodityEdit(comdid, comdname, comdact) {

    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset();
    this.commdivdivvalidation = false;
    const req = new InputRequest();
    this.Title = "Commodity";
    this.EDITsubmitted = false;
    req.TYPEID = "COMMODITY_LIST";
    this.service.postData(req, "Getcommodities").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(comdid);
        this.f.WarehouseEDITtype.setValue(comdname);
        this.f.WHactive.setValue(comdact.toString());
        this.editWarehouseModal.show();

      }

    },
      error => console.log(error));
    this.regionadddropdown = false;;
    this.regioneditdrpdwn = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.isWarehouseType = false;
    this.WarehouseRegioneditform.reset();
  }

  type: any;
  AddWHRegion() {

    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset();
    this.Title = "Region";
    this.type = "REGION";
    this.commdivdiv = false;
    this.commdivdivvalidation = false;
    this.getInactivedist();
    this.addDEEOModal.show();
    this.regionadddropdown = true;
    this.regioneditdrpdwn = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.editActdctdiv = false;
    this.editRemarksdiv = false;
    this.eidtupdatebtn = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.isWarehouseType = false;
    this.isChemical = false;
  }
  WHHistory(val) {
    const req = new InputRequest();

    if (val == "regionhistory") {

      req.INPUT_01 = "REGIONAL";
      req.INPUT_02 = "MASTERS";

    }
    else if (val == "Warehousehist") {
      req.INPUT_01 = "WH_TYPE";
      req.INPUT_02 = "MASTERS";
    }
    else if (val == "Shedhistory") {
      req.INPUT_01 = "SH_TYPE";
      req.INPUT_02 = "MASTERS";
    }
    else if (val == "Gateshistory") {
      req.INPUT_01 = "GATE_TYPE";
      req.INPUT_02 = "MASTERS";
    }
    else if (val == "Transporthistory") {
      req.INPUT_01 = "TRANSPORT_TYPE";
      req.INPUT_02 = "MASTERS";
    }
    else if (val == "Godownhistory") {
      req.INPUT_01 = "GODOWN_TYPE";
      req.INPUT_02 = "MASTERS";
    }
    else if (val == "Compartmenthistory") {
      req.INPUT_01 = "COMPARTMENT_TYPE";
      req.INPUT_02 = "MASTERS";
    }
    else if (val == "Stackhistory") {
      req.INPUT_01 = "STACK_TYPE";
      req.INPUT_02 = "MASTERS";
    }
    else if (val == "Patchinghistory") {
      req.INPUT_01 = "PACK_TYPE";
      req.INPUT_02 = "MASTERS";
    }
    else if (val == "stacknohistory") {
      req.INPUT_01 = "STACKNO_TYPE";
      req.INPUT_02 = "MASTERS";
    }
    else if (val == "truckhistory") {
      req.INPUT_01 = "TRUCK_TYPE";
      req.INPUT_02 = "MASTERS";
    }
    else if (val == "Gradehistory") {
      req.INPUT_01 = "GRADE_TYPE";
      req.INPUT_02 = "MASTERS";
    }
    else if (val == "Categoryhistory") {
      req.INPUT_01 = "PCATEGORY_TYPE";
      req.INPUT_02 = "MASTERS";
    }
    else if (val == "Commodityhist") {
      req.INPUT_01 = "STORAGE_TYPE";
      req.INPUT_02 = "MASTERS";
    }

    else if (val == "Commoditygrouphist") {

      req.INPUT_01 = null;
      req.INPUT_02 = "STORAGE_CHARGES";
    }
    else if (val == "Storagehistory") {

      req.INPUT_01 = "CONTRACT_TYPE";
      req.INPUT_02 = "MASTERS";
    }
    else if (val == "Quantityhistory") {

      req.INPUT_01 = "QUANTITY_TYPE";
      req.INPUT_02 = "MASTERS";
    }


    else if (val == "Varietyhistory") {

      req.INPUT_01 = null;
      req.INPUT_02 = "VARIETY";
    }
    else if (val == "Farmerhistory") {

      req.INPUT_01 = "FARMER_TYPE";
      req.INPUT_02 = "MASTERS";
    }

    else if (val == "Qualityparamterhistory") {

      req.INPUT_01 = null;
      req.INPUT_02 = "QUALITY_PARAMETER";
    }
    else if (val == "Weighbridgehistory") {

      req.INPUT_01 = "WB_COMPANIES";
      req.INPUT_02 = "MASTERS";
    }

    else if (val == "Chemicalhistory") {

      req.INPUT_01 = "CHEMICALS";
      req.INPUT_02 = "MASTERS";
    }

    else if (val == "Impresthistory") {

      req.INPUT_01 = "IMPREST_PAYMENT";
      req.INPUT_02 = "MASTERS";
    }

    else if (val == "Deeohistory") {

      req.INPUT_01 = "DEEO_HISTORY";
      req.INPUT_02 = "MASTERS";
    }

    else if (val == "insurancehistory") {

      req.INPUT_01 = "INSURANCE_HISTORY";
      req.INPUT_02 = "MASTERS";
    }


    else {
      req.INPUT_01 = "";
      req.INPUT_02 = "";
      Swal.fire("info", "No history found", "info");
      return false;
    }

    this.showloader = true;
    this.service.postData(req, "GetMastersHistory").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.MasterHistlist = data.Details;
        this.WarehouseEDITform.reset();
        this.Warehouseaddform.reset();
        this.WarehouseRegioneditform.reset();
        this.historyWarehousemodal.show();
        this.showloader = false;

      }
      else {

        Swal.fire("info", data.StatusMessage, "info");
        this.WarehouseEDITform.reset();
        this.Warehouseaddform.reset();
        this.WarehouseRegioneditform.reset();
        this.historyWarehousemodal.hide();
        this.showloader = false;

      }
    },
      error => console.log(error));
    this.showloader = false;
  }



  hidehistoryempModal(): void {
    this.Warehouseaddform.reset();
    this.commdivdivvalidation = false;
    this.WarehouseEDITform.reset();
    this.historyWarehousemodal.hide();
  }
  WHRegionEdit(regid, regname, regact) {
    //this.selectedItems1 = [];

    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset();
    this.WarehouseRegioneditform.reset();
    this.commdivdiv = false;

    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.commeditdiv = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commdivdivvalidation = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.isChemical = false;
    this.editActdctdiv = false;
    this.editRemarksdiv = false;
    this.eidtupdatebtn = false;
    this.WarehouseRegioneditform.controls.newregddl.setValue('0');

    this.Title = "Region";
    const req = new InputRequest();
    req.INPUT_01 = "REGIONAL";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(regid);
        this.f.WarehouseEDITtype.setValue(regname);
        this.f.WHactive.setValue(regact.toString());
        this.regionaldistricts(regid);

      }

    },
      error => console.log(error));





    req.INPUT_02 = regid;
    this.service.postData(req, "GetRegionDetailsbydistcode").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        //this.regiondistricts = data.Details;
        this.selectedItems11 = [];

        //this.regdist = data.Details;
        this.reg1dist = data.Details;
        this.regionadddropdown = false;
        //     //this.selectedIregistertems.push({ disCODE: item.districT_CODE, districTNAME: item.districT_NAME_ENG })
        this.editWarehouseModal.show();
        for (var j = 0; j < this.reg1dist.length; j++) {
          var distid = parseInt(this.reg1dist[j].districT_CODE);

          this.selectedItems11.push({
            iteM_ID: distid,
            iteM_NAME: this.reg1dist[j].districT_NAME
          });
        }
        console.log(this.selectedItems11);

        this.regioneditdrpdwn = true;
        this.commdivdivvalidation = false;

      }


      else {
        this.showloader = false;
        this.regionadddropdown = false;
        this.regioneditdrpdwn = false;
        this.commdivdivvalidation = false;
        Swal.fire("info", data.StatusMessage, "info");
      }



    });


  }


  regionaldistricts(reg1id) {
    const req = new InputRequest();

    req.TYPEID = "REGIONAL_DISTRICTS";
    req.INPUT_01 = reg1id;
    this.service.postData(req, "GetRegionMasterDetails").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.regdist = data.Details;
        this.regionadddropdown = false;
        this.editWarehouseModal.show();
        this.regioneditdrpdwn = true;
        this.commdivdivvalidation = false;

      }
      else {
        this.showloader = false;
        this.commdivdivvalidation = false;
        this.regdist = [];
        //Swal.fire("info", data.StatusMessage, "info");
      }



    });


  }

  hidehistorymasterModal() {

    this.historyWarehousemodal.hide();
    this.submitted = false;
    this.EDITsubmitted = false;
    this.Warehouseaddform.reset();
    this.WarehouseEDITform.reset();
    this.WarehouseRegioneditform.reset();
    this.commdivdivvalidation = false;
  }

  hideWarehouseModal() {
    this.submitted = false;
    this.EDITsubmitted = false;
    this.Warehouseaddform.reset();
    this.WarehouseRegioneditform.reset();
    this.addWarehouseModal.hide();

    this.commdivdivvalidation = false;
  }
  hideeditWarehouseModal() {
    this.EDITsubmitted = false;
    this.Warehouseaddform.reset();
    this.WarehouseRegioneditform.reset();
    this.editWarehouseModal.hide();
    this.commdivdivvalidation = false;
  }

  hideDEEOModal() {
    this.addDEEOModal.hide();
    this.Deeaddform.reset();
    this.DEEsubmitted = false;
    this.Deeoeditsubmit = false;
  }

  hideeditDEEOModal() {
    this.editDEEOSModal.hide();
    this.DEEOEDITForm.reset();
    this.DEEsubmitted = false;
    this.Deeoeditsubmit = false;
  }




  AddWHtpype() {
    this.Title = "Warehouse";
    this.addWarehouseModal.show();
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.commdivdivvalidation = false;
    this.commdivdiv = false;
    this.WarehouseRegioneditform.reset();
    this.commeditdiv = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;

    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.isWarehouseType = true;
    this.isChemical = false;
  }

  WHTypeHistory() {
    this.Title = "Warehouse";
    this.regionadddropdown = false;
    this.historyWarehousemodal.show();
    this.regioneditdrpdwn = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commdivdiv = false;
    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.WarehouseRegioneditform.reset();
  }
  WHTypeEdit(whid, whname, whact, isrent) {

    this.Title = "Warehouse";
    const req = new InputRequest();
    req.INPUT_01 = "WH_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(whid);
        this.f.WarehouseEDITtype.setValue(whname);
        this.f.WHactive.setValue(whact.toString());
        this.f.WarehouseIsHired.setValue(isrent?.toString());
      }

    },
      error => console.log(error));
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;

    this.commdivdiv = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commeditdiv = false;
    this.commdivdivvalidation = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.isWarehouseType = true;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.editWarehouseModal.show();
    this.WarehouseRegioneditform.reset();
    this.isChemical = false;
  }



  Addshed() {

    this.Title = "Shed";
    this.addWarehouseModal.show();
    this.submitted = false;
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commdivdiv = false;
    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;

    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.WarehouseRegioneditform.reset();
    this.isWarehouseType = false;
    this.isChemical = false;
  }
  AddGateno() {

    this.Title = "Gate";
    this.addWarehouseModal.show();
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.submitted = false;
    this.commdivdivvalidation = false;
    this.commdivdiv = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commeditdiv = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;

    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.WarehouseRegioneditform.reset();
    this.isWarehouseType = false;
    this.isChemical = false;
  }

  AddWhGodown() {
    this.Title = "Godown";
    this.addWarehouseModal.show();
    this.submitted = false;
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commdivdiv = false;
    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;

    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.WarehouseRegioneditform.reset();
    this.isWarehouseType = false;
    this.isChemical = false;
  }

  WHGodownEdit(godnid, godnname, godnact) {

    this.Title = "Godown";
    const req = new InputRequest();
    req.INPUT_01 = "GODOWN_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(godnid);
        this.f.WarehouseEDITtype.setValue(godnname);
        this.f.WHactive.setValue(godnact.toString());
      }

    },
      error => console.log(error));
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;

    this.commdivdiv = false;
    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;

    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.WarehouseRegioneditform.reset();
    this.editWarehouseModal.show();
    this.isWarehouseType = false;
    this.isChemical = false;

  }


  WHShedEdit(shedid, shedname, shedact) {
    this.Title = "Shed";
    const req = new InputRequest();
    req.INPUT_01 = "SH_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(shedid);
        this.f.WarehouseEDITtype.setValue(shedname);
        this.f.WHactive.setValue(shedact.toString());
      }

    },
      error => console.log(error));
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commdivdiv = false;
    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.WarehouseRegioneditform.reset();
    this.editWarehouseModal.show();
    this.isWarehouseType = false;
  }

  WHGatenoEdit(gateid, gatename, gateact) {

    this.Title = "Gate";
    const req = new InputRequest();
    req.INPUT_01 = "GATE_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(gateid);
        this.f.WarehouseEDITtype.setValue(gatename);
        this.f.WHactive.setValue(gateact.toString());
      }

    },
      error => console.log(error));
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commdivdiv = false;
    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.WarehouseRegioneditform.reset();
    this.editWarehouseModal.show();
    this.isWarehouseType = false;

  }

  AddWhtransport() {
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.WarehouseRegioneditform.reset();
    this.commdivdiv = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commeditdiv = false;
    this.commdivdivvalidation = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.Title = "Mode Of Transport";
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.addWarehouseModal.show();
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.submitted = false;
    this.isWarehouseType = false;
  }


  WHTransportEdit(tnsid, tnsname, tnsact) {

    this.Title = "Mode Of Transport";
    const req = new InputRequest();
    req.INPUT_01 = "TRANSPORT_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(tnsid);
        this.f.WarehouseEDITtype.setValue(tnsname);
        this.f.WHactive.setValue(tnsact.toString());
      }

    },
      error => console.log(error));
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.isChemical = false;
    this.commdivdiv = false;
    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;

    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.editWarehouseModal.show();
    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.WarehouseRegioneditform.reset();
    this.isWarehouseType = false;
  }


  AddWhCompartment() {

    this.Title = "Compartment";

    this.commdivdiv = false;
    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.WarehouseRegioneditform.reset();
    this.commeditdiv = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commdivdivvalidation = false;
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.addWarehouseModal.show();
    this.submitted = false;
    this.isWarehouseType = false;
  }

  WHCompartmentEdit(cmpid, cmpname, cmpact) {

    this.Title = "Compartment";
    const req = new InputRequest();
    req.INPUT_01 = "COMPARTMENT_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(cmpid);
        this.f.WarehouseEDITtype.setValue(cmpname);
        this.f.WHactive.setValue(cmpact.toString());
      }

    },
      error => console.log(error));
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.commdivdiv = false;
    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.editWarehouseModal.show();
    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.WarehouseRegioneditform.reset();
    this.isWarehouseType = false;
  }

  AddWhStack() {


    this.Title = "Stack";
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.addWarehouseModal.show();
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.commdivdiv = false;

    this.commeditdiv = false;
    this.commdivdivvalidation = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.WarehouseRegioneditform.reset();
    this.submitted = false;
    this.isWarehouseType = false;
  }
  WHstackEdit(stkid, stkname, stkact) {

    this.Title = "Stack";
    const req = new InputRequest();
    req.INPUT_01 = "STACK_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(stkid);
        this.f.WarehouseEDITtype.setValue(stkname);
        this.f.WHactive.setValue(stkact.toString());
      }

    },
      error => console.log(error));
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.isChemical = false;
    this.commdivdiv = false;

    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.WarehouseRegioneditform.reset();
    this.commeditdiv = false;
    this.commdivdivvalidation = false;
    this.editWarehouseModal.show()
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.isWarehouseType = false;
  }
  AddWhPatching() {

    this.submitted = false;
    this.Title = "Packing";
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;

    this.commdivdiv = false;
    this.WarehouseRegioneditform.reset();
    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commeditdiv = false;
    this.commdivdivvalidation = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;

    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.addWarehouseModal.show();
    this.isWarehouseType = false;

  }

  WHPatchEdit(pchid, pchname, pchact) {

    this.Title = "Packing";
    const req = new InputRequest();
    req.INPUT_01 = "PACK_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(pchid);
        this.f.WarehouseEDITtype.setValue(pchname);
        this.f.WHactive.setValue(pchact.toString());
      }

    },
      error => console.log(error));
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;

    this.commdivdiv = false;

    this.commeditdiv = false;
    this.commdivdivvalidation = false;
    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.WarehouseRegioneditform.reset();
    this.editWarehouseModal.show();
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.isWarehouseType = false;
  }

  AddWhstackno() {
    this.Title = "Stackno";
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.WarehouseRegioneditform.reset();
    this.commdivdiv = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commeditdiv = false;
    this.commdivdivvalidation = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.addWarehouseModal.show();
    this.submitted = false;
    this.isWarehouseType = false;
  }
  WHstacknoEdit(stcknoid, stackname, stackact) {


    this.Title = "Stackno";
    const req = new InputRequest();
    req.INPUT_01 = "STACKNO_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(stcknoid);
        this.f.WarehouseEDITtype.setValue(stackname);
        this.f.WHactive.setValue(stackact.toString());
      }

    },
      error => console.log(error));
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.isChemical = false;
    this.commdivdiv = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.WarehouseRegioneditform.reset();
    this.commeditdiv = false;
    this.commdivdivvalidation = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;

    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.editWarehouseModal.show();
    this.isWarehouseType = false;
  }

  AddWhtruck() {

    this.Title = "Truck";
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.isChemical = false;
    this.commdivdiv = false;
    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.WarehouseRegioneditform.reset();
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commeditdiv = false;
    this.commdivdivvalidation = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.addWarehouseModal.show();
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;

    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.submitted = false;
    this.isWarehouseType = false;
  }
  WHtruckEdit(trkid, trkname, trkact) {


    this.Title = "Truck";
    const req = new InputRequest();
    req.INPUT_01 = "TRUCK_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(trkid);
        this.f.WarehouseEDITtype.setValue(trkname);
        this.f.WHactive.setValue(trkact.toString());
      }

    },
      error => console.log(error));
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;

    this.commdivdiv = false;
    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.WarehouseRegioneditform.reset();
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commeditdiv = false;
    this.commdivdivvalidation = false;
    this.commodityvardiv = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.commdivdivvalidationvar = false;
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.editWarehouseModal.show();
    this.isWarehouseType = false;
  }


  AddWhGrade() {

    this.Title = "Grade";
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commdivdiv = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commeditdiv = false;
    this.commdivdivvalidation = false;
    this.addWarehouseModal.show();
    this.submitted = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.WarehouseRegioneditform.reset();
    this.isWarehouseType = false;
  }

  WHGradeEdit(gradeid, gradename, gradeact) {


    this.Title = "Grade";
    const req = new InputRequest();
    req.INPUT_01 = "GRADE_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(gradeid);
        this.f.WarehouseEDITtype.setValue(gradename);
        this.f.WHactive.setValue(gradeact.toString());
      }

    },
      error => console.log(error));
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;

    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.commdivdiv = false;
    this.WarehouseRegioneditform.reset();
    this.commeditdiv = false;
    this.commdivdivvalidation = false;
    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.editWarehouseModal.show();
    this.isWarehouseType = false;
    this.isChemical = false;

  }
  AddWhpcategory() {

    this.Title = "Category";
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;
    this.addWarehouseModal.show();
    this.WarehouseRegioneditform.reset();
    this.commdivdiv = false;
    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commeditdiv = false;
    this.commdivdivvalidation = false;
    this.commodityvardiv = false;
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.submitted = false;
    this.isWarehouseType = false;
  }

  RegionEditaddress(OBJ) {

    this.Title = "REGION";
    this.type = "REGION";
    this.DEEOEDITForm.controls.regnme.setValue(OBJ.item_name.toString());
    this.DEEOEDITForm.controls.IMPDATE.setValue(OBJ.imprest_date);
    this.DEEOEDITForm.controls.IMPAMOUT.setValue(OBJ.imprest_amount);
    this.DEEOEDITForm.controls.distname.setValue(OBJ.districT_NAME);
    this.DEEOEDITForm.controls.area.setValue(OBJ.area);
    this.DEEOEDITForm.controls.mndal.setValue(OBJ.mmC_NAME);
    this.DEEOEDITForm.controls.VILAGE.setValue(OBJ.warD_VILLAGE_NAME);
    this.DEEOEDITForm.controls.DRNO.setValue(OBJ.housE_NO);
    this.DEEOEDITForm.controls.strretnme.setValue(OBJ.streeT_NAME);
    this.DEEOEDITForm.controls.Landmak.setValue(OBJ.landmark);
    this.DEEOEDITForm.controls.editpin.setValue(OBJ.pincode);
    this.DEEOEDITForm.controls.deeoactive.setValue(OBJ.iS_ACTIVE.toString());
    this.DEEOEDITForm.controls.id.setValue(OBJ.regioN_CODE);
    this.DEEOEDITForm.controls.bamkholname.setValue(OBJ.banK_HOLDER_NAME);
    this.DEEOEDITForm.controls.accn.setValue(OBJ.accounT_NO);
    this.DEEOEDITForm.controls.ifsc.setValue(OBJ.ifsC_CODE);
    this.DEEOEDITForm.controls.banknme.setValue(OBJ.banK_NAME);
    this.DEEOEDITForm.controls.brnchname.setValue(OBJ.brancH_NAME);
    this.DEEOEDITForm.controls.Lat.setValue(OBJ.latitude);
    this.DEEOEDITForm.controls.Longitude.setValue(OBJ.longitude);

    this.editDEEOSModal.show();
    this.isWarehouseType = false;

  }




  DEEOEdit(OBJ) {
    this.Title = "District Executive Engineer";
    this.type = "DEEO";
    this.DEEOEDITForm.controls.DEEONME.setValue(OBJ.item_name.toString());
    this.DEEOEDITForm.controls.IMPDATE.setValue(OBJ.imprest_date);
    this.DEEOEDITForm.controls.regnme.setValue(OBJ.region);
    this.DEEOEDITForm.controls.IMPAMOUT.setValue(OBJ.imprest_amount);
    this.DEEOEDITForm.controls.distname.setValue(OBJ.districT_NAME);
    this.DEEOEDITForm.controls.area.setValue(OBJ.area);
    this.DEEOEDITForm.controls.mndal.setValue(OBJ.mmC_NAME);
    this.DEEOEDITForm.controls.VILAGE.setValue(OBJ.warD_VILLAGE_NAME);
    this.DEEOEDITForm.controls.DRNO.setValue(OBJ.housE_NO);
    this.DEEOEDITForm.controls.strretnme.setValue(OBJ.streeT_NAME);
    this.DEEOEDITForm.controls.Landmak.setValue(OBJ.landmark);
    this.DEEOEDITForm.controls.editpin.setValue(OBJ.pincode);
    this.DEEOEDITForm.controls.deeoactive.setValue(OBJ.iS_ACTIVE.toString());
    this.DEEOEDITForm.controls.id.setValue(OBJ.iteM_ID);
    this.DEEOEDITForm.controls.bamkholname.setValue(OBJ.banK_HOLDER_NAME);
    this.DEEOEDITForm.controls.accn.setValue(OBJ.accounT_NO);
    this.DEEOEDITForm.controls.ifsc.setValue(OBJ.ifsC_CODE);
    this.DEEOEDITForm.controls.banknme.setValue(OBJ.banK_NAME);
    this.DEEOEDITForm.controls.brnchname.setValue(OBJ.brancH_NAME);
    this.DEEOEDITForm.controls.Lat.setValue(OBJ.latitude);
    this.DEEOEDITForm.controls.Longitude.setValue(OBJ.longitude);

    this.editDEEOSModal.show();
    this.isWarehouseType = false;
  }
  WHpcategoryEdit(pctgid, pctgname, pctgact) {
    this.Title = "Category";
    const req = new InputRequest();
    req.INPUT_01 = "PCATEGORY_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(pctgid);
        this.f.WarehouseEDITtype.setValue(pctgname);
        this.f.WHactive.setValue(pctgact.toString());
      }

    },
      error => console.log(error));
    this.regionadddropdown = false;
    this.regioneditdrpdwn = false;

    this.commdivdiv = false;

    this.commeditdiv = false;
    this.commdivdivvalidation = false;
    this.WarehouseEDITform.reset();
    this.Warehouseaddform.reset();
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;

    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    this.editWarehouseModal.show();
    this.WarehouseRegioneditform.reset();
    this.isWarehouseType = false;
  }


  hideeditcommodityModal() {

    this.comdEDITsubmitted = false;
    this.commdsubmited = false;
    this.Warehouseaddform.reset();
    this.addWarehouseModal.hide();
    this.WarehouseRegioneditform.reset();
    this.CommodityEDITForm.reset();
    this.commodityGroupAddForm.reset();
    this.addcommodityparameterModal.hide();
    this.editcommodityparameterModal.hide();
    this.isWarehouseType = false;
  }

  hideaddCommodityModal() {

    this.WarehouseEDITform.reset();
    this.comdEDITsubmitted = false;
    this.commdsubmited = false;
    this.Warehouseaddform.reset();
    this.addWarehouseModal.hide();
    this.WarehouseRegioneditform.reset();
    this.CommodityEDITForm.reset();
    this.commodityGroupAddForm.reset();
    this.addcommodityparameterModal.hide();
    this.isWarehouseType = false;

  }

  AddWHBANkMaster() {
    this.BankAddForm.reset();
    this.WHBaddModal.show();
  }

  get bank() {
    return this.BankAddForm.controls;
  }

  BankAddForm = this.formBuilder.group({
    AccLength: [],
    WHCACTYPE: ['', Validators.required],
    WHCCIFSC: ['', [Validators.required, Validators.pattern(this.IFSCPattern), Validators.maxLength(11)]],
    AccountHName: ['', [Validators.required, Validators.pattern(this.ALphaPattern), Validators.maxLength(100)]],
    WHCCBAnumber: ['', [Validators.required, Validators.pattern(this.NumberPattern), Validators.minLength(this.ACNOMINLEN), Validators.maxLength(this.ACNOMAXLEN)]],
    WHCCBCAnumber: ['', [Validators.required, Validators.pattern(this.NumberPattern), Validators.minLength(this.ACNOMINLEN), Validators.maxLength(this.ACNOMAXLEN)]],
    WHCLTNAME: ['', [Validators.required, Validators.pattern(this.ALphaPattern), Validators.maxLength(100)]],
    WHCLRemarks: ['', Validators.required],
    BankName: ['', Validators.required],
    WHCCBBname: ['', Validators.required],
    WHCLCRDDate: ['', Validators.required]
  }, {
    validator: MustMatch('WHCCBAnumber', 'WHCCBCAnumber')
  });
  WHBEClosemodal() {
    this.WHEBNAME = ""; this.BUniqueid = ""; this.WHEBBNAME = ""; this.BActive = ""; this.WHERemarks = "";
    this.WHBEditModal.hide();
  }

  EDITBDetails() {
    if (this.BActive == "" || this.BActive == null || this.BActive == undefined) {
      Swal.fire("info", "Please select Active or Inactive", "info"); return;
    }
    if (this.WHERemarks == "" || this.WHERemarks == null || this.WHERemarks == undefined) {
      Swal.fire("info", "Please Enter Remarks", "info"); return;
    }
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.BUniqueid;
    req.INPUT_02 = this.BActive;
    req.INPUT_03 = this.WHERemarks;
    req.USER_NAME = this.logUsercode;
    req.INPUT_04 = this.logUserrole;
    req.CALL_SOURCE = "WEB";
    this.service.postData(req, "UPDFWHBANKMasterDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.WHEBNAME = ""; this.BUniqueid = ""; this.WHEBBNAME = ""; this.BActive = ""; this.WHERemarks = "";
        this.WHBEditModal.hide();
        Swal.fire("success", d.StatusMessage, "success");
        this.LoadWHBANKDetailsLi();
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }

  SubmitAddDetails() {
    this.B_submitted = true;

    if (this.BankAddForm.invalid) {
      return false;
    }

    if (this.bank.BankName.value == "" || this.bank.BankName.value == null || this.bank.BankName.value == undefined) {
      Swal.fire("info", "Bank Name is Required", "info"); return;
    }
    if (this.bank.WHCCBBname.value == "" || this.bank.WHCCBBname.value == null || this.bank.WHCCBBname.value == undefined) {
      Swal.fire("info", "Branch Name is Required", "info"); return;
    }
    if (this.bank.AccLength.value != "" && this.bank.AccLength.value != null || this.bank.AccLength.value != undefined) {
      if (this.bank.WHCCBAnumber.value.length != this.bank.AccLength.value) {
        Swal.fire("info", "Account Number length for this" + this.bank.BankName.value + " is " + this.bank.AccLength.value + " Not Matching", "info"); return;
      }
    }
    if (this.bank.WHCCBAnumber.value !== this.bank.WHCCBCAnumber.value) {
      Swal.fire("info", "Account Number and confirm Account number Must Match.", "info"); return;
    }


    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = this.bank.BankName.value;
    req.INPUT_02 = this.bank.WHCCBBname.value;
    req.INPUT_03 = this.bank.WHCCBAnumber.value;
    req.INPUT_04 = this.bank.WHCCIFSC.value;
    req.INPUT_05 = this.bank.AccountHName.value;
    req.INPUT_06 = "1";
    req.INPUT_07 = this.bank.WHCLRemarks.value;
    req.INPUT_08 = this.logUserrole;
    req.INPUT_09 = this.bank.WHCLTNAME.value;
    req.INPUT_10 = this.logUsercode;
    req.INPUT_12 = this.bank.WHCACTYPE.value;
    req.INPUT_13 = this.datef.format(this.bank.WHCLCRDDate.value);
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = 'WEB';
    this.service.postData(req, "SaveFWHBANKMasterDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.BankAddForm.reset();
        this.WHBaddModal.hide();
        Swal.fire("success", d.StatusMessage, "success");
        this.LoadWHBANKDetailsLi();
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");

      }
    }, error => console.log(error));
  }
  WHBankDetailsLi: any = [];

  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center editClick" || params.event.target.classList.value == "fa fa-edit") {
        this.EditBankStatus(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center viewClick" || params.event.target.classList.value == "fa fa-close") {
        this.ViewBankDetails(params);
      }
    }
  }
  WHBClosemodal() {
    this.WHBaddModal.hide();
  }
  BindData(params) {
    this.WHBankDetailsLi = [];
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.WHBankDetailsLi);
  }
  LoadWHBANKDetailsLi() {
    this.showloader = true; this.WHBankDetailsLi = [];
    const req = new InputRequest();
    req.INPUT_01 = this.logUsercode;
    this.service.postData(req, "GETFWHBANKMasterDetails").subscribe(d => {
      if (d.StatusCode === 100) {
        this.showloader = false;
        this.WHBankDetailsLi = d.Details;
        this.gridApi.setRowData(this.WHBankDetailsLi);
      }
      else {
        this.showloader = false;
        Swal.fire("info", d.StatusMessage, "info");
      }
    }, error => console.log(error));
  }
  MHistWHBlist: any = [];
  LoadWHBANKhistDetailsLi() {
    this.showloader = true; this.MHistWHBlist = [];
    Swal.fire("info", "No Data Found", "info"); this.showloader = false;
    // const req = new InputRequest();  
    // req.INPUT_01 = this.logUsercode;
    // this.service.postData(req, "GETFWHBANKMasterDetails").subscribe(d => {
    //   if (d.StatusCode === 100) {
    //     this.showloader = false;
    //     this.MHistWHBlist = d.Details;
    //   }
    //   else {
    //     this.showloader = false;
    //     Swal.fire("info", d.StatusMessage, "info");
    //   }
    // }, error => console.log(error));
  }

  WHBankHistory() {
    this.LoadWHBANKhistDetailsLi();
    this.historyWHBmodal.show();
  }

  hidehistoryWHBModal() {
    this.historyWHBmodal.hide();
  }

  EditBankStatus(row) {
    // this.data1=[];
    // this.data = row.rowData;
    // this.data1.push(this.data);
    // alert(this.data1[0].accounT_HOLDER_NAME);
    // alert(this.data1[0].banK_NAME)
    // this.Subf.WHEBBNAME.setValue(data.branch_NAME);
    // this.Subf.WHEBNAME.setValue(data.bank_NAME);uniquE_ID
    this.WHEBNAME = row.data.banK_NAME;
    this.BUniqueid = row.data.uniquE_ID;
    this.WHEBBNAME = row.data.banK_BRANCH;
    this.BActive = row.data.active_Status; this.WHERemarks = "";
    //alert(this.BActive);                                                       
    this.WHBEditModal.show();
  }

  ViewBankDetails(row) {
    this.VIFSC = row.data.ifsC_CODE;
    this.VBName = row.data.banK_NAME;
    this.VBBName = row.data.banK_BRANCH;
    this.VAHName = row.data.accounT_HOLDER_NAME;
    this.VAODATE = row.data.accounT_OPENED_DATE;
    this.VLTYPE = row.data.loaN_TYPE;
    this.VATYPE = row.data.accounT_TYPE;
    this.VSTATUS = row.data.iS_ACTIVE;
    this.VBANUM = row.data.banK_ACCOUNT_NUM;
    this.WHBVModal.show();
  }
  WHBankmasterclick() {
    this.LoadWHBANKDetailsLi();

  }

  WHBVClosemodal() {
    this.VIFSC = "";
    this.VBName = "";
    this.VBBName = "";
    this.VAHName = "";
    this.VBANUM = "";
    this.VSTATUS = "";
    this.VLTYPE = "";
    this.VATYPE = "";
    this.VAODATE = "";
    this.WHBVModal.hide();
  }
  WHBGetIFSCDetails() {
    if (this.bank.WHCCIFSC.value.length == 11) {
      this.showloader = true;
      var data = { 'INPUT_01': this.bank.WHCCIFSC.value };
      this.service.postData(data, "GetIFSCCodeDetails").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          let result = data.Details[0];
          this.bank.BankName.disable();
          this.bank.WHCCBBname.disable();
          this.bank.BankName.setValue(result.banK_NAME);
          this.bank.WHCCBBname.setValue(result.branch);
          this.bank.AccLength.setValue(result.aC_LEANTH);
          this.ACNOMAXLEN = this.bank.AccLength.value;
          this.ACNOMINLEN = this.bank.AccLength.value;
        }
        else {
          this.ACNOMAXLEN = 50; this.ACNOMINLEN = 12;
          this.bank.BankName.enable();
          this.bank.WHCCBBname.enable();
          Swal.fire('warning', data.StatusMessage, 'warning');
        }
      },
        error => console.log(error));
    }

  }

  commoditytypeaddclick() {



    const req = new InputRequest();

    this.commdsubmited = true;


    if (this.commodityGroupAddForm.invalid) {
      this.showloader = false;
      return;

    }
    this.showloader = true;
    req.INPUT_01 = this.commodityGroupAddForm.controls.comdgrpnametype.value;
    req.INPUT_02 = this.commodityGroupAddForm.controls.commddddltype.value;
    req.INPUT_03 = this.commodityGroupAddForm.controls.comdpkgtype.value;
    req.INPUT_04 = this.commodityGroupAddForm.controls.comdWeight.value;
    req.INPUT_05 = this.commodityGroupAddForm.controls.comdRate.value;
    req.INPUT_06 = this.commodityGroupAddForm.controls.comdhighrated1.value;
    req.INPUT_07 = this.commodityGroupAddForm.controls.comdhighrated2.value;
    req.INPUT_08 = this.commodityGroupAddForm.controls.comdremarks.value;
    req.INPUT_09 = this.logUserrole;
    req.INPUT_10 = this.datef.format(this.commodityGroupAddForm.controls.TransStartDate.value);
    req.INPUT_11 = this.datef.format(this.commodityGroupAddForm.controls.TransEndDate.value);
    req.INPUT_12 = this.commodityGroupAddForm.controls.addcomdact.value;


    req.USER_NAME = this.Username;
    req.CALL_SOURCE = "Web";
    this.service.postData(req, "SaveCommodityGroupDetails").subscribe(data => {
      this.commoditygrouparray = data.result;
      if (this.commoditygrouparray.StatusCode == "100") {
        if (this.commoditygrouparray.Details[0].rtN_ID == "1") {
          this.comd = 0;
          this.GetcommoditiesGrouplist();

          this.WarehouseEDITform.reset();

          this.Warehouseaddform.reset();
          this.addWarehouseModal.hide();
          this.WarehouseRegioneditform.reset();
          this.CommodityEDITForm.reset();
          this.commodityGroupAddForm.reset();
          this.addcommodityparameterModal.hide();
          this.showloader = false;

          Swal.fire("success", "Data Added Successfully", "success");

        }
        else {
          Swal.fire("info", "This Master Is Already Registered", "info");
          this.Warehouseaddform.reset();
          this.WarehouseEDITform.reset();
          this.addWarehouseModal.hide();
          this.WarehouseRegioneditform.reset();
          this.CommodityEDITForm.reset();
          this.commodityGroupAddForm.reset();
          this.addcommodityparameterModal.hide();
          this.showloader = false;

        }
        // this.f.Godownswarehsetype.setValue(editid);
      }

      else {
        Swal.fire("info", this.commoditygrouparray.StatusMessage, "info");
        this.addcommodityparameterModal.hide();
        this.showloader = false;


      }
      // this.f.editemptype.setValue(editname);
    },
      error => console.log(error));
    this.showloader = false;


  }





  InsuranceEdit(IMPID, IMPNAME, IMPACT) {


    this.commdivdivvalidation = false;
    const req = new InputRequest();
    this.Title = "Insurance Company";
    this.EDITsubmitted = false;
    req.INPUT_01 = "INSURANCE_COMPANY";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        this.f.WarehouseEDITId.setValue(IMPID);
        this.f.WarehouseEDITtype.setValue(IMPNAME);
        this.f.WHactive.setValue(IMPACT.toString());
        this.editWarehouseModal.show();
      }
    },
      error => console.log(error));
    this.regionadddropdown = false;;
    this.regioneditdrpdwn = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.WarehouseRegioneditform.reset();
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
  }




  GSTEdit(IMPID, IMPNAME, IMPACT, gstper) {


    this.commdivdivvalidation = false;
    const req = new InputRequest();
    this.Title = "GST Master";
    this.EDITsubmitted = false;
    req.INPUT_01 = "INV_GST_PERCENTAGE";
    this.f.WarehouseEDITId.setValue(IMPID);
    this.f.WarehouseEDITtype.setValue(IMPNAME);
    this.f.WHactive.setValue(IMPACT.toString());
    this.f.gstper.setValue(gstper.toString());
    this.editWarehouseModal.show();
    // this.service.postData(req, "GetMasterDetails").subscribe(data => {
    //   if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {


    //   }
    // },
    //   error => console.log(error));
    this.regionadddropdown = false;;
    this.regioneditdrpdwn = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.WarehouseRegioneditform.reset();
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
  }


  get f1() { return this.Warehouseaddform.controls; }
  get f() { return this.WarehouseEDITform.controls; }
  get f2() { return this.WarehouseRegioneditform.controls }
  get QP() { return this.QualityParameterAddForm.controls }
  get QP1() { return this.QualityParameterEDITForm.controls }
  get comdity() { return this.commodityGroupAddForm.controls }
  get comdity1() { return this.CommodityEDITForm.controls }
  get reg() { return this.WeighbridgeAddForm.controls }
  get weiedit() { return this.WeighbridgeEDITForm.controls }
  get dee() { return this.Deeaddform.controls }
  get Deeedit() { return this.DEEOEDITForm.controls }
  get IPT() { return this.IPTypeform.controls }


  columnDefs1 = [
    { headerName: 'Name', width: 200, field: "sP_NAME" },
    { headerName: 'Work Location Type', width: 200, field: "worK_LOCATION_TYPE" },
    { headerName: 'Region', width: 200, field: "region" },
    { headerName: 'Address', width: 200, field: "sR_ADDRESS" },
    { headerName: 'City', width: 200, field: "sR_CITY" },
    { headerName: 'State', width: 200, field: "sP_STATE" },
    { headerName: 'GSTIN', width: 200, field: "sR_GSTIN" },
    { headerName: 'Benificiary A/C No', width: 200, field: "beneficiarY_ACC_NO" },
    { headerName: 'Name of the Bank', width: 200, field: "sR_ADDRESS" },
    { headerName: 'IFSC Code', width: 200, field: "beneficiarY_IFSC_CODE" },
    { headerName: 'Benificiary Address', width: 200, field: "beneficiarY_ADDRESS" },
  ];

  @ViewChild('WHSPaddModal') WHSPaddModal: ModalDirective;

  get spdetail() {
    return this.SPAddForm.controls;
  }
  get ssdetail() {
    return this.SSAddForm.controls;
  }

  SSAddForm = this.formBuilder.group({

    SSTotal: ['', Validators.required],
    SSOccupied: ['', Validators.required],
    SSYear: ['', Validators.required],
    SSItemId: ['', Validators.required],
    SSStatus: ['', Validators.required],
    
  });

  SPAddForm = this.formBuilder.group({
    SPWorkLoc: [],
    SPRegion: [],
    SPName: [],
    SPAddress: ['', Validators.required],
    SPCity: ['', Validators.required],
    SPState: ['', Validators.required],
    SPGSTIN: ['', Validators.required],
    SPAccount: ['', Validators.required],
    SPBankName: ['', Validators.required],
    SPIFSC: ['', Validators.required],
    SPAddress1: ['', Validators.required],
  });

  AddWHSPMaster() {
    this.SPAddForm.reset();
    this.WHSPaddModal.show();
  }
  WHSPClosemodal() {
    this.WHSPaddModal.hide();
  }
  SPlist: any[];
  gridApi1: any;
  SPRegion: any[];
  SPaddarray: any;
  //WH_R_Offices: any[];

  SPWorkLocation: Array<any> = [
    { name: 'HeadOffice', value: 'HeadOffice' },
    { name: 'Region', value: 'Region' }
  ];

  LoadRegions() {
    this.service.getData("GetWH_Regionalofficers").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WH_R_Offices = data.Details;
      } else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));
  }

  LoadSPDetails() {
    debugger
    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "SP_DETAILS";
    req.DIRECTION_ID = "41";
    this.service.postData(req, "PendingToken41").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.SPlist = data.Details;
        this.gridApi1.setRowData(this.SPlist);
      }
    },
      error => console.log(error));
  }

  InsertSPclick() {
    debugger
    this.showloader = true;
    const req = new InputRequest();
    //req.INPUT_01 = val;
    //req.INPUT_08 = this.spdetail.WHtype.value;
    req.INPUT_02 = this.spdetail.SPName.value;
    req.INPUT_03 = this.spdetail.SPAddress.value;
    req.INPUT_04 = this.spdetail.SPCity.value;
    req.INPUT_05 = this.spdetail.SPState.value;
    req.INPUT_06 = this.spdetail.SPGSTIN.value;
    req.INPUT_07 = this.spdetail.SPName.value;
    req.INPUT_08 = this.spdetail.SPAddress.value;
    req.INPUT_09 = this.spdetail.SPCity.value;
    req.INPUT_10 = this.spdetail.SPState.value;
    req.INPUT_11 = this.spdetail.SPGSTIN.value;
    //req.INPUT_12 = this.spdetail.SPGSTIN.value;
    req.INPUT_13 = this.spdetail.SPAccount.value;
    req.INPUT_14 = this.spdetail.SPAddress1.value;
    req.INPUT_15 = this.spdetail.SPIFSC.value;
    req.INPUT_16 = this.spdetail.SPWorkLoc.value;
    if (this.spdetail.SPWorkLoc.value == "HeadOffice") {
      req.INPUT_17 = "H0001";
    }
    else {
      req.INPUT_17 = this.spdetail.SPRegion.value;
    }
    req.INPUT_18 = "TEST";
    req.INPUT_19 = "WEB";
    req.TYPEID = "101";
    req.DIRECTION_ID = "42";
    this.service.postData(req, "FCI42").subscribe(data => {

      this.showloader = false;
      if (data.StatusCode == "100") {
        this.WHaddarray = data.result;
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          this.LoadSPDetails();
          Swal.fire('success', "record inserted Successfully !!!", 'success');
          this.showloader = false;
          this.WHSPaddModal.hide();
          this.SPAddForm.reset();
        }
        else
          Swal.fire('warning', "record inserted failed", 'warning');
      }
    }, error => console.log(error));
  }

  BindData1(params) {
    this.SPlist = [];
    this.gridApi1 = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.SPlist);
  }
  WorkLocChange() {
    if (this.spdetail.SPWorkLoc.value == "Region") {
      this.Load_WH_Regional_offices_();
    }
    else {
      this.WH_R_Offices = [];
    }
  }
  WH_R_Offices_: any;
  Load_WH_Regional_offices_() {
    this.service.getData("GetWH_Regionalofficers").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WH_R_Offices_ = data.Details;
      } else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));
  }

  numberOnly(event): boolean {
    const charCode = (event.which) ? event.which : event.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57)) {
      return false;
    }
    return true;
  }
  charOnly(event): boolean {
    const charCode = (event.which) ? event.which : event.keyCode;
    if ((charCode < 65 || charCode > 90) && (charCode < 97 || charCode > 123) && charCode != 32) {
      return false;
    }
    return true;
  }

  GetProviderInvoice() {
    this.LoadSPDetails();

  }



  iptEdit: boolean = false;
  InsuranceIPTEdit(Param) {
    this.iptEdit = true;
    debugger;
    this.IPTypeform.reset();

    this.IPT.IPType.setValue(Param.iteM_NAME);
    this.IPT.IPTypeID.setValue(Param.iteM_ID);
    this.IPT.IPTYear.setValue(Param.typE_OF_SERVICES.toString());
    this.IPT.Active.setValue(Param.iS_ACTIVE.toString());
    //  this.IPT.IPTremarks.setValue(Param.IPTremarks.toString());

    this.AddInsurancePolicyType.show();


  }



  SSlist: any[];
  GetSSlist() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "STORAGE_STATUS";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.SSlist = data.Details;
        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));

  }
  SSclick()
  {
    if (this.ss == 1) {
      this.GetSSlist();
      this.ss++;
    }
    else {
      this.showloader = false;
      this.ss = 0;
    }
  }
  AddSS() {
    this.SSAddForm.reset();
    this.SSEditBool = false;
    this.isChemical = false;
    this.commdivdivvalidation = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.Title = "Storage Status Master";
    this.submitted = false;
    this.WarehouseEDITform.reset();
    this.QualityParameterEDITForm.reset();
    this.QualityParameterAddForm.reset();
    this.WarehouseRegioneditform.reset();
    this.Warehouseaddform.reset();
    this.commodityGroupAddForm.reset();
    this.CommodityEDITForm.reset(); this.regionadddropdown = false;;
    this.regioneditdrpdwn = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
    //this.addWarehouseModal.show();
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.isWarehouseType = false;
    this.SSaddModal.show();
            


  }
  SSEditBool:boolean=false;
  SSEdit(total, occupied, year, itemId) {


    this.commdivdivvalidation = false;
    const req = new InputRequest();
    this.Title = "Storage Status Master";
    this.EDITsubmitted = false;
    req.INPUT_01 = "STORAGE_STATUS";
    this.ssdetail.SSTotal.setValue(total);
    this.ssdetail.SSOccupied.setValue(occupied);
    this.ssdetail.SSYear.setValue(year);
    this.ssdetail.SSItemId.setValue(itemId);
    this.SSaddModal.show();
    this.SSEditBool = true;
    //this.editWarehouseModal.show();
    this.regionadddropdown = false;;
    this.regioneditdrpdwn = false;
    this.commeditdiv = false;
    this.commdivdiv = false;
    this.commodityvardiv = false;
    this.commdivdivvalidationvar = false;
    this.editActdctdiv = true;
    this.editRemarksdiv = true;
    this.eidtupdatebtn = true;
    this.WarehouseRegioneditform.reset();
    this.commodityvardiv = false;
    this.commGroupdiv = false;
    this.isChemical = false;
    this.commodityEDITvardiv = false;
    this.commGroupEDITdiv = false;
    this.commdgrpivdivvalidation = false;
    this.commdivdivvalidationvar = false;
  }
















































































  SSAddArr:any;

  SSWarehouseaddclick() { 
    debugger
    const req = new InputRequest();
    this.submitted = true;
    this.showloader = true;
      this.showloader = true;
      req.DIRECTION_ID = "49"; 
      req.TYPEID = "101";
      req.INPUT_01 = this.ssdetail.SSYear.value;
      req.INPUT_02 = "STORAGE_STATUS";
      req.INPUT_03 = this.ssdetail.SSOccupied.value;
      req.INPUT_04 = this.ssdetail.SSTotal.value;
      req.USER_NAME = this.Username;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "MIS49").subscribe(data => {
        //this.SSAddArr = data.result;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
        if (data.StatusCode == "100") {
            this.SSaddModal.hide();
            Swal.fire("success", "Data Added Successfully", "success");
            this.showloader = false;
        }
        else {
          Swal.fire("info", data.StatusMessage, "info");
          this.SSaddModal.hide();
          this.showloader = false;
        }
      },
        error => console.log(error));

  }
 
  SSWarehouseeditclick() {
    debugger
    const req = new InputRequest();
    this.submitted = true;
      this.showloader = true;
      req.DIRECTION_ID = "49"; 
      req.TYPEID = "102";
      req.INPUT_01 = this.ssdetail.SSStatus.value;
      req.INPUT_02 = this.ssdetail.SSItemId.value;
      req.INPUT_03 = "STORAGE_STATUS";
      req.USER_NAME = this.Username;
      req.CALL_SOURCE = "Web";
      this.service.postData(req, "MIS49").subscribe(data => {
        //this.SSAddArr = data.result;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
        if (data.StatusCode == "100") {
            Swal.fire("success", "Data Updated Successfully", "success");
            this.SSaddModal.hide();
            this.showloader = false;
            this.SSAddForm.reset();
        }

        else {
          Swal.fire("info", data.StatusMessage, "info");
          this.SSaddModal.hide();
            
          this.showloader = false;
        }
      },
        error => console.log(error));

  }
 

}
