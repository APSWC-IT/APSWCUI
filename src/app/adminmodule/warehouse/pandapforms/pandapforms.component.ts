import { Component, OnInit, ViewChild, EventEmitter, Output } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { AgGridAngular } from 'ag-grid-angular';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';

@Component({
  selector: 'app-pandapforms',
  templateUrl: './pandapforms.component.html',
  styleUrls: ['./pandapforms.component.css']
})
export class PANDAPFORMSComponent implements OnInit {
  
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
    public showloader: boolean = false;
  
    WHTypelist:any[];
    whlist:any[];
    NgbDateStruct:any;
    isdiv: boolean = false;  
    DepositorForm: FormGroup;
    isSubmit: boolean = false;
    istable: boolean = false;
    pdfbtn:boolean=false;
  
  
    @ViewChild('agGrid') agGrid: AgGridAngular;
  
    
  
  
    constructor(
      private service: CommonServices,
      private router: Router,
      private formBuilder: FormBuilder,
      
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
  
      this.icons = {
        filter: ' '
      }
      
      this.defaultColDef = {
        unSortIcon: true,
        editable: false,
        sortable: true,
        //flex: 1,
        minWidth: 60,
        filter: true,
        wrapText: true,
        autoHeight: true,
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
        ProSubjectType:[null],
        
  
      });
      this.GetSubjectType();
       
    } 
  
  
    
    get qualty() { return this.DepositorForm.controls; }
    hrefdata:any;
CircularView(filepath)
{
 // this.decryptFile1(filepath);
  this.hrefdata= filepath.replace('wwwroot','https://uatapswc.ap.gov.in/apswcapp')
  window.open(this.hrefdata, '_blank');
}
   
Subjecttypelist:any[];
 
GetSubjectType() 
{
  const req=new InputRequest();
  
  req.TYPEID="P_A_SUBJECT";
    
  this.service.postData(req,"GETFerReceiptInGateIN").subscribe(data => {
     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {  
     this.Subjecttypelist=data.Details;
   
     }
     else
     {
      Swal.fire('error', data.StatusMessage,'error');   
     }
    });

}
GetData()
{
  this.GetSECTIONType();
}
   
getpandalist:any[];
GetSECTIONType() 
{
  this.getpandalist=[];
  const req=new InputRequest();
  
  req.TYPEID="P_A_SECTION";
  req.INPUT_01=this.qualty.ProSubjectType.value; 
  this.service.postData(req,"GETFerReceiptInGateIN").subscribe(data => {
     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {  
     this.getpandalist=data.Details;
   
     }
     else
     {
     // Swal.fire('error', data.StatusMessage,'error');   
     }
    });

}
  
  }


