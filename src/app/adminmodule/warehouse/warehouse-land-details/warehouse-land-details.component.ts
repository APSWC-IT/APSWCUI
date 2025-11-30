import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AadharValidateService } from 'src/app/Services/aadhar-validate.service';
import { WHButtonRendererComponent } from 'src/app/custome-directives/whbutton-renderer.component';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { HttpClient, HttpEventType } from '@angular/common/http';
import { DomSanitizer } from '@angular/platform-browser';
import { MustMatch } from 'src/app/custome-directives/must-match.validator';
import { DigiServices } from 'src/app/Services/Digilocker.services';
import { Position } from '@angular/compiler';
import { AfterViewInit, ElementRef } from '@angular/core';

@Component({
  selector: 'app-warehouse-land-details',
  templateUrl: './warehouse-land-details.component.html',
  styleUrls: ['./warehouse-land-details.component.css']
})
export class WarehouseLandDetailsComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  isAdmin = sessionStorage.getItem("logUserAdmin");
  isWHManager = sessionStorage.getItem("isWHManager");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");

  DepForm: FormGroup;
  WHLand: boolean = false;
  isTable: boolean = false;
  gridColumnApi: any = [];
  gridApi: any = [];
  public rowseledted: object;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  NgbDateStruct: any;
  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },

    {
      headerName: 'Warehouse Name', width: 100, field: 'warehousE_NAME', onCellClicked: this.makeCellClicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "Warehouse Name", headerTooltip: "Warehouse Name",
    },
    { headerName: 'Regional Office', width: 120, field: 'region' },
    { headerName: 'Accuired Type', width: 180, field: 'accuireD_ALIENATION' },
    { headerName: 'Possession Date', width: 180, field: 'possessioN_DATE' },
    { headerName: 'Manager Contact Details', width: 180, field: 'contacT_DETAILS' },
     { headerName: 'Total Extent Of Land(In Acres)', width: 180, field: 'totaL_EXTEND_LAND' }, 
     { headerName: 'Document Number', width: 180, field: 'documenT_NO' }, 

  ];
  constructor(private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private uidservice: AadharValidateService,
    private datef: CustomDateParserFormatter,
    private EncrDecr: EncrDecrServiceService,
    private sanitizer: DomSanitizer,
    private digiservice: DigiServices,
    private elementRef: ElementRef) {
    if (!this.logUserrole || this.isPasswordChanged == "0") {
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

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };

    this.DepForm = this.formBuilder.group({
      Region_Type: [null],
      // WH_Type:[null],
      District: [null],
      RU: [null],
      Village_Town: [null],
      Muncipal_Mandal: [null],
      acquiredDate: [''],
      LandType: [null, Validators.required],
      ExtendLand: [''],
      AmountPaid: [''],
      AMC_TAG: ['', Validators.required],
      LTF: [''],
      Lyear: [''],
      Lmonth: [''],
      Remarks: [''],
     
      stackings: new FormArray([
        this.formBuilder.group({
          Surveyno: [null],
          landextsno: [null],

        })
      ]),
      documenting: new FormArray([
        this.formBuilder.group({
          DocNumber: [null],
          DocumentDate: [null],

        })
      ]),
      amounts: new FormArray([
        this.formBuilder.group({
          iAmountPaid: [''],
          Cheque: [''],
          PaymentDate: [null],

        })
      ])
    });

    this.ruralurbanlist();
    this.LoadWareHousTypes();
    this.Load_WH_Regional_offices();
  }
  @ViewChild('addModal') public addModal: ModalDirective;
  ngOnInit(): void {
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
    
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    this.LoadWareHousList();
    //params.api.setRowData(this.warehouses);
    //this.gridApi.sizeColumnsToFit();
  }

  get wareland() { return this.DepForm.controls; }
  get s() { return this.wareland.stackings as FormArray; }
  get d() { return this.wareland.documenting as FormArray; }

  get a() { return this.wareland.amounts as FormArray; }

  
  warehouses: any[];
  LoadWareHousList() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_34 = this.workLocationCode;
    req.INPUT_02 = this.logUserrole;
    req.INPUT_03 = this.logUserName;


    this.service.postData(req, "GetWH_List").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.warehouses = data.Details;

        this.gridApi.setRowData(this.warehouses);

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }
  AddStack() {
    this.s.push(this.formBuilder.group({
      Surveyno: [null],
      landextsno: [null],

    }));
  }
  RemoveStack(index) {
    this.s.removeAt(index);
  }

  AddAmount() {
    this.a.push(this.formBuilder.group({
      iAmountPaid: [''],
      Cheque: [''],
      PaymentDate: [null],

    }));
  }
  RemoveAmount(index) {
    this.a.removeAt(index);
  }
  AddDoc() {
    this.d.push(this.formBuilder.group({
      DocNumber: [null],
      DocumentDate: [null],

    }));
  }

  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }

  RemoveDoc(index) {
    this.d.removeAt(index);
  }
  makeCellClicked(event) {
    this.d.reset();
    this.d.clear();
    this.s.reset();
    this.s.clear();

    this.a.reset();
    this.a.clear();
     this.DepForm.reset();
    if (this.IsPerAdd == "1") {
      if (event.node.selected == true) {
        this.rowseledted = {};
        //this.isTable = true;

        this.addModal.show();
        this.rowseledted = event.node.data;

        this.fillLandDetails(event.node.data);



      }
    }
    this.LoadMonths();
    this.LoadYears();
  }
  center: any;
  fillLandDetails(whdat: any) {
    this.center = "";
    this.whcode = "";
    const req = new InputRequest();
    debugger;
    req.INPUT_01 = whdat.warehousE_CODE;
    this.whcode = whdat.warehousE_CODE;
    this.service.postData(req, "GetWarehouseLandData").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {


        this.fillWarehouse_details(whdat, data.Details[0], "100");

      }
      else {
        this.fillWarehouse_details(whdat, data.Details[0], "101");
      }

      this.showloader = false;
      this.center = whdat.warehousE_NAME;
    },
      error => console.log(error));
  }
  whcode: any; Edit: any; docarr: any[]; sarr: any[];slarr:any[];ddarr:any[]; amt:any[];amtd:any[];amtt:any[];
  fillWarehouse_details(whdata, whdatl: any, status: string) {
    //    this.whcode=whdata.warehousE_TYPE_CODE;
    this.Edit = "";
    this.wareland.Region_Type.setValue(whdata.regioN_CODE);
    this.LoadDistricts();
    this.wareland.District.setValue(whdata.districT_CODE == null ? null : whdata.districT_CODE);
    this.wareland.RU.setValue(whdata.ruraL_URBAN == null ? null : whdata.ruraL_URBAN);
    this.Loadmandls();
    this.wareland.Muncipal_Mandal.setValue(whdata.mmC_CODE == null ? null : whdata.mmC_CODE);
    this.LoadVillages();
    this.wareland.Village_Town.setValue(whdata.warD_VILLAGE_CODE == null ? null : whdata.warD_VILLAGE_CODE); 
    this.wareland.ExtendLand.setValue(whdata.extenD_IN_LAND); 
 
    if (status == "100") {
      this.Edit = "1";
      this.wareland.acquiredDate.setValue(this.datef.parse((whdatl.possessioN_DATE ? whdatl.possessioN_DATE : "").replace("T00:00:00", "")));
      this.wareland.LandType.setValue(whdatl.accuireD_ALIENATION); 
      this.wareland.ExtendLand.setValue(whdatl.totaL_EXTEND_LAND); 
      this.wareland.AmountPaid.setValue(whdatl.totaL_AMOUNT);  
      if(whdatl.owN_AMC_CONF_FLAG == '0' || whdatl.owN_AMC_CONF_FLAG == '1')
      {
      this.wareland.AMC_TAG.setValue(whdatl.owN_AMC_CONF_FLAG.toString());  
      }
      
      
      this.wareland.Lyear.setValue(whdatl.year);  
      this.wareland.Lmonth.setValue(whdatl.month);  
      this.wareland.LTF.setValue(whdatl.ltf);  

      this.wareland.Remarks.setValue(whdatl.remarks);         
      this.docarr = whdatl.documenT_DATE.split(',');
      this.sarr = whdatl.surveY_NUMBERS.split(',');
      this.slarr = whdatl.surveY_NUMBER_EXTEND_LAND.split(',');
      this.ddarr = whdatl.documenT_NO.split(',');
      this.amt = whdatl.amounT_PAID.split(',');
      this.amtd = whdatl.paymenT_DATE.split(',');
      this.amtt = whdatl.paymenT_PERTICULARS.split(',');
      for (let i = 0; i < this.sarr.length; i++) {
        this.s.push(this.formBuilder.group({
          Surveyno: [''],
          landextsno: [''],

        }));
        this.s.controls[i].patchValue({

          Surveyno: this.sarr[i],
          landextsno: this.slarr[i],


        });
      }
      for (let i = 0; i < this.docarr.length; i++) {
        this.d.push(this.formBuilder.group({
          DocNumber: [''],
          DocumentDate: [null],

        }));

        this.d.controls[i].patchValue({

          DocNumber: this.ddarr[i],
          DocumentDate: this.datef.parse((this.docarr[i] ? this.docarr[i] : "").replace("T00:00:00", "")),

        });
      }
      for (let i = 0; i < this.amt.length; i++) {
        this.a.push(this.formBuilder.group({
          iAmountPaid: [''],
          PaymentDate: [null],
          Cheque: [''],

        }));

        this.a.controls[i].patchValue({

          iAmountPaid: this.amt[i],
          PaymentDate: this.datef.parse((this.amtd[i] ? this.amtd[i] : "").replace("T00:00:00", "")),
          Cheque: this.amtt[i],
          
         
        });
      }
      

    }
    else
    {
      
      
      this.AddDoc();
      this.AddStack();
      this.AddAmount();
    }

  }
  WH_R_Offices: any[];
  WH_TYPES: any[];
  showloader: boolean = false;
  Load_WH_Regional_offices() {

    this.service.getData("GetWH_Regionalofficers").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WH_R_Offices = data.Details;

      } else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }
  Districtchnge() {
    this.mandalslist = [];
    this.villagelist = [];
    this.wareland.RU.setValue(null);
    this.wareland.Village_Town.setValue(null);
    this.wareland.Muncipal_Mandal.setValue(null);

  }
  LoadWareHousTypes() {

    this.service.getData("GetWH_Type").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WH_TYPES = data.Details;

      } else
        Swal.fire('warning', data.StatusMessage, 'warning');



    },
      error => console.log(error));


  }
  UpdateWHLandDetails() {
    
    let am = 0;
    for (let i = 0; i < this.a.length; i++) {
      am += Number(this.a.value[i].iAmountPaid);
    }
     
    this.wareland.AmountPaid.setValue(am);
      
    let te = 0;
    for (let i = 0; i < this.s.length; i++) {
      te += Number(this.s.value[i].landextsno);
    }
    this.wareland.ExtendLand.setValue(te);
    
    debugger;
    this.WHLand = true;
    if (this.DepForm.invalid) {
      return false;
    }
    let doclist: string[] = [];
    let docdlist: string[] = [];

    let srnolist: string[] = [];
    let srextendlist: string[] = [];


    let alist: string[] = [];
    let paiddatelist: string[] = [];
    let srnochequelist: string[] = [];
    

    for (let i = 0; i < this.d.length; i++) {


      doclist.push(this.d.value[i].DocNumber);
      docdlist.push(this.datef.format(this.d.value[i].DocumentDate));


    }

    for (let i = 0; i < this.s.length; i++) {


      srnolist.push(this.s.value[i].Surveyno);
      srextendlist.push(this.s.value[i].landextsno);


    }

    for (let i = 0; i < this.a.length; i++) {


      alist.push(this.a.value[i].iAmountPaid);
      paiddatelist.push(this.datef.format(this.a.value[i].PaymentDate));
      srnochequelist.push(this.a.value[i].Cheque);


    }
    



    this.showloader = true;
    const req = new InputRequest();
    if (this.Edit == "1") {
      req.TYPEID = "307";
    } else {
      req.TYPEID = "311";
    }

    req.INPUT_01 = this.whcode;
    req.INPUT_02 = this.wareland.District.value;

    req.INPUT_03 = this.datef.format(this.wareland.acquiredDate.value);
    req.INPUT_04 = this.wareland.LandType.value;
    req.INPUT_05 = doclist.join(',');
    req.INPUT_06 = docdlist.join(',');
    //req.INPUT_07 = this.wareland.Cheque.value;
    req.INPUT_08 = this.wareland.ExtendLand.value;
    req.INPUT_09 = srnolist.join(',');
    req.INPUT_10 = srextendlist.join(',');
    req.INPUT_11 =    alist.join(',');
    req.INPUT_12 =  srnochequelist.join(',');
    req.INPUT_13 =   paiddatelist.join(',');
    req.INPUT_14 = this.wareland.Region_Type.value;
    req.INPUT_15 = this.wareland.Muncipal_Mandal.value;
    req.INPUT_16 = this.wareland.Village_Town.value;
     req.INPUT_17 =  this.wareland.Remarks.value;
    req.INPUT_18 = this.wareland.RU.value;
    req.INPUT_19 = this.wareland.AmountPaid.value;
    //req.INPUT_20 = this.wareland.Remarks.value;



    req.INPUT_21 = this.wareland.Lyear.value;
    req.INPUT_22 = this.wareland.Lmonth.value;
    req.INPUT_23 = this.wareland.LTF.value;
    req.INPUT_24 = this.wareland.AMC_TAG.value;
    req.USER_NAME = this.logUserName;


    req.CALL_SOURCE = "Web";

    this.service.postData(req, "WarehouseDataUpdate").subscribe(data => {

      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          Swal.fire('success', "Warehouse Registration Details Saved Successfully !!!", 'success'); this.reloadCurrentRoute();
        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));
  }

  DistList: any[];
  mandalslist: any[];
  villagelist: any[];
  RUList: any[];
  LoadDistricts() {

    this.DistList = [];
    this.mandalslist = [];
    this.villagelist = [];

    this.wareland.District.setValue(null);
    this.wareland.RU.setValue(null);
    this.wareland.Village_Town.setValue(null);
    this.wareland.Muncipal_Mandal.setValue(null);

    const req = new InputRequest();
    req.INPUT_01 = this.wareland.Region_Type.value;
    this.service.postData(req, "GetRegionDistricts").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        const distinctThings = data.Details.filter(
          (thing, i, arr) => arr.findIndex(t => t.districT_CODE === thing.districT_CODE) === i
        );

        const distinctRU = data.Details.filter(
          (thing, i, arr) => arr.findIndex(t => t.id === thing.id) === i
        );
        this.DistList = distinctThings;

      }
    },
      error => console.log(error));

  }


  ruralurbanlist() {

    this.service.getData("GetAreaTypes").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.RUList = data.Details;

      }

    })
  }



  Loadmandls() {


    this.mandalslist = [];
    this.villagelist = [];
    this.wareland.Village_Town.setValue(null);
    this.wareland.Muncipal_Mandal.setValue(null);

    if (this.wareland.District.value && this.wareland.RU.value) {
      this.showloader = true;
      const req = new InputRequest();
      req.INPUT_01 = this.wareland.RU.value;
      req.INPUT_02 = this.wareland.District.value;
      this.service.postData(req, "GetMandlas").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

          this.mandalslist = data.Details;

        }

      },
        error => console.log(error));
    }

  }

  LoadVillages() {
    this.villagelist = [];
    this.wareland.Village_Town.setValue(null);
    this.showloader = true;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_02": this.wareland.District.value, "INPUT_03": this.wareland.Muncipal_Mandal.value }
    this.service.postData(obj, "GetVillages").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.villagelist = data.Details;
      }

    },
      error => console.log(error));
  }


  mothlist: any[];
  yearlist: any[];
  LoadMonths() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = 'Months';
    req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.mothlist = data.Details;

      }

    },
      error => console.log(error));

  }

  LoadYears() {

    this.showloader = true;
    const req = new InputRequest();
   req.TYPEID="NUMBERS_GET";
   req.DIRECTION_ID="37";
   req.INPUT_01="100"
  
    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}  
      if (data.StatusCode == "100") {              
        this.yearlist = data.Details;
          }
          
    },
      error => console.log(error)); 
  
  

  }


}
