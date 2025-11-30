import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { DeleteButtnrenderComponent } from 'src/app/custome-directives/delete-buttnrender/delete-buttnrender.component';

@Component({
  selector: 'app-receiptOutFertilizer',
  templateUrl: './receiptOutFertilizer.component.html',
  styleUrls: ['./receiptOutFertilizer.component.css']
})
export class receiptOutFertilizerComponent implements OnInit {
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
  constructor(private router: Router, private service: CommonServices, private formBuilder: FormBuilder) {
    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
    }
    //Gate In Start
    this.defaultColDefGateIn = {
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

    this.DepFormGateIn = this.formBuilder.group({
      MOTransport: [null, Validators.required],
      VehicleNo: ['', Validators.required],
      trucksheetNo: ['', Validators.required],
      TruckType: [''],
      hours: ['', Validators.required],
      minutes: ['', Validators.required],
      ampm: ['', Validators.required],
    });

    this.componentsGateIn = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };
    //Gate In End

    //Stack Out Start

    this.frameworkComponentsStackOut = {
      buttonRendererStackOut: DeleteButtnrenderComponent,
    }
    
        this.defaultColDefStackOut = {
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
    
        this.componentsStackOut = {
          rowIdRenderer: function (params) {
            return '' + (params.rowIndex + 1);
          },
        };
    
        this.DepFormStackOut = this.formBuilder.group({
    
          HTCompanyName: [null],
          ServiceName: [null],
          BagWeight: [''],
          ServicePrice: [null],
          MarketValue: [null],
          GunnyBags: [''],
          stackings: new FormArray([
            this.formBuilder.group({
              godowN_ID: [''],
              godowN_NAME: [''],
              compartmenT_ID: [''],
              compartmenT_NAME: [''],
              stacK_ID: [''],
              stacK_NAME: [''],
              stacK_TYPE: [''],
              stacK_TYPE_NAME: [''],
              commodity: [''],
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
            })
          ])
        });
      

    //Stack Out End

    //Gate Out Start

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
  }
  toggleCollapse(collapseId: string){
    this.activeCollapse = this.activeCollapse === collapseId ? '' : collapseId;
    if(collapseId == 'collapse1')
      {
        this.LoadTrasnportGateIn();
      
      }
      else if(collapseId == 'collapse2')
      {
        this.LoadHTCompanyServicesStackOut();
      }
      else if(collapseId == 'collapse3')
      {
      
      }
  }
  ngOnInit(): void {
    this.toggleCollapse('collapse1');
    //Gate In Start
    //Gate In End

    //Stack Out Start
    //Stack Out End
  }

  //Gate In Start
  @ViewChild('agGridGateIn') agGridGateIn: AgGridAngular;
  @ViewChild('viewPreviewModalGateIn') public viewPreviewModalGateIn: ModalDirective;
  isSubmitGateIn: boolean = false;
  DepFormGateIn: FormGroup;
  public rowseledtedGateIn: object;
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
    { headerName: 'Depositor ID', width: 100, field: 'registratioN_ID', },
    { headerName: 'Depositor Name', width: 200, field: 'registratioN_NAME' },
    { headerName: 'Commidity Name', width: 200, field: 'commodity' },
    
