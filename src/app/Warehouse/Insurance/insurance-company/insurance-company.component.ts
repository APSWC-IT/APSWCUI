import { Component, OnInit, ViewChild, EventEmitter, Output, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { HistorybuttonRendererComponent } from 'src/app/custome-directives/Historybutton-renderer.component';
import { AgGridAngular } from 'ag-grid-angular';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { IDropdownSettings } from 'ng-multiselect-dropdown';
import { DomSanitizer } from '@angular/platform-browser';
import { HttpEventType } from '@angular/common/http';

import * as _ from 'lodash';

@Component({
  selector: 'app-insurance-company',
  templateUrl: './insurance-company.component.html',
  styleUrls: ['./insurance-company.component.css']
})
export class InsuranceCompanyComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  showloader: boolean = true;
  issubmitted: boolean = false;
  facilitydiv: boolean = true;
  isEdit: boolean = false;
  insurances: any = [];
  gridApi: any;
  gridColumnApi: any;
  CmdtyinsugridApi: any;
  CmdtyinsugridColumnApi: any;
  
  frameworkComponents: any;
  public components;
  InsForm: FormGroup;
  modeltitle: string = "Add";
  ins_history: any = [];
  subf: any = [];
  
  WHTypelist:any[];
  whlist:IDropdownSettings[];
  dropdownList = [];
  selectedItems = [];
  dropdownSettings = {};
  Warehousevalue = [];
  Commoditylist: any = [];
  Commoditygrouplist: any = [];
  comd_vartylist: any[];
  gradelist: any[];
  selectedItems11 = [];
  wtype=[];
  public defaultColDef: any = [];
  Waretypelist= [];
  vcname: string = "";
  vdisc: string = "";
  vsdate: string = "";
  vpno: string = "";
  vedate: string = "";
  vpamount: string = "";
  vpremiamount: string = "";
  vactive: string = "";
  vremarks: string = "";

  columnDefs = [
    { headerName: 'S.No', unSortIcon: false,width: 60, floatingFilter: false, cellRenderer: 'rowIdRenderer' },
    { headerName: 'Insurance Name', width: 350, field: 'insurancE_COMPANY_NAME', cellRenderer: 'actionrender', cellStyle: { textAlign: 'left' } },
    { headerName: 'Description', width: 150, field: 'insurancE_DESCRIPTION' , cellStyle: { textAlign: 'left' }},
    { headerName: 'Insurance Policy Number', width: 150, field: 'insurancE_POLICY_NO', cellStyle: { textAlign: 'left' } }, 
    { headerName: 'Start Date', width: 120, field: 'insurancE_START_DATE', cellStyle: { textAlign: 'left' } },
    { headerName: 'End Date', width: 120, field: 'insurancE_END_DATE' , cellStyle: { textAlign: 'left' }},
    { headerName: 'Insurance Policy Type', width: 120, field: 'insurancE_POLICY_TYPE', cellStyle: { textAlign: 'left' } }, 
    { headerName: 'Sum Insured Amount', width: 120, field: 'insurancE_PREMIUM_AMOUNT', cellStyle: { textAlign: 'left' } },
    { headerName: 'Premium Amount', width: 120, field: 'yearlY_PREMIUM_AMOUNT', cellStyle: { textAlign: 'left' } },
    {
      headerName: 'Status', width: 100, field: 'iS_ACTIVE', cellRenderer: params => {
        return (params.value == "1" ? "<i class='fa fa-circle text-success'></i> Active" : "<i class='fa fa-circle text-danger'></i> Inactive");
      }
    },
    { headerName: 'Action',unSortIcon: false, width: 70, hide: (this.IsPerAdd != "1"), floatingFilter: false, cellRenderer: 'buttonRenderer' }
  ];
 
  
  CmdtyinsucolumnDefs=[
    
    { headerName: 'S.No',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Commodity Group', width: 120, field: 'commoditY_GROUP_NAME' },
    { headerName: 'Commodity Name', width: 120, field: 'commoditY_NAME' },    
    { headerName: 'Variety Name', width: 120, field: 'varietY_NAME' },
    { headerName: 'Grade', width: 100, field: 'gradE_NAME' },
    { headerName: 'Insurance Value', width: 150, field: 'peR_TON_RATE' },
    { headerName: 'Applicable Start Date', width: 150, field: 'applicablE_START_DATE' },    
    { headerName: 'Applicable End Date', width: 150, field: 'applicablE_END_DATE' },
    
    
  ]

  

  constructor(private service: CommonServices, private router: Router, private formBuilder: FormBuilder, private datef: CustomDateParserFormatter, private sanitizer: DomSanitizer,) {
    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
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

    this.frameworkComponents = {
      buttonRenderer: HistorybuttonRendererComponent,
    }

    let edithtml = "";
    let viewhtml = "";
    if (this.IsPerUpdate == "1")
      edithtml = '<span class="dropdown-item text-center EditClick" ><i class="fa fa-pencil-square-o" >Edit</i></span>';
    if (this.IsPerView == "1")
      viewhtml = '<span class="dropdown-item text-center ViewClick"><i class="fa fa-eye">View</i></span>';

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },
      actionrender: function (params) {

        var eSpan3 = document.createElement('div');

        eSpan3.innerHTML = '<u style="color:blue" class="dropdown-toggle" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">' + params.value + '</u>' +
          '<div class="dropdown-menu more-option-menu" aria-labelledby="dropdownMenuButton">' + edithtml + viewhtml +
          '</div>';

        return eSpan3;

      },
    };

    this.InsForm = this.formBuilder.group({
      INS_CODE: [''],
      CompanyName: ['', Validators.required],
      Description: ['', Validators.required],
      StartDate: ['', Validators.required],
      EndDate: ['', Validators.required],
      PremiumAmount: ['', Validators.required],
      YPremiumAmount: ['', Validators.required],
       WHtype:['',Validators.required],


      // Asset:['',Validators.required],
      OutDoc:[''],
      InsuranceType:['',Validators.required],
      IPN:['',Validators.required],

      
       Whname:[''],
      IsInsActive: [''],
      InsRemarks: [''],
      // InsuranceDetails: new FormArray([
      //   this.formBuilder.group({
      //     commoditygroup: [null, Validators.required],
      //     commodity: [null, Validators.required],
      //     Variety: [null, Validators.required],
      //     Grade: [null, Validators.required],
      //     Comisurancevalue: ['', Validators.required],
      //     applicablestartdate: [null, Validators.required],
      //     applicableenddate: [null, Validators.required],

      //   })
      // ])



    })
  }

  dataclicked(params) {
    if (params.colDef.cellRenderer == "actionrender") {
      if (params.event.target.classList.value == "dropdown-item text-center EditClick" || params.event.target.classList.value == "fa fa-pencil-square-o") {
        this.EditInsurance(params);
      }
      if (params.event.target.classList.value == "dropdown-item text-center ViewClick" || params.event.target.classList.value == "fa fa-eye") {
        this.ViewInsurance(params);
      }
    }
    if (params.colDef.cellRenderer == "buttonRenderer") {
      this.HistoryInsurance(params);
    }
  }

  @ViewChild('editModal') public editModal: ModalDirective;
  @ViewChild('previewModal') public previewModal: ModalDirective;
  
  @ViewChild('viewModal') public viewModal: ModalDirective;
  @ViewChild('historyModal') public historyModal: ModalDirective;
  @ViewChild('agGrid') agGrid: AgGridAngular;

  ngOnInit(): void {

    // this.dropdownSettings = {
    //   singleSelection: false,
    //   idField: 'useR_NAME',
    //   textField: 'useR_NAME',
    //   selectAllText: 'Select All',
    //   unSelectAllText: 'UnSelect All',
    //   itemsShowLimit: 3,
    //   allowSearchFilter: true
    // };


  
    this.LoadInsurances();
   // this.LoadWarehouses('Warehouses');
  //  this.loadComiditydetails();
    this.LoadWhDetails('WHTYPE');
this.GetInsurancelist();


    this.dropdownSettings = {
      singleSelection: false,
      idField: 'warehousE_TYPE',
      textField: 'warehousE_TYPE',
      selectAllText: 'Select All',
      unSelectAllText: 'UnSelect All',
      itemsShowLimit: 9,
      allowSearchFilter: true
    };
    this.showloader = false;
  }
 
  get ins() { return this.InsForm.controls; }
  //get f() { return this.ins.InsuranceDetails as FormArray; }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData(this.insurances);
    //this.gridApi.sizeColumnsToFit();
  }

  CmdtyinsuBindData(params) {
    this.CmdtyinsugridApi = params.api;
    this.CmdtyinsugridColumnApi = params.columnApi;

    
  }

  LoadInsurances() {
    this.service.getData("GetInsurancesList").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.insurances = data.Details;
        console.log(this.insurances);
        this.gridApi.setRowData(this.insurances);
      }
    },
      error => console.log(error));
  }

  
  LoadWhDetails(val) {

    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_08 = "1"//this.ins.WHtype.value;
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
  
  LoadWarehouses(val)
  {
    this.ins.Whname.setValue(null);  
    this.Warehousevalue=[];  
     this.LoadWhDetails(val);
  }

  
  loadComiditydetails() {
    this.showloader = true;
    const req = new InputRequest();  

    this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Commoditygrouplist = data.Details;
      }
    },
      error => console.log(error));


  }

  // LoadCommodity(i) {

  //   this.Commoditylist = [];
    
  //   this.f.controls[i].patchValue({
  //    // commoditygroup: null,
  //         commodity: null,
  //         Variety: null,
  //         Grade: null,
  //         Comisurancevalue: null,
  //         applicablestartdate: null,
  //         applicableenddate: null,
      
     
  //   });
  //   if (this.f.value[i].commoditygroup) {
  //     this.showloader = true;
  //     const req = new InputRequest();  

  //     req.INPUT_01 = this.f.value[i].commoditygroup.split(":")[0];
  //     req.INPUT_02 = "COMMODITY";
  //     this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
  //       this.showloader = false;
  //       if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
  //         this.Commoditylist = data.Details;

  //         for (let i = 0; i < this.Commoditylist.length; i++) {
  //           this.Commoditylist[i].BindingValue = (this.Commoditylist[i]['reC_ID'] + ":" + this.Commoditylist[i]['commoditY_CODE'] + ":" + this.Commoditylist[i]['commoditY_NAME'] + ":" + this.Commoditylist[i]['packagE_TYPE'] + ":" + this.Commoditylist[i]['neT_WEIGHT']);

  //         }


  //       }

  //     },

  //       error => console.log(error));
  //   }

  // }


  
  // loadvarieties(i,val) {

  //   const req = new InputRequest();  
   
  //   if (val == "VARIETY") {

  //     this.f.controls[i].patchValue({     
       
  //       grade:null,
  //       Comisurancevalue: null
        
  //     });
  //     if (this.f.value[i].commoditygroup && this.f.value[i].commodity) {
                     
  //     req.INPUT_01 = this.f.value[i].commoditygroup.split(":")[0];
  //     req.INPUT_02 = this.f.value[i].commodity.split(":")[1];
  //     req.INPUT_04 = val;
  //     }
     
  //   }
  //   else {
  //     this.f.controls[i].patchValue({       
       
  //       Comisurancevalue: null       
  //     });
  //     if (this.f.value[i].commoditygroup && this.f.value[i].commodity) {
  //     this.gradelist = [];
  //     req.INPUT_01 =  this.f.value[i].commoditygroup.split(":")[0];
  //     req.INPUT_02 =  this.f.value[i].commodity.split(":")[1];
  //     req.INPUT_03 =  this.f.value[i].Variety;
  //     req.INPUT_04 = val;
  //     }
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
    

  // }

  // loadgrades(i,val) {

  //   this.gradelist = [];
  //   this.f.controls[i].patchValue({      
      
  //     Comisurancevalue: null       
  //   });
    
  //   if (this.f.value[i].Variety) {
  //     this.showloader = true;
  //     this.loadvarieties(i, val)
  //   }
  // }
 
  onItemSelect(item: any) {
    
    // this.Warehousevalue.push(item.warehousE_TYPE_CODE);    
    this.Warehousevalue.push(item.warehousE_TYPE_CODE);    
    for (let i = 0; i < this.WHTypelist.length; i++) {

      if(this.WHTypelist[i].warehousE_TYPE == item.warehousE_TYPE)
      {
        this.Waretypelist.push(this.WHTypelist[i].warehousE_TYPE_CODE);
      } 

      //this.designation_type.push(this.getDropDownText_user(item.useR_NAME, this.UsersList)[0].officeR_DESIGNATION);
    }
    this.facilitydiv = true;

  }
  onSelectAll(item: any)
  {    

    // for (let i = 0; i < item.length; i++) {  
        
    // this.Warehousevalue.push(item[i].warehousE_TYPE_CODE);
   
    // }

    for (let i = 0; i < item.length; i++) {    
      this.Warehousevalue.push(item[i].warehousE_TYPE_CODE);
      this.Waretypelist.push(this.getDropDownText_user(item[i].warehousE_TYPE_CODE, this.WHTypelist)[0].warehousE_TYPE);
      }
  
   

  }
  
  getDropDownText_user(id, object) {
    
    const selObj = _.filter(object, function (o) {
      return (_.includes(id, o.warehousE_TYPE_CODE));
    });
    return selObj;
  }

  onItemDeSelect(item: any) {

    //this.Warehousevalue = this.Warehousevalue.filter(m => m != item.warehousE_TYPE_CODE);
    

    this.Warehousevalue = this.Warehousevalue.filter(m => m != item.warehousE_TYPE_CODE);
    for (let i = 0; i < this.WHTypelist.length; i++) {

      if(this.WHTypelist[i].warehousE_TYPE == item.warehousE_TYPE)
      {
        this.Waretypelist = this.Waretypelist.filter(m => m != this.WHTypelist[i].warehousE_TYPE_CODE);
      } 

      // this.designation_type = this.designation_type.filter(m => m != (this.getDropDownText_user(item.useR_NAME, this.UsersList)[0].officeR_DESIGNATION));
    }

   

  }

  onDeSelectAll(item: any)
  {
    this.Warehousevalue = [];
    this.facilitydiv = false;

  }


   
  // AddWHInsurnce() {
  //   this.f.push(this.formBuilder.group({   
      
  //     commoditygroup: [null, Validators.required],
  //     commodity: [null, Validators.required],
  //     Variety: [null, Validators.required],
  //     Grade: [null, Validators.required],
  //     Comisurancevalue: ['', Validators.required],
  //     applicablestartdate: [null, Validators.required],
  //     applicableenddate: [null, Validators.required],
     

  //   }));

   

  // }

  // RemoveWHInsurnce(index) {
  //   this.f.removeAt(index);
  // }

  SubmitInsDetails() {
    this.issubmitted = true;

    
    // stop here if form is invalid
    if (this.InsForm.invalid) {
      return false;
    }

    if (this.datef.GreaterDate(this.ins.StartDate.value, this.ins.EndDate.value)) {
      Swal.fire('warning', "End Date Shoud be greater than Start Date ", 'warning');
      return false;
    }

    
 
    if (this.Warehousevalue.length===[].length) {
      Swal.fire('warning', "Select Warehouse Type", 'warning');
      return false;
    }
    if (!this.UploadDocPath) {
      Swal.fire('warning', "Please Upload Document", 'warning');
      return false;
    }
    
    // if (this.Warehousevalue.length===[].length) {
    //   this.facilitydiv = false;
    //   return false;
    // }


    // for (let i = 0; i < this.f.length; i++) {
    //   if (this.datef.GreaterDate(this.f.value[i].applicablestartdate, this.f.value[i].applicableenddate)) {
    //     Swal.fire('warning', "End Date Shoud be greater than Start Date", 'warning');
    //     return false;
    //   }   
     

    // }

    // let cmdgrpcodelist: string[] = [];
    //   let cmdgrplist: string[] = [];
    //   let cmdtycodelist: string[] = [];
    //   let cmdtylist: string[] = [];      
    //   let startdatelist: string[] = [];
    //   let enddatelist: string[] = [];
    //   let commdityvariety: string[] = [];
    //   let grade: string[] = [];
    //   let comdtyinsurncval: string[] = [];

    //   for (let i = 0; i < this.f.length; i++) {
        
    //     cmdgrpcodelist.push(this.f.value[i].commoditygroup.split(":")[0]);
    //     cmdgrplist.push(this.f.value[i].commoditygroup.split(":")[1]);
    //     cmdtycodelist.push(this.f.value[i].commodity.split(":")[1]);
    //     cmdtylist.push(this.f.value[i].commodity.split(":")[2]);
    //     startdatelist.push(this.datef.format(this.f.value[i].applicablestartdate));
    //     enddatelist.push(this.datef.format(this.f.value[i].applicableenddate));        
    //     commdityvariety.push(this.f.value[i].Variety);
    //     grade.push(this.f.value[i].Grade);
    //     comdtyinsurncval.push(this.f.value[i].Comisurancevalue);
    //   }
      
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = this.ins.CompanyName.value;
    req.INPUT_02 = this.datef.format(this.ins.StartDate.value);
    req.INPUT_03 = this.datef.format(this.ins.EndDate.value);
    req.INPUT_04 = this.ins.PremiumAmount.value;
    req.INPUT_05 = this.ins.Description.value;
   //req.INPUT_06 = this.ins.WHtype.value;
    req.INPUT_07 = this.Waretypelist.join(',');
    

    // req.INPUT_08 = cmdgrpcodelist.join(',');
    // //req.INPUT_09 = cmdgrplist.join(',');
    // //req.INPUT_10 = cmdtylist.join(',');
    // req.INPUT_09 = cmdtycodelist.join(',');
    // req.INPUT_10 = commdityvariety.join(',');
    // req.INPUT_11 = grade.join(',');
    // req.INPUT_12 = comdtyinsurncval.join(',');
    // req.INPUT_13 = startdatelist.join(',');
    // req.INPUT_14 = enddatelist.join(',');


    req.INPUT_08 = this.ins.InsuranceType.value;
    req.INPUT_09 = this.ins.IPN.value;
    req.INPUT_10=this.UploadDocPath;
    req.INPUT_11 = this.ins.YPremiumAmount.value;
    req.USER_NAME = this.logUserName;
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "SaveInsuranceDetails").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Insurance Company Details Saved Successfully !!!", 'success');
        console.log(data);
        this.LoadInsurances();
        this.Warehousevalue=[];
        this.editModal.hide();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));

  }

  UpdateOutDetails() {
    this.issubmitted = true;

     
    
    // stop here if form is invalid
    if (this.InsForm.invalid) {
      return false;
    }

    if (this.ins.IsInsActive.value == "0" && !this.ins.InsRemarks.value) {
      Swal.fire('warning', "Remarks is Required ", 'warning');
      return false;
    }

    if (this.datef.GreaterDate(this.ins.StartDate.value, this.ins.EndDate.value)) {
      Swal.fire('warning', "End Date Shoud be greater than Start Date ", 'warning');
      return false;
    }
    



    
   
    // for (let i = 0; i < this.f.length; i++) {
    //   if (this.datef.GreaterDate(this.f.value[i].applicablestartdate, this.f.value[i].applicableenddate)) {
    //     Swal.fire('warning', "End Date Shoud be greater than Start Date", 'warning');
    //     return false;
    //   }   
     

    // }

    // let cmdgrpcodelist: string[] = [];
    //   let cmdgrplist: string[] = [];
    //   let cmdtycodelist: string[] = [];
    //   let cmdtylist: string[] = [];      
    //   let startdatelist: string[] = [];
    //   let enddatelist: string[] = [];
    //   let commdityvariety: string[] = [];
    //   let grade: string[] = [];
    //   let comdtyinsurncval: string[] = [];

    //   for (let i = 0; i < this.f.length; i++) {
        
    //     cmdgrpcodelist.push(this.f.value[i].commoditygroup.split(":")[0]);
    //     cmdgrplist.push(this.f.value[i].commoditygroup.split(":")[1]);
    //     cmdtycodelist.push(this.f.value[i].commodity.split(":")[1]);
    //     cmdtylist.push(this.f.value[i].commodity.split(":")[2]);
    //     startdatelist.push(this.datef.format(this.f.value[i].applicablestartdate));
    //     enddatelist.push(this.datef.format(this.f.value[i].applicableenddate));        
    //     commdityvariety.push(this.f.value[i].Variety);
    //     grade.push(this.f.value[i].Grade);
    //     comdtyinsurncval.push(this.f.value[i].Comisurancevalue);
    //   }


 



    
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 =this.masterID//this.ins.INS_CODE.value;
    req.INPUT_02 = this.datef.format(this.ins.StartDate.value);
   


    req.INPUT_05 = this.ins.Description.value;
    req.INPUT_04 = this.ins.PremiumAmount.value;
    req.INPUT_07 = this.Waretypelist.join(',');
    req.INPUT_03 = this.datef.format(this.ins.EndDate.value);

    req.INPUT_08 = this.ins.InsuranceType.value;
    req.INPUT_09 = this.ins.IPN.value;

    
   req.INPUT_10 = this.ins.IsInsActive.value;
   req.INPUT_11 = this.ins.InsRemarks.value;
   req.INPUT_12 = this.ins.INS_CODE.value;
   req.INPUT_13 = this.ins.YPremiumAmount.value;
    // req.INPUT_08 = cmdgrpcodelist.join(',');
    // //req.INPUT_09 = cmdgrplist.join(',');
    // //req.INPUT_10 = cmdtylist.join(',');
    // req.INPUT_09 = cmdtycodelist.join(',');
    // req.INPUT_10 = commdityvariety.join(',');
    // req.INPUT_11 = grade.join(',');
    // req.INPUT_12 = comdtyinsurncval.join(',');
    // req.INPUT_13 = startdatelist.join(',');
    // req.INPUT_14 = enddatelist.join(',');


    req.USER_NAME = this.logUserName;
    
    req.CALL_SOURCE = "WEB";

    this.service.postData(req, "UpdateInsuranceDetails").subscribe(data => {
      this.showloader = false;

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('success', "Insurance Company Details Saved Successfully !!!", 'success');
        console.log(data);
        this.LoadInsurances();
        this.editModal.hide();
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
  }

  AddInsurance() {
    this.modeltitle = "Add";
    this.Warehousevalue=[];  
    this.InsForm.reset();
    this.issubmitted = false;
    this.isEdit = false;
    this.wt="";
    // this.f.clear();
    // this.f.reset();
    // this.AddWHInsurnce();
    this.editModal.show();
  }
  disa:boolean=true;
  masterID:any;
  EditInsurance(row) {
    debugger;
    this.wt='';
    const data = row.data;
    // this.f.clear();
    // this.f.reset();
    this.Warehousevalue=[];
    this.Waretypelist=[];
  
    this.InsForm.reset();
    this.Warehousevalue = [];
    this.isEdit = true;
    this.issubmitted = false;
    this.modeltitle = "Edit";
    this.masterID="";
    this.ins.InsRemarks.setValue("");
    this.masterID=data.insurancE_COMPANY_ID;
    this.ins.INS_CODE.setValue(data.insurancE_ID);
    this.ins.CompanyName.setValue(data.insurancE_COMPANY_NAME);
    this.ins.Description.setValue(data.insurancE_DESCRIPTION);
    this.ins.StartDate.setValue(this.datef.parse2((data.insurancE_START_DATE ? data.insurancE_START_DATE : "").replace("T00:00:00", "")));
    this.ins.EndDate.setValue(this.datef.parse2((data.insurancE_END_DATE ? data.insurancE_END_DATE : "").replace("T00:00:00", "")));
    this.ins.PremiumAmount.setValue(data.insurancE_PREMIUM_AMOUNT);

    this.ins.YPremiumAmount.setValue(data.yearlY_PREMIUM_AMOUNT);

    this.ins.IPN.setValue(data.insurancE_POLICY_NO);
    this.ins.InsuranceType.setValue(data.insurancE_POLICY_TYPE); 
    
     
    this.ins.IsInsActive.setValue(data.iS_ACTIVE != 1 ? data.iS_ACTIVE.toString() : '1');
    this.ins.InsRemarks.setValue(data.remarks);

    this.fillWHinsurance(data.insurancE_ID);

    const req = new InputRequest();  
    req.INPUT_01 = data.insurancE_ID;
    req.INPUT_02 = "COMMODITY_INSURANCEVAL"
    this.service.postData(req, "GetInsuranceByID").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        console.log(data.Details);
        this.CmdtyinsugridApi.setRowData(data.Details);  
        
        
      }
    },
      error => console.log(error));





  }

  HistoryInsurance(row) {
    this.showloader = true;

    const req = new InputRequest();  
    if (row == 'all') {
      this.isEdit = true;
      req.INPUT_01 = null;
    }
    else {
      this.isEdit = false;
      req.INPUT_01 = row.data.insurancE_ID;
    }

    req.INPUT_02 = "INSURANCE";

    this.service.postData(req, "GetEmployeeHistory").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.ins_history = data.Details;
        this.historyModal.show();
      }

    },
      error => console.log(error));
  }

  ViewInsurance(row) {
    const data = row.data;

    this.vcname = data.insurancE_COMPANY_NAME;
    this.vdisc = data.insurancE_DESCRIPTION;
    this.vsdate = data.insurancE_START_DATE.replace("T00:00:00", "");
    this.vpno=data.insurancE_POLICY_NO;
    this.vedate = data.insurancE_END_DATE.replace("T00:00:00", "");
    this.vpamount = data.insurancE_PREMIUM_AMOUNT;
    this.vpremiamount=data.yearlY_PREMIUM_AMOUNT;
    this.vactive = data.iS_ACTIVE;
    data.insurancE_DOCUMENT ? (this.decryptFile2(data.insurancE_DOCUMENT, "view")) : "";
    this.vremarks = data.remarks;

    this.viewModal.show();
  }

  CloseEditModal() {
    this.editModal.hide();
    this.LoadInsurances();
  }
 
  fillWHinsurance(insuranceid)  {
   
    const req = new InputRequest();  
    this.wtype=[];
    req.INPUT_01 = insuranceid;
    req.INPUT_02 = "INSURANCE_WAREHOUSE"
    this.service.postData(req, "GetInsuranceByID").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.whlist=data.Details;
        this.selectedItems11 = [];

        for (let i = 0; i < data.Details.length; i++) {

          if(data.Details[i].insurancE_ID == insuranceid)
          {
            this.wtype.push(data.Details[i].warehousE_TYPE_NAME);
          } 
    
          //this.designation_type.push(this.getDropDownText_user(item.useR_NAME, this.UsersList)[0].officeR_DESIGNATION);
        }
        this.wt=this.wtype.join(',').toString();
        
       // this.AddWHInsurnce();
        this.editModal.show();

        for (var j = 0; j < data.Details.length; j++) {
          var distid = parseInt(data.Details[j].warehousE_CODE);

          this.selectedItems11.push({
            warehousE_CODE: data.Details[j].warehousE_CODE,
            warehousE_NAME: data.Details[j].warehousE_NAME
          });
        }

               
        
      }
    },
      error => console.log(error));




  }

  appendcomdity(i, comditygrupid:string)
  {
    this.Commoditylist = []; 
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = comditygrupid;
    req.INPUT_02 = "COMMODITY";
    this.service.postData(req, "GetCommodityGroup_Details").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Commoditylist = data.Details;
        
      }
    },

      error => console.log(error));
  }

  appendvarity(i,val,comditygrupid:string,comdityid:string,Varietyid:string)
  {

    const req = new InputRequest();  
   
    if (val == "VARIETY") {

     
      const req = new InputRequest();                     
      req.INPUT_01 = comditygrupid;
      req.INPUT_02 = comdityid
      req.INPUT_04 = val;
     
    }
    else {
     
      this.gradelist = [];
      req.INPUT_01 = comditygrupid;
      req.INPUT_02 = comdityid;
      req.INPUT_03 = Varietyid;
      req.INPUT_04 = val;
    }
    this.service.postData(req, "GetVariety_GradeList").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        if (val == "VARIETY")
          this.comd_vartylist = data.Details;
        else {
          this.gradelist = data.Details;

        }

        console.log(data.Details);

      }
      else {
        //Swal.fire('warning', data.StatusMessage, 'warning');
        console.log(data.StatusMessage);
        this.showloader = false;
      }

    },

      error => console.log(error));
  }

  // appendgrades(i,val,comditygrupid,comdityid,Varietyid)
  // {
  //   this.gradelist = [];
   
  //   if (this.f.value[i].Variety) {
  //     this.showloader = true;
  //     this.appendvarity(i, val,comditygrupid,comdityid,Varietyid)
  //   }
  // }
  wt:any;
  
  UsersList:any[];
  loaduserlist(id, pagid) {

    const req = new InputRequest();  
    req.INPUT_01 = 'DD';
    req.INPUT_02 = '175';
    this.service.postData(req, "GetPageAccessDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {

        this.UsersList = data.Details;
       
      }
      else {
        Swal.fire('warning', 'No Users Found', 'warning');
      }
    })


  }

  
  
  insurancelist:any[];
  GetInsurancelist() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = "INSURANCE_COMPANY";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.insurancelist = data.Details.filter(doc => doc.iS_ACTIVE == '1')
        this.showloader = false;

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));

  }

  
  seldocpath:any;
  seldoctype:any;
  seldoccat:any;
  preview:any;
  UploadDocType:any;
  message:any;
  progress:any;
  UploadDocPath:any;
  uploadFileM(event) {

    this.message = "";
    this.UploadDocType = "";
    this.seldocpath = "";
    this.seldoctype = "";
    this.UploadDocPath="";
    if (event.target.files && event.target.files[0]) {
      let filetype = event.target.files[0].type;
      let filesize = event.target.files[0].size;
      let doctype = "";
      if (event.target.files.length === 0) {
        return false;
      }
      if (filetype != 'application/pdf' && filetype != 'application/PDF') {
        Swal.fire('info', 'Please upload pdf files only', 'info');
        return false;
      }

      this.seldoccat = filetype;
      if (filetype == 'image/jpeg' || filetype == 'image/png')
        this.seldoctype = 'IMAGE';
      else
        this.seldoctype = 'PDF';

      if (filesize > 10485760) {
        Swal.fire('info', 'File size must be upto 10 MB', 'info');
        return false;
      }

      const reader = new FileReader();
      reader.onload = () => {
        if (this.seldoctype == "PDF") {
          const result = reader.result as string;
          const blob = this.service.s_sd((result).split(',')[1], this.seldoccat);
          const blobUrl = URL.createObjectURL(blob);
          this.seldocpath = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
        }
        else {
          this.seldocpath = reader.result as string;
          this.preview = this.seldocpath;
        }

      }
      reader.readAsDataURL(<File>event.target.files[0])

      let fileToUpload = <File>event.target.files[0];
      const formData = new FormData();


      formData.append('file', fileToUpload, fileToUpload.name);

      formData.append('regid', "HTContracts");
      formData.append('category', "HTContracts");
      formData.append('pagename', "HTContracts");

      this.service.encryptUploadFile(formData, "EncryptFileUpload")
        .subscribe(event => {
          if (event.status == '500') {
            this.showloader = false;
            this.seldocpath = '';
           // this.progressbar = false;
            Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
            return;
          }
          else {
          if (event.type === HttpEventType.UploadProgress)

            this.progress = Math.round(100 * event.loaded / event.total);
          else if (event.type === HttpEventType.Response) {
            this.message = 'Upload success.';
            this.UploadDocType = this.seldoctype;

            this.uploadFinished(event.body);
          }
        }

        });
    }
  }

  
  public uploadFinished = (event) => {
    this.UploadDocPath = event.fullPath;
  }

  Docpriview(val) {
 
    this.previewModal.show();

  }
  mapdocumentpath:any;

  decryptFile2(filepath, Doctype) {
    if (filepath) {
      this.service.decryptFile(filepath, "DecryptFile")
        .subscribe(data => {

          if (Doctype == "view") {

            const blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");
            const blobUrl = URL.createObjectURL(blob);
            this.mapdocumentpath = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
            

          }
          

        },
          error => {
            console.log(error);
          
            this.mapdocumentpath = "";

          });
    }
    else
       {}
  }
  insuranceTypelist:any[];
  GetIPTlist() {

    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = "POLICY_TYPE";
    this.service.postData(req, "GetMasterDetails").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.insuranceTypelist = data.Details;
 
        this.showloader = false;
         
      }
      else {
 
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }


    },
      error => console.log(error));
  }
  


  @ViewChild('table1') table1: ElementRef;
  generateHTMLTableWithHighlight1(): string {
    const table = this.table1.nativeElement;
    const rows = table.getElementsByTagName('tr');

    for (let i = 0; i < rows.length; i++) {
      const cells = rows[i].getElementsByTagName('td');
      const cellsh = rows[i].getElementsByTagName('th');
      for (let j = 0; j < cells.length; j++) {
        //cells[j].style.backgroundColor = 'grey';
        cells[j].style.border = '1px solid black';// Change color as per preference
        if (j != 0) {
          cells[j].style.textAlign = 'left';
        }
      }
      for (let j = 0; j < cellsh.length; j++) {
        cellsh[j].style.backgroundColor = '#808080';
        cellsh[j].style.color = 'white';
        cellsh[j].style.border = '1px solid black';// Change color as per preference
      }
    }

    return table.outerHTML;
  }
  ExportDataAsExcel1(): void {
      const htmlTable = this.generateHTMLTableWithHighlight1();
      const blob = new Blob([htmlTable], { type: 'application/vnd.ms-excel' });
      const url = URL.createObjectURL(blob);
  
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Insurance_Company_Details.xls';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      window.location.href = this.service.sidemenuurl + '/Insurance';
  }

}
