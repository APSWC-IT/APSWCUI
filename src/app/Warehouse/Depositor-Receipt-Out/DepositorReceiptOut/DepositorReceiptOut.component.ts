import { Component, OnInit, ViewChild, HostListener } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray,FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { DeleteButtnrenderComponent } from 'src/app/custome-directives/delete-buttnrender/delete-buttnrender.component';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { Observable } from 'rxjs';
import { map, startWith, skipWhile, tap } from 'rxjs/operators';
import { Console } from 'console';


interface Property {
  key: string;
  value: string;
}

@Component({
    selector: 'app-DepositorReceiptOut',
    templateUrl: './DepositorReceiptOut.component.html',
    styleUrls: ['./DepositorReceiptOut.component.css']
})
export class DepositorReceiptOutComponent implements OnInit {
    logUserrole: string = sessionStorage.getItem("logUserrole");
    isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
    logUsercode: string = sessionStorage.getItem("logUserCode");
    workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
    IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
    IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
    IsPerView: string = sessionStorage.getItem("IsPerView");
    logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

    showloader: boolean = false;
    activeCollapse: string;
    
    getCollapseIconClass(collapseId: string): string {
      return this.activeCollapse === collapseId ? 'fa fa-minus' : 'fa fa-plus';
    }
    toggleCollapse(collapseId: string){
      this.activeCollapse = this.activeCollapse === collapseId ? '' : collapseId;
      if(collapseId == 'collapse1')
        {
          this.LoadTrasnportStackIn();
      
        }
        else if(collapseId == 'collapse2')
        {
          this.outweighformWeighmentIn.wWeight.setValue("0");
        }
        else if(collapseId == 'collapse3')
        {
          this.depWeignmentOut.wWeight.setValue("0");
          this.depWeignmentOut.GunnyBagWeight.setValue("0");
          this.depWeignmentOut.NoOfBags.setValue("0");
        }
        else if(collapseId == 'collapse4')
        {
          this.LoadHTCompanyServices();
        }
        else if(collapseId == 'collapse5')
        {
        
        }
    }
    ngOnInit(): void {
      this.toggleCollapse('collapse1');
      //--------------------------------------------------------------------------------------------
      //Gate In Begin
      
      //Gate In End
      //--------------------------------------------------------------------------------------------
      //Weighment In Begin
      //Weighment In End
      //--------------------------------------------------------------------------------------------
      //Weighment Out Begin
      //Weighment Out End
      //--------------------------------------------------------------------------------------------
      //Stack Out New Begin
      //Stack Out New End
      //--------------------------------------------------------------------------------------------
    }

