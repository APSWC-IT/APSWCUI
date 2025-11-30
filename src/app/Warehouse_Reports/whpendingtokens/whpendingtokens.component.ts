import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
@Component({
  selector: 'app-whpendingtokens',
  templateUrl: './whpendingtokens.component.html',
  styleUrls: ['./whpendingtokens.component.css']
}) 
export class whpendingtokensComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  LogUserWorkLocationType: string = sessionStorage.getItem("logUserworkLocationtype");

  gridApi: any;
  gridApi1: any;
  gridColumnApi: any;
  gridColumnApi1: any;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public icons;
  showloader: boolean = false;
  WhCapacity:any=[];
  DepositorForm:FormGroup;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  columnDefs = [
    { headerName: 'Sr No',unSortIcon: false, width: 80, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'Region Name', width: 200, field: 'regioN_NAME'}, 
    { headerName: 'District Name', width: 200, field: 'districT_NAME'}, 
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME'},
    { headerName: 'Depositor Type', width: 160, field: 'depositoR_TYPE'},
    { headerName: 'Total Receipt In Tokens', width: 160, field: 'receipT_IN_GOODS_IN_REQUEST', onCellClicked: this.CountClick.bind(this,'receipT_IN_GOODS_IN_REQUEST'),cellRenderer: params => { return params.value == 'N/A' || params.value == '0' ? params.value : '<u style="color:blue">' + params.value + '</u>';}},
    {
      headerName: 'No of Pending Tokens at Receipt In', width: 220,
      children: [
        { headerName: 'Gate In', width: 160, field: 'receipT_IN_GATE_IN', onCellClicked: this.CountClick.bind(this,'receipT_IN_GATE_IN'),cellRenderer: params => { return params.value == 'N/A' || params.value == '0' ? params.value : '<u style="color:blue">' + params.value + '</u>';}},
        { headerName: 'Weighment In', width: 160, field: 'receipT_IN_WEIGHT_IN', onCellClicked: this.CountClick.bind(this,'receipT_IN_WEIGHT_IN'),cellRenderer: params => { return params.value == 'N/A' || params.value == '0' ? params.value : '<u style="color:blue">' + params.value + '</u>';}},
        { headerName: 'Dumping', width: 160, field: 'receipT_IN_DUMPING', onCellClicked: this.CountClick.bind(this,'receipT_IN_DUMPING'),cellRenderer: params => { return params.value == 'N/A' || params.value == '0' ? params.value : '<u style="color:blue">' + params.value + '</u>';}},
        { headerName: 'Weighment Out', width: 160, field: 'receipT_IN_WEIGHT_OUT', onCellClicked: this.CountClick.bind(this,'receipT_IN_WEIGHT_OUT'),cellRenderer: params => { return params.value == 'N/A' || params.value == '0' ? params.value : '<u style="color:blue">' + params.value + '</u>';}},
        { headerName: 'Gate Out', width: 160, field: 'receipT_IN_GATE_OUT', onCellClicked: this.CountClick.bind(this,'receipT_IN_GATE_OUT'),cellRenderer: params => { return params.value == 'N/A' || params.value == '0' ? params.value : '<u style="color:blue">' + params.value + '</u>';}},
        { headerName: 'Quantity Examination', width: 160, field: 'receipT_IN_QUANTITY_IN', onCellClicked: this.CountClick.bind(this,'receipT_IN_QUANTITY_IN'),cellRenderer: params => { return params.value == 'N/A' || params.value == '0' ? params.value : '<u style="color:blue">' + params.value + '</u>';}},
        { headerName: 'Quality Examination', width: 160, field: 'receipT_IN_QUALITY_IN', onCellClicked: this.CountClick.bind(this,'receipT_IN_QUALITY_IN'),cellRenderer: params => { return params.value == 'N/A' || params.value == '0' ? params.value : '<u style="color:blue">' + params.value + '</u>';}},
        { headerName: 'Stack In', width: 160, field: 'receipT_IN_STACK_IN', onCellClicked: this.CountClick.bind(this,'receipT_IN_STACK_IN'),cellRenderer: params => { return params.value == 'N/A' || params.value == '0' ? params.value : '<u style="color:blue">' + params.value + '</u>';}},
      ]
    },
    { headerName: 'Total Receipt Out Tokens', width: 160, field: 'issuE_GOODS_OUT_REQUEST', onCellClicked: this.CountClick.bind(this,'issuE_GOODS_OUT_REQUEST'),cellRenderer: params => { return params.value == 'N/A' || params.value == '0' ? params.value : '<u style="color:blue">' + params.value + '</u>';}},
    {
      headerName: 'No of Pending Tokens at Receipt Out', width: 220,
      children: [
        { headerName: 'Gate In', width: 160, field: 'issuE_GATE_IN', onCellClicked: this.CountClick.bind(this,'issuE_GATE_IN'),cellRenderer: params => { return params.value == 'N/A' || params.value == '0' ? params.value : '<u style="color:blue">' + params.value + '</u>';}},
        { headerName: 'Weighment In', width: 160, field: 'issuE_WEIGHT_IN', onCellClicked: this.CountClick.bind(this,'issuE_WEIGHT_IN'),cellRenderer: params => { return params.value == 'N/A' || params.value == '0' ? params.value : '<u style="color:blue">' + params.value + '</u>';}},
        { headerName: 'Weighment Out', width: 160, field: 'issuE_WEIGHT_OUT', onCellClicked: this.CountClick.bind(this,'issuE_WEIGHT_OUT'),cellRenderer: params => { return params.value == 'N/A' || params.value == '0' ? params.value : '<u style="color:blue">' + params.value + '</u>';}},
        { headerName: 'Stack Out', width: 160, field: 'issuE_STACK_OUT', onCellClicked: this.CountClick.bind(this,'issuE_STACK_OUT'),cellRenderer: params => { return params.value == 'N/A' || params.value == '0' ? params.value : '<u style="color:blue">' + params.value + '</u>';}},
        { headerName: 'Gate Out', width: 160, field: 'issuE_GATE_OUT', onCellClicked: this.CountClick.bind(this,'issuE_GATE_OUT'),cellRenderer: params => { return params.value == 'N/A' || params.value == '0' ? params.value : '<u style="color:blue">' + params.value + '</u>';}},
      ]
    },
  ];

  columnDefs1 = [
    { headerName: 'Sr No',unSortIcon: false, width: 80, cellRenderer: 'rowIdRenderer',floatingFilter:false },
    { headerName: 'Region Name', width: 200, field: 'regioN_NAME'}, 
    { headerName: 'District Name', width: 200, field: 'districT_NAME'}, 
    { headerName: 'Warehouse Name', width: 200, field: 'warehousE_NAME'},
    { headerName: 'Warehouse Type', width: 160, field: 'warehousE_TYPE'},
    { headerName: 'Depositor Type', width: 160, field: 'depositoR_TYPE'},
    { headerName: 'Token Number', width: 160, field: 'tokeN_NUMBER'},
    { headerName: 'Date Of Generation', width: 160, field: 'datE_OF_GENERATION'},
    { headerName: 'Transaction Type', width: 160, field: 'transactioN_TYPE'},
    { headerName: 'Pending Page', width: 160, field: 'pendinG_PAGE'},
  ];
  gridbool:boolean = true;
  CoundData:any=[];
  CountClick(i_clicked,event) { 
    debugger
    this.CoundData = [];
    this.showloader=true;
    const req= new InputRequest();
    this.gridbool = false;
    req.DIRECTION_ID = "62";
    req.TYPEID = "PENDING_TOKENS";
    req.INPUT_02 = event.node.data.depositoR_TYPE;
    req.INPUT_03 = i_clicked;
    req.INPUT_04 = event.node.data.warehousE_CODE;
    this.service.postData(req,"DepartmentReports").subscribe(data=> {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {       
        this.CoundData=data.Details;
        this.gridbool = false;
        this.gridApi1.setColumnDefs(this.columnDefs1); // 👈 force update column structure
        this.gridApi1.setRowData(this.CoundData);
      }
    },
    error => console.log(error)); 
  }
    
    constructor(private service: CommonServices,private router: Router,private formbuilder:FormBuilder) {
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
      suppressMovable: true,
      unSortIcon: true,
      editable: false,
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
  }
  get dep() { return this.DepositorForm.controls; }  
  ngOnInit(): void {
    debugger
    this.DepositorForm = this.formbuilder.group({      
      Region: [null, Validators.required],
      warehouseName: [null, Validators.required],
      dtype: [null]
    });
    this.LoadYears();
    this.LoadMonths();
    if(this.LogUserWorkLocationType == 'Regional')
    {
      this.RegionChange();
    }
  }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;      
    params.api.setRowData(this.WhCapacity);  
  }
  
  BindData1(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;      
    params.api.setRowData(this.CoundData);  
  }
  LoadDetails() {  
    this.showloader=true;
    const req= new InputRequest();
    this.gridbool = true;
    req.DIRECTION_ID = "41";
    req.TYPEID = "NON_SUBMISSION_TOKENS";
    req.INPUT_02 = this.dep.dtype.value;

    if(this.LogUserWorkLocationType == 'Regional')
    {
      req.INPUT_03 = this.workLocationCode;
    }
    else
    {
      req.INPUT_03 = this.dep.Region.value == "ALL" ? null : this.dep.Region.value;
    }
    
    if(this.LogUserWorkLocationType == 'Warehouse')
    {
      req.INPUT_04 = this.workLocationCode;
    }
    else
    {
      req.INPUT_04 = this.dep.warehouseName.value == "ALL" ? null : this.dep.warehouseName.value;
    }

    //req.INPUT_03 = this.dep.Region.value == "ALL" ? null : this.dep.Region.value;
    //req.INPUT_04 = this.dep.warehouseName.value == "ALL" ? null : this.dep.warehouseName.value;
    this.service.postData(req,"DepartmentReports").subscribe(data=> {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {       
        this.WhCapacity=data.Details;
        this.gridbool = true;
        this.gridApi.setColumnDefs(this.columnDefs);
        this.gridApi.setRowData(this.WhCapacity);
        //this.gridApi.setRowData(this.WhCapacity);
      }
    },
    error => console.log(error)); 
  }
  @ViewChild('table1') table1: ElementRef;
  @ViewChild('table2') table2: ElementRef;
  generateHTMLTableWithHighlight1(): string {
    const table = this.gridbool ? this.table1.nativeElement : this.table2.nativeElement;
    const rows = table.getElementsByTagName('tr');
    for (let i = 0; i < rows.length; i++) {
      const cells = rows[i].getElementsByTagName('td');
      const cellsh = rows[i].getElementsByTagName('th');
      for (let j = 0; j < cells.length; j++) {
        //cells[j].style.backgroundColor = 'grey';
        cells[j].style.border = '1px solid black';// Change color as per preference
        if (j != 0) {
          cells[j].style.textAlign = 'left';
        }
      }
      for (let j = 0; j < cellsh.length; j++) {
        cellsh[j].style.backgroundColor = '#808080';
        cellsh[j].style.color = 'white';
        cellsh[j].style.border = '1px solid black';// Change color as per preference
      }
    }
    return table.outerHTML;
  }
  ExportToExcel(): void {
      const htmlTable = this.generateHTMLTableWithHighlight1();
      const blob = new Blob([htmlTable], { type: 'application/vnd.ms-excel' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = !this.gridbool ? 'Pending-Token-Counts.xls' : 'Pending-Tokens.xls';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      window.location.href = this.service.sidemenuurl + '/whpendingtokens';
  }
  RegionChange() {
    debugger
    if(this.dep.Region.value == "ALL")
    {
      this.dep.warehouseName.patchValue("ALL");
      this.WLList = [];
    }
    else{
      this.dep.warehouseName.patchValue("");
      this.showloader = true;
      const req = new InputRequest();
      req.DIRECTION_ID = "50";
      req.TYPEID = "REGIONAL_OFFICE";
      req.INPUT_01 = "WAREHOUSE";
      if(this.LogUserWorkLocationType == 'Regional')
      {
        req.INPUT_02 = this.workLocationCode;
      }
      else
      {
        req.INPUT_02 = this.dep.Region.value == "ALL" ? null : this.dep.Region.value;
      }
      //req.INPUT_02 = this.dep.Region.value;
      this.WLList = [];
      this.service.postData(req, "DepartmentReports").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { 
          Swal.fire('warning', 'UnAuthorized User', 'warning'); 
          this.router.navigate(['/Login']); 
          return; 
        } 
        if (data.StatusCode == "100") 
        { 
          this.WLList = data.Details; 
        }
      },
      error => console.log(error));
    }
  }
  WLList: any[];
    yearlist:any;mothlist:any;
    LoadYears() {  
      this.showloader = true;
      const req = new InputRequest();  
      req.INPUT_01 = 'Years';
      req.INPUT_02 = this.workLocationCode;
  
      this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.yearlist = data.Details;  
        }  
      },
        error => console.log(error)); 
    }
   
  
    LoadMonths() {  
      this.showloader = true;
      const req = new InputRequest();  
      req.INPUT_01 = 'Months';
      req.INPUT_02 = this.workLocationCode;  
      this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.mothlist = data.Details;  
        }  
      },
        error => console.log(error));  
    }  
  
    BackClick()
    {
      this.gridbool = true;
    }
}
