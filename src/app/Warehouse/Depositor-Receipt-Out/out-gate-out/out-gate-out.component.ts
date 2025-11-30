import { Component, OnInit, ViewChild } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';

@Component({
  selector: 'app-out-gate-out',
  templateUrl: './out-gate-out.component.html',
  styleUrls: ['./out-gate-out.component.css']
})
export class OutGateOutComponent implements OnInit {

  @ViewChild('agGrid') agGrid: AgGridAngular;
  showloader: boolean = false;
  isSubmit: boolean = false;
  DepForm: FormGroup;
  tokens: any = [];

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  isTable: boolean = false;
  gridColumnApi: any = [];
  gridApi: any = [];
  public rowseledted: object;
  frameworkComponents: any;
  public components;
  public defaultColDef;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id"
    },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
    { headerName: 'Depositor Name', width: 200, field: 'regisratioN_NAME' },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },
    { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER' },
    // { headerName: 'Commodity Group', width: 150, field: 'commoditY_GROUP' },
    { headerName: "RO Number", width: 100, field: 'deliverY_ORDER_NUM', },
    { headerName: "Issue Date", width: 100, field: 'rO_DATE', },
    { headerName: 'Commodity Name', width: 200, field: 'commodity' },
    { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME' },
 
    { headerName: 'Contract Type', width: 100, field: 'contracT_TYPE_NAME' },
    // { headerName: 'Quantity Type', width: 250, field: 'quantitY_TYPE_NAME'  },
    // { headerName: 'No Of Bags/Weight', width: 250, field: 'nO_OF_BAGS'  }   


  ];

  constructor(private router: Router, private service: CommonServices, private formBuilder: FormBuilder) {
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
      //TokenNo: [null, Validators.required],
      MOT: [''],
      VehicleNO: [''],
      TruckType: [''],
      hours: ['', Validators.required],
      minutes: ['', Validators.required],
      ampm: ['', Validators.required],
    });

  }

  ngOnInit(): void {
    // this.LoadTokens();
  }
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;

    this.LoadTokens();
  }

  makeCellClicked(event) {
    if (this.IsPerAdd == "1") {
      if (event.node.selected == true) {
        this.rowseledted = {};
        this.isTable = true;

        this.rowseledted = event.node.data;

      }
    }
    this.Loadhoursminutes();

  }

  onSelectionChanged(event) {
    var rowCount = event.api.getSelectedNodes().length;
    //window.alert('selection changed, ' + rowCount + ' rows selected');
  }


  get dep() { return this.DepForm.controls; }

  LoadTokens() {
    this.showloader = true;
    let obj: any = { "TYPEID":"RO_GATE_OUT", "DIRECTION_ID":"108","USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode }

    this.service.postData(obj, "GetlitigationDetails").subscribe(data => {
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

  GetTokenInfo(event) {
    this.ClearDetails();
    if (event) {
      this.showloader = true;
      let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": event }

      this.service.postData(obj, "GetTokenInfo").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.FillDetails(data.Details[0]);
        }
      },
        error => console.log(error));
    }
  }

  ClearDetails() {
    this.dep.MOT.setValue('');
    this.dep.VehicleNO.setValue('');
    this.dep.TruckType.setValue('');
  }

  FillDetails(data) {
    this.dep.MOT.setValue(data.modE_OF_TRANSPORT_NAME);
    this.dep.VehicleNO.setValue(data.vehiclE_NUMBER);
  }

  SaveGateOut() {

    Swal.fire({
      title: 'Do you want to save the Gate Out Deatils ?',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Save',
      denyButtonText: `Don't save`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        this.Submitfinal();
        
      } else if (result.isDenied) {
        return false
      }
    })

  }
  Submitfinal()
  {
    
    this.isSubmit = true;

    // stop here if form is invalid
    if (this.DepForm.invalid) {
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();  
    const rowsleted = this.rowseledted as any;
    req.INPUT_01 = rowsleted.tokeN_ID;//this.dep.TokenNo.value;
    req.INPUT_02 = 'LOADED';//this.dep.TruckType.value;
    req.INPUT_03 = "2";//Receipt Out

    req.INPUT_04=this.dep.hours.value+":"+this.dep.minutes.value+" "+ this.dep.ampm.value;

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SaveGateOut").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Gate Out Deatils Saved Successfully !!!", 'success');
        //this.reloadCurrentRoute();
        window.location.href = this.service.sidemenuurl + '/Out_GateOut';
    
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

  
  
  pagechange(page){
    if(page == "gi")
    {
      //this.router.navigate(['/OutGateIn']);
      window.location.href = this.service.sidemenuurl + '/OutGateIn';
    }
    else if(page == "wi")
    {
      
      //this.router.navigate(['/OutWeighmentIn']);
      window.location.href = this.service.sidemenuurl + '/OutWeighmentIn';
    }
    else if(page == "so")
    {
      //this.router.navigate(['/StackOut']);
      window.location.href = this.service.sidemenuurl + '/StackOut';
     
    }
    else if(page == "wo")
    {
      
      //this.router.navigate(['/OutWeignmentOut']);
      window.location.href = this.service.sidemenuurl + '/OutWeignmentOut';
    }
    else if(page == "go")
    {
      
      //this.router.navigate(['/Out_GateOut']);
      window.location.href = this.service.sidemenuurl + '/Out_GateOut';
    }
     

    
  }



  hourslist:any[];
  minuteslist:any[];
  ampmlist:any[];
  Loadhoursminutes() {

    this.showloader = true;
    const req = new InputRequest();
   req.TYPEID="NUMBERS_GET";
   req.DIRECTION_ID="37";
  
   req.INPUT_01="12";
    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}  
      if (data.StatusCode == "100") {              
        this.hourslist = data.Details;
          }
          this.loadminut();
    },
      error => console.log(error)); 
  
  


  }
 
  loadminut()
  {

    this.showloader = true;
    const req = new InputRequest();
   req.TYPEID="NUMBERS_GET";
   req.DIRECTION_ID="37";
    req.INPUT_01="59";
    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}  
      if (data.StatusCode == "100") {              
        this.minuteslist = data.Details;
          }
          
    },
      error => console.log(error)); 
  }
}
