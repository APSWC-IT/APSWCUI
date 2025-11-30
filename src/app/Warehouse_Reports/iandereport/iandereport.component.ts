import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormGroup, FormBuilder, FormArray } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonServices } from 'src/app/Services/common.services';
import { InputRequest } from 'src/app/Interfaces/employee';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-iandereport',
  templateUrl: './iandereport.component.html',
  styleUrls: ['./iandereport.component.css']
})
export class iandereportComponent implements OnInit {
  logUserrole: string = sessionStorage.getItem("logUserrole");
  isPasswordChanged: string = sessionStorage.getItem("logUserisChangePassword");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");

  showloader: boolean = false; IandEForm: FormGroup; iandeList: any = []; mothlist: any[]; yearlist: any[];
  constructor(private service: CommonServices, private router: Router, private formBuilder: FormBuilder, private ElementRef: ElementRef) {
    if (!this.logUserrole || this.isPasswordChanged == "0") {
      this.router.navigate(['/Login']);
      return;
    }
  }
  ngOnInit(): void {
    this.LoadMonths();
    this.LoadYears();
    this.GetIandETypeList();
    this.IandEForm = this.formBuilder.group({
      month: [null],
      year: [null],
      region: [null],
      warehouse: [null],
    });
    this.IEApprovalForm = this.formBuilder.group({
      month: [null],
      year: [null],
      StorageArea: [null],
      Capacity: [null],
      Region: [null],
      District: [null],
      IEArray: new FormArray([
        this.formBuilder.group({
          ItemName: [null],
          ItemID: [null],
          ItemVal: [null],
          ItemCumVal: [null],
        })
      ])
    });

  }
  LoadMonths() {
    this.showloader = true;
    const req = new InputRequest();
    req.INPUT_01 = 'Months';
    req.INPUT_02 = this.workLocationCode;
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
    req.TYPEID = 'YEARS_NUMBERS';
    req.DIRECTION_ID = '37';
    this.service.postData(req, "SFSP37").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.yearlist = data.Details;
      }
    },
      error => console.log(error));
  }
  WarehouseList: any[];
  LoadWLNameList() {
    debugger
    if (this.iande.region.value == 'ALL') {
      this.iande.warehouse.patchValue('ALL');
    }
    else {
      const req = new InputRequest();
      req.DIRECTION_ID = "50";
      req.TYPEID = "REGIONAL_OFFICE";
      req.INPUT_01 = "WAREHOUSE";
      req.INPUT_02 = this.iande.region.value;
      this.showloader = true;
      this.service.postData(req, "DepartmentReports").subscribe(data => {
        this.showloader = false;
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          debugger
          this.WarehouseList = data.Details;
        }
      },
        error => console.log(error));
    }
  }

  get iande() { return this.IandEForm.controls; }
  LoadDetails() {
    this.iandeList = [];
    this.IEAP.clear();
    this.IEApprovalForm.reset();
    const req = new InputRequest();
    debugger
    if (this.iande.region.value == 'ALL' && this.iande.warehouse.value == 'ALL') {
      req.DIRECTION_ID = "59";
      req.TYPEID = "ALL_INCOME_SUM";
      req.INPUT_01 = this.iande.month.value;
      req.INPUT_02 = this.iande.year.value;
    }
    else if (this.iande.region.value != 'ALL' && this.iande.warehouse.value == 'ALL') {
      req.DIRECTION_ID = "59";
      req.TYPEID = "REGION_WISE_INCOME_SUM";
      req.INPUT_01 = this.iande.month.value;
      req.INPUT_02 = this.iande.year.value;
      req.INPUT_03 = this.iande.region.value;
    }
    else {
      req.DIRECTION_ID = "59";
      req.TYPEID = "WAREHOUSE_WISE_INCOME_SUM";
      req.INPUT_01 = this.iande.month.value;
      req.INPUT_02 = this.iande.year.value;
      req.INPUT_03 = this.iande.warehouse.value;
    }
    //req.INPUT_03 = this.iande.region.value;
    //req.INPUT_04 = this.iande.warehouse.value;
    debugger
    this.showloader = true;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        debugger
        this.iandeList = data.Details;
        if (this.iandeList.length > 0) {
          debugger
          this.pdf = true;
          this.IandEApp.Capacity.setValue(this.iandeList[0].capacity);
          this.IandEApp.StorageArea.setValue(this.iandeList[0].storagE_AREA);
          this.IandEApp.month.setValue(this.iandeList[0].month);
          this.monthname = this.mothlist.filter(m => m.column2 == this.IandEApp.month.value)[0].column1;
          this.IandEApp.year.setValue(this.iandeList[0].year);
          const income = this.iandeList[0].income;
          const current = this.iandeList[0].currenT_MONTH_RS;
          const cumilative = this.iandeList[0].cumulativE_BALANCE_RS;
          this.location = this.iandeList[0].location;
          this.IEAP.clear();
          for (let i = 0; i < this.IandETypelist.length; i++) {
            debugger;
            this.IEAP.push(this.formBuilder.group({
              ItemName: [null],
              ItemID: [null],
              ItemVal: [null],
              ItemCumVal: [null],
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
      }
      else {
        this.pdf = true;
        this.iandeList = [];
      }
    },
      error => console.log(error));
  }
  IandETypelist: any;
  GetIandETypeList() {
    const req = new InputRequest();
    req.DIRECTION_ID = "55";
    req.TYPEID = "INCOME_MASTER_GET";
    this.showloader = true;
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.IandETypelist = data.Details;
      }
      else {
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));
  }
  IEApprovalForm: FormGroup; monthname: any; location: any;
  appendMonth() { this.monthname = this.mothlist.filter(m => m.column2 == this.IandEApp.month.value)[0].column1; }
  get IandEApp() { return this.IEApprovalForm.controls }
  get IEAP() { return this.IandEApp.IEArray as FormArray; }
  boldRows: number[] = [12, 13, 39, 40, 41, 42];
  shouldBeBold(i: number): boolean { return this.boldRows.includes(i); }

  DownloadPDF()
  {
    const jsPDF = require('jspdf').jsPDF;
    var doc = new jsPDF();
    doc.autoTable({
      html: '#ARView', styles: {
        textColor: [0, 0, 0],
        fontStyle: 'normal',
        overflow: 'linebreak',
        lineWidth: 0.2,
      },
      headStyles: {
        fillColor: [255, 255, 255],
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
        cells[j].style.border = '1px solid black';
        if (j != 0) {
          cells[j].style.textAlign = 'center';
        }
      }
      for (let j = 0; j < cellsh.length; j++) {
        cellsh[j].style.backgroundColor = '#808080';
        cellsh[j].style.color = 'white';
        cellsh[j].style.border = '1px solid black';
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
    window.location.href = this.service.sidemenuurl + '/IandEReport';
  }
  pdf:boolean=false;
}
