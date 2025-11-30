import { Component, OnInit, ViewChild } from '@angular/core';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { AgGridAngular } from 'ag-grid-angular';
import { ModalDirective } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-hrdashboard-moreinfo',
  templateUrl: './hrdashboard-moreinfo.component.html',
  styleUrls: ['./hrdashboard-moreinfo.component.css']
})
export class HRDashboardMoreinfoComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");

  showloader: boolean = true;
  public components;
  public defaultColDef;
  gridApi: any;
  gridColumnApi: any;
  frameworkComponents: any;
  dynamicheader = [];
  DynamicData: any[];
  Childerndata1 = [];
  Childerndata2 = [];
  Childerndata3=[];
  Childerndata4=[];
  GridFill: any[];
  GridFillRowData: any[] = [];
  level: any = 1;
  lvlRegioncode: any;
  lvlDistcode: any;
  lvlWHcode: any;
  typeval: any;
  officetype: any;
  iconname: any;
  pdfbtn: boolean = false;
  @ViewChild('agGrid') agGrid: AgGridAngular;
  
  @ViewChild('Leavemodal') public Leavemodal: ModalDirective;
  columnDefsM = [
    { headerName: '#',unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Application ID', width: 100, field: 'applicatioN_ID' },
    { headerName: 'Emp Name', width: 150, field: 'emP_NAME' },
    { headerName: 'Designation ', width: 100, field: 'designation' },
    { headerName: 'From Date', width: 100, field: 'froM_DATE' },
    { headerName: 'To Date', width: 100, field: 'tO_DATE' },
    { headerName: 'Leave Type', width: 200, field: 'leavE_TYPE' },
    { headerName: 'Mobile No', width: 100, field: 'mobilE_NUMBER' },
    { headerName: "No Of Days", width: 100, field: 'nO_OF_DAYS' },
    { headerName: "Reason", width: 250, field: 'reason' },
    { headerName: 'Reporting Officer', width: 100, field: 'reportinG_OFFICER' },
    { headerName: 'Status', width: 100, field: 'status' },
    
    { headerName: 'Work Location', width: 100, field: 'worK_LOCATION' },
    { headerName: 'Applied Date', width: 100, field: 'applieD_DATE' },
    { headerName: 'Balanced Leave', width: 100, field: 'balancE_OF_LEAVE' },

     

    
  ];
  
  constructor(
    private service: CommonServices,
    private router: Router,
    private formBuilder: FormBuilder,
    private datef: CustomDateParserFormatter,
  ) {

    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
    }

    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      },

    };


    this.defaultColDef = {
      unSortIcon: true,
      editable: false,
      sortable: true,
      //flex: 1,
      minWidth: 60,
      filter: true,
      floatingFilter: true,
      wrapText: true,
      autoHeight: true,
      resizable: true,
      suppressMenu: true,
      floatingFilterComponentParams: {
        suppressFilterButton: true,
        color: 'green',
      },
    };


  }

  Head:boolean=false;
  ngOnInit(): void {
    this.typeval = sessionStorage.getItem("typeval");
    this.iconname = sessionStorage.getItem("Iconename");
    debugger
    this.MoreDetails(this.typeval, null, null, null);
    if(sessionStorage.getItem("logUserworkLocationName") =="Head Office" )
    {
     this.Head = true;
     //this.LoadDetails();
    }
  }

  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    params.api.setRowData();

  }
  DailyOccupancyDetails:any[];
  gridApiM:any;
  gridColumnApiM:any;
  BindDataM(params) {
    this.gridApiM = params.api;
    this.gridColumnApiM = params.columnApi;
    params.api.setRowData(this.DailyOccupancyDetails);

  }

  methodname:any;
  MoreDetails(val, Rcode, Dcode, WHcode) {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = val;
    req.INPUT_02 = this.level == "2" ? Rcode : this.level == "3" ? Rcode : this.level == "4" ? Rcode : this.level == "5" ? WHcode : null;
    req.INPUT_03 = Dcode;
    req.INPUT_04 = this.logUserName;
    if(val == "LATE_ATTENDANCE_ABSTRACT" || val=="LATE_ATTENDANCE_MORE_INFO")
    {
    this.methodname="AttendanceLateRegister";
    if(this.level == "2")
    {
      req.TYPEID="LATE_ATTENDANCE_MORE_INFO";
    }
    else{
    req.TYPEID="LATE_ATTENDANCE_ABSTRACT";
    }
    }
    else
    {
      this.methodname="HRDashboardData";
    }
    this.service.postData(req,  this.methodname).subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn = true;
        if (val == "STATE_EMP_DETAILS" || val == "DISTRICT_LEVEL_EMP_DETAILS" || val == "WAREHOUSE_LEVEL_EMP_DETAILS"
          || val == "DETAILED_LEVEL_EMP_DETAILS" || val == "STATE_MEDICAL_REIMBURSMENT_DETAILS"
          || val=="DISTRICT_MEDICAL_REIMBURSMENT_DETAILS" || val=="WAREHOUSE_MEDICAL_REIMBURSMENT_DETAILS"
          || val=="DETAILED_MEDICAL_REIMBURSMENT_DETAILS" || val=="STATE_EMP_ATTENDANCE" || val=="DISTRICT_EMP_ATTENDANCE"
          || val=="WAREHOUSE_EMP_ATTENDANCE" || val=="DETAILED_EMP_ATTENDANCE" || val=="STATE_LEAVE_DETAILS"
          || val=="DISTRICT_LEAVE_DETAILS" || val=="WAREHOUSE_LEAVE_DETAILS" || val=="DETAILED_LEAVE_DETAILS"
          || val=="STATE_LOAN_DETAILS" || val=="DISTRICT_LOAN_DETAILS" || val=="WAREHOUSE_LOAN_DETAILS" 
          || val=="DETAILED_LOAN_DETAILS" || val=="RETIRED_EMP_MORE_INFO"|| val=="LATE_ATTENDANCE_ABSTRACT" || val=="LATE_ATTENDANCE_MORE_INFO") {
          this.GridFillRowData = [];
          this.DynamicData = [];
          this.GridFillRowData = data.Details;
          this.dynamicheader = [];
          this.Childerndata1 = [];
          this.Childerndata2 = [];
          this.Childerndata3=[];
          this.Childerndata4=[];
          var res = data.Details;
          for (var i = 0; i < res.length; i++) {
            for (var key in res[i]) {
              if (key.charAt(0).toUpperCase() + key.slice(1) != key) {
                res[i][key.charAt(0).toUpperCase() + key.slice(1)] = res[i][key];
                delete res[i][key]
              }
            }
          }

          this.DynamicData = this.GridFillRowData[0];
          let keys = Object.keys(this.DynamicData);
          keys.forEach((keyval, i) => {
            if (keyval != null && keyval != undefined) {
              if (keyval == "Sno" && this.level != "5") {
                this.dynamicheader.push({
                  headerName: keyval, field: keyval, pinned: 'left', width: '60px',
                })

              }
              else if ((keyval == "Region Name" || keyval == "District Name" || keyval == "Warehouse Name" || keyval == "Office") && this.level != "5") {
                this.dynamicheader.push({
                  headerName: keyval, field: keyval, pinned: 'left', width: '150px',
                  onCellClicked: this.makeCellClicked.bind(this),
                  cellRenderer: function (params) {
                    return params.value != "TOTAL" ? '<u style="color:blue;cursor:pointer">' + params.value + '</u>' : params.value;
                  }
                })
              }
              else if (keyval == "Region Code" || keyval == "Office Code" || keyval == "District Code" || keyval == "Warehouse Code") {
                this.dynamicheader.push({
                  headerName: keyval, field: keyval, hide: true, width: '150px',
                })
              }
              else {
                if(val == "STATE_EMP_DETAILS" || val == "DISTRICT_LEVEL_EMP_DETAILS" || val == "WAREHOUSE_LEVEL_EMP_DETAILS"
                  || val == "DETAILED_LEVEL_EMP_DETAILS" || val == "STATE_MEDICAL_REIMBURSMENT_DETAILS"
                  || val=="DISTRICT_MEDICAL_REIMBURSMENT_DETAILS" || val=="WAREHOUSE_MEDICAL_REIMBURSMENT_DETAILS"
                  || val=="DETAILED_MEDICAL_REIMBURSMENT_DETAILS" || val=="STATE_LOAN_DETAILS" || val=="DISTRICT_LOAN_DETAILS" || val=="WAREHOUSE_LOAN_DETAILS" 
                  ) {
                  if (keyval != "Sno" && keyval != "No Of Warehouses" && keyval!="Total No Of Employees" && this.level != 5) {
                    this.Childerndata1.push({ headerName: keyval, field: keyval, width: '150px'})
                  }
                  else {
                    this.dynamicheader.push({ headerName: keyval, field: keyval, width: '150px' });
                  }

                }               
               
                else if(val=="STATE_LEAVE_DETAILS"|| val=="DISTRICT_LEAVE_DETAILS" || val=="WAREHOUSE_LEAVE_DETAILS")
                {
                  if (keyval != "Sno" && keyval != "No Of Warehouses" && keyval!="Total No Of Employees" && this.level != 5) {
                    let headerkeyval
                    if (keyval.includes('1')) {

                      keyval.includes('1') ? headerkeyval = keyval.slice(0, -1) : keyval;
                      this.Childerndata2.push({ headerName: headerkeyval, field: keyval, width: "150px" });
                    }
                    else if(keyval.includes('2'))
                    {
                      keyval.includes('2') ? headerkeyval = keyval.slice(0, -1) : keyval;
                      this.Childerndata3.push({ headerName: headerkeyval, field: keyval, width: "150px" });
                    }
                    else if(keyval.includes('3'))
                    {
                      keyval.includes('3') ? headerkeyval = keyval.slice(0, -1) : keyval;
                      this.Childerndata4.push({ headerName: headerkeyval, field: keyval, width: "150px" });
                    }
                    else {
                      this.Childerndata1.push({ headerName: keyval, field: keyval, width: "150px" });
                    }
                  }
                  else {
                    this.dynamicheader.push({ headerName: keyval, field: keyval, width: '150px' });
                  }
                }
                else {
                  this.dynamicheader.push({ headerName: keyval, field: keyval, width: '150px' });
                }
              }
            }
          });


          //---Mutiple Headers for different ICONS
          if (val == "STATE_EMP_DETAILS" || val == "DISTRICT_LEVEL_EMP_DETAILS" || val == "WAREHOUSE_LEVEL_EMP_DETAILS"
            ){

            this.dynamicheader.push({
              headerName: 'Total No. of Employees',
              children: this.Childerndata1

            });

          }
          else if(val == "STATE_MEDICAL_REIMBURSMENT_DETAILS" || val=="DISTRICT_MEDICAL_REIMBURSMENT_DETAILS" || val=="WAREHOUSE_MEDICAL_REIMBURSMENT_DETAILS")
          {
            this.dynamicheader.push({
              headerName: 'Medical Reimbursement Requests',
              children: this.Childerndata1

            });

          }
          else if(val=="STATE_LEAVE_DETAILS" || val=="DISTRICT_LEAVE_DETAILS" || val=="WAREHOUSE_LEAVE_DETAILS")
          {
            this.dynamicheader.push({
              headerName: "Leaves Applied", 
              children:this.Childerndata1
            });
            this.dynamicheader.push({
              headerName: "Leaves Approved", 
              children: this.Childerndata2
            });
            
            this.dynamicheader.push({
              headerName: "Leaves Rejected/Cancelled", 
              children: this.Childerndata3
            });
            this.dynamicheader.push({
              headerName: "Leaves Pending", 
              children: this.Childerndata4
            });



          }
          else if(val=="STATE_LOAN_DETAILS" || val=="DISTRICT_LOAN_DETAILS" || val=="WAREHOUSE_LOAN_DETAILS")
          {
            this.dynamicheader.push({
              headerName: 'Loan Details',
              children: this.Childerndata1

            });
          }
          

          
          this.gridApi.setColumnDefs(this.dynamicheader);
          this.gridApi.setRowData(this.GridFillRowData);

        }

      }
      else {
        this.pdfbtn = false;
        let i = this.level;
        i--;
        this.level = i;
        Swal.fire("info", data.StatusMessage, "info")
      }


    },
      error => console.log(error));

  }

  makeCellClicked(event) {
    debugger;
    if (event.node.selected == true) {
      let i = this.level;
      i++;
      this.level = i;
      this.lvlRegioncode = event.node.data["Region Code"];
      this.lvlDistcode = event.node.data["District Code"];
      this.lvlWHcode = event.node.data["Warehouse Code"];
      this.officetype = event.node.data["Office Code"];

      if (this.typeval == "STATE_EMP_DETAILS") {
        if (this.level == "2")
          this.MoreDetails("STATE_EMP_DETAILS", this.officetype, null, null);
        else if (this.level == "3")
          this.MoreDetails("DISTRICT_LEVEL_EMP_DETAILS", this.lvlRegioncode, null, null);
        else if (this.level == "4")
          this.MoreDetails("WAREHOUSE_LEVEL_EMP_DETAILS", this.lvlRegioncode, this.lvlDistcode, null);
        else if (this.level == "5")
          this.MoreDetails("DETAILED_LEVEL_EMP_DETAILS", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);

      }      
      else if (this.typeval == "STATE_MEDICAL_REIMBURSMENT_DETAILS") {
        if (this.level == "2")
          this.MoreDetails("STATE_MEDICAL_REIMBURSMENT_DETAILS", this.officetype, null, null);
        else if (this.level == "3")
          this.MoreDetails("DISTRICT_MEDICAL_REIMBURSMENT_DETAILS", this.lvlRegioncode, null, null);
        else if (this.level == "4")
          this.MoreDetails("WAREHOUSE_MEDICAL_REIMBURSMENT_DETAILS", this.lvlRegioncode, this.lvlDistcode, null);
        else if (this.level == "5")
          this.MoreDetails("DETAILED_MEDICAL_REIMBURSMENT_DETAILS", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);

      }

      else if (this.typeval == "STATE_EMP_ATTENDANCE") {
        if (this.level == "2")
          this.MoreDetails("STATE_EMP_ATTENDANCE", this.officetype, null, null);
        else if (this.level == "3")
          this.MoreDetails("DISTRICT_EMP_ATTENDANCE", this.lvlRegioncode, null, null);
        else if (this.level == "4")
          this.MoreDetails("WAREHOUSE_EMP_ATTENDANCE", this.lvlRegioncode, this.lvlDistcode, null);
        else if (this.level == "5")
          this.MoreDetails("DETAILED_EMP_ATTENDANCE", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);

      }      
      else if (this.typeval == "STATE_LEAVE_DETAILS") {
        if (this.level == "2")
          this.MoreDetails("STATE_LEAVE_DETAILS", this.officetype, null, null);
        else if (this.level == "3")
          this.MoreDetails("DISTRICT_LEAVE_DETAILS", this.lvlRegioncode, null, null);
        else if (this.level == "4")
          this.MoreDetails("WAREHOUSE_LEAVE_DETAILS", this.lvlRegioncode, this.lvlDistcode, null);
        else if (this.level == "5")
          this.MoreDetails("DETAILED_LEAVE_DETAILS", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);

      }
      else if (this.typeval == "STATE_LOAN_DETAILS") {
        if (this.level == "2")
          this.MoreDetails("STATE_LOAN_DETAILS", this.officetype, null, null);
        else if (this.level == "3")
          this.MoreDetails("DISTRICT_LOAN_DETAILS", this.lvlRegioncode, null, null);
        else if (this.level == "4")
          this.MoreDetails("WAREHOUSE_LOAN_DETAILS", this.lvlRegioncode, this.lvlDistcode, null);
        else if (this.level == "5")
          this.MoreDetails("DETAILED_LOAN_DETAILS", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);

      }
      else if (this.typeval == "STATE_LOAN_DETAILS") {
        if (this.level == "2")
          this.MoreDetails("STATE_LOAN_DETAILS", this.officetype, null, null);
        else if (this.level == "3")
          this.MoreDetails("DISTRICT_LOAN_DETAILS", this.lvlRegioncode, null, null);
        else if (this.level == "4")
          this.MoreDetails("WAREHOUSE_LOAN_DETAILS", this.lvlRegioncode, this.lvlDistcode, null);
        else if (this.level == "5")
          this.MoreDetails("DETAILED_LOAN_DETAILS", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);

      }
      else if (this.typeval == "LATE_ATTENDANCE_ABSTRACT") {
        if (this.level == "2")
          this.MoreDetails("LATE_ATTENDANCE_MORE_INFO", this.officetype, null, null);
       
  
        else if (this.level == "1")
          this.MoreDetails("LATE_ATTENDANCE_ABSTRACT", null, null, null)
      }
      // else if (this.typeval == "LATE_ATTENDANCE_MORE_INFO") {
      //   if (this.level == "1")
      //     this.MoreDetails("LATE_ATTENDANCE_ABSTRACT", this.officetype, null, null);
       
  
      //   else if (this.level == "2")
      //     this.MoreDetails("LATE_ATTENDANCE_MORE_INFO", this.officetype, null, null)
      // }

    }

  }

  Back() {
    let i = this.level;
    i--;
    this.level = i;
    if (this.typeval == "STATE_EMP_DETAILS") {
      if (this.level == "2")
        this.MoreDetails("STATE_EMP_DETAILS", this.officetype, null, null);
      else if (this.level == "3")
        this.MoreDetails("DISTRICT_LEVEL_EMP_DETAILS", this.lvlRegioncode, null, null);
      else if (this.level == "4")
        this.MoreDetails("WAREHOUSE_LEVEL_EMP_DETAILS", this.lvlRegioncode, this.lvlDistcode, null);
      else if (this.level == "5")
        this.MoreDetails("DETAILED_LEVEL_EMP_DETAILS", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);

      else if (this.level == "1")
        this.MoreDetails("STATE_EMP_DETAILS", null, null, null)
    }
    else if (this.typeval == "STATE_MEDICAL_REIMBURSMENT_DETAILS") {
      if (this.level == "2")
        this.MoreDetails("STATE_MEDICAL_REIMBURSMENT_DETAILS", this.officetype, null, null);
      else if (this.level == "3")
        this.MoreDetails("DISTRICT_MEDICAL_REIMBURSMENT_DETAILS", this.lvlRegioncode, null, null);
      else if (this.level == "4")
        this.MoreDetails("WAREHOUSE_MEDICAL_REIMBURSMENT_DETAILS", this.lvlRegioncode, this.lvlDistcode, null);
      else if (this.level == "5")
        this.MoreDetails("DETAILED_MEDICAL_REIMBURSMENT_DETAILS", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);

      else if (this.level == "1")
        this.MoreDetails("STATE_MEDICAL_REIMBURSMENT_DETAILS", null, null, null)
    }
    else if (this.typeval == "STATE_EMP_ATTENDANCE") {
      if (this.level == "2")
        this.MoreDetails("STATE_EMP_ATTENDANCE", this.officetype, null, null);
      else if (this.level == "3")
        this.MoreDetails("DISTRICT_EMP_ATTENDANCE", this.lvlRegioncode, null, null);
      else if (this.level == "4")
        this.MoreDetails("WAREHOUSE_EMP_ATTENDANCE", this.lvlRegioncode, this.lvlDistcode, null);
      else if (this.level == "5")
        this.MoreDetails("DETAILED_EMP_ATTENDANCE", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);

      else if (this.level == "1")
        this.MoreDetails("STATE_EMP_ATTENDANCE", null, null, null)
    }
    else if (this.typeval == "STATE_LEAVE_DETAILS") {
      if (this.level == "2")
        this.MoreDetails("STATE_LEAVE_DETAILS", this.officetype, null, null);
      else if (this.level == "3")
        this.MoreDetails("DISTRICT_LEAVE_DETAILS", this.lvlRegioncode, null, null);
      else if (this.level == "4")
        this.MoreDetails("WAREHOUSE_LEAVE_DETAILS", this.lvlRegioncode, this.lvlDistcode, null);
      else if (this.level == "5")
        this.MoreDetails("DETAILED_LEAVE_DETAILS", this.lvlRegioncode, this.lvlDistcode, this.lvlWHcode);

      else if (this.level == "1")
        this.MoreDetails("STATE_LEAVE_DETAILS", null, null, null)
    }

    else if (this.typeval == "LATE_ATTENDANCE_ABSTRACT") {
      if (this.level == "2")
        this.MoreDetails("LATE_ATTENDANCE_MORE_INFO", this.officetype, null, null);
     

      else if (this.level == "1")
        this.MoreDetails("LATE_ATTENDANCE_ABSTRACT", null, null, null)
    }
    // else if (this.typeval == "LATE_ATTENDANCE_MORE_INFO") {
    //   if (this.level == "2")
    //     this.MoreDetails("LATE_ATTENDANCE_ABSTRACT", this.officetype, null, null);
     

    //   else if (this.level == "1")
    //     this.MoreDetails("LATE_ATTENDANCE_MORE_INFO", null, null, null)
    // }

  }

  hideWHMoreDetails() {
    this.level = "1";

  }
  ExportToExcel() {
    this.gridApi.exportDataAsCsv();
  }


  
  
  istable:boolean =false;
  pdfbtn1:boolean = false;
  LoadDetails() {
    this.DailyOccupancyDetails =[];
    this.showloader = true;
    const req = new InputRequest(); 
    req.TYPEID = "GET_LEAVES";
    req.DIRECTION_ID="37";
    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.pdfbtn1 = true;
        this.DailyOccupancyDetails = data.Details;
        this.gridApiM.setRowData(this.DailyOccupancyDetails);
        this.Leavemodal.show();
        

      }
      else {
        this.pdfbtn1 = false;
        this.Leavemodal.hide();
        this.gridApiM.setRowData(this.DailyOccupancyDetails);
       
      }

    },
      error => console.log(error));


  }

  ExportToExcel2() {
    this.gridApiM.exportDataAsCsv();
  }



}