    constructor(private router: Router, private service: CommonServices, private formBuilder: FormBuilder) {
      if (!this.logUserrole || this.isPasswordChanged == "0") {
        this.router.navigate(['/Login']);
        return;
      }
      //Gate In Begin

      this.defaultColDefStackIn = {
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
  
      this.DepFormStackIn = this.formBuilder.group({
        MOTransport: [null, Validators.required],
        MOTransport1: [null, Validators.required],
        VehicleNo: ['', Validators.required],
        trucksheetNo: [''],
        TruckType: [''],
        hours: ['', Validators.required],
        minutes: ['', Validators.required],
        ampm: ['', Validators.required],
      });
  
      this.componentsStackIn = {
        rowIdRenderer: function (params) {
          return '' + (params.rowIndex + 1);
        },
      };
      
      //Gate In End
      //--------------------------------------------------------------------------------------------
      //Weighment In Begin

      this.frameworkComponentsWeighmentIn = {
        buttonRenderer:DeleteButtnrenderComponent ,
      }
  
      this.defaultColDefWeighmentIn = {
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
  
      this.OutWeighmentinFormWeighmentIn = this.formBuilder.group({
  
        deprecWeight: ['', Validators.required],
        wWeight: [''],
      });
  
  
      this.componentsWeighmentIn = {
  
        rowIdRenderer: function (params) {
  
          return '' + (params.rowIndex + 1);
        }
      }
  

      //Weighment In End
      //--------------------------------------------------------------------------------------------
      //Weighment Out Begin

      this.frameworkComponentsWeignmentOut = {
        buttonRendererWeignmentOut:DeleteButtnrenderComponent ,
      }
  
      this.defaultColDefWeignmentOut = {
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
  
      this.WehoutFormWeignmentOut = this.formBuilder.group({
        //Tknid: [null, Validators.required],
        GrossWeight: ['', Validators.required],
        Netweight: [''],
        tarevalue: [''],
        wWeight: [''],
        GunnyBagWeight: ['', Validators.required],
        NoOfBags: ['', Validators.required],
        NetweightC: ['', Validators.required],
        tareGunny: ['', Validators.required],
      
  
      });
  
      this.componentsWeignmentOut = {
        rowIdRenderer: function (params) {
          return '' + (params.rowIndex + 1);
        },
      };
     //Weighment Out End
      //--------------------------------------------------------------------------------------------
      //Gate Out Begin
      this.defaultColDefGateOut = {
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
  
      this.componentsGateOut = {
        rowIdRenderer: function (params) {
          return '' + (params.rowIndex + 1);
        },
      };
  
      this.DepFormGateOut = this.formBuilder.group({
        //TokenNo: [null, Validators.required],
        MOT: [''],
        VehicleNO: [''],
        TruckType: [''],
        hours: ['', Validators.required],
        minutes: ['', Validators.required],
        ampm: ['', Validators.required],
      });
  
  
      //Gate Out End
      //--------------------------------------------------------------------------------------------
      //Stack Out Begin
      this.frameworkComponents = {
        buttonRenderer: DeleteButtnrenderComponent,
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
  
      this.PreviewForm = this.formBuilder.group({
        PreviewArray: new FormArray([
          this.formBuilder.group({
            insurancE_VALUE: [''],
            godowN_ID: [''],
            godowN_NAME: [''],
            compartmenT_ID: [''],
            compartmenT_NAME: [''],
            stacK_ID: [''],
            stacK_NAME: [''],
            stacK_TYPE: [''],
            stacK_TYPE_NAME: [''],
            nO_OF_BAGS: [''],
            weight: [''],
            PQStatus: [''],
            PQDate: [''],
            Out_Bags: [''],
            Out_weight: [''],
            TransId: [''],
            StackinDate: [''],
            AvgGunnyWeight: [''],
            ExistingStatus: [''],
            commoditY_WEIGHT: [''],
            iS_SPILLAGE_BAG: [''],
            gC_GR_TYPE: [''],
            gaiN_LOSS: [''],
            commodity: [''],
          })
        ])
      });
      this.DepForm = this.formBuilder.group({
  
        HTCompanyName: [null],
        ServiceName: [null],
        BagWeight: [''],
        ServicePrice: [null],
        MarketValue: [null],
        GunnyBags: [''],
        trucksheetNo: [null, Validators.required],
        Search: [''],
        TokenGenerationDate:[''],
        stackings: new FormArray([
          this.formBuilder.group({
            insurancE_VALUE: [''],
            godowN_ID: [''],
            godowN_NAME: [''],
            compartmenT_ID: [''],
            compartmenT_NAME: [''],
            stacK_ID: [''],
            stacK_NAME: [''],
            stacK_TYPE: [''],
            stacK_TYPE_NAME: [''],
            nO_OF_BAGS: [''],
            weight: [''],
            PQStatus: [''],
            PQDate: [''],
            Out_Bags: [''],
            Out_weight: [''],
            TransId: [''],
            StackinDate: [''],
            AvgGunnyWeight: [''],
            ExistingStatus: [''],
            commoditY_WEIGHT: [''],
            iS_SPILLAGE_BAG: [''],
            gC_GR_TYPE: [''],
            gaiN_LOSS: [''],
            commodity: [''],
          })
        ]),
  
        SumStackDetails: new FormArray([
          this.formBuilder.group({
            godowN_ID: [''],
            godowN_NAME: [''],
            compartmenT_ID: [''],
            compartmenT_NAME: [''],
            stacK_ID: [''],
            stacK_NAME: [''],
            stacK_TYPE: [''],
            stacK_TYPE_NAME: [''],
            nO_OF_BAGS: [''],
            weight: [''],
            PQStatus: [''],
            PQDate: [''],
            Out_Bags: [''],
            Out_weight: [''],
            TransId: [''],
            StackinDate: [''],
            AvgGunnyWeight: [''],
            ExistingStatus: [''],
            commoditY_WEIGHT: [''],
            iS_SPILLAGE_BAG: [''],
            gC_GR_TYPE: [''],
            gaiN_LOSS: [''],
          })
        ])
      });
      //Stack Out End
    }

  //Gate In Begin
  @ViewChild('agGridStackIn') agGridStackIn: AgGridAngular; 
  @ViewChild('viewPreviewModalStackIn') public viewPreviewModalStackIn: ModalDirective;
   
  isSubmitStackIn: boolean = false;
  DepFormStackIn: FormGroup;
  public rowseledtedStackIn: object;
  public defaultColDefStackIn;
  columnDefsStackIn = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedStackIn.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id"
    },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
    { headerName: 'Depositor ID', width: 100, field: 'registratioN_ID', },
    { headerName: 'Depositor Name', width: 200, field: 'registratioN_NAME' },
    { headerName: 'Commidity Name', width: 200, field: 'commodity' },
    { headerName: "RO Number", width: 100, field: 'deliverY_ORDER_NUM', },
    { headerName: "Issue Date", width: 100, field: 'rO_DATE', },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },
    { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME' },
    { headerName: 'WRID', width:100, field: 'wM_TOKEN_ID',hide:true},
  ];

  DepositorrowDataStackIn = [];

  dipositorsStackIn: any = [];
  transportsStackIn: any = [];
  gridColumnApiStackIn: any = [];
  gridApiStackIn: any = [];
  frameworkComponentsStackIn: any;
  public componentsStackIn;
  selbookidsStackIn: string = "";
  seldepidsStackIn: string = "";
  seltokenidsStackIn: string = "";
  isTableStackIn: boolean = false;

  

  BindDataStackIn(params) {
    this.gridApiStackIn = params.api;
    this.gridColumnApiStackIn = params.columnApi;
    //params.api.setRowData(this.DepositorrowData);
    //this.gridApi.sizeColumnsToFit();
    this.LoadDepositorListStackIn()
  }
  tokenStackIn:any;
  makeCellClickedStackIn(event) {
    if (this.IsPerAdd == "1") {
      this.depStackIn.MOTransport.setValue(null);
      debugger
    this.depStackIn.MOTransport.patchValue(this.firstTransport);
    
      this.depStackIn.VehicleNo.setValue('');
      this.depStackIn.trucksheetNo.setValue('');
      if (event.node.selected) {
        this.rowseledtedStackIn = {};
        this.isTableStackIn = true;
        this.rowseledtedStackIn = event.node.data;

        this.tokenStackIn="";
        this.tokenStackIn=event.node.data.tokeN_ID;
      }
    }
    this.LoadhoursminutesStackIn();
  }
  
  hidepreviewStackIn() {
    
    this.viewPreviewModalStackIn.hide();
  }
 
  
  MO_TransportStackIn: string = "";
  Vehicle_NoStackIn: string = "";
  trucksheet_NoStackIn: string = "";
  typeStackIn:any;
  FillViewAgencyDetailsStackIn() {
   
    this.viewPreviewModalStackIn.show();
    
      this.MO_TransportStackIn = this.depStackIn.MOTransport.value.split(":")[1];
    this.Vehicle_NoStackIn = this.depStackIn.VehicleNo.value;
    this.trucksheet_NoStackIn =this.depStackIn.trucksheetNo.value;

  
   
    const rowsleted = this.rowseledtedStackIn as any;
    this.gitStackIn=  rowsleted.inserteD_ON.replace("T00:00:00", "")+" "+  this.depStackIn.hours.value+":"+this.depStackIn.minutes.value+" "+ this.depStackIn.ampm.value;
   }
   gitStackIn:any;

  get depStackIn() { return this.DepFormStackIn.controls; }

  getSelectedRowsStackIn(): void {
    const selectedNodes = this.agGridStackIn.api.getSelectedNodes();
    const selectedData = selectedNodes.map(node => node.data);
    this.selbookidsStackIn = selectedData.map(node => `${node.bookinG_ID}`).join(',');
    this.seltokenidsStackIn = selectedData.map(node => `${node.tokeN_ID}`).join(',');
    this.seldepidsStackIn = selectedData.map(node => `${node.registratioN_ID}`).join(',');
  }

  LoadDepositorListStackIn() {
    this.showloader = true;
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode }
    this.dipositorsStackIn = [];
    this.service.postData(obj, "GetReceiptOutDetails").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.dipositorsStackIn = data.Details;
        this.gridApiStackIn.setRowData(this.dipositorsStackIn);
      }
      else
        this.gridApiStackIn.setRowData(this.dipositorsStackIn);

    },
      error => console.log(error));
  }
  firstTransport: any;
  InpTransport: any;
  LoadTrasnportStackIn() {
    this.showloader = true;
    this.service.getData("GetTransportDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.transportsStackIn = data.Details;
        this.firstTransport = this.transportsStackIn[0].id + ":" + this.transportsStackIn[0].transport;
        this.InpTransport = this.transportsStackIn[0].transport;
        this.depStackIn.MOTransport1.patchValue(this.InpTransport);
      }
    },
      error => console.log(error));
  }
 

  SaveGateInDetailsStackIn(stype) {

    this.getSelectedRowsStackIn();
    this.isSubmitStackIn = true;
    const savetype: string = stype;
    if (!this.seltokenidsStackIn) {
      Swal.fire('warning', "Please Select the Token", 'warning');
      return false;
    }

    // stop here if form is invalid
    if (this.DepFormStackIn.invalid) {
      return false;
    }



    this.showloader = true;
    const req = new InputRequest();  
    const rowsleted = this.rowseledtedStackIn as any;
    req.INPUT_01 = this.seltokenidsStackIn;
    req.INPUT_02 = this.workLocationCode;
    req.INPUT_03 = this.depStackIn.VehicleNo.value;
    req.INPUT_04 = this.depStackIn.MOTransport.value.split(":")[0];
    req.INPUT_05 = 'EMPTY';//this.depStackOut.TruckType.value;
    req.INPUT_06 = "2";
    req.INPUT_07 = this.selbookidsStackIn;
    req.INPUT_08 = this.seldepidsStackIn;
    req.INPUT_09 = rowsleted.registratioN_TYPE;//registration type
    req.INPUT_10 = rowsleted.commoditY_ID;//commodity_id
    req.INPUT_11 = this.depStackIn.trucksheetNo.value;//commodity_id
    req.INPUT_13 = rowsleted.wM_TOKEN_ID;//wagon request id

    req.INPUT_14=this.depStackIn.hours.value+":"+this.depStackIn.minutes.value+" "+ this.depStackIn.ampm.value;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    console.log(req,'receipt out gate in');
    this.service.postData(req, "SaveGateIn").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Gate IN Deatils Saved Successfully !!!", 'success');
        if (savetype == 'save')
        {
          this.viewPreviewModalStackIn.hide();
          this.LoadDepositorListStackIn();
          this.LoadTokensWeighmentIn();
          this.DepFormStackIn.reset();
          this.isSubmitStackIn = false;
          this.isTableStackIn = false;
          //window.location.href = this.service.sidemenuurl + '/DepositorReceiptOut';
        }
        else
        {
          this.toggleCollapse('collapse2');
          this.viewPreviewModalStackIn.hide();
          this.LoadDepositorListStackIn();
          this.LoadTokensWeighmentIn();
          this.DepFormStackIn.reset();
          this.isSubmitStackIn = false;
          this.isTableStackIn = false;
        }
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }


  



  hourslistStackIn:any[];
  minuteslistStackIn:any[];
  ampmlistStackIn:any[];
  LoadhoursminutesStackIn() {

    this.showloader = true;
    const req = new InputRequest();
   req.TYPEID="NUMBERS_GET";
   req.DIRECTION_ID="37";
  
   req.INPUT_01="12";
    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}  
      if (data.StatusCode == "100") {              
        this.hourslistStackIn = data.Details;
          }
          this.loadminutStackIn();
    },
      error => console.log(error)); 
  
  


  }

  loadminutStackIn()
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
        this.minuteslistStackIn = data.Details;
          }
          
    },
      error => console.log(error)); 
  }
  //Gate In end

  //Weighment In Begin

    @ViewChild('viewPreviewModalWeighmentIn') public viewPreviewModalWeighmentIn: ModalDirective;
    OutWeighmentinFormWeighmentIn: FormGroup;
    frameworkComponentsWeighmentIn: any;
    public componentsWeighmentIn;
    gridColumnApiWeighmentIn: any = [];
    tokensWeighmentIn: any = [];
    gridApiWeighmentIn: any = [];
    isTableWeighmentIn: boolean = false;
    public rowseledtedWeighmentIn: object;
    deprecWeightWeighmentIn: any;
    idepSubmitWeighmentIn: boolean = false;
    public defaultColDefWeighmentIn;
  
    columnDefsWeighmentIn = [
      { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
      {
        headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedWeighmentIn.bind(this),
        cellRenderer: function (params) {
          return '<u style="color:blue">' + params.value + '</u>';
        },
        tooltipField: "TokenId", headerTooltip: "Token Id"
      },
      { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
      { headerName: 'Depositor Name', width: 200, field: 'registraioN_NAME' },
      { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER' },
      { headerName: 'Commodity Name', width: 200, field: 'commodity' },
      { headerName: "RO Number", width: 100, field: 'deliverY_ORDER_NUM', },
      { headerName: "Issue Date", width: 100, field: 'rO_DATE', },
      { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },
      { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME' },
      { headerName: 'WRID', width:100, field: 'wM_TOKEN_ID'},
      { headerName: 'Action', unSortIcon: false, width: 100,hide: (this.IsPerAdd != "1"), floatingFilter: false, cellRenderer: 'buttonRendererWeighmentIn' }
  
  
  
    ];
 
    BindDataWeighmentIn(params) {
      this.gridApiWeighmentIn = params.api;
      this.gridColumnApiWeighmentIn = params.columnApi;
  
      this.LoadTokensWeighmentIn();
    }
  
    dataclickedWeighmentIn(params) {
      
      
      if (params.colDef.cellRenderer == "buttonRendererWeighmentIn") {
        this.DeleteTokenWeighmentIn(params);
    
  
      }
    }
   
    tokeNWeighmentIn:any;
    DeleteTokenWeighmentIn(row): void {
      //this.showloader = true;
      const data = row.data;
     this. tokeNWeighmentIn=data.tokeN_ID;
      Swal.fire({
        title: 'If Token was deleted ,It will moved to Gate In Stage',
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: 'Delete',
        denyButtonText: `Don't delete`,
      }).then((result) => {
        /* Read more about isConfirmed, isDenied below */
        if (result.isConfirmed) {
          this.FinalDeleteWeighmentIn();
          
        } else if (result.isDenied) {
          return false
        }
      })
     
    }
  FinalDeleteWeighmentIn()
    {
      this.showloader = true;
      //const data = row.data;
      const req = new InputRequest();
  
      req.INPUT_01 =this.workLocationCode;
      req.INPUT_02 =this.tokeNWeighmentIn;
  
  
      this.service.postData(req, "TokenDelete").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          Swal.fire('success', "Token : " + this.tokeNWeighmentIn+ " , Weighment IN  Deatils Deleted Successfully !!!", 'success');
          
          window.location.href = this.service.sidemenuurl + '/DepositorReceiptOut';
          return;
  
        }
        else
          Swal.fire('warning', data.StatusMessage, 'warning');
  
      },
        error => console.log(error));
  
    }
  
    LoadTokensWeighmentIn() {
      this.showloader = true;
      let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode }
      this.tokensWeighmentIn = [];
      this.service.postData(obj, "GetWeighinTokens").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.tokensWeighmentIn = data.Details;
          this.gridApiWeighmentIn.setRowData(this.tokensWeighmentIn);
        }
        else {
  
          console.log(data.StatusMessage);
          this.gridApiWeighmentIn.setRowData(this.tokensWeighmentIn);
  
        }
      },
        error => console.log(error));
    }
    tokenWeighmentIn:any;
    makeCellClickedWeighmentIn(event) {
      if (this.IsPerAdd == "1") {
       
        this.outweighformWeighmentIn.deprecWeight.setValue('');
        this.outweighformWeighmentIn.wWeight.setValue('0');
       
        if (event.node.selected == true) {
          this.rowseledtedWeighmentIn = {};
          this.isTableWeighmentIn = true;
  
          this.rowseledtedWeighmentIn = event.node.data;
  
          this.tokenWeighmentIn="";
          this.tokenWeighmentIn=event.node.data.tokeN_ID;
  
        }
      }
    }
    onSelectionChangedWeighmentIn(event) {
      var rowCount = event.api.getSelectedNodes().length;
      //window.alert('selection changed, ' + rowCount + ' rows selected');
    }
    get outweighformWeighmentIn() { return this.OutWeighmentinFormWeighmentIn.controls; }
    
    hidepreviewWeighmentIn() {
      this.viewPreviewModalWeighmentIn.hide();
    }
    
   
    w_WeightWeighmentIn: string = "";
    deprec_WeightWeighmentIn: string = "";
    typeWeighmentIn:any;
    // FillViewAgencyDetails(stype) {
    //   this.type="";
    //   this.type=stype;
    FillWeighmentinPerviewDetailsWeighmentIn() {
     
      this.viewPreviewModalWeighmentIn.show();
    
      this.w_WeightWeighmentIn = this.outweighformWeighmentIn.wWeight.value;
      this.deprec_WeightWeighmentIn = this.outweighformWeighmentIn.deprecWeight.value;
      
    }
  
    SaveoutWeightDetailsWeighmentIn(stype) {
      const savetype: string = stype;
      this.idepSubmitWeighmentIn = true;
  
      // stop here if form is invalid
      if (this.OutWeighmentinFormWeighmentIn.invalid) {
        return false;
      }
      // if(Number(this.outweighform.deprecWeight.value) > 40)
      // {
      //   Swal.fire('warning', 'Empty Vehicle weight Must Be less than 40 (MTs)', 'warning');return false;
      // }
  
      this.showloader = true;
      const rowsleted = this.rowseledtedWeighmentIn as any;
      const req = new InputRequest();  
      req.INPUT_01 = rowsleted.tokeN_ID;//this.depStackOut.TokenNo.value;
      req.INPUT_02 = this.workLocationCode;
      req.INPUT_03 = this.outweighformWeighmentIn.deprecWeight.value;
      req.INPUT_04 = "2";//Receipt Out
      req.INPUT_05 = rowsleted.wM_TOKEN_ID;//wagon request id
  
      req.INPUT_06 = this.outweighformWeighmentIn.wWeight.value;
      req.INPUT_07 = this.wupdateWeighmentIn;
  
      req.INPUT_09 =  this.tarkgWeighmentIn; // (parseFloat(this.outweighform.deprecWeight.value) * 1000).toString();//Tare weight in kgs
      req.INPUT_10 = (parseFloat(this.outweighformWeighmentIn.wWeight.value) / 1000).toString();//weighbridge weight in MTs
  
   
      req.USER_NAME = this.logUsercode;
      req.CALL_SOURCE = "WEB";
  
      console.log(req,'receipt out weighment in');
      this.service.postData(req, "SaveOutWeighmentIn").subscribe(data => {
        this.showloader = false;
  
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Weighment IN Deatils Saved Successfully !!!", 'success');
          // if (savetype == 'save')
          //   window.location.href = this.service.sidemenuurl + '/DepositorReceiptOut';
          // else
          //   this.toggleCollapse('collapse3');
          if (savetype == 'save')
          { 
          this.viewPreviewModalWeighmentIn.hide();
          this.LoadTokensWeignmentOut();
          this.LoadTokensWeighmentIn();
          this.w_WeightWeighmentIn = '';
          this.deprec_WeightWeighmentIn = '';
          this.tarkgWeighmentIn = '';
          this.idepSubmitWeighmentIn = false;
          this.isTableWeighmentIn = false;
}//window.location.href = this.service.sidemenuurl + '/DepositorReceiptOut';
        else {
          this.w_WeightWeighmentIn = '';
          this.deprec_WeightWeighmentIn = '';
          this.tarkgWeighmentIn = '';
          this.idepSubmitWeighmentIn = false;
          this.isTableWeighmentIn = false;
            this.viewPreviewModalWeighmentIn.hide();
            this.toggleCollapse('collapse3');
            this.LoadTokensWeighmentIn();
            this.LoadTokensWeignmentOut();
        }
        }
        else
          Swal.fire('warning', data.StatusMessage, 'warning');
  
      },
        error => console.log(error));
    }
    tarkgWeighmentIn:any;
    tarekgchangeWeighmentIn()
    {
      this.tarkgWeighmentIn=Number((this.outweighformWeighmentIn.deprecWeight.value * 1000).toFixed(3));
    }
  
    
    wupdateWeighmentIn:any;
  
    wuWeighmentIn:boolean=false;
     CapturewWeighmentIn()
     {
        
   
       this.showloader = true;
       const rowsleted = this.rowseledtedWeighmentIn as any;
       const req = new InputRequest();    
       req.INPUT_01 = this.workLocationCode;
       req.USER_NAME = this.logUsercode;
       req.CALL_SOURCE = "WEB";
   
       this.service.postData(req, "GetWH_View").subscribe(data => {
         this.showloader = false;
   
         if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
           if(data.Details[0].wB_WEIGHT)
           {
           this.outweighformWeighmentIn.wWeight.setValue(data.Details[0].wB_WEIGHT);
           this.wupdateWeighmentIn=data.Details[0].wB_WEIGHT_UD_DATE;
           this.wuWeighmentIn = true;
           }
           else
           {
             this.outweighformWeighmentIn.wWeight.setValue(0);
             this.wuWeighmentIn = false;
           }
         
         }
         else
           Swal.fire('warning', data.StatusMessage, 'warning');
       },
         error => console.log(error));
     }
  //Weighment In End

  
  //Weighment Out End

  @ViewChild('agGridWeignmentOut') agGridWeignmentOut: AgGridAngular;
  @ViewChild('viewPreviewModalWeignmentOut') public viewPreviewModalWeignmentOut: ModalDirective;
  isSubmitWeignmentOut: boolean = false;

  isTableWeignmentOut: boolean = false;
  WehoutFormWeignmentOut: FormGroup;
  TokenlistWeignmentOut: any = [];
  tokeninfoWeignmentOut: any = [];


  gridColumnApiWeignmentOut: any = [];
  gridApiWeignmentOut: any = [];
  public rowseledtedWeignmentOut: object;
  frameworkComponentsWeignmentOut: any;
  public componentsWeignmentOut;
  TareweightWeignmentOut: any;
  tarevalueWeignmentOut: any;
  public defaultColDefWeignmentOut;

  columnDefsWeignmentOut = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedWeignmentOut.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id",

    },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
    { headerName: 'Depositor ID', width: 100, field: 'reservatioN_ID', },
    { headerName: 'Depositor Name', width: 200, field: 'regisratioN_NAME', },
    { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER', },
    { headerName: 'Tare  Weight', width: 100, field: 'tarE_WEIGHT', },

    { headerName: 'Commodity Name', width: 200, field: 'commodity', },
    { headerName: "RO Number", width: 100, field: 'deliverY_ORDER_NUM', },
    { headerName: "Issue Date", width: 100, field: 'rO_DATE', },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID', },
    // { headerName: 'Stack In Date', width: 200, field: 'stacK_IN_DATE',   },

    { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME', },

    // { headerName: 'Quantity Type', width: 250, field: 'quantitY_TYPE_NAME',   },
    //{ headerName: 'No Of Bags', width: 100, field: 'nO_OF_BAGS',   },
    //{ headerName: "Weight(MT's)", width: 100, field: 'weight',   },

    { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME', },
    { headerName: 'Action', unSortIcon: false, width: 100,hide: (this.IsPerAdd != "1"), floatingFilter: false, cellRenderer: 'buttonRendererWeignmentOut' }

   

  
  ];




  BindDataWeignmentOut(params) {
    this.gridApiWeignmentOut = params.api;
    this.gridColumnApiWeignmentOut = params.columnApi;

    this.LoadTokensWeignmentOut();
  }

  dataclickedWeignmentOut(params) {
    
    
    if (params.colDef.cellRenderer == "buttonRendererWeignmentOut") {
      this.DeleteTokenWeignmentOut(params);
  

    }
  }
 
  tokeNWeignmentOut:any;
  DeleteTokenWeignmentOut(row): void {
    //this.showloader = true;
    const data = row.data;
   this. tokeNWeignmentOut=data.tokeN_ID;
    Swal.fire({
      title: 'If Token was deleted ,It will moved to Gate In Stage',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Delete',
      denyButtonText: `Don't delete`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        this.FinalDeleteWeignmentOut();
        
      } else if (result.isDenied) {
        return false
      }
    })
   
  }
FinalDeleteWeignmentOut()
  {
    this.showloader = true;
    //const data = row.data;
    const req = new InputRequest();

    req.INPUT_01 =this.workLocationCode;
    req.INPUT_02 =this.tokeNWeignmentOut;


    this.service.postData(req, "TokenDelete").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + this.tokeNWeignmentOut+ " , Weighment Out  Deatils Deleted Successfully !!!", 'success');
        //this.reloadCurrentRoute();
        //this.router.navigate(['/OutGateIn']);
        window.location.href = this.service.sidemenuurl + '/DepositorReceiptOut';
        return;
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }
  existWeignmentOut:boolean=false;

  get depWeignmentOut() { return this.WehoutFormWeignmentOut.controls; }

  LoadTokensWeignmentOut() {
    this.showloader = true;
    this.TokenlistWeignmentOut = [];
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode }

    this.service.postData(obj, "GetWeighOutTokens").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.TokenlistWeignmentOut = data.Details;
        this.gridApiWeignmentOut.setRowData(this.TokenlistWeignmentOut);
      }
      else {

        console.log(data.StatusMessage);
        this.gridApiWeignmentOut.setRowData(this.TokenlistWeignmentOut);

      }
    },
      error => console.log(error));
  }
