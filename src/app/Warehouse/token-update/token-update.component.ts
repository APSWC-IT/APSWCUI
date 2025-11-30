 


import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { THIS_EXPR } from '@angular/compiler/src/output/output_ast';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';

@Component({
  selector: 'app-token-update',
  templateUrl: './token-update.component.html',
  styleUrls: ['./token-update.component.css']
})
export class TokenUpdateComponent implements OnInit {
  @ViewChild('agGrid') agGrid: AgGridAngular; 
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUsercode: string = sessionStorage.getItem("logUserCode");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  showloader: boolean = false;
  isSubmit: boolean = false;
  deletebtn:boolean =false;
  isdiv:boolean =false;
  DepForm: FormGroup;
  FumForm: FormGroup;
  ConForm:FormGroup;
  public defaultColDef;
  tag:string="Token Variety/Grade Update ";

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
    { headerName: 'Depositor Name', width: 200, field: 'name' }, 
    { headerName: 'Godown', width:100, field: 'godowN_NAME'},
    { headerName: 'Compartment', width:100, field: 'compartmenT_NAME'},
    { headerName: 'Stack', width:100, field: 'stacK_NAME'},
    { headerName: 'Commodity Name', width: 200, field: 'commoditY_NAME' },
    { headerName: 'Variety', width: 200, field: 'varietY_NAME' },
    { headerName: 'Grade', width:200, field: 'gradE_NAME'},
    { headerName: 'Insurance Value', width:200, field: 'insurancE_VALUE'},

    
    { headerName: 'Crop Year', width:200, field: 'croP_YEAR_NAME'},
    { headerName: 'Bags', width:100, field: 'nO_OF_BAGS'},
    { headerName: 'Weight', width:100, field: 'weight'},
    { headerName: 'Consignment Number', width:200, field: 'coN_NO'}, 
    { headerName: 'Consignment Name', width:200, field: 'coN_NAME'},
    { headerName: 'Transaction Date', width:200, field: 'date'},
   

 
  ];


  columnDefs1 = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClicked.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "TokenId", headerTooltip: "Token Id"
    },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
    { headerName: 'Depositor Name', width: 200, field: 'name' }, 
    { headerName: 'Godown', width:100, field: 'godowN_NAME'},
    { headerName: 'Compartment', width:100, field: 'compartmenT_NAME'},
    { headerName: 'Stack', width:100, field: 'stacK_NAME'},
    { headerName: 'Commodity Name', width: 200, field: 'commoditY_NAME' }, 
    { headerName: 'RO Number', width:100, field: 'rO_NUM'}, 
    { headerName: 'Variety', width: 200, field: 'varietY_NAME' },
    { headerName: 'Grade', width:200, field: 'gradE_NAME'},
    { headerName: 'Insurance Value', width:200, field: 'insurancE_VALUE'},
    { headerName: 'Crop Year', width:200, field: 'croP_YEAR_NAME'},
    { headerName: 'Bags', width:100, field: 'nO_OF_BAGS'},
    { headerName: 'Weight', width:100, field: 'weight'}, 
    { headerName: 'Transaction Date', width:200, field: 'date'},
    
  ];


  columnDefsFum = [
    { headerName: '#',unSortIcon: false, width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer', },
    {
      headerName: 'Traansaction ID', width: 100, field: 'trX_ID', hide: (this.IsPerAdd != "1"), onCellClicked: this.makeCellClickedFum.bind(this),
      cellRenderer: function (params) {
        return '<u style="color:blue">' + params.value + '</u>';
      },
      tooltipField: "Traansaction ID", headerTooltip: "Traansaction Id"
    },
    { headerName: 'Token ID', width: 100, field: 'tokeN_ID', hide: (this.IsPerAdd == "1") },
     
    { headerName: 'Godown', width:100, field: 'godowN_NAME'},
    { headerName: 'Compartment', width:100, field: 'compartmenT_NAME'},
    { headerName: 'Stack', width:100, field: 'stacK_NAME'},


    { headerName: 'Chemical Name', width: 200, field: 'chemicaL_NAME' }, 
    { headerName: 'Disinfestation Type', width:100, field: 'disinfecT_TYPE'}, 
    { headerName: 'Disinfestation Date', width: 200, field: 'qualitY_CHECKING_DATE' },
  
    
  ];
 

  DepositorrowData = [];
  dipositors: any = [];
  transports: any = [];
  gridColumnApi: any = [];
  gridApi: any = [];

  gridColumnApi1: any = [];
  gridApi1: any = [];
  gridColumnApif: any = [];
  gridApif: any = [];
  frameworkComponents: any;
  public components;
  selbookids: string = "";
  seldepids: string = "";
  isTable: boolean = false;
  tokens: any = [];
  public rowseledted: object;
  QualtyForm:FormGroup; 
  @ViewChild('CUModal') public CUModal: ModalDirective;
  

  constructor(private router: Router, private service: CommonServices, private formBuilder: FormBuilder,  private datef: CustomDateParserFormatter, ) {
    debugger;
    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
    }
  
 
    this.QualtyForm = this.formBuilder.group({  
      grade: [null, Validators.required],
      Variety: [null, Validators.required],
      CropYear: [null, Validators.required],
      Comisurancevalue: [null, Validators.required],
      vtype:[null, Validators.required],
      StackType:[null, Validators.required],
      godown:[null, Validators.required],
      compartment:[null, Validators.required],
      stack:[null, Validators.required],
    });

    
    this.FumForm = this.formBuilder.group({  
      Disitype: [null, Validators.required],
      Disdate: [null, Validators.required],
      WHtype:[null],
      Whname:[null],

    });

    this.DepForm = this.formBuilder.group({ 
      Compart: [null, Validators.required],
      Godown: [null, Validators.required],
      Stack: [null, Validators.required],
      rtype:[null, Validators.required],
      Qadate:[null, Validators.required],
      WHtype:[null],
      Whname:[null],
    });

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
    };
  }
