import { Component, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';

@Component({
  selector: 'app-internal-moment',
  templateUrl: './internal-moment.component.html',
  styleUrls: ['./internal-moment.component.css']
})
export class InternalMomentComponent implements OnInit {
  @ViewChild('agGrid') agGrid: AgGridAngular;
  showloader: boolean = false;
  isSubmit: boolean = false;
  DepForm: FormGroup;
  tokens: any = [];
  commodities: any = [];
  godowns: any = [];
  comartments: any = [];
  stacktypes: any = [];
  stacks: any = [];

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  isTable: boolean = false;
  SETag: boolean = false;
  SVTag: boolean = false;
  gridColumnApi: any = [];
  gridApi: any = [];
  public rowseledted: object;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  htcomlist: string[] = [];
  htserlist: string[] = [];
  htpriclist: string[] = [];

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Registration Name', width: 300, field: 'registratioN_NAME', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "registratioN_NAME", headerTooltip: "Registration Name",
    },
    { headerName: 'Commodity Group', width: 100, field: 'commoditY_GROUP', }, 
    { headerName: 'Commodity Name', width: 150, field: 'commodity', },
    { headerName: 'Variety Name', width: 150, field: 'varietY_NAME', },
    
    { headerName: 'Godown Name', width: 100, field: 'godowN_NAME', },
    { headerName: 'Compartment Name', width: 150, field: 'compartmenT_NAME', },
    { headerName: 'Stack Name', width: 150, field: 'stacK_NAME', },
  
    { headerName: 'No Of Bags', width: 100, field: 'bags', }, 
    { headerName: 'Weight', width: 150, field: 'weight', },
    { headerName: 'Booking Id', width: 200, field: 'bookinG_ID',}, 


  ];

  constructor( private datef: CustomDateParserFormatter,private router: Router, private service: CommonServices, private formBuilder: FormBuilder) {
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
     
      AddRemarks:['', Validators.required],
      stackings: new FormArray([
        this.formBuilder.group({
          GodownName: [null, Validators.required],
          CompartmentName: [null, Validators.required],
          StackType: [null],
          StackName: [null, Validators.required],
          BagsCnt: ['', Validators.required],
          VWeight: [''],
        })
      ])
    });
  }


  NgbDateStruct: any;
  ngOnInit(): void {
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
    //this.LoadGodowns(); 
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;

    this.LoadTokens();
  }

  get dep() { return this.DepForm.controls; }
  get s() { return this.dep.stackings as FormArray; }

  AddStack() {
    this.s.push(this.formBuilder.group({
      GodownName: [null, Validators.required],
      CompartmentName: [null, Validators.required],
      StackType: [null],
      StackName: [null, Validators.required],
      BagsCnt: ['', Validators.required],
      VWeight: [''],
    }));
  }

  RemoveStack(index) {
    this.s.removeAt(index);
  }

  LoadTokens() {
    this.showloader = true;
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode }

    this.service.postData(obj, "GetPeriodicQCDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.tokens = data.Details;
        this.gridApi.setRowData(this.tokens);
      }
      else {

        console.log(data.StatusMessage);
        this.gridApi.setRowData(this.tokens);

      }
    },
      error => console.log(error));
  }
 


  makeCellClicked(event) {


    if (this.IsPerAdd == "1") {
      if (event.node.selected == true) {
        this.SVTag=false;
        this.SETag=false;
        this.rowseledted = {};
        this.isTable = true;

        this.rowseledted = event.node.data;
        this.ClearBookingDatails();
        
        this.s.controls[0].patchValue({ BagsCnt: event.node.data.bags,VWeight: event.node.data.weight, });
        this.LoadGodowns();
      }
     
    }
  }
  

 

  GetTokenInfo(event) {
    this.ClearBookingDatails();
    this.dep.CommodityName.setValue(null);
    this.commodities = [];
    if (event) {
      this.showloader = true;
      let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": event }

      this.service.postData(obj, "GetStackTokenInfo").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.commodities = data.Details;
        }
      },
        error => console.log(error));
    }
  }

 

 

  ClearBookingDatails() {
    this.DepForm.reset();
    this.htserlist = [];
    this.htpriclist = [];
    this.comartments = [];
    this.stacks = [];
    this.s.reset();
    this.s.clear();

    this.s.push(this.formBuilder.group({
      GodownName: [null, Validators.required],
      CompartmentName: [null, Validators.required],
      StackType: [null],
      StackName: [null, Validators.required],
      BagsCnt: ['', Validators.required],
      VWeight: [''],
    }));

  }

  GetCompartmentInfo(event, ind) {
    this.comartments = [];
    this.stacks = [];

    this.s.controls[ind].patchValue({
      CompartmentName: null,
      StackType: null,
      StackName: null,
    
    });

    if (event) {
      this.showloader = true;
      let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode, "INPUT_02": event , "INPUT_03": 'INTERNAL' }

      this.service.postData(obj, "GetCompartments").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.comartments = data.Details;
        }
      },
        error => console.log(error));
    }
  }

  GetStacksInfo(event, ind) {
    this.stacks = [];
    this.s.controls[ind].patchValue({
      StackType: null,
      StackName: null,
      
    });

    if (event) {
      this.showloader = true;
      let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode, "INPUT_02": this.s.value[ind].GodownName, "INPUT_03": event, "INPUT_04": 'INTERNAL' }

      this.service.postData(obj, "GetStacks").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.stacks = data.Details;
        }
      },
        error => console.log(error));
    }
  }

  SaveStacking() {
    this.isSubmit = true;
    

    const rowsleted = this.rowseledted as any;
    
    let glist: string[] = [];
    let clist: string[] = [];
    let slist: string[] = [];
 
    
    glist.push(this.s.value[0].GodownName);
      clist.push(this.s.value[0].CompartmentName);
      slist.push(this.s.value[0].StackName);
     
    
    this.showloader = true;
    const req = new InputRequest();  
    const bcount: string = rowsleted.booking_count;
     
    req.INPUT_01 =   rowsleted.registratioN_ID;
    req.INPUT_02 =   rowsleted.bookinG_ID;
    req.INPUT_03 =  rowsleted.commoditY_ID;
    req.INPUT_04 =   rowsleted.godowN_ID;
    req.INPUT_05 =   rowsleted.compartmenT_ID;
    req.INPUT_06 =   rowsleted.stacK_ID;
    req.INPUT_07 =  rowsleted.warehousE_ID;
    req.INPUT_08 = glist.join(',');
    req.INPUT_09 = clist.join(',');
    req.INPUT_10 = slist.join(',');
    req.INPUT_11 =  this.dep.AddRemarks.value;
    req.INPUT_12 = rowsleted.variety;

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";-
    this.service.postData(req, "INTERNALMovement").subscribe(data => {
      this.showloader = false;
 
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', data.StatusMessage, 'success');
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


  

  LoadGodowns() {
    this.showloader = true;
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode }

    this.service.postData(obj, "GetGodowns").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.godowns = data.Details;
      }
    },
      error => console.log(error));
  }

}
