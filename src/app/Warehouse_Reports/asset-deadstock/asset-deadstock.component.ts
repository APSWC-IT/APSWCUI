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
import { HttpEventType } from '@angular/common/http';
import { DomSanitizer } from '@angular/platform-browser';

@Component({
  selector: 'app-asset-deadstock',
  templateUrl: './asset-deadstock.component.html',
  styleUrls: ['./asset-deadstock.component.css']
})
export class AssetDeadstockComponent implements OnInit {

 
  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");  
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserSectionID: string = sessionStorage.getItem("logUserSectionID");
  
  

  NgbDateStruct: any;
  gridApi: any;
  gridApi1: any;
  gridColumnApi: any;
  gridColumnApi1: any;
  frameworkComponents: any;
  public components;
  public components1;
  public defaultColDef;
  public defaultColDef1;
  public icons;
  AssetDetails: any[];
  AssetDetails1: any[];
  showloader: boolean = false;
  AssetForm: FormGroup;
  AsstForwordForm:FormGroup;
  DepForm:FormGroup;
  isSubmit: boolean = false;
  istable: boolean = false;
  isdiv: boolean = false;
  isAprvbtn:boolean=false;
  ro:boolean=true;
  farmerlist: any[];
  cmdtylist: any[];
  mothlist: any[];
  yearlist: any[];
  WHTypelist: any[];
  whlist: any[];
  pdfbtn: boolean = false;
  Remarks:any;

  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('AssetModal') public AssetModal: ModalDirective;  
  @ViewChild('editModal') public editModal: ModalDirective;

  get asset() { return this.AssetForm.controls } 
  get assetF() { return this.AsstForwordForm.controls }
  
 
  get qualty() { return this.DepForm.controls; }
  get s() { return this.qualty.stackings as FormArray; }
  
