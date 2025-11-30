import { HttpClient, HttpEventType } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ThemeService } from 'ng2-charts';
import { retryWhen } from 'rxjs/operators';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { DatePipe } from '@angular/common'
import { storagecharges } from 'src/app/Interfaces/user';
import { ServiceCharter } from 'src/app/Interfaces/user';
import { Editor, Toolbar, toHTML } from "ngx-editor";
import { FormControl, FormGroup,FormBuilder,Validators, FormArray } from '@angular/forms';
import { User, Inspection, WareHouseMaster } from 'src/app/Interfaces/user'
import { ViewChild } from '@angular/core';
import{Router}from '@angular/router';
import { ModalDirective } from 'ngx-bootstrap/modal';
import {PatternValidator} from '@angular/forms';
import { MustMatch } from 'src/app/custome-directives/must-match.validator';
import{EncrDecrServiceService} from 'src/app/Services/encr-decr-service'
import { AgGridAngular } from 'ag-grid-angular';
import { DSButtonRendererComponent } from 'src/app/custome-directives/DSbutton-renderer.component';
import { analyzeAndValidateNgModules, TmplAstRecursiveVisitor } from '@angular/compiler';
import { CustomDateParserFormatter } from 'src/app/custome-directives/dateformat';
import { DomSanitizer } from '@angular/platform-browser';
import { FindValueSubscriber } from 'rxjs/internal/operators/find';
@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css']
})
export class HomePageComponent implements OnInit {
  @ViewChild('previewModal') public previewModal: ModalDirective;
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  loguser: string=sessionStorage.getItem("logUserCode");  
  loguserrole: string = sessionStorage.getItem("logUserrole");

  get cir() { return this.circularsForm.controls; } 
  get pro() { return this.ProformasForm.controls; }  
  get go() { return this.GOSForm.controls; }  

  get bd() { return this.bdimages.controls; }  

  /*columnDefs = [

    /*{ headerName: 'S.No', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Section Name', width: 120, field: 'SECTION_NAME' },
    { headerName: 'Circular Subject', width: 120, field: 'CIRCULAR_SUBJECT' },
    { headerName: 'Circular Num', width: 120, field: 'CIRCULAR_NUM' },
    { headerName: 'Date', width: 100, field: 'DATE_OF_POSTING' },
    { headerName: 'Pdf', width: 150, field: '' },
    { headerName: 'S.No', unSortIcon: false, width: 60, cellRenderer: 'rowIdRenderer', floatingFilter: false },
    { headerName: 'Warehouse Type', width: 120, field: 'warehousE_NAME' },
    { headerName: 'Total Storage Capacity', width: 150, field: 'warehousE_CODE' },
    //{ headerName: 'Warehouse Address', width: 180, field: 'address' },
    { headerName: 'Regional Office', width: 120, field: 'region' }, 
    {
      headerName: 'Action',unSortIcon: false, width: 100,  floatingFilter: false, cellRenderer: 'buttonRenderer',hide: (this.IsPerUpdate != "1"),
      cellRendererParams: {        
        viewClick: this.ViewEmployee.bind(this), 
      },
    }  
    
  ]*/

  
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  dropdownSettings = {};

  scrollForm: FormGroup;
  bdimages: FormGroup;
  submitted:boolean=false;
  showloader:boolean=false;
  MailDomainDD : any [];
  SendButton:boolean=false;

  dname:any;
  doc_change: boolean = false;
  public progressC: number;
  public messageC: string;
  
  public progressG: number;


  public progressbd5: number;
  public progressbd4: number;
  public progressbd3: number;
  public progressbd2: number;
  public progressbd1: number;


  public messageG: string;
  preview_Tendrdoc: any;
  TenderPath:any;
  GOPath:any;
  TendarDoc:any;

  public Items: any;
  public Commoditys: any;
  public Insurances: any;
  public PackageType: any;
  public selecteditemname: string;
  public selectedcommodityname: string;
  public selectedpackagetypename: string;
  public Weight: string;
  public stdrate: string;
  public highrate1: string;
  public highrate2: string;
  public selectedinsurance: string;
  public storagecharge: storagecharges;
  public progress4: number;
  public message4: string;
  public response: { dbPath: '' };
  public isCreate: boolean;
  public name: string;
  public inspectiondesc: string;
  public selectedWarehousename: any;
  public inspection: Inspection;
  public users: Inspection[] = [];
  public warehouse: WareHouseMaster[] = []; 
  public baseurl: string;
  public FileData: any;
  public cmresponse: {dbPath: ''};
  public ministerresponse: {dbPath: ''};
  public chairmanresponse: {dbPath: ''};
  editor: Editor;
  editor3:Editor;
  editor2:Editor;
  editor1: Editor;
  public sectiondesc: string;
  public scname: string;
  public selectedsectionname: string;
  public Sections: any;
  public sectiondays: string;
  public servicecharter: ServiceCharter;
  public scrollmessage: string;
  Scrollmsglist: any = [];
  formsm = true;
  newsForm: FormGroup;
  newslist: any = [];
  newstitle: string;
  newscontent: string;
  newslink: string;
  newshiden = true;
  tenderForm:FormGroup;

  public Cfsubmit: boolean = false;

  tenderlist:any=[];
  public tendername:string;
  public tenderenddate:string;
  public tenderdownloaddate:string;
  formtender=true;
   cirurl:any;

  formcirculars=true;
  formpanda=true;
  formgos=true;
  Tbl=false;
  circularsForm:FormGroup;
  ProformasForm:FormGroup;
  GOSForm:FormGroup;
  cirlist:any=[];
  Type = [];
  sections:any=[];
  employeeleavetypelist: any = [];
  emptypes : any = [];
  EmpLeaveType: any = [];
  emptypeerrordiv: boolean = true;
  public defaultColDef;
  gridApi: any;
  gridColumnApi: any;
  public components;
   frameworkComponents: any; 
   sysdt: any;

  toolbar: Toolbar = [
    ["bold", "italic"],
    ["underline", "strike"],
    ["code", "blockquote"],
    ["ordered_list", "bullet_list"],
    [{ heading: ["h1", "h2", "h3", "h4", "h5", "h6"] }],
    ["link", "image"],
    ["text_color", "background_color"],
    ["align_left", "align_center", "align_right", "align_justify"]
  ];

  MailSettingsAddForm:FormGroup;
  formedit = true;
  formedit1=true;
  formedit2=true;
  formedit3=true;
  formabout: FormGroup;
  apswcabout: string;
  divapswcabout: string;
  formourvision: FormGroup;
  ourvision: string;
  divourvision: string;
  GalleryForm:FormGroup;

 // @ViewChild('agGrid') agGrid: AgGridAngular;

