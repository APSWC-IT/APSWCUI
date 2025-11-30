import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { FormBuilder, FormGroup} from '@angular/forms';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import Swal from 'sweetalert2';

@Component({
    selector: 'app-permissionsopen',
    templateUrl: './permissionsopen.component.html',
    styleUrls: ['./permissionsopen.component.css']
})
export class permissionsopenComponent implements OnInit {
    LogUserId: string = sessionStorage.getItem("logUserCode");
    logUserName: string = sessionStorage.getItem("logUserCode");
    logUserrole: string = sessionStorage.getItem("logUserrole");
    logUsersection: string = sessionStorage.getItem("logUserSectionID");
    logUserDesignation:string = sessionStorage.getItem("logUserDesigName");
    DesignationList: string;
    NDTcirculation: number;
    constructor(
        private formBuilder: FormBuilder,
        private service: CommonServices,
        private router: Router,
        private spinnerService: NgxSpinnerService,
        private datef: CustomDateParserFormatter
    ) 
    {
        this.defaultColDef = {
            unSortIcon: true,
            editable: false,
            sortable: true,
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
        this.components = {
            rowIdRenderer: function (params) {
                return '' + (params.rowIndex + 1);
            },
        };
    }
    ngOnInit(): void {
        this.perForm = this.formBuilder.group({
            DateOfReqRecByItWing: [null],
            DateOfRecOfRM: [null],
            NameOfRegion: [null],
            NameOfWarehouse: [null],
            LoginId: [null],
            DateAppByMd: [null],
            PermissionSeekingFrom: [null],
            PermissionSeekingTo: [null],
            Remarks: [null]
        });
        const now = new Date();
        this.today = now.toISOString().split('T')[0]; // Format: yyyy-MM-dd
        this.GetDetails();
        this.LoadRegion();
    }
    today: string;
    columnDefs = [
        { headerName: 'S.No', unSortIcon: false, width: 50, cellRenderer: 'rowIdRenderer', floatingFilter: false },
        { headerName: 'Date of Request Received by IT Wing', width: 170, field: 'datE_OF_REQUEST' },
        { headerName: 'Date of Recommendation of RM', width: 170, field: 'datE_OF_RECOMMEND' },
        { headerName: 'Name of the Region', width: 170, field: 'regioN_NAME' },
        { headerName: 'Name of the Warehouse', width: 170, field: 'warehousE_NAME' },
        { headerName: 'Login ID', width: 170, field: 'namE_OF_LOGIN' },
        { headerName: 'Name of the User', width: 170, field: 'employeE_NAME' },
        { headerName: 'Date of Approval by MD', width: 170, field: 'approveD_DATE_MD' },
        { headerName: 'Permission seeking from', width: 170, field: 'permissioN_FROM' },
        { headerName: 'Permission up to', width: 170, field: 'permissioN_UP' },
        { headerName: 'Remarks', width: 170, field: 'remarks' },
        {
            headerName: 'Action', width: 100, onCellClicked: this.editClick.bind(this),
            cellRenderer: function (params) {
                return '<u style="color:blue">Edit</u>';
            }
        },
    ];
    frameworkComponents: any;
    public defaultColDef;
    pdfbtn: boolean;
    showloader: boolean = false;
    perForm: FormGroup;
    isSubmit: boolean = false;
    public components;
    gridApi: any;
    gridColumnApi: any;
    @ViewChild('perModal') public perModal: ModalDirective;
    get TD() { return this.perForm.controls; }

    BindData(params) {
        this.gridApi = params.api;
        this.gridColumnApi = params.columnApi;
        params.api.setRowData();
    }
    Submit(i) {
        debugger;
        if (this.TD.DateOfReqRecByItWing.value == null || this.TD.DateOfReqRecByItWing.value == '') {
            Swal.fire('Please select Date of Request Received by IT Wing');
            return;
        }
        if (this.TD.DateOfRecOfRM.value == null || this.TD.DateOfRecOfRM.value == '') {
            Swal.fire('Please select Date of recommendation of RM');
            return;
        }
        if (this.TD.NameOfRegion.value == null || this.TD.NameOfRegion.value == '') {
            Swal.fire('Please select Name of the Region');
            return;
        }
        if (this.TD.NameOfWarehouse.value == null || this.TD.NameOfWarehouse.value == '') {
            Swal.fire('Please select Name of the Warehouse');
            return;
        }
        if (this.TD.LoginId.value == null || this.TD.LoginId.value == '') {
            Swal.fire('Please select Login ID');
            return;
        }
        if (this.TD.DateAppByMd.value == null || this.TD.DateAppByMd.value == '') {
            Swal.fire('Please select Date of Approval by MD');
            return;
        }
        if (this.TD.PermissionSeekingFrom.value == null || this.TD.PermissionSeekingFrom.value == '') {
            Swal.fire('Please select Permission seeking from');
            return;
        }
        if (this.TD.PermissionSeekingTo.value == null || this.TD.PermissionSeekingTo.value == '') {
            Swal.fire('Please select Permission up to');
            return;
        }
        if (this.TD.Remarks.value == null || this.TD.Remarks.value == '') {
            Swal.fire('Please enter remarks');
            return;
        }
        const req = new InputRequest();
        if(i == 'save')
        {
            req.DIRECTION_ID = "64";
            req.TYPEID = "101";
            req.INPUT_01 = this.datef.format(this.TD.DateOfReqRecByItWing.value);
            req.INPUT_02 = this.datef.format(this.TD.DateOfRecOfRM.value);
            req.INPUT_03 = this.TD.NameOfRegion.value;
            req.INPUT_04 = this.TD.NameOfWarehouse.value;
            req.INPUT_05 = this.TD.LoginId.value;
            req.INPUT_06 = this.datef.format(this.TD.DateAppByMd.value);
            req.INPUT_07 = this.datef.format(this.TD.PermissionSeekingFrom.value);
            req.INPUT_08 = this.datef.format(this.TD.PermissionSeekingTo.value);
            req.INPUT_09 = this.TD.Remarks.value;
        }
        else if(i == 'update')
        {
            
            req.DIRECTION_ID = "64";
            req.TYPEID = "102";
            req.INPUT_10 = this.TrxId;
            req.INPUT_01 = this.datef.format(this.TD.DateOfReqRecByItWing.value);
            req.INPUT_02 = this.datef.format(this.TD.DateOfRecOfRM.value);
            req.INPUT_03 = this.TD.NameOfRegion.value;
            req.INPUT_04 = this.TD.NameOfWarehouse.value;
            req.INPUT_05 = this.TD.LoginId.value;
            req.INPUT_06 = this.datef.format(this.TD.DateAppByMd.value);
            req.INPUT_07 = this.datef.format(this.TD.PermissionSeekingFrom.value);
            req.INPUT_08 = this.datef.format(this.TD.PermissionSeekingTo.value);
            req.INPUT_09 = this.TD.Remarks.value;
        }
        this.showloader = true;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            debugger
            if (data.statusCode == "401") {
                Swal.fire('warning', 'UnAuthorized User', 'warning');
                this.router.navigate(['/Login']);
                return;
            }
            if (data.StatusCode == "100") {
                Swal.fire('success', 'Submitted Successfully', 'success');
                this.perModal.hide();
                this.perForm.reset();
                this.GetDetails();
            }
            else {
                Swal.fire('warning', data.statuS_TEXT, 'warning');
            }
        },
            error => console.log(error));
    }
    ToDolist: any;
    GetDetails() {
        debugger
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "64";
        req.TYPEID = "PERMISSION_OPEN";
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.ToDolist = data.Details;
                this.gridApi.setRowData(this.ToDolist);
            }
        },
            error => console.log(error));
    }
    Add() {
        this.perModal.show();
        this.perForm.reset();
        this.editbool = false;
    }
    TDClose() {
        this.perModal.hide();
        this.perForm.reset();
    }
    editbool:boolean=false;
    TrxId:any;
    GmBool:boolean;
    WarehouseName:any;
    EmpId:any;
    editClick(event)
    {
        this.editbool = true;
        this.perModal.show();
        this.TrxId = event.node.data.trX_ID;
        this.TD.DateOfReqRecByItWing.patchValue(this.datef.parse2(event.node.data.datE_OF_REQUEST));
        this.TD.DateOfRecOfRM.patchValue(this.datef.parse2(event.node.data.datE_OF_RECOMMEND));
        this.TD.NameOfRegion.patchValue(event.node.data.namE_OF_REGION);
        this.WarehouseName = event.node.data.namE_OF_WAREHOUSE;
        this.EmpId = event.node.data.namE_OF_LOGIN;
        this.regChange();
        //this.TD.NameOfWarehouse.setValue(event.node.data.namE_OF_WAREHOUSE);
        //this.TD.LoginId.patchValue(event.node.data.namE_OF_LOGIN);
        this.TD.DateAppByMd.patchValue(this.datef.parse2(event.node.data.approveD_DATE_MD));
        this.TD.PermissionSeekingFrom.patchValue(this.datef.parse2(event.node.data.permissioN_FROM));
        this.TD.PermissionSeekingTo.patchValue(this.datef.parse2(event.node.data.permissioN_UP));
        this.TD.Remarks.patchValue(event.node.data.remarks);
    }
    RegionOffice:any[];
    LoadRegion() {
        this.spinnerService.show();
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "50";
        req.TYPEID = "SECTION_GET";
        req.INPUT_01 = "WAREHOUSE";
        this.service.postData(req, "DepartmentReports").subscribe(data => {
          this.showloader = false;
          if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
            this.RegionOffice = data.Details;
            this.spinnerService.hide();
          }
        },
          error => console.log(error));
          this.spinnerService.hide();
    }
    warehouseList:any[];
    regChange()
    {
        this.TD.NameOfWarehouse.setValue(null);
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "50";
        req.TYPEID = "REGIONAL_OFFICE";
        req.INPUT_01 = "WAREHOUSE";
        req.INPUT_02 = this.TD.NameOfRegion.value;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                this.warehouseList = data.Details;
                if(this.editbool)
                {
                    this.TD.NameOfWarehouse.setValue(this.WarehouseName);
                    this.LoadEmpIdList();
                }
            }
        },
            error => console.log(error));
    }
    EmpIdList:any[];
    LoadEmpIdList() {
        
        this.TD.LoginId.setValue(null);
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "50";
        req.TYPEID = "EMP_GET";
        req.INPUT_01 = this.TD.NameOfWarehouse.value;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.EmpIdList = data.Details;
                if(this.editbool)
                {
                    this.TD.LoginId.setValue(this.EmpId);
                }
            }
        },
          error => console.log(error))
    }
    //this.TD.NameOfRegion.value

    // getMinDate(): string | null {
    //     const fromDate = this.TD.PermissionSeekingFrom.value;
    //     return fromDate;
    // }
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
      ExportToExcel(): void {
          const htmlTable = this.generateHTMLTableWithHighlight1();
          const blob = new Blob([htmlTable], { type: 'application/vnd.ms-excel' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'permissionsopen.xls';
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
          window.location.href = this.service.sidemenuurl + '/permissionsopen';
      }
    
}