//ConformModal
  ngOnInit(): void {
    debugger;
    let now: Date = new Date();
    let currdate = now.getFullYear() + "-" + (now.getMonth() + 1) + "-" + now.getDate();
    //this.dep.GInDate.setValue(currdate);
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
    //.split(',')[1]
    // if(sessionStorage.getItem("logUserSectionID") == "10" || sessionStorage.getItem("logUserrole") == "2" || sessionStorage.getItem("logUserrole") == "33")
    // {
    //   this.deletebtn=true;
    //   this.isdiv=true;
    //   this.LoadWhDetails('WHTYPE','');
    // }
    // else{
    //   this.deletebtn=false;
    //   this.isdiv=false;
    // }
    if(sessionStorage.getItem("logUserSectionID") == "10" || this.logUserrole == '2' || this.logUserrole == '33')
    {
      this.deletebtn=true;
      this.isdiv=true;
      this.LoadWhDetails('WHTYPE','');
    }
    else{
      this.deletebtn=false;
      this.isdiv=false;
    }
    this.LoadDetails();
    this.LoadGodowns('Godown');
  }
  EMPLIST:any[];
  LoadDetails(){
    debugger
    const req = new InputRequest();  
    req.DIRECTION_ID = "59";
    req.TYPEID = "TOKEN_DELETION";
    this.showloader = true;
//    this.service.postData(req, "DepartmentReports").subscribe(data => {
    this.service.postData(req, "DepartmentReports").subscribe(data => {
    this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   
      if (data.StatusCode == "100") {
        this.EMPLIST = data.Details;
        if(data.Details[0].emP_CODE.split(',')[0] == this.logUsercode || data.Details[0].emP_CODE.split(',')[1] == this.logUsercode)
        {
          this.deletebtn=true;
          this.isdiv=true;
          this.LoadWhDetails('WHTYPE','');
        }
        else{
          this.deletebtn=false;
          if(this.logUserAdmin == '1')
          {
            this.isdiv=true;
            this.LoadWhDetails('WHTYPE','');
          }
        }
      }
      else {
        Swal.fire("info", data.StatusMessage, "info");
        this.deletebtn=false;
        if(this.logUserAdmin == '1')
        {
          this.isdiv=true;
          this.LoadWhDetails('WHTYPE','');
        }
      }
    },
      error => console.log(error));
  }
  
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.Depositorlist);
    //this.gridApi.sizeColumnsToFit();
   // this.LoadTokens()
  }


  BindDataf(params) {
    this.gridApif = params.api;
    this.gridColumnApif = params.columnApi;
    params.api.setRowData(this.FumData);
   
  }

  BindData1(params) {
    this.gridApi1 = params.api;
    this.gridColumnApi1 = params.columnApi;
    params.api.setRowData(this.Depositorlist1);
    //this.gridApi.sizeColumnsToFit();
   // this.LoadTokens()
  }

  
 
  token:any;
  
  vdepositname: string = "";
  vcommoname: string = "";
  vgodownname: string = "";
  vvg: string = "";
   
  vbags: string = "";
  vweight: string = "";
  con: string = "";
  vcy: string = "";
  ro: string = "";
  dtoken: string = "";
  ack: string = "";
  iv: string = "";
  
  warehouse_id: string = "";
  makeCellClicked(event) {
    if (this.IsPerAdd == "1") {
      this.QualtyForm.reset();

      this.vdepositname="";
      this.vcommoname="";
      this.vgodownname="";
      this.vvg="";
       
      this.vbags="";
      this.vweight="";
      this.con="";
      this.vcy="";
      this.ro="";
      this.dtoken="";
      this.ack="";
      this.iv="";
      this.warehouse_id = "";
      
      if (event.node.selected == true) {
        this.rowseledted = {};
        this.isTable = true;

        this.rowseledted = event.node.data;
        this.token="";
        this.token=event.node.data.trX_ID;
        //this.GetCropYearlist();
        //this.LoadCom("V");
        this.warehouse_id = event.node.data.warehousE_ID;
        this.vdepositname = event.node.data.name;
        this.vcommoname = event.node.data.commoditY_NAME;
        this.vgodownname = event.node.data.godowN_NAME+"/"+event.node.data.compartmenT_NAME+"/"+event.node.data.stacK_NAME;
        this.vvg = event.node.data.varietY_NAME+"/"+event.node.data.gradE_NAME;
       
        this.vbags = event.node.data.nO_OF_BAGS;
        this.vweight = event.node.data.weight;
        this.con = event.node.data.coN_NO +"/"+ event.node.data.coN_NAME;
        this.vcy = event.node.data.croP_YEAR_NAME;
        this.ro = event.node.data.rO_NUM ;
        this.dtoken = event.node.data.tokeN_ID ;

        this.ack = event.node.data.acK_NUMBER ;
        this.iv = event.node.data.insurancE_VALUE ;

        this.CUModal.show();

      }
    }


  } 

  makeCellClickedFum(event) {

    Swal.fire({
      title: 'Are you sure?',
      text: "You want to Delete the Record?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      cancelButtonText: 'No',
      confirmButtonText: 'Yes'
    }).then((result) => {
      if (result.isConfirmed) {

        const req = new InputRequest();
        req.INPUT_01 = event.node.data.trX_ID;
        

        if(sessionStorage.getItem("logUserSectionID") == "10" || sessionStorage.getItem("logUserrole") == "2" || sessionStorage.getItem("logUserrole") == "33") 
    {
      req.INPUT_02=this.qualty.Whname.value
    }
    else{
      req.INPUT_02=this.workLocationCode;
    }
       
        req.CALL_SOURCE = "WEB";
        req.TYPEID="104";
        req.DIRECTION_ID="37";
        req.USER_NAME = this.logUsercode;

        this.showloader = true;

        this.service.postData(req, "SFSP37").subscribe(data => {
          this.showloader = false;

          if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
            let result = data.Details[0];
            if (result.rtN_ID === 1) {

              this.GetFumData();
              //this.editModal.hide();
              Swal.fire('success', "Record has been deleted Successfully !!!", 'success');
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
    })
  }

 





  get qualty() { return this.DepForm.controls; }   
  get qualty1() { return this.QualtyForm.controls; } 
  get dis() { return this.FumForm.controls; } 
  
 


  Godownlist:any[];

  LoadGodowns(val) {


    this.qualty.Compart.setValue(null);
    this.qualty.Stack.setValue(null);
    

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 =   this.workLocationCode;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Godownlist = data.Details;
      }

    },
      error => console.log(error));


  } 

  cmdtylist:any[];
  Stacklist:any[];

  ChangeCompartment(val) {
    debugger
    this.qualty.Stack.setValue(null); 
    this.Stacklist = [];
    this.cmdtylist = []; 
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 = this.workLocationCode;
    if(this.qualty1.godown.value == "" || this.qualty1.godown.value == null || this.qualty1.compartment.value == "" || this.qualty1.compartment.value == null)
    {
      req.INPUT_03 = this.qualty.Godown.value;
      req.INPUT_04 = this.qualty.Compart.value;
    }else if(this.qualty.Godown.value == "" || this.qualty.Godown.value == null || this.qualty.compartment.value == "" || this.qualty.compartment.value == null)
    {
      req.INPUT_03 = this.qualty1.godown.value;
      req.INPUT_04 = this.qualty1.compartment.value;
    }
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Stacklist = data.Details;

      }

    },
      error => console.log(error));


  }
  Compartlist:any[];
  
  ChangeGodown(val) {

    this.qualty.Compart.setValue(null);
    this.qualty.Stack.setValue(null); 
    
    this.Compartlist = [];
    this.Stacklist = [];
    this.cmdtylist = []; 
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 =  this.workLocationCode;
    req.INPUT_03 = this.qualty.Godown.value;
    this.service.postData(req, "GetGodown_Stack_cmprtdetails").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Compartlist = data.Details;
      }

    },
      error => console.log(error));


  }

  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }

  
  Depositorlist:any[];Depositorlist1:any[];
  GetDetails() {
debugger;
    this.Depositorlist = [];
    this.Depositorlist1 = [];
    
    const req = new InputRequest();
    req.TYPEID = this.qualty.rtype.value;
    req.DIRECTION_ID="34"; 
    if(sessionStorage.getItem("logUserSectionID") == "10" || this.logUserrole == '2' || this.logUserrole == '33') 
    {
      req.INPUT_04=this.qualty.Whname.value
    }
    else{
      req.INPUT_04=this.workLocationCode;
    }
     
    //req.INPUT_01 = this.qualty.Godown.value;
    //req.INPUT_03 = this.qualty.Stack.value;
    //req.INPUT_02 = this.qualty.Compart.value;
    req.INPUT_05 = this.datef.format(this.qualty.Qadate.value);
    this.showloader = true;
    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
       if (data.StatusCode == "100") {
        if(this.qualty.rtype.value == "IN_STACK_DATA")
        {
          if(this.EMPLIST[0].emP_CODE.split(',')[0] == this.logUsercode || this.EMPLIST[0].emP_CODE.split(',')[0] == this.logUsercode)
          {
            this.deletebtn=true;
          }
          else{
            this.deletebtn=false;
          }
          // if(sessionStorage.getItem("logUserSectionID") == "10")
          // {
          //   this.deletebtn=true;
          // }
          this.Depositorlist = data.Details;
          this.gridApi.setRowData(this.Depositorlist);
        }
        else{
          // if(this.EMPLIST[0].emP_CODE.split(',')[0] == this.logUsercode || this.EMPLIST[0].emP_CODE.split(',')[0] == this.logUsercode)
          // {
          //   this.deletebtn=true;
          // }
          // else{
          //   this.deletebtn=false;
          // }
          this.deletebtn=false;

          this.Depositorlist1 = data.Details;
          this.gridApi1.setRowData(this.Depositorlist1);
        }
      }
      else
      {
        this.gridApi.setRowData(this.Depositorlist);
        this.gridApi1.setRowData(this.Depositorlist1);
      }
    },
      error => console.log(error));

      
    

  }


  