  constructor(private sanitizer: DomSanitizer, private datef: CustomDateParserFormatter,
    private http: HttpClient, private router: Router,public datepipe: DatePipe,
    private formBuilder: FormBuilder, private service: CommonServices,
    private EncrDecr: EncrDecrServiceService) {
     
    this.baseurl = this.service.filebaseUrl;
    this.newsForm = this.formBuilder.group({
      newstitle: ['', Validators.required],
      newscontent: ['', Validators.required],
      newslink: ['', Validators.required],
    TendarDoc: [''],
    });
    this.getGalleryImages();
    //this.LoadGalleryyear();
    this.GetSECTIONType();
    this.GetgoType();
    this.LoadGalleryType();
    this.Getnewsmessage();
    this.GetBD();
    this.MailSettingsAddForm = this.formBuilder.group({
      MailID: ['', [Validators.required, Validators.pattern(/[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/)]],
      Password: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(20), Validators.pattern(/^(?=.*[A-Z])(?=.*[!@#\$%\^&\*])(?=.{8,20})/)]],
      ConfirmPassword: ['', [Validators.required, Validators.minLength(8), Validators.maxLength(20), Validators.pattern(/^(?=.*[A-Z])(?=.*[!@#\$%\^&\*])(?=.{8,20})/)]],
      MailDomain: ['', Validators.required],
      PortNumber: ['', Validators.required],
    },
      {
        validator: MustMatch('Password', 'ConfirmPassword')
      });

     /* this.defaultColDef = {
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
      }; */

    /*

    this.form = this.formBuilder.group({
      orders: new FormArray([])
    });
    //formArrayName="orders"    
      
    this.frameworkComponents = {
    buttonRenderer: HomePageComponent,
      }   
  
    this.components = {
      rowIdRenderer: function (params) {
        return '' + (params.rowIndex + 1);
      }};*/
  }

  @ViewChild('agGrid') agGrid: AgGridAngular;
  @ViewChild('PhotoViewModal') public PhotoViewModal: ModalDirective;


  form: FormGroup;
  
  images = [];

  ViewEmployee(row) {
    debugger;
    const data = row.rowData;    
    //this.GetEmpDetails_View(data);
    //this.Employeeprofilemodal.show();
  }

  

  ngOnInit(): void 
  {
    
     this.circularsForm = this.formBuilder.group({     
       section: [null, Validators.required],
       CirSubject: ['',Validators.required],
       cirNum: ['',Validators.required],
       dateOfPost:['',Validators.required],
       cirDoc:[''], 
       isHO:[''],
       isRO:[''],
       isWH:[''],
      isOther:['']
     
     });
     this.CircularChange("T");
    
    
    this.Sections = ["B AND L", "M AND QC", "F AND A", "Engineering", "P AND A", "Conference"];
    this.Items = ["FOOD GRAINS"];
    this.Commoditys = ["RAW RICE", "NFCL Neem Urea", "Kribhco Urea", "IFFCO Urea", "BOILED RICE"];
    this.PackageType = ["GUNNIES", "Gunnies/HDPE"];
    this.Insurances = ["Including Insurance", "Without Insurance"];

    this.editor = new Editor();
    this.formabout = new FormGroup({
      apswcabout: new FormControl("", Validators.required)

    });
    this.editor1 = new Editor();
    this.formwhy = new FormGroup({
      apswcwhy: new FormControl("", Validators.required)

    });
    this.editor2 = new Editor();
    this.formourvision = new FormGroup({
      ourvision: new FormControl("", Validators.required)

    });
    this.editor3 = new Editor();
    this.formourobjective = new FormGroup({
      ourobjective: new FormControl("", Validators.required)

    });
    this.ProformasForm = this.formBuilder.group({     
      proSubject: [null, Validators.required],
      ProSubjectType: ['',Validators.required],
       
      proDoc:[''], 
     
    
    });

    this.GOSForm = this.formBuilder.group({     
      GOName: [null, Validators.required],
       
      GODate: [null, Validators.required],
       
       
      GODoc:[null, Validators.required], 
     
    
    });
    this.getimagecontentdata();
    this.getcontentdata();
    this.getvisiondata()
    this.getwhycontentdata();
    this.getobjectivedata();
    
    //this.LoadMonths() ;
    this.LoadEmployeeTypes();
    this.LoadSections();   
    

    this.dropdownSettings = {
      singleSelection: false,
      idField: 'column1',
      textField: 'column1',
      selectAllText: 'Select All',
      unSelectAllText: 'UnSelect All',
      itemsShowLimit: 3,
      allowSearchFilter: true
    };

    this.GalleryForm = this.formBuilder.group({
     // year: ['', Validators.required],
      Gallerytype: ['', Validators.required],
      Galleryname: ['', Validators.required],
      Base64Image: [''],
      galremarks:[''],
      file: new FormControl('', [Validators.required]),
      fileSource: new FormControl('', [Validators.required])
    });

    this.bdimages = this.formBuilder.group({
      
       bd1name: [''],
       bd1designation: [''],
       bd1photo: [''],
       bd1code: [''],


       bd2name: [''],
       bd2designation: [''],
       bd2photo: [''],
       bd2code: [''],

       
       bd3name: [''],
       bd3designation: [''],
       bd3photo: [''],
       bd3code: [''],



       bd4name: [''],
       bd4designation: [''],
       bd4photo: [''],
       bd4code: [''],


       bd5name: [''],
       bd5designation: [''],
       bd5photo: [''],
       bd5code: [''],
       
     });

    this.formimages = new FormGroup({
      cmname: new FormControl("", Validators.required),
      cmdesignation: new FormControl("", Validators.required),
      cmphoto: new FormControl("", Validators.required),
      ministerphoto: new FormControl("", Validators.required),
      ministername: new FormControl("", Validators.required),
      ministerdesignation: new FormControl("", Validators.required),
      chairmanphoto: new FormControl("", Validators.required),
      chairmanname: new FormControl("", Validators.required),
      chairmandesignation: new FormControl("", Validators.required)
    });
    this.isCreate = true;
   
    this.baseurl=this.service.baseUrl; //= "https://apswc.ap.gov.in/APSWCAPP" //https://localhost:44310
    this.getWarehouseMaster();
    this.getInspectionlist();  
    this.scrollForm = this.formBuilder.group({

      scrollmessage: ['', Validators.required]

    });
    this.GetScrollmessage();
    
  this.tenderForm=this.formBuilder.group({
     
    tendername:['',Validators.required],  
    tenderdownloaddate:['',Validators.required],  
    tenderenddate:['',Validators.required] , 
    TendarDoc: ['',]  
  
  });  
  this.Gettendermessage();
  this.MailDomain();
  }
  get f1() { return this.scrollForm.controls; }
 
/*
  get ordersFormArray() {
    return this.form.controls.orders as FormArray;
  }*/

  divapswcwhy: string;
  formourobjective: FormGroup;
/*
  BindData(params) {
    this.gridApi = params.api;
    this.gridColumnApi = params.columnApi;
    //this.LoadWareHousList();
    this.gridApi.setRowData(this.mothlist);
    //this.gridApi.sizeColumnsToFit();
  }*/
  getcontentdata() {
    this.service.getDataHome("GetHomePageConent").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.divapswcabout = data.Details[0]["abouT_APSWC"];

        if (!this.divapswcabout) {
          this.formedit = false;
        }
        else {
          this.formedit = true;
        }
      }
      else {
       // Swal.fire('error', data.statusmessage, 'error');
      }
    });
  }
  apswcedit() {
    this.formedit = false;
    this.formabout.value.apswcabout = this.divapswcabout;
  }

  whycancelsubmit()
  {
    this.getwhycontentdata();
  }
  cancelsubmit(){
    this.getcontentdata();
  }
  visioncancelsubmit()
  {
    this.getvisiondata();
  }
  apswcwhyedit() {
    this.formedit1 = false;
  }
  cancelbjectSubmit(){
  this.getobjectivedata();  
  }
  onSubmit() {
    if (!this.formabout.value.apswcabout) {
      Swal.fire('info', 'Please Enter the apswc about', 'info');
      return;
    }
    const req = new InputRequest();  
    req.DIRECTION_ID = "3";
    req.TYPEID = "UPD_ABOUT";
    req.INPUT_01 = this.formabout.value.apswcabout;
    this.service.postDataHome(req, "HomePageConentInsert").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('info', data.StatusMessage, 'info');

        this.getcontentdata();
      }
      else {
        Swal.fire('error', data.StatusMessage, 'error');
      }
    });
  }

  formwhy: FormGroup;
  whyonSubmit() 
  {
    if (!this.formwhy.value.apswcwhy) 
    {
      Swal.fire('info', 'Please Enter the our objective', 'info');
      return;
    }
    if (this.formwhy.value.apswcwhy.length < 150)
    {
      Swal.fire('info', 'Please Enter our objective minimum 150 characters', 'info');
      return;
    }
    const req = new InputRequest();  
    req.DIRECTION_ID = "3";
    req.TYPEID = "UPD_WHY";
    req.INPUT_01 = this.formwhy.value.apswcwhy;
    this.service.postDataHome(req, "HomePageConentInsert").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('info', data.StatusMessage, 'info');
        this.getwhycontentdata();
      }
      else {
        Swal.fire('error', data.StatusMessage, 'error');
      }
    });
  }
 

