import { Component, ElementRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NgxSpinnerModule, NgxSpinnerService } from 'ngx-spinner';
import { CustomDateParserFormatter } from '../../custome-directives/dateformat';
import { CommonServices } from '../../Services/common.services';

// import { ClientSideRowModelModule } from 'ag-grid-community';
import { InputRequest } from '../../Interfaces/employee';
import Swal from 'sweetalert2';
import { ok } from 'assert';

@Component({
    selector: 'app-profile-report',

    templateUrl: './profile-report.component.html',
    styleUrls: ['./profile-report.component.css']

})
export class ProfileReportComponent {

    public defaultColDef;
    public components;
    gridApi: any;
    gridColumnApi: any;
    showloader: boolean = false;
    profilereportdata: any = [];

    ProfileReportForm1: FormGroup;
    constructor(
        private formBuilder: FormBuilder,
        private service: CommonServices,
        private router: Router,
        private spinnerService: NgxSpinnerService,
        private datef: CustomDateParserFormatter
    ) {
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

    }
    ngOnInit() {
        this.ProfileReportForm1 = this.formBuilder.group({

            Region: ['']
        });
        this.getregionlist();
    }
    get PRform1() { return this.ProfileReportForm1.controls; }
    columnDefs = [
        { headerName: 'S.No', unSortIcon: false, width: 50, cellRenderer: 'rowIdRenderer', floatingFilter: false, valueGetter: (params) => params.node.rowIndex + 1, },
        { headerName: 'Name of the Warehouse', width: 200, field: 'warehousE_NAME' },
        { headerName: 'Total Capacity (MTs)', width: 200, field: 'capacity' },
        { headerName: 'Total Reserved(MTs)', width: 200, field: 'occupancy' },
        { headerName: 'Vacant Space(MTs)', width: 200, field: 'vacancy' },
        { headerName: 'Non-Hazardous Insurance Value(Rs)', width: 300, field: 'closinG_NHAZ_INS_WEIGHT' },
        { headerName: 'Hazardous Insurance Value (RS)', width: 300, field: 'closinG_HAZ_INS_WEIGHT' },
        { headerName: 'Total Insurance Value(Rs)', width: 200, field: 'closinG_INS_WEIGHT' },
        { headerName: 'No of Depositors Stock Reserved in Warehouse', width: 250, field: 'stacK_DEPOSITORS' },
        { headerName: 'No of Depositors Registered in Warehouse', width: 250, field: 'totaL_DEPOSITORS' },
        { headerName: 'Total No of Employees', width: 200, field: 'nO_OF_EMPLOYEES' },
        { headerName: 'Warehouse Licence Stutus', width: 200, field: 'expirY_DATE' },
        { headerName: 'WDRA Registration Status', width: 200, field: 'wdrA_DATE' },

    ];

    BindData(params) {
        this.gridApi = params.api;
        this.gridColumnApi = params.columnApi;
        params.api.setRowData(this.profilereportdata);
    }

    Regiontypes: any;
    getregionlist() {
        const req = new InputRequest();
        req.INPUT_01 = "REGIONAL";
        this.showloader = true;
        this.service.postData(req, "GetMasterDetails").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                debugger
                this.Regiontypes = data.Details;
                // if (sessionStorage.getItem("logUserworkLocationtype") == "Regional") {
                //     this.RegBool = true;
                //     this.invform1.Region.patchValue(sessionStorage.getItem("logUserworkLocationCode"));
                //     this.invform.Region.patchValue(sessionStorage.getItem("logUserworkLocationCode"));
                // }
                // else {
                //     this.RegBool = false;
                // }
            }
            else {
                Swal.fire("info", data.StatusMessage, "info");
            }
        },
            error => console.log(error));
    }

    GetDetails() {
        debugger

        if (this.PRform1.Region.value == "" || this.PRform1.Region.value == null) {
            Swal.fire("warning", "Please Select Region Name", "warning");
            return false;
        }
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "54";
        req.TYPEID = "REPORT_360";
        req.INPUT_01 = this.PRform1.Region.value;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.profilereportdata = data.Details;

                this.gridApi.setRowData(this.profilereportdata),
                    this.spinnerService.hide();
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
        a.download = 'Region Wise Consolidated Report 360 Profile.xls';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        this.reloadCurrentRoute();
    }

}