tokenWeignmentOut:any;ROQtyWeignmentOut:any;
  makeCellClickedWeignmentOut(event) {
    if (this.IsPerAdd == "1") {
      this.ROQtyWeignmentOut="";
      this.depWeignmentOut.GrossWeight.setValue('');
      this.depWeignmentOut.tarevalue.setValue('');
      this.depWeignmentOut.wWeight.setValue('0');
      this.depWeignmentOut.GunnyBagWeight.setValue('0');
 
      this.depWeignmentOut.NoOfBags.setValue("0");
      if (event.node.selected == true) {
        this.rowseledtedWeignmentOut = {};
        this.isTableWeignmentOut = true;
        this.WehoutFormWeignmentOut.controls.tarevalue.setValue(event.node.data.tarE_WEIGHT);
        // if(event.node.data.existinG_STATUS =="1")
        // {
        //   this.exist=true;

        // }
        // else{
        //   this.exist=false;
        // }
        this.existWeignmentOut=true;
        this.rowseledtedWeignmentOut = event.node.data;

        this.tokenWeignmentOut="";
        this.tokenWeignmentOut=event.node.data.tokeN_ID;
        this.ROQtyWeignmentOut=event.node.data.rO_QUANTITY;

      }
    }


  }

  onSelectionChangedWeignmentOut(event) {
    var rowCount = event.api.getSelectedNodes().length;
    //window.alert('selection changed, ' + rowCount + ' rows selected');
  }

  GetTokenInfoWeignmentOut(event) {
    this.tokeninfoWeignmentOut = [];
    if (event) {
      this.showloader = true;
      let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": event, "INPUT_02": "COMDLISTOFTKN" }

      this.service.postData(obj, "Weighment_OUTTokenList").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.tokeninfoWeignmentOut = data.Details;
          this.filldetailsWeignmentOut(this.tokeninfoWeignmentOut)
          this.isTableWeignmentOut = true;
        }
      },
        error => console.log(error));
    }

  }
  tarkgWeignmentOut:any;
  grosschangeWeignmentOut()
  {
    this.depWeignmentOut.Netweight.setValue('0');
    this.depWeignmentOut.NoOfBags.setValue('0');
    this.depWeignmentOut.NetweightC.setValue('0');
    this.depWeignmentOut.GunnyBagWeight.setValue('0');
    
    // if(Number(this.depStackOut.GrossWeight.value) > 60.000)
    // {
    //   Swal.fire('warning', 'Gross Weight Must  Be Less Than 60.000(MT)', 'warning');return false;
    // }
    this.tarkgWeignmentOut=Number((this.depWeignmentOut.GrossWeight.value * 1000).toFixed(3));
    this.LoadnetweghtWeignmentOut("");
  }

  filldetailsWeignmentOut(data: any) {

    this.depWeignmentOut.grswght.setValue(data[0].grosS_WEIGHT);
  }
  LoadnetweghtWeignmentOut(val) {
   
    this.depWeignmentOut.Netweight.setValue((Number(this.depWeignmentOut.GrossWeight.value) - Number(this.depWeignmentOut.tarevalue.value)).toFixed(3));
   
    this.depWeignmentOut.tareGunny.setValue(((Number(this.depWeignmentOut.NoOfBags.value) * Number(this.depWeignmentOut.GunnyBagWeight.value)) / 1000).toFixed(3));
    
    this.depWeignmentOut.NetweightC.setValue((Number(this.depWeignmentOut.Netweight.value) - Number(this.depWeignmentOut.tareGunny.value)).toFixed(3));
    //this.depStackOut.NetweightC.setValue((Number(this.depStackOut.GrossWeight.value) - (Number(this.depStackOut.tarevalue.value) + (Number(this.depStackOut.NoOfBags.value) * Number(this.depStackOut.GunnyBagWeight.value)))).toFixed(3));
  }

  hidepreviewWeignmentOut() {
    
    this.viewPreviewModalWeignmentOut.hide();
  }
  
 
  w_WeightWeignmentOut: string = "";
  Gross_WeightWeignmentOut: string = "";
  Gross_WeightKGWeignmentOut:string = "";
  Tare_WeightWeignmentOut:string = "";
  Net_weightWeignmentOut:any;
  No_OfBagsWeignmentOut:string = "";
  Gunny_BagWeightWeignmentOut:string = "";
  tare_GunnyWeignmentOut:any;
  Commodity_NetWeightWeignmentOut:any;
  typeWeignmentOut:any;
  // FillViewAgencyDetails(stype) {
  //   this.type="";
  //   this.type=stype;
  FillWeighmentoutPerviewDetailsWeignmentOut() {
      
    this.viewPreviewModalWeignmentOut.show();
    if(this.existWeignmentOut==true)
    {
      this.Gunny_BagWeightWeignmentOut = this.depWeignmentOut.GunnyBagWeight.value;

    }

     
      this.w_WeightWeignmentOut = this.depWeignmentOut.wWeight.value;
      this.Gross_WeightWeignmentOut = this.depWeignmentOut.GrossWeight.value;
      //this.Gross_WeightKG = this.depStackOut.tarkg.value;
     // this.Tare_Weight = this.depStackOut.tarevalue.value;
     // this.Net_weight = this.depStackOut.Netweight.setValue((Number(this.depStackOut.GrossWeight.value) - Number(this.depStackOut.tarevalue.value)).toFixed(3));
      this.No_OfBagsWeignmentOut = this.depWeignmentOut.NoOfBags.value;
      //this.tare_Gunny = this.depStackOut.tareGunny.setValue(((Number(this.depStackOut.NoOfBags.value) * Number(this.depStackOut.GunnyBagWeight.value)) / 1000).toFixed(3));
     // this.Commodity_NetWeight = this.depStackOut.NetweightC.setValue((Number(this.depStackOut.Netweight.value) - Number(this.depStackOut.tareGunny.value)).toFixed(3));

    
   
  }

  SaveWeightDetailsWeignmentOut(stype) {
    debugger;
    this.isSubmitWeignmentOut = true;
    const rowsleted = this.rowseledtedWeignmentOut as any;
    const savetype: string = stype;
    // stop here if form is invalid
    if (this.WehoutFormWeignmentOut.invalid) {
      return false;
    }

  //   if(!rowsleted.tokeN_ID.includes('WG'))
  //   {
  //   if(Number(this.depStackOut.GrossWeight.value) > 63)
  //   {
  //     Swal.fire('warning', 'Please enter valid Gross weight in MTs', 'warning');return false;
  //   }
  // }

    if (Number(this.depWeignmentOut.tarevalue.value) > this.depWeignmentOut.GrossWeight.value) {
      Swal.fire('warning', "Empty Vehicle Weight not greater than Gross Weight", 'warning');
      return false;
    }
    if(this.existWeignmentOut == true)
    {
      if(!this.depWeignmentOut.GunnyBagWeight.value)
      {
        Swal.fire('warning', 'Please enter valid Weight of empty gunny bag(In Kg)', 'warning');return false;
      }
    }
debugger;
    if(rowsleted.rO_QUANTITY)
    {
   if(Number(this.depWeignmentOut.NetweightC.value)  > (Number(rowsleted.rO_QUANTITY) + 3))
   {
    Swal.fire('warning', 'Net Weight Of Commodity('+Number(this.depWeignmentOut.NetweightC.value).toFixed(3)+') Must be Less Than RO Remaining Quantity ('+Number(rowsleted.rO_QUANTITY).toFixed(3) +")", 'warning');return false;
   }
  } 
   
    //const AvgBagWeight = ((((Number(this.depStackOut.GrossWeight.value) - Number(this.depStackOut.tarevalue.value)) * 1000) / Number(rowsleted.nO_OF_STACK_OUT_BAGS))).toFixed(3);

    this.showloader = true;

    const req = new InputRequest();  
    req.INPUT_01 = this.depWeignmentOut.GrossWeight.value;
    req.INPUT_02 = rowsleted.tokeN_ID;//this.depStackOut.Tknid.value;
    req.INPUT_04 = this.depWeignmentOut.Netweight.value;//(this.depStackOut.GrossWeight.value - this.depStackOut.tarevalue.value).toFixed(3);
    req.INPUT_05 =  this.depWeignmentOut.NetweightC.value;// AvgBagWeight;
    req.INPUT_06 = this.depWeignmentOut.wWeight.value;
    req.INPUT_07 = this.wupdateWeignmentOut;


    req.INPUT_11=  this.tarkgWeignmentOut; //(parseFloat(this.depStackOut.GrossWeight.value) * 1000).toString();//Gross weight in kgs
    req.INPUT_12 = (parseFloat(this.depWeignmentOut.wWeight.value) / 1000).toString();//weighbridge weight in MTs
    req.INPUT_13= this.depWeignmentOut.GunnyBagWeight.value;

    req.INPUT_14= this.depWeignmentOut.NoOfBags.value;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    
    console.log(req,'receipt out weighment out');
    this.service.postData(req, "SaveOutWeighmentOut").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Weighment Out Deatils Saved Successfully !!!", 'success');
        // if (savetype == 'next')
        //   //this.router.navigate(['/StackOut']);
        //   this.toggleCollapse('collapse4')
        // else
        //   window.location.href = this.service.sidemenuurl + '/DepositorReceiptOut';
        if (savetype == 'next')
          //this.router.navigate(['/StackOut']);
          {
              this.WehoutFormWeignmentOut.reset();
              this.isSubmitWeignmentOut = false;
              this.isTableWeignmentOut = false;
              this.w_WeightWeignmentOut = '';
              this.Gross_WeightWeignmentOut = '';
              this.tarkgWeignmentOut = '';
              this.No_OfBagsWeignmentOut = '';
              this.Gunny_BagWeightWeignmentOut = '';
              this.viewPreviewModalWeignmentOut.hide();
              this.LoadTokensWeignmentOut();
              this.LoadTokens();
              this.toggleCollapse('collapse4');
            }
          //window.location.href = this.service.sidemenuurl + '/StackOut';
          else
          {
            this.isSubmitWeignmentOut = false;
            this.isTableWeignmentOut = false;
            this.WehoutFormWeignmentOut.reset();
            this.w_WeightWeignmentOut = '';
            this.Gross_WeightWeignmentOut = '';
            this.tarkgWeignmentOut = '';
            this.No_OfBagsWeignmentOut = '';
            this.Gunny_BagWeightWeignmentOut = '';
            this.viewPreviewModalWeignmentOut.hide();
            this.LoadTokensWeignmentOut();
            this.LoadTokens();
          }
              //window.location.href = this.service.sidemenuurl + '/DepositorReceiptOut';
        
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }

  

  
  
  wupdateWeignmentOut:any;

  wuWeignmentOut:boolean=false;
 
   CapturewWeignmentOut(val)
   {
      
 
     this.showloader = true;
     const rowsleted = this.rowseledtedWeignmentOut as any;
     const req = new InputRequest();    
     req.INPUT_01 = this.workLocationCode;
     req.USER_NAME = this.logUsercode;
     req.CALL_SOURCE = "WEB";
 
     this.service.postData(req, "GetWH_View").subscribe(data => {
       this.showloader = false;
 
       if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
         if(data.Details[0].wB_WEIGHT)
         {
           if(val=="tare")
           {
         this.depWeignmentOut.wWeight.setValue(data.Details[0].wB_WEIGHT);
         this.wupdateWeignmentOut=data.Details[0].wB_WEIGHT_UD_DATE;
         this.wuWeignmentOut = true;
           }
          

         }
         else
         {
          if(val=="tare")
          {
           this.depWeignmentOut.wWeight.setValue(0);
          
           this.wuWeignmentOut = false;
       
          }
          

         }
       
       }
       else
         Swal.fire('warning', data.StatusMessage, 'warning');
     },
       error => console.log(error));
   }



  //Weighment Out End


  //Gate Out Begin


  @ViewChild('agGridGateOut') agGridGateOut: AgGridAngular;
  isSubmitGateOut: boolean = false;
  DepFormGateOut: FormGroup;
  tokensGateOut: any = [];


  isTableGateOut: boolean = false;
  gridColumnApiGateOut: any = [];
  gridApiGateOut: any = [];
  public rowseledtedGateOut: object;
  frameworkComponentsGateOut: any;
  public componentsGateOut;
  public defaultColDefGateOut;

  columnDefsGateOut = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedGateOut.bind(this),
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

  

  BindDataGateOut(params) {
    this.gridApiGateOut = params.api;
    this.gridColumnApiGateOut = params.columnApi;

    this.LoadTokensGateOut();
  }

  makeCellClickedGateOut(event) {
    if (this.IsPerAdd == "1") {
      if (event.node.selected == true) {
        this.rowseledtedGateOut = {};
        this.isTableGateOut = true;

        this.rowseledtedGateOut = event.node.data;

      }
    }
    this.LoadhoursminutesGateOut();

  }

  onSelectionChangedGateOut(event) {
    var rowCount = event.api.getSelectedNodes().length;
    //window.alert('selection changed, ' + rowCount + ' rows selected');
  }


  get depGateOut() { return this.DepFormGateOut.controls; }

  LoadTokensGateOut() {
    this.showloader = true;
    let obj: any = { "TYPEID":"RO_GATE_OUT", "DIRECTION_ID":"108","USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode }
    this.tokensGateOut = [];
    this.service.postData(obj, "GetlitigationDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.tokensGateOut = data.Details;
        this.gridApiGateOut.setRowData(this.tokensGateOut);
      }
      else {

        console.log(data.StatusMessage);
        this.gridApiGateOut.setRowData(this.tokensGateOut);

      }
    },
      error => console.log(error));
  }

  GetTokenInfoGateOut(event) {
    this.ClearDetailsGateOut();
    if (event) {
      this.showloader = true;
      let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": event }

      this.service.postData(obj, "GetTokenInfo").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.FillDetailsGateOut(data.Details[0]);
        }
      },
        error => console.log(error));
    }
  }

  ClearDetailsGateOut() {
    this.depGateOut.MOT.setValue('');
    this.depGateOut.VehicleNO.setValue('');
    this.depGateOut.TruckType.setValue('');
  }

  FillDetailsGateOut(data) {
    this.depGateOut.MOT.setValue(data.modE_OF_TRANSPORT_NAME);
    this.depGateOut.VehicleNO.setValue(data.vehiclE_NUMBER);
  }

  SaveGateOutGateOut() {

    Swal.fire({
      title: 'Do you want to save the Gate Out Deatils ?',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Save',
      denyButtonText: `Don't save`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        this.SubmitfinalGateOut();
        
      } else if (result.isDenied) {
        return false
      }
    })

  }
  SubmitfinalGateOut()
  {
    
    this.isSubmitGateOut = true;

    // stop here if form is invalid
    if (this.DepFormGateOut.invalid) {
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();  
    const rowsleted = this.rowseledtedGateOut as any;
    req.INPUT_01 = rowsleted.tokeN_ID;//this.dep.TokenNo.value;
    req.INPUT_02 = 'LOADED';//this.dep.TruckType.value;
    req.INPUT_03 = "2";//Receipt Out

    req.INPUT_04=this.depGateOut.hours.value+":"+this.depGateOut.minutes.value+" "+ this.depGateOut.ampm.value;

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    console.log(req,'receipt out gate out');
    this.service.postData(req, "SaveGateOut").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Gate Out Deatils Saved Successfully !!!", 'success');
        //this.reloadCurrentRoute();
        this.DepFormGateOut.reset();
          this.isTableGateOut = false;
          this.isSubmitGateOut = false;
            this.LoadTokensGateOut();
        //window.location.href = this.service.sidemenuurl + '/DepositorReceiptOut';
    
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }

  
  



  hourslistGateOut:any[];
  minuteslistGateOut:any[];
  ampmlistGateOut:any[];
  LoadhoursminutesGateOut() {

    this.showloader = true;
    const req = new InputRequest();
   req.TYPEID="NUMBERS_GET";
   req.DIRECTION_ID="37";
  
   req.INPUT_01="12";
    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}  
      if (data.StatusCode == "100") {              
        this.hourslistGateOut = data.Details;
          }
          this.loadminutGateOut();
    },
      error => console.log(error)); 
  
  


  }
 
  loadminutGateOut()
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
        this.minuteslistGateOut = data.Details;
          }
          
    },
      error => console.log(error)); 
  }



  //Gate Out End


  //Stack Out Begin





  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('ConformModalD') public ConformModalD: ModalDirective;
  isSubmit: boolean = false;
  isBagWeight: boolean = false;
  DepForm: FormGroup;
  PreviewForm: FormGroup;
  tokens: any = [];
  commodities: any = [];
  godowns: any = [];
  comartments: any = [];
  stacktypes: any = [];
  stacks: any = [];
  link = '/Periodic_QC';

  SVTag: boolean = false;
  isTable: boolean = false;
  gridColumnApi: any = [];
  gridApi: any = [];
  public rowseledted: object;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  htcomlist: string[] = [];
  htserlist: string[] = [];
  htpriclist: string[] = [];
  term: string;
  columnDefs = [
    { headerName: '#', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id",
    },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
    // { headerName: 'Depositor ID', width: 100, field: 'registratioN_ID', },
    { headerName: 'Depositor Name', width: 200, field: 'registratioN_NAME', },
    { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER', },
    { headerName: 'No Of Bags', width: 100, field: 'wO_NO_OF_BAGS', },
    { headerName: 'Commodity Net Weight', width: 100, field: 'commoditY_WEIGHT', },
    { headerName: "RO Number", width: 100, field: 'deliverY_ORDER_NUM', },

    { headerName: 'Commidity Name', width: 200, field: 'commodity', },
    { headerName: 'Variety', width: 200, field: 'varietY_NAME', },
    { headerName: 'Grade', width: 200, field: 'gradE_NAME', },
    
    { headerName: 'Crop Year', width: 200, field: 'croP_YEAR_NAME', }, 
    
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID', },
    // { headerName: 'Stack In Date', width: 200, field: 'stacK_IN_DATE', },
    { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME', },
    // { headerName: 'No Of Bags', width: 100, field: 'bags', },
    // { headerName: "Weight(MT's)", width: 100, field: 'weight', },
    { headerName: 'WRID', width: 100, field: 'wM_TOKEN_ID', hide: true },
    { headerName: 'Action', unSortIcon: false, width: 100,hide: (this.IsPerAdd != "1"), floatingFilter: false, cellRenderer: 'buttonRenderer' }


  ];

  
  @HostListener('document:keydown.tab', ['$event'])

onKeydownHandler(event: KeyboardEvent) {
  
    event.preventDefault();
}



  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;

    this.LoadTokens();
  }


  get dep() { return this.DepForm.controls; }
  get s() { return this.dep.stackings as FormArray; }
  get c() { return this.dep.SumStackDetails as FormArray; }


  
  get pre() { return this.PreviewForm.controls; }
  get PreArr() { return this.pre.PreviewArray as FormArray; }



  get filter_ctl() {
    if (this.dep.Search.value) {

      const contro = this.c.controls.filter(x => Object.keys((x as FormGroup).controls).filter(y => {
        let v = (x as FormGroup).controls[y].value;
        console.log(v);
        if (y == "PQStatus" && v == "1") { v = "Yes"; }
        else if (y == "PQStatus" && v == "0") { v = "No"; }
        if (v) {
          if ((v.toString()).indexOf(this.dep.Search.value) > -1) {
            return true;
          }
          else { return false; }
        }
        else { return false; }
      }).length > 0)
      return contro;
    }
    else { return this.c.controls; }







  }

  dataclicked(params) {
    
    
    if (params.colDef.cellRenderer == "buttonRenderer") {
      this.DeleteToken(params);
  

    }
  }
  tokeN:any;
  DeleteToken(row): void {
    //this.showloader = true;
    const data = row.data;
   this. tokeN=data.tokeN_ID;
    Swal.fire({
      title: 'If Token was deleted ,It will moved to Gate In Stage',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Delete',
      denyButtonText: `Don't delete`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        this.FinalDelete();
        
      } else if (result.isDenied) {
        return false
      }
    })
   
  }

  