  getwhycontentdata()
   {
    this.service.getDataHome("GetHomePageConent").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.divapswcwhy = data.Details[0]["whY_APSWC"];

        if (!this.divapswcwhy) {
          this.formedit1 = false;
        }
        else {
          this.formedit1 = true;
        }
      }
      else {
       // Swal.fire('error', data.statusmessage, 'error');
      }
    });
  }
  getvisiondata() {
    this.service.getDataHome("GetHomePageConent").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.divourvision = data.Details[0]["ouR_VISION"];

        if (!this.divourvision) {
          this.formedit2 = false;
        }
        else {
          this.formedit2 = true;
        }
      }
      else {
        //Swal.fire('error', data.statusmessage, 'error');
      }
    });
  }
  visionapswcedit() {
    this.formedit2 = false;
  }
  divourobjective: string;
  visiononSubmit() {
    if (!this.formourvision.value.ourvision) {
      Swal.fire('info', 'Please Enter the our objective', 'info');
      return;
    }
    if (this.formourvision.value.ourvision.length < 150) {
      Swal.fire('info', 'Please Enter our objective minimum 150 characters', 'info');
      return;
    }
    const req = new InputRequest();  
    req.DIRECTION_ID = "3";
    req.TYPEID = "UPD_VISION";
    req.INPUT_01 = this.formourvision.value.ourvision;
    this.service.postDataHome(req, "HomePageConentInsert").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('info', data.StatusMessage, 'info');

        this.getcontentdata();
      }
      else {
        Swal.fire('error', data.StatusMessage, 'error');
      }
    });
  }
  apswcobjectiveedit() {
    this.formedit3 = false;
  }
  getobjectivedata() {
    this.service.getDataHome("GetHomePageConent").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.divourobjective = data.Details[0]["ouR_OBJECTIVES"];

        if (!this.divourobjective) {
          this.formedit3 = false;
        }
        else {
          this.formedit3 = true;
        }
      }
      else {
       // Swal.fire('error', data.statusmessage, 'error');
      }
    });
  }

  onobjectSubmit() {
    if (!this.formourobjective.value.ourobjective) {
      Swal.fire('info', 'Please Enter the our objective', 'info');
      return;
    }
    if (this.formourobjective.value.ourobjective.length < 150) {
      Swal.fire('info', 'Please Enter our objective minimum 150 characters', 'info');
      return;
    }
    const req = new InputRequest(); 
    req.DIRECTION_ID = "3";
    req.TYPEID = "UPD_OBJECTIVES";
    req.INPUT_01 = this.formourobjective.value.ourobjective;
    this.service.postDataHome(req, "HomePageConentInsert").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('info', data.StatusMessage, 'info');

        this.getobjectivedata();
      }
      else {
        Swal.fire('error', data.StatusMessage, 'error');
      }
    });
  }
  cmphoto1:string;
  progress:number;
  message:string="";
  progress1:number;
  message1:string="";
  progress2:number;
  message2:string="";
  public uploadFile = (files) => {
    if (files.length === 0) {
      return;
    }

    let fileToUpload = <File>files[0];
    const formData = new FormData();
    //for (let file of files)  
    //formData.append(file.name, file);  
    formData.append('file', fileToUpload, fileToUpload.name);
    //formData.append('username', "chandu");
    
    this.http.post(this.baseurl+'api/FilesUpload/GalleryUploadFileDetails', formData, {reportProgress: true, observe: 'events'})
      .subscribe(event => {
        if (event.type === HttpEventType.UploadProgress)
          this.progress = Math.round(100 * event.loaded / event.total);
        else if (event.type === HttpEventType.Response) {
          this.message = 'Upload success.';
          
          this.onUploadcmFinished(event.body);
        }
      });
  }
  public onUploadcmFinished = (event) => {
    this.cmresponse = event;
    this.cmphoto1=this.cmresponse.dbPath;
    
  }
  formimages:FormGroup;
  cmphoto:string;
  ministerphoto:string;
  chairmanphoto:string;
  get subf() { return this.formimages.controls }

  getimagecontentdata() {
    this.service.getDataHome("GetHomePageConent").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.cmphoto=data.Details[0]["cM_PHOTO"];
        this.cmphoto1=data.Details[0]["cM_PHOTO"];
         this.subf.cmname.setValue(data.Details[0]["cM_NAME"])
         this.subf.cmdesignation.setValue(data.Details[0]["cM_DESIGNATION"]);
         this.subf.ministername.setValue(data.Details[0]["ministeR_NAME"])
        this.ministerphoto=data.Details[0]["ministeR_PHOTO"];
        this.subf.ministerdesignation.setValue(data.Details[0]["ministeR_DESIGNATION"]);
        this.subf.chairmanname.setValue(data.Details[0]["chairmaN_NAME"])
        this.chairmanphoto=data.Details[0]["chairmaN_PHOTO"];
        this.subf.chairmandesignation.setValue(data.Details[0]["chairmaN_DESIGNATION"]);
      }
      else {
       // Swal.fire('error', data.statusmessage, 'error');
      }
    });
  }
  UpdateCMDetails()
  {
    debugger;
    if(!this.formimages.value.cmname)
    {
Swal.fire("info","Please Enter CM Name","info");
return;
    }
    else if(!this.formimages.value.cmdesignation)
    {
      Swal.fire("info","Please Enter CM Designation","info");
return;
    }
    else if(!this.cmphoto1)
    {
      Swal.fire("info","Please upload CM Photo","info");
return;
    }

    const req=new InputRequest();
    req.DIRECTION_ID="3";
    req.TYPEID="UPD_CM";
    req.INPUT_01=this.formimages.value.cmname;
    req.INPUT_02=this.formimages.value.cmdesignation;
    req.INPUT_03= this.cmphoto1  //this.createImgPath(this.cmphoto1);


 this.service.postData(req,"HomePageConentInsert").subscribe(data => {
      debugger;
       if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {  
         Swal.fire('info', data.StatusMessage,'info');   
         this.getimagecontentdata();
       }
       else
       {
        Swal.fire('error', data.StatusMessage,'error');   
       }
      });


  }

  public createImgPath = (serverPath: string) => {
    return this.baseurl + `${serverPath}`;
  }
  ministerphoto1:string;
  public uploadMinisterFile = (files) => {
    if (files.length === 0) {
      return;
    }
    
    let fileToUpload = <File>files[0];
    const formData = new FormData();
    //for (let file of files)  
    //formData.append(file.name, file);  
    formData.append('file', fileToUpload, fileToUpload.name);
    //formData.append('username', "chandu");
    debugger;
    this.http.post(this.baseurl+'api/FilesUpload/GalleryUploadFileDetails', formData, {reportProgress: true, observe: 'events'})
      .subscribe(event => {
        if (event.type === HttpEventType.UploadProgress)
          this.progress1 = Math.round(100 * event.loaded / event.total);
        else if (event.type === HttpEventType.Response) {
          this.message1 = 'Upload success.';
          
          this.onUploadministerFinished(event.body);
        }
      });
  }

  public onUploadministerFinished = (event) => {
    this.ministerresponse = event;
    this.ministerphoto1=this.ministerresponse.dbPath;
    //console.log(this.ministerphoto);
    
  }
  chairmanphoto1:string;
  UpdateChairmanDetails()
  {
   debugger 
    if(!this.formimages.value.chairmanname)
    {
Swal.fire("info","Please Enter Chairman Name","info");
return;
    }
    else if(!this.formimages.value.chairmandesignation)
    {
      Swal.fire("info","Please Enter Chairman Designation","info");
return;
    }

    else if(!this.chairmanphoto)
    {
      Swal.fire("info","Please upload Chairman Photo","info");
return;
    }

    


    const req=new InputRequest();
    req.DIRECTION_ID="3";
    req.TYPEID="UPD_CHAIRMAN";
    req.INPUT_01=this.formimages.value.chairmanname;
    req.INPUT_02=this.formimages.value.chairmandesignation;
    req.INPUT_03=this.chairmanphoto; //this.createImgPath(this.chairmanphoto);

    

 this.service.postData(req,"HomePageConentInsert").subscribe(data => {
  debugger;
   if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {  
     Swal.fire('info', data.StatusMessage,'info');   
     
this.getimagecontentdata();
   }
   else
   {
    Swal.fire('error', data.StatusMessage,'error');   
   }
  });


    

  }
  public uploadChairmanFile = (files) => {
    debugger
    if (files.length === 0) {
      return;
    }
    debugger
    let fileToUpload = <File>files[0];
    const formData = new FormData();
    //for (let file of files)  
    //formData.append(file.name, file);  
    formData.append('file', fileToUpload, fileToUpload.name);
    //formData.append('username', "chandu");
    debugger;
    this.http.post(this.baseurl+'api/FilesUpload/GalleryUploadFileDetails', formData, {reportProgress: true, observe: 'events'})
      .subscribe(event => {
        if (event.type === HttpEventType.UploadProgress)
          this.progress2 = Math.round(100 * event.loaded / event.total);
        else if (event.type === HttpEventType.Response) {
          this.message2 = 'Upload success.';
          
          this.onUploadchairmanFinished(event.body);
        }
      });
  }
  public onUploadchairmanFinished = (event) => {
    this.chairmanresponse = event;
    this.chairmanphoto=this.chairmanresponse.dbPath;
    //console.log(this.ministerphoto);
    
  }
  public createImgPath1 = (serverPath: string) => {
    return this.baseurl + `/${serverPath}`;
  }
  public EditInspection = (id: string) => {

  }

  UpdateMinisterDetails()
  {
    
    if(!this.formimages.value.ministername)
    {
Swal.fire("info","Please Enter Minister Name","info");
return;
    }
    else if(!this.formimages.value.ministerdesignation)
    {
      Swal.fire("info","Please Enter Minister Designation","info");
return;
    }

    else if(!this.ministerphoto1)
    {
      Swal.fire("info","Please upload Minister Photo","info");
return;
    }
    const req=new InputRequest();
    req.DIRECTION_ID="3";
    req.TYPEID="UPD_MINISTER";
    req.INPUT_01=this.formimages.value.ministername;
    req.INPUT_02=this.formimages.value.ministerdesignation;
    req.INPUT_03=   this.ministerphoto1;//this.createImgPath(this.ministerphoto1);
  this.service.postData(req,"HomePageConentInsert").subscribe(data => {
  debugger;
   if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {  
     Swal.fire('info', data.StatusMessage,'info');   
     this.getimagecontentdata();
   }
   else
   {
    Swal.fire('error', data.StatusMessage,'error');   
   }
  });
  }
  private getInspectionlist = () => {
    // this.http.get(this.baseurl + '/api/APSWC/InsecpctionList')
    //   .subscribe(res => {
      this.service.getData("InsecpctionList").subscribe(res => {
        this.users = res as Inspection[];
      
      });
  }
  public DeleteInspection = (id: string) => {
    var filtered = this.users.filter(function (item) {
      return item.WarehouseId !== id;

    });
    

    this.users = filtered;
  }
  private getWarehouseMaster = () => {
    // this.http.get(this.baseurl + '/api/APSWC/WareHouseMaster')
    //   .subscribe(res => {
        this.service.getData("WareHouseMaster").subscribe(res => {
        this.warehouse = res as WareHouseMaster[];
        console.log(this.warehouse);
      });
  }
  public onCreate = () => {

    const req = new InputRequest(); 
    // this.inspection = {
    //   WarehouseId:this.selectedWarehousename.warehouseCode,
    //   WarehouseName: this.selectedWarehousename.warehouseName,
    //   Description: this.inspectiondesc,
    //   uploadeddate:new Date(),
    //   FilePath: this.response.dbPath
    // }
    if (this.name === '' || this.name === null || this.name === undefined) {
      Swal.fire('info', 'Please Enter Name', 'info');
      return false;
    }
    if (this.selectedWarehousename === '' || this.selectedWarehousename === null || this.selectedWarehousename === undefined) {
      //alert("Please Select WareHouse Name");
      Swal.fire('info', 'Please Select WareHouse Name', 'info');
      return false;
    }
    if (this.inspectiondesc === '' || this.inspectiondesc === null || this.inspectiondesc === undefined) {
      //alert("Please Enter Inspection Description");
      Swal.fire('info', 'Please Enter Inspection Description', 'info');
      return false;
    }
    //  if (this.file === '' || this.file === null || this.file === undefined) {
    //   alert("Please Upload File");
    //   return;
    //  }

    console.log(this.selectedWarehousename.warehouseCode);
    this.inspection = {
      WarehouseId: this.selectedWarehousename.warehouseCode,
      WarehouseName: this.selectedWarehousename.warehouseName,
      Description: this.inspectiondesc,
      uploadeddate: new Date(),
      FilePath: this.response.dbPath
    }

    req.DIRECTION_ID = "2";
    req.TYPEID = "201";
    req.INPUT_01 = this.selectedWarehousename.warehouseName;
    req.INPUT_02 = this.inspectiondesc;
    req.INPUT_03 = new Date().toString();
    req.INPUT_04 = this.selectedWarehousename.warehouseCode;
    req.INPUT_05 = "Inspection";
    req.INPUT_06 = this.response.dbPath;

    // this.http.post(this.baseurl + '/api/APSWC/InspectionRegistration', this.inspection)
    //   .subscribe(res => {
      this.service.postDataHome(req,"InspectionRegistration").subscribe(data => {
        this.getInspectionlist();
        this.isCreate = false;
      });
  }
  public returnToCreate = () => {
    this.isCreate = true;
    this.selectedWarehousename = '';
    this.inspectiondesc = '';
  }
  public uploadFinished = (event) => {
    this.response = event;

  }

  public onSubmit1 = () => {
    let methodname = "SectionRegistration";

    this.storagecharge = {
      ItemName: this.selecteditemname,
      CommodityName: this.selectedcommodityname,
      PackageName: this.selectedpackagetypename,
      Weight: this.Weight,
      STDRate: this.stdrate,
      HighRate1: this.highrate1,
      HighRate2: this.highrate2,
      Insurance: this.selectedinsurance
    }

    this.service.postData(this.storagecharge, methodname).subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        let result = data.Details[0];
        Swal.fire('success', "Storage Charges Details Saved Successfully !!!", 'success');
      }
      else
        Swal.fire('warning', data.StatusMessage, 'warning');

    },
      error => console.log(error));
    // this.http.post('http://localhost/APSWCAPP/api/APSWC/SectionRegistration', this.storagecharge)
    //   .subscribe(res => {
    //     console.log(res);
    //   });
  }

  keyPress(event: any) {
    let charCode = event.keyCode;
    if ((charCode <= 32) || (charCode > 64 && charCode < 91) || (charCode > 96 && charCode < 123)) {
      return true;
    }
    else {
      Swal.fire('info', 'Enter Only Characters', 'info');
      return false;
    }
    return true;
  }
 
  public onSectionSubmit = () => {

    if (this.selectedsectionname === '' || this.selectedsectionname === null || this.selectedsectionname === undefined) {
      Swal.fire('info', 'Please Select Section Name', 'info');
      return false;
    }
    if (this.sectiondesc === '' || this.sectiondesc === null || this.sectiondesc === undefined) {
      //alert("Please Select WareHouse Name");
      Swal.fire('info', 'Please enter Description', 'info');
      return false;
    }
    if (this.sectiondays === '' || this.sectiondays === null || this.sectiondays === undefined) {
      //alert("Please Enter Inspection Description");
      Swal.fire('info', 'Please Enter No of Days', 'info');
      return false;
    }
   
    this.servicecharter = {
      Sectionname: this.selectedsectionname,
      name: this.scname,
      SectionDescription: this.sectiondesc,
      SectionDays: this.sectiondays


    }
    const req = new InputRequest(); 
    req.DIRECTION_ID = "3";
    req.TYPEID = "INS_SERVICECHARTER";
    req.INPUT_01 = this.selectedsectionname;
    req.INPUT_02 = this.sectiondesc;
    req.INPUT_03 = this.sectiondays;
    req.INPUT_04 = this.selectedsectionname;

    this.service.postData(req, "ServiceCharterInsert").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('info', data.statusmessage, 'info');
      }
      else {
        Swal.fire('error', data.statusmessage, 'error');
      }
    });

  }
  GetScrollmessage() {
    const req = new InputRequest(); 
    req.DIRECTION_ID = "3";
    req.TYPEID = "GET_SCROLL";

    this.service.postDataHome(req, "GetScrollNewMessage").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Scrollmsglist = data.Details;
      this.formsm=true;
      }
      else {
        Swal.fire('error', data.StatusMessage, 'error');
        this.formsm=false;
      }
    });

  }
  AddMeessage() {
    this.formsm = false;
  }

  editmessage(msg: any) {
    const req = new InputRequest();  
    req.DIRECTION_ID = "3";
    req.TYPEID = "UPD_SCROLL";
    req.INPUT_01 = msg.contenT_ID;
    req.INPUT_02 = msg.contenT_TYPE;
    req.INPUT_03 = msg.contenT_TITLE;
    req.INPUT_04 = msg.contenT_BODY;
    req.INPUT_05 = msg.contenT_LINK;
    req.INPUT_06 = msg.contenT_PHOTO;
    req.INPUT_07 = "0";
    this.service.postData(req, "ScrollNewMessageInsert").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('info', data.StatusMessage, 'info');
        this.formsm = true;
        this.GetScrollmessage();
      }
      else {
        Swal.fire('error', data.StatusMessage, 'error');
      }
    });


  }

  onscrollSubmit() 
  {

    this.submitted = true;
if(this.scrollForm.controls.scrollmessage.value==""||this.scrollForm.controls.scrollmessage.value==null||this.scrollForm.controls.scrollmessage.value==undefined){
  Swal.fire('info','please enter scroll message','info');
  return;
}

    if (this.scrollForm.invalid) {
      return false;
    }

    const req = new InputRequest(); 
    req.DIRECTION_ID = "3";
    req.TYPEID = "INS_SCROLL";
    req.INPUT_01 = "S";
    req.INPUT_02 = "";
    req.INPUT_03 = this.scrollForm.value.scrollmessage;

    this.service.postData(req, "ScrollNewMessageInsert").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('info', data.StatusMessage, 'info');

        this.GetScrollmessage();
      }
      else {
        Swal.fire('error', data.StatusMessage, 'error');
      }
    });
    // alert('Success!! :-)\n\n'+JSON.stringify(this.scrollForm.value,null,4));


  }

  cancel() {
    this.submitted = false;
    this.scrollForm.reset();
    this.GetScrollmessage();
  }
  Getnewsmessage() {
    const req = new InputRequest(); 
    req.DIRECTION_ID = "3";
    req.TYPEID = "GET_NEWS";

    this.service.postDataHome(req, "GetScrollNewMessage").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.newslist = data.Details;
this.newshiden=true;
      }
      else {
       // Swal.fire('error', data.StatusMessage, 'error');
        this.newshiden=false;
      }
    });

  }

  get f() { return this.newsForm.controls; }

  editnews(msg: any) {
    const req = new InputRequest(); 
    req.DIRECTION_ID = "3";
    req.TYPEID = "UPD_NEWS";
    req.INPUT_01 = msg.contenT_ID;
    req.INPUT_02 = msg.contenT_TYPE;
    req.INPUT_03 = msg.contenT_TITLE;
    req.INPUT_04 = msg.contenT_BODY;
    req.INPUT_05 = msg.contenT_LINK;
    req.INPUT_06 = msg.contenT_PHOTO;
    req.INPUT_07 = "0";
    this.service.postData(req, "ScrollNewMessageInsert").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('info', data.StatusMessage, 'success');
        this.newshiden = true;
        this.Getnewsmessage();
      }
      else {
        Swal.fire('error', data.StatusMessage, 'error');
      }
    });


  }
  newsonSubmit() {
    this.submitted = true;

    if (!this.newsForm.controls.newstitle.value) {
      Swal.fire("info", "Please Enter News Title", "info")
      return;
    }
     if (!this.newsForm.controls.newscontent.value) {
      Swal.fire("info", "Please Enter News content", "info")
      return;
    }
    if (!this.TenderPath) {
      Swal.fire("info", "Please Upload News Image", "info")
      return;
    }


    const req = new InputRequest();  
    req.DIRECTION_ID = "3";
    req.TYPEID = "INS_NEWS";
    req.INPUT_01 = "N";
    req.INPUT_02 = this.newsForm.value.newstitle;
    req.INPUT_03 = this.newsForm.value.newscontent;
    req.INPUT_04 = this.newsForm.value.newslink;
    req.INPUT_05 =this.TenderPath;

    this.service.postData(req, "ScrollNewMessageInsert").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        Swal.fire('info', data.StatusMessage, 'info');

        this.Getnewsmessage();
      }
      else {
        Swal.fire('error', data.StatusMessage, 'error');
      }
    });

  }

  public uploadFinished1 = (event) => {
    this.response = event;

  }

  public createImgPath2 = (serverPath: string) => {
    //return this.baseurl+`/${serverPath}`;
    return `${this.service.filebaseUrl.replace("api/FilesUpload", "")}${serverPath}`;
  }

  onnewsReset() {

    this.submitted = false;
   this.newsForm.reset();
   this.Getnewsmessage();
  }
  AddNews() {
    this.newshiden = false;
  }
  Tendercancel(){
    this.formtender=true;
    this.tenderForm.reset();
  }

  ClearCirFields() 
  {
    
    this.Cfsubmit = false;

    this.cir.section.setValue(null);
    this.cir.CirSubject.setValue('');
    this.cir.cirNum.setValue('');
    this.cir.date.setValue('');
  }

  ClearProFields() 
  {
    
    this.Cfsubmit = false;

    this.pro.ProSubjectType.setValue(null);
    this.pro.proSubject.setValue('');
    this.pro.proDoc.setValue('');
    
  }

  Circularcancel(){
    this.formcirculars=true;
    this.ClearCirFields();
    //this.circularsForm.reset();
  }

  Proformacancel(){
    this.formpanda=true;
    this.ClearProFields(); 
  }
  goscancel(){
    this.formgos=true;
    this.Cfsubmit = false;
   this.GOSForm.reset();
  }

  cirVal:any;
  CircularChange(val)
  {  
    this.cirVal=val;
     //this.Cfsubmit=true;
   //this.showloader = true;
    const req = new InputRequest();    
    req.TYPEID='CIRCULAR_DETAILS';      
    if(val=="T")
    {
    //let k=5;
      let today: Date= new Date();
      let CurrentDt: string = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
      req.INPUT_01 =CurrentDt;
    }
    this.service.postData(req, "Circulars").subscribe(data => {
      //this.showloader = false;
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning');
       this.router.navigate(['/Login']); return; }
        if (data.StatusCode == "100") {
          this.Tbl=true;
        this.cirlist = data.Details; 
        //this.cirurl=this.sanitizer.bypassSecurityTrustUrl(data.Details['pagE_UPLOAD']); 
      }      
      else
      {
        //Swal.fire('warning', data.StatusMessage, 'warning');
        this.Tbl=false;
        //this.cirlist =null;
      }
        
    },
      error => console.log(error));
  }

  oncheckboxchange(checkedname: string, e: any) {
    if (e.target.checked) {
      this.Type.push(checkedname);
      this.emptypeerrordiv = true;
     // this.emptypes_append.push(checkedname);
    }
    else {
      this.Type = this.Type.filter(m => m != checkedname);
     //this.emptypes_append = this.emptypes_append.filter(m => m != checkedname);
    }
    if (this.Type.length === [].length) {
      this.emptypeerrordiv = false;
      return false;
    }
    else { this.emptypeerrordiv = true; }
  }  
 

  LoadSections() {
    this.service.getData("GetSections").subscribe(data => {
      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.sections = data.Details;
      }
    },
      error => console.log(error));
  }

  LoadEmployeeTypes() {
    this.service.getData("GetEmployeeTypes").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.emptypes = [];
        this.emptypes = data.Details;
        this.employeeleavetypelist = [];
        this.emptypes.forEach((val, i) => {
          this.EmpLeaveType = {
            EmployeeID: val.id,
            EmployeeTYpe: val.emP_TYPE,  
            Isselected: false
          };
          this.employeeleavetypelist.push(this.EmpLeaveType);

        })
      }
    },
      error => console.log(error));
  }
  
  
