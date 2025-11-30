import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { DynamicbuttonRendererComponent } from 'src/app/custome-directives/dynamic-button-render.components';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-existing-stock-entry',
  templateUrl: './existing-stock-entry.component.html',
  styleUrls: ['./existing-stock-entry.component.css']
})
export class ExistingStockEntryComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    
    { headerName: 'Depositor Name', width: 200, field: 'depositoR_NAME' },
    { headerName: 'Reservation ID', width: 100, field: 'bookinG_ID' },
    { headerName: 'Commodity Name', width: 200, field: 'commodity' },
    { headerName: 'Stack In Date', width: 100, field: 'stacK_IN_DATE' },
    { headerName: 'Godown Name', width: 100, field: 'godowN_NAME' },
    { headerName: 'Compartment Name', width: 150, field: 'compartmenT_NAME' },
    { headerName: 'Stack Name', width: 100, field: 'stacK_NAME' },
    { headerName: 'Bags', width: 100, field: 'no_of_bags' },
    { headerName: "Weight(MT's)", width: 100, field: 'weight' },
  ];

  StockEntryForm: FormGroup;
  isSubmit: boolean = false;
  showloader: boolean = true;
  defaultColDef: any = [];
  gridColumnApi: any = [];
  gridApi: any = [];
  frameworkComponents: any;
  public components;
  NgbDateStruct: any;
  DeposiList: any = [];
  StocksList: any = [];
  BookingList: any = [];
  CommoList: any = [];
  DodownsList: any = [];
  CompartsList: any = [];
  StacksList: any = [];
  StackTypeList: any = [];
  cy:boolean=false;

  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('editModal') public editModal: ModalDirective;

  constructor(private service: CommonServices,
    private router: Router,
    private datef: CustomDateParserFormatter,
    private EncrDecr: EncrDecrServiceService,
    private formBuilder: FormBuilder) {
    this.frameworkComponents = {
      buttonRenderer: DynamicbuttonRendererComponent,
    }

    this.defaultColDef = {
      unSortIcon: true,
      editable: false,
      sortable: true,
      //flex: 1,
      wrapText: true,
      autoHeight: true,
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

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };
  }

  ngOnInit(): void {
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.StockEntryForm = this.formBuilder.group({
      DepositorName: [null, Validators.required],
      ReservationID: [null, Validators.required],
      commoditygroup: [null, Validators.required],
      CommodityName: [null, Validators.required],
      Variety: [null, Validators.required],
      Grade: [null, Validators.required],
      GodownName: [null, Validators.required],
      CompartmentName: [null, Validators.required],
      StackName: [null, Validators.required],
      StackType: [null, Validators.required],
      StackInDate: ['', Validators.required],
      StackWeight:['', Validators.required],
      CropYear:[null, Validators.required],
      NoOfBags: ['', Validators.required],
      BagWeight: ['', Validators.required],
      GunnyBagWeight: [''],
      MarketValue: ['', Validators.required]
    });
    this.LoadDepositors();
    this.LoadStackTypes();
    this.LoadGodowns();
    this.GetCropYearlist();
    this.showloader = false;
  }

  get stock() { return this.StockEntryForm.controls; }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.StocksList);
    this.LoadStocksData();
  }

  AddStockEntry() {
    this.StockEntryForm.reset();
    this.isSubmit = false;
    this.cy=false;
    this.editModal.show();
  }
  NoOfBagsChange()
  {
    if(!this.stock.StackWeight.value)
    {
       this.stock.NoOfBags.setValue('');
      Swal.fire('warning','Please Enter Stack Weight', 'warning');return;
    }
    else{
      this.stock.BagWeight.setValue((((Number(this.stock.StackWeight.value)) * 1000) / this.stock.NoOfBags.value).toFixed(3));
    }
  }
  StackWeightChange()
  {
    this.stock.NoOfBags.setValue('');
    this.stock.BagWeight.setValue('');
  }

  SaveStockDetails() {
    this.isSubmit = true;
    // stop here if form is invalid
    if (this.StockEntryForm.invalid) {
      return false;
    }

    // if(this.stock.ReservationID.value.split(':')[1] == 'AGRO')
    // {
    //  if(!this.stock.CropYear.value) 
    //  {
    //   Swal.fire('warning','Please Select Crop Year', 'warning');return;
    //  }
    // }

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.workLocationCode;
    req.INPUT_03 = this.stock.ReservationID.value.split(':')[0];
    req.INPUT_04 = this.stock.CommodityName.value;
    req.INPUT_05 = this.stock.GodownName.value;
    req.INPUT_06 = this.stock.CompartmentName.value;
    req.INPUT_07 = this.stock.StackName.value;
    req.INPUT_08 = this.stock.StackType.value;
    req.INPUT_09 = this.stock.NoOfBags.value;
    req.INPUT_11 = "1";
    req.INPUT_12 = this.stock.DepositorName.value.split(':')[0];
    req.INPUT_13 = this.stock.DepositorName.value.split(':')[1];
    req.INPUT_19 = this.stock.BagWeight.value;
    req.INPUT_21 = this.stock.MarketValue.value;
    req.INPUT_22 = this.stock.NoOfBags.value;
    req.INPUT_24 = this.datef.format(this.stock.StackInDate.value);
    req.INPUT_25 = this.stock.GunnyBagWeight.value;
    req.INPUT_26 = this.stock.commoditygroup.value;
    req.INPUT_27 = this.stock.Variety.value;
    req.INPUT_28 = this.stock.Grade.value;
    req.INPUT_29 = this.stock.StackWeight.value;
    req.INPUT_30 = this.stock.CropYear.value;

    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = 'WEB';
    this.service.postData(req, "SaveExistingStockDetails").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Stock Deatils Saved Successfully !!!", 'success');
        this.LoadStocksData();
        this.editModal.hide();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => {
        this.showloader = false;
        console.log(error)
      });

  }

  LoadStocksData() {
    this.showloader = true;
    this.StocksList = [];
    var data = { "INPUT_01": this.workLocationCode };
    this.service.postData(data, "GetStocksList").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.StocksList = data.Details;
        this.gridApi.setRowData(this.StocksList);
      }
    },
      error => {
        console.log(error);
        this.showloader = false;
      })
  }
  cropyearlist:any[];
  GetCropYearlist() {


    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = "CROP_YEAR";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.cropyearlist = data.Details;

        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));

  }
  LoadGodowns() {
    this.showloader = true;
    this.DodownsList = [];
    var data = { "INPUT_01": this.workLocationCode };
    this.service.postData(data, "GetGodowns").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.DodownsList = data.Details;
      }
    },
      error => {
        console.log(error);
        this.showloader = false;
      })
  }

  LoadStackTypes() {
    this.showloader = true;
    this.StackTypeList = [];
    this.service.getData("GetStackTypes").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.StackTypeList = data.Details;
      }
    },
      error => console.log(error));
  }

  LoadDepositors() {
    this.showloader = true;
    this.DeposiList = [];
    var data = { "INPUT_01": this.workLocationCode };
    this.service.postData(data, "GetDepositorList").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.DeposiList = data.Details;
      }
    },
      error => {
        console.log(error);
        this.showloader = false;
      })
  }

  LoadBookings() {
    this.BookingList = [];
    this.CommoList = [];
    this.gradelist = [];
    this.comd_vartylist=[];
    this.stock.ReservationID.setValue(null);
    
    this.stock.CropYear.setValue(null);
    this.stock.CommodityName.setValue(null);
    this.stock.commoditygroup.setValue(null);
    this.stock.Variety.setValue(null);
    this.stock.Grade.setValue(null);
    if (this.stock.DepositorName.value) {
      this.showloader = true;
      var data = { "INPUT_01": this.workLocationCode, "INPUT_02": this.stock.DepositorName.value.split(':')[0] };
      this.service.postData(data, "GetBookingList").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.BookingList = data.Details;
        }
      },
        error => {
          console.log(error);
          this.showloader = false;
        })
    }
  }
  CommogList:any[];
  LoadCommodities(val) {
   // this.CommoList = [];
  
  
   this.comd_vartylist=[];
    
    this.stock.CommodityName.setValue(null);
 
    this.stock.Variety.setValue(null);
    this.stock.Grade.setValue(null);

  
    if (this.stock.ReservationID.value) {
      this.showloader = true;
      var data = { "INPUT_01": this.stock.ReservationID.value.split(':')[0] };
      this.service.postData(data, "GetCommodityList").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
         
          if(val=="COMMODITY_GROUP")
          {
           // this.stock.CommodityName.setValue(null);
           this.CommogList = data.Details;

           if(this.stock.ReservationID.value.split(':')[1] == "NON-AGRO")
           {
            this.stock.CropYear.setValue("10");
           }
           else{
            this.stock.CropYear.setValue(null);
           }
          }
          else{
            this.CommoList = data.Details;
          }
        }
      },
        error => {
          console.log(error);
          this.showloader = false;
        })
    }
  }

  LoadCompartments() {
    this.CompartsList = [];
    this.StacksList = [];
    this.stock.CompartmentName.setValue(null);
    this.stock.StackName.setValue(null);
    if (this.stock.GodownName.value) {
      this.showloader = true;
      var data = { "INPUT_01": this.workLocationCode, "INPUT_02": this.stock.GodownName.value };
      this.service.postData(data, "GetCompartments").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.CompartsList = data.Details;
        }
      },
        error => {
          console.log(error);
          this.showloader = false;
        })
    }
  }

  LoadStacks() {
    this.StacksList = [];
    this.stock.StackName.setValue(null);
    if (this.stock.CompartmentName.value) {
      this.showloader = true;
      var data = { "INPUT_01": this.workLocationCode, "INPUT_02": this.stock.GodownName.value, "INPUT_03": this.stock.CompartmentName.value };
      this.service.postData(data, "GetStacks").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.StacksList = data.Details;
        }
      },
        error => {
          console.log(error);
          this.showloader = false;
        })
    }
  }


  
  loadvarieties(val) {

    const req = new InputRequest();

    if (val == "VARIETY") {

      this.stock.Grade.setValue(null);
      this.comd_vartylist =[];
      if (this.stock.CommodityName.value && this.stock.commoditygroup.value) {

        req.INPUT_01 = this.stock.commoditygroup.value;
        req.INPUT_02 = this.stock.CommodityName.value;
        req.INPUT_04 = val;
      
      }
    }
    else {
      
      if (this.stock.CommodityName.value && this.stock.commoditygroup.value)  {
        this.gradelist = [];
        req.INPUT_01 = this.stock.commoditygroup.value;
        req.INPUT_02 =this.stock.CommodityName.value;
        req.INPUT_03 = this.stock.Variety.value;
        req.INPUT_04 = val;
      }
    }
    this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (val == "VARIETY")
          this.comd_vartylist = data.Details;
        else {
          this.gradelist = data.Details;

        }

      }
      else { 
        console.log(data.StatusMessage);
        this.showloader = false;
      }

    },

      error => console.log(error));


  }
  gradelist: any[];
  comd_vartylist: any[];

  loadgrades(val) {

    this.gradelist = [];
    this.stock.Grade.setValue(null);
    if (this.stock.Variety.value) {
      this.showloader = true;
      this.loadvarieties(val)
    }
  }


}