FinalDelete()
{
  this.showloader = true;
  //const data = row.data;
  const req = new InputRequest();

  req.INPUT_01 =this.workLocationCode;
  req.INPUT_02 =this.tokeN;


  this.service.postData(req, "TokenDelete").subscribe(data => {
    this.showloader = false;
    if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
      Swal.fire('success', "Token : " + this.tokeN+ " , Weighment IN  Deatils Deleted Successfully !!!", 'success');
      //this.reloadCurrentRoute();
      //this.router.navigate(['/OutGateIn']);
      window.location.href = this.service.sidemenuurl + '/DepositorReceiptOut';
      return;

    }
    else
      Swal.fire('warning', data.StatusMessage, 'warning');

  },
    error => console.log(error));

}

  AddStack() {
    this.s.push(this.formBuilder.group({
      GodownName: [null, Validators.required],
      CompartmentName: [null, Validators.required],
      StackType: [null, Validators.required],
      StackName: [null, Validators.required],
      BagsCnt: ['', Validators.required],
      VWeight: ['', Validators.required],
    }));
  }

  RemoveStack(index) {
    this.s.removeAt(index);
  }

  LoadTokens() {
    this.showloader = true;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode }
    this.tokens = [];
    this.service.postData(obj, "GetReceiptDetails").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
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
  bagchange() {
    this.term = this.dep.search.value;
  }
 
  GetTokenInfo(event) {
    this.showloader = true;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": event.bookinG_ID, "INPUT_02": event.registratioN_ID, "INPUT_03": event.warehousE_ID, "INPUT_04": event.commoditY_ID, "INPUT_05": event.varietY_ID, "INPUT_06": event.gradE_ID,"INPUT_07": event.croP_YEAR,"INPUT_08": event.rO_DATE}
    this.service.postData(obj, "GetStackInCommodities").subscribe(data => {
      this.showloader = false;
      this.s.reset();
      this.s.clear();
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.commodities = data.Details;
        this.FillStackinDetails(data.Details);
      }
    },
      error => console.log(error));
  }

  LoadHTCompanyServices() {
    this.showloader = true;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode }

    this.service.postData(obj, "GetWHHTContractors").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.htcomlist = data.Details;
        if (this.htcomlist.length == 1) {
          this.dep.HTCompanyName.setValue(data.Details[0].hT_REGISTRATION_ID);
          this.LoadHTServices(data.Details[0].hT_REGISTRATION_ID);
        }
      }
    },
      error => console.log(error));
  }

  LoadHTServices(event) {
    this.showloader = true;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode, "INPUT_02": "1", "INPUT_03": "Outward", "INPUT_04": event }

    this.service.postData(obj, "GetHTServicesList").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.htserlist = data.Details;
      }
    },
      error => console.log(error));
  }

  // FillStackinDetails(data) {
  //   for (let i = 0; i < data.length; i++) {
  //    // if( data[i].qualitY_EXAM == "1"){
  //     this.s.push(this.formBuilder.group({
  //       godowN_ID: [''],
  //       godowN_NAME: [''],
  //       compartmenT_ID: [''],
  //       compartmenT_NAME: [''],
  //       stacK_ID: [''],
  //       stacK_NAME: [''],
  //       stacK_TYPE: [''],
  //       stacK_TYPE_NAME: [''],
  //       nO_OF_BAGS: [''],
  //       weight: [''],
  //       PQStatus: [''],
  //       PQDate: [''],
  //       Out_Bags: [''],
  //       Out_weight: [''],
  //       TransId: [''],
  //       StackinDate: [''],
  //       AvgGunnyWeight: [''],
  //       ExistingStatus: [''],
  //       commoditY_WEIGHT: [''],
  //       iS_SPILLAGE_BAG: [''],
  //       gC_GR_TYPE: [''],
  //       gaiN_LOSS: [''],
  //       commodity: [''],
  //     }));

  //     this.s.controls[i].patchValue({
  //       godowN_ID: data[i].godowN_ID,
  //       godowN_NAME: data[i].godowN_NAME,
  //       compartmenT_ID: data[i].compartmenT_ID,
  //       compartmenT_NAME: data[i].compartmenT_NAME,
  //       stacK_ID: data[i].stacK_ID,
  //       stacK_NAME: data[i].stacK_NAME,
  //       stacK_TYPE: data[i].stacK_TYPE,
  //       stacK_TYPE_NAME: data[i].stacK_TYPE_NAME,
  //       nO_OF_BAGS: data[i].nO_OF_BAGS,
  //       weight: data[i].weight,
  //       //weight: '0',
  //       PQStatus: data[i].qualitY_EXAM,
  //       PQDate: data[i].disinfectioN_DATE,
  //       Out_Bags: '0',
  //       Out_weight: '',
  //       TransId: data[i].trx_id,
  //       StackinDate: data[i].stacK_IN_DATE,
  //       AvgGunnyWeight: data[i].avG_GUNNY_BAG_WEIGHT,
  //       ExistingStatus: data[i].existinG_STATUS,
  //       commoditY_WEIGHT: '0',
  //       iS_SPILLAGE_BAG: data[i].iS_SPILLAGE_BAG,
  //       gC_GR_TYPE: data[i].gC_GR_TYPE,
  //       gaiN_LOSS: '0',
  //       commodity: data[i].commodity,

  //     });
  // //  }


  //   }
  // }

  FillStackinDetails(data) {
    let j = 0;
    for (let i = 0; i < data.length; i++) {
      if (data[i].qualitY_EXAM == "1") {

        this.s.push(this.formBuilder.group({
          insurancE_VALUE:[],
          godowN_ID: [''],
          godowN_NAME: [''],
          compartmenT_ID: [''],
          compartmenT_NAME: [''],
          stacK_ID: [''],
          stacK_NAME: [''],
          stacK_TYPE: [''],
          stacK_TYPE_NAME: [''],
          nO_OF_BAGS: [''],
          weight: [''],
          PQStatus: [''],
          PQDate: [''],
          Out_Bags: [''],
          Out_weight: [''],
          TransId: [''],
          StackinDate: [''],
          AvgGunnyWeight: [''],
          ExistingStatus: [''],
          commoditY_WEIGHT: [''],
          iS_SPILLAGE_BAG: [''],
          gC_GR_TYPE: [''],
          gaiN_LOSS: [''],
          commodity: [''],
        }));

        this.s.controls[j].patchValue({
          insurancE_VALUE: data[i].insurancE_VALUE,
          godowN_ID: data[i].godowN_ID,
          godowN_NAME: data[i].godowN_NAME,
          compartmenT_ID: data[i].compartmenT_ID,
          compartmenT_NAME: data[i].compartmenT_NAME,
          stacK_ID: data[i].stacK_ID,
          stacK_NAME: data[i].stacK_NAME,
          stacK_TYPE: data[i].stacK_TYPE,
          stacK_TYPE_NAME: data[i].stacK_TYPE_NAME,
          nO_OF_BAGS: data[i].nO_OF_BAGS,
          weight: data[i].weight,
          //weight: '0',
          PQStatus: data[i].qualitY_EXAM,
          PQDate: data[i].disinfectioN_DATE,
          Out_Bags: '0',
          Out_weight: '',
          TransId: data[i].trx_id,
          StackinDate: data[i].stacK_IN_DATE,
          AvgGunnyWeight: data[i].avG_GUNNY_BAG_WEIGHT,
          ExistingStatus: data[i].existinG_STATUS,
          commoditY_WEIGHT: '0',
          iS_SPILLAGE_BAG: data[i].iS_SPILLAGE_BAG,
          gC_GR_TYPE: data[i].gC_GR_TYPE,
          gaiN_LOSS: '0',
          commodity: data[i].commodity,

        });
        j++;

      }


    }
  }

  LoadGodowns() {
    this.showloader = true;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode }

    this.service.postData(obj, "GetGodowns").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.godowns = data.Details;
      }
    },
      error => console.log(error));
  }

  LoadStackTypes() {
    this.showloader = true;

    this.service.getData("GetStackTypes").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.stacktypes = data.Details;
      }
    },
      error => console.log(error));
  }
  nob: any; token:any; commoditynetweight:any;
  makeCellClicked(event) {

    if (this.IsPerAdd == "1") {
      if (event.node.selected == true) {
        this.rowseledted = {};
        this.isTable = true;
        this.SVTag = false;
        this.rowseledted = event.node.data;
        this.ClearBookingDatails();
        this.nob = event.node.data.wO_NO_OF_BAGS;
        this.commoditynetweight = event.node.data.commoditY_WEIGHT;
        if (event.node.data.baG_WEIGHT) {
          this.dep.BagWeight.setValue(event.node.data.baG_WEIGHT);
          this.isBagWeight = true;
        }
        else
          this.isBagWeight = false;


          this.token="";
          this.token=event.node.data.tokeN_ID;

        if (event.node.data.iS_SUPER_VISION_APPLICABLE == "0") {
          this.SVTag = false;
        }
        else
          this.SVTag = false;

        this.GetTokenInfo(this.rowseledted);
        this.GetSumStackDetails(this.rowseledted);
      }
    }
  }

  GetPrice(event) {
    if (this.dep.ServiceName.value && this.dep.BagWeight.value) {
      this.htpriclist = [];
      this.showloader = true;
      let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode, "INPUT_02": "1", "INPUT_03": "Outward", "INPUT_04": this.dep.ServiceName.value, "INPUT_05": this.dep.BagWeight.value, "INPUT_06": this.dep.HTCompanyName.value }

      this.service.postData(obj, "GetHTServicesPrice").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.htpriclist = data.Details;
        }
      },
        error => console.log(error));
    }
    else {
      this.htpriclist = [];
    }
  }

  YesClick(index) {

    //this.router.navigate(['/Periodic_QC']);
    window.location.href = this.service.sidemenuurl + '/Periodic_QC';
  }

  CalStackWeight(event, index, otbagstatus) {
    if (this.s.value[index].PQStatus == '1') {
      this.s.controls[index].patchValue({

        Out_Bags: this.s.value[index].Out_Bags,

      });
      //Swal.fire('warning', "Please complete the periodic Quality Examination/Stack Condition for this token", 'warning');
    }
    else {

    }
    // if(this.dep.BagWeight.value && this.s.value[index].Out_Bags){
    //   this.s.controls[index].patchValue({Out_weight:((Number(this.dep.BagWeight.value) * Number(this.s.value[index].Out_Bags))/1000).toFixed(3)})
    // }
    // else
    // this.s.controls[index].patchValue({Out_weight:''})
  }

  onSelectionChanged(event) {
    var rowCount = event.api.getSelectedNodes().length;
  }

  GetCommodityInfo(event) {
    this.ClearBookingDatails();
    const data = this.commodities.filter(x => x.bookinG_ID == event);
    if (data[0]) {
      this.FillBookingDatails(data[0]);
    }
  }

  FillBookingDatails(data) {
    this.dep.CommodityCode.setValue(data.commoditY_ID);
    this.dep.DepositorName.setValue(data.registratioN_NAME);
    this.dep.ContractType.setValue(data.contracT_TYPE_NAME);
    this.dep.MOT.setValue(data.modE_OF_TRANSPORT_NAME);
    this.dep.VehicleNO.setValue(data.vehiclE_NUMBER);
  }

  ClearBookingDatails() {
    this.DepForm.reset();
    this.htserlist = [];
    this.htpriclist = [];
    this.comartments = [];
    this.stacks = [];
    this.s.reset();
    this.s.clear();
  }

  GetCompartmentInfo(event, ind) {
    this.comartments = [];
    this.stacks = [];

    this.s.controls[ind].patchValue({
      CompartmentName: null,
      StackType: null,
      StackName: null,
      BagsCnt: '',
      VWeight: '',
    });

    if (event) {
      this.showloader = true;
      let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode, "INPUT_02": event }

      this.service.postData(obj, "GetCompartments").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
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
      BagsCnt: '',
      VWeight: '',
    });

    if (event) {
      this.showloader = true;
      let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode, "INPUT_02": this.s.value[ind].GodownName, "INPUT_03": event }

      this.service.postData(obj, "GetStacks").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.stacks = data.Details;
        }
      },
        error => console.log(error));
    }
  }
  StackCmdtyWeight(i) {
    const rowsleted = this.rowseledted as any;
    this.s.controls[i].patchValue({

      commoditY_WEIGHT: ((Number(rowsleted.commoditY_WEIGHT) / Number(rowsleted.wO_NO_OF_BAGS)) * Number(this.s.value[i].Out_Bags)).toFixed(3),

    });
  }

  SaveStacking(stype) {
    debugger;
    this.isSubmit = true;
   
    const savetype: string = stype;
    const rowsleted = this.rowseledted as any;
    // stop here if form is invalid
    if (this.DepForm.invalid) {
      return false;
    }
    this.showloader = true;
    if (this.SVTag == true) {
      if (!this.dep.HTCompanyName.value) {
        Swal.fire('warning', 'Please Select H&T Company NAme', 'warning');
        this.showloader = false;
        return;
      }
      if (!this.dep.ServiceName.value) {
        Swal.fire('warning', 'Please Select Service Name', 'warning');
        this.showloader = false;
        return;
      }
      if (!this.dep.ServicePrice.value) {
        Swal.fire('warning', 'Please Select Service Price', 'warning');
        this.showloader = false;
        return;
      }
    }

    let godlist: string[] = [];
    let comlist: string[] = [];
    let stypelist: string[] = [];
    let staclist: string[] = [];
    let bagslist: string[] = [];
    let weilist: string[] = [];
    let trxidlist: string[] = [];
    let stkdtlist: string[] = [];
    let gunnylist: string[] = [];
    let Existingstatuslist: string[] = [];
    let Commweightlist: string[] = [];
    let gainlosslist: string[] = [];
    let INSlist: string[] = [];
    let outbagsttl = 0;
    let outweight = 0;
    for (let j = 0; j < this.c.length; j++) {
      outweight += Number(this.c.value[j].commoditY_WEIGHT);
    }
    for (let i = 0; i < this.s.length; i++) {
      if (this.s.value[i].PQStatus == '1') {
        if (Number(this.s.value[i].Out_Bags) < 0) {
          Swal.fire('warning', "Please enter no of bags", 'warning');
          this.showloader = false;
          return false;
        }
        if (!this.s.value[i].commoditY_WEIGHT) {
          Swal.fire('warning', "Please enter Weight", 'warning');
          this.showloader = false;
          return false;
        }
        if (Number(this.s.value[i].Out_Bags) > Number(this.s.value[i].nO_OF_BAGS)) {
          Swal.fire('warning', "Stack-Out Bags is not greater than Stack-in Bags", 'warning');
          this.showloader = false;
          return false;
        }
        if (Number(this.s.value[i].weight) < Number(this.s.value[i].commoditY_WEIGHT)) {
          Swal.fire('warning', "Stack-Out Weight is not greater than Stack-in Weight", 'warning');
          this.showloader = false;
          return false;
        }
        outbagsttl += Number(this.s.value[i].Out_Bags);
   

      }

      if (Number(this.s.value[i].Out_weight) > Number(this.s.value[i].weight)) {
        Swal.fire('warning', "Stack-Out Weight is not greater than Stack-in Weight", 'warning');
        this.showloader = false;
        return false;
      }
      if (Number(this.s.value[i].Out_Bags) > 0  ||  Number(this.s.value[i].commoditY_WEIGHT) > 0) {
        INSlist.push(this.s.value[i].insurancE_VALUE);
        godlist.push(this.s.value[i].godowN_ID);
        comlist.push(this.s.value[i].compartmenT_ID);
        stypelist.push(this.s.value[i].stacK_TYPE);
        staclist.push(this.s.value[i].stacK_ID);
        bagslist.push(this.s.value[i].Out_Bags);
        weilist.push(this.s.value[i].Out_weight);
        trxidlist.push(this.s.value[i].TransId);
        stkdtlist.push(this.s.value[i].StackinDate);
        gunnylist.push(this.s.value[i].AvgGunnyWeight);
        Existingstatuslist.push(this.s.value[i].ExistingStatus);
        Commweightlist.push(this.s.value[i].commoditY_WEIGHT);
        gainlosslist.push(this.s.value[i].gaiN_LOSS);


      }
    }

    if (outbagsttl == 0 || outbagsttl != rowsleted.wO_NO_OF_BAGS) {
      Swal.fire('warning', "Stack-Out Bags is not greater than Token No Of Bags", 'warning');
      this.showloader = false;
      return false;
    }


    if (outweight == 0 || outweight.toFixed(3) != rowsleted.commoditY_WEIGHT) {
      Swal.fire('warning', "Please Enter Valid Commodity Weight, must equal to Truck Commodity Weight", 'warning');
      this.showloader = false;
      return false;
    }

  
    const req = new InputRequest();

    const bcount: string = rowsleted.bookinG_COUNT;
    req.INPUT_01 = this.workLocationCode;
    req.INPUT_02 = rowsleted.tokeN_ID;
    req.INPUT_03 = rowsleted.bookinG_ID
    req.INPUT_04 = rowsleted.commoditY_ID;


    req.INPUT_05 = godlist.join(',');
    req.INPUT_06 = comlist.join(',');
    req.INPUT_07 = staclist.join(',');
    req.INPUT_08 = stypelist.join(',');
    req.INPUT_09 = bagslist.join(',');
    req.INPUT_10 = weilist.join(',');
    req.INPUT_11 = "2";//Receipt In
    req.INPUT_12 = rowsleted.registratioN_ID;
    req.INPUT_13 = rowsleted.registratioN_TYPE;
    req.INPUT_14 = trxidlist.join(',');
    req.INPUT_15 = stkdtlist.join(',');
    req.INPUT_16 = this.dep.HTCompanyName.value;
    req.INPUT_17 = this.dep.ServiceName.value;
    req.INPUT_18 = "1";
    req.INPUT_19 = this.dep.BagWeight.value;
    req.INPUT_20 = this.dep.ServicePrice.value;
    req.INPUT_21 = null;//this.dep.MarketValue.value;
    req.INPUT_22 = this.dep.GunnyBags.value;
    req.INPUT_23 = "Outward";
    req.INPUT_24 = gunnylist.join(',');
    req.INPUT_25 = rowsleted.wM_TOKEN_ID;//wagon request id
    req.INPUT_26 = Existingstatuslist.join(',');
    req.INPUT_27 = Commweightlist.join(',');
    req.INPUT_28 = rowsleted.booK_TRANSFER_REG_ID;
    req.INPUT_29 = this.dep.trucksheetNo.value;
    req.INPUT_30 = gainlosslist.join(',');
    req.INPUT_31 = rowsleted.varietY_ID;
    req.INPUT_32 = rowsleted.gradE_ID;
    req.INPUT_33 = rowsleted.croP_YEAR;
    req.INPUT_34 = INSlist.join(',');
    req.INPUT_35 = rowsleted.booK_TRANSFER_BOOKING_ID;
    //INSlist

   

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    console.log(req,'receipt out stack out');
   
    this.service.postData(req, "SaveStacking").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Stack-Out Deatils Saved Successfully !!!", 'success');
        if (savetype == 'next' && bcount == '1')
          //this.router.navigate(['/Out_GateOut']);
        {
          
          this.PreviewForm.reset();
          this.isTable = false;
          this.isSubmit = false;
          this.ConformModalD.hide()
          this.toggleCollapse('collapse5');
          this.LoadTokens();
          this.LoadTokensGateOut();
        }
        else
        {

          this.PreviewForm.reset();
          this.isTable = false;
          this.isSubmit = false;
            this.ConformModalD.hide();
            this.LoadTokens();
            this.LoadTokensGateOut();
          //window.location.href = this.service.sidemenuurl + '/DepositorReceiptOut';
        }  
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }

  

  SumStackDetails: any[];
  GetSumStackDetails(event) {
    this.showloader = true;
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": event.bookinG_ID, "INPUT_02": event.registratioN_ID, "INPUT_03": event.warehousE_ID, "INPUT_04": event.commoditY_ID, "INPUT_05": event.varietY_ID, "INPUT_06": event.gradE_ID,"INPUT_07": event.croP_YEAR,"INPUT_08": event.rO_DATE }
    this.service.postData(obj, "StackDetailsSum").subscribe(data => {
      this.showloader = false;
      this.c.reset();
      this.c.clear();
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.SumStackDetails = data.Details;
        this.FillStackClubingDetails(data.Details);
        console.log(this.SumStackDetails);
      }
    },
      error => console.log(error));
  }


  // FillStackClubingDetails(data) {
  //   for (let i = 0; i < data.length; i++) {
  //     //if( data[i].qualitY_EXAM == "1"){

  //     this.c.push(this.formBuilder.group({
  //       godowN_ID: [''],
  //       godowN_NAME: [''],
  //       compartmenT_ID: [''],
  //       compartmenT_NAME: [''],
  //       stacK_ID: [''],
  //       stacK_NAME: [''],
  //       stacK_TYPE: [''],
  //       stacK_TYPE_NAME: [''],
  //       nO_OF_BAGS: [''],
  //       weight: [''],
  //       PQStatus: [''],
  //       PQDate: [''],
  //       Out_Bags: [''],
  //       Out_weight: [''],
  //       TransId: [''],
  //       StackinDate: [''],
  //       AvgGunnyWeight: [''],
  //       ExistingStatus: [''],
  //       commoditY_WEIGHT: [''],
  //       iS_SPILLAGE_BAG: [''],
  //       gC_GR_TYPE: [''],
  //       gaiN_LOSS: [''],

  //     }));

  //     this.c.controls[i].patchValue({
  //       godowN_ID: data[i].godowN_ID,
  //       godowN_NAME: data[i].godowN_NAME,
  //       compartmenT_ID: data[i].compartmenT_ID,
  //       compartmenT_NAME: data[i].compartmenT_NAME,
  //       stacK_ID: data[i].stacK_ID,
  //       stacK_NAME: data[i].stacK_NAME,
  //       stacK_TYPE: data[i].stacK_TYPE,
  //       stacK_TYPE_NAME: data[i].stacK_TYPE_NAME,
  //       nO_OF_BAGS: data[i].nO_OF_BAGS,
  //       weight: data[i].weight,     //).toFixed(3),
  //       //weight: '0',
  //       PQStatus: data[i].qualitY_EXAM,
  //       PQDate: data[i].disinfectioN_DATE,
  //       Out_Bags: '0',
  //       Out_weight: '',
  //       TransId: data[i].trx_id,
  //       StackinDate: data[i].stacK_IN_DATE,
  //       AvgGunnyWeight: data[i].avG_GUNNY_BAG_WEIGHT,
  //       ExistingStatus: data[i].existinG_STATUS,
  //       commoditY_WEIGHT: '0',
  //       iS_SPILLAGE_BAG: data[i].iS_SPILLAGE_BAG,
  //       gC_GR_TYPE: data[i].gC_GR_TYPE,
  //       gaiN_LOSS: '0',

  //     });
  //  // }



  //   }
  // }


  FillStackClubingDetails(data) {
    let j = 0;
    for (let i = 0; i < data.length; i++) {
      if (data[i].qualitY_EXAM == "1") {

        this.c.push(this.formBuilder.group({
          godowN_ID: [''],
          godowN_NAME: [''],
          compartmenT_ID: [''],
          compartmenT_NAME: [''],
          stacK_ID: [''],
          stacK_NAME: [''],
          stacK_TYPE: [''],
          stacK_TYPE_NAME: [''],
          nO_OF_BAGS: [''],
          weight: [''],
          PQStatus: [''],
          PQDate: [''],
          Out_Bags: [''],
          Out_weight: [''],
          TransId: [''],
          StackinDate: [''],
          AvgGunnyWeight: [''],
          ExistingStatus: [''],
          commoditY_WEIGHT: [''],
          iS_SPILLAGE_BAG: [''],
          gC_GR_TYPE: [''],
          gaiN_LOSS: [''],

        }));

        this.c.controls[j].patchValue({
          godowN_ID: data[i].godowN_ID,
          godowN_NAME: data[i].godowN_NAME,
          compartmenT_ID: data[i].compartmenT_ID,
          compartmenT_NAME: data[i].compartmenT_NAME,
          stacK_ID: data[i].stacK_ID,
          stacK_NAME: data[i].stacK_NAME,
          stacK_TYPE: data[i].stacK_TYPE,
          stacK_TYPE_NAME: data[i].stacK_TYPE_NAME,
          nO_OF_BAGS: data[i].nO_OF_BAGS,
          weight: data[i].weight,     //).toFixed(3),
          //weight: '0',
          PQStatus: data[i].qualitY_EXAM,
          PQDate: data[i].disinfectioN_DATE,
          Out_Bags: '0',
          Out_weight: '',
          TransId: data[i].trx_id,
          StackinDate: data[i].stacK_IN_DATE,
          AvgGunnyWeight: data[i].avG_GUNNY_BAG_WEIGHT,
          ExistingStatus: data[i].existinG_STATUS,
          commoditY_WEIGHT: '0',
          iS_SPILLAGE_BAG: data[i].iS_SPILLAGE_BAG,
          gC_GR_TYPE: data[i].gC_GR_TYPE,
          gaiN_LOSS: '0',

        });
        j++;
      }



    }
  }


  SumStackCmdtyBags(j) {
    debugger;
    this.showloader = true;
    const rowsleted = this.rowseledted as any;
    let remaingqty1 = 0; let remaingqty2 = 0; let remaingqty3 = 0; let remaingqty4 = 0;
     let remaingqty5 = 0; let remaingqty6 = 0; let remaingqty7 = 0; let remaingqty8 = 0;
    let remaingqty9 = 0; let remaingqty10 = 0; let remaingqty11 = 0; let remaingqty12 = 0;
    let remaingqty13 = 0; let remaingqty14 = 0; let remaingqty15 = 0; let remaingqty16 = 0;
    let remaingqty17 = 0; let remaingqty18 = 0; let remaingqty19 = 0; let remaingqty20 = 0; 

    let remaingqty21 = 0; let remaingqty22 = 0;
    let remaingqty23 = 0; let remaingqty24 = 0; let remaingqty25 = 0; let remaingqty26 = 0;
    let remaingqty27 = 0; let remaingqty28 = 0; let remaingqty29 = 0; let remaingqty30 = 0;
    
    this.c.controls[j].patchValue({      
      commoditY_WEIGHT: '0',

    });

    if (Number(this.c.value[j].Out_Bags) > Number(this.c.value[j].nO_OF_BAGS)) {
      Swal.fire('warning', "Stack out bags must be less than total number of bags in stack", 'warning');
      this.c.controls[j].patchValue({
        Out_Bags: '0',
        commoditY_WEIGHT: '0',

      });
      this.showloader = false;
      return false;
    }
    for (let i = 0; i < this.s.length; i++) {

      if (this.s.value[i].godowN_ID == this.c.value[j].godowN_ID && this.s.value[i].compartmenT_ID == this.c.value[j].compartmenT_ID && this.s.value[i].stacK_ID == this.c.value[j].stacK_ID) {
        this.s.controls[i].patchValue({
          Out_Bags: '0',
          commoditY_WEIGHT: '0',
        });
      }
    }
    for (let i = 0; i < this.s.length; i++) {

      if (this.s.value[i].godowN_ID == this.c.value[j].godowN_ID && this.s.value[i].compartmenT_ID == this.c.value[j].compartmenT_ID && this.s.value[i].stacK_ID == this.c.value[j].stacK_ID) {
if(Number(this.s.value[i].nO_OF_BAGS) == 62){
  debugger;
}
        if (Number(this.s.value[i].nO_OF_BAGS) != 0) {
          if (remaingqty1 == 0) {
            if (Number(this.s.value[i].nO_OF_BAGS) >= Number(this.c.value[j].Out_Bags)) {
              this.s.controls[i].patchValue({
                Out_Bags: Number(this.c.value[j].Out_Bags),

              });
              this.showloader = false;
              return false;
            }
            else {
              let k = 0;
              k = Number(this.c.value[j].Out_Bags) - Number(this.s.value[i].nO_OF_BAGS);
              this.s.controls[i].patchValue({
                Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

              });

              remaingqty1 = k;

            }
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty1 && remaingqty2 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty1,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty1 && remaingqty2 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty2 = remaingqty1 - Number(this.s.value[i].nO_OF_BAGS);
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty2 && remaingqty3 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty2,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty2 && remaingqty3 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty3 = remaingqty2 - Number(this.s.value[i].nO_OF_BAGS);
          }

          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty3 && remaingqty4 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty3,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty3 && remaingqty4 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty4 = remaingqty3 - Number(this.s.value[i].nO_OF_BAGS);
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty4 && remaingqty5 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty4,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty4 && remaingqty5 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty5 = remaingqty4 - Number(this.s.value[i].nO_OF_BAGS);
          }

          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty5 && remaingqty6 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty5,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty5 && remaingqty6 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty6 = remaingqty5 - Number(this.s.value[i].nO_OF_BAGS);
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty6 && remaingqty7 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty6,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty6 && remaingqty7 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty7 = remaingqty6 - Number(this.s.value[i].nO_OF_BAGS);
          }

          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty7 && remaingqty8 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty7,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty7 && remaingqty8 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty8 = remaingqty7 - Number(this.s.value[i].nO_OF_BAGS);
          }

          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty8 && remaingqty9 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty8,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty8 && remaingqty9 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty9 = remaingqty8 - Number(this.s.value[i].nO_OF_BAGS);
          }

          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty9 && remaingqty10 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty9,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty9 && remaingqty10 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty10 = remaingqty9 - Number(this.s.value[i].nO_OF_BAGS);
          }

          //New Code start
          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty10 && remaingqty11 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty10,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty10 && remaingqty11 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty11 = remaingqty10 - Number(this.s.value[i].nO_OF_BAGS);
          }

          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty11 && remaingqty12 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty11,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty11 && remaingqty12 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty12 = remaingqty11 - Number(this.s.value[i].nO_OF_BAGS);
          }

          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty12 && remaingqty13 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty12,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty12 && remaingqty13 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty13 = remaingqty12 - Number(this.s.value[i].nO_OF_BAGS);
          }


          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty13 && remaingqty14 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty13,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty13 && remaingqty14 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty14 = remaingqty13 - Number(this.s.value[i].nO_OF_BAGS);
          }


          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty14 && remaingqty15 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty14,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty14 && remaingqty15 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty15 = remaingqty14 - Number(this.s.value[i].nO_OF_BAGS);
          }

          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty15 && remaingqty16 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty15,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty15 && remaingqty16 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty16 = remaingqty15 - Number(this.s.value[i].nO_OF_BAGS);
          }


          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty16 && remaingqty17 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty16,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty16 && remaingqty17 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty17 = remaingqty16 - Number(this.s.value[i].nO_OF_BAGS);
          }


          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty17 && remaingqty18 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty17,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty17 && remaingqty18 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty18 = remaingqty17 - Number(this.s.value[i].nO_OF_BAGS);
          }


          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty18 && remaingqty19 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty18,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty18 && remaingqty19 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty19 = remaingqty18 - Number(this.s.value[i].nO_OF_BAGS);
          }


          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty19 && remaingqty20 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty19,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty19 && remaingqty20 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty20 = remaingqty19 - Number(this.s.value[i].nO_OF_BAGS);
          }
          //New Code end
          // else {
          //   this.s.controls[i].patchValue({
          //     Out_Bags: remaingqty20,

          //   });
          //   this.showloader = false;
          //   return false;
          // }
































































          //New Code start
          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty20 && remaingqty21 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty20,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty20 && remaingqty21 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty21 = remaingqty20 - Number(this.s.value[i].nO_OF_BAGS);
          }

          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty21 && remaingqty22 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty21,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty21 && remaingqty22 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty22 = remaingqty21 - Number(this.s.value[i].nO_OF_BAGS);
          }

          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty22 && remaingqty23 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty22,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty22 && remaingqty23 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty23 = remaingqty22 - Number(this.s.value[i].nO_OF_BAGS);
          }


          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty23 && remaingqty24 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty23,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty23 && remaingqty24 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty24 = remaingqty23 - Number(this.s.value[i].nO_OF_BAGS);
          }


          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty24 && remaingqty25 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty24,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty24 && remaingqty25 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty25 = remaingqty24 - Number(this.s.value[i].nO_OF_BAGS);
          }

          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty25 && remaingqty26 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty25,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty25 && remaingqty26 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty26 = remaingqty25 - Number(this.s.value[i].nO_OF_BAGS);
          }


          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty26 && remaingqty27 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty26,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty26 && remaingqty27 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty27 = remaingqty26 - Number(this.s.value[i].nO_OF_BAGS);
          }


          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty27 && remaingqty28 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty27,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty27 && remaingqty28 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty28 = remaingqty27 - Number(this.s.value[i].nO_OF_BAGS);
          }


          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty28 && remaingqty29 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty28,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty28 && remaingqty29 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty29 = remaingqty28 - Number(this.s.value[i].nO_OF_BAGS);
          }


          else if (Number(this.s.value[i].nO_OF_BAGS) >= remaingqty29 && remaingqty30 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty29,

            });
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].nO_OF_BAGS) < remaingqty29 && remaingqty30 == 0) {
            this.s.controls[i].patchValue({
              Out_Bags: Number(this.s.value[i].nO_OF_BAGS),

            });
            remaingqty30 = remaingqty29 - Number(this.s.value[i].nO_OF_BAGS);
          }
          
          else {
            this.s.controls[i].patchValue({
              Out_Bags: remaingqty30,

            });
            this.showloader = false;
            return false;
          }
        }
      }
    }


  }



  gainlossvalue:any;

  gain: any; gainid: any; gainu: boolean = false;
  SumStackCmdtyWeight(j) {
    this.gainu = false;
    this.showloader = true;
    const rowsleted = this.rowseledted as any;
    let remaingqty1 = 0; let remaingqty2 = 0; let remaingqty3 = 0; let remaingqty4 = 0; let remaingqty5 = 0; let remaingqty6 = 0; let remaingqty7 = 0;
    let remaingqty8 = 0;
    let remaingqty9 = 0;
    let remaingqty10 = 0; let remaingqty11 = 0; let remaingqty12 = 0;
    let remaingqty13 = 0; let remaingqty14 = 0; let remaingqty15 = 0;
    let remaingqty16 = 0; let remaingqty17 = 0; let remaingqty18 = 0;
    let remaingqty19 = 0;let remaingqty20 = 0;

    let remaingqty21 = 0; let remaingqty22 = 0;
    let remaingqty23 = 0; let remaingqty24 = 0; let remaingqty25 = 0;
    let remaingqty26 = 0; let remaingqty27 = 0; let remaingqty28 = 0;
    let remaingqty29 = 0;let remaingqty30 = 0;
    this.gain = ""; this.gainid = "";  this.gainlossvalue = "";
debugger;
    

    for (let i = 0; i < this.s.length; i++) {

      if (this.s.value[i].godowN_ID == this.c.value[j].godowN_ID && this.s.value[i].compartmenT_ID == this.c.value[j].compartmenT_ID && this.s.value[i].stacK_ID == this.c.value[j].stacK_ID && this.s.value[i].iS_SPILLAGE_BAG != "1") {
        this.s.controls[i].patchValue({
          commoditY_WEIGHT: '0',

        });
      }
    }
    if(Number(this.c.value[j].Out_Bags) == 0 || this.c.value[j].Out_Bags == '')
    {
      this.c.controls[j].patchValue({
        commoditY_WEIGHT: '0',

      });
      Swal.fire('warning', "Please Enter Stack Out Bags", 'warning'); this.showloader=false; return false;  



    }
    if (Number(this.c.value[j].Out_Bags) != 0 && this.c.value[j].Out_Bags) {
      if ((Number(this.c.value[j].Out_Bags) - Number(this.c.value[j].nO_OF_BAGS)) == 0)
        this.c.controls[j].patchValue({
          gaiN_LOSS: (Number(this.c.value[j].weight) - Number(this.c.value[j].commoditY_WEIGHT)).toFixed(3),

        });
        this.showloader = false;
    }
    else {
      //Swal.fire('warning', "Please Enter Stack Out Bags", 'warning');  
      this.s.controls[j].patchValue({
        commoditY_WEIGHT: '0',

      });
      this.showloader = false; return false;
    }


    this.GainLossAdd(j);

    // if (Number(this.c.value[j].commoditY_WEIGHT) > Number(this.c.value[j].weight)) {
    //   Swal.fire('warning', "Stack out weight must be less than or equal to total weight in stack", 'warning');
    //   this.c.controls[j].patchValue({
    //     commoditY_WEIGHT: '0',

    //   });
    //   return false;
    // }
    
    for (let i = 0; i < this.s.length; i++) {



      if (this.s.value[i].godowN_ID == this.c.value[j].godowN_ID && this.s.value[i].compartmenT_ID == this.c.value[j].compartmenT_ID && this.s.value[i].stacK_ID == this.c.value[j].stacK_ID && this.s.value[i].iS_SPILLAGE_BAG != "1") {
       

        

        // if (this.gainu == false) {
        //   if (Number(this.c.value[j].gaiN_LOSS) != 0) {

        //     this.s.controls[i].patchValue({
        //       gaiN_LOSS: (Number(this.c.value[j].gaiN_LOSS)),

        //     });
           
        //     this.gainu = true;

        //   }
        //   else {
        //     this.s.controls[i].patchValue({
        //       gaiN_LOSS: '0',

        //     });
            
        //   }
        // }
        // this.gainid = i;




        if (!this.s.value[i].weight || this.s.value[i].weight != "0") {
          if (remaingqty1 == 0) {
          
            if (Number(this.s.value[i].weight) >= Number(this.c.value[j].commoditY_WEIGHT)) {
              this.s.controls[i].patchValue({
                commoditY_WEIGHT: Number(this.c.value[j].commoditY_WEIGHT).toFixed(3),

              });
              
              
              this.gain = "";
              this.showloader = false;
              
              return false;
            }
            else {
              let k = 0;
              k = Number(this.c.value[j].commoditY_WEIGHT) - Number(this.s.value[i].weight);
              this.s.controls[i].patchValue({
                commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

              });
              
              this.gain = k;
              remaingqty1 = k;

            }
          }
          else if (Number(this.s.value[i].weight) >= remaingqty1 && remaingqty2 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty1.toFixed(3),

            });
            
            this.gain = "";
            this.showloader = false;
           
            return false;
          }
          else if (Number(this.s.value[i].weight) < remaingqty1 && remaingqty2 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
           
            remaingqty2 = remaingqty1 - Number(this.s.value[i].weight);
            this.gain = remaingqty2;
            this.showloader = false;
          }

          else if (Number(this.s.value[i].weight) >= remaingqty2 && remaingqty3 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty2.toFixed(3),

            });
            
            this.gain = "";
            this.showloader = false;
            
            return false;
          }
          else if (Number(this.s.value[i].weight) < remaingqty2 && remaingqty3 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
 

            remaingqty3 = remaingqty2 - Number(this.s.value[i].weight);
            this.gain = remaingqty3;
            this.showloader = false;
          }

          else if (Number(this.s.value[i].weight) >= remaingqty3 && remaingqty4 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty3.toFixed(3),

            }); 
            this.gain = "";
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].weight) < remaingqty3 && remaingqty4 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty4 = remaingqty3 - Number(this.s.value[i].weight);
            this.gain = remaingqty4;
            this.showloader = false;
          }
          else if (Number(this.s.value[i].weight) >= remaingqty4 && remaingqty5 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty4.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].weight) < remaingqty4 && remaingqty5 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty5 = remaingqty4 - Number(this.s.value[i].weight);
            this.gain = remaingqty5;
            this.showloader = false;
          }

          else if (Number(this.s.value[i].weight) >= remaingqty5 && remaingqty6 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty5.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].weight) < remaingqty5 && remaingqty6 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty6 = remaingqty5 - Number(this.s.value[i].weight);
            this.gain = remaingqty6;
            this.showloader = false;
          }
          else if (Number(this.s.value[i].weight) >= remaingqty6 && remaingqty7 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty6.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].weight) < remaingqty6 && remaingqty7 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty7 = remaingqty6 - Number(this.s.value[i].weight);
            this.gain = remaingqty7;
            this.showloader = false;
          }

          else if (Number(this.s.value[i].weight) >= remaingqty7 && remaingqty8 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty7.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].weight) < remaingqty7 && remaingqty8 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty8 = remaingqty7 - Number(this.s.value[i].weight);
            this.gain = remaingqty8;
            this.showloader = false;
          }

          else if (Number(this.s.value[i].weight) >= remaingqty8 && remaingqty9 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty8.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].weight) < remaingqty8 && remaingqty9 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty9 = remaingqty8 - Number(this.s.value[i].weight);
            this.gain = remaingqty9;
            this.showloader = false;
          }

          else if (Number(this.s.value[i].weight) >= remaingqty9 && remaingqty10 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty9.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].weight) < remaingqty9 && remaingqty10 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty10 = remaingqty9 - Number(this.s.value[i].weight);
            this.gain = remaingqty10;
            this.showloader = false;
          }

          else if (Number(this.s.value[i].weight) >= remaingqty10 && remaingqty11 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty10.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].weight) < remaingqty10 && remaingqty11 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty11 = remaingqty10 - Number(this.s.value[i].weight);
            this.gain = remaingqty11;
            this.showloader = false;
          }
          else if (Number(this.s.value[i].weight) >= remaingqty11 && remaingqty12 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty11.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            
            return false;
          }
          else if (Number(this.s.value[i].weight) < remaingqty11 && remaingqty12 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty12 = remaingqty11 - Number(this.s.value[i].weight);
            this.gain = remaingqty12;
            this.showloader = false;
          }