Gettendermessage() 
{
  const req=new InputRequest();
  req.DIRECTION_ID="3";
  req.TYPEID="GET_TENDERS";
    
  this.service.postDataHome(req,"GetScrollNewMessage").subscribe(data => {
     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {  
     this.tenderlist=data.Details;
   
     }
     else
     {
      Swal.fire('error', data.StatusMessage,'error');   
     }
    });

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

getpandalist:any[];
GetSECTIONType() 
{
  const req=new InputRequest();
  
  req.TYPEID="P_A_SECTION";
    
  this.service.postData(req,"GETFerReceiptInGateIN").subscribe(data => {
     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {  
     this.getpandalist=data.Details;
   
     }
     else
     {
    //  Swal.fire('error', data.StatusMessage,'error');   
     }
    });

}



getgolist:any[];
GetgoType() 
{
  const req=new InputRequest();
  
  req.TYPEID="GO_GET";
  req.DIRECTION_ID="36";
    
  this.service.postData(req, "FAFunds36").subscribe(data => {
     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {  
     this.getgolist=data.Details;
   
     }
     else
     {
    //  Swal.fire('error', data.StatusMessage,'error');   
     }
    });

}
TendersView(filepath)
{
this.decryptFile1(filepath);
}

CircularView(filepath)
{
 // this.decryptFile1(filepath);
 if(this.service.baseUrl.includes('uat'))
 {
  this.hrefdata= filepath.replace('wwwroot','https://uatapswc.ap.gov.in/apswcapp')
  window.open(this.hrefdata, '_blank');
 }
 else{
  this.hrefdata= filepath.replace('wwwroot','https://apswc.ap.gov.in/apswcapp')
  window.open(this.hrefdata, '_blank');
 }
}

circularID:any;
DeleteCircular(CirId :any): void {   
  //const data = row.data;
 this.circularID=CirId;
  Swal.fire({
    title: 'Are you sure you want to delete this Circular?',
    showDenyButton: true,
    showCancelButton: true,
    confirmButtonText: 'Delete',
    denyButtonText: `Don't delete`,
  }).then((result) => {
    /* Read more about isConfirmed, isDenied below */
    if (result.isConfirmed) {
      this.FinalDeleteCircular();        
    } else if (result.isDenied) {
      return false
    }
  })   
}
FinalDeleteCircular()
{
  this.showloader = true;    
  const req = new InputRequest();
  req.INPUT_01 =this.circularID;    
  req.DIRECTION_ID="29";
  req.TYPEID="106";
  

  this.service.postData(req, "Circulars").subscribe(data => {
    this.showloader = false;
    if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
      Swal.fire('success', "Circular ID : " + this.circularID + " , Circular Deatils Deleted Successfully !!!", 'success');
      //this.reloadCurrentRoute();
      this.CircularChange(this.cirVal);
    }
    else
      Swal.fire('warning', data.StatusMessage, 'warning');
  },
    error => console.log(error));
}



