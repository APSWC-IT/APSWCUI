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
    selector: 'app-ReceiptInFarmerPrivate',
    templateUrl: './ReceiptInFarmerPrivate.component.html',
    styleUrls: ['./ReceiptInFarmerPrivate.component.css']
})
export class ReceiptInFarmerPrivateComponent implements OnInit {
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
        this.LoadTrasnportGateIn();
      
      }
      else if(collapseId == 'collapse2')
      {
      
      }
      else if(collapseId == 'collapse3')
      {
        this.depWeighmentIn.wWeight.setValue("0");
      
      }
      else if(collapseId == 'collapse4')
      {
        this.LoadGodownsStackIn();
      this.LoadStackTypesStackIn();
      this.LoadHTCompanyServicesStackIn();

      }
      else if(collapseId == 'collapse5')
      {
        this.depWeighmentOut.wWeight.setValue("0");
      
      }
      else if(collapseId == 'collapse6')
      {
      
      }
    }
    ngOnInit(): void {
      this.toggleCollapse('collapse1');
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      //Gate In Pass Begin
      //Gate In Pass End
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      //Quality Examination Begin

      //Quality Examination End
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      //Weighment In Begin
      //Weighment In End
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      //Stack In Begin
      
      //Stack In End
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      //Weighment Out Begin
      //Weighment Out End
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      //Gate Out Pass Begin

      //Gate Out Pass End
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  }

    constructor(private router: Router, private service: CommonServices, private formBuilder: FormBuilder) {
      if (!this.logUserrole || this.isPasswordChanged == "0") {
        this.router.navigate(['/Login']);
        return;
      }
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      //Gate In Pass Begin
      this.frameworkComponentsGateIn = {
        buttonRendererGateIn: DeleteButtnrenderComponent,
      }
  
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
      //Gate In Pass End
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      //Quality Examination Begin
      this.frameworkComponentsQualityExamination = {
        buttonRendererQualityExamination: DeleteButtnrenderComponent,
      }
      
      this.defaultColDefQualityExamination = {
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
      
          this.componentsQualityExamination = {
            rowIdRenderer: function (params) {
              return '' + (params.rowIndex + 1);
            },
          };
      
          this.QualtyFormQualityExamination = this.formBuilder.group({
            //Tknid: [null, Validators.required],
            //DepositorName: [null, Validators.required],
            commoditygroup: ['', Validators.required],
            //commodity: [null, Validators.required],
            grade: [null, Validators.required],
            CropYear: [null, Validators.required],
            Comisurancevalue: ['', Validators.required],
            Category: [''],
            Variety: [null, Validators.required],
            IsActpt_reject: [''],
            reject_rmks: [''],
            Qparms: new FormArray([
              this.formBuilder.group({
                PramID: ['', Validators.required],
                PramName: ['', Validators.required],
                pramvalue: ['', Validators.required],
                pramentervalue: [''],
      
      
              })
            ])
      
          });
      
      //Quality Examination End
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      //Weighment In Begin
          
          
      this.frameworkComponentsWeighmentIn = {
        buttonRendererWeighmentIn: DeleteButtnrenderComponent,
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
      
          this.DepFormWeighmentIn = this.formBuilder.group({
            //TokenNo: [null, Validators.required],
            VWeight: ['', Validators.required],
            wWeight: [''],
          });
          this.componentsWeighmentIn = {
            rowIdRenderer: function (params) {
              return '' + (params.rowIndex + 1);
            },
          };
       
      
     
      //Weighment In End
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      //Stack In Begin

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
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      //Weighment Out Begin
      this.frameworkComponentsWeighmentOut = {
        buttonRendererWeighmentOut: DeleteButtnrenderComponent,
      }
      
      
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
      
          this.WehoutFormWeighmentOut = this.formBuilder.group({
            //Tknid: [null, Validators.required],
            TarWeight: ['', Validators.required],
            EmptyBagsWeight: [''],
            grswght: [''],
            Netwght: [''],
            wWeight: [''],
          });
      
          this.componentsWeighmentOut = {
            rowIdRenderer: function (params) {
              return '' + (params.rowIndex + 1);
            },
          };
      
    
      

      //Weighment Out End
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      //Gate Out Pass Begin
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
      //Gate Out Pass End
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
  }
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
    //Gate In Pass Begin
    
      @ViewChild('agGridGateIn') agGridGateIn: AgGridAngular;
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
        // { headerName: 'Commodity Group', width: 200, field: 'commoditY_GROUP', },
        { headerName: 'Commodity Name', width: 200, field: 'commodity', },
        { headerName: 'Contract Type', width: 200, field: 'contracT_TYPE_NAME', },
        { headerName: 'Action', unSortIcon: false, hide: (this.IsPerAdd != "1"),width: 100, floatingFilter: false, cellRenderer: 'buttonRendererGateIn' }
        // { headerName: 'Quantity Type', width: 250, field: 'quantitY_TYPE_NAME',   },
        // { headerName: 'No Of Bags/Weight', width: 250, field: 'nO_OF_BAGS',   }
    
    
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
      @ViewChild('ConformModalGateIn') public ConformModalGateIn: ModalDirective;
      
    
      dataclickedGateIn(params) {   
        if (params.colDef.cellRenderer == "buttonRendererGateIn") {
          this.DeleteTokenGateIn(params);
        }
      }
      
      tokeNGateIn:any;
      DeleteTokenGateIn(row): void {   
        const data = row.data;
       this. tokeNGateIn=data.tokeN_ID;
        Swal.fire({
          title: 'If Token was deleted ,It will moved to Gate In Stage',
          showDenyButton: true,
          showCancelButton: true,
          confirmButtonText: 'Delete',
          denyButtonText: `Don't delete`,
        }).then((result) => {
          /* Read more about isConfirmed, isDenied below */
          if (result.isConfirmed) {
            this.FinalDeleteGateIn();        
          } else if (result.isDenied) {
            return false
          }
        })   
      }
    FinalDeleteGateIn()
      {
        this.showloader = true;    
        const req = new InputRequest();
        req.INPUT_01 =this.workLocationCode;
        req.INPUT_02 =this.tokeNGateIn;
        req.DIRECTION_ID="30";
    
        this.service.postData(req, "TokenDelete").subscribe(data => {
          this.showloader = false;
          if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
            //this.LoadTokensGateIn();
            
            Swal.fire('success', data.StatusMessage, 'success');
            window.location.href = this.service.sidemenuurl + '/ReceiptInFarmerPrivate';
          }
          else
            Swal.fire('warning', data.StatusMessage, 'warning');
        },
          error => console.log(error));
      }
    
      BindDataGateIn(params) {
        this.gridApiGateIn = params.api;
        this.gridColumnApiGateIn = params.columnApi;
        //params.api.setRowData(this.DepositorrowData);
        //this.gridApi.sizeColumnsToFit();
        this.LoadTokensGateIn()
      }
    
      LoadTokensGateIn() {
        this.showloader = true;
        let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode }
        this.tokensGateIn = [];
        this.service.postData(obj, "GetOtherReceiptInTokens").subscribe(data => {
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
            this.rowseledtedGateIn = {};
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
          this.dipositorsGateIn = [];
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
    
    
      wNGateIn:any; mTGateIn:any; vNGateIn:any;
      confirmationGateIn()
      {      
        this.ConformModalGateIn.show();    
        this.mTGateIn=this.depGateIn.MOTransport.value.split(":")[1];  
        this.vNGateIn=this.depGateIn.VehicleNo.value;   
        this.wNGateIn=this.depGateIn.Waybill.value;     
      
       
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
              {
                this.ConformModalGateIn.hide();
                this.LoadTokensGateIn();
                this.DepFormGateIn.reset();
                this.loadtokenlistQualityExamination();
                this.isTableGateIn = false;
                this.isSubmitGateIn = false;
              }
              
              //window.location.href = this.service.sidemenuurl + '/ReceiptInFarmerPrivate';
            else
              //this.router.navigate(['/OQuality']);
            {
              this.ConformModalGateIn.hide();
              this.LoadTokensGateIn();
              this.DepFormGateIn.reset();
              this.loadtokenlistQualityExamination();
              this.toggleCollapse('collapse2');
              this.isTableGateIn = false;
              this.isSubmitGateIn = false;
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
      //Gate In Pass End
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      //Quality Examination Begin
      
  @ViewChild('agGridQualityExamination') agGridQualityExamination: AgGridAngular; 
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  isSubmitQualityExamination: boolean = false;
  istableQualityExamination: boolean = false;
  isTableQualityExamination: boolean = false;
  QualtyFormQualityExamination: FormGroup;
  QparmsQualityExamination: FormArray;
  TokenlistQualityExamination: any[];
  dep_comf_listQualityExamination: any[];
  comd_vartylistQualityExamination: any[];
  gradelistQualityExamination: any[];
  qualtypramlistQualityExamination: any[];
  comdtylistQualityExamination: any[];
  isactive_flagQualityExamination: boolean = false;

  gridColumnApiQualityExamination: any = [];
  gridApiQualityExamination: any = [];
  public rowseledtedQualityExamination: object;
  frameworkComponentsQualityExamination: any;
  public componentsQualityExamination;
  public defaultColDefQualityExamination: any = [];
  public comodity_GroupQualityExamination:any;

  columnDefsQualityExamination = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedQualityExamination.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Click On Token Id And Proceed"
    },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
    { headerName: 'Depositor Name', width: 200, field: 'regisratioN_NAME' },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },
    //{ headerName: 'Commodity Group', width: 150, field: 'commoditY_GROUP' },
    { headerName: 'Commodity Name', width: 200, field: 'commodity' },
    { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME' },
    // { headerName: 'Quantity Type', width: 150, field: 'quantitY_TYPE_NAME'},
    // { headerName: 'Weight/Bags', width: 200, field: 'nO_OF_BAGS' },
    { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME' },
    { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER' },
    { headerName: 'Action', unSortIcon: false, hide: (this.IsPerAdd != "1"),width: 100, floatingFilter: false, cellRenderer: 'buttonRendererQualityExamination' }

  ];

 
@ViewChild('ConformModalQualityExamination') public ConformModalQualityExamination: ModalDirective;

    




  
  dataclickedQualityExamination(params) {   
    if (params.colDef.cellRenderer == "buttonRendererQualityExamination") {
      this.DeleteTokenQualityExamination(params);
    }
  }
  
  tokeNQualityExamination:any;
  DeleteTokenQualityExamination(row): void {   
    const data = row.data;
   this. tokeNQualityExamination=data.tokeN_ID;
    Swal.fire({
      title: 'If Token was deleted ,It will moved to Gate In Stage',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Delete',
      denyButtonText: `Don't delete`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        this.FinalDeleteQualityExamination();        
      } else if (result.isDenied) {
        return false
      }
    })   
  }
FinalDeleteQualityExamination()
  {
    this.showloader = true;    
    const req = new InputRequest();
    req.INPUT_01 =this.workLocationCode;
    req.INPUT_02 =this.tokeNQualityExamination;
    req.DIRECTION_ID="30";

    this.service.postData(req, "TokenDelete").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        //this.loadtokenlist();
        Swal.fire('success', "Token : " + this.tokeNQualityExamination + " , Quality  Deatils Deleted Successfully !!!", 'success');
        //this.router.navigate(['/OGateIn']);
        
        // this.ConformModalQualityExamination.hide();
        //         this.toggleCollapse('collapse1');
        //         this.QualtyFormQualityExamination.reset();
        //         this.LoadTokensGateIn();
        //         this.loadtokenlistQualityExamination();
        
        window.location.href = this.service.sidemenuurl + '/ReceiptInFarmerPrivate';
        //window.location.href = this.service.sidemenuurl + '/OGateIn';
        return;
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
    },
      error => console.log(error));
  }

  BindDataQualityExamination(params) {
    this.gridApiQualityExamination = params.api;
    this.gridColumnApiQualityExamination = params.columnApi;

    this.loadtokenlistQualityExamination()
  }


  loadtokenlistQualityExamination() {
    this.showloader = true;
    const req = new InputRequest();  
    this.TokenlistQualityExamination = [];
    req.INPUT_01 = this.workLocationCode;
    req.INPUT_02 = "WEIGHT_INTKN";
    this.service.postData(req, "OtherWeighmentTokenList").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.TokenlistQualityExamination = data.Details;
        this.gridApiQualityExamination.setRowData(this.TokenlistQualityExamination);
        this.showloader = false;

      }
      else {
        //Swal.fire('warning', data.StatusMessage, 'warning');
        console.log(data.StatusMessage);
        this.gridApiQualityExamination.setRowData(this.TokenlistQualityExamination);
        this.showloader = false;
      }

    },

      error => console.log(error));
    this.showloader = false;


  }

  cropyearlistQualityExamination:any[];
  GetCropYearlistQualityExamination() {


    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = "CROP_YEAR";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.cropyearlistQualityExamination = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));

  }
