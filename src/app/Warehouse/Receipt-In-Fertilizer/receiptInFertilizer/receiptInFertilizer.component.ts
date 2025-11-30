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
  selector: 'app-receiptInFertilizer',
  templateUrl: './receiptInFertilizer.component.html',
  styleUrls: ['./receiptInFertilizer.component.css']
})
export class receiptInFertilizerComponent implements OnInit {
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
      TruckType: [''],
      Waybill: [''],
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
    //Stack In Start
    this.frameworkComponentsStackIn = {
      buttonRendererStackIn: DeleteButtnrenderComponent,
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
          GunnyBags: [''],
    
          
          grade: [null, Validators.required],
          Variety: [null, Validators.required],
          CropYear: [null, Validators.required],
          Comisurancevalue: ['', Validators.required], 
          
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
      //Stack In End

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
        this.LoadGodownsStackIn();
        this.LoadStackTypesStackIn();
        this.LoadHTCompanyServicesStackIn();
      }
      else if(collapseId == 'collapse3')
      {
      
      }
  }
  ngOnInit(): void {
    this.toggleCollapse('collapse1');
  }
//Gate In Start
  @ViewChild('agGridGateIn') agGridGateIn: AgGridAngular;
  @ViewChild('viewPreviewModalGateIn') public viewPreviewModalGateIn: ModalDirective;
  
  
  isSubmitGateIn: boolean = false;
  DepFormGateIn: FormGroup;


  columnDefsGateIn = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedGateIn.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id",
    },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
    { headerName: 'Depositor Name', width: 200, field: 'name', },
    { headerName: 'Reservation ID', width: 200, field: 'bookinG_ID', },
    { headerName: 'Commodity Name', width: 200, field: 'commodity', },
    { headerName: 'Contract Type', width: 200, field: 'contracT_TYPE_NAME', },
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
  public defaultColDefGateIn;

  

  BindDataGateIn(params) {
    this.gridApiGateIn = params.api;
    this.gridColumnApiGateIn = params.columnApi;
    //params.api.setRowData(this.DepositorrowData);
    //this.gridApi.sizeColumnsToFit();
    this.LoadTokensGateIn()
  }

  LoadTokensGateIn() {
    this.showloader = true;
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode,"TYPEID":"FER_RI_GATEIN" }
    this.tokensGateIn = [];
    this.service.postData(obj, "GETFerReceiptInGateIN").subscribe(data => {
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
tokenGateIn:any;
  makeCellClickedGateIn(event) {
    if (this.IsPerAdd == "1") {
      this.depGateIn.MOTransport.setValue(null);
      this.depGateIn.VehicleNo.setValue('');
      this.depGateIn.Waybill.setValue('');
      if (event.node.selected == true) {
        this.rowseledtedGateIn= {};
        this.isTableGateIn = true;

        this.rowseledtedGateIn = event.node.data;

        this.tokenGateIn="";
        this.tokenGateIn=event.node.data.tokeN_ID;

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
  hidepreviewGateIn() {
    
    this.viewPreviewModalGateIn.hide();
  }
 
  
  MO_TransportGateIn: string = "";
  Vehicle_NoGateIn: string = "";
  Way_billGateIn: string = "";
  typeGateIn:any;
  // FillViewAgencyDetails(stype) {
  //   this.type="";
  //   this.type=stype;
  FillFerGateInDetailsGateIn() {
   
    this.viewPreviewModalGateIn.show();
    
      this.MO_TransportGateIn = this.depGateIn.MOTransport.value.split(":")[1];
    this.Vehicle_NoGateIn = this.depGateIn.VehicleNo.value;
    this.Way_billGateIn =this.depGateIn.Waybill.value;

  
   
    const rowsleted = this.rowseledtedGateIn as any;
    this.gitGateIn=  rowsleted.inserteD_ON.replace("T00:00:00", "")+" "+  this.depGateIn.hours.value+":"+this.depGateIn.minutes.value+" "+ this.depGateIn.ampm.value;
   }
   gitGateIn:any;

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
    req.INPUT_04 = this.depGateIn.MOTransport.value.split(":")[0];
    req.INPUT_05 = 'LOADED' //this.dep.TruckType.value;
    req.INPUT_06 = "1";//Receipt In
    req.INPUT_07 = rowsleted.bookinG_ID;//Booking id      
    req.INPUT_08 = rowsleted.registereD_ID;//Farmer id
    req.INPUT_09 = rowsleted.registratioN_TYPE;//registration type
    req.INPUT_10 = rowsleted.commodity_id;//commodity_id
    req.INPUT_12 = this.depGateIn.Waybill.value;

    req.INPUT_14=this.depGateIn.hours.value+":"+this.depGateIn.minutes.value+" "+ this.depGateIn.ampm.value;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SaveGateIn").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + ", Gate IN Deatils Saved Successfully !!!", 'success');
        if (savetype == 'save')
          window.location.href = this.service.sidemenuurl + '/ReceiptInFertilizer';
        else
          //this.router.navigate(['/FerStackIn']);
        {
          this.viewPreviewModalGateIn.hide();
          this.isSubmitGateIn = false;
          this.isTableGateIn = false;
          this.tokenGateIn = '';
          this.DepFormGateIn.reset();
          this.LoadTokensGateIn();
          this.LoadTokensStackIn();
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

//Stack In Start


  @ViewChild('agGridStackIn') agGridStackIn: AgGridAngular;
  isSubmitStackIn: boolean = false;
  DepFormStackIn: FormGroup;
  tokensStackIn: any = [];
  commoditiesStackIn: any = [];
  godownsStackIn: any = [];
  comartmentsStackIn: any = [];
  stacktypesStackIn: any = [];
  stacksStackIn: any = [];

  SVTagStackIn: boolean = false;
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
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedStackIn.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id",
    },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
    { headerName: 'Depositor Name', width: 200, field: 'regisratioN_NAME', },
    { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER', },
   
    //{ headerName: 'Commodity Group', width: 150, field: 'commoditY_GROUP', },
    { headerName: 'Commodity Name', width: 200, field: 'commodity', },
    { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME', },
    // { headerName: 'Quantity Type',  width: 250, field: 'quantitY_TYPE_NAME',   },
    // { headerName: 'No Of Bags/Weight',  width: 250, field: 'nO_OF_BAGS',   },   
    { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME', },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID', },
    { headerName: 'Action', unSortIcon: false, hide: (this.IsPerAdd != "1"),width: 100, floatingFilter: false, cellRenderer: 'buttonRendererStackIn' }

  ];

  
          

  BindDataStackIn(params) {
    this.gridApiStackIn = params.api;
    this.gridColumnApiStackIn = params.columnApi;

    this.LoadTokensStackIn();
  }

  get depStackIn() { return this.DepFormStackIn.controls; }
  get sStackIn() { return this.depStackIn.stackings as FormArray; }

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

  
  
  dataclickedStackIn(params) {   
    if (params.colDef.cellRenderer == "buttonRendererStackIn") {
      this.DeleteTokenStackIn(params);
    }
  }
  
  tokeNStackIn:any;
  DeleteTokenStackIn(row): void {   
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
    const req = new InputRequest();
    req.INPUT_01 =this.workLocationCode;
    req.INPUT_02 =this.tokeNStackIn;
    req.DIRECTION_ID="30";

    this.service.postData(req, "TokenDelete").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + this.tokeNStackIn + " , Weighment Out Deatils Deleted Successfully !!!", 'success');
        //this.router.navigate(['/FerGateIn']);
        window.location.href = this.service.sidemenuurl + '/ReceiptInFertilizer';
        return;
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));
  }

  LoadTokensStackIn() {
    this.showloader = true;
    this.SaveNextBtnStackIn = true;
    this.tokensStackIn = [];
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode,"TYPEID":"FER_RI_STACKIN" }

    this.service.postData(obj, "GETFerReceiptInStackIN").subscribe(data => {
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
tokenStackIn:any;
  makeCellClickedStackIn(event) {
    this.SVTagStackIn=false;
    if (this.IsPerAdd == "1") {
      if (event.node.selected == true) {
        this.rowseledtedStackIn = {};
        this.isTableStackIn = true;

        this.rowseledtedStackIn = event.node.data;
        this.ClearBookingDatailsStackIn();
        

        if(event.node.data.iS_SUPER_VISION_APPLICABLE == "0")
        {
          this.SVTagStackIn=false;
        }
        else
          this.SVTagStackIn=false;

          this.tokenStackIn="";
          this.tokenStackIn=event.node.data.tokeN_ID;
      
        this.pbwStackIn=false;
        


        if(event.node.data.tokeN_ID.includes('BK'))
        {
          this.LoadBookTranferDataStackIn();
        }
        else{
          
          this.loadvarietiesStackIn(event.node.data, "VARIETY");
        }
      }
    }

 
  }

  onSelectionChangedStackIn(event) {
    var rowCount = event.api.getSelectedNodes().length;
  }
  
  LoadBookTranferDataStackIn() {
    this.showloader = true;
    const req = new InputRequest();    
    req.TYPEID="GET_BOOK_TRANSFER";
    const rowsleted = this.rowseledtedStackIn as any;
    req.INPUT_01 = rowsleted.reservatioN_ID;
    req.INPUT_02 = rowsleted.bookinG_ID; 
    req.INPUT_03 = rowsleted.inserteD_ON; 
     
    req.DIRECTION_ID="47";
    
    
       
    this.service.postData(req, "LWC47").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
       if (data.StatusCode == "100") {
      //  this.Booktranslist = data.Details.filter(x => x.commoditY_CODE == rowsleted.bookinG_ID && x.commoditY_CODE == rowsleted.registereD_ID);
      if(data.Details.length > 0)
      {
          this.comd_vartylistStackIn=data.Details;
          this.gradelistStackIn=data.Details;
          this.insurancelistStackIn=data.Details;
      }
      else{  
        Swal.fire('warning', 'This Booking ID does not have Book Transfer IDs', 'warning');return;
      }
        }
        else{ 
          Swal.fire('warning', 'This Booking ID does not have Book Transfer IDs', 'warning');return;
        }
    },
      error => console.log(error));


  }

  GetPriceStackIn(event) {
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
  pbwStackIn:boolean=false;
  CalStackWeightStackIn(event, index) {



    if(!this.depStackIn.BagWeight.value && Number(this.depStackIn.BagWeight.value) <= 0)
    {
      Swal.fire('warning', 'Please Enter Bag Weight', 'warning');this.pbwStackIn=false;
    }
    else{
      this.pbwStackIn=true;
    }
    if (this.depStackIn.BagWeight.value && this.sStackIn.value[index].BagsCnt) {
      this.sStackIn.controls[index].patchValue({ VWeight: ((Number(this.depStackIn.BagWeight.value) * Number(this.sStackIn.value[index].BagsCnt)) / 1000).toFixed(3) })
    }
    else
      this.sStackIn.controls[index].patchValue({ VWeight: '' })
  }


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
  
  SaveStackingStackIn(stype) {
    this.SaveNextBtnStackIn = false;
    
    this.isSubmitStackIn = true;
    const savetype: string = stype;
    // stop here if form is invalid
    if (this.DepFormStackIn.invalid) {
      return false;
    }

    if(this.SVTagStackIn==true)
    {
      if(!this.depStackIn.HTCompanyName.value)
      {
        Swal.fire('warning', 'Please Select H&T Company NAme', 'warning');
        return;
      }
      if(!this.depStackIn.ServiceName.value)
      {
        Swal.fire('warning', 'Please Select Service Name', 'warning');
        return;
      }
      if(!this.depStackIn.ServicePrice.value)
      {
        Swal.fire('warning', 'Please Select Service Price', 'warning');
        return;
      }
    }

    // if (this.dep.HTCompanyName.value != 'None' && !this.dep.ServiceName.value) {
    //   Swal.fire('warning', "Please Select Service Name", 'warning');
    //   return false;
    // }

    // if (this.dep.HTCompanyName.value != 'None' && !this.dep.ServicePrice.value) {
    //   Swal.fire('warning', "Please Select Service Price", 'warning');
    //   return false;
    // }

    let godlist: string[] = [];
    let comlist: string[] = [];
    let stypelist: string[] = [];
    let staclist: string[] = [];
    let bagslist: string[] = [];
    let weilist: string[] = [];

    for (let i = 0; i < this.sStackIn.length; i++) {

      godlist.push(this.sStackIn.value[i].GodownName);
      comlist.push(this.sStackIn.value[i].CompartmentName);
      stypelist.push(this.sStackIn.value[i].StackType);
      staclist.push(this.sStackIn.value[i].StackName);
      bagslist.push(this.sStackIn.value[i].BagsCnt);
      weilist.push(this.sStackIn.value[i].VWeight);
    }

    this.showloader = true;
    const req = new InputRequest();  
    const rowsleted = this.rowseledtedStackIn as any;
    const bcount: string = rowsleted.booking_count;
    req.INPUT_01 = this.workLocationCode;
    req.INPUT_02 = rowsleted.tokeN_ID;
    req.INPUT_03 = rowsleted.bookinG_ID
    req.INPUT_04 = rowsleted.commodity_id;
    req.INPUT_05 = godlist.join(',');
    req.INPUT_06 = comlist.join(',');
    req.INPUT_07 = staclist.join(',');
    req.INPUT_08 = stypelist.join(',');
    req.INPUT_09 = bagslist.join(',');
 
    req.INPUT_11 = "1";//Receipt In
    req.INPUT_12 = rowsleted.reservatioN_ID;
    req.INPUT_13 = rowsleted.registratioN_TYPE;
    if(this.inslistStackIn.length > 0)
    {
    req.INPUT_14 = this.inslistStackIn[0].registratioN_ID;
    req.INPUT_15 = this.inslistStackIn[0].bookinG_ID;
    }

    req.INPUT_16 = this.depStackIn.HTCompanyName.value;
    req.INPUT_17 = this.depStackIn.ServiceName.value;
    req.INPUT_18 = "1";
    req.INPUT_19 = this.depStackIn.BagWeight.value;
    req.INPUT_20 = this.depStackIn.ServicePrice.value;
    req.INPUT_21 = this.depStackIn.MarketValue.value;
    req.INPUT_22 = this.depStackIn.GunnyBags.value;
    req.INPUT_23 = "Inward";
    req.INPUT_10 = weilist.join(',');
    req.INPUT_31 = this.depStackIn.Variety.value.split(":")[0];
    req.INPUT_32 = this.depStackIn.grade.value.split(":")[0];
    req.INPUT_33 = this.depStackIn.CropYear.value.split(':')[0];
    req.INPUT_34 = this.depStackIn.Comisurancevalue.value;
    

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SaveStacking").subscribe(data => {
      this.showloader = false; 
       if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Stacking Deatils Saved Successfully !!!", 'success');
        if (savetype == 'next' && bcount == '1')
        {
          this.isSubmitStackIn = false;
          this.isTableStackIn = false;
          this.DepFormStackIn.reset();
          this.LoadTokensStackIn();
          this.LoadTokensGateOut();
          this.toggleCollapse('collapse3');
        }  //this.router.navigate(['/FerGateOut']);
        else
        {
          this.isSubmitStackIn = false;
          this.isTableStackIn = false;
          this.DepFormStackIn.reset();
          this.LoadTokensStackIn();
          this.LoadTokensGateOut();
        }
          //window.location.href = this.service.sidemenuurl + '/ReceiptInFertilizer';
          //this.reloadCurrentRoute();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }


  loadgradesStackIn(val) {

    const rowsleted = this.rowseledtedStackIn as any;
   if(rowsleted.tokeN_ID.includes('BK'))
   {
    this.depStackIn.CropYear.setValue("");
    
    this.depStackIn.grade.setValue(null);
    return;
   }
    this.depStackIn.CropYear.setValue("");
    
    this.depStackIn.grade.setValue(null);
    this.depStackIn.Comisurancevalue.setValue(null);
    
    if (this.depStackIn.Variety.value) {
      this.showloader = true;
      this.loadvarietiesStackIn(this.rowseledtedStackIn, val)
    }
  }

  
  loadinsuranceStackIn(val) {

    const rowsleted = this.rowseledtedStackIn as any;
    if(rowsleted.tokeN_ID.includes('BK'))
    {
      this.depStackIn.CropYear.setValue("");
     
      this.depStackIn.Comisurancevalue.setValue(null);
     return;
    }
   
    this.depStackIn.CropYear.setValue("");
     
    this.depStackIn.Comisurancevalue.setValue(null);
    
    if (this.depStackIn.Variety.value) {
      this.showloader = true;
      this.loadvarietiesStackIn(this.rowseledtedStackIn, val)
    }
  }
  comd_vartylistStackIn:any[];gradelistStackIn:any[];insurancelistStackIn:any[];
  loadvarietiesStackIn(slctddata: any, val) {

   
    const req = new InputRequest();  
    this.showloader=true;
    if (val == "VARIETY") {
      this.comd_vartylistStackIn=[];
      req.INPUT_01 = slctddata.commoditY_CODE.trim();
      req.INPUT_02 = slctddata.commodity_id.trim();
      req.INPUT_04 = val;
    }
    else if (val == "INSURANCE") {

      req.INPUT_01 = slctddata.commoditY_CODE.trim();
      req.INPUT_02 = slctddata.commodity_id.trim();
      
      req.INPUT_06 =   slctddata.starT_DATE.replace("T00:00:00", "");
      req.INPUT_04 = "GRADE";
      req.INPUT_07 = val;
      req.INPUT_08 = slctddata.reservatioN_ID.trim();
      req.INPUT_09 = this.depStackIn.Variety.value.split(":")[0];
      req.INPUT_10 = this.depStackIn.grade.value.split(":")[0];
    }
    else {
      this.gradelistStackIn = [];
      req.INPUT_01 = slctddata.commoditY_CODE.trim();
      req.INPUT_02 = slctddata.commodity_id.trim();
      req.INPUT_03 = this.depStackIn.Variety.value.split(":")[0];
      req.INPUT_04 = val;
    }
   
    this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if (val == "VARIETY")
          this.comd_vartylistStackIn = data.Details;
          else if (val == "INSURANCE")
          {
             this.insurancelistStackIn = data.Details;
             //this.dep.Comisurancevalue.setValue(data.Details[0].insurancE_VALUE);
          }
          else
          this.gradelistStackIn = data.Details;
          
       

      }
      else {
        //Swal.fire('warning', data.StatusMessage, 'warning');
        console.log(data.StatusMessage);
        this.showloader = false;
      }

    },

      error => console.log(error));
    this.showloader = false;

  }

 


inslistStackIn:any[];
  CropChangeStackIn()
  {
    debugger;
    this.depStackIn.Comisurancevalue.setValue('');
    this.inslistStackIn=[];
    const rowsleted = this.rowseledtedStackIn as any;
    if(rowsleted.tokeN_ID.includes('BK'))
    {
      this.inslistStackIn = this.gradelistStackIn.filter(x => x.grade_id == this.depStackIn.grade.value.split(':')[0] &&  x.varietY_ID == this.depStackIn.Variety.value.split(':')[0] &&  x.croP_YEAR == this.depStackIn.CropYear.value.split(':')[0]);
      console.log(this.inslistStackIn);
      if(this.inslistStackIn.length > 0)
      {
      this.depStackIn.Comisurancevalue.setValue(this.inslistStackIn[0].insurancE_VALUE);
  
      }
      else{
        this.depStackIn.Comisurancevalue.setValue('');
      }
    }
    else{
      this.depStackIn.Comisurancevalue.setValue(this.depStackIn.CropYear.value.split(':')[1]);
    }
   

    
  }


//Stack In End

//Gate Out Start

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
      tooltipField: "TokenId", headerTooltip: "Token Id",
    },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
    { headerName: 'Depositor Name', width: 200, field: 'regisratioN_NAME', },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID', },
    //{ headerName: 'Commodity Group', width: 150, field: 'commoditY_GROUP', },
    { headerName: 'Commodity Name', width: 200, field: 'commodity', },
    { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME', },
    // { headerName: 'Quantity Type', width: 250, field: 'quantitY_TYPE_NAME',   },
    // { headerName: 'No Of Bags/Weight', width: 250, field: 'nO_OF_BAGS',   },
    { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME', },
    { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER', },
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
    let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode,"TYPEID":"FER_RI_GATEOUT" }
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
    this.depGateOut.TruckType.setValue(null);
  }

  FillDetailsGateOut(data) {
    this.depGateOut.MOT.setValue(data.modE_OF_TRANSPORT_NAME);
    this.depGateOut.VehicleNO.setValue(data.vehiclE_NUMBER);
  }

  SaveGateOutGateOut(Stype) {
     const savetype = Stype;

    Swal.fire({
      title: 'Do you want to save the Fertilizer Gate Out Deatils ?',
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
  SubmitFinalGateOut()
  {
    

    this.isSubmitGateOut = true;
    //const savetype = stype;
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

    req.INPUT_04=this.depGateOut.hours.value+":"+this.depGateOut.minutes.value+" "+ this.depGateOut.ampm.value;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SaveGateOut").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Gate Out Deatils Saved Successfully !!!", 'success');
       // this.router.navigate(['/WHReceipt']);
        
       
       this.DepFormGateOut.reset();
       this.isTableGateOut = false;
       this.isSubmitGateOut = false;
       this.LoadTokensGateOut();
       
       // if (savetype == 'save')
        //   this.reloadCurrentRoute();
        // else
        // this.router.navigate(['/WHReceipt']);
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
RPT: any;
RPTChange()
{
  window.location.href = this.service.sidemenuurl + this.RPT;
}

}
