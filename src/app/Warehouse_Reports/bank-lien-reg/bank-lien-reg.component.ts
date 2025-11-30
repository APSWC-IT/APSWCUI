

import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { ModalDirective } from 'ngx-bootstrap/modal';


@Component({
  selector: 'app-bank-lien-reg',
  templateUrl: './bank-lien-reg.component.html',
  styleUrls: ['./bank-lien-reg.component.css']
})
export class BankLienRegComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");

  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any;
  public components;
  public defaultColDef;
  public icons;
  StockDetails:any[];
  showloader: boolean = true;
  pdfbtn:boolean=false;

  
  WHTypelist:any[];
  whlist:any[];
  NgbDateStruct:any;
  isdiv: boolean = false;  
  DepositorForm: FormGroup;
  AddForm:FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;

  @ViewChild('agGrid') agGrid: AgGridAngular;
  

  @ViewChild('AddModal') public AddModal:   ModalDirective;
  ;

  columnDefs = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer',floatingFilter: false },
    { headerName: 'Type Of Depositor', width: 100, field: 'registratioN_TYPE'},
    { headerName: 'Depositor', width: 120, field: 'registratioN_ID'},      
    { headerName: 'Commodity', width: 120, field: 'commoditY_CODE'},
    { headerName: 'Quantity(in MTs)', width: 100, field: 'quantity'},
    { headerName: 'WHR No./ENWR No', width: 100, field: 'whR_NUMBER'},   
    { headerName: 'Date Of Deposit', width: 100, field: 'datE_OF_DEPOSIT'},   
    { headerName: 'Value Of WHR No./ENWR No', width: 100, field: 'valuE_OF_WHR'},
    { headerName: 'Bank Name/Branch', width: 100, field: 'banK_NAME'},
    { headerName: 'Bank Loan availed by Depositor(Rs)', width: 100, field: 'banK_LOAN_AMOUNT'},
    { headerName: 'Date Of Sanction of Loan', width: 80, field: 'loaN_SANCTION_DATE'},   
    { headerName: 'Date Of No due Certificate issued by bank', width: 80, field: 'duE_DATE'},   
    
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
  }

  ngOnInit(): void {

     
    let now: Date = new Date();
    this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }

    this.DepositorForm = this.formBuilder.group({      
      WHtype:[null],
      Whname:[null],
      FromDate: [],
      ToDate: []

    });

    
    this.AddForm = this.formBuilder.group({      
      TODepositor:[null, Validators.required],
      Farmer:[null, Validators.required],
      Commodity:[null, Validators.required],
      Quantity:[null, Validators.required],
      Ddate:[null, Validators.required],
      VWHR:[null, Validators.required],
      WHR:[null, Validators.required],
      Bank:[null, Validators.required],
      Amount:[null, Validators.required],
      Sdate:[null, Validators.required],
      DueDate:[null, Validators.required],
    });

    
    if (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')
    {
      this.isdiv=true;
      this.istable=false;
      this.LoadWhDetails('WHTYPE');
      
    }
    else{
      this.istable=true;
      this.isdiv=false;
      this.LoadDetails();

    }
    this.LoadFarmers('Farmers');
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadDetails();
    params.api.setRowData(this.StockDetails);
    
  }

  LoadWhDetails(val) {

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_08 = this.qualty.WHtype.value;
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if(val=="WHTYPE")
        this.WHTypelist = data.Details;
        else
        this.whlist = data.Details;
      }

    },
      error => console.log(error));
    

  }

  farmerlist:any[];
  LoadFarmers(val) {
    this.istable=false;
    this.farmerlist=[];
    

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 = (this.logUserAdmin == "1" || this.logUserrole == '2' ||  this.logUserrole == "33"  || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')?this.qualty.Whname.value:this.workLocationCode;
    this.service.postData(req, "GetFarmersAndCommodites").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.farmerlist = data.Details;
      }

    },
      error => console.log(error));
    

  }
  LoadWarehouses(val)
  {
    this.qualty.Whname.setValue(null);
    this.qualty.FromDate.setValue(this.datef.format(null));
    this.qualty.ToDate.setValue(this.datef.format(null));
    this.istable=false;
     this.LoadWhDetails(val);
  }

  LoadDetails() {

    this.showloader = true;
    const req = new InputRequest();  

     
    req.INPUT_01= (this.logUserAdmin == "1" || this.logUserrole == '33' || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')?this.qualty.Whname.value:this.workLocationCode;
    req.INPUT_08 = this.qualty.WHtype.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);
    req.TYPEID="BANK_DETAILS";
    req.DIRECTION_ID="47"

    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      this.istable=true;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn=true;

        this.StockDetails = data.Details;        
        this.gridApi.setRowData(this.StockDetails);
       
      }
      else
      {
        this.pdfbtn=false;
        Swal.fire('warning', data.StatusMessage, 'warning');
        this.gridApi.setRowData(this.StockDetails);
        

      }

 


    },
      error => console.log(error));
      

  }

  get qualty() { return this.DepositorForm.controls; }
  get AddLien() { return this.AddForm.controls; }


  GetDetails() {

    this.isSubmit = true;
    this.StockDetails=[];

    // if(this.logUserAdmin=='1' || this.logUserrole == '2')
    // {
    //   if(!this.qualty.WHtype.value)
    //   {
    //     Swal.fire("warning","Select Warehouse Type","warning");
    //     return false;
    //   }
      
    //   if(!this.qualty.Whname.value)
    //   {
    //     Swal.fire("warning","Select Warehouse Name","warning");
    //     return false;
    //   }
    //   if(!this.qualty.ToDate.value)
    //   {
    //     Swal.fire("warning","Please Select To Date","warning");
    //   return false;
    //   }
    //   if (!this.qualty.FromDate.value) {
    //     Swal.fire('warning', "Please Select From Date", 'warning');
    //     return false;
    //   }
     
     
     

    //   if (this.DepositorForm.invalid) {
    //     return false;
    //   }
    //   this.LoadDetails();

    // }
    // else
    // {
    //   if(!this.qualty.ToDate.value)
    //   {
    //     Swal.fire("warning","Please Select To Date","warning");
    //   return false;
    //   }
    //   if (!this.qualty.FromDate.value) {
    //     Swal.fire('warning', "Please Select From Date", 'warning');
    //     return false;
    //   }
     
     
     

    //   if (this.DepositorForm.invalid) {
    //     return false;
    //   }

    //   this.LoadDetails();

    // }


    this.LoadDetails();
    
  }

  
  Downloadpdf()
  {

    this.showloader = true;
    const req = new InputRequest();  
    req.DIRECTION_ID="13";
    req.TYPEID="BANK_REGISTER";
    req.INPUT_02= (this.logUserAdmin=='1' || this.logUserrole == '2')?this.qualty.Whname.value:this.workLocationCode;
    req.INPUT_08 = this.qualty.WHtype.value;
    req.INPUT_09 = this.datef.format(this.qualty.FromDate.value);
    req.INPUT_10 = this.datef.format(this.qualty.ToDate.value);


    this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
      this.showloader = false;
      if (data.Status == "Success") {
        var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
        var l = document.createElement('a');
        l.href = window.URL.createObjectURL(b);
        l.download = "Bank_Loan_Register"+".pdf";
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

  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }

  
  SaveBankLien() {
 
    if (this.AddForm.invalid) {
      return false;
    }
 
    const req = new InputRequest(); 

    req.INPUT_01 = this.workLocationCode;
    req.INPUT_02 = this.AddLien.TODepositor.value;
    req.INPUT_03 = this.AddLien.Farmer.value;


    req.INPUT_04 = this.AddLien.Commodity.value;


    req.INPUT_05 = this.AddLien.Quantity.value;
    

    req.INPUT_06 = this.AddLien.WHR.value;
    req.INPUT_07 = this.datef.format(this.AddLien.Ddate.value);
    req.INPUT_08 = this.AddLien.VWHR.value;
    req.INPUT_09 = this.AddLien.Bank.value;

    req.INPUT_10 = this.AddLien.Amount.value;
    req.INPUT_11 =this.datef.format(this.AddLien.Sdate.value);
    req.INPUT_12 = this.datef.format(this.AddLien.DueDate.value);
   


    req.CALL_SOURCE = "WEB";
    req.TYPEID='103';
    req.DIRECTION_ID="47";
    req.USER_NAME = this.logUserName;
    this.service.postData(req, "LWC47").subscribe(data => {
      this.showloader = false;

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "Air Charging Details Saved Successfully !!!", 'success');

          this.AddModal.hide();
          this.reloadCurrentRoute();
           

        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }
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

  Add()
  {
    this.AddForm.reset();
    this.AddModal.show();
  }

}