Txid:any;
DeletePerforma(CirId :any): void {   
  //const data = row.data;
  this.Txid="";
 this.Txid=CirId;
  Swal.fire({
    title: 'Are you sure you want to delete this Proforma?',
    showDenyButton: true,
    showCancelButton: true,
    confirmButtonText: 'Delete',
    denyButtonText: `Don't delete`,
  }).then((result) => {
    /* Read more about isConfirmed, isDenied below */
    if (result.isConfirmed) {
      this.FinalDeleteProforma();        
    } else if (result.isDenied) {
      return false
    }
  })   
}

FinalDeleteProforma()
{
  this.showloader = true;    
  const req = new InputRequest();
  req.INPUT_01 =this.Txid;    
 
  req.TYPEID="112";
  

  this.service.postData(req, "GETFerReceiptInGateIN").subscribe(data => {
    this.showloader = false;
    if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
      Swal.fire('success',  "Proforma Deleted Successfully !!!", 'success');
      this.reloadCurrentRoute();
    }
    else
      Swal.fire('warning', data.StatusMessage, 'warning');
  },
    error => console.log(error));
}
hrefdata:any;
decryptFile1(filepath) {
  if (filepath) {
    //this.showloader = true;
    this.service.decryptFile(filepath, "DecryptFile")
      .subscribe(data => {
        let blob: any;
        console.log(data.docBase64);

        if (data.docBase64.includes('application/pdf')) {
          blob = this.service.s_sd((data.docBase64).split(',')[1], "application/pdf");

        }
        else if (data.docBase64.includes('image/png')) {
          blob = this.service.s_sd((data.docBase64).split(',')[1], "image/png");

        }
        else if (data.docBase64.includes('image/jpg') || data.docBase64.includes('image/jpeg')) {
          blob = this.service.s_sd((data.docBase64).split(',')[1], "image/jpg");
        }
        const blobUrl = URL.createObjectURL(blob);
       
        this.showloader = false;

        this.hrefdata = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
       // this.router.navigate([]).then(result => {  window.open(this.hrefdata, '_blank'); });  
      // window.open(this.hrefdata, '_blank');
      },
        error => {
          console.log(error);
          
          this.showloader = false;
        });
  }
  else
  this.showloader = false;


  this.VIEW();
}
VIEW()
{
  window.open(this.hrefdata, '_blank');
}
    
AddTender()
{
  this.formtender=false;
}

Addcirculars()
{
  this.formcirculars=false;
}


AddProforma()
{
  this.GetSubjectType();
  
  this.formpanda=false;
}


AddGos()
{ 
  this.formgos=false;
}



edittender(msg:any)
{
  const req=new InputRequest();
  req.DIRECTION_ID="3";
  req.TYPEID="UPD_TENDERS";
  req.INPUT_01=msg.contenT_ID;
  req.INPUT_02=msg.contenT_TYPE;
  req.INPUT_03=msg.contenT_TITLE;
  req.INPUT_04=msg.contenT_BODY;
  req.INPUT_05=msg.contenT_LINK;
  req.INPUT_06=msg.contenT_PHOTO;
  req.INPUT_07="0";
  this.service.postData(req,"ScrollNewMessageInsert").subscribe(data => {
     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {  
       Swal.fire('info', data.StatusMessage,'info');   
       this.formtender=true;
       this.tenderForm.reset();
      this.Gettendermessage();
     }
     else
     {
      Swal.fire('error', data.StatusMessage,'error');   
     }
    });


}

preview_GOdoc:any; 
TenderuploadFile(event,Type) {
  //this.dname=docName;
  this.seldocpath = "";
  this.seldoctype = "";
  //this.seldoctype2 = "";
  //this.Authstatus = 0;
  if (event.target.files && event.target.files[0]) {
    let filetype = event.target.files[0].type;
    let filesize = event.target.files[0].size;

    if (event.target.files.length === 0) {
      return false;
    }
    if(Type != "News")
    {    if (filetype != 'application/pdf' && filetype != 'application/PDF') {
      Swal.fire('info', 'Please upload pdf files only', 'info');
      return false;
    }
  }


    if (filetype == 'image/jpeg' || filetype == 'image/png')
      this.seldoctype = 'IMAGE';
    else
      this.seldoctype = 'PDF';

    if (filesize > 10615705) {
      Swal.fire('info', 'File size must be upto 10 MB', 'info');
      return false;
    }
    this.seldoccat = filetype;

    const reader = new FileReader();
    reader.onload = () => {
      if (this.seldoctype == "PDF") {
        const result = reader.result as string;
        const blob = this.service.s_sd((result).split(',')[1], this.seldoccat);
        const blobUrl = URL.createObjectURL(blob);   
        if(Type == "GO")
        {
          this.preview_GOdoc = this.sanitizer.bypassSecurityTrustUrl(blobUrl); 
        } 
        else    
          this.preview_Tendrdoc = this.sanitizer.bypassSecurityTrustUrl(blobUrl); 
      }
      else {
        this.seldocpath = reader.result as string;
        //this.preview_pohoto = this.seldocpath;
      }
    }
    reader.readAsDataURL(<File>event.target.files[0])
    let fileToUpload = <File>event.target.files[0];
    const formData = new FormData();

    formData.append('file', fileToUpload, fileToUpload.name);
    formData.append('pagename', "HomePage");

    this.service.UploadFile(formData, "PhotoGalleryImagesUpload")
      .subscribe(event => {
        if (event.status == '500') {
          //this.showloader = false;
          this.seldoctype = '';
          this.doc_change = false;
          Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
          return;
        }
      else{

        if(Type == "GO")
        {
        if (event.type === HttpEventType.UploadProgress)
        {        
            this.progressG = Math.round(100 * event.loaded / event.total);
        }            
        else if (event.type === HttpEventType.Response) {
          this.doc_change = true;   
            this.messageG = 'Upload success.';
            this.upload_Finished(event.body,Type); 
        }
      }
      else{
        if (event.type === HttpEventType.UploadProgress)
        {        
            this.progressC = Math.round(100 * event.loaded / event.total);
        }            
        else if (event.type === HttpEventType.Response) {
          this.doc_change = true;   
            this.messageC = 'Upload success.';
            this.upload_Finished(event.body,Type); 
        }

      }
      }
      });
  }
};

public upload_Finished = (event,val) => {
  if(val=="GO")
  {
    this.GOPath=event.fullPath;    
  } 
  else     
    this.TenderPath=event.fullPath;    
}




mmphoto:any;cmphotoupd:any;