//New Code

          else if (Number(this.s.value[i].weight) >= remaingqty12 && remaingqty13 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty12.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          } 
          else if (Number(this.s.value[i].weight) < remaingqty12 && remaingqty13 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty13 = remaingqty12 - Number(this.s.value[i].weight);
            this.gain = remaingqty13;
            this.showloader = false;
          }


          else if (Number(this.s.value[i].weight) >= remaingqty13 && remaingqty14 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty13.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          } 
          else if (Number(this.s.value[i].weight) < remaingqty13 && remaingqty14 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty14 = remaingqty13 - Number(this.s.value[i].weight);
            this.gain = remaingqty14;
            this.showloader = false;
          }



          else if (Number(this.s.value[i].weight) >= remaingqty14 && remaingqty15 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty14.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          } 
          else if (Number(this.s.value[i].weight) < remaingqty14 && remaingqty15 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty15 = remaingqty14 - Number(this.s.value[i].weight);
            this.gain = remaingqty15;
            this.showloader = false;
          }



          else if (Number(this.s.value[i].weight) >= remaingqty15 && remaingqty16 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty15.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          } 
          else if (Number(this.s.value[i].weight) < remaingqty15 && remaingqty16 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty16 = remaingqty15 - Number(this.s.value[i].weight);
            this.gain = remaingqty16;
            this.showloader = false;
          }



          else if (Number(this.s.value[i].weight) >= remaingqty16 && remaingqty17 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty16.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          } 
          else if (Number(this.s.value[i].weight) < remaingqty16 && remaingqty17 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty17 = remaingqty16 - Number(this.s.value[i].weight);
            this.gain = remaingqty17;
            this.showloader = false;
          }


          else if (Number(this.s.value[i].weight) >= remaingqty17 && remaingqty18 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty17.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          } 
          else if (Number(this.s.value[i].weight) < remaingqty17 && remaingqty18 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty18 = remaingqty17 - Number(this.s.value[i].weight);
            this.gain = remaingqty18;
            this.showloader = false;
          }



          else if (Number(this.s.value[i].weight) >= remaingqty18 && remaingqty19 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty18.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          } 
          else if (Number(this.s.value[i].weight) < remaingqty18 && remaingqty19 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty19 = remaingqty18 - Number(this.s.value[i].weight);
            this.gain = remaingqty19;
            this.showloader = false;
          }



          else if (Number(this.s.value[i].weight) >= remaingqty19 && remaingqty20 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty19.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          } 
          else if (Number(this.s.value[i].weight) < remaingqty19 && remaingqty20 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty20 = remaingqty19 - Number(this.s.value[i].weight);
            this.gain = remaingqty20;
            this.showloader = false;
          }
 //New Code ENd

          // else {
          //   this.s.controls[i].patchValue({
          //     commoditY_WEIGHT: remaingqty20.toFixed(3),

          //   });
          //   this.gain = "";
          //   this.showloader = false;
          //   return false;
          // }



















          else if (Number(this.s.value[i].weight) >= remaingqty20 && remaingqty21 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty20.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          }
          else if (Number(this.s.value[i].weight) < remaingqty20 && remaingqty21 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty21 = remaingqty20 - Number(this.s.value[i].weight);
            this.gain = remaingqty21;
            this.showloader = false;
          }
          else if (Number(this.s.value[i].weight) >= remaingqty21 && remaingqty22 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty21.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            
            return false;
          }
          else if (Number(this.s.value[i].weight) < remaingqty21 && remaingqty22 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty22 = remaingqty21 - Number(this.s.value[i].weight);
            this.gain = remaingqty22;
            this.showloader = false;
          }