Commodities:any[];CommoditiesName:any[];VarietyList:any[];Gradelist:any[];
LoadCom(val)
{
  const rowsleted = this.rowseledted as any;
  this.Commodities=[];
  const req = new InputRequest();
  req.TYPEID="COMMODITY_STACK_GET";
  req.DIRECTION_ID="13";
  
    req.INPUT_01= (this.logUserAdmin == "1" || this.logUserrole == '2' || this.logUserrole == '1'|| this.logUserrole == '3' || this.logUserrole == '4'|| this.logUserrole == '5' || this.logUserrole == '9') ? this.qualty.Whname.value : this.workLocationCode;
    if(val=="V"){
      this.VarietyList=[];
      this.qualty1.Variety.setValue(null);
      this.qualty1.grade.setValue(null);
    req.INPUT_02=rowsleted.commoditY_CODE
    }
    else if(val == "G"){
      this.Gradelist=[];
      this.qualty1.grade.setValue(null);
      req.INPUT_02=rowsleted.commoditY_CODE
    req.INPUT_03=this.qualty1.Variety.value
    }
    else
    {
      this.Commodities=[];
      this.qualty1.Variety.setValue(null); 
      this.qualty1.grade.setValue(null);
    }
    
 
    this.showloader = true; 
  req.CALL_SOURCE = "WEB";
  this.service.postData(req, "DepartmentReports").subscribe(data => {
    this.showloader = false;
    if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
   
    
      
      if(val=="V"){
        this.VarietyList = data.Details;
        }
        else if(val == "G"){
          this.Gradelist = data.Details;
        }
        else 
        {
          this.Commodities = data.Details;
        } 

    }
    else
      Swal.fire('warning', data.StatusMessage, 'warning');

  },
    error => console.log(error));
}

