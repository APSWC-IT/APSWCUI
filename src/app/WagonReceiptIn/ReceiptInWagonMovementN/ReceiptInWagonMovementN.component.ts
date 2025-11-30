import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { DeleteButtnrenderComponent } from 'src/app/custome-directives/delete-buttnrender/delete-buttnrender.component';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';

@Component({
    selector: 'app-ReceiptInWagonMovementN',
    templateUrl: './ReceiptInWagonMovementN.component.html',
    styleUrls: ['./ReceiptInWagonMovementN.component.css']
})
export class ReceiptInWagonMovementNComponent implements OnInit {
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
      debugger
      return this.activeCollapse === collapseId ? 'fa fa-minus' : 'fa fa-plus';
    }
    toggleCollapse(collapseId: string){
      this.activeCollapse = this.activeCollapse === collapseId ? '' : collapseId;
      if(collapseId == 'collapse1')
        {
          this.LoadTrasnportGateIn();
      
        }
        else if(collapseId == 'collapse2')
        {
          this.depWeighmentIn.wWeight.setValue("0");
        
        }
        else if(collapseId == 'collapse3')
        {
          this.depWeighmentOut.wWeight.setValue("0");
          this.depWeighmentOut.wWeight1.setValue("0");
          
        }
        else if(collapseId == 'collapse4')
        {
          this.LoadGodownsStackIn();
          this.LoadStackTypesStackIn();
          this.LoadHTCompanyServicesStackIn();
        }
        else if(collapseId == 'collapse5')
        {
            
        }
    }
    ngOnInit(): void {
      this.toggleCollapse('collapse1');
        //Gate In Wagon Movement Begin
        this.defaultColDefGateIn = {
            unSortIcon: true,
            editable: false,
            sortable: true,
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
      
        //Gate In Wagon Movement End

        //Weighment In Wagon Movement Begin
        //Weighment In Wagon Movement End


        //Weighment Out Wagon Movement Begin
        //Weighment Out Wagon Movement End
  
        //Stack In Wagon Movement Begin
        
        //Stack In Wagon Movement End
    }

    constructor(private router: Router, private service: CommonServices, private formBuilder: FormBuilder) {
        if (!this.logUserrole || this.isPasswordChanged == "0") {
          this.router.navigate(['/Login']);
          return;
        }
        //Gate In Wagon Movement Begin
        this.DepFormGateIn = this.formBuilder.group({
          MOTransport: [null, Validators.required],
          VehicleNo: ['', Validators.required],
          TruckType: [''],
          WaybillNo: ['', Validators.required],
          hours: ['', Validators.required],
          minutes: ['', Validators.required],
          ampm: ['', Validators.required],
        });
    
        this.componentsGateIn = {
          rowIdRenderer: function (params) {
            return '' + (params.rowIndex + 1);
          },
        };
        //Gate In Wagon Movement End

        //Weighment In Wagon Movement Begin

        this.frameworkComponentsWeighmentIn = {
            buttonRendererWeighmentIn:DeleteButtnrenderComponent ,
          }
      
          this.DepFormWeighmentIn = this.formBuilder.group({
            //TokenNo: [null, Validators.required],
            VWeight: ['', Validators.required],
            wWeight: [''],
          });
      
          this.defaultColDefWeighmentIn = {
            unSortIcon: true,
            editable: false,
            sortable: true,
            //flex: 1,
            minWidth: 60,
            wrapText:true,
            autoHeight:true,
            filter: true,
            floatingFilter: true,
            resizable: true,
            suppressMenu: true,
            floatingFilterComponentParams: {
              suppressFilterButton: true,
              color: 'green',
            },
          };
      
          this.componentsWeighmentIn = {
            rowIdRenderer: function (params) {
              return '' + (params.rowIndex + 1);
            },
          };

          
        //Weighment In Wagon Movement End

        //Weighment Out Wagon Movement Begin

        this.frameworkComponentsWeighmentOut = {
          buttonRendererWeighmentOut:DeleteButtnrenderComponent ,
        }
    
        this.WehoutFormWeighmentOut = this.formBuilder.group({
          //Tknid: [null, Validators.required],
          TarWeight: ['', Validators.required],
          EmptyBagsWeight: ['', Validators.required],
          NoOfBags: ['', Validators.required],
          gunnyweight: ['', Validators.required],
          grswght: [''],
          Netwght: [''],
          Commowght: [''],
          wWeight: [''],
          wWeight1: [''],
        });
    
        this.defaultColDefWeighmentOut = {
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
    
        this.componentsWeighmentOut = {
          rowIdRenderer: function (params) {
            return '' + (params.rowIndex + 1);
          },
        };
    
        //Weighment Out Wagon Movement End

        //Stack In Wagon Movement Begin

        this.frameworkComponentsStackIn = {
          buttonRendererStackIn:DeleteButtnrenderComponent ,
        }
    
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
    
        this.componentsStackIn = {
          rowIdRenderer: function (params) {
            return '' + (params.rowIndex + 1);
          },
        };
    
        this.DepFormStackIn = this.formBuilder.group({
          CommodityCode: [''],
          TokenNo: [''],
          CommodityName: [''],
          DepositorName: [''],
          ContractType: [''],
          MOT: [''],
          VehicleNO: [''],
          HTCompanyName: [null],
          ServiceName: [null],
          BagWeight: ['', Validators.required],
          ServicePrice: [null],
          MarketValue: [null, Validators.required],
          nO_OF_BAGS: [null, Validators.required],
          GunnyBags: [''],
          stackings: new FormArray([
            this.formBuilder.group({
              GodownName: [null, Validators.required],
              CompartmentName: [null, Validators.required],
              StackType: [null, Validators.required],
              StackName: [null, Validators.required],
              BagsCnt: ['', Validators.required],
              VWeight: [''],
            })
          ])
        });
      
      
        
        //Stack In Wagon Movement End


        //Gate Out Wagon Movement Begin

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
    

        //Gate Out Wagon Movement End
      }



 
    //Gate In Wagon Movement Start

  @ViewChild('agGridGateIn') agGridGateIn: AgGridAngular;
  isSubmitGateIn: boolean = false;
  DepFormGateIn: FormGroup;
  public defaultColDefGateIn;

  columnDefsGateIn = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedGateIn.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id"
    },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
    { headerName: 'Depositor Name', width: 200, field: 'name' },
    { headerName: 'Reservation ID', width: 180, field: 'bookinG_ID' },
    { headerName: 'Commodity Group', width: 180, field: 'commoditY_GROUP' },
    { headerName: 'Commodity Name', width: 200, field: 'commodity' },
    { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME' },
    { headerName: 'WRID', width:100, field: 'wM_TOKEN_ID',hide:true}

    // { headerName: 'Quantity Type', width: 250, field: 'quantitY_TYPE_NAME'},
    // { headerName: 'No Of Bags/Weight', width: 250, field: 'nO_OF_BAGS' }


  ];

  DepositorrowDataGateIn = [];

  dipositorsGateIn: any = [];
  transportsGateIn: any = [];
  gridColumnApiGateIn: any = [];
  gridApiGateIn: any = [];
  frameworkComponentsGateIn: any;
  public componentsGateIn;
  selbookidsGateIn: string = "";
  seldepidsGateIn: string = "";
  isTableGateIn: boolean = false;
  tokensGateIn: any = [];
  public rowseledtedGateIn: object;

 


  BindDataGateIn(params) {
    this.gridApiGateIn = params.api;
    this.gridColumnApiGateIn = params.columnApi;
    //params.api.setRowData(this.DepositorrowData);
    //this.gridApi.sizeColumnsToFit();
    this.LoadTokensGateIn()
  }

  LoadTokensGateIn() {
    this.showloader = true;
    this.tokensGateIn = [];
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode,"TYPEID":"WAGON_GATE_IN" }

    this.service.postData(obj, "ReceiptWagon").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.tokensGateIn = data.Details;
        this.gridApiGateIn.setRowData(this.tokensGateIn);
      }
      else {

        console.log(data.StatusMessage);
        this.gridApiGateIn.setRowData(this.tokensGateIn);

      }
    },
      error => console.log(error));
  }


  makeCellClickedGateIn(event) {
    if (this.IsPerAdd == "1") {
      this.depGateIn.VehicleNo.setValue('');
      this.depGateIn.WaybillNo.setValue('');
      this.depGateIn.MOTransport.setValue(null);

      if (event.node.selected == true) {
        this.rowseledtedGateIn = {};
        this.isTableGateIn = true;

        this.rowseledtedGateIn = event.node.data;

      }
    }

    this.LoadhoursminutesGateIn();


  }


  onSelectionChangedGateIn(event) {
    var rowCount = event.api.getSelectedNodes().length;
    //window.alert('selection changed, ' + rowCount + ' rows selected');
  }

  get depGateIn() { return this.DepFormGateIn.controls; }

  getSelectedRowsGateIn(): void {
    const selectedNodes = this.agGridGateIn.api.getSelectedNodes();
    const selectedData = selectedNodes.map(node => node.data);
    this.selbookidsGateIn = selectedData.map(node => `${node.bookinG_ID}`).join(',');
    this.seldepidsGateIn = selectedData.map(node => `${node.registereD_ID}`).join(',');
  }

  LoadDepositorListGateIn() {
    this.showloader = true;
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode }

    this.service.postData(obj, "GetSpaceReservationDetails").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.dipositorsGateIn = data.Details;
        this.gridApiGateIn.setRowData(this.dipositorsGateIn);
      }
      else
        this.gridApiGateIn.setRowData(this.dipositorsGateIn);

    },
      error => console.log(error));
  }

  LoadTrasnportGateIn() {
    this.showloader = true;
    this.service.getData("GetTransportDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.transportsGateIn = data.Details;
      }
    },
      error => console.log(error));
  }

  SaveGateInDetailsGateIn(stype) {
    const savetype: string = stype;
    this.getSelectedRowsGateIn();
    this.isSubmitGateIn = true;

    // stop here if form is invalid
    if (this.DepFormGateIn.invalid) {
      return false;
    }

    if (!this.selbookidsGateIn) {
      Swal.fire('warning', "Please Select at least One Depositor", 'warning');
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();  
    const rowsleted = this.rowseledtedGateIn as any;
    req.INPUT_01 = rowsleted.tokeN_ID;//this.dep.TokenNo.value;
    req.INPUT_02 = this.workLocationCode;//wh id
    req.INPUT_03 = this.depGateIn.VehicleNo.value;
    req.INPUT_04 = this.depGateIn.MOTransport.value;
    req.INPUT_05 = 'LOADED' //this.dep.TruckType.value;
    req.INPUT_06 = "1";//Receipt In
    req.INPUT_07 = rowsleted.bookinG_ID;//Booking id      
    req.INPUT_08 = rowsleted.registereD_ID;//Farmer id
    req.INPUT_09 = rowsleted.registratioN_TYPE;//registration type
    req.INPUT_10 = rowsleted.commodity_id;
    req.INPUT_12 = this.depGateIn.WaybillNo.value;
    req.INPUT_13 = rowsleted.wM_TOKEN_ID;//wagon request id
    req.INPUT_14=this.depGateIn.hours.value+":"+this.depGateIn.minutes.value+" "+ this.depGateIn.ampm.value;
    //commodity_id
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    
    console.log(req,"ReceiptinWagon gateIn")
    this.service.postData(req, "SaveGateIn").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + ", Gate IN Deatils Saved Successfully !!!", 'success');
        if (savetype == 'save')
        {
          
          this.isSubmitGateIn = false;
          this.isTableGateIn = false;
          this.DepFormGateIn.reset();
          this.LoadTokensGateIn();
          this.LoadTokensWeighmentIn();
            //window.location.href = this.service.sidemenuurl + '/ReceiptInWagon';
        }
        else
          //this.router.navigate(['/WagonWeighmentIn']);
        {
            //window.location.href = this.service.sidemenuurl + '/WagonWeighmentIn';
            this.toggleCollapse('collapse2');
            this.isSubmitGateIn = false;
            this.isTableGateIn = false;
            this.DepFormGateIn.reset();
            this.LoadTokensGateIn();
            this.LoadTokensWeighmentIn();
        }
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }



  

  
  hourslistGateIn:any[];
  minuteslistGateIn:any[];
  ampmlistGateIn:any[];
  LoadhoursminutesGateIn() {

    this.showloader = true;
    const req = new InputRequest();
   req.TYPEID="NUMBERS_GET";
   req.DIRECTION_ID="37";
  
   req.INPUT_01="12";
    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}  
      if (data.StatusCode == "100") {              
        this.hourslistGateIn = data.Details;
          }
          this.loadminutGateIn();
    },
      error => console.log(error)); 
  
  


  }

  loadminutGateIn()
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
        this.minuteslistGateIn = data.Details;
          }
          
    },
      error => console.log(error)); 
  }



    //Gate In Wagon Movement End

    //Weighment In Wagon Movement Begin

  @ViewChild('agGridWeighmentIn') agGridWeighmentIn: AgGridAngular;
  isSubmitWeighmentIn: boolean = false;

  DepFormWeighmentIn: FormGroup;
  tokensWeighmentIn: any = [];
  tokeninfoWeighmentIn: any = [];

  isTableWeighmentIn: boolean = false;
  gridColumnApiWeighmentIn: any = [];
  gridApiWeighmentIn: any = [];
  public rowseledtedWeighmentIn: object;
  frameworkComponentsWeighmentIn: any;
  public componentsWeighmentIn;
  public defaultColDefWeighmentIn;

  columnDefsWeighmentIn = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Token ID', width: 100, field: 'tokeN_ID',hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedWeighmentIn.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id"
    },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
    { headerName: 'Depositor Name', width: 200, field: 'registratioN_NAME' },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },
    // { headerName: 'Commodity Group', width: 150, field: 'commoditY_GROUP' },
    { headerName: 'Commodity Name', width: 180, field: 'commodity' },
    { headerName: 'Contract Type', width: 120, field: 'contracT_TYPE_NAME' },
    // { headerName: 'Quantity Type', width: 250, field: 'quantitY_TYPE_NAME' },
    // { headerName: 'No Of Bags/Weight', width: 250, field: 'nO_OF_BAGS },   
    { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME' },
    { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER' },
    { headerName: 'WRID', width:100, field: 'wM_TOKEN_ID',hide:true},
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
        Swal.fire('success', "Token : " + this.tokeNWeighmentIn+ " , Weighment In Deatils Deleted Successfully !!!", 'success');
        //this.reloadCurrentRoute();
        //this.router.navigate(['/WagonGateIn']);
        window.location.href = this.service.sidemenuurl + '/ReceiptInWagon';
        return;


      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }


  get depWeighmentIn() { return this.DepFormWeighmentIn.controls; }

  LoadTokensWeighmentIn() {
    this.showloader = true; let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode,"TYPEID":"WAGON_WEIGHT_IN" }
    this.tokensWeighmentIn = [];
    this.service.postData(obj, "ReceiptWagon").subscribe(data => {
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

  GetTokenInfoWeighmentIn(event) {
    this.tokeninfoWeighmentIn = [];
    if (event) {
      this.showloader = true;
      let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": event }

      this.service.postData(obj, "GetTokenInfo").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.tokeninfoWeighmentIn = data.Details;
        }
      },
        error => console.log(error));
    }

  }
  grasskgWeighmentIn:any;
  grosschangeWeighmentIn()
  {
    this.grasskgWeighmentIn=Number((this.depWeighmentIn.VWeight.value * 1000).toFixed(3));
  }

  SaveWeightDetailsWeighmentIn(stype) {
    const savetype: string = stype;
    this.isSubmitWeighmentIn = true;

    // stop here if form is invalid
    if (this.DepFormWeighmentIn.invalid) {
      return false;
    }
    // if(Number(this.dep.VWeight.value) > 99)
    // {
    //   Swal.fire('warning', 'Please enter valid Gross weight in MTs', 'warning');return false;
    // }

    this.showloader = true;
    const rowsleted = this.rowseledtedWeighmentIn as any;
    const req = new InputRequest();  
    req.INPUT_01 = rowsleted.tokeN_ID;//this.dep.TokenNo.value;
    req.INPUT_02 = this.workLocationCode;
    req.INPUT_03 = this.depWeighmentIn.VWeight.value;
    req.INPUT_04 = "1";//Receipt In
    req.INPUT_05 = rowsleted.wM_TOKEN_ID;//wagon request id
    req.INPUT_06 =    this.depWeighmentIn.wWeight.value;
    req.INPUT_07 = this.wupdateWeighmentIn;//wagon request id
    req.INPUT_09 = this.grasskgWeighmentIn;//(parseFloat(this.dep.VWeight.value) * 1000).toString();//Gross weight in kgs
    req.INPUT_10 = (parseFloat(this.depWeighmentIn.wWeight.value) / 1000).toString();//weighbridge weight in MTs

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    console.log(req,'ReceiptinWagon WeighmentIn')

    this.service.postData(req, "SaveWeighmentIn").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Weighment IN Deatils Saved Successfully !!!", 'success');
        if (savetype == 'save')
        {
          
          
          this.isSubmitWeighmentIn = false;
          this.isTableWeighmentIn = false;
          this.DepFormWeighmentIn.reset();
          this.LoadTokensWeighmentIn();
          this.LoadTokensWeighmentOut();
        }
          //window.location.href = this.service.sidemenuurl + '/ReceiptInWagon';
        else
          //this.router.navigate(['/WagonWeighmentOut']);
          {
            this.toggleCollapse('collapse3');
            this.isSubmitWeighmentIn = false;
            this.isTableWeighmentIn = false;
            this.DepFormWeighmentIn.reset();
            this.LoadTokensWeighmentIn();
            this.LoadTokensWeighmentOut();
            //window.location.href = this.service.sidemenuurl + '/WagonWeighmentOut';
          }
          
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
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
         this.depWeighmentIn.wWeight.setValue(data.Details[0].wB_WEIGHT);
         this.wupdateWeighmentIn=data.Details[0].wB_WEIGHT_UD_DATE;
         this.wuWeighmentIn = true;
         }
         else
         {
           this.depWeighmentIn.wWeight.setValue(0);
           this.wuWeighmentIn = false;
         }
       
       }
       else
         Swal.fire('warning', data.StatusMessage, 'warning');
     },
       error => console.log(error));
   }

    
    //Weighment In Wagon Movement End


    //Weighment Out Wagon Movement Begin


    @ViewChild('agGridWeighmentOut') agGridWeighmentOut: AgGridAngular;
  isSubmitWeighmentOut: boolean = false;

  isTableWeighmentOut: boolean = false;
  WehoutFormWeighmentOut: FormGroup;
  TokenlistWeighmentOut: any = [];
  tokeninfoWeighmentOut: any = [];
  public defaultColDefWeighmentOut;


  gridColumnApiWeighmentOut: any = [];
  gridApiWeighmentOut: any = [];
  public rowseledtedWeighmentOut: object;
  frameworkComponentsWeighmentOut: any;
  public componentsWeighmentOut;


  columnDefsWeighmentOut = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedWeighmentOut.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id"
    },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
    { headerName: 'Depositor Name', width: 200, field: 'regisratioN_NAME' },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },
    //{ headerName: 'Commodity Group', width: 150, field: 'commoditY_GROUP' },
    { headerName: 'Commodity Name', width: 200, field: 'commodity' },
    { headerName: 'Contract Type', width: 100, field: 'contracT_TYPE_NAME' },
    // { headerName: 'Quantity Type', width: 250, field: 'quantitY_TYPE_NAME' },
    // { headerName: 'No Of Bags/Weight', width: 250, field: 'nO_OF_BAGS' },   
    { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME' },
    { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER' },
    { headerName: 'WRID', width:100, field: 'wM_TOKEN_ID',hide:true},
    { headerName: 'Action', unSortIcon: false, width: 100,hide: (this.IsPerAdd != "1"), floatingFilter: false, cellRenderer: 'buttonRendererWeighmentOut' }



  ];




  BindDataWeighmentOut(params) {
    this.gridApiWeighmentOut = params.api;
    this.gridColumnApiWeighmentOut = params.columnApi;

    this.LoadTokensWeighmentOut();
  }


  dataclickedWeighmentOut(params) {
    
    
    if (params.colDef.cellRenderer == "buttonRendererWeighmentOut") {
      this.DeleteTokenWeighmentOut(params);
  

    }
  }
 
  tokeNWeighmentOut:any;
  DeleteTokenWeighmentOut(row): void {
    //this.showloader = true;
    const data = row.data;
   this. tokeNWeighmentOut=data.tokeN_ID;
    Swal.fire({
      title: 'If Token was deleted ,It will moved to Gate In Stage',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Delete',
      denyButtonText: `Don't delete`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        this.FinalDeleteWeighmentOut();
        
      } else if (result.isDenied) {
        return false
      }
    })
   
  }