BDUpload(event,Type) {
  //this.dname=docName;
  this.seldocpath = "";
  this.seldoctype = "";
  //this.seldoctype2 = "";
  //this.Authstatus = 0;
  if (event.target.files && event.target.files[0]) {
    let filetype = event.target.files[0].type;
    let filesize = event.target.files[0].size;

    if (event.target.files.length === 0) {
      return false;
    }
    


    if (filetype == 'image/jpeg' || filetype == 'image/png')
      this.seldoctype = 'IMAGE';
    else
     {
      Swal.fire('info', 'Please upload Image files only', 'info');
      return false;
     }

    if (filesize > 10615705) {
      Swal.fire('info', 'File size must be upto 10 MB', 'info');
      return false;
    }
    this.seldoccat = filetype;

    const reader = new FileReader();
    reader.onload = () => {
      if (this.seldoctype == "PDF") {
        Swal.fire('info', 'Please upload Image files only', 'info');
        return false;
      }
      else {
        if(Type == '1')
        {
          this.bd1photo = reader.result as string;
        }
        else  if(Type == '2')
        {
          this.bd2photo = reader.result as string;
        }
        else  if(Type == '3')
        {
          this.bd3photo = reader.result as string;
        }
        else  if(Type == '4')
        {
          this.bd4photo = reader.result as string;
        }
        else  if(Type == '5')
        {
          this.bd5photo = reader.result as string;
        }
        else  if(Type == 'CM')
        {
          this.cmphoto = reader.result as string;
        }
        else  if(Type == 'MM')
        {
          this.ministerphoto = reader.result as string;
        }
      
        
      }
    }
    reader.readAsDataURL(<File>event.target.files[0])
    let fileToUpload = <File>event.target.files[0];
    const formData = new FormData();

    formData.append('file', fileToUpload, fileToUpload.name);
    formData.append('pagename', "HomePage");

    this.service.UploadFile(formData, "PhotoGalleryImagesUpload")
      .subscribe(event => {
        if (event.status == '500') {
          //this.showloader = false;
          this.seldoctype = '';
          this.doc_change = false;
          Swal.fire('info', "file extension not supported/Accepted Only filename with Alphanumeric", 'info')
          return;
        }
      else{

        
        if (event.type === HttpEventType.UploadProgress)
        {        
            
            if(Type == '1')
            {
              this.progressbd1 = Math.round(100 * event.loaded / event.total);
            }
            else  if(Type == '2')
            {
              this.progressbd2 = Math.round(100 * event.loaded / event.total);
            }
            else  if(Type == '3')
            {
              this.progressbd3 = Math.round(100 * event.loaded / event.total);
            }
            else  if(Type == '4')
            {
              this.progressbd4 = Math.round(100 * event.loaded / event.total);
            }
            else  if(Type == '5')
            {
              this.progressbd5 = Math.round(100 * event.loaded / event.total);
            }
            else  if(Type == 'CM')
            {
              
              this.progress = Math.round(100 * event.loaded / event.total);
            }
            else  if(Type == 'MM')
            {
              
              this.progress1 = Math.round(100 * event.loaded / event.total);
              
            }
        }            
        else if (event.type === HttpEventType.Response) {
          this.doc_change = true;  
          
          
            this.messageG = 'Upload success.';
            this.upload_Finished_bd(event.body,Type); 
        }
       

      
      }
      });
  }
};
hrefdatabd:any;
public upload_Finished_bd = (event,Type) => {
     
debugger;
 
this.hrefdatabd="";
if(this.service.baseUrl.includes('uat'))
{
 this.hrefdatabd= event.fullPath.replace('wwwroot','https://uatapswc.ap.gov.in/apswcapp')
  
}
else{
 this.hrefdatabd= event.fullPath.replace('wwwroot','https://apswc.ap.gov.in/apswcapp')
 
}


    if(Type == '1')
    {
      
        this.bd.bd1photo.setValue(this.hrefdatabd);
      
    }
    else  if(Type == '2')
    {
      this.bd.bd2photo.setValue(this.hrefdatabd);
    }
    else  if(Type == '3')
    {
      this.bd.bd3photo.setValue(this.hrefdatabd);
    }
    else  if(Type == '4')
    {
      this.bd.bd4photo.setValue(this.hrefdatabd);
    }
    else  if(Type == '5')
    {
      this.bd.bd5photo.setValue(this.hrefdatabd);
    }
    else  if(Type == 'CM')
    {
      //this.subf.cmphoto.setValue(this.hrefdatabd);
      this.cmphoto1=this.hrefdatabd;
     // alert( this.cmphoto1);
    }
    else  if(Type == 'MM')
    {
      //this.subf.ministerphoto.setValue(this.hrefdatabd);
      this.ministerphoto1=this.hrefdatabd;
      
    }
    
}

CircularSubmit()
{ 
  this.Cfsubmit=true; 
  if (this.circularsForm.invalid) {
    return false;

  }
  if(!this.TenderPath)
  {
    Swal.fire("info","Please Upload Circular","info");
      return;
  }
 // this.showloader = true;
  const req = new InputRequest(); 
  req.TYPEID="104"; 
  req.INPUT_01 = this.circularsForm.value.section;
  req.INPUT_02 =this.circularsForm.value.CirSubject;
  req.INPUT_03 = this.circularsForm.value.cirNum;
  req.INPUT_04 = this.circularsForm.value.dateOfPost;

  req.INPUT_05 = this.circularsForm.value.isHO == true ? "1" : null;
  req.INPUT_06 = this.cir.isRO.value == true ? "1" : null;
  req.INPUT_07 = this.cir.isWH.value == true ? "1" : null;
  req.INPUT_08 = this.cir.isOther.value == true ? "1" : null;

  for(let i=0;i<this.Type.length;i++)
  {
    let ty=this.Type[i];
    if(ty==1) {req.INPUT_09 = ty; }//Reg
    if(ty==2) {req.INPUT_11 = ty; }//Out sourceing 
    if(ty==3) {req.INPUT_10 = ty;}//Contract    
    if(ty==4) {req.INPUT_13 = ty; }//Deputetion    
   }   

  req.INPUT_12=this.TenderPath;//upload
  req.USER_NAME = this.loguser;
  req.CALL_SOURCE= "Web";

  this.service.postData(req, "Circulars").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');
    this.router.navigate(['/Login']);return;}  
     if (data.StatusCode == "100") {
      let result = data.Details[0];
      Swal.fire('success', "Circular Issue saved Successfully !!!", 'success');
      this.reloadCurrentRoute();
     // this.CircularChange(this.cirVal);
     // this.formcirculars=true;
      //this.ClearCirFields(); 
    }
    else
      Swal.fire('warning', data.StatusMessage, 'warning');
  },
    error => console.log(error));
}



PROFARMASubmit()
{ 
  this.Cfsubmit=true; 
  if (this.ProformasForm.invalid) {
    return false;

  }
 // this.showloader = true;
  const req = new InputRequest(); 
  req.TYPEID="111"; 
  req.INPUT_01 = this.ProformasForm.value.proSubject;
  req.INPUT_02 =this.ProformasForm.value.ProSubjectType;
   
  req.INPUT_03=this.TenderPath;//upload
  req.USER_NAME = this.loguser;
  req.CALL_SOURCE= "Web";

  this.service.postData(req, "GETFerReceiptInGateIN").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');
    this.router.navigate(['/Login']);return;}  
     if (data.StatusCode == "100") {
      let result = data.Details[0];
      Swal.fire('success', "Proforma  saved Successfully !!!", 'success');
      this.reloadCurrentRoute(); 
    }
    else
      Swal.fire('warning', data.StatusMessage, 'warning');
  },
    error => console.log(error));
}

  tenderonSubmit() {
    
    if(!this.tenderForm.value.tendername)
    {
    Swal.fire("info","Please Enter Tender Name","info");
    return;
    }
    else if(!this.tenderForm.value.tenderdownloaddate)
    {
      Swal.fire("info","Please  select Tender download date","info");
      return;
    }
    else if(!this.tenderForm.value.tenderenddate)
    {
      Swal.fire("info","Please select tender end date","info");
      return;
    }
    else if(!this.TenderPath)
    {
      Swal.fire("info","Please upload Tender","info");
      return;
    }
    const req=new InputRequest();
    req.DIRECTION_ID="3";
    req.TYPEID="INS_TENDERS";
    req.INPUT_01="T";
    req.INPUT_02=this.tenderForm.value.tendername;
    req.INPUT_03="";
    req.INPUT_04="";
    req.INPUT_05=this.TenderPath ;// this.createImgPath3(this.response.dbPath);
    req.INPUT_06=this.tenderForm.value.tenderdownloaddate;
    req.INPUT_07=this.tenderForm.value.tenderenddate;
    this.service.postData(req,"ScrollNewMessageInsert").subscribe(data => {
       if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {  
         Swal.fire('info', data.StatusMessage,'info');   
         this.reloadCurrentRoute();
       }
       else
       {
        Swal.fire('error', data.StatusMessage,'error');   
       }
      });
}
  public uploadFinished3 = (event) => {
    debugger;
    this.response = event;
  }

  public createImgPath3 = (serverPath: string) => {
    //return `http://uat.apswc.ap.gov.in/APSWCAPP/${serverPath}`;
    return `${this.service.filebaseUrl.replace("api/FilesUpload","")}${serverPath}`;
    
  }

  
    
 get subf1() { return this.MailSettingsAddForm.controls; }




MailDomain(){
  this.MailDomainDD = [
  {Value:"@ap.gov.in",Name:"@ap.gov.in"},
  {Value:"@gmail.com",Name:"@gmail.com"},
  {Value:"@hotmail.com",Name:"@hotmail.com"}
];
}

ChangeMailDomain(val){
if(val=="@ap.gov.in")
this.subf1.PortNumber.setValue("25");
else if(val=="@gmail.com" || val=="@hotmail.com")
this.subf1.PortNumber.setValue("587");
}

