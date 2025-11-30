import { Component, OnInit, ViewChild, EventEmitter, Output, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';


@Component({
  selector: 'app-virtual-inspection',
  templateUrl: './virtual-inspection.component.html',
  styleUrls: ['./virtual-inspection.component.css']
})
export class VirtualInspectionComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");

  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('viModal') public viewModal: ModalDirective;
 

  gridApi: any;
  gridColumnApi: any;
  gridApi_YearPlan: any;
  gridColumnApi_YearPlan: any;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public defaultColDef1;
  public icons;
  StockDetails: any[];
  StockDetails1: any[];
  InspectionDetails: any[];
  showloader: boolean = false;

  yearlist: any[];
  monthlist: any[];
  regionlist: any[];
  distlist: any[];
  WHTypelist: any[];
  whlist: any[];
  farmerlist: any[];
  NgbDateStruct: any;
  isdiv: boolean = false;
  isdiv1: boolean = false;
  DepositorForm: FormGroup;
  public InspectionForm: FormGroup;
  isSubmit: boolean = false;
  isSubmit1: boolean = false;
  istable: boolean = false;
  istable1: boolean = false;
  pdfbtn: boolean = false;
  pdfbtn1: boolean = false;
  atrstatuslist: any;
  Scheduledmonth: any;
  Inspectedmonth: any;
  preferredby: any;
  Designation: any;
  public rowseledted: any;
  instypeslist: any[];
  whname: any;
  fvtype: any;
  Questionslist: any;
  ATRslist: any;
  ImgVideoslist: any;
  video1: any; video2: any; video3: any; video4: any; video5: any;
  insepectiondate: any;
  yeardata: boolean = false;
  monthdata: boolean = false;
  level: any = 1;
  typeval: any;
  backbutton: boolean = false;


  columnDefs = [
    {headerName: 'Month Wise Abstract Report', width: 400, headerClass: 'text-center',
    children: [
    { headerName: '#',unSortIcon: false, width: 100, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Month', width: 120, field: 'monthh'},
    // { headerName: 'General Inspection', width: 250, field: 'general' },
    {
      headerName: 'General Inspection', width: 300, 
      children: [
        { headerName: 'Pending', field: 'generaL_PEN', width: 100, onCellClicked: this.makeCellClicked.bind(this), cellRenderer: function (params) {
          return '<u style="color:blue">' + params.value + '</u>';} },
         { headerName: 'Completed', field: 'generaL_COM', width: 120, onCellClicked: this.makecomCellClicked.bind(this), cellRenderer: function (params) {
          return '<u style="color:blue">' + params.value + '</u>';} }
      ]
    },
    {
      headerName: 'Technical Inspection', width: 300, 
      children: [
        { headerName: 'Pending', field: 'technicaL_PEN', width: 100, onCellClicked: this.maketechCellClicked.bind(this), cellRenderer: function (params) {
          return '<u style="color:blue">' + params.value + '</u>';} },
         { headerName: 'Completed', field: 'technicaL_COM', width: 120, onCellClicked: this.maketechcomCellClicked.bind(this), cellRenderer: function (params) {
          return '<u style="color:blue">' + params.value + '</u>';} }
      ]
    },
    {
      headerName: 'Additional Inspection', width: 300, 
      children: [
        { headerName: 'Pending', field: 'additionaL_PEN', width: 100, onCellClicked: this.makeaddCellClicked.bind(this), cellRenderer: function (params) {
          return '<u style="color:blue">' + params.value + '</u>';} },
         { headerName: 'Completed', field: 'additionaL_COM', width: 120, onCellClicked: this.makeaddtechCellClicked.bind(this), cellRenderer: function (params) {
          return '<u style="color:blue">' + params.value + '</u>';} }
      ]
    },
    // { headerName: 'Technical Inspection', width: 250, field: 'technical' },
    // { headerName: 'Additional Inspection', width: 250, field: 'additional' },
    { headerName: 'Total', width: 200, 
    children: [
      { headerName: 'Pending', field: 'totaL_PEN', width: 100 },
       { headerName: 'Completed', field: 'totaL_COM', width: 120 }
    ]
  },

  ]
},
  ];

  columnDefs_year = [
      {headerName: 'Year Wise Abstract Report', width: 400, headerClass: 'text-center',
    children: [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Godown Name', width: 100, field: 'warehousE_NAME' },
    { headerName: 'Region', width: 150, field: 'region' },
    { headerName: 'District', width: 150, field: 'districT_NAME' },
    { headerName: 'WareHouse Type', width: 150, field: 'warehousE_TYPE' },
    { headerName: 'Capacity', width: 150, field: 'capacity' },
    {
      headerName: 'General Inspection', width: 300, 
      children: [
        { headerName: '', field: 'generaL1', width: 100, onCellClicked: this.makegen1CellClicked.bind(this), cellRenderer: function (params) {
          return '<u style="color:blue">' + params.value + '</u>';}
        },
         { headerName: '', field: 'generaL2', width: 120, onCellClicked: this.makegen2CellClicked.bind(this), cellRenderer: function (params) {
          return '<u style="color:blue">' + params.value + '</u>';} }
      ]
    },
    {
      headerName: 'Technical Inspection', width: 300,
      children: [
        { headerName: '', field: 'technicaL1', width: 100, onCellClicked: this.makeTech1CellClicked.bind(this), cellRenderer: function (params) {
          return '<u style="color:blue">' + params.value + '</u>';}
        },
        { headerName: '', field: 'technicaL2', width: 120, onCellClicked: this.makeTech2CellClicked.bind(this), cellRenderer: function (params) {
          return '<u style="color:blue">' + params.value + '</u>';} }
      ]
    },
    {
      headerName: 'Additional Inspection', width: 300,
      children: [
        { headerName: '', field: 'adD_GENERAL', width: 100, onCellClicked: this.makeadd1CellClicked.bind(this), cellRenderer: function (params) {
          return '<u style="color:blue">' + params.value + '</u>';} },
        { headerName: '', field: 'adD_TECHNICAL', width: 120, onCellClicked: this.makeadd2CellClicked.bind(this), cellRenderer: function (params) {
          return '<u style="color:blue">' + params.value + '</u>';} }
      ]
    },
	]
	},

  ];


  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,

    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter,


  ) {


    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
    }


    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };
    this.icons = {
      filter: ' '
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
    this.defaultColDef1 = {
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

  }

  ngOnInit(): void {
    this.DepositorForm = this.formBuilder.group({
      year: [null],
      month: [null],
      regionname: [null],
      districts: [null],
      WHtype: [null]

    });
    this.InspectionForm = this.formBuilder.group({
      whid: [''],
      insgeneral: "GENERAL", instechnical: "TECHNICAL", insadditional: "ADDITIONAL",
      general1: 1,
      general2: 2,
      technical1: 1,
      technical2: 2,
      additional1: "ADDITIONAL GENERAL",
      additional2: "ADDITIONAL TECHNICAL",
      gen1month: [''], gen2month: [''], tech1month: [''], tech2month: [''], add1month: [''], add2month: [''], 
      gen1inspectionid: [''], gen2inspectionid: [''], tech1inspectionid: [''], tech21inspectionid: [''], add1inspectionid: [''], add2inspectionid: [''],      
    });

    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      this.istable = false;
      this.istable1 = false;
      this.monthdata = true;
      this.yeardata = false;
      this.backbutton = false;
      this.LoadYears();
      this.LoadMonths();
      this.LoadRegions();
    }
    else {
      //this.istable = true;
      //this.istable1 = true;
      //this.istable2 = true;
      this.monthdata = true;
      this.yeardata = true;
      this.LoadDetails();
      this.LoadDetails1();
    }    
  }

  Back() {
    this.LoadDetails();  
  }

  get qualty() { return this.DepositorForm.controls; }
  get inspection() { return this.InspectionForm.controls; }
 
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadDetails();
    params.api.setRowData(this.StockDetails);

  }

  BindData1(params) {
    this.gridApi_YearPlan = params.api;
    this.gridColumnApi_YearPlan = params.columnApi;
    //this.LoadDetails();
    params.api.setRowData(this.StockDetails1);

  }

  LoadYears() {
    this.qualty.month.setValue(null);
    this.qualty.regionname.setValue(null);
    this.qualty.districts.setValue(null);
    this.qualty.WHtype.setValue(null);
    this.yearlist = [];
    this.monthlist = [];
    this.regionlist = [];
    this.distlist = [];
    this.WHTypelist = [];
    this.service.getData("GetInspectionYears").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.yearlist = data.Details;
      }
    },
      error => console.log(error));
  }
  
  LoadMonths() {
    this.qualty.regionname.setValue(null);
    this.qualty.districts.setValue(null);
    this.qualty.WHtype.setValue(null);
    this.monthlist = [];
    this.regionlist = [];
    this.distlist = [];
    this.WHTypelist = [];
    this.service.getData("GetInspectionMonths").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.monthlist = data.Details;
      }
    },
      error => console.log(error));
  }
  LoadDetails() {
    //this.showloader = false;
    this.StockDetails = [];
    const req = new InputRequest();  
    req.INPUT_03 = this.qualty.year.value;
    req.INPUT_04 = this.qualty.month.value;
    //req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);
    this.service.postData(req, "GetMonthWiseAbstract").subscribe(data => {
      //this.showloader = false;
      this.istable = true;
      this.istable1 = false;
      this.yeardata = false;
      this.backbutton = false;
      this.monthdata = true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        this.pdfbtn1 = false;
        this.StockDetails = data.Details;        
        this.gridApi.setRowData(this.StockDetails);
        //this.reloadCurrentRoute();
        //console.log(this.StockDetails);

      }
      else {
        this.pdfbtn = false;
        this.pdfbtn1 = false;
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(this.StockDetails);
       
      }

    },
      error => console.log(error));
  }

  LoadRegions() {

    this.qualty.districts.setValue(null);
    this.qualty.WHtype.setValue(null);
    this.regionlist = [];
    this.distlist = [];
    this.WHTypelist = [];
    this.istable = false;
    this.istable1 = false;
    this.backbutton = false;

    //this.showloader = true;
    this.service.getData("GetInsRegions").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.regionlist = data.Details;
      }
    },
     error => console.log(error));
 }

 LoadDistricts() {

    this.qualty.WHtype.setValue(null);
    this.distlist = [];
    this.WHTypelist = [];
    this.istable = false;
    this.istable1 = false;
    this.yeardata = true;
    this.monthdata = false;
    this.backbutton = false;
    //this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "104";
    req.INPUT_01 = this.qualty.regionname.value;
    
    this.service.postData(req, "GetDistandWHType").subscribe(data => {
     
      //this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.distlist = data.Details;
        this.istable1 = true;
      }

    },
      error => console.log(error));
  }

  LoadWareHouses() {

    this.qualty.WHtype.setValue(null);
    this.WHTypelist = [];
    this.istable = false;
    this.istable1 = false;
    this.yeardata = true;
    this.monthdata = false;
    this.backbutton = false;
    //this.showloader = true;
    const req = new InputRequest();  
    req.TYPEID = "105";
    req.INPUT_01 = this.qualty.regionname.value;
    req.INPUT_02 = this.qualty.districts.value;
    this.service.postData(req, "GetDistandWHType").subscribe(data => {
      //this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.WHTypelist = data.Details;
        this.istable1 = true;
      }

    },
      error => console.log(error));
  }

  LoadDetails1() {
    //this.showloader = false;
    this.StockDetails1 = [];
    const req = new InputRequest();  
    req.INPUT_02 = this.qualty.year.value;
    req.INPUT_03 = this.qualty.WHtype.value;
    req.INPUT_04 = this.qualty.regionname.value;
    req.INPUT_05 = this.qualty.districts.value;
    //req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);

    this.service.postData(req, "GetAnnualInspectionPlan").subscribe(data => {
      //this.showloader = false;
      this.istable = false;
      this.istable1 = true;
      this.yeardata = true;
      this.monthdata = false;
      this.backbutton = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn1 = true;
        this.pdfbtn = false;
        this.StockDetails1 = data.Details;
        
        this.gridApi_YearPlan.setRowData(this.StockDetails1);
        //this.reloadCurrentRoute();
        //console.log(this.StockDetails1);

      }
      else {
        this.pdfbtn = false;
        this.pdfbtn1 = false;
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi_YearPlan.setRowData(this.StockDetails1);
       
      }

    },
      error => console.log(error));


  }
   LoadInspectionDetails() {
     //this.showloader = false;
     this.InspectionDetails = [];
     const req = new InputRequest();  
     req.INPUT_02 = this.qualty.year.value;
     req.INPUT_03 = this.qualty.WHtype.value;
     req.INPUT_04 = this.qualty.regionname.value;
     req.INPUT_05 = this.qualty.districts.value;
     //req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);

     this.service.postData(req, "GetAnnualInspectionPlan").subscribe(data => {
       //this.showloader = false;
       this.istable = false;
       this.istable1 = true;
       this.yeardata = false;
       this.monthdata = true;
       this.backbutton = true;
       if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
         this.pdfbtn = true;
         this.pdfbtn1 = false;
         this.StockDetails1 = data.Details;
        
         this.gridApi_YearPlan.setRowData(this.StockDetails1);
         //console.log(this.StockDetails1);

       }
       else {
         this.pdfbtn = false;
         this.pdfbtn1 = false;      
         this.gridApi_YearPlan.setRowData(this.StockDetails1);
       
       }

     },
       error => console.log(error));


   }
   LoadInspectionPendingDetails() {
     //this.showloader = false;
     this.InspectionDetails = [];
     const req = new InputRequest();  
     req.DIRECTION_ID = "25",
     req.TYPEID = "114"
     req.INPUT_02 = this.qualty.year.value;
     req.INPUT_03 = this.qualty.WHtype.value;
     req.INPUT_04 = this.qualty.regionname.value;
     req.INPUT_05 = this.qualty.districts.value;
     //req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);
   this.service.postData(req, "VIWareHousesDetails").subscribe(data => {
       //this.showloader = false;
       this.istable = false;
       this.istable1 = true;
       this.yeardata = false;
       this.monthdata = true;
       this.backbutton = true;
       if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
         this.pdfbtn = true;
         this.pdfbtn1 = false;
         this.StockDetails1 = data.Details;
         this.gridApi_YearPlan.setRowData(this.StockDetails1);
         //console.log(this.StockDetails1);

       }
       else {
         this.pdfbtn = false;
         this.pdfbtn1 = false;
         //Swal.fire('warning', data.StatusMessage, 'warning');
         this.gridApi_YearPlan.setRowData(this.StockDetails1);
       
       }

     },
       error => console.log(error));


  }


  makegen1CellClicked(event) {
    if (this.IsPerView == "1") {
      if (event.node.selected == true) {
        this.rowseledted = {};
        this.rowseledted = event.data;
        this.InspectionForm.controls.whid.setValue(event.node.data.warehousE_CODE);
        this.InspectionForm.controls.gen1inspectionid.setValue(event.node.data.g1_INSPECTION_ID);
        this.InspectionForm.controls.gen1month.setValue(event.node.data.generaL1_MONTH);
        this.loadScheduleList();
        this.LoadQuestions();
        this.LoadATRResponse();
        this.LoadImageVideosList();
      }
    }
    
    }
    makegen2CellClicked(event) {
    
      if (this.IsPerView == "1") {
  
        if (event.node.selected == true) {
          this.rowseledted = {};
          this.rowseledted = event.data;
          //this.rowseledted = event.data;  
          //this.viewModal.show();
          this.InspectionForm.controls.whid.setValue(event.node.data.warehousE_CODE);
          this.InspectionForm.controls.gen2inspectionid.setValue(event.node.data.g2_INSPECTION_ID);
          this.InspectionForm.controls.gen2month.setValue(event.node.data.generaL2_MONTH);
          this.loadScheduleList();
          this.LoadQuestions();
          this.LoadATRResponse();
          this.LoadImageVideosList();
        }
      }
      
      }

    makeTech1CellClicked(event) {
    
      if (this.IsPerView == "1") {
  
        if (event.node.selected == true) {
          this.rowseledted = {};
          this.rowseledted = event.data;
          //this.rowseledted = event.data;  
          //this.viewModal.show();
          this.InspectionForm.controls.whid.setValue(event.node.data.warehousE_CODE);
          this.InspectionForm.controls.tech1inspectionid.setValue(event.node.data.t1_INSPECTION_ID);
          this.InspectionForm.controls.tech1month.setValue(event.node.data.technicaL1_MONTH);
          this.loadScheduleList();
          this.LoadQuestions();
          this.LoadATRResponse();
          this.LoadImageVideosList();
        }
      }
      
      }
      makeTech2CellClicked(event) {
    
        if (this.IsPerView == "1") {
    
          if (event.node.selected == true) {
            this.rowseledted = {};
            this.rowseledted = event.data;
            //this.rowseledted = event.data;  
            //this.viewModal.show();
            this.InspectionForm.controls.whid.setValue(event.node.data.warehousE_CODE);
            this.InspectionForm.controls.tech21inspectionid.setValue(event.node.data.t2_INSPECTION_ID);
            this.InspectionForm.controls.tech2month.setValue(event.node.data.technicaL2_MONTH);
            this.loadScheduleList();
            this.LoadQuestions();
            this.LoadATRResponse();
            this.LoadImageVideosList();
          }
        }
        
        }
        makeadd1CellClicked(event) {
    
          if (this.IsPerView == "1") {
      
            if (event.node.selected == true) {
              this.rowseledted = {};
              this.rowseledted = event.data;
              //this.rowseledted = event.data;  
              //this.viewModal.show();
              this.InspectionForm.controls.whid.setValue(event.node.data.warehousE_CODE);
              this.InspectionForm.controls.add1inspectionid.setValue(event.node.data.additiongeN_INSPECTION_ID);
              this.InspectionForm.controls.add1month.setValue(event.node.data.additiongeN_MONTH);
              this.loadScheduleList();
              this.LoadQuestions();
              this.LoadATRResponse();
              this.LoadImageVideosList();
            }
          }
          
          }
          makeadd2CellClicked(event) {
    
            if (this.IsPerView == "1") {
        
              if (event.node.selected == true) {
                this.rowseledted = {};
                this.rowseledted = event.data;
                //this.rowseledted = event.data;  
                //this.viewModal.show();
                this.InspectionForm.controls.whid.setValue(event.node.data.warehousE_CODE);
                this.InspectionForm.controls.add2inspectionid.setValue(event.node.data.additiontecH_INSPECTION_ID);
                this.InspectionForm.controls.add2month.setValue(event.node.data.additiontecH_MONTH);
               this.loadScheduleList();
               this.LoadQuestions();
               this.LoadATRResponse();
               this.LoadImageVideosList();
              }
            }
            
            }

            makeCellClicked(event) {

                if (event.node.selected == true) {
                  this.rowseledted = {};
                  this.rowseledted = event.data;
                 this.LoadInspectionPendingDetails();
                 //this.viewModal.show();
                 
              }
              
              }
              makecomCellClicked(event) {

                if (event.node.selected == true) {
                  this.rowseledted = {};
                  this.rowseledted = event.data;
                 this.LoadInspectionDetails();
              }
              
              }
              maketechCellClicked(event) {

                if (event.node.selected == true) {
                  this.rowseledted = {};
                  this.rowseledted = event.data;
                 this.LoadInspectionPendingDetails();
                 //this.viewModal.show();
                 
              }
              
              }
              maketechcomCellClicked(event) {

                if (event.node.selected == true) {
                  this.rowseledted = {};
                  this.rowseledted = event.data;
                 this.LoadInspectionDetails();
              }
              
              }
              makeaddCellClicked(event) {

                if (event.node.selected == true) {
                  this.rowseledted = {};
                  this.rowseledted = event.data;
                 this.LoadInspectionPendingDetails();
                 //this.viewModal.show();
                 
              }
              
              }
              makeaddtechCellClicked(event) {

                if (event.node.selected == true) {
                  this.rowseledted = {};
                  this.rowseledted = event.data;
                 this.LoadInspectionDetails();
              }
              
              }
                   
 
  loadScheduleList() {
    const req = new InputRequest();
    req.INPUT_01 = this.InspectionForm.controls.whid.value;
    req.INPUT_02 = this.DepositorForm.controls.year.value;
    //req.INPUT_03 = this.DepositorForm.controls.month.value;
    req.INPUT_03 = this.makegen1CellClicked ? this.InspectionForm.controls.gen1month.value : 
    this.makegen2CellClicked ? this.InspectionForm.controls.gen2month.value :
    this.makeTech1CellClicked ? this.InspectionForm.controls.tech1month.value :
    this.makeTech2CellClicked ? this.InspectionForm.controls.tech2month.value :
    this.makeadd1CellClicked ? this.InspectionForm.controls.add1month.value :
    this.makeadd2CellClicked ? this.InspectionForm.controls.add2month.value : "";
    req.INPUT_04 = this.InspectionForm.controls.general1.value ? "1" : 
    this.InspectionForm.controls.general2.value ? "2" : 
    this.InspectionForm.controls.technical1.value ? "1" : 
    this.InspectionForm.controls.technical2.value ? "2" :
    this.InspectionForm.controls.additional1.value ? "ADDITIONAL GENERAL" : 
    this.InspectionForm.controls.additional2.value ? "ADDITIONAL TECHNICAL" : "";
    //req.INPUT_05 = "GENERAL";
    req.INPUT_05 = this.InspectionForm.controls.insgeneral.value ? "GENERAL" :
    this.InspectionForm.controls.instechnical.value ? "TECHNICAL" :
    this.InspectionForm.controls.insadditional.value ? "ADDITIONAL" : "";
    
    this.service.postData(req, "GetScheduleDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        let result = data.Details[0];
        this.Scheduledmonth = (result.inspectioN_SCHE_MONTH);
        this.Inspectedmonth = (result.inspectioN_SCHE_DATE);
        this.whname = (result.warehousE_NAME);
        this.fvtype = (result.fV_INSPECTION);
        this.preferredby = (result.emP_NAME);
        this.Designation = (result.designation);
        this.viewModal.show();
        this.istable1 = true;
      }
      else
        console.log(data);
        this.viewModal.show();
        this.istable1 = true;
        
        
    },

      error => console.log(error));
  }

  loadTechScheduleDetails() {
    const req = new InputRequest();  
    req.INPUT_01 = this.InspectionForm.controls.whid.value;
    req.INPUT_02 = this.DepositorForm.controls.year.value;
    req.INPUT_03 = this.DepositorForm.controls.month.value;
    req.INPUT_04 = this.InspectionForm.controls.technical1.value ? "1" : this.InspectionForm.controls.technical2.value;
    req.INPUT_05 = "TECHNICAL";
    this.service.postData(req, "GetScheduleDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Scheduledmonth = (data.Details[0].inspectioN_SCHE_MONTH);
        this.Inspectedmonth = (data.Details[0].atrS_COMPLETED_MONTH);
        this.whname = (data.Details[0].warehousE_NAME);
        this.fvtype = (data.Details[0].fV_INSPECTION);
        this.preferredby = (data.Details[0].emP_NAME);
        this.Designation = (data.Details[0].designation);
        this.viewModal.show();
        this.istable1 = true;
      }
      else
        console.log(data);
        this.viewModal.show();
        this.istable1 = true;
    },

      error => console.log(error));
      
  }
  AdditionalScheduleDetails() {
    const req = new InputRequest();  
    req.INPUT_01 = this.InspectionForm.controls.whid.value;
    req.INPUT_02 = this.DepositorForm.controls.year.value;
    req.INPUT_03 = this.DepositorForm.controls.month.value;
    req.INPUT_04 = this.InspectionForm.controls.additional1.value ? "1" : this.InspectionForm.controls.additional2.value;
    req.INPUT_05 = "ADDITIONAL";
    this.service.postData(req, "GetScheduleDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Scheduledmonth = (data.Details[0].inspectioN_SCHE_MONTH);
        this.Inspectedmonth = (data.Details[0].atrS_COMPLETED_MONTH);
        this.whname = (data.Details[0].warehousE_NAME);
        this.fvtype = (data.Details[0].fV_INSPECTION);
        this.preferredby = (data.Details[0].emP_NAME);
        this.Designation = (data.Details[0].designation);
        this.viewModal.show();
        this.istable1 = true;
      }
      else
        console.log(data);
        this.viewModal.show();
        this.istable1 = true;
    },

      error => console.log(error));
      
  }

  LoadQuestions() {

    this.istable = false;
    this.istable1 = false;
    //this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_02 = this.InspectionForm.controls.whid.value;
    //req.INPUT_03 = this.InspectionForm.controls.gen1inspectionid.value;
    req.INPUT_03 = this.makegen1CellClicked ? this.InspectionForm.controls.gen1inspectionid.value : 
    this.makegen2CellClicked ? this.InspectionForm.controls.gen2inspectionid.value :
    this.makeTech1CellClicked ? this.InspectionForm.controls.tech1inspectionid.value :
    this.makeTech2CellClicked ? this.InspectionForm.controls.tech21inspectionid.value :
    this.makeadd1CellClicked ? this.InspectionForm.controls.add1inspectionid.value :
    this.makeadd2CellClicked ? this.InspectionForm.controls.add2inspectionid.value : "";
    this.service.postData(req, "GetQuestionariesResponse").subscribe(data => {
     
      //this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Questionslist = data.Details;
      }

    },
      error => console.log(error));
  }
  
  LoadATRResponse() {

    this.istable = false;
    this.istable1 = false;
    //this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_02 = this.InspectionForm.controls.whid.value;;
    //req.INPUT_03 = this.InspectionForm.controls.gen1inspectionid.value;
    req.INPUT_03 = this.makegen1CellClicked ? this.InspectionForm.controls.gen1inspectionid.value : 
    this.makegen2CellClicked ? this.InspectionForm.controls.gen2inspectionid.value :
    this.makeTech1CellClicked ? this.InspectionForm.controls.tech1inspectionid.value :
    this.makeTech2CellClicked ? this.InspectionForm.controls.tech21inspectionid.value :
    this.makeadd1CellClicked ? this.InspectionForm.controls.add1inspectionid.value :
    this.makeadd2CellClicked ? this.InspectionForm.controls.add2inspectionid.value : "";
    this.service.postData(req, "GetATRStatusResponse").subscribe(data => {
      //this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.ATRslist = data.Details;
      }
    },
      error => console.log(error));
  }

  LoadImageVideosList() {
    this.istable = false;
    this.istable1 = false;
    //this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_02 = this.InspectionForm.controls.whid.value;
    req.INPUT_03 = this.makegen1CellClicked ? this.InspectionForm.controls.gen1month.value : 
    this.makegen2CellClicked ? this.InspectionForm.controls.gen2month.value :
    this.makeTech1CellClicked ? this.InspectionForm.controls.tech1month.value :
    this.makeTech2CellClicked ? this.InspectionForm.controls.tech2month.value :
    this.makeadd1CellClicked ? this.InspectionForm.controls.add1month.value :
    this.makeadd2CellClicked ? this.InspectionForm.controls.add2month.value : "";
    //req.INPUT_03 = this.DepositorForm.controls.month.value;
    //req.INPUT_04 = this.InspectionForm.controls.gen1inspectionid.value;
    req.INPUT_04 = this.makegen1CellClicked ? this.InspectionForm.controls.gen1inspectionid.value : 
    this.makegen2CellClicked ? this.InspectionForm.controls.gen2inspectionid.value :
    this.makeTech1CellClicked ? this.InspectionForm.controls.tech1inspectionid.value :
    this.makeTech2CellClicked ? this.InspectionForm.controls.tech21inspectionid.value :
    this.makeadd1CellClicked ? this.InspectionForm.controls.add1inspectionid.value :
    this.makeadd2CellClicked ? this.InspectionForm.controls.add2inspectionid.value : "";
    this.service.postData(req, "GetImagesVideosList").subscribe(data => {
      //this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        //this.ImgVideoslist = data.Details;
        this.ImgVideoslist = (data.Details[0].inspectioN_ID);
        this.video1 = (data.Details[0].videO_PART1);
        this.video2 = (data.Details[0].videO_PART2);
        this.video3 = (data.Details[0].videO_PART3);
        this.video4 = (data.Details[0].videO_PART4);
        this.video5 = (data.Details[0].videO_PART5);
        this.insepectiondate = (data.Details[0].inspecteD_DATE);
      }
    },
      error => console.log(error));
  }

  ExportToExcel() {
    if(this.istable = true) {
    this.gridApi.exportDataAsCsv();
  }
  else {
    this.gridApi_YearPlan.exportDataAsCsv();
  }
  }

  GetDetails() {
    this.isSubmit = true;
    this.isSubmit1 = false;
    this.StockDetails = [];
    //this.StockDetails1 = [];
    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      if (!this.qualty.year.value) {
        Swal.fire("warning", "Select Year", "warning");
        return false;
      }

      if (this.DepositorForm.invalid) {
        return false;
      }
      this.LoadDetails();

    }
    else {

       if (!this.qualty.month.value) {
         Swal.fire("warning", "Select Month", "warning");
         return false;
       }

      this.LoadDetails();

    }
  }

  GetDetails_Yearplan() {
    this.isSubmit = false;
    this.isSubmit1 = true;
    //this.StockDetails = [];
    this.StockDetails1 = [];
    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      if (!this.qualty.year.value) {
        Swal.fire("warning", "Select Year", "warning");
        return false;
      }

      if (this.DepositorForm.invalid) {
        return false;
      }
      this.LoadDetails1();

    }
    
    else {

       if (!this.qualty.month.value) {
         Swal.fire("warning", "Select Month", "warning");
         return false;
       }
      
      if (!this.qualty.region.value) {
        Swal.fire("warning", "Select Region", "warning");
        return false;
      }
      if (!this.qualty.districts.value) {
        Swal.fire("warning", "Select District", "warning");
        return false;
      }
      if (!this.qualty.WHtype.value) {
        Swal.fire("warning", "Select WareHouse Type", "warning");
        return false;
      }


      if (this.DepositorForm.invalid) {
        return false;
      }

      this.LoadDetails1();

    }
  }

  Downloadpdf() {

    //this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "13";
    req.TYPEID = "MONTH_WISE_ABSTRACT_REPORT"
    req.INPUT_02 = this.workLocationCode;
    req.INPUT_03 = this.qualty.year.value;
    req.INPUT_04 = this.qualty.month.value;
    
    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      //this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "VirtualInspectionMonthAbstract" + ".pdf";
        document.body.appendChild(l);
        l.click();
        document.body.removeChild(l);

        //console.log(data.Details);Base64pdf
        //this.fillPDFData(data.Details[0])
      }
      else
        Swal.fire('warning', data.Reason, 'warning');

    },
      error => console.log(error));


  }
  Downloadpdf1() {

    //this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID = "13";
    req.TYPEID = "ANNUAL_ABSTRACT_REPORT"

    req.INPUT_02 = this.qualty.year.value;
    req.INPUT_03 = this.qualty.WHtype.value;
    req.INPUT_04 = this.qualty.regionname.value;
    req.INPUT_05 = this.qualty.districts.value;
    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      //this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "VirtualInspectionYearlyPlanAbstract" + ".pdf";
        document.body.appendChild(l);
        l.click();
        document.body.removeChild(l);

        //console.log(data.Details);Base64pdf
        //this.fillPDFData(data.Details[0])
      }
      else
        Swal.fire('warning', data.Reason, 'warning');

    },
      error => console.log(error));


  }


}