FinalDeleteWeighmentOut()
  {
    this.showloader = true;
    //const data = row.data;
    const req = new InputRequest();

    req.INPUT_01 =this.workLocationCode;
    req.INPUT_02 =this.tokeNWeighmentOut;


    this.service.postData(req, "TokenDelete").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + this.tokeNWeighmentOut+ " , Weighment Out Deatils Deleted Successfully !!!", 'success');
        //this.reloadCurrentRoute();
        window.location.href = this.service.sidemenuurl + '/ReceiptInWagon';
        //this.router.navigate(['/WagonGateIn']);
        return;

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }


  get depWeighmentOut() { return this.WehoutFormWeighmentOut.controls; }

  LoadTokensWeighmentOut() {
    this.showloader = true;
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode,"TYPEID":"WAGON_WEIGHT_OUT" }
    this.TokenlistWeighmentOut = [];
    this.service.postData(obj, "ReceiptWagon").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.TokenlistWeighmentOut = data.Details;
        this.gridApiWeighmentOut.setRowData(this.TokenlistWeighmentOut);
      }
      else {

        console.log(data.StatusMessage);
        this.gridApiWeighmentOut.setRowData(this.TokenlistWeighmentOut);

      }
    },
      error => console.log(error));
  }
tokenWeighmentOut:any;
  makeCellClickedWeighmentOut(event) {
    if (this.IsPerAdd == "1") {
      if (event.node.selected == true) {
        this.rowseledtedWeighmentOut = {};
        this.isTableWeighmentOut = true;
        this.depWeighmentOut.grswght.setValue(event.node.data.grosS_WEIGHT);
        this.rowseledtedWeighmentOut = event.node.data;

        this.tokenWeighmentOut="";
        this.tokenWeighmentOut=event.node.data.tokeN_ID;

      }

    }

  }

  onSelectionChangedWeighmentOut(event) {
    var rowCount = event.api.getSelectedNodes().length;
    //window.alert('selection changed, ' + rowCount + ' rows selected');
  }

  GetTokenInfoWeighmentOut(event) {
    this.tokeninfoWeighmentOut = [];
    if (event) {
      this.showloader = true;
      let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": event, "INPUT_02": "COMDLISTOFTKN" }

      this.service.postData(obj, "Weighment_OUTTokenList").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.tokeninfoWeighmentOut = data.Details;
          this.filldetailsWeighmentOut(this.tokeninfoWeighmentOut)
          this.isTableWeighmentOut = true;
        }
      },
        error => console.log(error));
    }

  }

  filldetailsWeighmentOut(data: any) {

    this.depWeighmentOut.grswght.setValue(data[0].grosS_WEIGHT);
  }
  tarkgWeighmentOut:any;
  LoadnetweghtWeighmentOut(val) {
    const grossweight = Number(this.depWeighmentOut.grswght.value);
    const tareweight = Number(this.depWeighmentOut.TarWeight.value);
    if (tareweight >= grossweight) {
      Swal.fire('info', "Tare Weight is Not Greater than Gross Weight !!!", 'info');
      this.depWeighmentOut.TarWeight.setValue("");
      this.depWeighmentOut.Netwght.setValue("");
      return false;

    }
    else {
      this.depWeighmentOut.Netwght.setValue((Number(this.depWeighmentOut.grswght.value) - Number(this.depWeighmentOut.TarWeight.value)).toFixed(3))
      if (this.depWeighmentOut.EmptyBagsWeight.value) {
        this.depWeighmentOut.Commowght.setValue((Number(this.depWeighmentOut.Netwght.value) - Number(this.depWeighmentOut.EmptyBagsWeight.value)).toFixed(3))
      }
    }

    this.tarkgWeighmentOut=Number((this.depWeighmentOut.TarWeight.value * 1000).toFixed(3));
  }

  taregunnyWeighmentOut(val) {
    //this.dep.NoOfBags.setValue("");
    //this.dep.NoOfBags.setValue("");
    this.depWeighmentOut.EmptyBagsWeight.setValue("");

    this.depWeighmentOut.EmptyBagsWeight.setValue(((Number(this.depWeighmentOut.gunnyweight.value) * Number(this.depWeighmentOut.NoOfBags.value)) / 1000).toFixed(3))

    this.LoadCommweghtWeighmentOut();
  }
  LoadCommweghtWeighmentOut() {
    const netweight = Number(this.depWeighmentOut.Netwght.value);
    const empweight = Number(this.depWeighmentOut.EmptyBagsWeight.value);
    if (empweight >= netweight) {
      Swal.fire('info', "Empty Bags Weight is Not Greater than Net Weight !!!", 'info');
      this.depWeighmentOut.empweight.setValue("");
      this.depWeighmentOut.netweight.setValue("");
      return false;

    }
    else {
      this.depWeighmentOut.Commowght.setValue((Number(this.depWeighmentOut.Netwght.value) - Number(this.depWeighmentOut.EmptyBagsWeight.value)).toFixed(3))
    }


    this.LoadnetweghtWeighmentOut('');
  }

  SaveWeightDetailsWeighmentOut(stype) {
    const savingtype: string = stype;
    this.isSubmitWeighmentOut = true; 

    // stop here if form is invalid
    if (this.WehoutFormWeighmentOut.invalid) {
      return false;
    }
    // if(Number(this.dep.TarWeight.value) > 20)
    // {
    //   Swal.fire('warning', 'Please enter valid Empty Vehicle weight in MTs', 'warning');return false;
    // }
    if (Number(this.depWeighmentOut.TarWeight.value) > Number(this.depWeighmentOut.grswght.value)) {
      Swal.fire('warning', "Empty Vehicle Weight not greater than Gross Weight", 'warning');
      return false;
    }

    this.showloader = true;
    const rowsleted = this.rowseledtedWeighmentOut as any;
    const req = new InputRequest();  
    req.INPUT_01 = this.depWeighmentOut.TarWeight.value;
    req.INPUT_02 = rowsleted.tokeN_ID;//this.dep.Tknid.value;
    req.INPUT_03 = "0"; //this.dep.EmptyBagsWeight.value;    
    req.INPUT_04 = this.depWeighmentOut.Netwght.value;
    req.INPUT_05 = this.workLocationCode;
    req.INPUT_06 = "1";
    req.INPUT_07 = this.depWeighmentOut.Commowght.value;
    req.INPUT_08 = this.depWeighmentOut.EmptyBagsWeight.value;
    //req.INPUT_09 = rowsleted.wM_TOKEN_ID;//wagon request id

    req.INPUT_09 = this.depWeighmentOut.wWeight.value;
    req.INPUT_10 = this.wupdateWeighmentOut;
    req.INPUT_11 = this.depWeighmentOut.wWeight1.value;
    req.INPUT_12 =this.wupdateWeighmentOut;
    req.INPUT_14 = this.tarkgWeighmentOut;//(Number(this.dep.TarWeight.value) * 1000).toFixed(3)//Tare weight in kgs
    req.INPUT_15 = (Number(this.depWeighmentOut.wWeight.value) / 1000).toFixed(3);//weighbridge weight in MTs


    req.INPUT_21 = this.depWeighmentOut.NoOfBags.value;
    req.INPUT_22 = this.depWeighmentOut.gunnyweight.value;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    console.log(req,'ReceiptinWagon Weightmentout');

    this.service.postData(req, "SaveWeighmentOut").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Weighment Out Deatils Saved Successfully !!!", 'success');
        if (savingtype == 'save')
        {
          
          this.isSubmitWeighmentOut = false;
          this.isTableWeighmentOut = false;
          this.WehoutFormWeighmentOut.reset();
          this.LoadTokensStackIn();
          this.LoadTokensWeighmentOut();
        }  //window.location.href = this.service.sidemenuurl + '/ReceiptInWagon';
        else
        {
          this.toggleCollapse('collapse4');
          this.isSubmitWeighmentOut = false;
          this.isTableWeighmentOut = false;
          this.WehoutFormWeighmentOut.reset();
          this.LoadTokensStackIn();
          this.LoadTokensWeighmentOut();
          //window.location.href = this.service.sidemenuurl + '/WagonStacking';

        }  
          //this.router.navigate(['/WagonStacking']);
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }

  

  
  wupdateWeighmentOut:any;

  wuWeighmentOut:boolean=false;

  wupdate1WeighmentOut:any;

  wu1WeighmentOut:boolean=false;
   CapturewWeighmentOut(val)
   {
      
 
     this.showloader = true;
     const rowsleted = this.rowseledtedWeighmentOut as any;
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
            this.depWeighmentOut.wWeight.setValue(data.Details[0].wB_WEIGHT);
            this.wupdateWeighmentOut=data.Details[0].wB_WEIGHT_UD_DATE;
            this.wuWeighmentOut = true;
           }
           else if(val=="gunny")
           {
            this.depWeighmentOut.wWeight1.setValue(data.Details[0].wB_WEIGHT);
            this.wupdate1WeighmentOut=data.Details[0].wB_WEIGHT_UD_DATE;
            this.wu1WeighmentOut = true;
           }

         }
         else
         {
          if(val=="tare")
          {
           this.depWeighmentOut.wWeight.setValue(0);
          
           this.wuWeighmentOut = false;
       
          }
          else if(val=="gunny")
          {
          
            this.depWeighmentOut.wWeight1.setValue(0);
          
            this.wu1WeighmentOut = false;
          }

         }
       
       }
       else
         Swal.fire('warning', data.StatusMessage, 'warning');
     },
       error => console.log(error));
   }

   
  
    
    //Weighment Out Wagon Movement End


    //Stack In Wagon Movement Begin
  @ViewChild('agGridStackIn') agGridStackIn: AgGridAngular;
  isSubmitStackIn: boolean = false;
  DepFormStackIn: FormGroup;
  tokensStackIn: any = [];
  commoditiesStackIn: any = [];
  godownsStackIn: any = [];
  comartmentsStackIn: any = [];
  stacktypesStackIn: any = [];
  stacksStackIn: any = [];

  isTableStackIn: boolean = false;
  gridColumnApiStackIn: any = [];
  gridApiStackIn: any = [];
  public rowseledtedStackIn: object;
  frameworkComponentsStackIn: any;
  public componentsStackIn;
  public defaultColDefStackIn;
  htcomlistStackIn: string[] = [];
  htserlistStackIn: string[] = [];
  htpriclistStackIn: string[] = [];

  columnDefsStackIn = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedStackIn.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id",
    },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
    { headerName: 'Depositor Name', width: 200, field: 'regisratioN_NAME', },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID', },
    { headerName: 'No Of Bags',  width: 100, field: 'wO_NO_OF_BAGS',   },   
     { headerName: 'Commodity Weight', width: 150, field: 'commoditY_WEIGHT', },
    { headerName: 'Commodity Name', width: 200, field: 'commodity', },
    { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME', },
    // { headerName: 'Quantity Type',  width: 250, field: 'quantitY_TYPE_NAME',   },
   
    { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME', },
    { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER', },
    { headerName: 'WRID', width:100, field: 'wM_TOKEN_ID',hide:true},
    { headerName: 'Action', unSortIcon: false, width: 100,hide: (this.IsPerAdd != "1"), floatingFilter: false, cellRenderer: 'buttonRendererStackIn' }


  ];

  
  BindDataStackIn(params) {
    this.gridApiStackIn = params.api;
    this.gridColumnApiStackIn = params.columnApi;

    this.LoadTokensStackIn();
  }
  dataclickedStackIn(params) {
    
    
    if (params.colDef.cellRenderer == "buttonRendererStackIn") {
      this.DeleteTokenStackIn(params);
  

    }
  }
 
  tokeNStackIn:any;
  DeleteTokenStackIn(row): void {
    //this.showloader = true;
    const data = row.data;
   this. tokeNStackIn=data.tokeN_ID;
    Swal.fire({
      title: 'If Token was deleted ,It will moved to Gate In Stage',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Delete',
      denyButtonText: `Don't delete`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        this.FinalDeleteStackIn();
        
      } else if (result.isDenied) {
        return false
      }
    })
   
  }
FinalDeleteStackIn()
  {
    this.showloader = true;
    //const data = row.data;
    const req = new InputRequest();

    req.INPUT_01 =this.workLocationCode;
    req.INPUT_02 =this.tokeNStackIn;


    this.service.postData(req, "TokenDelete").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + this.tokeNStackIn+ " , Stacking  Deatils Deleted Successfully !!!", 'success');
        //this.reloadCurrentRoute();
        //this.router.navigate(['/WagonGateIn']);
        window.location.href = this.service.sidemenuurl + '/ReceiptInWagon';
        return;

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }

  get depStackIn() { return this.DepFormStackIn.controls; }
  get sStackIn() { return this.depStackIn.stackings as FormArray; }

  @ViewChild('sdetailsStackIn') public sdetailsStackIn: ModalDirective;
  AddStackStackIn() {
    this.sStackIn.push(this.formBuilder.group({
      GodownName: [null, Validators.required],
      CompartmentName: [null, Validators.required],
      StackType: [null, Validators.required],
      StackName: [null, Validators.required],
      BagsCnt: ['', Validators.required],
      VWeight: [''],
    }));
  }

  RemoveStackStackIn(index) {
    this.sStackIn.removeAt(index);
  }

  LoadTokensStackIn() {
    this.showloader = true;
    this.SaveNextBtnStackIn = true;
    this.tokensStackIn = [];
     let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode,"TYPEID":"WAGON_STACK_IN" }

    this.service.postData(obj, "ReceiptWagon").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.tokensStackIn = data.Details;
        this.gridApiStackIn.setRowData(this.tokensStackIn);
      }
      else {

        console.log(data.StatusMessage);
        this.gridApiStackIn.setRowData(this.tokensStackIn);

      }
    },
      error => console.log(error));
  }

  LoadHTCompanyServicesStackIn() {
    this.showloader = true;
    this.htcomlistStackIn =[];
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode }

    this.service.postData(obj, "GetWHHTContractors").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.htcomlistStackIn = data.Details;
        if (this.htcomlistStackIn.length == 1) {
          this.depStackIn.HTCompanyName.setValue(data.Details[0].hT_REGISTRATION_ID);
          this.LoadHTServicesStackIn(data.Details[0].hT_REGISTRATION_ID);
        }
      }
    },
      error => console.log(error));
  }

  LoadHTServicesStackIn(event) {
    this.showloader = true;
    this.htserlistStackIn = [];
    this.depStackIn.ServiceName.setValue(null);
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode, "INPUT_02": "1", "INPUT_03": "Inward", "INPUT_04": event }

    this.service.postData(obj, "GetHTServicesList").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.htserlistStackIn = data.Details;
      }
    },
      error => console.log(error));
  }

  LoadGodownsStackIn() {
    this.showloader = true;
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode }

    this.service.postData(obj, "GetGodowns").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.godownsStackIn = data.Details;
      }
    },
      error => console.log(error));
  }

  LoadStackTypesStackIn() {
    this.showloader = true;

    this.service.getData("GetStackTypes").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.stacktypesStackIn = data.Details;
      }
    },
      error => console.log(error));
  }
  CalBagWeightStackIn:any; SVTagStackIn:boolean=false;tokenStackIn:any;
  makeCellClickedStackIn(event) {
    if (this.IsPerAdd == "1") {
      if (event.node.selected == true) {
        this.CalBagWeightStackIn="";
        this.rowseledtedStackIn = {};
        this.isTableStackIn = true;
        this.ClearBookingDatailsStackIn();
        this.CalBagWeightStackIn=((Number(event.node.data.commoditY_WEIGHT) / Number(event.node.data.wO_NO_OF_BAGS)) * 1000) .toFixed(3);
        this.depStackIn.nO_OF_BAGS.setValue(event.node.data.wO_NO_OF_BAGS);
         this.depStackIn.BagWeight.setValue(this.CalBagWeightStackIn);
         
        this.rowseledtedStackIn = event.node.data;

        if (event.node.data.iS_SUPER_VISION_APPLICABLE == "0") {
          this.SVTagStackIn = false;
        }
        else
          this.SVTagStackIn = false;

          this.tokenStackIn="";
          this.tokenStackIn=event.node.data.tokeN_ID;
      
       // this.dep.BagWeight.setValue(event.node.data.bagS_WEIGHT);

      }
    }
  }

  GetPriceStackIn(event) {
    this.sStackIn.reset();
    this.sStackIn.clear();

    this.sStackIn.push(this.formBuilder.group({
      GodownName: [null, Validators.required],
      CompartmentName: [null, Validators.required],
      StackType: [null, Validators.required],
      StackName: [null, Validators.required],
      BagsCnt: ['', Validators.required],
      VWeight: [''],
    }));
    if (this.depStackIn.ServiceName.value && this.depStackIn.BagWeight.value) {
      this.htpriclistStackIn = [];
      this.showloader = true;
      let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode, "INPUT_02": "1", "INPUT_03": "Inward", "INPUT_04": this.depStackIn.ServiceName.value, "INPUT_05": this.depStackIn.BagWeight.value, "INPUT_06": this.depStackIn.HTCompanyName.value }

      this.service.postData(obj, "GetHTServicesPrice").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.htpriclistStackIn = data.Details;
        }
      },
        error => console.log(error));
    }
    else {
      this.htpriclistStackIn = [];
    }
  }

  // CalStackWeight(event, index) {
  //   if (this.dep.BagWeight.value && this.s.value[index].BagsCnt) {
  //     this.s.controls[index].patchValue({ VWeight: ((Number(this.dep.BagWeight.value) * Number(this.s.value[index].BagsCnt)) / 1000).toFixed(3) })
  //   }
  //   else
  //     this.s.controls[index].patchValue({ VWeight: '' })
  // }

  GetTokenInfoStackIn(event) {
    this.ClearBookingDatailsStackIn();
    this.depStackIn.CommodityName.setValue(null);
    this.commoditiesStackIn = [];
    if (event) {
      this.showloader = true;
      let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": event }

      this.service.postData(obj, "GetStackTokenInfo").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.commoditiesStackIn = data.Details;
        }
      },
        error => console.log(error));
    }
  }

  GetCommodityInfoStackIn(event) {
    this.ClearBookingDatailsStackIn();
    const data = this.commoditiesStackIn.filter(x => x.bookinG_ID == event);
    if (data[0]) {
      this.FillBookingDatailsStackIn(data[0]);
    }
  }

  FillBookingDatailsStackIn(data) {
    this.depStackIn.CommodityCode.setValue(data.commoditY_ID);
    this.depStackIn.DepositorName.setValue(data.registratioN_NAME);
    this.depStackIn.ContractType.setValue(data.contracT_TYPE_NAME);
    this.depStackIn.MOT.setValue(data.modE_OF_TRANSPORT_NAME);
    this.depStackIn.VehicleNO.setValue(data.vehiclE_NUMBER);
  }

  ClearBookingDatailsStackIn() {
    this.DepFormStackIn.reset();
    this.htserlistStackIn = [];
    this.htpriclistStackIn = [];
    this.comartmentsStackIn = [];
    this.stacksStackIn = [];
    this.sStackIn.reset();
    this.sStackIn.clear();

    this.sStackIn.push(this.formBuilder.group({
      GodownName: [null, Validators.required],
      CompartmentName: [null, Validators.required],
      StackType: [null, Validators.required],
      StackName: [null, Validators.required],
      BagsCnt: ['', Validators.required],
      VWeight: [''],
    }));

  }

  GetCompartmentInfoStackIn(event, ind) {
    this.comartmentsStackIn = [];
    this.stacksStackIn = [];

    this.sStackIn.controls[ind].patchValue({
      CompartmentName: null,
      StackType: null,
      StackName: null,
      BagsCnt: '',
      VWeight: '',
    });

    if (event) {
      this.showloader = true;
      let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode, "INPUT_02": event }

      this.service.postData(obj, "GetCompartments").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.comartmentsStackIn = data.Details;
        }
      },
        error => console.log(error));
    }
  }

  GetStacksInfoStackIn(event, ind) {
    this.stacksStackIn = [];
    this.sStackIn.controls[ind].patchValue({
      StackType: null,
      StackName: null,
      BagsCnt: '',
      VWeight: '',
    });

    if (event) {
      this.showloader = true;
      let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode, "INPUT_02": this.sStackIn.value[ind].GodownName, "INPUT_03": event }

      this.service.postData(obj, "GetStacks").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.stacksStackIn = data.Details;
        }
      },
        error => console.log(error));
    }
  }
  SaveNextBtnStackIn:boolean=true;
  
  SaveStackingStackIn(val) {
    
    this.isSubmitStackIn = true;
debugger;
    // stop here if form is invalid
    if (this.DepFormStackIn.invalid) {
      
    return false;
      
    }
    

    let godlist: string[] = [];
    let comlist: string[] = [];
    let stypelist: string[] = [];
    let staclist: string[] = [];
    let bagslist: string[] = [];
    let weilist: string[] = [];
    let bagsCnt: number = 0;
    let weightCnt: number = 0;
    let gunnylist: string[] = [];

    const rowsleted = this.rowseledtedStackIn as any;
    //const gunnybagweight = (((rowsleted.emptY_BAGS_WEIGHT ?? 0) / this.depStackIn.nO_OF_BAGS.value ?? 1) * 1000).toFixed(3);
    const gunnybagweight = (((rowsleted.emptY_BAGS_WEIGHT == null || rowsleted.emptY_BAGS_WEIGHT == undefined ? 0 : rowsleted.emptY_BAGS_WEIGHT) / (this.depStackIn.nO_OF_BAGS.value == null || this.depStackIn.nO_OF_BAGS.value == undefined ? 1 : this.depStackIn.nO_OF_BAGS.value) * 1000)).toFixed(3);

    for (let i = 0; i < this.sStackIn.length; i++) {
      bagsCnt = bagsCnt + Number(this.sStackIn.value[i].BagsCnt);
      weightCnt = weightCnt + Number(this.sStackIn.value[i].VWeight);
      godlist.push(this.sStackIn.value[i].GodownName);
      comlist.push(this.sStackIn.value[i].CompartmentName);
      stypelist.push(this.sStackIn.value[i].StackType);
      staclist.push(this.sStackIn.value[i].StackName);
      bagslist.push(this.sStackIn.value[i].BagsCnt);
      weilist.push(this.sStackIn.value[i].VWeight);
      gunnylist.push(gunnybagweight);
    }

    if (bagsCnt !=  this.depStackIn.nO_OF_BAGS.value) {
      Swal.fire('warning', "Total Stack-in Number Of Bags Must be Equal To " + this.depStackIn.nO_OF_BAGS.value, 'warning');
      return false;
    }

    if (weightCnt.toFixed(3) !=  rowsleted.commoditY_WEIGHT) {
      Swal.fire('warning', "Total  Stack in Weight Must be Equal To " + rowsleted.commoditY_WEIGHT, 'warning');
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();  
    const bcount: string = rowsleted.booking_count;
    req.INPUT_01 = rowsleted.warehousE_ID;
    req.INPUT_02 = rowsleted.tokeN_ID;
    req.INPUT_03 = rowsleted.bookinG_ID
    req.INPUT_04 = rowsleted.commodity_id;
    req.INPUT_05 = godlist.join(',');
    req.INPUT_06 = comlist.join(',');
    req.INPUT_07 = staclist.join(',');
    req.INPUT_08 = stypelist.join(',');
    req.INPUT_09 = bagslist.join(',');
    req.INPUT_10 = weilist.join(',');
    req.INPUT_11 = "1";//Receipt In
    req.INPUT_12 = rowsleted.reservatioN_ID;
    req.INPUT_13 = rowsleted.registratioN_TYPE;
    req.INPUT_16 = this.depStackIn.HTCompanyName.value;
    req.INPUT_17 = this.depStackIn.ServiceName.value;
    req.INPUT_18 = "1";
    req.INPUT_19 = this.depStackIn.BagWeight.value;
    req.INPUT_20 = this.depStackIn.ServicePrice.value;
    req.INPUT_21 = this.depStackIn.MarketValue.value;
    req.INPUT_22 = this.depStackIn.GunnyBags.value;
    req.INPUT_23 = "Inward";
    req.INPUT_24 = gunnylist.join(',');;
    req.INPUT_25 = rowsleted.wM_TOKEN_ID;//wagon request id

    req.INPUT_31 = rowsleted.varietY_ID;
    req.INPUT_32 = rowsleted.gradE_ID;
    req.INPUT_33 = rowsleted.croP_YEAR;
    req.INPUT_34 =rowsleted.insurancE_VALUE;
  
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    console.log(req,'ReceiptinWagon stackIn');
    
    this.SaveNextBtnStackIn = false;
    this.service.postData(req, "SaveStacking").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Stacking Deatils Saved Successfully !!!", 'success');
        if (val == 'next')
          //this.router.navigate(['/WagonGateOut']);
          {
            this.toggleCollapse('collapse5');
            this.isSubmitStackIn = false;
            this.isTableStackIn = false;
            this.DepFormStackIn.reset();
            this.LoadTokensGateOut();
            this.LoadTokensStackIn();
          }
        else
        {
          this.isSubmitStackIn = false;
          this.isTableStackIn = false;
          this.DepFormStackIn.reset();
          this.LoadTokensStackIn();
          this.LoadTokensGateOut();
        }
          //window.location.href = this.service.sidemenuurl + '/ReceiptInWagon';
          

        //  this.DownloadPdf(rowsleted.tokeN_ID, rowsleted.warehousE_ID);
      
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }



  DownloadPdfStackIn(receptno, whname) {
    let reciptnumber = receptno;
    this.showloader = true;
    var data = { "DIRECTION_ID": "12", "TYPEID": "ACK_PDF_GENERATION", "INPUT_01": whname, "INPUT_02": receptno };
    this.service.postData(data, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "Weght_Check_Memo" + reciptnumber + ".pdf";
        document.body.appendChild(l);
        l.click();
        document.body.removeChild(l);

        window.location.href = this.service.sidemenuurl + '/ReceiptInWagon';
      }
      else {
        this.router.navigate(['/WeightCheckMemo']);
        window.location.href = this.service.sidemenuurl + '/WeightCheckMemo';
        Swal.fire('warning', data.Reason, 'warning');
      }

    },
      error => console.log(error));
  }

  
  
  StockDetailsStackIn:any[];
  StackDetailsStackIn(i)
  {
     

      this.showloader = true;
      this.StockDetailsStackIn = [];
      const req = new InputRequest();  
      req.INPUT_02 =  this.workLocationCode;
      req.INPUT_03 = this.sStackIn.value[i].GodownName;
      req.INPUT_04 = this.sStackIn.value[i].CompartmentName;
      req.INPUT_05 =this.sStackIn.value[i].StackName;
   
   
      this.service.postData(req, "GetStackRegisterDetails").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
         
          this.StockDetailsStackIn = data.Details; 
          
  this.sdetailsStackIn.show();
        }
        else { 
          Swal.fire('warning', data.StatusMessage, 'warning'); 
          
        }
  
  
  
  
      },
        error => console.log(error));
  
  
    }

    
    //Stack In Wagon Movement End


    //Gate Out Wagon Movement Begin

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
    { headerName: '#', unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Token ID', width: 200, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedGateOut.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id"
    },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
    { headerName: 'Depositor Name', width: 300, field: 'regisratioN_NAME' },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },
    { headerName: 'Commodity Name', width: 200, field: 'commodity' },
    { headerName: 'Contract Type', width: 200, field: 'contracT_TYPE_NAME' },
    { headerName: 'Mode Of Transport', width: 100, field: 'modE_OF_TRANSPORT_NAME' },
    { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER' },
    { headerName: 'WRID', width: 100, field: 'wM_TOKEN_ID', hide: true }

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
    let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode, "TYPEID": "WAGON_GATE_OUT" }
    this.tokensGateOut = [];
    this.service.postData(obj, "ReceiptWagon").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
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
      let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": event }

      this.service.postData(obj, "GetTokenInfo").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.FillDetailsGateOut(data.Details[0]);
        }
      },
        error => console.log(error));
    }
  }

  ClearDetailsGateOut() {
    this.depGateOut.MOT.setValue('');
    this.depGateOut.VehicleNO.setValue('');
    this.depGateOut.TruckType.setValue(null);
  }

  FillDetailsGateOut(data) {
    this.depGateOut.MOT.setValue(data.modE_OF_TRANSPORT_NAME);
    this.depGateOut.VehicleNO.setValue(data.vehiclE_NUMBER);
  }

  SaveGateOutGateOut(stype) {
    this.isSubmitGateOut = true;
    const savetype = stype;
    // stop here if form is invalid
    if (this.DepFormGateOut.invalid) {
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();
    const rowsleted = this.rowseledtedGateOut as any;
    req.INPUT_01 = rowsleted.tokeN_ID;//this.dep.TokenNo.value;
    req.INPUT_02 = 'EMPTY';//this.dep.TruckType.value;
    req.INPUT_03 = "1";//Receipt In
    //  req.INPUT_04 = rowsleted.wM_TOKEN_ID;//wagon request id
    req.INPUT_04 = this.depGateOut.hours.value + ":" + this.depGateOut.minutes.value + " " + this.depGateOut.ampm.value;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";
    console.log(req,'ReceiptinWagon Gateout');

    this.service.postData(req, "SaveGateOut").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Gate Out Deatils Saved Successfully !!!", 'success');
        // if (savetype == 'save')
        this.isSubmitGateOut = false;
          this.isTableGateOut = false;
          this.DepFormGateOut.reset();
          this.LoadTokensGateOut();
        //window.location.href = this.service.sidemenuurl + '/ReceiptInWagon';
        // else
        //   this.router.navigate(['/QuantityExamination']);
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }



  hourslistGateOut: any[];
  minuteslistGateOut: any[];
  ampmlistGateOut: any[];
  LoadhoursminutesGateOut() {

    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "NUMBERS_GET";
    req.DIRECTION_ID = "37";

    req.INPUT_01 = "12";
    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        this.hourslistGateOut = data.Details;
      }
      this.loadminutGateOut();
    },
      error => console.log(error));




  }

  loadminutGateOut() {

    this.showloader = true;
    const req = new InputRequest();
    req.TYPEID = "NUMBERS_GET";
    req.DIRECTION_ID = "37";
    req.INPUT_01 = "59";
    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
      if (data.StatusCode == "100") {
        this.minuteslistGateOut = data.Details;
      }

    },
      error => console.log(error));
  }

  RPT: any;
  RPTChange()
  {
    window.location.href = this.service.sidemenuurl + this.RPT;
  }

    //Gate Out Wagon Movement End
}