tokenQualityExamination:any;
  makeCellClickedQualityExamination(event) {
    if (this.IsPerAdd == "1") {
      this.comd_vartylistQualityExamination = [];
      this.gradelistQualityExamination = [];
      this.istableQualityExamination = false;
      this.isactive_flagQualityExamination = false;
      this.qualtypramlistQualityExamination = [];
      this.insurancelistQualityExamination = [];
      this.qualtyQualityExamination.Variety.setValue(null);
      this.qualtyQualityExamination.commoditygroup.setValue("");
      this.qualtyQualityExamination.grade.setValue(null);
      this.qualtyQualityExamination.CropYear.setValue(null);
      this.qualtyQualityExamination.Category.setValue(null);
      this.qualtyQualityExamination.Comisurancevalue.setValue('');
      this.qualtyQualityExamination.IsActpt_reject.setValue("");
      this.qualtyQualityExamination.reject_rmks.setValue("");
      this.showloader = true;
      if (event.node.selected == true) {
        this.isTableQualityExamination = true;
        this.rowseledtedQualityExamination = {};
        this.loadvarietiesQualityExamination(event.node.data, "VARIETY")
        this.rowseledtedQualityExamination = event.node.data;

        this.tokenQualityExamination="";
        this.tokenQualityExamination=event.node.data.tokeN_ID;

      }
    }


  }

  onSelectionChangedQualityExamination(event) {
    var rowCount = event.api.getSelectedNodes().length;
    //window.alert('selection changed, ' + rowCount + ' rows selected');
  }

  // loadvarieties(slctddata: any, val) {


  //   const req = new InputRequest();  
  //   if (val == "VARIETY") {

  //     req.INPUT_01 = slctddata.commoditY_CODE.trim();
  //     req.INPUT_02 = slctddata.commodity_id.trim();
  //     req.INPUT_04 = val;
  //   }
  //   else {
  //     this.gradelist = [];
  //     req.INPUT_01 = slctddata.commoditY_CODE.trim();
  //     req.INPUT_02 = slctddata.commodity_id.trim();
  //     req.INPUT_03 = this.qualty.Variety.value.split(":")[0];
  //     req.INPUT_04 = val;
  //   }
  //   this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
  //     this.showloader = false;
  //     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
  //       if (val == "VARIETY")
  //         this.comd_vartylist = data.Details;
  //       else {
  //         this.gradelist = data.Details;

  //       }

  //     }
  //     else {
  //       //Swal.fire('warning', data.StatusMessage, 'warning');
  //       console.log(data.StatusMessage);
  //       this.showloader = false;
  //     }

  //   },

  //     error => console.log(error));
  //   this.showloader = false;

  // }
  insurancelistQualityExamination:any[];
  loadvarietiesQualityExamination(slctddata: any, val) {


    const req = new InputRequest();  
    if (val == "VARIETY") {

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
      req.INPUT_09 = this.qualtyQualityExamination.Variety.value.split(":")[0];
      req.INPUT_10 = this.qualtyQualityExamination.grade.value.split(":")[0];
    }
    else {
      this.gradelistQualityExamination = [];
      req.INPUT_01 = slctddata.commoditY_CODE.trim();
      req.INPUT_02 = slctddata.commodity_id.trim();
      req.INPUT_03 = this.qualtyQualityExamination.Variety.value.split(":")[0];
      req.INPUT_04 = val;
    }
    this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if (val == "VARIETY")
          this.comd_vartylistQualityExamination = data.Details;
       else if (val == "INSURANCE")
       {
          this.insurancelistQualityExamination = data.Details;
          this.qualtyQualityExamination.Comisurancevalue.setValue(data.Details[0].insurancE_VALUE);
       }
        else {
          this.gradelistQualityExamination = data.Details;

        }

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


  loadgradesQualityExamination(val) {


    this.gradelistQualityExamination = [];
    this.istableQualityExamination = false;
    this.qualtypramlistQualityExamination = [];
    this.qualtyQualityExamination.grade.setValue(null);    this.qualtyQualityExamination.CropYear.setValue("");
    this.qualtyQualityExamination.Comisurancevalue.setValue(null);
    if (this.qualtyQualityExamination.Variety.value) {
      this.showloader = true;
      this.loadvarietiesQualityExamination(this.rowseledtedQualityExamination, val)
    }
  }
  LoadQualtypramsQualityExamination() {
    debugger
    this.qualtyQualityExamination.commoditygroup.setValue("");    this.qualtyQualityExamination.CropYear.setValue("");
    this.qualtyQualityExamination.Comisurancevalue.setValue(null);
    this.loadvarietiesQualityExamination(this.rowseledtedQualityExamination, "INSURANCE");
    const rowsleted = this.rowseledtedQualityExamination as any;
    this.qualtypramlistQualityExamination = [];
    this.QPQualityExamination.reset();
    this.QPQualityExamination.clear();
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = rowsleted.commoditY_CODE.trim();
    req.INPUT_02 = rowsleted.commodity_id.trim();
    req.INPUT_03 = this.qualtyQualityExamination.Variety.value.split(":")[0];
    req.INPUT_04 = this.qualtyQualityExamination.grade.value.split(":")[0];
    this.qualtyQualityExamination.commoditygroup.setValue(rowsleted.commoditY_GROUP);
    this.service.postData(req, "GetQualityPrameters").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.qualtypramlistQualityExamination = data.Details;
        this.AddQpQualityExamination();
        this.FillQPDetailsQualityExamination(this.qualtypramlistQualityExamination);
        this.showloader = false;

      }
      else {
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.showloader = false;
      }

    },

      error => console.log(error));
    this.showloader = false;

   // this.comodity_Group=rowsleted.commoditY_GROUP;

  }


  isactiveQualityExamination() {

    if (this.qualtyQualityExamination.IsActpt_reject.value == '0')
      this.isactive_flagQualityExamination = true;
    else
      this.isactive_flagQualityExamination = false;



  }
  AddQpQualityExamination() {
    this.QPQualityExamination.push(this.formBuilder.group({
      PramID: ['', Validators.required],
      PramName: ['', Validators.required],
      pramvalue: ['', Validators.required],
      pramentervalue: [''],


    }));

  }


  FillQPDetailsQualityExamination(QPdata: any) {
    for (let i = 0; i < QPdata.length; i++) {
      if (i != 0) {
        this.QPQualityExamination.push(this.formBuilder.group({
          PramID: ['', Validators.required],
          PramName: ['', Validators.required],
          pramvalue: ['', Validators.required],
          pramentervalue: [''],


        }));
      }

      this.QPQualityExamination.controls[i].patchValue({
        PramID: QPdata[i].qtY_ID,
        PramName: QPdata[i].qtY_NAME,
        pramvalue: QPdata[i].percentage,
      });

    }
    this.istableQualityExamination = true;
  }

  get qualtyQualityExamination() { return this.QualtyFormQualityExamination.controls; }
  get QPQualityExamination() { return this.qualtyQualityExamination.Qparms as FormArray; }


  cYQualityExamination:any; cVQualityExamination:any; gDQualityExamination:any; cyRQualityExamination:any; iVQualityExamination:any; 
  rksQualityExamination:any;

  confirmationQualityExamination()
  { 
    if (this.QualtyFormQualityExamination.invalid) {
      return false;
    }     
    this.ConformModalQualityExamination.show();
    this.cYQualityExamination=this.qualtyQualityExamination.Category.value;
    this.cVQualityExamination=this.qualtyQualityExamination.Variety.value.split(":")[1];   
    this.gDQualityExamination=this.qualtyQualityExamination.grade.value.split(":")[1];    
    this.cyRQualityExamination=this.qualtyQualityExamination.CropYear.value.split(":")[1];
    this.iVQualityExamination=this.qualtyQualityExamination.Comisurancevalue.value;
    this.rksQualityExamination=this.qualtyQualityExamination.reject_rmks.value;

    const rowsleted = this.rowseledtedQualityExamination as any;
    //this.comodity_Group=rowsleted.commoditY_GROUP;
    
   // if(this.isactive_flag==true)
   // {
   //   this.rks=this.qualty.reject_rmks.value;
   // }      
      
  }

  SaveQualityCheckingQualityExamination(stype) {
    this.isSubmitQualityExamination = true;
    const savetype: string = stype;
    // stop here if form is invalid
    if (this.QualtyFormQualityExamination.invalid) {
      return false;
    }
    // if (!this.qualty.IsActpt_reject.value) {      
    //     Swal.fire('warning', "Please Select Goods Status", 'warning');
    //     return false;    
    // }

    // if (this.qualty.IsActpt_reject.value=='0') {
    //   if (!this.qualty.reject_rmks.value) {
    //     Swal.fire('warning', "Please Enter Rejected Remarks", 'warning');
    //     return false;
    //   }
    // }


    for (let i = 0; i < this.QPQualityExamination.length; i++) {
      if (!this.QPQualityExamination.value[i].pramentervalue) {
        Swal.fire('warning', "Please Enter All Quality Parameters", 'warning');
        return false;
      }
    }

    let QP_idlist: string[] = [];
    let QP_namelist: string[] = [];
    let QP_ACTUALlist: string[] = [];
    let QP_ENTERlist: string[] = [];

    for (let i = 0; i < this.QPQualityExamination.length; i++) {
      if (!this.QPQualityExamination.value[i].pramentervalue) {
        Swal.fire('warning', "Please Enter All Quality Parameters", 'warning');
        return false;
      }
      QP_idlist.push(this.QPQualityExamination.value[i].PramID);
      QP_namelist.push(this.QPQualityExamination.value[i].PramName);
      QP_ACTUALlist.push(this.QPQualityExamination.value[i].pramvalue);
      QP_ENTERlist.push(this.QPQualityExamination.value[i].pramentervalue);
    }

    const rowsleted = this.rowseledtedQualityExamination as any;
    const bcount: string = rowsleted.bookinG_COUNT;
    const req = new InputRequest();  
    // req.INPUT_01 = this.qualty.Tknid.value;
    // req.INPUT_02 = this.qualty.DepositorName.value.split(":")[1];//booking id
    // req.INPUT_03 = this.qualty.DepositorName.value.split(":")[2];//regist id
    // req.INPUT_04 = this.workLocationCode;//WHID
    // req.INPUT_05 = this.qualty.commoditygroup.value.split(":")[0];
    // req.INPUT_06 = this.qualty.commoditygroup.value.split(":")[1];
    // req.INPUT_07 = this.qualty.commodity.value.split(":")[0];
    // req.INPUT_08 = this.qualty.commodity.value.split(":")[1];

    req.INPUT_01 = rowsleted.tokeN_ID;
    req.INPUT_02 = rowsleted.bookinG_ID;//booking id
    req.INPUT_03 = rowsleted.reservatioN_ID//regist id
    req.INPUT_04 = this.workLocationCode;//WHID
    req.INPUT_05 = rowsleted.commoditY_CODE;
    req.INPUT_06 = rowsleted.commoditY_GROUP;
    req.INPUT_07 = rowsleted.commodity_id;
    req.INPUT_08 = rowsleted.commodity;
    req.INPUT_09 = this.qualtyQualityExamination.Variety.value.split(":")[0];
    req.INPUT_10 = this.qualtyQualityExamination.Variety.value.split(":")[1];
    req.INPUT_11 = this.qualtyQualityExamination.grade.value.split(":")[0];
    req.INPUT_12 = this.qualtyQualityExamination.grade.value.split(":")[1];
    req.INPUT_13 = QP_namelist.join(',');
    req.INPUT_14 = QP_idlist.join(',');
    req.INPUT_15 = QP_ACTUALlist.join(',');//percentage
    req.INPUT_16 = QP_ENTERlist.join(',');
    req.INPUT_17 = "1";//Receipt In
    req.INPUT_18 = savetype;//this.qualty.IsActpt_reject.value;
    req.INPUT_19 = this.qualtyQualityExamination.reject_rmks.value;
    req.INPUT_20 = rowsleted.registratioN_TYPE;//reg type

    
    req.INPUT_25=  this.qualtyQualityExamination.CropYear.value.split(":")[0];
    req.INPUT_26=  this.qualtyQualityExamination.Comisurancevalue.value;
    req.INPUT_27=  this.qualtyQualityExamination.Category.value; 
    req.CALL_SOURCE = "WEB";
    req.USER_NAME = this.logUserName;
    this.service.postData(req, "SaveQualityChecking").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        let result = data.Details[0];
        Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Quality Checking Details Saved Successfully !!!", 'success');
        debugger
        if (savetype == '1' && bcount == '1')
          //this.router.navigate(['/OWeighmentIn']);
        {
          //window.location.href = this.service.sidemenuurl + '/OWeighmentIn';
          this.ConformModalQualityExamination.hide();
          this.toggleCollapse('collapse3');
          this.QualtyFormQualityExamination.reset();
          this.LoadTokensWeighmentIn();
          this.loadtokenlistQualityExamination();
          this.isTableQualityExamination = false;
          this.tokenQualityExamination = "";
          this.isSubmitQualityExamination = false;
        }
        else
        {
          this.ConformModalQualityExamination.hide();
          this.QualtyFormQualityExamination.reset();
          this.loadtokenlistQualityExamination();
          this.LoadTokensWeighmentIn();
          this.isTableQualityExamination = false;
          this.tokenQualityExamination = "";
          this.isSubmitQualityExamination = false;
        
        } // window.location.href = this.service.sidemenuurl + '/ReceiptInFarmerPrivate';
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));




  }

 



  //old--req
  LoadDep_ComodityDetailsQualityExamination() {
    this.dep_comf_listQualityExamination = [];
    this.qualtypramlistQualityExamination = [];
    this.comd_vartylistQualityExamination = [];
    this.gradelistQualityExamination = [];
    this.istableQualityExamination = false;
    this.qualtyQualityExamination.DepositorName.setValue(null);
    this.qualtyQualityExamination.commoditygroup.setValue(null);
    this.qualtyQualityExamination.commodity.setValue(null);
    this.qualtyQualityExamination.Variety.setValue(null);
    this.qualtyQualityExamination.grade.setValue(null);

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.qualtyQualityExamination.Tknid.value;
    req.INPUT_02 = "COMDLISTOFTKN";
    this.service.postData(req, "WeighmentTokenList").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.dep_comf_listQualityExamination = data.Details;
        this.showloader = false;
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

  changedepstrnameQualityExamination() {

    //alert(this.qualty.DepositorName.value.split(":")[1]);
    this.istableQualityExamination = false;
    this.qualtypramlistQualityExamination = [];
    this.comd_vartylistQualityExamination = [];
    this.gradelistQualityExamination = [];
    this.comdtylistQualityExamination = [];
    this.qualtyQualityExamination.commoditygroup.setValue(null);
    this.qualtyQualityExamination.commodity.setValue(null);
    this.qualtyQualityExamination.Variety.setValue(null);
    this.qualtyQualityExamination.grade.setValue(null);
    if (this.qualtyQualityExamination.DepositorName.value) {
      this.comdtylistQualityExamination = this.dep_comf_listQualityExamination.filter(m => m.bookinG_ID == this.qualtyQualityExamination.DepositorName.value.split(":")[1]);
      this.fillcommoditysQualityExamination(this.comdtylistQualityExamination);
    }


  }
  
  fillcommoditysQualityExamination(slctddata: any) {
    this.qualtyQualityExamination.commoditygroup.setValue(slctddata.commoditY_CODE);
    this.qualtyQualityExamination.commodity.setValue(slctddata.commodity_id);
    

  }
  changecmodtygrupQualityExamination() {

    this.comd_vartylistQualityExamination = [];
    this.gradelistQualityExamination = [];
    this.istableQualityExamination = false;

    this.qualtyQualityExamination.commodity.setValue(null);
    this.qualtyQualityExamination.Variety.setValue(null);
    this.qualtyQualityExamination.grade.setValue(null);


  }


  CropInsuQualityExamination:any[];
  CropYearChangeQualityExamination()
  {
    debugger
    this.CropInsuQualityExamination = this.insurancelistQualityExamination.filter(m => m.croP_YEAR == this.qualtyQualityExamination.CropYear.value.split(":")[0]);
    this.qualtyQualityExamination.Comisurancevalue.setValue(this.CropInsuQualityExamination[0].insurancE_VALUE);
  }


      //Quality Examination End
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      //Weighment In Begin
      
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
            headerName: 'Token ID', width: 100, hide: (this.IsPerAdd != "1"), field: 'tokeN_ID', onCellClicked: this.makeCellClickedWeighmentIn.bind(this),
            cellRenderer: function (params) {
              return '<u style="color:blue">' + params.value + '</u>';
            },
            tooltipField: "TokenId", headerTooltip: "Token Id",
          },
          { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
          { headerName: 'Depositor Name', width: 200, field: 'registratioN_NAME', },
          { headerName: 'Reservation ID', width: 200, field: 'bookinG_ID', },
          // { headerName: 'Commodity Group', width: 150, field: 'commoditY_GROUP', },
          { headerName: 'Commodity Name', width: 200, field: 'commodity', },
          { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME', },
          // { headerName: 'Quantity Type',  width: 250, field: 'quantitY_TYPE_NAME',   },
          // { headerName: 'No Of Bags/Weight',  width: 250, field: 'nO_OF_BAGS',   },   
          { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME', },
          { headerName: 'Action', unSortIcon: false, hide: (this.IsPerAdd != "1"),width: 100, floatingFilter: false, cellRenderer: 'buttonRendererWeighmentIn' }
          // { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER', }
      
        ];
      
        
        @ViewChild('ConformModalWeighmentIn') public ConformModalWeighmentIn: ModalDirective;
      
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
          const req = new InputRequest();
          req.INPUT_01 =this.workLocationCode;
          req.INPUT_02 =this.tokeNWeighmentIn;
          req.DIRECTION_ID="30";
      
          this.service.postData(req, "TokenDelete").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
              //this.reloadCurrentRoute();
              Swal.fire('success', "Token : " + this.tokeNWeighmentIn + " , Weighment In Deatils Deleted Successfully !!!", 'success');
              //this.router.navigate(['/OGateIn']);
              // this.ConformModalWeighmentIn.hide();
              // this.toggleCollapse('collapse1');
              
              // this.DepFormWeighmentIn.reset();
              // this.LoadTokensWeighmentIn();
              // this.LoadTokensGateIn();
              window.location.href = this.service.sidemenuurl + '/ReceiptInFarmerPrivate';
              return;
            }
            else
              Swal.fire('warning', data.StatusMessage, 'warning');
          },
            error => console.log(error));
        }
      
      
        get depWeighmentIn() { return this.DepFormWeighmentIn.controls; }
      
        LoadTokensWeighmentIn() {
          this.showloader = true;
          let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode }
          this.tokensWeighmentIn = [];
          this.service.postData(obj, "GetOtherTokens").subscribe(data => {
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
      
        
        wgWWeighmentIn:any; gWWeighmentIn:any; 
      confirmationWeighmentIn()
      {      
        this.ConformModalWeighmentIn.show();    
        this.wgWWeighmentIn=this.depWeighmentIn.wWeight.value;  
        this.gWWeighmentIn=this.depWeighmentIn.VWeight.value;  
           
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
          req.INPUT_06 =    this.depWeighmentIn.wWeight.value;
          req.INPUT_07 = this.wupdateWeighmentIn;
      
          req.INPUT_09 = ((parseFloat(this.depWeighmentIn.VWeight.value) * 1000).toFixed(0)).toString();//Gross weight in kgs
          req.INPUT_10 = (parseFloat(this.depWeighmentIn.wWeight.value) / 1000).toString();//weighbridge weight in MTs
      
      
          req.USER_NAME = this.logUsercode;
          req.CALL_SOURCE = "WEB";
      
          this.service.postData(req, "SaveWeighmentIn").subscribe(data => {
            this.showloader = false;
      
            if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
              Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Weighment IN Deatils Saved Successfully !!!", 'success');
              if (savetype == 'save')
                //window.location.href = this.service.sidemenuurl + '/ReceiptInFarmerPrivate';
              {
                this.ConformModalWeighmentIn.hide();
                this.LoadTokensWeighmentIn();
                this.DepFormWeighmentIn.reset();
                this.LoadTokensStackIn();
                this.isTableWeighmentIn = false;
                this.isSubmitWeighmentIn = false;
              }
              else
                //this.router.navigate(['/OStackIn']);
              {
                this.ConformModalWeighmentIn.hide();
                this.toggleCollapse('collapse4');
                this.DepFormWeighmentIn.reset();
                this.LoadTokensWeighmentIn();
                this.LoadTokensStackIn();
                this.isTableWeighmentIn = false;
                this.isSubmitWeighmentIn = false;
              
                //window.location.href = this.service.sidemenuurl + '/OStackIn';
              }
            }
            else
              Swal.fire('warning', data.StatusMessage, 'warning');
      
          },
            error => console.log(error));
        }
      
      
      //Weighment In End
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      //Stack In Begin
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
          { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID', },
          //{ headerName: 'Commodity Group', width: 150, field: 'commoditY_GROUP', },
          { headerName: 'Commodity Name', width: 200, field: 'commodity', },
          { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME', },
          // { headerName: 'Quantity Type',  width: 250, field: 'quantitY_TYPE_NAME',   },
          // { headerName: 'No Of Bags/Weight',  width: 250, field: 'nO_OF_BAGS',   },   
          { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME', },
          { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER', },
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
      
        LoadTokensStackIn() {
          this.showloader = true;
          this.SaveNextBtnStackIn = true;
          
          let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode }
          this.tokensStackIn = [];
          this.service.postData(obj, "GetOtherStackTokens").subscribe(data => {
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
              //this.router.navigate(['/OGateIn']);
              //window.location.href = this.service.sidemenuurl + '/OGateIn';
              // this.toggleCollapse('collapse1');
              // this.WehoutFormWeighmentOut.reset();
              // this.LoadTokensWeighmentOut();
              // this.loadminutGateIn();
              
              window.location.href = this.service.sidemenuurl + '/ReceiptInFarmerPrivate';
              return;
            }
            else
              Swal.fire('warning', data.StatusMessage, 'warning');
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
              if(event.node.data.iS_SUPER_VISION_APPLICABLE == "0")
              {
                this.SVTagStackIn=false;
              }
              else
                this.SVTagStackIn=false;
      
                this.tokenStackIn="";
                this.tokenStackIn=event.node.data.tokeN_ID;
              this.ClearBookingDatailsStackIn();
            }
          }
        }
      
        onSelectionChangedStackIn(event) {
          var rowCount = event.api.getSelectedNodes().length;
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
      
        CalStackWeightStackIn(event, index) {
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
      
      
          req.INPUT_31 = rowsleted.varietY_ID;
          req.INPUT_32 = rowsleted.gradE_ID;
          req.INPUT_33 = rowsleted.croP_YEAR;
          req.INPUT_34 = rowsleted.insurancE_VALUE;
      
      
      
          req.USER_NAME = this.logUsercode;
          req.CALL_SOURCE = "WEB";
      
          this.service.postData(req, "SaveStacking").subscribe(data => {
            this.showloader = false;
      
            if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
              Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Stacking Deatils Saved Successfully !!!", 'success');
              if (savetype == 'next' && bcount == '1')
                //this.router.navigate(['/OWeighmentOut']);
              {
                this.toggleCollapse('collapse5');
                this.LoadTokensStackIn();
                this.DepFormStackIn.reset();
                this.LoadTokensWeighmentOut();
                this.isTableStackIn = false;
                this.isSubmitStackIn = false;
                //window.location.href = this.service.sidemenuurl + '/OWeighmentOut';
              }
              else
              {
                //this.toggleCollapse('collapse5');
                this.LoadTokensStackIn();
                this.LoadTokensWeighmentOut();
                this.DepFormStackIn.reset();
                this.isTableStackIn = false;
                this.isSubmitStackIn = false;
                //window.location.href = this.service.sidemenuurl + '/OWeighmentOut';
              }
              //  window.location.href = this.service.sidemenuurl + '/ReceiptInFarmerPrivate';
            }
            else
              Swal.fire('warning', data.StatusMessage, 'warning');
      
          },
            error => console.log(error));
        }
      
      //Stack In End
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      //Weighment Out Begin
      
        @ViewChild('agGridWeighmentOut') agGridWeighmentOut: AgGridAngular;  
        isSubmitWeighmentOut: boolean = false;
      
        isTableWeighmentOut: boolean = false;
        WehoutFormWeighmentOut: FormGroup;
        TokenlistWeighmentOut: any = [];
        tokeninfoWeighmentOut: any = []; 
      
      
        gridColumnApiWeighmentOut: any = [];
        gridApiWeighmentOut: any = [];
        public rowseledtedWeighmentOut: object;
        frameworkComponentsWeighmentOut: any;
        public componentsWeighmentOut;
        public defaultColDefWeighmentOut;
      
        columnDefsWeighmentOut = [
          { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
          {
            headerName: 'Token ID', width: 100, hide: (this.IsPerAdd != "1"), field: 'tokeN_ID', onCellClicked: this.makeCellClickedWeighmentOut.bind(this),
            cellRenderer: function (params) {
              return '<u style="color:blue">' + params.value + '</u>';
            },
            tooltipField: "TokenId", headerTooltip: "Token Id",
          },
          { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
          { headerName: 'Depositor Name', width: 200, field: 'regisratioN_NAME', },
          { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID', },
          // { headerName: 'Commodity Group', width: 150, field: 'commoditY_GROUP', },
          { headerName: 'Commodity Name', width: 200, field: 'commodity', },
          { headerName: 'Contract Type', width: 150, field: 'contracT_TYPE_NAME', },
          // { headerName: 'Quantity Type',  width: 250, field: 'quantitY_TYPE_NAME',   },
          // { headerName: 'No Of Bags/Weight',  width: 250, field: 'nO_OF_BAGS',   },   
          { headerName: 'Mode Of Transport', width: 150, field: 'modE_OF_TRANSPORT_NAME', },
          { headerName: 'Vehicle No', width: 100, field: 'vehiclE_NUMBER', }
        ];
      
      
        
        @ViewChild('ConformModalWeighmentOut') public ConformModalWeighmentOut: ModalDirective;
      
          

      
        
        dataclickedWeighmentOut(params) {   
          if (params.colDef.cellRenderer == "buttonRendererWeighmentOut") {
            this.DeleteTokenWeighmentOut(params);
          }
        }
        
        tokeNWeighmentOut:any;
        DeleteTokenWeighmentOut(row): void {   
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
          const req = new InputRequest();
          req.INPUT_01 =this.workLocationCode;
          req.INPUT_02 =this.tokeNWeighmentOut;
          req.DIRECTION_ID="30";
      
          this.service.postData(req, "TokenDelete").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
              Swal.fire('success', "Token : " + this.tokeNWeighmentOut + " , Weighment Out Deatils Deleted Successfully !!!", 'success');
              //this.router.navigate(['/OGateIn']);
              
              
              // this.toggleCollapse('collapse1');
              // this.LoadTokensWeighmentOut();
              // this.LoadTokensStackIn();
              
              window.location.href = this.service.sidemenuurl + '/ReceiptInFarmerPrivate';

              //window.location.href = this.service.sidemenuurl + '/OGateIn';
              return;
            }
            else
              Swal.fire('warning', data.StatusMessage, 'warning');
          },
            error => console.log(error));
        }
      
      
        BindDataWeighmentOut(params) {
          this.gridApiWeighmentOut = params.api;
          this.gridColumnApiWeighmentOut = params.columnApi;
      
          this.LoadTokensWeighmentOut();
        }
      
      
        get depWeighmentOut() { return this.WehoutFormWeighmentOut.controls; }
      
        LoadTokensWeighmentOut() {
          this.showloader = true;
          let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode, "INPUT_02": "WEIGHT_OUTTKN" }
          this.TokenlistWeighmentOut = [];
          this.service.postData(obj, "OtherWeighment_OUTTokenList").subscribe(data => {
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
            this.depWeighmentOut.TarWeight.setValue("");
            this.depWeighmentOut.Netwght.setValue("");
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
          }
        }
      
        wtWWeighmentOut:any; tWWeighmentOut:any; gWWeighmentOut:any;nWWeighmentOut:any;
        confirmationWeighmentOut()
        {      
          this.ConformModalWeighmentOut.show();    
          this.wtWWeighmentOut=this.depWeighmentOut.wWeight.value;  
          this.tWWeighmentOut=this.depWeighmentOut.TarWeight.value;   
          this.gWWeighmentOut=this.depWeighmentOut.grswght.value;
          this.nWWeighmentOut=this.depWeighmentOut.Netwght.value;     
        }
      
      
        SaveWeightDetailsWeighmentOut(stype) {
          const savingtype: string = stype;
          this.isSubmitWeighmentOut = true;
      
          // stop here if form is invalid
          if (this.WehoutFormWeighmentOut.invalid) {
            return false;
          }
          if(Number(this.depWeighmentOut.TarWeight.value) > 20)
          {
            Swal.fire('warning', 'Please enter valid Empty Vehicle weight in MTs', 'warning');return false;
          }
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
          req.INPUT_04 = (this.depWeighmentOut.grswght.value - this.depWeighmentOut.TarWeight.value).toString();
          req.INPUT_05 = this.workLocationCode;
          req.INPUT_06 = "1";
      
          req.INPUT_09 = this.depWeighmentOut.wWeight.value;
          req.INPUT_10 = this.wupdateWeighmentOut;
       
          
          req.INPUT_14 = (parseFloat(this.depWeighmentOut.TarWeight.value) * 1000).toString();//Tare weight in kgs
          req.INPUT_15 = (parseFloat(this.depWeighmentOut.wWeight.value) / 1000).toString();//weighbridge weight in MTs
      
      
          req.USER_NAME = this.logUsercode;
          req.CALL_SOURCE = "WEB";
      
          this.service.postData(req, "SaveWeighmentOut").subscribe(data => {
            this.showloader = false;
      
            if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
              Swal.fire('success', "Token : " + rowsleted.tokeN_ID + " , Weighment Out Deatils Saved Successfully !!!", 'success');
              if (savingtype == 'save')
                {
                  this.ConformModalWeighmentOut.hide();
                  //this.toggleCollapse('collapse1');
                  this.isSubmitWeighmentOut = false;
                  this.isTableWeighmentOut = false;
                this.WehoutFormWeighmentOut.reset();
                  this.LoadTokensGateOut();
                  this.LoadTokensWeighmentOut();
                }//window.location.href = this.service.sidemenuurl + '/ReceiptInFarmerPrivate';
              else
                //this.router.navigate(['/OGateIn']);
              {
                this.ConformModalWeighmentOut.hide();
                this.WehoutFormWeighmentOut.reset();
                this.isSubmitWeighmentOut = false;
                this.isTableWeighmentOut = false;
                this.toggleCollapse('collapse6');
                this.LoadTokensGateOut();
                this.LoadTokensWeighmentOut();
              }
            }
            else
              Swal.fire('warning', data.StatusMessage, 'warning');
      
          },
            error => console.log(error));
        }
      
        
      
        wupdateWeighmentOut:any;
      
        wuWeighmentOut:boolean=false;
         CapturewWeighmentOut()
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
               this.depWeighmentOut.wWeight.setValue(data.Details[0].wB_WEIGHT);
               this.wupdateWeighmentOut=data.Details[0].wB_WEIGHT_UD_DATE;
               this.wuWeighmentOut = true;
               }
               else
               {
                 this.depWeighmentOut.wWeight.setValue(0);
                 this.wuWeighmentOut = false;
               }
             
             }
             else
               Swal.fire('warning', data.StatusMessage, 'warning');
           },
             error => console.log(error));
         }
      
      
      //Weighment Out End
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
      //Gate Out Pass Begin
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
          let obj: any = {  "USER_NAME":sessionStorage.getItem("logUserCode"),"INPUT_01": this.workLocationCode }
          this.tokensGateOut = [];
          this.service.postData(obj, "GetOtherGateoutTokens").subscribe(data => {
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
      
        SaveGateOutGateOut(stype) {
          const savetype = stype;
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
      
        SubmitfinalGateOut() {
          this.isSubmitGateOut = true;
          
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
              //this.router.navigate(['/WHReceipt']);
              
              this.isTableGateOut = false;
              this.isSubmitGateOut = false;
              this.LoadTokensGateOut();
              this.DepFormGateOut.reset();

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
      
      
      //Gate Out Pass End
//---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

RPT: any;
RPTChange()
{
  window.location.href = this.service.sidemenuurl + this.RPT;
}
}