//New Code

          else if (Number(this.s.value[i].weight) >= remaingqty22 && remaingqty23 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty22.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          } 
          else if (Number(this.s.value[i].weight) < remaingqty22 && remaingqty23 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty23 = remaingqty22 - Number(this.s.value[i].weight);
            this.gain = remaingqty23;
            this.showloader = false;
          }


          else if (Number(this.s.value[i].weight) >= remaingqty23 && remaingqty24 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty23.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          } 
          else if (Number(this.s.value[i].weight) < remaingqty23 && remaingqty24 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty24 = remaingqty23 - Number(this.s.value[i].weight);
            this.gain = remaingqty24;
            this.showloader = false;
          }



          else if (Number(this.s.value[i].weight) >= remaingqty24 && remaingqty25 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty24.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          } 
          else if (Number(this.s.value[i].weight) < remaingqty24 && remaingqty25 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty25 = remaingqty24 - Number(this.s.value[i].weight);
            this.gain = remaingqty25;
            this.showloader = false;
          }



          else if (Number(this.s.value[i].weight) >= remaingqty25 && remaingqty26 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty25.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          } 
          else if (Number(this.s.value[i].weight) < remaingqty25 && remaingqty26 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty26 = remaingqty25 - Number(this.s.value[i].weight);
            this.gain = remaingqty26;
            this.showloader = false;
          }



          else if (Number(this.s.value[i].weight) >= remaingqty26 && remaingqty27 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty26.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          } 
          else if (Number(this.s.value[i].weight) < remaingqty26 && remaingqty27 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty27 = remaingqty26 - Number(this.s.value[i].weight);
            this.gain = remaingqty27;
            this.showloader = false;
          }


          else if (Number(this.s.value[i].weight) >= remaingqty27 && remaingqty28 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty27.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          } 
          else if (Number(this.s.value[i].weight) < remaingqty27 && remaingqty28 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty28 = remaingqty27 - Number(this.s.value[i].weight);
            this.gain = remaingqty28;
            this.showloader = false;
          }



          else if (Number(this.s.value[i].weight) >= remaingqty28 && remaingqty29 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty28.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          } 
          else if (Number(this.s.value[i].weight) < remaingqty28 && remaingqty29 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty29 = remaingqty28 - Number(this.s.value[i].weight);
            this.gain = remaingqty29;
            this.showloader = false;
          }



          else if (Number(this.s.value[i].weight) >= remaingqty29 && remaingqty30 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty29.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          } 
          else if (Number(this.s.value[i].weight) < remaingqty29 && remaingqty30 == 0) {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: Number(this.s.value[i].weight).toFixed(3),

            });
            remaingqty30 = remaingqty29 - Number(this.s.value[i].weight);
            this.gain = remaingqty30;
            this.showloader = false;
          }

















          else {
            this.s.controls[i].patchValue({
              commoditY_WEIGHT: remaingqty30.toFixed(3),

            });
            this.gain = "";
            this.showloader = false;
            return false;
          }
        }
       
       
      }
     


    
     
    }


  
  

    // if(this.gain != "")
    // {

    //   this.s.controls[this.gainid].patchValue({
    //     gaiN_LOSS: this.gain.toFixed(3),

    //   });
    // }



  }

  GainLossAdd(j)
  {
    for (let i = 0; i < this.s.length; i++) {


      debugger;
            if (this.s.value[i].godowN_ID == this.c.value[j].godowN_ID && this.s.value[i].compartmenT_ID == this.c.value[j].compartmenT_ID && this.s.value[i].stacK_ID == this.c.value[j].stacK_ID && this.s.value[i].iS_SPILLAGE_BAG != "1") {
              this.gainid = i;
            }
          }
          this.GainLossMethos(this.gainid,j);
  }
 