    { headerName: 'No Of Bags', width: 100, field: 'bags' },
    { headerName: "Weight(MT's)", width: 100, field: 'weight' },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },
    { headerName: 'Stack In Date', width: 200, field: 'stacK_IN_DATE' },
    { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME' },

    { headerName: 'WRID', width:100, field: 'wM_TOKEN_ID',hide:true},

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
  seltokenidsGateIn: string = "";
  isTableGateIn: boolean = false;

  


  BindDataGateIn(params) {
    this.gridApiGateIn = params.api;
    this.gridColumnApiGateIn = params.columnApi;
    this.LoadDepositorListGateIn()
  }
  BkdivGateIn:boolean=true;tokenGateIn:any;
  makeCellClickedGateIn(event) {
    if (this.IsPerAdd == "1") {
      this.depGateIn.MOTransport.setValue(null);
      this.depGateIn.VehicleNo.setValue('');
      this.depGateIn.trucksheetNo.setValue('');
      if (event.node.selected) {
        this.rowseledtedGateIn = {};
        this.isTableGateIn = true;
        this.rowseledtedGateIn = event.node.data;


        this.tokenGateIn="";
        this.tokenGateIn=event.node.data.tokeN_ID;

        if(event.node.data.tokeN_ID.includes('BK'))
        {
            this.BkdivGateIn=false;
            this.depGateIn.VehicleNo.setValue('XX');
            this.depGateIn.trucksheetNo.setValue('XX');
        }
        else{
          this.BkdivGateIn=true;
        }
      }
    }
    this.LoadhoursminutesGateIn();
  }

  get depGateIn() { return this.DepFormGateIn.controls; }

  getSelectedRowsGateIn(): void {
    const selectedNodes = this.agGridGateIn.api.getSelectedNodes();
    const selectedData = selectedNodes.map(node => node.data);
    this.selbookidsGateIn = selectedData.map(node => `${node.bookinG_ID}`).join(',');
    this.seltokenidsGateIn = selectedData.map(node => `${node.tokeN_ID}`).join(',');
    this.seldepidsGateIn = selectedData.map(node => `${node.registratioN_ID}`).join(',');
  }

  LoadDepositorListGateIn() {
    this.showloader = true;
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode,"TYPEID":"FER_RO_GATEIN" }
    this.dipositorsGateIn = [];
    this.service.postData(obj, "GETFerReceiptInGateIN").subscribe(data => {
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

  hidepreviewGateIn() {
    
    this.viewPreviewModalGateIn.hide();
  }
 
  
  MO_TransportGateIn: string = "";
  Vehicle_NoGateIn: string = "";
  Trucksheet_NoGateIn: string = "";
  FillFerOutGateInDetailsGateIn() {
   
    this.viewPreviewModalGateIn.show();

    
      this.MO_TransportGateIn = this.depGateIn.MOTransport.value.split(":")[1];
      if(this.BkdivGateIn==true)
      {
        this.Vehicle_NoGateIn = this.depGateIn.VehicleNo.value;
       this.Trucksheet_NoGateIn =this.depGateIn.trucksheetNo.value;

      }
    

  
   
      const rowsleted = this.rowseledtedGateIn as any;
      this.gitGateIn=  rowsleted.inserteD_ON.replace("T00:00:00", "")+" "+  this.depGateIn.hours.value+":"+this.depGateIn.minutes.value+" "+ this.depGateIn.ampm.value;
     }
     gitGateIn:any;

  SaveGateInDetailsGateIn(stype) {
    this.getSelectedRowsGateIn();
    this.isSubmitGateIn = true;
    const savetype: string = stype;
    if (!this.seltokenidsGateIn) {
      Swal.fire('warning', "Please Select the Token", 'warning');
      return false;
    }

    // stop here if form is invalid
    if (this.DepFormGateIn.invalid) {
      return false;
    }



    this.showloader = true;
    const req = new InputRequest();  
    const rowsleted = this.rowseledtedGateIn as any;
    req.INPUT_01 = this.seltokenidsGateIn;
    req.INPUT_02 = this.workLocationCode;
    req.INPUT_03 = this.depGateIn.VehicleNo.value;
    req.INPUT_04 = this.depGateIn.MOTransport.value.split(":")[0];
    req.INPUT_05 = 'EMPTY';//this.dep.TruckType.value;
    req.INPUT_06 = "2";
    req.INPUT_07 = this.selbookidsGateIn;
    req.INPUT_08 = this.seldepidsGateIn;
    req.INPUT_09 = rowsleted.registratioN_TYPE;//registration type
    req.INPUT_10 = rowsleted.commoditY_ID;//commodity_id
    req.INPUT_11 = this.depGateIn.trucksheetNo.value;//commodity_id
    req.INPUT_13 = rowsleted.wM_TOKEN_ID;//wagon request id
    req.INPUT_14=this.depGateIn.hours.value+":"+this.depGateIn.minutes.value+" "+ this.depGateIn.ampm.value;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SaveGateIn").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Gate IN Deatils Saved Successfully !!!", 'success');
        if (savetype == 'save')
        {
          this.isSubmitGateIn = false;
          this.isTableGateIn = false; 
          this.DepFormGateIn.reset();
          this.viewPreviewModalGateIn.hide();
          this.LoadDepositorListGateIn();
          this.LoadTokensStackOut();
          
        }  //window.location.href = this.service.sidemenuurl + '/ReceiptOutFertilizer';
        else
        {
          //this.router.navigate(['/FerStackOut']);
          this.isSubmitGateIn = false;
          this.isTableGateIn = false; 
          this.DepFormGateIn.reset();
          this.viewPreviewModalGateIn.hide();
          this.LoadDepositorListGateIn();
          this.LoadTokensStackOut();
          this.toggleCollapse('collapse2');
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
  //Gate In End


  //Stack Out Start


  @ViewChild('agGridStackOut') agGridStackOut: AgGridAngular;
  isSubmitStackOut: boolean = false;
  isBagWeightStackOut: boolean = false;
  DepFormStackOut: FormGroup;
  tokensStackOut: any = [];
  commoditiesStackOut: any = [];
  godownsStackOut: any = [];
  comartmentsStackOut: any = [];
  stacktypesStackOut: any = [];
  stacksStackOut: any = [];
  linkStackOut='/Periodic_QC';

  SVTagStackOut: boolean = false;
  isTableStackOut: boolean = false;
  gridColumnApiStackOut: any = [];
  gridApiStackOut: any = [];
  public rowseledtedStackOut: object;
  frameworkComponentsStackOut: any;
  public componentsStackOut;
  public defaultColDefStackOut;
  htcomlistStackOut: string[] = [];
  htserlistStackOut: string[] = [];
  htpriclistStackOut: string[] = [];

  columnDefsStackOut = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedStackOut.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id",
    },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
    { headerName: 'Depositor ID', width: 100, field: 'registratioN_ID', },
    { headerName: 'Depositor Name', width: 200, field: 'registratioN_NAME', },
    { headerName: 'Commidity Name', width: 200, field: 'commodity', },
    { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER' },
    { headerName: 'No Of Bags', width: 100, field: 'bags', },
    { headerName: "Weight(MT's)", width: 100, field: 'weight', },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID', },
    { headerName: 'Stack In Date', width: 200, field: 'stacK_IN_DATE', },
    { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME', },

    { headerName: 'WRID', width:100, field: 'wM_TOKEN_ID',hide:true},
    { headerName: 'Action', unSortIcon: false, hide: (this.IsPerAdd != "1"),width: 100, floatingFilter: false, cellRenderer: 'buttonRendererStackOut' }


  ];

          



  BindDataStackOut(params) {
    this.gridApiStackOut = params.api;
    this.gridColumnApiStackOut = params.columnApi;

    this.LoadTokensStackOut();
  }

  get depStackOut() { return this.DepFormStackOut.controls; }
  get sStackOut() { return this.depStackOut.stackings as FormArray; }

  AddStackStackOut() {
    this.sStackOut.push(this.formBuilder.group({
      GodownName: [null, Validators.required],
      CompartmentName: [null, Validators.required],
      StackType: [null, Validators.required],
      StackName: [null, Validators.required],
      BagsCnt: ['', Validators.required],
      VWeight: ['', Validators.required],
    }));
  }

  RemoveStackStackOut(index) {
    this.sStackOut.removeAt(index);
  }
  

  
  dataclickedStackOut(params) {   
    if (params.colDef.cellRenderer == "buttonRendererStackOut") {
      this.DeleteTokenStackOut(params);
    }
  }
  
  tokeNStackOut:any;
  DeleteTokenStackOut(row): void {   
    const data = row.data;
   this. tokeNStackOut=data.tokeN_ID;
    Swal.fire({
      title: 'If Token was deleted ,It will moved to Gate In Stage',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Delete',
      denyButtonText: `Don't delete`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        this.FinalDeleteStackOut();        
      } else if (result.isDenied) {
        return false
      }
    })   
  }
FinalDeleteStackOut()
  {
    this.showloader = true;    
    const req = new InputRequest();
    req.INPUT_01 =this.workLocationCode;
    req.INPUT_02 =this.tokeNStackOut;
    req.DIRECTION_ID="30";

    this.service.postData(req, "TokenDelete").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + this.tokeNStackOut + " , Weighment Out Deatils Deleted Successfully !!!", 'success');
        //this.router.navigate(['/FerOutGateIn']);
        window.location.href = this.service.sidemenuurl + '/ReceiptOutFertilizer';
        return;
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));
  }

  LoadTokensStackOut() {
    this.showloader = true;
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode,"TYPEID":"FER_RO_STACKOUT" }
    this.tokensStackOut = [];
    this.service.postData(obj, "GETFerReceiptInStackIN").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.tokensStackOut = data.Details;
        this.gridApiStackOut.setRowData(this.tokensStackOut);
      }
      else {

        console.log(data.StatusMessage);
        this.gridApiStackOut.setRowData(this.tokensStackOut);

      }
    },
      error => console.log(error));
  }

  GetTokenInfoStackOut(event) {
    this.showloader = true;
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": event.bookinG_ID, "INPUT_02": event.registratioN_ID, "INPUT_03": event.warehousE_ID, "INPUT_04": event.commoditY_ID, "INPUT_05": event.varietY_ID, "INPUT_06": event.gradE_ID,"INPUT_07": event.croP_YEAR }
    this.service.postData(obj, "GetStackInCommodities").subscribe(data => {
      this.showloader = false;
      this.sStackOut.reset();
      this.sStackOut.clear();
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.commoditiesStackOut = data.Details;
        this.FillStackinDetailsStackOut(data.Details);
      }
    },
      error => console.log(error));
  }

  LoadHTCompanyServicesStackOut() {
    this.showloader = true;
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode }

    this.service.postData(obj, "GetWHHTContractors").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.htcomlistStackOut = data.Details;
        if (this.htcomlistStackOut.length == 1) {
          this.depStackOut.HTCompanyName.setValue(data.Details[0].hT_REGISTRATION_ID);
          this.LoadHTServicesStackOut(data.Details[0].hT_REGISTRATION_ID);
        }
      }
    },
      error => console.log(error));
  }

  LoadHTServicesStackOut(event) {
    this.showloader = true;
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode, "INPUT_02": "1", "INPUT_03": "Outward", "INPUT_04": event }

    this.service.postData(obj, "GetHTServicesList").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.htserlistStackOut = data.Details;
      }
    },
      error => console.log(error));
  }

  FillStackinDetailsStackOut(data) {
    for (let i = 0; i < data.length; i++) 
    {
    this.sStackOut.push(this.formBuilder.group({
        godowN_ID: [''],
        godowN_NAME: [''],
        compartmenT_ID: [''],
        compartmenT_NAME: [''],
        stacK_ID: [''],
        stacK_NAME: [''],
        stacK_TYPE: [''],
        stacK_TYPE_NAME: [''],
        commodity: [''],
        nO_OF_BAGS: [''],
        weight: [''],
        PQStatus: [''],
        PQDate: [''],
        Out_Bags: [''],
        Out_weight: [''],
        TransId: [''],
        StackinDate: [''],
        AvgGunnyWeight: [''],
        ExistingStatus:[''],
          commoditY_WEIGHT:[''],
        
      }));
     
      this.sStackOut.controls[i].patchValue({
        godowN_ID: data[i].godowN_ID,
        godowN_NAME: data[i].godowN_NAME,
        compartmenT_ID: data[i].compartmenT_ID,
        compartmenT_NAME: data[i].compartmenT_NAME,
        stacK_ID: data[i].stacK_ID,
        stacK_NAME: data[i].stacK_NAME,
        stacK_TYPE: data[i].stacK_TYPE,
        stacK_TYPE_NAME: data[i].stacK_TYPE_NAME,
        commodity: data[i].commodity,
        nO_OF_BAGS: data[i].nO_OF_BAGS,
        weight: data[i].weight,
        PQStatus:'1',
        PQDate: data[i].disinfectioN_DATE,
        Out_Bags: '0',
        Out_weight: '',
        TransId: data[i].trx_id,
        StackinDate: data[i].stacK_IN_DATE,
        AvgGunnyWeight: data[i].avG_GUNNY_BAG_WEIGHT,
        ExistingStatus:data[i].existinG_STATUS,
        commoditY_WEIGHT:'0',
        
      });
    

    
    }
  }

  LoadGodownsStackOut() {
    this.showloader = true;
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode }

    this.service.postData(obj, "GetGodowns").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.godownsStackOut = data.Details;
      }
    },
      error => console.log(error));
  }

  LoadStackTypesStackOut() {
    this.showloader = true;

    this.service.getData("GetStackTypes").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.stacktypesStackOut = data.Details;
      }
    },
      error => console.log(error));
  }
