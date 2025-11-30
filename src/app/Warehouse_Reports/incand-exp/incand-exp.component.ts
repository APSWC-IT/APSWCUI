import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { FormGroup, FormBuilder, FormArray, Validators, FormControl } from '@angular/forms';
import * as XLS from 'xlsx';


@Component({
  selector: 'app-incand-exp',
  templateUrl: './incand-exp.component.html',
  styleUrls: ['./incand-exp.component.css']
})
export class INCandExpComponent implements OnInit {


  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  logUserName: string = sessionStorage.getItem("logUserCode");
  isLoggedIn: string = sessionStorage.getItem("isLoggedIn");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  logUserworkLocationName = sessionStorage.getItem("logUserworkLocationName");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserSectionID: string = sessionStorage.getItem("logUserSectionID");

  @ViewChild('IandETypeModal') public IandETypeModal: ModalDirective;
  @ViewChild('IandEApproveModal') public IandEApproveModal: ModalDirective;
  @ViewChild('IandEStatementModal') public IandEStatementModal: ModalDirective;
  @ViewChild('IandEApproveModalView') public IandEApproveModalView: ModalDirective;
  @ViewChild('IandEApproveModalViewReg') public IandEApproveModalViewReg: ModalDirective;
  @ViewChild('IandEModal') public IandEModal: ModalDirective;
  @ViewChild('IandERegionModal') public IandERegionModal: ModalDirective;
  @ViewChild('IandEOverAllModal') public IandEOverAllModal: ModalDirective;

  IandEForm: FormGroup;
  IEApprovalForm: FormGroup;
  IEApprovalFormReg: FormGroup;
  GetIEForm: FormGroup;
  GetRegionForm: FormGroup;
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  constructor(private service: CommonServices, private router: Router, private formBuilder: FormBuilder, private ElementRef: ElementRef) { }

  ngOnInit(): void {
    this.IandEForm = this.formBuilder.group({
      IandETypeName: [null],
      IandETypeID: [null],
      IandETypeStatus: [null],
      Trx: [null],
    });

    this.GetIEForm = this.formBuilder.group({
      month: [null, Validators.required],
      year: [null, Validators.required],
      WHType: [null, Validators.required],
    });


    this.GetRegion = this.formBuilder.group({
      month: [null, Validators.required],
      year: [null, Validators.required],
      Region: [null, Validators.required],
      FYear: [null, Validators.required],
    });

    this.GetRegionForm = this.formBuilder.group({
      month: [null, Validators.required],
      year: [null, Validators.required],
      Region: [null, Validators.required],
      FYear: [null, Validators.required],
      IEArray: new FormArray([
        this.formBuilder.group({
          ItemName: [null, Validators.required],
          ItemID: [null, Validators.required],
          ItemVal: [null, Validators.required],
          ItemCumVal: [null, Validators.required],
          RegVal: [null, Validators.required],
          RegCumVal: [null, Validators.required],
          TotVal: [null, Validators.required],
          TotCumVal: [null, Validators.required],
        })
      ])
    });


    this.IEApprovalFormReg = this.formBuilder.group({
      month: [null, Validators.required],
      year: [null, Validators.required],
      Region: [null, Validators.required],
      FYear: [null, Validators.required],
      IEArray: new FormArray([
        this.formBuilder.group({
          ItemName: [null, Validators.required],
          ItemID: [null, Validators.required],
          ItemVal: [null, Validators.required],
          ItemCumVal: [null, Validators.required],
          RegVal: [null, Validators.required],
          RegCumVal: [null, Validators.required],
          TotVal: [null, Validators.required],
          TotCumVal: [null, Validators.required],
        })
      ])
    });

    this.IEForm = this.formBuilder.group({
      month: [null, Validators.required],
      year: [null, Validators.required],
      StorageArea: [null, Validators.required],
      Capacity: [null, Validators.required],
      Region: [null, Validators.required],
      District: [null, Validators.required],
      IEArray: new FormArray([
        this.formBuilder.group({
          ItemName: [null, Validators.required],
          ItemID: [null, Validators.required],
          ItemVal: [null, Validators.required],
          ItemCumVal: [null, Validators.required],
        })
      ])
    });
    this.IEApprovalForm = this.formBuilder.group({
      month: [null, Validators.required],
      year: [null, Validators.required],
      StorageArea: [null, Validators.required],
      Capacity: [null, Validators.required],
      Region: [null, Validators.required],
      District: [null, Validators.required],
      IEArray: new FormArray([
        this.formBuilder.group({
          ItemName: [null, Validators.required],
          ItemID: [null, Validators.required],
          ItemVal: [null, Validators.required],
          ItemCumVal: [null, Validators.required],
        })
      ])
    });
    this.GetIandETypeList();
    this.loadCapacity();
    this.LoadMonths();
    this.LoadYears();
    this.GetDistricts();
    //this.IandEReportFinal();
    //this.IandEReport();
  }

  get IandE() { return this.IandEForm.controls }
  get IandEApp() { return this.IEApprovalForm.controls }
  get IandEAppReg() { return this.IEApprovalFormReg.controls }
  get IEF() { return this.IEForm.controls; }
  get IEA() { return this.IEF.IEArray as FormArray; }
  get IEAP() { return this.IandEApp.IEArray as FormArray; }
  get IEAPReg() { return this.IandEAppReg.IEArray as FormArray; }
  get IEGet() { return this.GetIEForm.controls; }
  get REGet() { return this.GetRegionForm.controls; }
  get REArrayGET() { return this.REGet.IEArray as FormArray; }


