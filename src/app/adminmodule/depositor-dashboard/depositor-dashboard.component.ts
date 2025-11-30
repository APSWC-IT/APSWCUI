import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import Swal from 'sweetalert2'; 



@Component({
  selector: 'app-depositor-dashboard',
  templateUrl: './depositor-dashboard.component.html',
  styleUrls: ['./depositor-dashboard.component.css']
})
export class DepositorDashboardComponent implements OnInit {

  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  logusertype: string = sessionStorage.getItem("logusertype");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  logUserPermissions: string = sessionStorage.getItem("UserPermissions");
  
  showloader: boolean = true;
  icon1:any;
  icon4:any;
  
  DashbrdForm:FormGroup;
  reg_Depositr:any=0;
  live_Depositr:any=0;
  Totl_Request_SR:any=0;
  Totl_approved_SR:any=0;
  Totl_pensing_SR:any=0;

  Totl_Scheduled_PQE:any=0;
  Totl_cmdts_PQE:any=0;
  Totl_cmplted_PQE:any=0;
  Totl_Pending_PQE:any=0;
  Receipt_Gen:any=0;
  Receipt_Pending:any=0;  
  Invoice_Gen:any=0;
  Invoice_Pending:any=0;
  Total_LctnwiseReser:any=0;
  Total_goods_inrequest:any=0;
  Total_goods_outrequest:any=0;
  Totl_cmdts_gdsinout:any=0;
  Totl_cmdts:any=0;
  Totl_bags:any=0;
  Totl_weight:any=0;
  public components;
  public defaultColDef;
  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any;
  dynamicheader = [];
  DynamicData: any[];
  GridFill: any[];
  GridFillRowData: any[] = [];
  Childerndata1 = [];
  Childerndata2 = [];
  Childerndata3=[];
  level:any=1;
  lvlRegioncode:any;
  lvlDistcode:any;
  lvlWHcode:any;
  Dashboardtypes:any=[];
  


  constructor( 
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,      
    private datef: CustomDateParserFormatter,
  ) {

    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
    }  
    
    this.logUserPermissions=JSON.parse(this.logUserPermissions);
    if (this.logUserPermissions) {
      let j=1;
      for (let i = 0; i < this.logUserPermissions.length; i++) {
        let textcontent=this.logUserPermissions[i]["pagE_NAME"].toString();
        if (textcontent.includes('Dashboard')) {        
          this.Dashboardtypes.push({ id: j, name: this.logUserPermissions[i]["pagE_NAME"] });
          j++
         
        }
      }
     
    }     
  
   
  }



  ngOnInit(): void {
    this.loadiconsdata('SPACE_RESERVATION'); 
    this.loadiconsdata('RESERVED_STOCK'); 
    this.loadiconsdata('LOC_RESERVATION'); 
    this.loadiconsdata('GOODS_REQUEST');
    this.loadiconsdata('PQE_EXAM');
    this.loadiconsdata('INVOICE');

  
    this.DashbrdForm = this.formBuilder.group({
      Dashbordtype:[null]
    });
  }
  get subf() { return this.DashbrdForm.controls; }

  ChangeDashboard() {
    let val = this.subf.Dashbordtype.value;
    if (val == "1")
      //this.router.navigate(['/WarehouseManagerDashboard']);
      window.location.href = this.service.sidemenuurl + '/WarehouseManagerDashboard';
    else if (val == "2")
      //this.router.navigate(['/HRdashboard']);
      window.location.href = this.service.sidemenuurl + '/HRdashboard';
    else if (val == "3")
      //this.router.navigate(['/FinanceDashboard']);
      window.location.href = this.service.sidemenuurl + '/FinanceDashboard';
    else if (val == "5")
      //this.router.navigate(['/SRdashboard']);
      window.location.href = this.service.sidemenuurl + '/SRdashboard';
    else
      //this.router.navigate(['/DepositorDashboard']);
      window.location.href = this.service.sidemenuurl + '/DepositorDashboard';
    


  }

  loadiconsdata(val)
  {
    this.showloader=true;
    const req= new InputRequest();
    req.INPUT_01=val;
    req.INPUT_02=this.logusertype=="DEPOSITER"?this.logUserName:null;
    
    this.service.postData(req,"DepositorDashboard").subscribe(data=> {
      this.showloader=false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {       

        if(val=="RESERVED_STOCK")
        {
          
          this.Totl_cmdts=data.Details[0].no_Of_Commodities;               
          this.Totl_bags=data.Details[0].no_Of_Bags;               
          this.Totl_weight=data.Details[0].total_Weight;  
        
        }     
       
        else if(val=="SPACE_RESERVATION")
        {
    
          this.Totl_Request_SR=data.Details[0].totaL_REQUIESTS;               
          this.Totl_approved_SR=data.Details[0].approval;               
          this.Totl_pensing_SR=data.Details[0].pendin;          
               
         
        }
        else if(val=="RECEIPTS")
        {                      
          this.Receipt_Gen=data.Details[0].generateD_RECEIPTS;                   
          this.Receipt_Pending=data.Details[0].receipT_PENDING;              
         
        }
        else if(val=="LOC_RESERVATION")
        {
          
          this.Total_LctnwiseReser=data.Details[0].warehousE_ID;                  
                      
          
        }   
        else if(val=="PQE_EXAM")
        {
          this.Totl_Scheduled_PQE=data.Details[0].scheduled;                  
          this.Totl_cmplted_PQE=data.Details[0].completed; 
          this.Totl_Pending_PQE=data.Details[0].pending;  
          this.Totl_cmdts_PQE=data.Details[0].no_Of_Commodity;  
          
        
        } 
        else if(val=="GOODS_REQUEST")
        {
          this.Total_goods_inrequest=data.Details[0].goodS_IN_REQUEST;                  
          this.Total_goods_outrequest=data.Details[0].goodS_OUT_REQUEST; 
          this.Totl_cmdts_gdsinout=data.Details[0].nO_OF_COMMODITIES; 
          
        }
        else if(val=="INVOICE")
        {
          this.Invoice_Gen=data.Details[0].totaL_INVOICE_GENERATED;                  
          
          
        }
        

      }
      window.dispatchEvent(new Event('resize'));
  
    },
    error => console.log(error));
    

  }
  
  
  MoreDetails(val,Iconename)
  {
    sessionStorage.setItem("typeval",val);      
    sessionStorage.setItem("Iconename",Iconename); 
    this.router.navigate([]).then(result => {  window.open("./DepositorMoreinfo", '_blank'); });  
    
  }

}