tokenStackOut:any;
  makeCellClickedStackOut(event) {
    this.SVTagStackOut=false;
    if (this.IsPerAdd == "1") {
      if (event.node.selected == true) {
        this.rowseledtedStackOut = {};
        this.isTableStackOut = true;

        this.rowseledtedStackOut = event.node.data;
        this.ClearBookingDatailsStackOut();
        if (event.node.data.baG_WEIGHT) {
          this.depStackOut.BagWeight.setValue(event.node.data.baG_WEIGHT);
          this.isBagWeightStackOut = true;
        }
        else
          this.isBagWeightStackOut = false;

          if(event.node.data.iS_SUPER_VISION_APPLICABLE == "0")
          {
            this.SVTagStackOut=false;
          }
          else
            this.SVTagStackOut=false;


            

        this.tokenStackOut="";
        this.tokenStackOut=event.node.data.tokeN_ID;
        this.GetTokenInfoStackOut(this.rowseledtedStackOut);
      }
    }
  }

  GetPriceStackOut(event) {
    if (this.depStackOut.ServiceName.value && this.depStackOut.BagWeight.value) {
      this.htpriclistStackOut = [];
      this.showloader = true;
      let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode, "INPUT_02": "1", "INPUT_03": "Outward", "INPUT_04": this.depStackOut.ServiceName.value, "INPUT_05": this.depStackOut.BagWeight.value, "INPUT_06": this.depStackOut.HTCompanyName.value }

      this.service.postData(obj, "GetHTServicesPrice").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.htpriclistStackOut = data.Details;
        }
      },
        error => console.log(error));
    }
    else {
      this.htpriclistStackOut = [];
    }
  }

  YesClickStackOut(index)
  {
    
    //this.router.navigate(['/Periodic_QC']);
    window.location.href = this.service.sidemenuurl + '/Periodic_QC';
  }

  CalStackWeightStackOut(event, index,otbagstatus) {
    if(this.sStackOut.value[index].PQStatus == '1')
    {
      this.sStackOut.controls[index].patchValue({

        Out_Bags: this.sStackOut.value[index].Out_Bags,
        
      });
      //Swal.fire('warning', "Please complete the periodic Quality Examination/Stack Condition for this token", 'warning');
    }
    else{
     
    }
    // if(this.dep.BagWeight.value && this.s.value[index].Out_Bags){
    //   this.s.controls[index].patchValue({Out_weight:((Number(this.dep.BagWeight.value) * Number(this.s.value[index].Out_Bags))/1000).toFixed(3)})
    // }
    // else
    // this.s.controls[index].patchValue({Out_weight:''})
  }

  onSelectionChangedStackOut(event) {
    var rowCount = event.api.getSelectedNodes().length;
  }

  GetCommodityInfoStackOut(event) {
    this.ClearBookingDatailsStackOut();
    const data = this.commoditiesStackOut.filter(x => x.bookinG_ID == event);
    if (data[0]) {
      this.FillBookingDatailsStackOut(data[0]);
    }
  }

  FillBookingDatailsStackOut(data) {
    this.depStackOut.CommodityCode.setValue(data.commoditY_ID);
    this.depStackOut.DepositorName.setValue(data.registratioN_NAME);
    this.depStackOut.ContractType.setValue(data.contracT_TYPE_NAME);
    this.depStackOut.MOT.setValue(data.modE_OF_TRANSPORT_NAME);
    this.depStackOut.VehicleNO.setValue(data.vehiclE_NUMBER);
  }

  ClearBookingDatailsStackOut() {
    this.DepFormStackOut.reset();
    this.htserlistStackOut = [];
    this.htpriclistStackOut = [];
    this.comartmentsStackOut = [];
    this.stacksStackOut = [];
    this.sStackOut.reset();
    this.sStackOut.clear();
  }

  GetCompartmentInfoStackOut(event, ind) {
    this.comartmentsStackOut = [];
    this.stacksStackOut = [];

    this.sStackOut.controls[ind].patchValue({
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
          this.comartmentsStackOut = data.Details;
        }
      },
        error => console.log(error));
    }
  }

  GetStacksInfoStackOut(event, ind) {
    this.stacksStackOut = [];
    this.sStackOut.controls[ind].patchValue({
      StackType: null,
      StackName: null,
      BagsCnt: '',
      VWeight: '',
    });

    if (event) {
      this.showloader = true;
      let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode, "INPUT_02": this.sStackOut.value[ind].GodownName, "INPUT_03": event }

      this.service.postData(obj, "GetStacks").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.stacksStackOut = data.Details;
        }
      },
        error => console.log(error));
    }
  }
  StackCmdtyWeightStackOut(i)
  {
    const rowsleted = this.rowseledtedStackOut as any;
    this.sStackOut.controls[i].patchValue({
      //commoditY_WEIGHT:'0'
     // commoditY_WEIGHT: (((Number(rowsleted.baG_WEIGHT)) * Number(this.s.value[i].Out_Bags)) / 1000).toFixed(3),
      commoditY_WEIGHT: (((Number(this.depStackOut.BagWeight.value)) * Number(this.sStackOut.value[i].Out_Bags)) / 1000).toFixed(3),
      
    });
  }

  SaveStackingStackOut(stype) {
    debugger;
    this.isSubmitStackOut = true;
    const savetype: string = stype;

    // stop here if form is invalid
    if (this.DepFormStackOut.invalid) {
      return false;
    }
    if(this.SVTagStackOut==true)
    {
      if(!this.depStackOut.HTCompanyName.value)
      {
        Swal.fire('warning', 'Please Select H&T Company NAme', 'warning');
        return;
      }
      if(!this.depStackOut.ServiceName.value)
      {
        Swal.fire('warning', 'Please Select Service Name', 'warning');
        return;
      }
      if(!this.depStackOut.ServicePrice.value)
      {
        Swal.fire('warning', 'Please Select Service Price', 'warning');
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
    let outbagsttl=0;
for (let i = 0; i < this.sStackOut.length; i++) 
{
if(this.sStackOut.value[i].PQStatus=='1')
{
  if (!this.sStackOut.value[i].Out_Bags) 
  {
    Swal.fire('warning', "Please enter no of bags", 'warning');
    return false;
  }
  if (Number(this.sStackOut.value[i].Out_Bags) > Number(this.sStackOut.value[i].nO_OF_BAGS)) {
    Swal.fire('warning', "Stack-Out Bags is not greater than Stack-in Bags", 'warning');
    return false;
  }
  outbagsttl += Number(this.sStackOut.value[i].Out_Bags);
}

      // if (Number(this.s.value[i].Out_weight) > Number(this.s.value[i].weight)) {
      //   Swal.fire('warning', "Stack-Out Weight is not greater than Stack-in Weight", 'warning');
      //   return false;
      // }
      if (Number(this.sStackOut.value[i].Out_Bags) > 0) {
        godlist.push(this.sStackOut.value[i].godowN_ID);
        comlist.push(this.sStackOut.value[i].compartmenT_ID);
        stypelist.push(this.sStackOut.value[i].stacK_TYPE);
        staclist.push(this.sStackOut.value[i].stacK_ID);
        bagslist.push(this.sStackOut.value[i].Out_Bags);
        weilist.push(this.sStackOut.value[i].Out_weight);
        trxidlist.push(this.sStackOut.value[i].TransId);
        stkdtlist.push(this.sStackOut.value[i].StackinDate);
        gunnylist.push(this.sStackOut.value[i].AvgGunnyWeight);
        Existingstatuslist.push(this.sStackOut.value[i].ExistingStatus);
        Commweightlist.push(this.sStackOut.value[i].commoditY_WEIGHT);
        
        
      }
    }

    if(outbagsttl==0){
      Swal.fire('warning', "please enter valid no of bags", 'warning');
      return false;
    }

    this.showloader = true;
    const req = new InputRequest();  
    const rowsleted = this.rowseledtedStackOut as any;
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
    req.INPUT_16 = this.depStackOut.HTCompanyName.value;
    req.INPUT_17 = this.depStackOut.ServiceName.value;
    req.INPUT_18 = "1";
    req.INPUT_19 = this.depStackOut.BagWeight.value;
    req.INPUT_20 = this.depStackOut.ServicePrice.value;
    req.INPUT_21 = null;//this.dep.MarketValue.value;
    req.INPUT_22 = this.depStackOut.GunnyBags.value;
    req.INPUT_23 = "Outward";
    req.INPUT_24 = gunnylist.join(',');
    req.INPUT_25 = rowsleted.wM_TOKEN_ID;//wagon request id
    req.INPUT_26 = Existingstatuslist.join(',');
    req.INPUT_27=Commweightlist.join(',');
    req.INPUT_28 = rowsleted.booK_TRANSFER_REG_ID;
    req.USER_NAME = this.logUsercode;


    
    req.INPUT_31 = rowsleted.varietY_ID;
    req.INPUT_32 = rowsleted.gradE_ID;
    req.INPUT_33 = rowsleted.croP_YEAR;
    req.INPUT_35 = rowsleted.booK_TRANSFER_BOOKING_ID;

    //req.INPUT_34 = rowsleted.insurancE_VALUE;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SaveStacking").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Stack-Out Deatils Saved Successfully !!!", 'success');
        if (savetype == 'next' && bcount == '1')
          //this.router.navigate(['/FerOutGateOut']);
          {
            this.isSubmitStackOut = false;
            this.isTableStackOut = false; 
            this.DepFormStackOut.reset();
            this.LoadTokensStackOut();
            this.LoadTokensGateOut();
            this.toggleCollapse('collapse3');
          }
          else
          {
            this.isSubmitStackOut = false;
            this.isTableStackOut = false; 
            this.DepFormStackOut.reset();
            this.LoadTokensStackOut();
            this.LoadTokensGateOut();
          }
          //window.location.href = this.service.sidemenuurl + '/ReceiptOutFertilizer';
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }
 //Stack Out End


 //Gate Out Start

//  logUserrole: string = sessionStorage.getItem("logUserrole");
//  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
//  logUsercode: string = sessionStorage.getItem("logUserCode");
//  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
//  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
//  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
//  IsPerView: string = sessionStorage.getItem("IsPerView");
//  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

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
    // { headerName: 'Commodity Group', width: 150, field: 'commoditY_GROUP' },
    { headerName: 'Commodity Name', width: 200, field: 'commodity' },
    { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER' },
    { headerName: 'No Of Bags', width: 100, field: 'bags' },
    { headerName: "Weight(MT's)", width: 100, field: 'weight' },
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
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode,"TYPEID":"FER_RO_GATEOUT"  }
    this.tokensGateOut = [];
    this.service.postData(obj, "GETFerReceiptInGateOUT").subscribe(data => {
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
     title: 'Do you want to save the Fertilizer Out Gate Out Deatils ?',
     showDenyButton: true,
     showCancelButton: true,
     confirmButtonText: 'Save',
     denyButtonText: `Don't save`,
   }).then((result) => {
     /* Read more about isConfirmed, isDenied below */
     if (result.isConfirmed) {
       this.SubmitFinalGateOut();
       
     } else if (result.isDenied) {
       return false
     }
   })

 }

 SubmitFinalGateOut() {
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

    this.service.postData(req, "SaveGateOut").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Gate Out Deatils Saved Successfully !!!", 'success');
        this.isSubmitGateOut = false;
        this.isTableGateOut = false; 
        this.DepFormGateOut.reset();
        this.LoadTokensGateOut();
        //window.location.href = this.service.sidemenuurl + '/ReceiptOutFertilizer';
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


  RPT: any;
  RPTChange()
  {
    window.location.href = this.service.sidemenuurl + this.RPT;
  }

 //Gate Out End
}