GainLossMethos(i,j)
{
  
        

          // if (this.gainu == false) {
          if (Number(this.c.value[j].gaiN_LOSS) != 0) {

            this.s.controls[i].patchValue({
              gaiN_LOSS: (Number(this.c.value[j].gaiN_LOSS)),

            });
           
            this.gainu = true;

          }
          else {
            this.s.controls[i].patchValue({
              gaiN_LOSS: '0',

            });
            
          }
       // }
      //  this.gainid = i;
      
}

Preview()
{
  debugger
  this.isSubmit = true;
    
  const rowsleted = this.rowseledted as any;
  // stop here if form is invalid
  if (this.DepForm.invalid) {
    return false;
  }
  this.showloader = true;
  if (this.SVTag == true) {
    if (!this.dep.HTCompanyName.value) {
      Swal.fire('warning', 'Please Select H&T Company NAme', 'warning');
      this.showloader = false;
      return;
    }
    if (!this.dep.ServiceName.value) {
      Swal.fire('warning', 'Please Select Service Name', 'warning');
      this.showloader = false;
      return;
    }
    if (!this.dep.ServicePrice.value) {
      Swal.fire('warning', 'Please Select Service Price', 'warning');
      this.showloader = false;
      return;
    }
  }

  let godlist: string[] = [];
  let comlist: string[] = [];
  let stypelist: string[] = [];
  let staclist: string[] = [];
  let bagslist: string[] = [];
  let weilist: string[] = [];
  let trxidlist: string[] = [];
  let stkdtlist: string[] = [];
  let gunnylist: string[] = [];
  let Existingstatuslist: string[] = [];
  let Commweightlist: string[] = [];
  let gainlosslist: string[] = [];
  let INSlist: string[] = [];
  let outbagsttl = 0;
  let outweight = 0;
  for (let j = 0; j < this.c.length; j++) {
    outweight += Number(this.c.value[j].commoditY_WEIGHT);
  }
  for (let i = 0; i < this.s.length; i++) {
    if (this.s.value[i].PQStatus == '1') {
      if (Number(this.s.value[i].Out_Bags) < 0) {
        Swal.fire('warning', "Please enter no of bags", 'warning');
        this.showloader = false;
        return false;
      }
      if (!this.s.value[i].commoditY_WEIGHT) {
        Swal.fire('warning', "Please enter Weight", 'warning');
        this.showloader = false;
        return false;
      }
      if (Number(this.s.value[i].Out_Bags) > Number(this.s.value[i].nO_OF_BAGS)) {
        Swal.fire('warning', "Stack-Out Bags is not greater than Stack-in Bags", 'warning');
        this.showloader = false;
        return false;
      }
      if (Number(this.s.value[i].weight) < Number(this.s.value[i].commoditY_WEIGHT)) {
        Swal.fire('warning', "Stack-Out Weight is not greater than Stack-in Weight", 'warning');
        this.showloader = false;
        return false;
      }
      outbagsttl += Number(this.s.value[i].Out_Bags);
 

    }

    if (Number(this.s.value[i].Out_weight) > Number(this.s.value[i].weight)) {
      Swal.fire('warning', "Stack-Out Weight is not greater than Stack-in Weight", 'warning');
      this.showloader = false;
      return false;
    }
    if (Number(this.s.value[i].Out_Bags) > 0  ||  Number(this.s.value[i].commoditY_WEIGHT) > 0) {
      INSlist.push(this.s.value[i].insurancE_VALUE);
      godlist.push(this.s.value[i].godowN_ID);
      comlist.push(this.s.value[i].compartmenT_ID);
      stypelist.push(this.s.value[i].stacK_TYPE);
      staclist.push(this.s.value[i].stacK_ID);
      bagslist.push(this.s.value[i].Out_Bags);
      weilist.push(this.s.value[i].Out_weight);
      trxidlist.push(this.s.value[i].TransId);
      stkdtlist.push(this.s.value[i].StackinDate);
      gunnylist.push(this.s.value[i].AvgGunnyWeight);
      Existingstatuslist.push(this.s.value[i].ExistingStatus);
      Commweightlist.push(this.s.value[i].commoditY_WEIGHT);
      gainlosslist.push(this.s.value[i].gaiN_LOSS);


    }
  }

  if (outbagsttl == 0 || outbagsttl != rowsleted.wO_NO_OF_BAGS) {
    Swal.fire('warning', "Stack-Out Bags is not greater than Token No Of Bags", 'warning');
    this.showloader = false;
    return false;
  }


  if (outweight == 0 || outweight.toFixed(3) != rowsleted.commoditY_WEIGHT) {
    Swal.fire('warning', "Please Enter Valid Commodity Weight, must equal to Truck Commodity Weight", 'warning');
    this.showloader = false;
    return false;
  }
  let k=0;
  for (let j = 0; j < this.c.length; j++) {

    if(this.c.value[j].commoditY_WEIGHT > 0 ||  this.c.value[j].Out_Bags >  0)
    {
      this.PreArr.push(this.formBuilder.group({
        insurancE_VALUE:[],
        godowN_ID: [''],
        godowN_NAME: [''],
        compartmenT_ID: [''],
        compartmenT_NAME: [''],
        stacK_ID: [''],
        stacK_NAME: [''],
        stacK_TYPE: [''],
        stacK_TYPE_NAME: [''],
        nO_OF_BAGS: [''],
        weight: [''],
        PQStatus: [''],
        PQDate: [''],
        Out_Bags: [''],
        Out_weight: [''],
        TransId: [''],
        StackinDate: [''],
        AvgGunnyWeight: [''],
        ExistingStatus: [''],
        commoditY_WEIGHT: [''],
        iS_SPILLAGE_BAG: [''],
        gC_GR_TYPE: [''],
        gaiN_LOSS: [''],
        commodity: [''],
      }));
    
      this.PreArr.controls[k].patchValue({
        insurancE_VALUE: this.c.value[j].insurancE_VALUE,
        godowN_ID: this.c.value[j].godowN_ID,
        godowN_NAME:  this.c.value[j].godowN_NAME,
        compartmenT_ID:  this.c.value[j].compartmenT_ID,
        compartmenT_NAME: this.c.value[j].compartmenT_NAME,
        stacK_ID:  this.c.value[j].stacK_ID,
        stacK_NAME: this.c.value[j].stacK_NAME,
        stacK_TYPE:this.c.value[j].stacK_TYPE,
        stacK_TYPE_NAME: this.c.value[j].stacK_TYPE_NAME,
        nO_OF_BAGS: this.c.value[j].nO_OF_BAGS,
        weight:this.c.value[j].weight,
        //weight: '0',
        PQStatus:this.c.value[j].PQStatus,
        PQDate:this.c.value[j].PQDate,
        Out_Bags:this.c.value[j].Out_Bags,
        Out_weight: this.c.value[j].Out_weight,
        TransId: this.c.value[j].TransId,
        StackinDate:this.c.value[j].StackinDate,
        AvgGunnyWeight: this.c.value[j].AvgGunnyWeight,
        ExistingStatus: this.c.value[j].ExistingStatus,
        commoditY_WEIGHT: this.c.value[j].commoditY_WEIGHT,
        iS_SPILLAGE_BAG: this.c.value[j].iS_SPILLAGE_BAG,
        gC_GR_TYPE: this.c.value[j].gC_GR_TYPE,
        gaiN_LOSS:this.c.value[j].gaiN_LOSS,
        commodity: this.c.value[j].commodity,
    
      });
      k++;
    }
  
 
}

console.log(this.PreArr.length);
  this.tokenID=rowsleted.tokeN_ID;
  this.Commodity=rowsleted.commodity;
  this.Variety=rowsleted.varietY_NAME;

  this.Grade=rowsleted.gradE_NAME;
  this.Crop=rowsleted.croP_YEAR_NAME;
  this.nobags=rowsleted.wO_NO_OF_BAGS;
  this.Weight=rowsleted.commoditY_WEIGHT;
this.tsheet=this.dep.trucksheetNo.value;
//this.TGDate= this.dep.TokenGenerationDate.value;
  this.showloader = false;
  this.ConformModalD.show();


} 

