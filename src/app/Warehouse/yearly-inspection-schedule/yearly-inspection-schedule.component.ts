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
  selector: 'app-yearly-inspection-schedule',
  templateUrl: './yearly-inspection-schedule.component.html',
  styleUrls: ['./yearly-inspection-schedule.component.css']
})
export class YearlyInspectionScheduleComponent implements OnInit {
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
  showloader: boolean = false;
  gridColumnApi: any = [];
  gridApi: any = [];
  public rowseledted: object;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  NgbDateStruct: any;
  InsForm: FormGroup;
  msform: FormGroup;
  Qparms: FormArray;
  isSubmit: boolean = false;
  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },

    { headerName: 'Warehouse Name', width: 150, field: 'warehousE_NAME', cellRenderer: 'actionrender' },
    { headerName: 'Capacity', width: 120, field: 'capacity' },
    { headerName: 'Region', width: 120, field: 'region' },
    { headerName: 'Year', width: 120, field: 'year' },

    { headerName: 'General Inspection-I', width: 120, field: 'geN_INSPECTION_01' },
    { headerName: 'General Inspection-II', width: 120, field: 'geN_INSPECTION_02' },
    { headerName: 'Technical Inspection-I', width: 120, field: 'tecH_INSPECTION_01' },
    { headerName: 'Technical Inspection-II', width: 120, field: 'tecH_INSPECTION_01' },
    { headerName: 'Additional Inspection', width: 120, field: 'adD_INSPECTION' },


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

    let edithtml = "";
    let viewhtml = "";

    if (this.IsPerUpdate == "1")
      edithtml = '<span class="dropdown-item text-center editClick"><i class="fa fa-edit"></i> Edit</span>';
    if (this.IsPerView == "1")
      viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye"></i> View</span>';


    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },


      actionrender: function (params) {

        var eSpan3 = document.createElement('div');

        eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + edithtml + viewhtml +
          '</div>';

        return eSpan3;
      },



    };

  }
  @ViewChild('AddSection') public AddSection: ModalDirective;

  dataclicked(params) {
    //buttonRenderer
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center editClick" || params.event.target.classList.value == "fa fa-edit") {
        //this.AddInspection(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.ViewInspection(params);
      }

    }



  }

  ngOnInit(): void {


    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
    this.msform = this.formBuilder.group({
      year: [null, Validators.required],
      reg: [null, Validators.required],
    });
    this.InsForm = this.formBuilder.group({
      reg: [null, Validators.required],
      WHtype: [null, Validators.required],
      Whname: [null, Validators.required],
      month: [null, Validators.required],
      year: [null, Validators.required],
      gi1: [null, Validators.required],
      gi2: [null, Validators.required],
      ti1: [null, Validators.required],
      ti2: [null, Validators.required],
      ai1: [null],
      ai2: [null],
      ai3: [null],
      ai4: [null],

      Qparms: new FormArray([
        this.formBuilder.group({
          WarehouseID: ['', Validators.required],
          WarehouseName: ['', Validators.required],
          Capacity: ['', Validators.required],
          gi1: [null, Validators.required],
          gi2: [null, Validators.required],
          ti1: [null, Validators.required],
          ti2: [null, Validators.required],
          ai1: [null],
          ai2: [null],
          ai3: [null],
          ai4: [null],

        })
      ])

    });
    this.LoadWhDetails('WHTYPE');
    this.Load_WH_Regional_offices();

    this.LoadMonths();
    this.LoadYears();
  }
  get qualty() { return this.InsForm.controls; }
  get qualty1() { return this.msform.controls; }
  get QP() { return this.qualty.Qparms as FormArray; }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    this.LoadWareHousList("INSPECTION_ANNUAL_PLAN");
    //params.api.setRowData(this.warehouses);
    //this.gridApi.sizeColumnsToFit();
  }
  warehouses: any[];
  LoadWareHousList(val) {
 
    this.showloader = true;
    const req = new InputRequest();


    if (val == "CAPACITY") {
      req.INPUT_01 = this.qualty.Whname.value;
    }
    else if (val == "DISTRICT") {
      this.whlist = [];
      req.INPUT_01 = this.qualty.WHtype.value;
    }
    else if (val == "INSPECTION_ANNUAL_PLAN") {
      this.warehouses = [];
      req.INPUT_01 = this.qualty1.reg.value;
      req.INPUT_02 = this.qualty1.year.value;
      req.INPUT_03 = this.logUserName;
    }
    else if (val == "INSPECTION_PLAN_GET") {
      this.warehouses = [];
      req.INPUT_01 = this.qualty.reg.value;
      req.INPUT_02 = this.qualty.WHtype.value;
      req.INPUT_03 = this.qualty.year.value;
      req.INPUT_04 = this.logUserName;
    }

    req.TYPEID = val;

    this.service.postData(req, "InspectionScedulePlanGet").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        if (val == "INSPECTION_ANNUAL_PLAN") {
          this.warehouses = data.Details;

          this.gridApi.setRowData(this.warehouses);


        }
        else if (val == "CAPACITY") {

          this.capacity = data.Details[0].capacity;
          if (Number(this.capacity) >= 25000) {
            this.ains = true;
          } else { this.ains = false; }
        }
        else if (val == "DISTRICT") {
          this.whlist = data.Details;
        }
        else if(val== "INSPECTION_PLAN_GET"){
        if(data.Details[0].geN_INSPECTION_01)
        {
          this.tablediv=false;
          Swal.fire('warning', "Already data submitted for this warehouse type and year", 'warning');
          return false;
        }
          this.AddQp();
          this.tablediv=true;
          for (let i = 0; i < data.Details.length; i++) {
            if (i != 0) {
              this.QP.push(this.formBuilder.group({
                WarehouseID: ['', Validators.required],
                WarehouseName: ['', Validators.required],
                Capacity: ['', Validators.required],
                gi1: [null, Validators.required],
                gi2: [null, Validators.required],
                ti1: [null, Validators.required],
                ti2: [null, Validators.required],
                ai1: [null],
                ai2: [null],
                ai3: [null],
                ai4: [null],
      
               
      
      
              }));
            }
            
            this.QP.controls[i].patchValue({
              WarehouseID: data.Details[i].warehousE_CODE,
              WarehouseName: data.Details[i].warehousE_NAME,
              Capacity: data.Details[i].capacity,
            });
      
          }
        }


      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }

  AddQp() {
    this.QP.push(this.formBuilder.group({
      WarehouseID: ['', Validators.required],
                WarehouseName: ['', Validators.required],
                Capacity: ['', Validators.required],
                gi1: [null, Validators.required],
                gi2: [null, Validators.required],
                ti1: [null, Validators.required],
                ti2: [null, Validators.required],
                ai1: [null],
                ai2: [null],
                ai3: [null],
                ai4: [null],
      
    }));

  }
  mothlist: any[];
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
  yearlist: any[];
  LoadYears() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = 'Years';
    req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.yearlist = data.Details;
      }

    },
      error => console.log(error));


  }
  center: any;
  region: any;
  centerc: any;
  regionc: any;
  capacity: any;
  ains: boolean = false;
  // AddInspection(whlist) {
  //   this.InsForm.reset();
  //   const data = whlist.data;
  //   if(Number(data.capacity) >= 25000)
  //   {
  //     this.ains=true;
  //   }else{  this.ains=false;}

  //   this.center = data.warehousE_NAME; this.region = data.region; this.capacity = data.capacity;
  //   this.centerc = data.warehousE_CODE; this.regionc = data.regioN_CODE;
  //   this.AddSection.show();
  // }
  AddInspection() {
    this.InsForm.reset();
    this.AddSection.show();
     
  }

  ViewInspection(whlist) {

  }
  ins(val) {
    if (val == "1") {
      if (!this.qualty.gi1.value) {
        return;
      }
      if ((this.qualty.gi1.value != "11" && this.qualty.gi1.value != "12")) {


        if (this.qualty.gi1.value == "08" || this.qualty.gi1.value == "09" || this.qualty.gi1.value == "10") {
          this.qualty.ai1.setValue((Number(this.qualty.gi1.value) + 2).toString());
        }
        else {
          this.qualty.ai1.setValue("0" + (Number(this.qualty.gi1.value) + 2).toString());
        }
      }

      else if ((this.qualty.gi1.value == "11")) {
        this.qualty.ai1.setValue("01")
      }
      else if ((this.qualty.gi1.value == "12")) {
        this.qualty.ai1.setValue("02")
      }
    }
    if (val == "2") {
      if (!this.qualty.gi2.value) {
        return;
      }
      if ((this.qualty.gi2.value != "11" && this.qualty.gi2.value != "12")) {



        if (this.qualty.gi2.value == "08" || this.qualty.gi2.value == "09" || this.qualty.gi2.value == "10") {
          this.qualty.ai2.setValue((Number(this.qualty.gi2.value) + 2).toString());
        }
        else {
          this.qualty.ai2.setValue("0" + (Number(this.qualty.gi2.value) + 2).toString());
        }
      }

      else if ((this.qualty.gi2.value == "11")) {
        this.qualty.ai2.setValue("01")
      }
      else if ((this.qualty.gi2.value == "12")) {
        this.qualty.ai2.setValue("02")
      }
    }
    if (val == "3") {
      if (!this.qualty.ti1.value) {
        return;
      }
      if ((this.qualty.ti1.value != "11" && this.qualty.ti1.value != "12")) {



        if (this.qualty.ti1.value == "08" || this.qualty.ti1.value == "09" || this.qualty.ti1.value == "10") {
          this.qualty.ai3.setValue((Number(this.qualty.ti1.value) + 2).toString());
        }
        else {
          this.qualty.ai3.setValue("0" + (Number(this.qualty.ti1.value) + 2).toString());
        }
      }

      else if ((this.qualty.ti1.value == "11")) {
        this.qualty.ai3.setValue("01")
      }
      else if ((this.qualty.ti1.value == "12")) {
        this.qualty.ai3.setValue("02")
      }
    }
    if (val == "4") {
      if (!this.qualty.ti2.value) {
        return;
      }
      if ((this.qualty.ti2.value != "11" && this.qualty.ti2.value != "12")) {
        if (this.qualty.ti2.value == "08" || this.qualty.ti2.value == "09" || this.qualty.ti2.value == "10") {
          this.qualty.ai4.setValue((Number(this.qualty.ti2.value) + 2).toString());
        }
        else {
          this.qualty.ai4.setValue("0" + (Number(this.qualty.ti2.value) + 2).toString());
        }

      }

      else if ((this.qualty.ti2.value == "11")) {
        this.qualty.ai4.setValue("01")
      }
      else if ((this.qualty.ti2.value == "12")) {
        this.qualty.ai4.setValue("02")
      }
    }
  }
  InsertSch() {
    const req = new InputRequest();
    req.TYPEID = "314";

    if (!this.qualty.year.value) {
      Swal.fire('warning', "Please Select Year", 'warning');
      return false;
    }
    let capacitylist: string[] = [];
    let Whnamelist: string[] = [];
   
    let gi1list: string[] = [];
    let gi2list: string[] = [];
    let ti1list: string[] = [];
    let ti2list: string[] = [];
    let ai1list: string[] = [];
    let ai2list: string[] = [];
    let ai3list: string[] = [];
    let ai4list: string[] = [];

    for (let i = 0; i < this.QP.length; i++) {
      if (!this.QP.value[i].gi1) {
        Swal.fire('warning', "Please Enter All General Inspection-I", 'warning');
        return false;
      }
      if (!this.QP.value[i].gi2) {
        Swal.fire('warning', "Please Enter All General Inspection-II", 'warning');
        return false;
      }
      if (!this.QP.value[i].ti1) {
        Swal.fire('warning', "Please Enter All Technical Inspection-I", 'warning');
        return false;
      }
      if (!this.QP.value[i].ti2) {
        Swal.fire('warning', "Please Enter All Technical Inspection-II", 'warning');
        return false;
      }
      if(Number(this.QP.value[i].Capacity) >= 25000)
      {
      if (!this.QP.value[i].ai1) {
        Swal.fire('warning', "Please Enter All Additional Inspection-I", 'warning');
        return false;
      }
      if (!this.QP.value[i].ai2) {
        Swal.fire('warning', "Please Enter All Additional Inspection-II", 'warning');
        return false;
      }
      if (!this.QP.value[i].ai3) {
        Swal.fire('warning', "Please Enter All Additional Inspection-III", 'warning');
        return false;
      }
      if (!this.QP.value[i].ai4) {
        Swal.fire('warning', "Please Enter Additional Inspection-IV", 'warning');
        return false;
      }
    }
      capacitylist.push(this.QP.value[i].Capacity);
      Whnamelist.push(this.QP.value[i].WarehouseID);
      
      gi1list.push(this.QP.value[i].gi1);
      gi2list.push(this.QP.value[i].gi2);
      ti1list.push(this.QP.value[i].ti1);
      ti2list.push(this.QP.value[i].ti2);
      ai1list.push(this.QP.value[i].ai1);
      ai2list.push(this.QP.value[i].ai2);
      ai3list.push(this.QP.value[i].ai3);
      ai4list.push(this.QP.value[i].ai4);
    }



    req.INPUT_01 = this.qualty.reg.value; //region
    req.INPUT_02 = Whnamelist.join(',')

    req.INPUT_03 = capacitylist.join(',');
    req.INPUT_04 = this.qualty.year.value;
    req.INPUT_05 =gi1list.join(',');
    req.INPUT_06 =gi2list.join(',');
    req.INPUT_07 = ti1list.join(',');
    req.INPUT_08 =ti2list.join(',');
        req.INPUT_09 = ai1list.join(',');
      req.INPUT_10 = ai2list.join(',');
      req.INPUT_11 = ai3list.join(',');
      req.INPUT_12 = ai4list.join(',');

    // if (Number(this.capacity) >= 25000) {
    //   req.INPUT_09 = this.qualty.ai1.value;
    //   req.INPUT_10 = this.qualty.ai2.value;
    //   req.INPUT_11 = this.qualty.ai3.value;
    //   req.INPUT_12 = this.qualty.ai4.value;
    // }
    // else {
    //   req.INPUT_09 = "";
    //   req.INPUT_10 = "";
    //   req.INPUT_11 = "";
    //   req.INPUT_12 = "";
    // }

    req.USER_NAME = this.logUserName;


    req.CALL_SOURCE = "Web";

    this.service.postData(req, "InspectionScedule").subscribe(data => {

      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {

        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          Swal.fire('success', "Warehouse Inspection Schedule Details Saved Successfully !!!", 'success'); this.reloadCurrentRoute();
        }
        else
          Swal.fire('warning', result.statuS_TEXT, 'warning');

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
  WHTypelist: any[];
  whlist: any[];

  LoadWhDetails(val) {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = val;
    req.INPUT_08 = this.qualty.WHtype.value;
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (val == "WHTYPE")
          this.WHTypelist = data.Details;
        else
          this.whlist = data.Details;
      }

    },
      error => console.log(error));

  }
  tablediv:boolean=false;
  LoadWarehouses(val) {
    this.tablediv=false;
    this.QP.reset();
    this.QP.clear();
    this.qualty.Whname.setValue(null);
    // this.qualty.FromDate.setValue(this.datef.format(null));
    // this.qualty.ToDate.setValue(this.datef.format(null));

    this.LoadWhDetails(val);
  }
  changereg()
  {
    this.tablediv=false;
    this.QP.reset();
    this.QP.clear();
  }
  WH_R_Offices: any[];

  Load_WH_Regional_offices() {

    this.service.getData("GetWH_Regionalofficers").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.WH_R_Offices = data.Details;

      } else
        Swal.fire('warning', data.StatusMessage, 'warning');



    },
      error => console.log(error));


  }
}