SubmitAddDetails(){
  this.submitted=true;
  if(this.MailSettingsAddForm.invalid){
    return false;
  }
  if(this.subf1.Password.value != this.subf1.ConfirmPassword.value){
    Swal.fire("info","Password and Confirm Password should be same","info");
    return;
  }
  
  const req = new InputRequest(); 

req.INPUT_01 = "301";
req.INPUT_02=this.EncrDecr.set(this.subf1.MailID.value);
req.INPUT_03=this.EncrDecr.set(this.subf1.Password.value);
req.INPUT_04=this.subf1.MailDomain.value;
req.INPUT_05=this.subf1.PortNumber.value;
req.INPUT_06=this.loguserrole;
req.USER_NAME=this.loguser;
req.CALL_SOURCE="Web";

this.service.postData(req,"HelpInsertion").subscribe(data => {
    if (data.StatusCode == 100) {
    this.showloader= false;  
    this.submitted=false;
    this.SendButton=false;
    this.MailSettingsAddForm.reset();
      Swal.fire("success", "Data Submitted Successfully", "success");
  }
  else{
    this.showloader= false;  
    this.SendButton=true;
    Swal.fire("info",data.StatusMessage,"info");
  }
});
}

TestMail() {
//   this.submitted=true;
//   if(this.MailSettingsAddForm.invalid){
//     return false;
//   }
  if(this.subf1.Password.value != this.subf1.ConfirmPassword.value){
    Swal.fire("info","Password and Confirm Password should be same","info");
    return;
  }
  
  const req = new InputRequest(); 

  req.INPUT_02=this.EncrDecr.set(this.subf1.MailID.value);
  req.INPUT_03=this.EncrDecr.set(this.subf1.Password.value);
  req.INPUT_04=this.subf1.MailDomain.value;
  req.INPUT_05=this.subf1.PortNumber.value;
  req.INPUT_06="Test Mail Subject";
  req.INPUT_07="Test MailBody";

  

this.service.postData(req,"TestMail").subscribe(data => {
    if (data.StatusCode == 100) {
    this.showloader= false;  
      Swal.fire("success", "Test Mail sent Successfully,Please click the save button to continue...", "success");
      this.SendButton=true;
  }
  else{
    this.showloader= false;  
    Swal.fire("info",data.StatusMessage,"info");
    this.SendButton=false;
  }
});
}

public description: string;
Base64Image: string;
galleryhidden = true;
backdiv=true;
gallerylist: any = [];
preview: string = "";
seldocpath: any;
seldoctype: string = "";
seldoccat: string = "";


GalleryType:any=[];  
GalleryName:any=[];
yearlist:any=[];
AddGallery() {
  this.galleryhidden = false;
  this.backdiv=false;
 // this.LoadGalleryyear();
  this.LoadGalleryType();
}
Back()
{
  this.galleryhidden = true;
  this.backdiv=true;
}

onSelectFile(event, ptype: string) {
  let url: string;
  let Phototype = ptype;
  this.seldocpath = "";
  this.seldoctype = "";
  if (event.target.files && event.target.files[0]) {
    let imagetype = event.target.files[0].type;
    let imagesize = event.target.files[0].size;

    if (imagetype != 'image/jpeg' && imagetype != 'image/png') {
      Swal.fire('info', 'Please Upload jpeg,jpg,png files only', 'info');
      return false;
    }

    if (imagesize > 2097152) {
      Swal.fire('info', 'File size must be upto 2 MB', 'info');
      return false;
    }

    this.seldoccat = imagetype;
    if (imagetype == 'image/jpeg' || imagetype == 'image/png')
      this.seldoctype = 'IMAGE';
    else
      this.seldoctype = 'PDF';


    var reader = new FileReader();

    reader.readAsDataURL(event.target.files[0]); // read file as data url

    reader.onload = (event) => { // called once readAsDataURL is completed
      if (Phototype == 'photo')
        this.asset.Base64Image.setValue(event.target.result);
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
  }
}

getGalleryImages() {
  this.service.getData("GetGalleryImages").subscribe(data => {
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.gallerylist = data.Details;
      
    }
    else {
      //Swal.fire('error', data.StatusMessage, 'error');
    }
  });
}
year:any;
GalleryonSubmit() {
 
  // if (!this.GalleryForm.value.year) {
  //   Swal.fire("info", "Please select year", "info");
  //   return;
  // }
  if (!this.GalleryForm.value.Gallerytype) {
    Swal.fire("info", "Please select Gallery Type", "info");
    return;
  }
  if (!this.GalleryForm.value.Galleryname) {
    Swal.fire("info", "Please select Gallery Name", "info");
    return;
  }
  if (!this.GalleryForm.value.galremarks) {
    Swal.fire("info", "Please Enter Description", "info");
    return;
  }

if(this.imgarr.length==0){
     Swal.fire("info", "Please Upload Images", "info");
     return;
}
  if (this.imgarr.length<=0) {
    Swal.fire("info", "Please Upload Images", "info");
    return;
  }
  // if (!this.GalleryForm.value.Base64Image) {
  //   Swal.fire("info", "Please Upload Images", "info");
  //   return;
  // }

    this.year=new Date().getFullYear();


  const req = new InputRequest(); 
  req.DIRECTION_ID = "2";
  req.TYPEID = "201";
//  req.INPUT_01 = this.GalleryForm.value.name;
  req.INPUT_02 = this.GalleryForm.value.galremarks;
  req.INPUT_03 = "1";
  req.INPUT_04 = "Gallery";
  req.INPUT_05 = this.year;
  req.INPUT_06 = this.GalleryForm.value.Gallerytype;
  req.INPUT_07 = this.GalleryForm.value.Galleryname;
  req.INPUT_35 =   this.imgarr.join(',');
  
  this.service.postData(req, "GalleryRegistration").subscribe(data => {
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      Swal.fire('info', data.StatusMessage, 'info');
      this.reloadCurrentRoute();
    }
    else {
      Swal.fire('error', data.StatusMessage, 'error');
    }
  });
}
editGallery(gallitem: any) {
  const req = new InputRequest(); 

  Swal.fire({
    title: 'Do you want to deactive the image?',
    showDenyButton: true,
    showCancelButton: true,
    confirmButtonText: 'yes',
    denyButtonText: 'No',
  }).then((result) => {
     
    if (result.isConfirmed) {
      req.DIRECTION_ID = "2";
  req.TYPEID = "203";
  req.INPUT_01 = gallitem.trX_ID;
  req.INPUT_02 = "0";
  this.service.postData(req, "GalleryRegistration").subscribe(data => {
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      Swal.fire('info', data.StatusMessage, 'info');

      this.getGalleryImages();
    }
    else {
      Swal.fire('error', data.StatusMessage, 'error');
    }
  });
    } else if (result.isDenied) {
     // Swal.fire('Changes are not saved', '', 'info')
    }
  })









 
}
Docpriview(val) {

  // const blob = this.service.s_sd((val).split(',')[1], this.seldoccat);
  // const blobUrl = URL.createObjectURL(blob);
  // this.preview = this.sanitizer.bypassSecurityTrustUrl(blobUrl);
  //this.preview = this.sanitizer.bypassSecurityTrustUrl(val);
  //this.preview = this.preview.changingThisBreaksApplicationSecurity;
  this.previewModal.show();

}
LoadGalleryName()
{
  const req = new InputRequest(); 
this.GalleryName=[];
  req.TYPEID = "GALLERY_TYPE";

  req.INPUT_02 = this.GalleryForm.value.Gallerytype;
  
  this.service.postDataHome(req, "GalleryImagesGet").subscribe(data => {
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.GalleryName = data.Details;
   }
    else {
      Swal.fire('error', data.StatusMessage, 'error');
    }
  });
}
LoadGalleryType()
{
  const req = new InputRequest(); 

  req.TYPEID = "GALLERY";
 
  this.service.postDataHome(req, "GalleryImagesGet").subscribe(data => {
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.GalleryType = data.Details;

   
    }
    else {
     // Swal.fire('error', data.StatusMessage, 'error');
    }
  });
}
reloadCurrentRoute() {
  let currentUrl = this.router.url;
  this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
    this.router.navigate([currentUrl]);
  });
}
LoadGalleryyear()
{
  const req = new InputRequest(); 

  req.TYPEID = "GALLERY_YEAR";

  
  this.service.postDataHome(req, "GalleryImagesGet").subscribe(data => {
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.yearlist = data.Details;

   
    }
    else {
      Swal.fire('error', data.StatusMessage, 'error');
    }
  });
}
get asset() {
  return this.GalleryForm.controls;
}



  

imgarr=[];

GalleryTypes:any;
url:any;
onFileChange(event) {
  this.imgarr=[];
  if (event.target.files && event.target.files[0]) {
      var filesAmount = event.target.files.length;
      let filetype = event.target.files[0].type;
    let filesize = event.target.files[0].size;
      var filesAmount = event.target.files.length;
      if(filesAmount>10){
        Swal.fire('info','Please upload only 10 images at a time ','info');
        this.GalleryForm.patchValue({
          fileSource: null
       });
        return;
      }
      for (let i = 0; i < filesAmount; i++) {
              var reader = new FileReader();
              this.images=[];
              if (filetype != 'image/jpeg' && filetype != 'image/png') {
                Swal.fire('info', 'Please upload jpeg,jpg,png files only', 'info');
                this.GalleryForm.patchValue({
                  fileSource: null
               });
                return false;
              }
              if (filesize > 2615705) {
                Swal.fire('info', 'File size must be upto 2 MB', 'info');
                this.GalleryForm.patchValue({
                  fileSource:null
               });
                return false;
              }
              reader.onload = (event:any) => {
              
                 this.images.push(event.target.result); 
 
                 this.GalleryForm.patchValue({
                    fileSource: this.images
                 });
              }
              reader.readAsDataURL(<File>event.target.files[i])

              let fileToUpload = <File>event.target.files[i];
              const formData = new FormData();
        
              formData.append('file', fileToUpload, fileToUpload.name);
              formData.append('pagename', "Galleryimages");
        
              this.service.UploadFile(formData, "PhotoGalleryImagesUpload")
                .subscribe(event => {
                if (event.type === HttpEventType.UploadProgress)

                this.progress = Math.round(100 * event.loaded / event.total);
              else if (event.type === HttpEventType.Response) {
                this.message = 'Upload success.';
                var imagerplce=event.body.fullPath;
                
                if(this.service.baseUrl=="https://uatapswc.ap.gov.in/apswcapp/api/APSWCV0VCC")
                {
                  this.url="https://uatapswc.ap.gov.in/apswcapp";
                }
                else if(this.service.baseUrl=="https://apswc.ap.gov.in/apswcapp/api/APSWCV0VCC")
                {
                  this.url=="https://apswc.ap.gov.in/apswcapp";
                }
              var imgpath=imagerplce.replace('wwwroot',this.url);
               
            //  var imgpath=imagerplce.replace('wwwroot',this.service.baseUrl);
               this.imgarr.push(imgpath);
        
              }
        
        
                });
        

      }
  }
}

 