Update()
{
  debugger;
    this.Depositorlist = [];


    //if (this.QualtyForm.invalid) {
    //  return false;
    //}
    
    const req = new InputRequest();
    req.TYPEID = "136"
    req.DIRECTION_ID="34"; 

    
    req.INPUT_04 =  this.token;
    req.INPUT_01 = this.qualty1.Variety.value;
    req.INPUT_02 = this.qualty1.grade.value;
    req.INPUT_03 = this.qualty1.CropYear.value.split(':')[0];
    req.INPUT_05 = this.qualty1.Comisurancevalue.value;
    this.service.postData(req, "ChemicalReports34").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
       
        let result = data.Details[0];
        if (result.rtN_ID === 1) {

          Swal.fire('success', 'Token Updated Successfully', 'success');
          this.QualtyForm.reset();
          this.reloadCurrentRoute();
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }
       
        
      }
      else
      {
        Swal.fire('warning', data.StatusMessage, 'warning');
      }
    },
      error => console.log(error));

       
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

Changetab(val)
{
  if(val=="Token")
  {
this.tag="Token Variety/Grade Update ";
  }else{this.tag=" Fumigation/Aircharging Records Deletion";}

}
FumData:any[];
GetFumData()
{
   
  this.FumData = [];


  if (this.FumForm.invalid) {
    return false;
  }

  
  const req = new InputRequest(); 
  if(sessionStorage.getItem("logUserSectionID") == "10" || sessionStorage.getItem("logUserrole") == "2" || sessionStorage.getItem("logUserrole") == "33") 
  {
    req.INPUT_01=this.dis.Whname.value
  }
  else{
    req.INPUT_01=this.workLocationCode;
  }
 
  req.INPUT_02 =  this.datef.format(this.dis.Disdate.value);
  req.INPUT_03 =  this.dis.Disitype.value;
  req.TYPEID="FUMIGATION_SPRAYING_GET";
  req.DIRECTION_ID="37";
  this.showloader = true;
  this.service.postData(req, "SFSP37").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.FumData = data.Details;
      this.gridApif.setRowData(this.FumData);
      console.log(this.FumData);
    }
    else{
      this.gridApif.setRowData(this.FumData);
    }

  },
    error => console.log(error));
}