tokenID:any;Commodity:any;Variety:any;Grade:any;Crop:any;nobags:any;Weight:any;tsheet:any;TGDate:any;
  filteredProperties$: Observable<Property[]>;
  _properties: Property[] = [
    { key: "RequestQuery", value: "requested_for={0}" },
    { key: "FindIncident", value: "number={0}" },
    { key: "FindIncidentBySysId", value: "sys_id={0}" },
    { key: "FindRequestSysparm", value: "number={0}" }
  ];

  
  printTable() {
    debugger;
    const printableArea = document.getElementById("printableArea")!.innerHTML;
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
  <html>
    <head>
      <title>RECEIPT IN(GOVT-PSU) - STACK-IN</title>
      <style>
        /* CSS styles for better printing */
        @media print {
          /* Define print-specific styles */
          body {
            font-family: Arial, sans-serif;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
          }
          th, td {
            border: 1px solid #ddd;
            padding: 8px;
            text-align: left;
          }
          th {
            background-color: #f2f2f2;
          }
        }
      </style>
    </head>
    <body>
      ${printableArea}
    </body>
  </html>
`);
    printWindow.document.close();

    printWindow.print();

    setTimeout(() => {
      printWindow.close(); // Close the blank window
    }, 100);

  }

  RPT: any;
  RPTChange()
  {
    window.location.href = this.service.sidemenuurl + this.RPT;
  }

  //Stack Out End
}