  AddIandEType() {
    this.IandETypeModal.show();
    this.GetIandETypeList();
  }
  showloader: boolean = false;
  IandETypelist: any;
  GetIandETypeList() {
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "55";
    req.TYPEID = "INCOME_MASTER_GET";
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.IandETypelist = data.Details;
        this.showloader = false;
        this.LoadArrayContent();

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));

  }


  AddIandEInsType() {
    this.isIandEEdit = false;
    this.IandEForm.reset();
    this.IandETypeModal.hide();
    this.IandEModal.show();
  }


  IandEEditBool: boolean = false;
  IandESubmit() {

    this.showloader = true;
    const req = new InputRequest();
    if (this.isIandEEdit) {
      req.DIRECTION_ID = "55";
      req.TYPEID = "102";
      req.INPUT_01 = this.IandEForm.controls.IandETypeName.value;
      req.INPUT_02 = this.IandEForm.controls.Trx.value;
      req.INPUT_03 = this.IandEForm.controls.IandETypeStatus.value;
    }
    else {
      req.DIRECTION_ID = "55";
      req.TYPEID = "101";
      req.INPUT_02 = this.IandEForm.controls.IandETypeName.value;
    }
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      //this.IandETypelist = data.result;
      if (data.StatusCode == "100") {
        this.GetIandETypeList();
        this.IandEModal.hide();
        this.IandEForm.reset();
        this.IandETypeModal.show();
        Swal.fire("success", "Data Updated Successfully", "success");
        this.showloader = false;
      }
      else {
        this.IandEModal.hide();
        this.IandEForm.reset();
        this.IandETypeModal.show();
        Swal.fire("info", "Data Updation Failed", "info");
        this.showloader = false;
      }
    },
      error => console.log(error));
  }

  isIandEEdit: boolean = false;
  IandETypeEdit(trxId, Name, Status,) {
    this.isIandEEdit = true;
    this.IandEModal.show();
    this.IandETypeModal.hide();
    this.IandEEditBool = true;
    const req = new InputRequest();
    this.IandE.Trx.setValue(trxId);
    this.IandE.IandETypeName.setValue(Name);
    this.IandE.IandETypeStatus.setValue(Status);
  }

  IandEclose() {
    this.IandEEditBool = false;
    this.IandEModal.hide();
    this.IandETypeModal.show();
  }




  mothlist: any[];
  yearlist: any[];


  LoadMonths() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = 'Months';
    //req.INPUT_02 = this.workLocationCode;  
    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.mothlist = data.Details;
      }
    },
      error => console.log(error));
  }

  LoadYears() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = 'Years';


    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.yearlist = data.Details;
      }
    },
      error => console.log(error));
  }


  isSubmit: boolean = false;

  IEForm: FormGroup;
  SaveIandE() {
    this.isSubmit = true;
    if (!this.IEF.year.value) {
      Swal.fire("info", "Please select year", "info"); return false;
    }

    if (!this.IEF.month.value) {
      Swal.fire("info", "Please select month", "info"); return false;
    }



    if (!this.IEF.Capacity.value) {
      Swal.fire("info", "Please enter capacity", "info"); return false;
    }
    if (!this.IEF.StorageArea.value) {
      Swal.fire("info", "Please enter storage area", "info"); return false;
    }
    debugger
    for (let i = 1; i < 42; i++) {
      if (i != 13 && i != 14) {
        if(this.IEA.value[i].ItemVal != 0)
        {
          if (this.IEA.value[i].ItemVal == null || this.IEA.value[i].ItemVal == '') {
            Swal.fire("info", "Please enter current month values for ''" + this.IEA.value[i].ItemName + "''", "info"); return false;
          }
        }
      }
    }

    let ItemIdlist: string[] = [];
    let ItemNAmelist: string[] = [];
    let ItemVal: string[] = [];
    let ItemCumVal: string[] = [];
    this.showloader = true;
    for (let i = 0; i < this.IEA.length; i++) {
      ItemIdlist.push(this.IEA.value[i].ItemID);
      ItemNAmelist.push(this.IEA.value[i].ItemName);
      ItemVal.push(this.IEA.value[i].ItemVal == "" || this.IEA.value[i].ItemVal == null ? 0 : this.IEA.value[i].ItemVal);
      ItemCumVal.push(this.IEA.value[i].ItemCumVal);
    }
    const req = new InputRequest();
    req.TYPEID = "103";
    req.DIRECTION_ID = "55";
    req.INPUT_01 = this.workLocationCode;
    req.INPUT_02 = this.IEF.StorageArea.value;
    req.INPUT_03 = this.IEF.Capacity.value;
    req.INPUT_04 = this.IEF.month.value;
    req.INPUT_05 = this.IEF.year.value;
    req.INPUT_06 = ItemIdlist.join(',');
    req.INPUT_07 = ItemVal.join(',');
    req.INPUT_08 = ItemCumVal.join(',');
    req.INPUT_09 = this.IEF.District.value;
    req.INPUT_10 = this.IEF.Region.value;
    req.INPUT_11 = this.financialYear;
    req.INPUT_12 = this.RegionName;
    req.INPUT_13 = this.WarehouseName;
    req.INPUT_14 = this.DistrictName;

    this.service.postData(req, "DepartmentReports").subscribe(data => {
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

  LoadArrayContent() {
    debugger
    if (this.IandETypelist.length > 0) {
      this.IEA.clear();
      for (let i = 0; i < this.IandETypelist.length; i++) {
        this.IEA.push(this.formBuilder.group({

          ItemName: [null, Validators.required],
          ItemID: [null, Validators.required],
          ItemVal: [null, Validators.required],
          ItemCumVal: [null, Validators.required],

        }));
        if (this.AVGGetlist.length > 0) {
          this.IEA.controls[i].patchValue({
            ItemName: this.IandETypelist[i].incomE_NAME,
            ItemID: this.IandETypelist[i].incomE_ID,
            //ItemVal: 0,
            ItemCumVal: this.AVGGetlist[0].cumulativE_BALANCE_RS.split(',')[i],
          });
        }
        else {
          this.IEA.controls[i].patchValue({
            ItemName: this.IandETypelist[i].incomE_NAME,
            ItemID: this.IandETypelist[i].incomE_ID,
            //ItemVal: 0,
            ItemCumVal: 0,
          });
        }
      }
    }
    this.showloader = false;
  }
  RegionName: any;
  DistrictName: any;
  WarehouseName: any;
  Capacity: any;
  loadCapacity() {
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "55";
    req.TYPEID = "WAREHOUSE_CAPACITY";
    req.INPUT_01 = this.workLocationCode;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        debugger
        this.Capacity = data.Details;
        this.IEF.Capacity.patchValue(data.Details[0]["capacity"]);
        this.IEF.Region.patchValue(data.Details[0]["regioN_CODE"]);
        this.IEF.District.patchValue(data.Details[0]["districT_CODE"]);
        this.DistrictName = data.Details[0]["districT_NAME"];
        this.RegionName = data.Details[0]["regioN_NAME"];
        this.WarehouseName = data.Details[0]["warehousE_NAME"];
      }
    },
      error => console.log(error));
  }
  AutoAdd(i) {
    debugger
    const ctrltem = this.IEA.get(`${i}`);
    if (this.IEF.month.value == "04") {
      ctrltem.get('ItemCumVal').setValue(ctrltem.get('ItemVal').value);
    }


    const ctrlVal = this.IEA.get(`${i}`);
    if (ctrlVal.get('ItemCumVal').value != "" && ctrlVal.get('ItemCumVal').value != null) {
      if(this.IEF.month.value != "04")
      {
        //ctrlVal.get('ItemCumVal').setValue((((Number(this.AVGGetlist[0].cumulativE_BALANCE_RS.split(',')[i]) * (Number(this.cummonth) - Number(1))) + Number(ctrlVal.get('ItemVal').value))).toFixed(2));// / Number(this.cummonth)
        ctrlVal.get('ItemCumVal').setValue((((Number(this.AVGGetlist[0].cumulativE_BALANCE_RS.split(',')[i])) + Number(ctrlVal.get('ItemVal').value))).toFixed(2));// / Number(this.cummonth)
 
      }
    
    }
    else {
      ctrlVal.get('ItemCumVal').setValue((Number(this.AVGGetlist[0].cumulativE_BALANCE_RS.split(',')[i])));
    }

    if (i >= 1 && i <= 11) {
      let total: number = 0;
      let totalcum: number = 0;


      
      
      
      
      
      
      
      for (let x = 1; x <= 11; x++) {
        const ctrl = this.IEA.get(`${x}`);
        if (ctrl && ctrl.value && ctrl.get('ItemVal')) {
          total += Number(ctrl.get('ItemVal').value);
          totalcum += Number(ctrl.get('ItemCumVal').value);
        }
      }
      const ctrltot = this.IEA.get('12');
      if (ctrltot && ctrltot.get('ItemVal') && ctrltot.get('ItemCumVal')) {
        ctrltot.get('ItemVal').setValue(total);
        if(this.IEF.month.value == "04")
        {
          ctrltot.get('ItemCumVal').setValue(total);
        }
        else
        {
          ctrltot.get('ItemCumVal').setValue(totalcum);
        }
      }
    }
    else if (i >= 15 && i <= 38) {
      let total: number = 0;
      let totalcum: number = 0;
      for (let x = 15; x <= 38; x++) {
        const ctrl = this.IEA.get(`${x}`);
        if (ctrl && ctrl.value && ctrl.get('ItemVal')) {
          total += Number(ctrl.get('ItemVal').value);
          totalcum += Number(ctrl.get('ItemCumVal').value);
        }
      }
      const ctrltot = this.IEA.get('39');
      if (ctrltot && ctrltot.get('ItemVal') && ctrltot.get('ItemCumVal')) {
        ctrltot.get('ItemVal').setValue(total);
        if(this.IEF.month.value == "04")
        {
          ctrltot.get('ItemCumVal').setValue(total);
        }
        else
        {
          ctrltot.get('ItemCumVal').setValue(totalcum);
        }
      }
    }


    let contribution: number = 0;
    let contributioncum: number = 0;
    const ctrlcontri1 = this.IEA.get('12');
    const ctrlcontri2 = this.IEA.get('39');
    const ctrlcontri1cum = this.IEA.get('12');
    const ctrlcontri2cum = this.IEA.get('39');
    if (ctrlcontri1 && ctrlcontri1.value && ctrlcontri1.get('ItemVal') && ctrlcontri2 && ctrlcontri2.value && ctrlcontri2.get('ItemVal')) {
      contribution = Number(ctrlcontri1.get('ItemVal').value) - Number(ctrlcontri2.get('ItemVal').value);
    }
    if (ctrlcontri1cum && ctrlcontri1cum.value && ctrlcontri1cum.get('ItemCumVal') && ctrlcontri2cum && ctrlcontri2cum.value && ctrlcontri2cum.get('ItemCumVal')) {
      contributioncum = Number(ctrlcontri1cum.get('ItemCumVal').value) - Number(ctrlcontri2cum.get('ItemCumVal').value);
    }

    const contritot = this.IEA.get('40');
    if (contritot && contritot.get('ItemVal')) {
      contritot.get('ItemVal').setValue(contribution);
      if(this.IEF.month.value == "04")
      {
        contritot.get('ItemCumVal').setValue(contribution);
      }
      else
      {
        contritot.get('ItemCumVal').setValue(contributioncum);
      }
      if (contribution < 0) {
        contritot.get('ItemName').setValue("III. Contribution (I-II) :   Loss :-");
      } else if (contribution > 0) {
        contritot.get('ItemName').setValue("III. Contribution (I-II) :   Profit :-");
      }
    }

    let contributionPreTon: number = 0;
    let contributionPreSqFt: number = 0;
    let contributionPreTonCum: number = 0;
    let contributionPreSqFtCum: number = 0;
    const ctrlcontriPerTon = this.IEA.get('40');
    if (ctrlcontriPerTon && ctrlcontriPerTon.value && ctrlcontriPerTon.get('ItemVal')) {
      contributionPreTon = Number(ctrlcontriPerTon.get('ItemVal').value) / Number(this.IEF.Capacity.value);
      contributionPreSqFt = Number(ctrlcontriPerTon.get('ItemVal').value) / Number(this.IEF.StorageArea.value);
    }
    if (ctrlcontriPerTon && ctrlcontriPerTon.value && ctrlcontriPerTon.get('ItemCumVal')) {
      contributionPreTonCum = Number(ctrlcontriPerTon.get('ItemCumVal').value) / Number(this.IEF.Capacity.value);
      contributionPreSqFtCum = Number(ctrlcontriPerTon.get('ItemCumVal').value) / Number(this.IEF.StorageArea.value);
    }
    const contriPerTon = this.IEA.get('41');
    const contriPerSqFt = this.IEA.get('42');
    if (contriPerTon && contriPerTon.get('ItemVal') && contriPerSqFt && contriPerSqFt.get('ItemVal')) {
      contriPerTon.get('ItemVal').setValue(contributionPreTon.toFixed(2));
      contriPerSqFt.get('ItemVal').setValue(contributionPreSqFt.toFixed(2));
      if(this.IEF.month.value == "04")
      {
        contriPerTon.get('ItemCumVal').setValue(contributionPreTon.toFixed(2));
        contriPerSqFt.get('ItemCumVal').setValue(contributionPreSqFt.toFixed(2));
      }
      else{
        contriPerTon.get('ItemCumVal').setValue(contributionPreTonCum.toFixed(2));
        contriPerSqFt.get('ItemCumVal').setValue(contributionPreSqFtCum.toFixed(2));
      }
    }

    
  }
  AVGGetlist: any;
  cummonth: any;
  BindCumilative() {
    debugger
    this.AVGGetlist = [];
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "55";
    req.TYPEID = "AVG_INCOME_GET";
    req.INPUT_01 = this.financialYear;
    req.INPUT_02 = this.workLocationCode;
    //req.INPUT_01 = "2024-20241";
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.AVGGetlist = data.Details;
        this.cummonth = Number(data.Details[0]["month"]) + 1;
        this.showloader = false;
        this.LoadArrayContent();
      }
      else {
        this.showloader = false;
        this.LoadArrayContent();
        //Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
  }

  IandEGetlist: any;
  ApproveIandE() {
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "55";
    req.TYPEID = "INCOME_GET";
    req.INPUT_01 = this.logUserName;
    req.INPUT_02 = this.workLocationCode;
    //req.INPUT_01 = "2022-2023"
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.IandEGetlist = data.Details;
        this.search(0);
        this.showloader = false;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
    //this.IandEApproveModal.show();
  }
  warehousename: any;
  warehouseId: any;
  IandEEdit(capacity, storagearea, whname, month, year, income, current, cumilative, whID, status, Approver) {
    if (this.IandETypelist.length > 0) {
      this.IandEApproveModal.hide();
      this.IandEApproveModalView.show();
      if (status == "Approved" || Approver != this.logUserName) {
        this.approveButtonBool = false;
      }
      this.IandEApp.Capacity.setValue(capacity);
      this.IandEApp.StorageArea.setValue(storagearea);
      this.IandEApp.month.setValue(month);
      this.IandEApp.year.setValue(year);
      this.warehousename = whname;
      this.warehouseId = whID;
      this.IEAP.clear();
      for (let i = 0; i < this.IandETypelist.length; i++) {
        this.IEAP.push(this.formBuilder.group({
          ItemName: [null, Validators.required],
          ItemID: [null, Validators.required],
          ItemVal: [null, Validators.required],
          ItemCumVal: [null, Validators.required],
        }));
        this.IEAP.controls[i].patchValue({
          ItemName: this.IandETypelist[i].incomE_NAME,
          ItemID: income.split(',')[i],
          ItemVal: current.split(',')[i],
          ItemCumVal: cumilative.split(',')[i],
        });
        const i_name = this.IEAP.get('40');
        if (i_name && i_name.get('ItemName')) {
          if (parseFloat(current.split(',')[40]) < 0) {
            i_name.get('ItemName').setValue("III. Contribution (I-II) :   Loss :-");

          } else if (parseFloat(current.split(',')[40]) > 0) {
            i_name.get('ItemName').setValue("III. Contribution (I-II) :   Profit :-");

          }
        }
      }
    }
    this.appendMonth(month);
  }
  ApproveIandERequest(STATUS) {
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "55";
    req.TYPEID = "104";
    req.INPUT_01 = STATUS;
    req.INPUT_02 = this.warehouseId;
    req.INPUT_03 = this.IandEApp.month.value;
    req.INPUT_04 = this.IandEApp.year.value;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "" + STATUS + " Successfully", 'success');
          this.IandEApproveModalView.hide();
          this.ApproveIandE();
          this.IandEApproveModal.show();
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
          this.IandEApproveModalView.hide();
          this.IandEApproveModal.show();
        }
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
      this.IandEApproveModalView.hide();
      this.IandEApproveModal.show();
    },
      error => console.log(error));
  }




  financialYear: any;
  GetCurrentFinancialYear() {
    debugger
    this.IEF.StorageArea.reset();
    if (!this.IEF.month.value) {
      Swal.fire('Please select month');
      this.IEF.year.reset();
      return;
    }
    if (this.IEF.month.value >= 4) {
      this.financialYear = Number(this.IEF.year.value) + '-' + (Number(this.IEF.year.value) + 1);
    }
    else if (this.IEF.month.value <= 3) {
      this.financialYear = (Number(this.IEF.year.value) - 1) + '-' + Number(this.IEF.year.value);
    }
    this.BindCumilative();
  }
  boldRows: number[] = [12, 13, 39, 40, 41, 42];
  shouldBeBold(i: number): boolean {
    return this.boldRows.includes(i);
  }

  ValKeyDown(i) {
    if (!this.IEF.StorageArea.value) {
      Swal.fire('Please enter Storage Area');
      //this.IEA.controls[i]['ItemVal'].reset();
      return;
    }
  }

  StorageAreaKeyDown()
  {
    if (!this.IEF.Capacity.value) {
      Swal.fire('Please enter Capacity');
      return;
    }
  }

  approveButtonBool: boolean = true;





  searchQuery1: string = '';
  searchQuery2: string = '';
  searchQuery3: string = '';
  searchQuery4: string = '';
  searchQuery5: string = '';
  searchQuery6: string = '';
  searchQuery7: string = '';
  searchQuery8: string = '';


  filteredList: any[] = [];
  search(i: any): void {
    if (i === 'no') {
      if (this.searchQuery1) {

        this.filteredList = this.IandEGetlist.filter(item => item.sno
          .toString().includes(this.searchQuery1.toString()));
      }
      else {

        this.filteredList = this.IandEGetlist;
      }
    }
    else if (i === 'WHN') {
      if (this.searchQuery2) {

        this.filteredList = this.IandEGetlist.filter(item => item.warehousE_NAME.toLowerCase().includes(this.searchQuery2.toLocaleLowerCase()));
      }
      else {

        this.filteredList = this.IandEGetlist;
      }
    }
    else if (i === 'month') {
      if (this.searchQuery3) {

        this.filteredList = this.IandEGetlist.filter(item => item.month.toLowerCase().includes(this.searchQuery3.toLocaleLowerCase()));
      }
      else {

        this.filteredList = this.IandEGetlist;
      }
    }
    else if (i === 'yea') {
      if (this.searchQuery4) {

        this.filteredList = this.IandEGetlist.filter(item => item.year.toString().includes(this.searchQuery4.toString()));
      }
      else {

        this.filteredList = this.IandEGetlist;
      }
    }
    else if (i === 'capaci') {
      if (this.searchQuery5) {

        this.filteredList = this.IandEGetlist.filter(item => item.capacity.toString().includes(this.searchQuery5.toString()));
      }
      else {

        this.filteredList = this.IandEGetlist;
      }
    }
    else if (i === 'Sarea') {
      if (this.searchQuery6) {

        this.filteredList = this.IandEGetlist.filter(item => item.storagE_AREA.toString().includes(this.searchQuery6.toString()));
      }
      else {

        this.filteredList = this.IandEGetlist;
      }
    }
    else if (i === 'statu') {
      if (this.searchQuery7) {

        this.filteredList = this.IandEGetlist.filter(item => item.rM_APPROVER_STATUS.toLowerCase().includes(this.searchQuery7.toLocaleLowerCase()));
      }
      else {

        this.filteredList = this.IandEGetlist;
      }
    }
    else if (i === 'insertedOn') {
      if (this.searchQuery8) {

        this.filteredList = this.IandEGetlist.filter(item => item.date.toLowerCase().includes(this.searchQuery8.toLocaleLowerCase()));
      }
      else {

        this.filteredList = this.IandEGetlist;
      }
    }


    else {

      this.filteredList = this.IandEGetlist;
    }
  }

  reloadCurrentRoute() {
    let currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }






  IandEStatement: any;
  IandEReport() {
    debugger
    // this.showloader = true;
    // const req = new InputRequest();
    // req.DIRECTION_ID = "55";
    // req.TYPEID = "WAREHOUSE_REPORT";
    // req.INPUT_01 = "05";
    // req.INPUT_02 = "2024"
    // this.service.postData(req, "DepartmentReports").subscribe(data => {
    //   if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
    //     //this.IandEStatement = data.Details;
    //     debugger
    //     this.IandEStatement = JSON.parse(data.Details[0].column1);
    //     console.log(this.IandEStatement);
    //     this.showloader = false;
    //   }
    //   else {
    //     this.showloader = false;
    //     Swal.fire("info", data.StatusMessage, "info");
    //   }
    // },
    //   error => console.log(error));
    this.IandEStatementModal.show();
  }



  Districts: any;
  GetDistricts() {
    debugger
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "55";
    req.TYPEID = "DISTRICTS_GET";
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.Districts = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
    //this.IandEStatementModal.show();
  }

  All_get: any;
  GetAll() {
    debugger
    this.All_get = [];
    if (!this.IEGet.month.value) {
      Swal.fire('Please select month');
      return false;
    }
    if (!this.IEGet.year.value) {
      Swal.fire('Please select year');
      return false;
    }
    if (!this.IEGet.WHType.value) {
      Swal.fire('Please select warehouse type');
      return false;
    }
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "55";
    req.TYPEID = "GET";
    req.INPUT_01 = this.IEGet.month.value;
    req.INPUT_02 = this.IEGet.year.value;
    req.INPUT_03 = this.IEGet.WHType.value;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.All_get = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
    //this.IandEStatementModal.show();
  }



  //   ExportDataAsExcel()
  //   {
  //     const table = document.getElementById('ReportExcel');
  //     const ws: XLSX.WorkSheet = XLSX.utils.table_to_sheet(table, { cellStyles: true });
  //     const firstColumnWidth = 61.88;
  //     ws['!cols'] = [{ width: firstColumnWidth }];
  //     const columnCount = ws['!ref'] ? XLSX.utils.decode_range(ws['!ref']).e.c + 1 : 0;
  //     const incrementWidth = 15.67;
  //     for (let i = 1; i < columnCount; i++) {
  //       ws['!cols'][i] = { width: incrementWidth };
  //     }
  //     const wb: XLSX.WorkBook = XLSX.utils.book_new();
  //     XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
  //     XLSX.writeFile(wb, 'Warehouse_Wise_Income_Expinditure.xlsx');
  //   }



  // @ViewChild('table') table: ElementRef;
  // fireEvent()
  // {
  //   debugger
  //   const ws: XLSX.WorkSheet=XLSX.utils.table_to_sheet(this.table.nativeElement);
  //   const wb: XLSX.WorkBook = XLSX.utils.book_new();

  //   for (let rowIndex = 1; rowIndex <= 10; rowIndex++) {
  //     let cellAddress = 'A' + rowIndex;
  //     let cell = ws[cellAddress];

  //     // Apply bold formatting to the cell
  //     if (cell && cell.s) {
  //         cell.s.font = { bold: true };
  //     }
  // }

  //   XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');
  //   XLSX.writeFile(wb, 'SheetJS.xlsx');
  // }







  @ViewChild('table') table: ElementRef;
  generateHTMLTableWithHighlight(): string {
    const table = this.table.nativeElement;
    const rows = table.getElementsByTagName('tr');

    for (let i = 0; i < rows.length; i++) {
      const cells = rows[i].getElementsByTagName('td');
      const cellsh = rows[i].getElementsByTagName('th');
      for (let j = 0; j < cells.length; j++) {
        //cells[j].style.backgroundColor = 'grey';
        cells[j].style.border = '1px solid black';// Change color as per preference
        if (j != 0) {
          cells[j].style.textAlign = 'center';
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
  ExportDataAsExcel(): void {
    const htmlTable = this.generateHTMLTableWithHighlight();
    const blob = new Blob([htmlTable], { type: 'application/vnd.ms-excel' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'Warehouse_Wise_Income_Expinditure.xls';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    this.reloadCurrentRoute();
  }


  IandERegion() {
    
    this.REArrayGET.clear();
        this.GetRegionForm.reset();
    this.IandERegionModal.show();
  }



  financialYearReg: any;
  GetCurrentFinancialYearReg() {
    debugger
    if (!this.REGet.month.value) {
      Swal.fire('Please select month');
      this.REGet.year.reset();
      return;
    }
    if (this.REGet.month.value >= 4) {
      this.financialYearReg = Number(this.REGet.year.value) + '-' + (Number(this.REGet.year.value) + 1);
    }
    else if (this.REGet.month.value <= 3) {
      this.financialYearReg = (Number(this.REGet.year.value) - 1) + '-' + Number(this.REGet.year.value);
    }
  }
  Region_GET: any;

  regSub_capacity:any;
  regSub_storagE_AREA:any;
  regSub_hireD_CAPACITY:any;
  regSub_hireD_STORAGE_AREA:any;
  regSub_iG_CAPACITY:any;
  regSub_iG_STORAGE_AREA:any; 
  regSub_owN_CAPACITY:any;
  regSub_owN_STORAGE_AREA:any;
  regSub_peG_CAPACITY:any;
  regSub_peG_STORAGE_AREA:any;

  GetRegionWise() {
    debugger
    this.All_get = [];
    if (!this.REGet.month.value) {
      Swal.fire('Please select month');
      return false;
    }
    if (!this.REGet.year.value) {
      Swal.fire('Please select year');
      return false;
    }
    if (!this.REGet.Region.value) {
      Swal.fire('Please select region');
      return false;
    }
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "55";
    req.TYPEID = "REGION_WISE_SUM";
    req.INPUT_01 = this.financialYearReg;
    req.INPUT_02 = this.REGet.Region.value;
    req.INPUT_03 = this.REGet.month.value;
    req.INPUT_04 = this.REGet.year.value;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } 
      if (data.StatusCode == "100") {
        debugger
        this.Region_GET = data.Details;

        this.regSub_capacity = data.Details[0].capacity;
        this.regSub_storagE_AREA = data.Details[0].storagE_AREA;
        this.regSub_hireD_CAPACITY = data.Details[0].hireD_CAPACITY;
        this.regSub_hireD_STORAGE_AREA = data.Details[0].hireD_STORAGE_AREA;
        this.regSub_iG_CAPACITY = data.Details[0].iG_CAPACITY;
        this.regSub_iG_STORAGE_AREA = data.Details[0].iG_STORAGE_AREA;
        this.regSub_owN_CAPACITY = data.Details[0].owN_CAPACITY;
        this.regSub_owN_STORAGE_AREA = data.Details[0].owN_STORAGE_AREA;
        this.regSub_peG_CAPACITY = data.Details[0].peG_CAPACITY;
        this.regSub_peG_STORAGE_AREA = data.Details[0].peG_STORAGE_AREA;
        this.REArrayGET.clear();
        for (let i = 0; i < this.IandETypelist.length; i++) {
          this.REArrayGET.push(this.formBuilder.group({
            ItemName: [null, Validators.required],
            ItemID: [null, Validators.required],
            ItemVal: [null, Validators.required],
            ItemCumVal: [null, Validators.required],
            RegVal: [null, Validators.required],
            RegCumVal: [null, Validators.required],
            TotVal: [null, Validators.required],
            TotCumVal: [null, Validators.required],
          }));
          if(this.Region_GET[0].cuR_REGIONAL_OFFICE_RS != null)
          {
            this.REArrayGET.controls[i].patchValue({
              ItemName: this.IandETypelist[i].incomE_NAME,
              //ItemName: this.Region_GET[0].incomE1.split(',')[i],
              ItemID: this.Region_GET[0].income.split(',')[i],
              ItemVal: this.Region_GET[0].currenT_MONTH_RS.split(',')[i],
              ItemCumVal: this.Region_GET[0].cumulativE_BALANCE_RS.split(',')[i],
              RegCumVal: this.Region_GET[0].cuR_REGIONAL_OFFICE_RS.split(',')[i],
            });
          }
          else
          {
            this.REArrayGET.controls[i].patchValue({
              ItemName: this.IandETypelist[i].incomE_NAME,
              //ItemName: this.Region_GET[0].incomE1.split(',')[i],
              ItemID: this.Region_GET[0].income.split(',')[i],
              ItemVal: this.Region_GET[0].currenT_MONTH_RS.split(',')[i],
              ItemCumVal: this.Region_GET[0].cumulativE_BALANCE_RS.split(',')[i],
              RegCumVal: 0,
            });
          }
        }
        this.showloader = false;
      }
      else {
        
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
    //this.IandEStatementModal.show();
  }





  GetRegion: FormGroup;
  get IEGetRegion() { return this.GetRegion.controls; }
  IandERegionReport() {
    this.IandEOverAllModal.show();
  }
  ShowMonthandyear() {
    this.regionName = this.IEGetRegion.Region.value == "R0001" ? "Vijayanagaram Region" : this.IEGetRegion.Region.value == "R0002" ? "Rajahmundry Region" : this.IEGetRegion.Region.value == "R0003" ? "Nellore Region" : this.IEGetRegion.Region.value == "R0004" ? "Vijayawada Region" : this.IEGetRegion.Region.value == "R0005" ? "Kadapa Region" : ""; 
    if (!this.IEGetRegion.month.value) {
      Swal.fire('Please select month');
      this.IEGetRegion.year.reset();
      return;
    }
    if (this.IEGetRegion.month.value >= 4) {
      this.yearRange = Number(this.IEGetRegion.year.value) + '-' + (Number(this.IEGetRegion.year.value) + 1);
    }
    else if (this.IEGetRegion.month.value <= 3) {
      this.yearRange = (Number(this.IEGetRegion.year.value) - 1) + '-' + Number(this.IEGetRegion.year.value);
    }
    const selectedMonthData = this.mothlist.find(month => month.column2 === this.IEGetRegion.month.value);
    if (selectedMonthData) {
      this.CurrentMonthYear = selectedMonthData.column1+"-"+this.IEGetRegion.year.value;
    }
  }
  regionName: any;CurrentMonthYear:any;Region_get: any;Region_get_Hired: any;Region_get_Ig: any;Region_get_Grandtotal: any;yearRange:any;
  GetRegionAll(i) {
    debugger;
    if (!this.IEGetRegion.month.value) {
      Swal.fire('Please select month');
      return false;
    }
    if (!this.IEGetRegion.year.value) {
      Swal.fire('Please select year');
      return false;
    }
    if (!this.IEGetRegion.Region.value) {
      Swal.fire('Please select Region');
      return false;
    }
    this.ShowMonthandyear();
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "55";
    req.TYPEID = "FINAL_REPORT"
    req.INPUT_01 = i;
    req.INPUT_02 = this.IEGetRegion.month.value;
    req.INPUT_03 = this.IEGetRegion.year.value;
    req.INPUT_04 = this.IEGetRegion.Region.value;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        if (i == "OWN") {
          this.Region_get = data.Details;
          this.GetRegionAll('IG');
        }
        else if (i == "IG") {
          this.Region_get_Ig = data.Details;
          this.GetRegionAll('HIRED');
        }
        else if (i == "HIRED") {
          this.Region_get_Hired = data.Details;
          this.GetRegionAll('GRAND_TOTAL');
        }
        else if (i == "GRAND_TOTAL") {
          this.Region_get_Grandtotal = data.Details;
        }
        this.showloader = false;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
  }



 


  
  DownloadPDF()
  {
    debugger
    const jsPDF = require('jspdf').jsPDF;
    var doc = new jsPDF();
    doc.autoTable({
      html: '#ARView', styles: {
        // Apply styles to the table
        //fillColor: [255, 255, 255], // Background color of the table
        textColor: [0, 0, 0], // Text color
        fontStyle: 'normal', // Font style: normal, bold, italic, bolditalic
        overflow: 'linebreak', // Overflow: 'visible', 'hidden', 'linebreak', 'ellipsize' or 'ellipsize', 'linebreak'
        lineWidth: 0.2, // Width of the table border lines
      },
      headStyles: {
        fillColor: [255, 255, 255],
        // textColor: [255, 255, 255],
        fontStyle: 'bold',
        halign: 'center',
        valign: 'middle'
    },
      showHead: 'firstPage'
    });
    doc.save('Income_Expenditure.pdf');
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
          cells[j].style.textAlign = 'center';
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
    a.download = 'Income_Expenditure.xls';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    this.reloadCurrentRoute();
  }


  // ExportDataAsExcel12()
  //   {
  //     const table = document.getElementById('ARView');
  //     const ws: XLS.WorkSheet = XLS.utils.table_to_sheet(table, { cellStyles: true });
  //     const firstColumnWidth = 61.88;
  //     ws['!cols'] = [{ width: firstColumnWidth }];
  //     const columnCount = ws['!ref'] ? XLS.utils.decode_range(ws['!ref']).e.c + 1 : 0;
  //     const incrementWidth = 15.67;
  //     for (let i = 1; i < columnCount; i++) {
  //       ws['!cols'][i] = { width: incrementWidth };
  //     }
  //     const wb: XLS.WorkBook = XLS.utils.book_new();
  //     XLS.utils.book_append_sheet(wb, ws, 'Sheet1');
  //     XLS.writeFile(wb, 'Warehouse_Wise_Income_Expinditure.xls');
  //   }

  monthname:any;
  appendMonth(path: string)
  {
    debugger
    this.monthname = this.mothlist.filter(m => m.column2 == this.IandEApp.month.value)[0].column1;
  }
  















































































































































































































































  AutoAddReg(i) {
    debugger
    const ctrltem = this.REArrayGET.get(`${i}`);
    //To reflect current month regional office rs into cumulative month regional office rs	
    ctrltem.get('RegCumVal').setValue(Number(ctrltem.get('RegVal').value)+Number(this.Region_GET[0].cuR_REGIONAL_OFFICE_RS.split(',')[i]));
    //To calculate Income total for current month regional office rs
    if (i >= 1 && i <= 11) {
      let total: number = 0;
      for (let x = 1; x <= 11; x++) {
        const ctrl = this.REArrayGET.get(`${x}`);
        if (ctrl && ctrl.value && ctrl.get('RegVal')) {
          total += Number(ctrl.get('RegVal').value);
        }
      }
      const ctrltot = this.REArrayGET.get('12');
      if (ctrltot && ctrltot.get('RegVal')) {
        ctrltot.get('RegVal').setValue(total);
      }
    }
    //To calculate Expenditure total for current month regional office rs
    if (i >= 15 && i <= 38) {
      let total: number = 0;
      for (let x = 15; x <= 38; x++) {
        const ctrl = this.REArrayGET.get(`${x}`);
        if (ctrl && ctrl.value && ctrl.get('RegVal')) {
          total += Number(ctrl.get('RegVal').value);
        }
      }
      const ctrltot = this.REArrayGET.get('39');
      if (ctrltot && ctrltot.get('RegVal')) {
        ctrltot.get('RegVal').setValue(total);
      }
    }
    //To calculate Total Rs for Current month
    ctrltem.get('TotVal').setValue((((Number(ctrltem.get('ItemVal').value)) + Number(ctrltem.get('RegVal').value))).toFixed(2));
    //To calculate Income total for cumulative month regional office rs
    if (i >= 1 && i <= 11) {
      let total: number = 0;
      for (let x = 1; x <= 11; x++) {
      const ctrl = this.REArrayGET.get(`${x}`);
      if (ctrl && ctrl.value && ctrl.get('RegCumVal')) {
        total += Number(ctrl.get('RegCumVal').value);
      }
    }
    const ctrltot = this.REArrayGET.get('12');
    if (ctrltot && ctrltot.get('RegCumVal')) {
        ctrltot.get('RegCumVal').setValue(total);
      }
    }
    //To calculate Expenditure total for cumulative month regional office rs
    if (i >= 15 && i <= 38) {
      let total: number = 0;
      for (let x = 15; x <= 38; x++) {
        const ctrl = this.REArrayGET.get(`${x}`);
        if (ctrl && ctrl.value && ctrl.get('RegCumVal')) {
          total += Number(ctrl.get('RegCumVal').value);
        }
      }
      const ctrltot = this.REArrayGET.get('39');
      if (ctrltot && ctrltot.get('RegCumVal')) {
        ctrltot.get('RegCumVal').setValue(total);
      }
    }
    //To calculate Total Rs for Cumulative month
    ctrltem.get('TotCumVal').setValue((((Number(ctrltem.get('ItemCumVal').value)) + Number(ctrltem.get('RegCumVal').value))).toFixed(2));

    if (i >= 1 && i <= 11) {
      let total: number = 0;
      for (let x = 1; x <= 11; x++) {
        const ctrl = this.REArrayGET.get(`${x}`);
        if (ctrl && ctrl.value && ctrl.get('TotVal')) {
          total += Number(ctrl.get('TotVal').value);
        }
      }
      const ctrltot = this.REArrayGET.get('12');
      if (ctrltot && ctrltot.get('TotVal')) {
        ctrltot.get('TotVal').setValue(total);
      }
    }

    if (i >= 15 && i <= 38) {
      let total: number = 0;
      for (let x = 15; x <= 38; x++) {
        const ctrl = this.REArrayGET.get(`${x}`);
        if (ctrl && ctrl.value && ctrl.get('TotVal')) {
          total += Number(ctrl.get('TotVal').value);
        }
      }
      const ctrltot = this.REArrayGET.get('39');
      if (ctrltot && ctrltot.get('TotVal')) {
        ctrltot.get('TotVal').setValue(total);
      }
    }


    if (i >= 1 && i <= 11) {
      let total: number = 0;
      for (let x = 1; x <= 11; x++) {
        const ctrl = this.REArrayGET.get(`${x}`);
        if (ctrl && ctrl.value && ctrl.get('TotCumVal')) {
          total += Number(ctrl.get('TotCumVal').value);
        }
      }
      const ctrltot = this.REArrayGET.get('12');
      if (ctrltot && ctrltot.get('TotCumVal')) {
        ctrltot.get('TotCumVal').setValue(total);
      }
    }

    if (i >= 15 && i <= 38) {
      let total: number = 0;
      for (let x = 15; x <= 38; x++) {
        const ctrl = this.REArrayGET.get(`${x}`);
        if (ctrl && ctrl.value && ctrl.get('TotCumVal')) {
          total += Number(ctrl.get('TotCumVal').value);
        }
      }
      const ctrltot = this.REArrayGET.get('39');
      if (ctrltot && ctrltot.get('TotCumVal')) {
        ctrltot.get('TotCumVal').setValue(total);
      }
    }
    
    let contribution: number = 0;
    let contributioncum: number = 0;
    let contributiontot: number = 0;
    let contributiontotcum: number = 0;
    
    const ctrlcontri1 = this.REArrayGET.get('12');
    const ctrlcontri2 = this.REArrayGET.get('39');

    if (ctrlcontri1 && ctrlcontri1.value && ctrlcontri1.get('RegVal') && ctrlcontri2 && ctrlcontri2.value && ctrlcontri2.get('RegVal')) {
      contribution = Number(ctrlcontri1.get('RegVal').value) - Number(ctrlcontri2.get('RegVal').value);
    }
    if (ctrlcontri1 && ctrlcontri1.value && ctrlcontri1.get('RegCumVal') && ctrlcontri2 && ctrlcontri2.value && ctrlcontri2.get('RegCumVal')) {
      contributioncum = Number(ctrlcontri1.get('RegCumVal').value) - Number(ctrlcontri2.get('RegCumVal').value);
    }
    if (ctrlcontri1 && ctrlcontri1.value && ctrlcontri1.get('TotVal') && ctrlcontri2 && ctrlcontri2.value && ctrlcontri2.get('TotVal')) {
      contributiontot = Number(ctrlcontri1.get('TotVal').value) - Number(ctrlcontri2.get('TotVal').value);
    }
    if (ctrlcontri1 && ctrlcontri1.value && ctrlcontri1.get('TotCumVal') && ctrlcontri2 && ctrlcontri2.value && ctrlcontri2.get('TotCumVal')) {
      contributiontotcum = Number(ctrlcontri1.get('TotCumVal').value) - Number(ctrlcontri2.get('TotCumVal').value);
    }

    const contritot = this.REArrayGET.get('40');
    if (contritot && contritot.get('RegVal')) {
      contritot.get('RegVal').setValue(contribution);
      if (contribution < 0) {
        contritot.get('ItemName').setValue("III. Contribution (I-II) :   Loss :-");
      } else if (contribution > 0) {
        contritot.get('ItemName').setValue("III. Contribution (I-II) :   Profit :-");
      }
    }

    if (contritot && contritot.get('RegCumVal')) {
      contritot.get('RegCumVal').setValue(contributioncum);
    }
    if (contritot && contritot.get('TotVal')) {
      contritot.get('TotVal').setValue(contributiontot);
    }
    if (contritot && contritot.get('TotCumVal')) {
      contritot.get('TotCumVal').setValue(contributiontotcum);
    }  

    const contriPerTon = this.REArrayGET.get('41');
    const contriPerSqFt = this.REArrayGET.get('42');

    let contributionPreTon: number = 0;
    let contributionPreToncum: number = 0;
    let contributionPreTontot: number = 0;
    let contributionPreTontotcum: number = 0;

    if (contriPerTon && contriPerTon.get('RegVal')) {
      contributionPreTon = Number(contriPerTon.get('RegVal').value);
    }
    if (contriPerTon && contriPerTon.get('RegCumVal')) {
      contributionPreToncum = Number(contriPerTon.get('RegCumVal').value);
    }
    if (contriPerTon && contriPerTon.get('ItemVal')) {
      contributionPreTontot = Number(contriPerTon.get('ItemVal').value);
    }
    if (contriPerTon && contriPerTon.get('ItemCumVal')) {
      contributionPreTontotcum = Number(contriPerTon.get('ItemCumVal').value);
    }

    let contributionPreSqFt: number = 0;
    let contributionPreSqFtcum: number = 0;
    let contributionPreSqFttot: number = 0;
    let contributionPreSqFttotcum: number = 0;
    
    if (contriPerSqFt && contriPerSqFt.get('RegVal')) {
      contributionPreSqFt = Number(contriPerSqFt.get('RegVal').value);
    }
    if (contriPerSqFt && contriPerSqFt.get('RegCumVal')) {
      contributionPreSqFtcum = Number(contriPerSqFt.get('RegCumVal').value);
    }
    if (contriPerSqFt && contriPerSqFt.get('ItemVal')) {
      contributionPreSqFttot = Number(contriPerSqFt.get('ItemVal').value);
    }
    if (contriPerSqFt && contriPerSqFt.get('ItemCumVal')) {
      contributionPreSqFttotcum = Number(contriPerSqFt.get('ItemCumVal').value);
    }

    contriPerTon.get('RegVal').setValue(contributionPreTon.toFixed(2));
    contriPerTon.get('RegCumVal').setValue(contributionPreToncum.toFixed(2));
    contriPerTon.get('TotVal').setValue(contributionPreTontot.toFixed(2));
    contriPerTon.get('TotCumVal').setValue(contributionPreTontotcum.toFixed(2));
    contriPerSqFt.get('RegVal').setValue(contributionPreSqFt.toFixed(2));
    contriPerSqFt.get('RegCumVal').setValue(contributionPreSqFtcum.toFixed(2));
    contriPerSqFt.get('TotVal').setValue(contributionPreSqFttot.toFixed(2));
    contriPerSqFt.get('TotCumVal').setValue(contributionPreSqFttotcum.toFixed(2));
    




    // const ctrlcontriPerTon = this.REArrayGET.get('40');
    // if (ctrlcontriPerTon && ctrlcontriPerTon.value && ctrlcontriPerTon.get('RegVal')) {
    //   contributionPreTon = Number(ctrlcontriPerTon.get('RegVal').value) / Number(this.REGet.Capacity.value);
    //   contributionPreSqFt = Number(ctrlcontriPerTon.get('RegVal').value) / Number(this.REGet.StorageArea.value);
    // }
    // if (ctrlcontriPerTon && ctrlcontriPerTon.value && ctrlcontriPerTon.get('RegCumVal')) {
    //   contributionPreToncum = Number(ctrlcontriPerTon.get('RegCumVal').value) / Number(this.REGet.Capacity.value);
    //   contributionPreSqFtcum = Number(ctrlcontriPerTon.get('RegCumVal').value) / Number(this.REGet.StorageArea.value);
    // }

    // if (contriPerTon && contriPerTon.get('RegVal') && contriPerSqFt && contriPerSqFt.get('RegVal')) {
    //   contriPerTon.get('RegVal').setValue(contributionPreTon.toFixed(2));
    //   contriPerSqFt.get('RegVal').setValue(contributionPreSqFt.toFixed(2));
    // }
    // if (contriPerTon && contriPerTon.get('RegCumVal') && contriPerSqFt && contriPerSqFt.get('RegCumVal')) {
    //   contriPerTon.get('RegCumVal').setValue(contributionPreToncum.toFixed(2));
    //   contriPerSqFt.get('RegCumVal').setValue(contributionPreSqFtcum.toFixed(2));
    // }
  
    // const ctrlVal = this.REArrayGET.get(`${i}`);
    // if (ctrlVal.get('RegCumVal').value != "" && ctrlVal.get('RegCumVal').value != null && ctrlVal.get('RegCumVal').value != 0) {
    //   ctrlVal.get('RegCumVal').setValue((((Number(this.AVGGetlist[0].cumulativE_BALANCE_RS.split(',')[i])) + Number(ctrlVal.get('RegVal').value))).toFixed(2));
    // }
    // else {
    //   ctrlVal.get('RegCumVal').setValue((Number(this.AVGGetlist[0].cumulativE_BALANCE_RS.split(',')[i])));
    // }
  }









  SaveIandEReg() {
    this.isSubmit = true;
    if (!this.REGet.year.value) {
      Swal.fire("info", "Please select year", "info"); return false;
    }
    if (!this.REGet.month.value) {
      Swal.fire("info", "Please select month", "info"); return false;
    }
    if (!this.REGet.Region.value) {
      Swal.fire("info", "Please select region", "info"); return false;
    }
    debugger
    for (let i = 1; i < 42; i++) {
      if (i != 13 && i != 14) {
        if(this.REArrayGET.value[i].RegVal != 0)
        {
          if (this.REArrayGET.value[i].RegVal == null || this.REArrayGET.value[i].RegVal == '') {
            Swal.fire("info", "Please enter current month values for ''" + this.REArrayGET.value[i].ItemName + "''", "info"); return false;
          }
        }
      }
    }

    // let ItemIdlist: string[] = [];
    // let ItemNAmelist: string[] = [];
    // let ItemVal: string[] = [];
    // let ItemCumVal: string[] = [];

    let listItemName : string[] = [];
    let listItemVal : string[] = [];
    let listRegVal: string[] = [];
    let listTotVal: string[] = [];
    let listItemCumVal: string[] = [];
    let listRegCumVal: string[] = [];
    let listTotCumVal: string[] = [];

    this.showloader = true;
    for (let i = 0; i < this.REArrayGET.length; i++) {
      listItemName.push(this.REArrayGET.value[i].ItemID);
      listItemVal.push(this.REArrayGET.value[i].ItemVal == "" || this.REArrayGET.value[i].ItemVal == null ? 0 : this.REArrayGET.value[i].ItemVal);
      listRegVal.push(this.REArrayGET.value[i].RegVal == "" || this.REArrayGET.value[i].RegVal == null ? 0 : this.REArrayGET.value[i].RegVal);
      listTotVal.push(this.REArrayGET.value[i].TotVal == "" || this.REArrayGET.value[i].TotVal == null ? 0 : this.REArrayGET.value[i].TotVal);
      listItemCumVal.push(this.REArrayGET.value[i].ItemCumVal == "" || this.REArrayGET.value[i].ItemCumVal == null ? 0 : this.REArrayGET.value[i].ItemCumVal);
      listRegCumVal.push(this.REArrayGET.value[i].RegCumVal == "" || this.REArrayGET.value[i].RegCumVal == null ? 0 : this.REArrayGET.value[i].RegCumVal);
      listTotCumVal.push(this.REArrayGET.value[i].TotCumVal == "" || this.REArrayGET.value[i].TotCumVal == null ? 0 : this.REArrayGET.value[i].TotCumVal);
    }

    const req = new InputRequest();
    req.TYPEID = "105";
    req.DIRECTION_ID = "55";
    req.INPUT_01 = this.REGet.Region.value;
    req.INPUT_02 = this.regSub_capacity;
    req.INPUT_03 = this.regSub_storagE_AREA;
    req.INPUT_04 = this.REGet.month.value;
    req.INPUT_05 = this.REGet.year.value;
   
    req.INPUT_06 = listItemName.join(',');
    req.INPUT_07 = listItemVal.join(',');
    req.INPUT_08 = listRegVal.join(',');
    req.INPUT_09 = listTotVal.join(',');
    req.INPUT_10 = listItemCumVal.join(',');
    req.INPUT_11 = listRegCumVal.join(',');
    req.INPUT_12 = listTotCumVal.join(',');
   
    req.INPUT_13 = this.REGet.Region.value;
    req.INPUT_14 = this.regSub_owN_CAPACITY;
    req.INPUT_15 = this.regSub_owN_STORAGE_AREA;
    req.INPUT_16 = this.regSub_hireD_CAPACITY;
    req.INPUT_17 = this.regSub_hireD_STORAGE_AREA;
    req.INPUT_18 = this.regSub_iG_CAPACITY;
    req.INPUT_19 = this.regSub_iG_STORAGE_AREA;
    req.INPUT_20 = this.regSub_peG_CAPACITY;
    req.INPUT_21 = this.regSub_peG_STORAGE_AREA;

    if (this.REGet.month.value >= 4) {
      req.INPUT_22 = Number(this.REGet.year.value) + '-' + (Number(this.REGet.year.value) + 1);
    }
    else if (this.REGet.month.value <= 3) {
      req.INPUT_22 = (Number(this.REGet.year.value) - 1) + '-' + Number(this.REGet.year.value);
    }

    this.service.postData(req, "DepartmentReports").subscribe(data => {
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
  


  IandEGetlistReg: any;
  ApproveIandEReg() {
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "55";
    req.TYPEID = "REGION_INCOME_AR_GET";
    req.INPUT_01 = this.logUserName;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.IandEGetlistReg = data.Details;
        this.search(0);
        this.showloader = false;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
  }

  ApproveIandERequestReg(STATUS) {
    this.showloader = true;
    const req = new InputRequest();
    req.DIRECTION_ID = "55";
    req.TYPEID = "108";
    req.INPUT_01 = this.approvaL_STATUSReg;
    req.INPUT_02 = this.regioN_CODEReg;
    req.INPUT_03 = this.monthReg;
    req.INPUT_04 = this.yearReg;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        let result = data.Details[0];
        if (result.rtN_ID === 1) {
          Swal.fire('success', "" + STATUS + " Successfully", 'success');
          this.IandEApproveModalViewReg.hide();
          this.ApproveIandEReg();
        }
        else {
          Swal.fire('warning', result.statuS_TEXT, 'warning');
          this.IandEApproveModalViewReg.hide();
        }
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');
      this.IandEApproveModalViewReg.hide();
    },
      error => console.log(error));
  }
  monthReg:any;
  yearReg:any;
  totaL_STORAGE_AREAReg:any;
  totaL_CAPACITYReg:any;
  approvaL_STATUSReg:any;
  dateReg:any;
  snoReg:any;
  regioN_CODEReg:any;
  regioN_NAMEReg:any;
  IandEEditReg(sno,regioN_CODE,regioN_NAME,income,cuR_CONSOLIDATED_WH,cuR_REGIONAL_OFFICE_RS,cuR_TOTAL_RS,cuM_CONSOLIDATED_WH,cuM_REGIONAL_OFFICE_RS,cuM_TOTAL_RS,month,year,totaL_STORAGE_AREA,totaL_CAPACITY,approvaL_STATUS,date) {
    if (this.IandEGetlistReg.length > 0) {
      // "month": 2,
      // "year": 2024,
      // "totaL_STORAGE_AREA": 87472,
      // "totaL_CAPACITY": 498590,
      // "approvaL_STATUS": "Pending",
      // "date": "24-02-2025"
      // "sno": 2,
      // "regioN_CODE": "R0001",
      // "regioN_NAME": "Vizianagaram",
      debugger
      this.monthReg = month;
      this.yearReg = year;
      this.totaL_STORAGE_AREAReg = totaL_STORAGE_AREA;
      this.totaL_CAPACITYReg = totaL_CAPACITY;
      this.approvaL_STATUSReg = approvaL_STATUS;
      this.dateReg = date;
      this.snoReg = sno;
      this.regioN_CODEReg = regioN_CODE;
      this.regioN_NAMEReg = regioN_NAME;
      this.IandEApproveModalViewReg.show();
      this.IEAPReg.clear();
      for (let i = 0; i < this.IandETypelist.length; i++) {
          this.IEAPReg.push(this.formBuilder.group({
            ItemName: [null, Validators.required],
            ItemID: [null, Validators.required],
            ItemVal: [null, Validators.required],
            ItemCumVal: [null, Validators.required],
            RegVal: [null, Validators.required],
            RegCumVal: [null, Validators.required],
            TotVal: [null, Validators.required],
            TotCumVal: [null, Validators.required],
          }));
          this.IEAPReg.controls[i].patchValue({
            ItemName: this.IandETypelist[i].incomE_NAME,
            ItemID: income.split(',')[i],
            ItemVal: cuR_CONSOLIDATED_WH.split(',')[i],
            ItemCumVal: cuR_REGIONAL_OFFICE_RS.split(',')[i],
            RegVal: cuR_TOTAL_RS.split(',')[i],
            RegCumVal: cuM_CONSOLIDATED_WH.split(',')[i],
            TotVal: cuM_REGIONAL_OFFICE_RS.split(',')[i],
            TotCumVal: cuM_TOTAL_RS.split(',')[i],
          });
        }
      }
  }
  
}