insurancelist:any[];
loadvarieties(val) {
  this.insurancelist=[];
  const rowsleted = this.rowseledted as any;
  const req = new InputRequest();  
  if (val == "INSURANCE") {

    req.INPUT_02 = rowsleted.commoditY_CODE.trim();
    req.INPUT_01 = rowsleted.storagE_CODE.trim();
     
    req.INPUT_04 = "GRADE";
    req.INPUT_07 = val;
    req.INPUT_08 = rowsleted.registratioN_ID.trim();
    req.INPUT_09 = this.qualty1.Variety.value;  
    req.INPUT_10 = this.qualty1.grade.value;
  }
  
  this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      if (val == "INSURANCE")
     {
        this.insurancelist = data.Details;
       // this.qualty.Comisurancevalue.setValue(data.Details[0].insurancE_VALUE);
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

 
cropchange()
{
if(this.qualty1.CropYear.value)
{
  this.qualty1.Comisurancevalue.setValue(this.qualty1.CropYear.value.split(":")[1]);
}
}



ComVarDrop:boolean = false;
GradeDrop:boolean = false;
CropDrop:boolean = false;
InsuDrop:Boolean = false;
StaTypeDrop:Boolean = false;
GodwDrop:Boolean = false;
CompDrop:Boolean = false;
UpdateTypeChange()
{
  debugger
  this.Compartlist = [];
  if(this.qualty1.vtype.value == "VarietyGradeUpdate")
  {
    this.ComVarDrop = true;
    this.GradeDrop = true;
    this.CropDrop = true;
    this.InsuDrop = true;
    this.StaTypeDrop = false;
    this.CompDrop = false;
    this.GodwDrop = false;
  }
  else if(this.qualty1.vtype.value == "StackUpdate")
  {
    this.ComVarDrop = false;
    this.GradeDrop = false;
    this.CropDrop = false;
    this.InsuDrop = false;
    this.StaTypeDrop = false;
    this.CompDrop = true;
    this.GodwDrop = true;
  }
  else if(this.qualty1.vtype.value == "StackType")
  {
    this.LoadStackTypes();
    
    this.StaTypeDrop = true;
    this.ComVarDrop = false;
    this.GradeDrop = false;
    this.CropDrop = false;
    this.InsuDrop = false;
    this.CompDrop = false;
    this.GodwDrop = false;
  }
  else
  {
    this.ComVarDrop = false;
    this.GradeDrop = false;
    this.CropDrop = false;
    this.InsuDrop = false; 
    this.StaTypeDrop = false;
    this.CompDrop = false;
    this.GodwDrop = false;
  }
}
stacktypes: any = [];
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
  stacks:any = [];
  GetStacksInfo() {
    debugger
    this.stacks = [];
    const req = new InputRequest();
        req.INPUT_01 = this.workLocationCode;
        req.INPUT_02 = this.qualty1.godown.value;
        req.INPUT_03 = this.qualty1.compartment.value;
        req.USER_NAME = this.logUsercode;

      this.showloader = true;
      //let obj: any = { "USER_NAME": sessionStorage.getItem("logUserCode"), "INPUT_01": this.workLocationCode, "INPUT_02": this.qualty1.godown.value, "INPUT_03": this.qualty1.compartment.value }

      this.service.postData(req, "GetStacks").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          this.stacks = data.Details;
        }
      },
        error => console.log(error));
  }
  deleteTokenPop()
  {
    Swal.fire({
      title: 'Do you want to delete the token?',
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: 'Delete',
      denyButtonText: `Don't Delete`,
    }).then((result) => {
      if (result.isConfirmed) {
        this.deleteToken();
      } 
      else if(result.isDenied) {
        Swal.fire('Token Not Deleted', '', 'info')
      }
    })
  }
  deleteToken()
  {
    debugger
    this.showloader = true;
    const req = new InputRequest();
    let methodname = "";
    if(this.qualty.rtype.value == "OUT_STACK_DATA")
    {
      req.DIRECTION_ID = "61";
      req.TYPEID = "ISSUE_DELETION_TOKENS";
      req.INPUT_02 = this.dtoken;
      req.INPUT_01 = this.warehouse_id;
      methodname = "DepartmentReports";
    }
    else
    {
      req.DIRECTION_ID = "47";
      req.TYPEID = "DELETE_STACK_TOKEN";
      req.INPUT_02 = this.dtoken;
      req.INPUT_01 = this.warehouse_id;
      methodname = "LWC47";
    }
    
    //req.INPUT_02 = this.stacks.filter(m => m.tokeN_ID == this.dtoken).warehouse.value;
    //req.INPUT_02 = qualty.warehouse.;
    this.service.postData(req, methodname).subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success',data.Details[0].statuS_TEXT,'success');
          //Swal.fire('success', "Token has been deleted Successfully !!!", 'success');
          this.CUModal.hide();
          this.GetDetails();
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
        }

      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
      //   if (data.statusCode == "401") 
      //   { 
      //     Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); 
      //     return; 
      //   } 
      //   if (data.StatusCode == "100") 
      //   {
          
      //   }
      //   else
      //   {
      //     data.StatusMessage
      //   }
      // },
      //   error => console.log(error)); 
  }
  WHTypelist:any[];

