import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { NgxSpinnerService } from 'ngx-spinner';
import { Router } from '@angular/router';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { DomSanitizer } from '@angular/platform-browser';
import { HttpClient, HttpEventType } from '@angular/common/http';
@Component({
    selector: 'app-empworklocation',
    templateUrl: './empworklocation.component.html',
    styleUrls: ['./empworklocation.component.css']
})
export class empworklocationComponent implements OnInit {
    LogUserId: string = sessionStorage.getItem("logUserCode");
    
    DesignationList: string;
    constructor(
        private formBuilder: FormBuilder,
        private service: CommonServices,
        private router: Router,
        private spinnerService: NgxSpinnerService,
        private datef: CustomDateParserFormatter,
        private sanitizer: DomSanitizer,
    ) {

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
        this.components = {
            rowIdRenderer: function (params) {
                return '' + (params.rowIndex + 1);
            },
        };
    }
    NgbDateStruct: any;
    ngOnInit(): void {
        debugger
        this.LogUserId;
        let now: Date = new Date();
        this.NgbDateStruct = { year: now.getFullYear(), month: now.getMonth() + 1, day: now.getDate() }
        this.RequestForm = this.formBuilder.group({
            Name: [null, Validators.required],
            Designation: [null, Validators.required],
            JoiningDate: [null, Validators.required],
            EmpCode: [null, Validators.required],
            //EarlierWorkLocation: [null, Validators.required],
            PresentWorkLocation: [null, Validators.required],
            JoiningDateAtPresentLocation: [null],
            //ProposedStations: [null],
            ReasonForRequest: [null],
            ProofOfEvidence: [null],
            TTL: [null],
            TTLRemarks: [null],
            status:[null],
            WorkLocTypeO:[null],
            LocationNameO:[null],
            SectionNameO:[null],
            Cat:[null],
            EduQua:[null],
            AddQua:[null],
            NatPla:[null],
            NatDis:[null],
            OthTraDet:[null],
            dob:[null],
            worklocationarray: new FormArray([
                this.formBuilder.group({
                    WorkLocType: [null, Validators.required],
                    LocationName: [null, Validators.required],
                    SectionName: [null],
                    Designation2: [null],
                    JoiningDate2: [null],
                    RelievingDate: [null],
                    flag: [null]
                })
            ])
        });
        this.GetDetails();
        this.LoadDesig();
        //this.LoadLocationTypes();
    }
    columnDefs = [
        { headerName: 'S.No', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },

        //{ headerName: "Name of the Employee", width: 200, field: 'emP_NAME' },
        {
            headerName: 'Name of the Employee', width: 200, field: 'emP_NAME', onCellClicked: this.EmpClick.bind(this),
            cellRenderer: function (params) {
                //return '<u style="color:blue">View</u>';
                return '<u style="color:blue">' + params.value + '</u>';
            }
        },


        { headerName: 'Designation', width: 200, field: 'designation' },
        { headerName: 'Emp Code', width: 200, field: 'emP_CODE' },
        { headerName: 'Date of Joined into APSWC', width: 200, field: 'datE_OF_JOIN' },

        { headerName: 'Category', width: 200, field: 'category' },
        { headerName: 'Educational Qualification', width: 200, field: 'educationaL_QUALIFICATIONS' },
        { headerName: 'Additional Qualification', width: 200, field: 'additionaL_QUALIFICATIONS' },
        { headerName: 'Native Place', width: 200, field: 'nativE_PLACE' },
        { headerName: 'Native District', width: 200, field: 'nativE_DISTRICT' },
        { headerName: 'Other Training Details', width: 200, field: 'otheR_TRAINING_DETAILS' },


        // { headerName: 'Earlier worked station Details', width: 250, field: 'locatioN_NAME' },
        // { headerName: 'Present place of Work', width: 200, field: 'p_PLACE_OF_WORK' },

        // { headerName: 'Requested Station(1-6)', width: 200, field: 'p_LOCATION_NAME' },


        // { headerName: 'Date of working at present station', width: 300, field: 'datE_W_PRESENT_STATION' },
        // // { headerName: 'Proof of Evidence', width: 300, field: 'uploaD_PROOF' },
        // {
        //     headerName: 'Proof of Evidence', width: 200, field: 'uploaD_PROOF',
        // },
        // { headerName: 'Date of request', width: 150, field: 'inserteD_ON' },
        // { headerName: 'Availability of vacancies', width: 200, field: '' },
        // { headerName: 'Reason for Request', width: 200, field: 'reasons' },
        // { headerName: 'Status', width: 200, field: 'status' },
        // { headerName: 'Transferred Location', width: 200, field: 'transferinG_LOC' },
        // { headerName: 'Remarks', width: 200, field: 'tranS_REMARKS' },

        
        
        // { headerName: 'Transferred Location', width: 200, field: '' },
        // { headerName: 'MD Remarks', width: 200, field: 'remarks' },
        // { headerName: 'Status', width: 200, field: 'status' },
    ];
    frameworkComponents: any;
    public defaultColDef;
    pdfbtn: boolean;
    showloader: boolean = false;
    RequestForm: FormGroup;
    isSubmit: boolean = false;
    public components;
    gridApi: any;
    gridColumnApi: any;
    @ViewChild('TransferRequestModal') public TransferRequestModal: ModalDirective;
    get RFF() { return this.RequestForm.controls; }
    get RFFWL() { return this.RFF.worklocationarray as FormArray; }
    get RFFWL1() { return this.RFF.worklocationarray1 as FormArray; }
    BindData(params) {
        this.gridApi = params.api;
        this.gridColumnApi = params.columnApi;
        params.api.setRowData(this.RequestFormlist);
    }
    Submit(i) {
        debugger;
        const req = new InputRequest();
        let WorkLocTypeList: string[] = [];
        let LocationNameList: string[] = [];
        let SectionNameList: string[] = [];
        let DesignationList: string[] = [];
        let JoiningDateList: string[] = [];
        let RelievingDateList: string[] = [];
        let flagList: string[] = [];
        for (let i = 0; i < this.RFFWL.length; i++) {
            WorkLocTypeList.push(this.RFFWL.value[i].WorkLocType?.split(':')[1]);
            if(this.RFFWL.value[i].WorkLocType == '4:others')
            {
                LocationNameList.push(this.RFFWL.value[i].LocationName);
            }
            else
            {
                LocationNameList.push(this.RFFWL.value[i].LocationName?.split(':')[1]);
            }
            SectionNameList.push(this.RFFWL.value[i].SectionName?.split(':')[1]);
            DesignationList.push(this.RFFWL.value[i].Designation2);
            JoiningDateList.push(this.datef.format(this.RFFWL.value[i].JoiningDate2));
            RelievingDateList.push(this.datef.format(this.RFFWL.value[i].RelievingDate));
            flagList.push('1');
        }
        debugger
        if (this.RFF.Name.value == 'null' || this.RFF.Name.value == null || this.RFF.Name.value == '') {
            Swal.fire('Employee Name is not updated');
            return;
        }
        if (this.RFF.Designation.value == 'null' || this.RFF.Designation.value == null || this.RFF.Designation.value == '') {
            Swal.fire('Designation is not updated');
            return;
        }
        if (this.RFF.NatPla.value == 'null' || this.RFF.NatPla.value == null || this.RFF.NatPla.value == '') {
            Swal.fire('Please enter native place');
            return;
        }
        // if (this.RFF.JoiningDate.value == 'null' || this.RFF.JoiningDate.value == null || this.RFF.JoiningDate.value == '') {
        //     Swal.fire('Joining Date is not updated');
        //     return;
        // }
        // if (this.RFF.PresentWorkLocation.value == 'null' || this.RFF.PresentWorkLocation.value == null || this.RFF.PresentWorkLocation.value == '') {
        //     Swal.fire('Present place of working is not updated');
        //     return;
        // }

        // if (this.RFF.JoiningDateAtPresentLocation.value == null || this.RFF.JoiningDateAtPresentLocation.value == '') {
        //     Swal.fire('Please update Joining Date At Present Station');
        //     return;
        // }

        // if (this.RFF.ReasonForRequest.value == null || this.RFF.ReasonForRequest.value == '') {
        //     Swal.fire('Please update Reason for request');
        //     return;
        // }


        for (let i = 0; i <= JoiningDateList.length - 1; i++) {
            if (i < JoiningDateList.length - 1) {
                if (!JoiningDateList[i]) {
                    Swal.fire('Please Select Joining date');
                    return;

                }
                if (!RelievingDateList[i]) {
                    Swal.fire('Please Select Relieving  date');
                    return;
                }
            }
            else {
                if (!JoiningDateList[i]) {
                    Swal.fire('Please Select Joining date');
                    return;
                }

            }
        }

        // if (JoiningDateList > RelievingDateList) {
        //     Swal.fire("Warning", "The Joining Date must be Greater-than the Relieving Date", "warning");

        //     this.RFF.JoiningDate2.setValue(null);
        //     this.RFF.RelievingDate.setValue(null);
        //     return false;
        // }

        if(i == "save")
        {
            req.DIRECTION_ID = "57";
            req.TYPEID = "110";
            req.INPUT_01 = this.RFF.Name.value;
            req.INPUT_02 = this.RFF.Designation.value;
            req.INPUT_03 = this.RFF.JoiningDate.value;
            req.INPUT_06 = WorkLocTypeList.join('||');
            req.INPUT_07 = LocationNameList.join('||');
            req.INPUT_08 = SectionNameList.join('||');
            req.INPUT_09 = DesignationList.join('||');
            req.INPUT_10 = JoiningDateList.join('||');
            req.INPUT_11 = RelievingDateList.join('||'); 
            req.INPUT_12 = flagList.join('||');
            req.INPUT_13 = this.LogUserId;
            req.INPUT_17 = this.RFF.EmpCode.value;
            
            req.INPUT_18 = this.RFF.Cat.value;
            req.INPUT_19 = this.RFF.EduQua.value;
            req.INPUT_20 = this.RFF.AddQua.value;
            req.INPUT_21 = this.RFF.NatPla.value;
            req.INPUT_22 = this.RFF.NatDis.value;
            req.INPUT_23 = this.RFF.OthTraDet.value;
        }
        else
        {
            req.DIRECTION_ID = "57";
            req.TYPEID = "111";
            req.INPUT_06 = WorkLocTypeList.join('||');
            req.INPUT_07 = LocationNameList.join('||');
            req.INPUT_08 = SectionNameList.join('||');
            req.INPUT_09 = DesignationList.join('||');
            req.INPUT_10 = JoiningDateList.join('||');
            req.INPUT_11 = RelievingDateList.join('||'); 
            req.INPUT_12 = flagList.join('||');
            req.INPUT_13 = this.TrxId;
            req.INPUT_14 = this.LogUserId;
        }
        //req.INPUT_04 = this.RFF.PresentWorkLocation.value;
        //req.INPUT_05 = this.RFF.JoiningDateAtPresentLocation.value;
        // req.INPUT_12 = WorkLocTypeList1.join('||');
        // req.INPUT_13 = LocationNameList1.join('||');
        // req.INPUT_14 = SectionNameList1.join('||');
        //req.INPUT_15 = this.RFF.ReasonForRequest.value;
        //req.INPUT_16 = this.RFF.ProofOfEvidence.value;
        this.showloader = true;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                Swal.fire('success', 'Submitted Successfully', 'success');
                this.RequestForm.reset();
                this.TransferRequestModal.hide();
                this.GetDetails();
            }
            else {
                Swal.fire('warning', data.statuS_TEXT, 'warning');
            }
        },
            error => console.log(error));
    }
    RequestFormlist: any;
    GetDetails() {
        debugger
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "57";
        req.TYPEID = "EMP_WORK_LOCATION_GET";
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.RequestFormlist = data.Details;
                this.gridApi.setRowData(this.RequestFormlist),
                    this.spinnerService.hide();
            }
        },
            error => console.log(error));
    }
    Add() {
        this.RequestForm.reset();
        this.RFFWL.reset();
        this.RFFWL.clear();
        this.AddWorklocation();
        // this.RFFWL1.clear();
        this.editbool = false;
        this.RFF.Designation.patchValue(sessionStorage.getItem("logUserDesigName"));
        this.RFF.PresentWorkLocation.patchValue(sessionStorage.getItem("logUserworkLocationName"));
        this.RFF.Name.patchValue(sessionStorage.getItem("EmployeeName"));
        this.RFF.EmpCode.patchValue(sessionStorage.getItem("EmployeeID") == null || sessionStorage.getItem("EmployeeID") == 'null' ? "" : sessionStorage.getItem("EmployeeID"));
        this.RFF.JoiningDate.patchValue(sessionStorage.getItem("JoiningDate"));

        this.RFF.Cat.patchValue(sessionStorage.getItem("category") == "null" || sessionStorage.getItem("category") == "" || sessionStorage.getItem("category") == null ? "" : sessionStorage.getItem("category"));
        this.RFF.EduQua.patchValue(sessionStorage.getItem("educationalqualification") == "null" || sessionStorage.getItem("educationalqualification") == "" || sessionStorage.getItem("educationalqualification") == null ? "" : sessionStorage.getItem("educationalqualification"));
        this.RFF.NatDis.patchValue(sessionStorage.getItem("nativedistrict") == "null" || sessionStorage.getItem("nativedistrict") == "" || sessionStorage.getItem("nativedistrict") == null ? "" : sessionStorage.getItem("nativedistrict"));
        
        // if (sessionStorage.getItem("dob") == "" || sessionStorage.getItem("dob") == "null" || sessionStorage.getItem("dob") == null) {
        //     this.RFF.dob.patchValue('');
        // }
        // else {
        //     this.RFF.dob.patchValue(this.convertDateFormat(sessionStorage.getItem("dob")));
        // }

        this.RFF.dob.patchValue(sessionStorage.getItem("dob") == "" || sessionStorage.getItem("dob") == "null" || sessionStorage.getItem("dob") == null ? "" :this.convertDateFormat(sessionStorage.getItem("dob")));

        //this.RFF.JoiningDateAtPresentLocation.patchValue(sessionStorage.getItem(""));
        //this.RFF.EmpCode.patchValue(sessionStorage.getItem(emP_CODE));
        //this.GetEmployeeDetails(sessionStorage.getItem("EmployeeID"));
        this.TransferRequestModal.show();
    }
    RFFClose() {
        this.TransferRequestModal.hide();
        this.RequestForm.reset();
    }

    preview: string = "";
    seldocpath2: any;
    seldoctype2: any;
    hrefdata: any;

    progressbar: boolean = false;
    public progress: number;
    doc_change: boolean = false;
    public message: string;
    seldoccat2: string = "";

    editbool:boolean = false;
    UpFile:any;
    hidesec:any;
    hidesec1:any;
    LocArr:any[];
    TrxId:any;
    Rejected:boolean = false;
    Approved:boolean = false;
    EmpClick(event) {
        this.LocArr = [];
        this.editbool = true;
        this.TransferRequestModal.show();
        this.TrxId = event.node.data.trX_ID;
        debugger
        this.RFF.JoiningDate.patchValue(event.node.data.datE_OF_JOIN);
        this.RFF.JoiningDateAtPresentLocation.patchValue(event.node.data.datE_W_PRESENT_STATION);
        this.RFF.Designation.patchValue(event.node.data.designation);
        this.RFF.EmpCode.patchValue(event.node.data.emP_CODE);
        this.RFF.Name.patchValue(event.node.data.emP_NAME);
        //this.RFF..patchValue(event.node.data.inserteD_ON);
        this.RFF.PresentWorkLocation.patchValue(event.node.data.locatioN_NAME);
        this.RFF.ReasonForRequest.patchValue(event.node.data.reasons);
        //this.RFF.ProofOfEvidence.patchValue(event.node.data.uploaD_PROOF);
        this.RFF.status.patchValue(event.node.data.status);

        
        this.RFF.Cat.patchValue(event.node.data.category);
        this.RFF.EduQua.patchValue(event.node.data.educationaL_QUALIFICATIONS);
        this.RFF.AddQua.patchValue(event.node.data.additionaL_QUALIFICATIONS);
        this.RFF.NatPla.patchValue(event.node.data.nativE_PLACE);
        this.RFF.NatDis.patchValue(event.node.data.nativE_DISTRICT);
        this.RFF.OthTraDet.patchValue(event.node.data.otheR_TRAINING_DETAILS);

        this.RFF.dob.patchValue(sessionStorage.getItem("dob") == "" || sessionStorage.getItem("dob") == "null" || sessionStorage.getItem("dob") == null ? "" :this.convertDateFormat(sessionStorage.getItem("dob")));
        //this.RFF.dob.patchValue(this.convertDateFormat(sessionStorage.getItem("dob")));

        this.hidesec = event.node.data.p_WORK_LOC_TYPE;
        let length = event.node.data.worK_LOC_TYPE.split('||').length;
        
        if (length >= 1) {
            this.RFFWL.clear();
            for (let i = 0; i < length; i++) {
                this.RFFWL.push(this.formBuilder.group({
                    WorkLocType: [null, Validators.required],
                    LocationName: [null, Validators.required],
                    SectionName: [null, Validators.required],
                    
                    Designation2: [null, Validators.required],
                    JoiningDate2: [null, Validators.required],
                    RelievingDate: [null, Validators.required],
                    flag: [null, Validators.required],
                }));
                this.RFFWL.controls[i].patchValue({
                    WorkLocType: event.node.data.worK_LOC_TYPE.split('||')[i],
                    LocationName: event.node.data.locatioN_NAME.split('||')[i],
                    SectionName: event.node.data.sectioN_NAME.split('||')[i],
                    Designation2: event.node.data.transfeR_DESIGNATION.split('||')[i],
                    JoiningDate2: event.node.data.joininG_DATE.split('||')[i],
                    RelievingDate: event.node.data.relievinG_DATE.split('||')[i],
                    flag: event.node.data.flag.split('||')[i],
                });
            }
        }


       
        


    }


    // LoadLocationTypes() {
    //   this.service.getData("GetWorkLocations").subscribe(data => {

    //     if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
    //       this.worklocations = data.Details;
    //       this.worklocations1 = data.Details;
    //     }

    //   },
    //     error => console.log(error));
    // }

    //worklocations: any = [];
    locations: any = [];
    locationtypeid: string = "";
    sectionshow: boolean = false;
    worklocationchange(i) {
        debugger
        this.locations = [];
        this.locationtypeid = '';
        this.sectionshow = false;
        this.RFFWL.controls[i].patchValue({

            LocationName: null,
            SectionName: null,

        });

        if (this.RFFWL.value[i].WorkLocType) {
            this.locationtypeid = this.RFFWL.value[i].WorkLocType.split(":")[0];
            this.LoadLocations(this.RFFWL.value[i].WorkLocType.split(":")[1]);
        }
        if (this.locationtypeid == "1") {
            this.sectionshow = true;
            this.LoadSections();
        }
    }
    LoadSections() {
        debugger

        this.service.getData("GetSections").subscribe(data => {

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.sections = data.Details;

            }

        },
            error => console.log(error));
    }
    sections: any = [];
    desinations: any = [];
    LoadDesignations() {
        debugger

        this.service.getData("GetDesignations").subscribe(data => {

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.desinations = data.Details;

            }

        },
            error => console.log(error));
    }
    LoadLocations(loctype: string) {
        debugger
        this.showloader = true;
        var data = { "INPUT_01": loctype };
        this.service.postData(data, "GetLocations").subscribe(data => {
            this.showloader = false;

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.locations = data.Details;

            }

        },
            error => console.log(error));
    }
    AddWorklocation() {
        this.RFFWL.push(this.formBuilder.group({
            WorkLocType: [null, Validators.required],
            LocationName: [null, Validators.required],
            SectionName: [null],
            Designation2: [null],
            JoiningDate2: [null],
            RelievingDate: [null],
            flag: [null]
        }));
    }
    RemoveWorklocation(index) {
        this.RFFWL.removeAt(index);
    }


    //worklocations1: any = [];  
    locations1: any = [];
    locationtypeid1: string = "";
    sectionshow1: boolean = false;
    worklocationchange1(i) {
        this.locations1 = [];
        this.locationtypeid1 = '';
        this.sectionshow1 = false;
        this.RFFWL1.controls[i].patchValue({

            LocationName1: null,
            SectionName1: null,

        });

        if (this.RFFWL1.value[i].WorkLocType1) {
            this.locationtypeid1 = this.RFFWL1.value[i].WorkLocType1.split(":")[0];
            this.LoadLocations1(this.RFFWL1.value[i].WorkLocType1.split(":")[1]);
        }
        if (this.locationtypeid1 == "1") {
            this.sectionshow1 = true;
        }

        this.LoadSections1();
        this.LoadDesignations1();
    }
    LoadSections1() {
        this.service.getData("GetSections").subscribe(data => {

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.sections1 = data.Details;

            }

        },
            error => console.log(error));
    }





    locationsO: any = [];
    locationtypeidO: string = "";
    sectionshowO: boolean = false;
    worklocationchangeO() {
        this.locationsO = [];
        this.locationtypeidO = '';
        this.sectionshowO = false;
        this.locationtypeidO = this.RFF.WorkLocTypeO.value.split(":")[0];
        this.LoadLocationsO(this.RFF.WorkLocTypeO.value.split(":")[1]);
        if (this.locationtypeidO == "1") {
            this.sectionshowO = true;
            this.LoadSectionsO();
        }
    }
    LoadSectionsO() {
        this.service.getData("GetSections").subscribe(data => {

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.sectionsO = data.Details;

            }

        },
            error => console.log(error));
    }
    sectionsO: any = [];
    desinationsO: any = [];
    LoadDesignationsO() {
        this.service.getData("GetDesignations").subscribe(data => {

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.desinationsO = data.Details;

            }

        },
            error => console.log(error));
    }
    LoadLocationsO(loctype: string) {
        this.showloader = true;
        var data = { "INPUT_01": loctype };
        this.service.postData(data, "GetLocations").subscribe(data => {
            this.showloader = false;

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.locationsO = data.Details;

            }

        },
            error => console.log(error));
    }






    sections1: any = [];
    desinations1: any = [];
    LoadDesignations1() {
        this.service.getData("GetDesignations").subscribe(data => {

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.desinations1 = data.Details;

            }

        },
            error => console.log(error));
    }
    LoadLocations1(loctype: string) {
        this.showloader = true;
        var data = { "INPUT_01": loctype };
        this.service.postData(data, "GetLocations").subscribe(data => {
            this.showloader = false;

            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.locations1 = data.Details;

            }

        },
            error => console.log(error));
    }

    Desiglist: any[];
    LoadDesig() {
        debugger;
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = "56";
        req.TYPEID = "DESIGNATION_GET";
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
                this.Desiglist = data.Details;
            }
        },
            error => console.log(error));
    }


    AddWorklocation1() {
        this.RFFWL1.push(this.formBuilder.group({
            WorkLocType1: [null, Validators.required],
            LocationName1: [null, Validators.required],
            SectionName1: [null],
        }));
    }
    RemoveWorklocation1(index) {
        this.RFFWL1.removeAt(index);
    }

    minDate: string;
    getCurrentDate(): Date {
        return new Date();
    }

    ARSubmit(i) {
        debugger
        if (i == 'Approved') {
            if (this.RFF.TTL.value == null || this.RFF.TTL.value == '') {
                Swal.fire('Please select Location to transfer');
                return;
            }
        }
        this.showloader = true;
        const req = new InputRequest();
        req.DIRECTION_ID = '55';
        req.TYPEID = '107';
        if(this.RFF.TTL.value == 'others')
        {
            if(this.sectionshowO)
            {
                req.INPUT_01 = this.RFF.WorkLocTypeO.value.split(":")[1]+' - '+this.RFF.SectionNameO.value.split(":")[1];
            }
            else{
                req.INPUT_01 = this.RFF.WorkLocTypeO.value.split(":")[1]+' - '+this.RFF.LocationNameO.value.split(":")[1];
            }
        }
        else
        {
            req.INPUT_01 = this.RFF.TTL.value;
        }
        req.INPUT_02 = this.RFF.TTLRemarks.value;
        req.INPUT_03 = i;
        req.INPUT_04 = this.TrxId;
        this.service.postData(req, "DepartmentReports").subscribe(data => {
            this.showloader = false;
            if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; }
            if (data.StatusCode == "100") {
                Swal.fire('success', 'Request ' + i + ' Successfully', 'success');
                this.RequestForm.reset();
                this.TransferRequestModal.hide();
                this.GetDetails();
            
            }
            else {
                Swal.fire('warning', data.statuS_TEXT, 'warning');
            }
        },
            error => console.log(error));
    }


    Other:boolean=false;
    OthersClick()
    {
        if(this.RFF.TTL.value == 'others')
        {
            this.Other = true;
        }
        else
        {
            this.Other = false;
        }
    }




    ToDateChange(i) {
        debugger
        if (this.datef.format(this.RFFWL.value[i].RelievingDate) < this.datef.format(this.RFFWL.value[i].JoiningDate2)) {
            Swal.fire("Warning", "The Joining Date must be greater than the Relieving Date", "warning");
            this.RFFWL.controls[i].patchValue({
                JoiningDate2:null,
                RelievingDate:null,
            });
            return false;
        }
    }
    

    convertDateFormat(dateString: string): string {
        const [year, month, day] = dateString.split('-');
        return `${day}-${month}-${year}`;
    }



    // GetEmployeeDetails(emP_CODE: string) {
    //   debugger
    //   const req = new InputRequest();  
    //   req.INPUT_01 = emP_CODE;
    //   // var data = { 'INPUT_01': this.f.EmpAadhaar.value };
    //   this.service.postData(req, "GetEmployeeDetails").subscribe(data => {
    //     if(data.statusCode == "401"){ this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
    //       const empdata = data.Details[0];
    //       if (empdata) {
    //         //this.RFF.Name.patchValue(sessionStorage.getItem(empdata.emP_NAME));
    //         this.RFF.JoiningDate.patchValue(sessionStorage.getItem((empdata.joininG_DATE ? empdata.joininG_DATE : "").replace("T00:00:00", "")));
    //         this.RFF.JoiningDateAtPresentLocation.patchValue(sessionStorage.getItem((empdata.joininG_DATE ? empdata.joininG_DATE : "").replace("T00:00:00", "")));
    //         this.RFF.EmpCode.patchValue(sessionStorage.getItem(empdata.emP_ID));
    //         this.RFF.EmpCode.patchValue(sessionStorage.getItem(emP_CODE));
    //       }
    //     }
    //     else
    //       Swal.fire('warning', data.StatusMessage, 'warning');

    //   },
    //     error => console.log(error));

    // }
}