  columnDefs1 = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false ,pinned:'left'},
    { headerName: 'Article Name', width: 120, field: 'iteM_NAME', pinned:'left' },
    { headerName: 'RM Status', width: 100, field: 'rM_STATUS' },
    { headerName: 'GM Stasus', width: 100, field: 'gM_STATUS' },
    
 
    
    {
      headerName: 'Opening Balance', width: 220,
      children: [
        { headerName: 'Serviceable', field: 'oB_SERVICEABLE', width: 100 },
        { headerName: 'Unserviceable', field: 'oB_UNSERVICEABLE', width: 120 },
      ]
    },
    {
      headerName: 'Receipts', width: 220,
      children: [
        { headerName: 'Serviceable', field: 'receipT_SERVICEABLE', width: 100 },
        { headerName: 'Unserviceable', field: 'receipT_UNSERVICEABLE', width: 120 },
      ]
    },
    {
      headerName: 'Issues', width: 220,
      children: [
        { headerName: 'Serviceable', field: 'issuE_SERVICEABLE', width: 100 },
        { headerName: 'Unserviceable', field: 'issuE_UNSERVICEABLE', width: 120 },
      ]
    },
    {
      headerName: 'Closing Balance', width: 220,
      children: [
        { headerName: 'Serviceable', field: 'boH_SERVICEABLE', width: 100 },
        { headerName: 'Unserviceable', field: 'boH_UNSERVICEABLE', width: 120 },
      ]
    },
    { headerName: 'Remarks', width: 150, field: 'remarks' },
    

  ];

  LoadAssetNorm()
    {
      this.pdfbtn=false;
      this.DepForm.reset();
      this.s.reset();
      this.s.clear();
      this.Categorylist();
    }

  CategoryList: any[];
  Categorylist() {
    this.showloader = true;
    this.CategoryList = [];
    const req = new InputRequest();  
    req.INPUT_01 = "CAT_LIST";
    this.service.postData(req, "GetDeadStockDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.CategoryList = data.Details;
        this.CategoryList = this.CategoryList.filter(doc => doc.iS_ACTIVE == '1');
        this.showloader = false;
      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));

  }

  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    
    private sanitizer: DomSanitizer,
    private EncrDecr: EncrDecrServiceService,
    private datef: CustomDateParserFormatter, 
    ) 
   {
    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
    }

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };
    this.components1 = {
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
    this.defaultColDef1 = {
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
  }
  
  ngOnInit(): void  {
   // let now: Date = new Date();
    //this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
    this.Categorylist();
    this.AssetForm = this.formBuilder.group({    
      //year: [null, Validators.required], 
      //month: [null, Validators.required],
      year: [null], 
      month: [null],
      ROff: [null],
      SectionName: [null],
      Whname:[null], 
      WHtype:[null], 
      astype:[null], 
    });  

    this.AsstForwordForm = this.formBuilder.group({ 
    srWorkLocType:  [null, Validators.required],
    srSectionName: [null, Validators.required],
    srDesigName:  [null, Validators.required],
    srOffName:  [null, Validators.required],
    }); 

    this.DepForm = this.formBuilder.group({
      astype: [null, Validators.required],
      month: [null, Validators.required],
      year: [null, Validators.required],
      ROff: [null],
      Whname:[null], 
      WHtype:[null], 
      stackings: new FormArray([
        this.formBuilder.group({
          ItemName: [null, Validators.required],
          ItemID: [null, Validators.required],
          OBS: [null, Validators.required],
          OBUS: [null, Validators.required],
          RES: [null, Validators.required],

          REUS: [null, Validators.required],
          ISS: [null, Validators.required],
          ISUS: [null, Validators.required], 
          CBS: [null, Validators.required],
          CBUS:[null, Validators.required],
          
          remarks:[null],

          
        })
      ])
    });

   
    this.LoadMonths();  
    this.LoadYears();
    this.LoadLocationTypes() ;

    if (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38' || this.logUserrole == '33') {
      this.isdiv = true;
      this.istable = false;
      this.LoadWhDetails('WHTYPE');
     
    }
    else {
      this.isdiv = false;
      
    }

    

  }
  

  LoadWhDetails(val) {  
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val; 
    if(this.tag == 'asset')
    {
      req.INPUT_08 = this.asset.WHtype.value;
    }
    else{
      req.INPUT_08 = this.qualty.WHtype.value;
    }

   
    this.service.postData(req, "GetWHDetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if (val == "WHTYPE")
        {
          this.WHTypelist = data.Details; 
          
        }
        else
          this.whlist = data.Details;
      }  
    },
      error => console.log(error));  
  }
  