Formaddarray:any;Docpath:any;
getimages(filename,base64)
{
  const req = new InputRequest(); 

  req.INPUT_30=filename;
  req.INPUT_31=base64;
  this.service.digilockFile(req, "PhotoGalleryImagesUpload").subscribe(data => {
    this.Formaddarray = data.result;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.showloader = false;
      this.Docpath = data.StatusMessage;
    }
    else {
      this.showloader = false;
      Swal.fire("info", data.StatusMessage, "info");
    }
  });
  } 



  
GOSSubmit()
{ 
  debugger
  this.Cfsubmit=true; 
  if (this.GOSForm.invalid) {
    Swal.fire('warning', " All Fields are Mandatory", 'warning');
    return false;

  }
 // this.showloader = true;
  const req = new InputRequest(); 
  req.DIRECTION_ID="36";
  req.TYPEID="104"; 
  req.INPUT_01 = this.GOSForm.value.GOName; 
   
  req.INPUT_02=this.GOPath;//upload
  req.INPUT_03 = this.GOSForm.value.GODate;
  
  // if(this.GOSForm.value.GODate)
  // {
  //   req.INPUT_03 = this.GOSForm.value.GODate.split('-')[2]+'-'+this.GOSForm.value.GODate.split('-')[1]+'-'+this.GOSForm.value.GODate.split('-')[0];
  //   //req.INPUT_03 = this.GOSForm.value.GODate;
  // }
  req.USER_NAME = this.loguser;
  req.CALL_SOURCE= "Web";

  this.service.postData(req, "FAFunds36").subscribe(data => {
    this.showloader = false;
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');
    this.router.navigate(['/Login']);return;}  
     if (data.StatusCode == "100") {
      





      let result = data.Details[0];
      if (result.rtN_ID === 1) {

        Swal.fire('success', "GO  saved Successfully !!!", 'success');
        this.reloadCurrentRoute(); 
      }
      else {
        this.showloader = false;
        Swal.fire("info", "GO Insertion Failed ", "info");
      }
    }
    else{
      this.showloader = false;
      Swal.fire("info", "GO Insertion Failed ", "info");
    }







  },
    error => console.log(error));
}



//   const req = new InputRequest(); 
// req.INPUT_30=filename;
// req.INPUT_31=base64;
//   this.service.digilockFile(req, "PhotoGalleryImagesUpload").subscribe(data => {
    
//     if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
//       this.GalleryTypes = data.Details;

   
//     }
//     else {
//       Swal.fire('error', data.StatusMessage, 'error');
//     }
//   });
//}
 

bd1photo:string;
bd2photo:string;
bd3photo:string;
bd4photo:string;
bd5photo:string;
GetBD() {
  this.service.getDataHome("GetBoardofDirectors").subscribe(data => {
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
      this.bd1photo=data.Details[0]["emP_PHOTO"];
       this.bd.bd1name.setValue(data.Details[0]["emP_NAME"])
       this.bd.bd1designation.setValue(data.Details[0]["designation"]);
       this.bd.bd1code.setValue(data.Details[0]["emP_CODE"]);

 

       this.bd2photo=data.Details[1]["emP_PHOTO"];
       this.bd.bd2name.setValue(data.Details[1]["emP_NAME"]);
       this.bd.bd2designation.setValue(data.Details[1]["designation"]);
       this.bd.bd2code.setValue(data.Details[1]["emP_CODE"]);



       this.bd3photo=data.Details[2]["emP_PHOTO"];
       this.bd.bd3name.setValue(data.Details[2]["emP_NAME"]);
       this.bd.bd3designation.setValue(data.Details[2]["designation"]);
       this.bd.bd3code.setValue(data.Details[2]["emP_CODE"]);

       this.bd4photo=data.Details[3]["emP_PHOTO"];
       this.bd.bd4name.setValue(data.Details[3]["emP_NAME"]);
       this.bd.bd4designation.setValue(data.Details[3]["designation"]);
       this.bd.bd4code.setValue(data.Details[3]["emP_CODE"]);


       this.bd5photo=data.Details[4]["emP_PHOTO"];
       this.bd.bd5name.setValue(data.Details[4]["emP_NAME"]);
       this.bd.bd5designation.setValue(data.Details[4]["designation"]);
       this.bd.bd5code.setValue(data.Details[4]["emP_CODE"]);
       
      
    
    }
    else {
     // Swal.fire('error', data.statusmessage, 'error');
    }
  });
}
UpdateBDDetails(empcode,Type)
{
  const req = new InputRequest(); 
  req.DIRECTION_ID="36";
  req.TYPEID="105"; 
  

  if(Type == '1')
  {
    if (!this.bd.bd1photo.value) {
      Swal.fire('warning', " Please Upload Image", 'warning');
      return false;
  
    }
    if (!this.bd.bd1designation.value) {
      Swal.fire('warning', " Please Select Designation", 'warning');
      return false;
  
    }
    
    req.INPUT_01=this.bd.bd1photo.value;
    req.INPUT_02=this.bd.bd1designation.value;
    req.INPUT_03=this.bd.bd1code.value;
  }
  else  if(Type == '2')
  {
    if (!this.bd.bd2photo.value) {
      Swal.fire('warning', " Please Upload Image", 'warning');
      return false;
  
    }
    if (!this.bd.bd2designation.value) {
      Swal.fire('warning', " Please Select Designation", 'warning');
      return false;
  
    }
    req.INPUT_01=this.bd.bd2photo.value;
    req.INPUT_02=this.bd.bd2designation.value;
    req.INPUT_03=this.bd.bd2code.value;
  }
  else  if(Type == '3')
  {
    if (!this.bd.bd3photo.value) {
      Swal.fire('warning', " Please Upload Image", 'warning');
      return false;
  
    }
    if (!this.bd.bd3designation.value) {
      Swal.fire('warning', " Please Select Designation", 'warning');
      return false;
  
    }
    req.INPUT_01=this.bd.bd3photo.value;
    req.INPUT_02=this.bd.bd3designation.value;
    req.INPUT_03=this.bd.bd3code.value;
  }
  else  if(Type == '4')
  {

    if (!this.bd.bd4photo.value) {
      Swal.fire('warning', " Please Upload Image", 'warning');
      return false;
  
    }
    if (!this.bd.bd4designation.value) {
      Swal.fire('warning', " Please Select Designation", 'warning');
      return false;
  
    }
    req.INPUT_01=this.bd.bd4photo.value
    req.INPUT_02=this.bd.bd4designation.value;
    req.INPUT_03=this.bd.bd4code.value;
  }
  else  if(Type == '5')
  {

    if (!this.bd.bd5photo.value) {
      Swal.fire('warning', " Please Upload Image", 'warning');
      return false;
  
    }
    if (!this.bd.bd5designation.value) {
      Swal.fire('warning', " Please Select Designation", 'warning');
      return false;
  
    }
    req.INPUT_01=this.bd.bd5photo.value;
    req.INPUT_02=this.bd.bd5designation.value;
    req.INPUT_03=this.bd.bd5code.value;
  }

  
  req.CALL_SOURCE = "WEB";
  this.service.postData(req, "FAFunds36").subscribe(data => {      
    if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}  
    if (data.StatusCode == "100") {
      let result = data.Details[0];
      if (result.rtN_ID === 1) {

        Swal.fire('success', "Record Updated Saved Successfully !!!", 'success'); 
        
        this.reloadCurrentRoute();
      }
      else {
        this.showloader = false;
        Swal.fire("info", "Record Insertion Failed ", "info");
      }
       
        }
        else
          Swal.fire('warning',"Record Insertion Failed ", 'warning');
        },
    error => console.log(error));   
}



imgView: boolean = false;
imgOnlyView: boolean;
imgPath:any;
imgDesc:any;
index:any = 0;
tempplist:any[];
ImgClose()
{
  this.imgView = false;
  this.imgOnlyView = true;
}
ImgClick(path,i,desc)
{
  //this.imgView = true;
  //this.imgOnlyView = false;
  this.imgPath = path;
  this.index = i;
 //this.tempplist = this.gallerylist.filter(doc => doc.iteM_PATH == this.imgPath); 
  this.imgDesc = desc;//this.tempplist[0].iteM_DESCRIPTION;
  this.PhotoViewModal.show();
}
NxtClick()
{
  let rowNo = this.index;
  this.index = rowNo+1;
  this.imgDesc = this.gallerylist[rowNo+1].iteM_DESCRIPTION;
  this.imgPath = this.gallerylist[rowNo+1].iteM_PATH;
}
PrevClick()
{
  let rowNo = this.index;
  this.index = rowNo-1;
  this.imgDesc = this.gallerylist[rowNo-1].iteM_DESCRIPTION;
  this.imgPath = this.gallerylist[rowNo-1].iteM_PATH;
}



getCurrentDate(): string {
  const currentDate = new Date();
  return currentDate.toISOString().split('T')[0]; // Format to YYYY-MM-DD
}


  }