whlist:any[];
  LoadWhDetails(val,tag) {
debugger
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    if(tag == 'q')
    {
      req.INPUT_08 = this.qualty.WHtype.value;
    }
    else{
      req.INPUT_08 = this.dis.WHtype.value;
    }
    let method = 'GetWHDetails';
    if(val != "WHTYPE")
    {
      if(this.logUserrole == '2' || this.logUserrole == '33')
      {
        req.INPUT_01 = this.workLocationCode;
        if(tag == 'q')
          {
            req.INPUT_02 = this.qualty.WHtype.value;
          }
          else{
            req.INPUT_02 = this.dis.WHtype.value;
          }

        req.TYPEID = "REGION";
        req.DIRECTION_ID = "61";
        method = 'DepartmentReports';
      }
      else{
        method = 'GetWHDetails';
      }
    }
    this.service.postData(req, method).subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if (val == "WHTYPE")
          this.WHTypelist = data.Details;
        else
          this.whlist = data.Details;
      }

    },
      error => console.log(error));


  }

  LoadWarehouses(val,tag) {
    this.qualty.Whname.setValue(null);
    this.dis.Whname.setValue(null);


    this.LoadWhDetails(val,tag);
  }

  ExportToExcel()
  {
    this.gridApi.exportDataAsCsv();
  }
  // ExportToExcel1()
  // {
  //   this.gridApi1.exportDataAsCsv();
  // }
  ExportToExcel1() {
    debugger;

    if (this.qualty.rtype.value == 'OUT_STACK_DATA') {
      this.gridApi1.exportDataAsCsv();
    }
    else if (this.qualty.rtype.value == 'IN_STACK_DATA') {
      this.gridApi.exportDataAsCsv();
    }

  }

    
    			//date start
  minDate: string;
  getCurrentDate(): Date {
      return new Date();
  }
  //date end
}





// const req = new InputRequest();
//         req.INPUT_01 = event.node.data.trX_ID;
        
//         req.INPUT_02 = this.workLocationCode;
//         req.CALL_SOURCE = "WEB";
//         req.TYPEID="104";
//         req.DIRECTION_ID="37";
//         req.USER_NAME = this.logUsercode;

//         this.showloader = true;

//         this.service.postData(req, "DepartmentReports").subscribe(data => {
//           this.showloader = false;

//           if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
//             let result = data.Details[0];
//             if (result.rtN_ID === 1) {

//               this.GetFumData();
//               //this.editModal.hide();
//               Swal.fire('success', "Record has been deleted Successfully !!!", 'success');
//             }
//             else {
//               Swal.fire('warning', result.statuS_TEXT, 'warning');
//             }

//           }
//           else
//             Swal.fire('warning', data.StatusMessage, 'warning');

//         },
//           error => console.log(error));