tag:any;
  LoadWarehouses(val,tag) {
    this.tag=tag;
    this.qualty.Whname.setValue(null);
    this.asset.Whname.setValue(null);
    this.istable = false;
    if(this.asset.WHtype.value=='Region' || this.qualty.WHtype.value=='Region')
    {
      this.LoadRegion();
    }
    else if(this.asset.WHtype.value=='H0001' || this.qualty.WHtype.value=='H0001'){
this.LoadSections();
    }
    else{
      this.LoadWhDetails(val);
    }
  
  }
    BindData(params) {
      this.gridApi = params.api;
      this.gridColumnApi = params.columnApi;      
      params.api.setRowData(this.AssetDetails);  
    }

    BindData1(params) {
      this.gridApi1 = params.api;
      this.gridColumnApi1 = params.columnApi1;      
      params.api.setRowData(this.AssetDetails1);  
    }
  
    LoadDetails() {
      this.isAprvbtn=true;
      //*ngIf="isAprvbtn"

      this.istable = true;
      this.showloader = true;
      this.AssetDetails = [];
      const req = new InputRequest(); 
          
      req.INPUT_01 = ( this.logUserrole == '33' || this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38') ? this.asset.Whname.value : this.workLocationCode;
      req.INPUT_02 = this.asset.month.value; 
      req.INPUT_03 = this.asset.year.value; 
      req.DIRECTION_ID="37";
      req.TYPEID="PM_BILLS_GET";
  
      this.service.postData(req, "SFSP37").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.pdfbtn = true;
          this.AssetDetails = data.Details;
          this.gridApi.setRowData(this.AssetDetails);
          this.isAprvbtn=true; 
        }
        else {
          this.pdfbtn = false;          
          this.gridApi.setRowData([]);
          this.isAprvbtn=false;
        }  
      },
        error => console.log(error));   
    }
    
    LoadDetails1() {
      debugger
      if(!this.asset.astype.value)
      {
        Swal.fire("info", "please select asset type", "info");return false;
      }
      if(!this.asset.year.value)
      {
        Swal.fire("info", "Please select month", "info");return false;
      }

      if(!this.asset.month.value)
      {
        Swal.fire("info", "Please select year", "info");return false;
      }
      this.isAprvbtn=true;
      //*ngIf="isAprvbtn"
      this.istable = true;
      this.showloader = true;
      this.AssetDetails1 = [];
      const req = new InputRequest(); 
      
      req.INPUT_01 = this.asset.astype.value;
      req.INPUT_02 = this.asset.month.value;
      req.INPUT_03 = this.asset.year.value;
      if( this.logUserrole == '33' || this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')
      {
if(this.asset.WHtype.value == "H0001")
{
  req.INPUT_04 =     this.asset.SectionName.value//"H0001"  
}
else if(this.asset.WHtype.value == "Region")
{
  req.INPUT_04 =  this.asset.ROff.value;
}
else{
  req.INPUT_04 =   this.asset.Whname.value
}
      }
      else{
        if(this.workLocationCode == "H0001")
        {
          req.INPUT_04 = this.logUserSectionID;
        }
        else
        {
          req.INPUT_04 =  this.workLocationCode;
        }
      }
      
      req.DIRECTION_ID="46";
      req.TYPEID="GET_DETAILS";
  
      this.service.postData(req, "AssetReg46").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.Approvee= true;
          this.pdfbtn = true;
          this.AssetDetails1 = data.Details;
          this.gridApi1.setRowData(this.AssetDetails1);
          this.isAprvbtn=true; 
         
            if((sessionStorage.getItem('logUserrole') ==  "33" || sessionStorage.getItem('logUserrole') ==  "2") || (sessionStorage.getItem("logUserworkLocationtype") == "Head Office" && sessionStorage.getItem("logUserSectionID") == '5'))
           {
            this.textBox=true;
           }
           else{
            this.textBox=false;
           }
            
        
           
        }
        else {
          this.pdfbtn = false;          
          this.gridApi1.setRowData([]);
          this.isAprvbtn=false;
        }  
      },
        error => console.log(error));   
    }
  
    BulkAddClick()
    {
      debugger
      if(this.ExistingDetails.length > 0)
      {
        this.s.clear();
      for (let i = 0; i < this.ExistingDetails.length; i++) {
        this.s.push(this.formBuilder.group({
         
          ItemName: [null, Validators.required],
          ItemID: [null, Validators.required],
          OBS: [null, Validators.required],
          OBUS: [null, Validators.required],
          RES: [null, Validators.required],

          REUS: [null, Validators.required],
          ISS: [null, Validators.required],
          ISUS: [null, Validators.required], 
          CBS: [null, Validators.required],
          CBUS:[null, Validators.required],
          
          remarks:[null],
    
        }));
        this.s.controls[i].patchValue({
          
          ItemName: this.ExistingDetails[i].msC_NAME,
          ItemID: this.ExistingDetails[i].msC_ID,
          OBS: this.ExistingDetails[i].oB_SERVICEABLE,
          OBUS: this.ExistingDetails[i].oB_UNSERVICEABLE,
          RES: this.ExistingDetails[i].receipT_SERVICEABLE,
          REUS: this.ExistingDetails[i].receipT_UNSERVICEABLE,
          ISS: this.ExistingDetails[i].issuE_SERVICEABLE,
          ISUS: this.ExistingDetails[i].issuE_UNSERVICEABLE,
          CBS: this.ExistingDetails[i].boH_SERVICEABLE,
          CBUS: this.ExistingDetails[i].boH_UNSERVICEABLE,
          remarks: this.ExistingDetails[i].remarks,
        });
      }

      }
      else if(this.AssetTypeDetails.length > 0)
        {
          this.s.clear();
          for (let i = 0; i < this.AssetTypeDetails.length; i++) {
            this.s.push(this.formBuilder.group({
         
            ItemName: [null, Validators.required],
            ItemID: [null, Validators.required],
            OBS: [null, Validators.required],
            OBUS: [null, Validators.required],
            RES: [null, Validators.required],

            REUS: [null, Validators.required],
            ISS: [null, Validators.required],
            ISUS: [null, Validators.required], 
            CBS: [null, Validators.required],
            CBUS:[null, Validators.required],
          
            remarks:[null],
    
          }));
          this.s.controls[i].patchValue({
          
            ItemName: this.AssetTypeDetails[i].iteM_NAME,
            ItemID: this.AssetTypeDetails[i].iteM_ID,
          
          });
        }
      }
    
      
    }


    ExportToExcel() {
      this.gridApi.exportDataAsCsv();
      
      this.gridApi1.exportDataAsCsv();
      //this.gridApi.exportDataAsExcel();
    }  

    ExportToExcel1() {
      this.gridApi1.exportDataAsCsv();
      //this.gridApi.exportDataAsExcel();
    }  
  
    LoadMonths() {  
      this.showloader = true;
      const req = new InputRequest();  
      req.INPUT_01 = 'Months';
      //req.INPUT_02 = this.workLocationCode;  
      this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.mothlist = data.Details;  
        }  
      },
        error => console.log(error));  
    }    
    
    
    AssetTypeDetails: any[];
    GetAssetTypeDetails() {
      debugger
      this.istable = true;
      this.showloader = true;
      this.AssetTypeDetails = [];
      const req = new InputRequest(); 
      req.INPUT_01 = this.qualty.astype.value;
      req.DIRECTION_ID="46";
      req.TYPEID="GET_MASTER";
      this.service.postData(req, "AssetReg46").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.pdfbtn = true;
          this.AssetTypeDetails = data.Details;
          this.isAprvbtn=true; 
          this.BulkAddClick();
        }
      },
        error => console.log(error));   
      //  this.BulkAddClick();
    }
    GetAssetDetails() {  
      
      this.isSubmit = true;    
      
      if (this.AssetForm.invalid) {
        return false;
      } 
      //this.LoadDetails(); 
      this.LoadDetails1();
    } 
    Downloadpdf() {  
      this.AssetDetails = [];
      const req = new InputRequest(); 
     
      req.INPUT_01 = this.asset.astype.value;
      req.INPUT_02 = this.asset.month.value;
      req.INPUT_03 = this.asset.year.value;
      if( this.logUserrole == '33' || this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')
      {
if(this.asset.WHtype.value == "H0001")
{
  req.INPUT_04 = "H0001"
}
else if(this.asset.WHtype.value == "Region")
{
  req.INPUT_04 =  this.asset.ROff.value
}
else{
  req.INPUT_04 =   this.asset.Whname.value
}
      }
      else{
        if(this.workLocationCode == "H0001")
        {
          req.INPUT_04 = this.logUserSectionID;
        }
        else
        {
          req.INPUT_04 =  this.workLocationCode;
        }
      }
      
      req.DIRECTION_ID="46";
      req.TYPEID="GET_DETAILS";
      this.service.postData(req, "APSWCMapsServiceConsume").subscribe(data => {
        this.showloader = false;
        if (data.Status == "Success") {
          var b = this.service.s_sd(data.CertIssuerData.Base64pdf, 'application/pdf');
          var l = document.createElement('a');
          l.href = window.URL.createObjectURL(b);
          l.download = "DeadStockReg_"+sessionStorage.getItem("logUserworkLocationName")+".pdf";
          document.body.appendChild(l);
          l.click();
          document.body.removeChild(l);
        }
        else 
          Swal.fire('warning', data.Reason, 'warning');  
      },
        error => console.log(error)); 
        
    }




    
  worklocations: any;
  LoadLocationTypes() {
    this.service.getData("GetWorkLocations").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.worklocations = data.Details;
      }
    },
      error => console.log(error));
  }

  
  
  AssetModalClose()
  {
    this.AssetModal.hide();
  }
  RMFATAG:any;
  Approve()
  {
    debugger;
    const req = new InputRequest();
      req.TYPEID="202";
      req.DIRECTION_ID="46";

      this.RMFATAG="";
      if (sessionStorage.getItem("logUserworkLocationtype") == "Regional") 
     {
       if(sessionStorage.getItem('logUserrole') !=  "33" && sessionStorage.getItem('logUserrole') !=  "2")
       {
         Swal.fire('warning', 'You Does not have permission to Approve/Reject', 'warning'); return;
       }
       if(this.AssetDetails1[0].rM_STATUS != 'PENDING')
       {
         Swal.fire('warning', 'Regional manager Approve/Reject status was already updated', 'warning'); return;
       }
       this.RMFATAG="RM";
       
     }
     else if(sessionStorage.getItem("logUserworkLocationtype") == "Head Office" && sessionStorage.getItem("logUserSectionID") == '5')
     {
       if(this.AssetDetails1[0].rM_STATUS == 'PENDING')
       {
         Swal.fire('warning', 'RM Approve/Reject Status is Pending', 'warning'); return;
       }
       if(this.AssetDetails1[0].gM_STATUS != 'PENDING')
       {
         Swal.fire('warning', 'Regional manager Approve/Reject status was already updated', 'warning'); return;
       }
       this.RMFATAG="MQ";
     }
     else{
       Swal.fire('warning', 'You Does not have permission to Approve/Reject', 'warning'); return;
     }
     if(this.radname == '2')
     {
      if(this.Remarks)
      {
        Swal.fire('warning', 'Please enter Remarks', 'warning'); return;
      }

     } 
        req.INPUT_01=this.logUserName;
        req.INPUT_02=this.radname;
        if(sessionStorage.getItem("isWHManager") == "1")
        {
          req.INPUT_03= this.workLocationCode;
        }
        else if(this.asset.WHtype.value == 'H0001'){
          req.INPUT_03=this.asset.SectionName.value;
         
        }
        else if(this.asset.WHtype.value == 'Region'){
          req.INPUT_03=this.asset.ROff.value;
         
        }
        else{
          if(this.asset.WHtype.value != 'Region' && this.asset.WHtype.value != 'H0001')
          {
            req.INPUT_03=this.asset.Whname.value;
          } 
          else{
            req.INPUT_03=null;
          }
        }
       
       
     
        req.INPUT_04=this.AssetDetails1[0].msC_SEQ_ID;
        req.INPUT_05=this.RMFATAG
          req.INPUT_06=this.Remarks;
          req.INPUT_07=this.AssetDetails1[0].rM_STATUS;
          req.INPUT_08=this.AssetDetails1[0].gM_STATUS;
          
      
      this.service.postData(req, "AssetReg46").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          let result = data.Details[0];
          if (result.rtN_ID === 1) {
   
            Swal.fire('success', "Submitted Successfully", 'success');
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

  Worklocttype: string = sessionStorage.getItem("logUserworkLocationtype");
  radname = "1";
  
  textBox: boolean = false;
  Approvee: boolean = false;
  reqapp(val) {
    if (val == '1') {
      this.radname = "1";
      
      
    }
    if (val == '2') {
      this.radname = "2";
     
    }
  }

    LoadYears() {  
      this.showloader = true;
      const req = new InputRequest();  
      req.INPUT_01 = 'Years';
     
  
      this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.yearlist = data.Details;  
        }  
      },
        error => console.log(error)); 
    }
    
  ExistingDetails: any[];
    GetExistingData()
    {
      if(!this.qualty.astype.value)
      {
       // Swal.fire("info", "please select asset type", "info");
        return false;
      }
      if(!this.qualty.month.value)
      {
      //  Swal.fire("info", "Please select month", "info");
        return false;
      }

      if(!this.qualty.year.value)
      {
       // Swal.fire("info", "Please select year", "info");
        return false;
      }
      this.isAprvbtn=true;
      //*ngIf="isAprvbtn"
      this.istable = true;
      this.showloader = true;
      this.ExistingDetails = [];
      const req = new InputRequest(); 
//       if( this.logUserrole == '33' || this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9' || this.logUserrole == '38')
//       {
// if(this.qualty.WHtype.value == "H0001")
// {
//   req.INPUT_01 = "H0001"
// }
// else if(this.asset.WHtype.value == "Region")
// {
//   req.INPUT_01 =  this.qualty.ROff.value
// }
// else{
//   req.INPUT_01 =   this.qualty.Whname.value
// }
//       }
//       else{
//       }
        req.INPUT_01 =  this.workLocationCode;
      
    
      req.INPUT_02 = this.qualty.astype.value;
      req.INPUT_03 = this.qualty.month.value;
      req.INPUT_04 = this.qualty.year.value;
      req.DIRECTION_ID="46";
      req.TYPEID="GET_MSC";
  
      this.service.postData(req, "AssetReg46").subscribe(data => {
        this.showloader = false;
        if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
          this.Approvee= true;
          this.pdfbtn = true;
          this.ExistingDetails = data.Details;
          this.isAprvbtn=true; 
          this.BulkAddClick();
         
        }
        else {
          this.pdfbtn = false;          
          this.isAprvbtn=false;
          this.GetAssetTypeDetails();
        
        }  
      },
        error => console.log(error));  

       
       
    }
    SaveAssetDeadStock(){
      this.isSubmit = true;
      if(!this.qualty.astype.value)
      {
        Swal.fire("info", "please select asset type", "info");return false;
      }
      if(!this.qualty.year.value)
      {
        Swal.fire("info", "Please select month", "info");return false;
      }

      if(!this.qualty.month.value)
      {
        Swal.fire("info", "Please select year", "info");return false;
      }

      
      let MscIdlist: string[] = [];
      let OBSlist: string[] = [];
      let OBUSlist: string[] = [];
      let RESlist: string[] = [];
      let REUSlist: string[] = [];
      let ISSlist: string[] = [];
      let ISUSlist: string[] = [];
      let CBSlist: string[] = [];
      let CBUSlist: string[] = [];
      let Remarkslist: string[] = [];
      if (this.DepForm.invalid) {
       return false; 
      } 
   this.showloader=true;
      for (let i = 0; i < this.s.length; i++) {

      //   if((this.s.value[i].OBS == null || this.s.value[i].OBS == '') )
      // {
        
      //   Swal.fire("info", "Please enter Opening Balance Servicable for "+this.s.value[i].ItemName, "info");return false;
        
      // }
      // if((this.s.value[i].OBUS == null || this.s.value[i].OBUS == ""))
      // {
      //   Swal.fire("info", "Please enter Opening Balance UnServicable for "+this.s.value[i].ItemName, "info");return false;
      // }
      // if((this.s.value[i].RES == null || this.s.value[i].RES == '') && Number(this.s.value[i].RES ) != 0)
      // {
      //   Swal.fire("info", "Please enter Receipt Servicable for "+this.s.value[i].ItemName, "info");return false;
      // }
      // if((this.s.value[i].REUS == null || this.s.value[i].REUS == '') && Number(this.s.value[i].REUS ) != 0)
      // {
      //   Swal.fire("info", "Please enter Receipt UnServicable for "+this.s.value[i].ItemName, "info");return false;
      // }
      // if((this.s.value[i].ISS == null || this.s.value[i].ISS == '') && Number(this.s.value[i].ISS ) != 0)
      // {
      //   Swal.fire("info", "Please enter Issue Servicable for "+this.s.value[i].ItemName, "info");return false;
      // }
      // if((this.s.value[i].ISUS == null || this.s.value[i].ISUS == '') && Number(this.s.value[i].ISUS ) != 0)
      // {
      //   Swal.fire("info", "Please enter Issue UnServicable for "+this.s.value[i].ItemName, "info");return false;
      // }
      // if((this.s.value[i].CBS == null || this.s.value[i].CBS == '') && Number(this.s.value[i].CBS ) != 0)
      // {
      //   Swal.fire("info", "Please enter closing Balance Servicable for "+this.s.value[i].ItemName, "info");return false;
      // }
      // if((this.s.value[i].CBUS == null || this.s.value[i].CBUS == '') && Number(this.s.value[i].CBUS ) != 0)
      // {
      //   Swal.fire("info", "Please enter Closing Balance UnServicable for "+this.s.value[i].ItemName, "info");return false;
      // }
      // if(this.s.value[i].remarks == null || this.s.value[i].remarks == '')
      // {
      //   Swal.fire("info", "Please enter remarks for "+this.s.value[i].ItemName, "info");return false;
      // }
      

        MscIdlist.push(this.s.value[i].ItemID);
        OBSlist.push(this.s.value[i].OBS);
        OBUSlist.push(this.s.value[i].OBUS); 
        RESlist.push(this.s.value[i].RES);
        REUSlist.push(this.s.value[i].REUS); 
        ISSlist.push(this.s.value[i].ISS);
        ISUSlist.push(this.s.value[i].ISUS); 
        CBSlist.push(this.s.value[i].CBS); 
        CBUSlist.push(this.s.value[i].CBUS);
        Remarkslist.push(this.s.value[i].remarks); 
      }
     
      

      //WHtype: [null, Validators.required],
      //month: [null, Validators.required],
      //year: [null, Validators.required],

      const req = new InputRequest();
      req.TYPEID="201";
      req.DIRECTION_ID="46";
      req.INPUT_01=MscIdlist.join(',');
      //req.INPUT_01=this.qualty.WHtype.value;
      req.INPUT_02=OBSlist.join(',');
      req.INPUT_02=OBSlist.join(',');
      req.INPUT_03=OBUSlist.join(',');
      req.INPUT_04=RESlist.join(',');
      req.INPUT_05=REUSlist.join(',');
      req.INPUT_06=ISSlist.join(',');
      req.INPUT_07=ISUSlist.join(',');
      req.INPUT_08=CBSlist.join(',');
      req.INPUT_09=CBUSlist.join(',');
      req.INPUT_10=Remarkslist.join(',');
      req.INPUT_12=this.qualty.year.value;
      req.INPUT_11=this.qualty.month.value;

      if(this.workLocationCode == 'H0001')
      {
        req.INPUT_13=sessionStorage.getItem("logUserSectionID");
      }
      else{ req.INPUT_13=  this.workLocationCode;}
     
      req.INPUT_14=this.qualty.astype.value;

      if(this.workLocationCode.includes('H000') || this.workLocationCode.includes('R000'))
      {
        req.INPUT_15='1';
      }
      else{
        req.INPUT_15='0';
      }
    
      

      this.service.postData(req, "AssetReg46").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          let result = data.Details[0];
          if (result.rtN_ID === 1) {
   
            Swal.fire('success', "Records Inserted Successfully", 'success');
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
    ChangeEvent()
    {
      this.s.reset();
      this.s.clear();

    }
    

    reloadCurrentRoute() {
      let currentUrl = this.router.url;
      this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
        this.router.navigate([currentUrl]);
      });
    }


    
  seldocpath: any;
  seldoctype: any;
  seldoccat: any;
  preview: any;

  messageA: any;
  UploadDocTypeA: any;
  seldocpathA: any;
  seldoctypeA: any;
  UploadDocPathA: any;
  message:any;
  UploadDocType:any;
  UploadDocPath:any;
  progressA:any;
  progress:any;
 
  
  
downloadPdf(base64String, fileName) {

  const source = base64String; 
  const link = document.createElement("a");
  link.href = source;
  link.download = `${fileName}.pdf`
  link.click();
}



WH_R_Offices:any[];

LoadRegion() {
  this.service.getData("GetWH_Regionalofficers").subscribe(data => {
    if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
      this.WH_R_Offices = data.Details;
    } else
      Swal.fire('warning', data.StatusMessage, 'warning');



  },
    error => console.log(error));


}


sections: [];
LoadSections() {
  const req = new InputRequest();
  req.INPUT_01="Head Office";
  this.service.postData(req, "Getregionsections").subscribe(data => {

    if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
      this.sections = data.Details;

    }

  },
    error => console.log(error));
}
}
