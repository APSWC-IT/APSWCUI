import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-dead-stock',
  templateUrl: './dead-stock.component.html',
  styleUrls: ['./dead-stock.component.css']
})
export class DeadStockComponent implements OnInit {
  logUsercode: string = sessionStorage.getItem("logUserCode");
  loguserrole: string = sessionStorage.getItem("logUserrole");
  ispwdchanged: string = sessionStorage.getItem("logUserisChnagePassword");
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");
  workLocationCode = sessionStorage.getItem("logUserworkLocationCode");
  
  showloader: boolean = false;
  CategoryList: any[];
  SubCategoryList: any[];
  ItemList: any[];
  AssetItemList: any[];
  submitted: boolean = false;
  editsubmitted: boolean = false;
  Itemeditsubmitted: boolean = false;
  AssetItemeditsubmitted: boolean = false;
  title: string;
  SectionName: any;
  CategoryName: any;
  SessionEditCatDBStatus: any;
  SessionEditItemDBStatus: any;
  SessionEditAssetItemDBStatus: any;
  SessionEditPerDBStatus: any;
  Cataddarray: any;
  SubCataddarray: any;
  seclist: any[];
  categorydd: any[];
  CatHistoryList: any[];
  isactive_field: any;
  isactive_flag: boolean = false;
  Itemisactive_flag: boolean = false;
  AssetItemisactive_flag: boolean = false;

  yearlist: any[];
  Impactsubmit: boolean = false;

  EditCatactive: any;
  EditCategoryRemarks: any;

  @ViewChild('addCatModal') addCatModal: ModalDirective;
  @ViewChild('addSubCatModal') addSubCatModal: ModalDirective;
  @ViewChild('editCategoryModal') editCategoryModal: ModalDirective;
  @ViewChild('CategoryhistoryModal') CategoryhistoryModal: ModalDirective;
  @ViewChild('addItemModal') addItemModal: ModalDirective;
  @ViewChild('AssetaddItemModal') AssetaddItemModal: ModalDirective;
  @ViewChild('editItemModal') editItemModal: ModalDirective;
  @ViewChild('editAssetItemModal') editAssetItemModal: ModalDirective;
  @ViewChild('addPerModal') addPerModal: ModalDirective;
  @ViewChild('addImprestModal') addImprestModal: ModalDirective;

  
  @ViewChild('editPerformasModal') editPerformasModal: ModalDirective;
  @ViewChild('PerformashistoryModal') PerformashistoryModal: ModalDirective;

  @ViewChild('addEnggWorks') addEnggWorks: ModalDirective;
  @ViewChild('addwflowModal') addwflowModal: ModalDirective;
  
  Peraddarray: any;



  constructor(private router: Router, private service: CommonServices, private fb: FormBuilder) {
    if (!this.loguserrole || this.ispwdchanged == '0') {
      this.router.navigate(['/Login']);
      return;
    }
  }

  ngOnInit(): void {
    this.Performaslist();
    this.LoadYears();
    this.LoadLocationTypes();
    this.LoadSections("R");
    this.LoadDistricts();
  }


  i = 0 + 1; j = 0 + 1; k = 0 + 1;l=0+1; Ak = 0 + 1;


  //=============================================================CATEGORY=================================================================

  ItemClick() {

    if (this.k == 1) {


      this.Itemlist();
      this.k++;
    }
    else {

      this.k = 0;

    }
  }

  AssetItemClick() {

    if (this.Ak == 1) {


      this.AssetItemlist();
      this.Ak++;
    }
    else {

      this.Ak = 0;

    }
  }
  LocationChange(gtval) {

    this.LoadSections(gtval);
  }

  sections: [];

  LoadSections(diff) {
    const req = new InputRequest();
   
      if(diff == 'R')
      {
        req.INPUT_01 = "Regional"
      }
      else{
      req.INPUT_01 = this.f8.srWorkLocType.value;
      }

    
    this.service.postData(req, "Getregionsections").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.sections = data.Details;

      }

    },
      error => console.log(error));
  }

  worklocations: any;
  LoadLocationTypes() {
    this.service.getData("GetWorkLocations").subscribe(data => {

      if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
        this.worklocations = data.Details;

      }

    },
      error => console.log(error));
  }

  Itemlist() {
    this.showloader = true;
    this.ItemList = [];
    const req = new InputRequest();  
    req.INPUT_01 = "ITEM_LIST";
    this.service.postData(req, "GetDeadStockDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.ItemList = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));

  }

  AssetItemlist() {
    this.showloader = true;
    this.AssetItemList = [];
    const req = new InputRequest(); 
    req.DIRECTION_ID = '57';
    req.TYPEID = 'ASSET_ITEM_TYPE'; 
    //req.INPUT_01 = "AssetITEM_LIST";
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.AssetItemList = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));

  }

  addItem() {
    this.Itemaddform.reset();
    this.submitted = false;
    this.title = "Item";
    this.addItemModal.show();
  }

  addAssetItem() {
    this.AssetItemaddform.reset();
    this.submitted = false;
    this.title = "Asset Item Type";
    this.AssetaddItemModal.show();
  }

  hideaddItemModal() {
    this.addItemModal.hide();
  }

  hideaddAssetItemModal() {
    this.AssetaddItemModal.hide();
  }

  SubmitItem() {
    this.submitted = true;
    if (this.Itemaddform.invalid) {
      return false;
    }

    const req = new InputRequest();  

    req.INPUT_01 = "WAREHOUSE_ITEM_TYPE";
    req.INPUT_02 = this.f4.ItemName.value;
    req.INPUT_03 = this.loguserrole;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "Web";
    this.service.postData(req, "DeadStockInsertion").subscribe(data => {
      this.Cataddarray = data.result;
      if (data.StatusCode == 100) {
        this.showloader = false;
        this.Itemaddform.reset();
        this.addItemModal.hide();
        Swal.fire("success", "Item Added Successfully", "success");
        this.Itemlist();
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    });

  }

  SubmitAssetItem() {
    this.submitted = true;
    if (this.AssetItemaddform.invalid) {
      return false;
    }

    const req = new InputRequest();  
    req.DIRECTION_ID = '57';
    req.TYPEID = '104';
    req.INPUT_01 = "WAREHOUSE_ASSET_ITEM_TYPE";
    req.INPUT_02 = this.fA4.ItemName.value;
    req.INPUT_03 = this.loguserrole;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "Web";
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.Cataddarray = data.result;
      if (data.StatusCode == 100) {
        this.showloader = false;
        this.AssetItemaddform.reset();
        this.AssetaddItemModal.hide();
        Swal.fire("success", "Item Added Successfully", "success");
        this.AssetItemlist();
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    });

  }


  editItem(editid: any, editname: any, actinact: string, type: any) {
    this.title = "Item";
    this.ItemeditForm.reset();
    this.Itemeditsubmitted = false;
    this.f5.EditItemID.setValue(editid);
    this.f5.EditItemName.setValue(editname);
    this.SessionEditItemDBStatus = actinact;
    this.f5.EditItemactive.setValue(actinact == '1' ? "1" : "0");
    this.Itemisactive();
    this.editItemModal.show();
  }


  editAssetItem(editid: any, editname: any, actinact: string, type: any) {
    this.title = "Asset Item Type";
    this.AssetItemeditForm.reset();
    this.AssetItemeditsubmitted = false;
    this.fA5.EditAssetItemID.setValue(editid);
    this.fA5.EditAssetItemName.setValue(editname);
    this.SessionEditAssetItemDBStatus = actinact;
    this.fA5.EditAssetItemactive.setValue(actinact == '1' ? "1" : "0");
    this.AssetItemisactive();
    this.editAssetItemModal.show();
  }

  SubmitEditItem() {
    this.Itemeditsubmitted = true; 
    if (this.ItemeditForm.invalid) {
      return false;
    }

    const req = new InputRequest();  

    req.INPUT_01 = "ACTIVE_INACTIVE";
    req.INPUT_02 = this.SessionEditItemDBStatus;
    req.INPUT_03 = this.f5.EditItemactive.value;
    req.INPUT_04 = this.f5.EditItemRemarks.value;
    req.INPUT_06 = this.f5.EditItemID.value;
    req.USER_NAME = this.logUsercode;
    req.INPUT_05 = this.loguserrole;
    req.CALL_SOURCE = "Web";

    this.service.postData(req, "DeadStockInsertion").subscribe(data => {
      this.Cataddarray = data.result;
      if (data.StatusCode == 100) {
        this.showloader = false;
        this.ItemeditForm.reset();
        this.editItemModal.hide();
        Swal.fire("success", "Item Status Changed Successfully", "success");
        this.Itemlist();

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    });

  }

  SubmitEditAssetItem() {
    this.AssetItemeditsubmitted = true; 
    if (this.AssetItemeditForm.invalid) {
      return false;
    }

    const req = new InputRequest();  
    req.DIRECTION_ID = '57';
    req.TYPEID = '105';
    req.INPUT_01 = "ACTIVE_INACTIVE";
    req.INPUT_02 = this.SessionEditAssetItemDBStatus;
    req.INPUT_03 = this.fA5.EditAssetItemactive.value;
    req.INPUT_04 = this.fA5.EditAssetItemRemarks.value;
    req.INPUT_06 = this.fA5.EditAssetItemID.value;
    req.USER_NAME = this.logUsercode;
    req.INPUT_05 = this.loguserrole;
    req.CALL_SOURCE = "Web";

    this.service.postData(req, "DepartmentReports").subscribe(data => {
      this.Cataddarray = data.result;
      if (data.StatusCode == 100) {
        debugger
        this.showloader = false;
        this.AssetItemeditForm.reset();
        this.editAssetItemModal.hide();
        Swal.fire("success", "Item Status Changed Successfully", "success");
        window.location.reload();
        this.AssetItemlist();

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    });

  }

  CategoryClick() {

    if (this.i == 1) {


      this.Categorylist();
      this.i++;
    }
    else {

      this.i = 0;

    }
  }

  LoadYears() {  
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = 'Years';
    req.INPUT_02 = this.workLocationCode;

    this.service.postData(req, "GetMonthsAndYears").subscribe(data => {
      this.showloader = false;
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.yearlist = data.Details;  
      }  
    },
      error => console.log(error)); 
  }

  Categorylist() {
    this.showloader = true;
    this.CategoryList = [];
    const req = new InputRequest();  
    req.INPUT_01 = "CAT_LIST";
    this.service.postData(req, "GetDeadStockDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.CategoryList = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));

  }


  AdvImr:any[];
  AdvImprestget() {
    this.showloader = true;
    this.CategoryList = [];
    const req = new InputRequest();  
    req.TYPEID = "ADVANCE_MASTER_GET";  req.DIRECTION_ID="35";
    this.service.postData(req, "DeadStock35").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.AdvImr = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));

  }

  addCategory() {
    this.Categoryaddform.reset();
    this.CategoryeditForm.reset();
    this.submitted = false;
    this.title = "Category";
    this.GetSectionDropdown();
    this.f1.SectionName.setValue("");
    this.addCatModal.show();
  }

  hideaddCatModal() {
    this.addCatModal.hide();
  }

  hideeditItemModal() {
    this.editItemModal.hide();
  }

  
  hideeditAssetItemModal() {
    this.editAssetItemModal.hide();
  }

  GetSectionDropdown() {
    this.showloader = true;

    const req = new InputRequest();  
    req.INPUT_01 = "SECTION_DD";
    this.service.postData(req, "GetDeadStockDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.seclist = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));

  }

 // Imprestform:FormGroup;
  get f1() { return this.Categoryaddform.controls; }
  get f3() { return this.CategoryeditForm.controls; }
  get f4() { return this.Itemaddform.controls; }
  get fA4() { return this.AssetItemaddform.controls; }
  get f5() { return this.ItemeditForm.controls; }
  get fA5() { return this.AssetItemeditForm.controls; }
  get f6() { return this.Performasaddform.controls; }
  get f7() {return this.PerformaseditForm.controls;}
  get f8() {return this.Imprestform.controls;}
  get f9() {return this.EngWorksForm.controls;}
  get f10() {return this.wflowform.controls;}
  
  
  Categoryaddform = this.fb.group({
    SectionName: ['', Validators.required],
    CategoryName: ['', Validators.required]
  });

  Imprestform = this.fb.group({
    year: ['', Validators.required],
    srWorkLocType: ['', Validators.required],
    srSectionName: ['', Validators.required],
    amount: ['', Validators.required],
    ActiveInactive:[''],
  });

  CategoryeditForm = this.fb.group({
    EditCategoryID: ['', Validators.required],
    EditCategoryName: ['', Validators.required],
    EditCatactive: [''],
    EditCategoryRemarks: ['', Validators.required],
    EditSectionName: ['', Validators.required],
    edittechitm:['']
  });

  Itemaddform = this.fb.group({
    ItemName: ['', Validators.required]
  });

  
  AssetItemaddform = this.fb.group({
    ItemName: ['', Validators.required]
  });

  ItemeditForm = this.fb.group({
    EditItemName: ['', Validators.required],
    EditItemactive: ['', Validators.required],
    EditItemRemarks: ['', Validators.required],
    EditItemID: ['', Validators.required]
  });

  AssetItemeditForm = this.fb.group({
    EditAssetItemName: ['', Validators.required],
    EditAssetItemactive: ['', Validators.required],
    EditAssetItemRemarks: ['', Validators.required],
    EditAssetItemID: ['', Validators.required]
  });

  Performasaddform=this.fb.group({
    SubjectType:['',Validators.required],
    SubjectTypeDis:['',Validators.required]

  });
  PerformaseditForm =this.fb .group({
    EditSubjectType:['',Validators.required],
    EditSubjectTypeDis:['',Validators.required],
    EditPeractive:['',Validators.required],
    EditPerformasRemarks:['',Validators.required],


  });
  EngWorksForm =this.fb .group({
    WName:['',Validators.required],
    Region:['',Validators.required],
    District:['',Validators.required],
    WCateg:['',Validators.required],
    wpart:['',Validators.required],

    wstatus:['',Validators.required],
    samount:['',Validators.required],
    uamount:['',Validators.required],
    ActiveInactive:[''],


  });

  wflowform=this.fb .group({
    
    fftype:[null,Validators.required],
    ffamount:['',Validators.required],
    ActiveInactive:[''],

  });

  SubmitCategory() {
    this.submitted = true;
    if (this.Categoryaddform.invalid) {
      return false;
    }

    const req = new InputRequest();  

    req.INPUT_01 = "MAINTENANCE_CATEGORY";
    req.INPUT_02 = this.f1.CategoryName.value;
    req.INPUT_04 = this.f1.SectionName.value;
    req.USER_NAME = this.logUsercode;
    req.INPUT_06 = this.loguserrole;
    req.CALL_SOURCE = "Web";

    this.service.postData(req, "DeadStockInsertion").subscribe(data => {
      this.Cataddarray = data.result;
      if (data.StatusCode == 100) {
        this.showloader = false;
        this.Categoryaddform.reset();
        this.addCatModal.hide();
        Swal.fire("success", "Category Added Successfully", "success");
        this.Categorylist();
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    });

  }

  editCategory(editid: any, editname: any, actinact: string, type: any, Section: any,technontech) {
    this.Categoryaddform.reset();
    this.CategoryeditForm.reset();
    this.editsubmitted = false;
    if (type == "Category") {
      this.title = "Category";
    }
    else if (type == "Sub Category") {

      this.title = "Sub Category";
      if(technontech=="1"){
        this.f3.edittechitm.setValue(true);
      }
      else{
        this.f3.edittechitm.setValue(false);
      }
     
    }
   
    this.f3.EditCategoryID.setValue(editid);
    this.f3.EditCategoryName.setValue(editname);
    this.f3.EditSectionName.setValue(Section);
    this.SessionEditCatDBStatus = actinact;
    this.f3.EditCatactive.setValue(actinact == '1' ? "1" : "0");
    this.isactive();
    
    this.editCategoryModal.show();
  }

  SubmitEditCategory() {
    this.editsubmitted = true;
    if (this.CategoryeditForm.invalid) {
      return false;
    }
     const req = new InputRequest();  

    if(this.f3.edittechitm.value==""||this.f3.edittechitm.value==undefined||this.f3.edittechitm.value==null)
    {
      this.f3.edittechitm.setValue('0');
    }
    else
    {
         this.f3.edittechitm.setValue('1');
    }
    req.INPUT_01 = "ACTIVE_INACTIVE";
    req.INPUT_02 = this.SessionEditCatDBStatus;
    req.INPUT_03 = this.f3.EditCatactive.value;
    req.INPUT_04 = this.f3.EditCategoryRemarks.value;
    req.INPUT_06 = this.f3.EditCategoryID.value;
    req.USER_NAME = this.logUsercode;
    req.INPUT_05 = this.loguserrole;
    req.INPUT_07= this.f3.edittechitm.value;
    req.CALL_SOURCE = "Web";

    this.service.postData(req, "DeadStockInsertion").subscribe(data => {
      this.Cataddarray = data.result;
      if (data.StatusCode == 100) {
        this.showloader = false;
        this.Categoryaddform.reset();
        this.editCategoryModal.hide();
        Swal.fire("success", "Category Status Changed Successfully", "success");
        if (this.title == "Category") {
          this.Categorylist();
          this.SubCategorylist();
        }
        else if (this.title == "Sub Category") {
          this.SubCategorylist();
        }
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    });

  }

  Itemisactive() {
    if (this.f5.EditItemactive.value != this.SessionEditItemDBStatus)
      this.Itemisactive_flag = true;
    else
      this.Itemisactive_flag = false;
  }

  AssetItemisactive() {
    if (this.fA5.EditAssetItemactive.value != this.SessionEditAssetItemDBStatus)
      this.AssetItemisactive_flag = true;
    else
      this.AssetItemisactive_flag = false;
  }

  isactive() {
    if (this.f3.EditCatactive.value != this.SessionEditCatDBStatus)
      this.isactive_flag = true;
    else
      this.isactive_flag = false;
  }

  hideeditCategoryModal() {
    this.editCategoryModal.hide();
  }



  Categoryhistory(val) {
    const req = new InputRequest();  
    if (val == "MAINTENANCE_CATEGORY") {
      this.title = "Category";
    }
    else if (val == "MAINTENANCESUB_CATEGORY") {
      this.title = "Sub Category";
    }
    else if (val == "WAREHOUSE_ITEM_TYPE") {
      this.title = "Item Type";
    }
    else if (val == "WAREHOUSE_ASSET_ITEM_TYPE") {
      this.title = "Asset Item Type";
    }
    req.INPUT_01 = val;
    req.TYPEID = "GET_LOG_HISTORY";
    req.INPUT_02 = "MASTERS";
    this.showloader = true;
    this.service.postData(req, "GetDeadStockHistory").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.CatHistoryList = data.Details;
        this.Categoryaddform.reset();
        this.CategoryeditForm.reset();
        this.CategoryhistoryModal.show();
        this.showloader = false;
      }
      else {

        Swal.fire("info", data.StatusMessage, "info");
        this.Categoryaddform.reset();
        this.CategoryeditForm.reset();
        this.CategoryhistoryModal.hide()
        this.showloader = false;
      }
    },
      error => console.log(error));

  }

  hideCategoryhistoryModal() {
    this.CategoryhistoryModal.hide();
  }

  //=========================================================SUB CATEGORY==========================================================================

  SubCategoryClick() {
    if (this.j == 1) {

      this.SubCategorylist();
      this.j++;
    }
    else {
      this.j = 0;
    }
  }

  SubCategorylist() {
    this.showloader = true;
    const req = new InputRequest();  
    req.INPUT_01 = "SUBCAT_LIST";
    this.service.postData(req, "GetDeadStockDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.SubCategoryList = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    },
      error => console.log(error));

  }

  addSubCategory() {
    this.SubCategoryaddform.reset();

    this.submitted = false;
    this.title = "Sub Category";
    this.GetCategoryDropdown();
    this.f2.CategoryName.setValue("");
    this.addSubCatModal.show();

  }

  hideaddSubCatModal() {
    this.addSubCatModal.hide();
  }

  GetCategoryDropdown() {
    this.showloader = true;

    const req = new InputRequest();  
    req.INPUT_01 = "CATEGORY_DD";
    this.service.postData(req, "GetDeadStockDetails").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.categorydd = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));

  }

  get f2() { return this.SubCategoryaddform.controls; }

  SubCategoryaddform = this.fb.group({
    CategoryName: ['', Validators.required],
    SubCategoryName: ['', Validators.required],
    sec: [''],
    techitm:['']
  });



  subcategorychange(sec) {
    
    for (var i = 0; i < this.categorydd.length; i++) {

      if (this.f2.CategoryName.value == this.categorydd[i].iteM_ID) {
        var sect = this.categorydd[i].wM_SECTION;
        this.f2.sec.setValue(sect);
      }
    }

  }

  SubmitSubCategory() {
    this.submitted = true;
    if (this.SubCategoryaddform.invalid) {
      return false;
    }

    const req = new InputRequest();  
    if(this.f2.techitm.value==""||this.f2.techitm.value==undefined||this.f2.techitm.value==null){
      this.f2.techitm.setValue('0');
    }
else{
  this.f2.techitm.setValue('1');
}
    req.INPUT_01 = "MAINTENANCESUB_CATEGORY";
    req.INPUT_02 = this.f2.SubCategoryName.value;
    req.INPUT_05 = this.f2.CategoryName.value;
    req.INPUT_04 = this.f2.sec.value;
    req.USER_NAME = this.logUsercode;
    req.INPUT_06 = this.loguserrole;
    req.INPUT_07=  this.f2.techitm.value;
    
    req.CALL_SOURCE = "Web";

    this.service.postData(req, "DeadStockInsertion").subscribe(data => {
      this.SubCataddarray = data.result;
      if (data.StatusCode == 100) {
        this.showloader = false;
        this.SubCategoryaddform.reset();
        this.addSubCatModal.hide();
        Swal.fire("success", "Sub Category Added Successfully", "success");
        this.SubCategorylist();
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    });

  }

  PerformasClick() {

    if (this.l == 1) {


      this.Performaslist();
      this.l++;
    }
    else {

      this.l = 0;

    }
  }

  PerformasList:any[];
  Performaslist() {
    this.showloader = false;
    this.PerformasList = [];
    this.title = "P&A Proforma";
    const req = new InputRequest();  
    req.TYPEID = "P_A_SUBJECT";
    this.service.postData(req, "GETFerReceiptInGateIN").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.PerformasList = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));

  }

  addPerformas() {
    this.Performasaddform.reset();
    this.Performasaddform.reset();
    this.submitted = false;
    this.title = "P&A Proforma";
    this.f6.SubjectType.setValue("");
    this.f6.SubjectTypeDis.setValue("");
    this.addPerModal.show();
  }

  hideaddPerModal(){
    this.addPerModal.hide();
  }

  addImprest() {
    this.Imprestform.reset();  
    this.trxid="";
    this.isEdit=false;
    this.ronly=false;  
    this.Impactsubmit = false;
    this.addImprestModal.show();
  }

  hideaddImprest(){
    this.addImprestModal.hide();
  }
 

  SubmitImprest() {
       this.Impactsubmit = true;
       if (this.Imprestform.invalid) {
        return false;
        }
this.showloader=true;
    const req = new InputRequest();  
    if(this.isEdit == false){
    req.TYPEID = "105"; 
    req.DIRECTION_ID="35";
    req.INPUT_01 = this.f8.year.value;
    req.INPUT_02 = this.f8.srWorkLocType.value;
    req.INPUT_03 = this.f8.srSectionName.value;
    req.INPUT_04 = this.f8.amount.value;
   
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "Web";

    this.service.postData(req, "DeadStock35").subscribe(data => {
      this.showloader=false;
      if (data.StatusCode == 100) {
      let result = data.Details[0];
  if (result.rtN_ID === 1) {
        this.showloader = false;
        this.Imprestform.reset();
        this.addImprestModal.hide();
        Swal.fire("success", "Imprest Added Successfully", "success");
       // this.Performaslist();
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    }
    else {
      this.showloader = false;
      Swal.fire("info", data.StatusMessage, "info");
    }
    });
  }
  else{
    if(!this.f8.ActiveInactive.value)
    {
      Swal.fire("warning", "select Active/Inactive", "warning");return;
    }
    
    req.INPUT_01 = this.trxid; 
   req.INPUT_02 = this.f8.ActiveInactive.value; 
  
    req.TYPEID = "106"; 
    req.DIRECTION_ID="35";
    req.INPUT_10="IMPREST_ADVANCE"
     req.CALL_SOURCE = "Web";
    
     this.service.postData(req, "DeadStock35").subscribe(data => {
       this.showloader=false;
       if (data.StatusCode == "100") {
       let result = data.Details[0];
    if (result.rtN_ID === 1) {
         this.showloader = false;
         this.AdvImprestget();
         this.Imprestform.reset();
         this.addImprestModal.hide();
         Swal.fire("success", "Imprest Updated Successfully", "success");
        // this.Performaslist();
       }
       else {
         this.showloader = false;
         Swal.fire("info", data.StatusMessage, "info");
       }
      }
       else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
     });
   }

  }

  SubmitPerformas() {
    this.submitted = true;
    if (this.Performasaddform.invalid) {
      return false;
    }

    const req = new InputRequest();  
    req.TYPEID = "109"; 
    req.INPUT_01 = this.f6.SubjectType.value;
    req.INPUT_02 = this.f6.SubjectTypeDis.value;
    req.USER_NAME = this.logUsercode;
    req.CALL_SOURCE = "Web";

    this.service.postData(req, "GETFerReceiptInGateIN").subscribe(data => {
      this.Peraddarray = data.result;
      if (data.StatusCode == 100) {
        this.showloader = false;
        this.Performasaddform.reset();
        this.addPerModal.hide();
        Swal.fire("success", "P&A Proformas Added Successfully", "success");
        this.Performaslist();
      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    });

  }
  

  editPersubmitted: boolean = false;
  SubmitEditPer(){
    this.editPersubmitted = true;
    if (this.PerformaseditForm.invalid) {
      return false;
    }
    this.title ="P&A Proformas";
    const req = new InputRequest();  
    req.TYPEID = "110";
    req.INPUT_01 = this.sid;
    req.INPUT_02=this.f7.EditPeractive.value;
    this.service.postData(req, "GETFerReceiptInGateIN").subscribe(data => {
      this.Peraddarray = data.result;
      if (data.StatusCode == 100) {
        this.showloader = false;
        this.PerformaseditForm.reset();
        this.editPerformasModal.hide();
        Swal.fire("success", "P&A Proformas Status Changed Successfully", "success");
        this.Performaslist();

      }
      else {
        this.showloader = false;
        Swal.fire("info", data.StatusMessage, "info");
      }
    });

  }
  Persactive_flag:boolean = false;
  Perisactive() {
    if (this.f7.EditPeractive.value != this.SessionEditPerDBStatus)
      this.Persactive_flag = true;
    else
      this.Persactive_flag = false;
  }

  hideeditPerformasModal(){
    this.editPerformasModal.hide();
  }
  sid:any;
  editPerformas(editsubjettype: any, editsubjectds: any, actinact: string,id:string ) {
    this.sid="";
    this.title = "P&A Proformas";
    this.Performasaddform.reset();
    this.PerformaseditForm.reset();
    this.editPersubmitted = false;
    this.f7.EditSubjectType.setValue(editsubjettype);
    this.f7.EditSubjectTypeDis.setValue(editsubjectds);
    this.SessionEditPerDBStatus = actinact;
    this.f7.EditPeractive.setValue(actinact == '1' ? "1" : "0");
    this.sid=id;
    this.Perisactive();
    
    this.editPerformasModal.show();
  }
  PerHistoryList:any[];
  Performashistory() {
    this.title = "P&A Proformas";
    const req = new InputRequest();  
   req.INPUT_02="PA_SUBJECT"; 
    this.showloader = true;
    this.service.postData(req, "GetWH_History").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.PerHistoryList = data.Details;
        this.Performasaddform.reset();
        this.PerformaseditForm.reset();
        this.PerformashistoryModal.show();
        this.showloader = false;
      }
      else {

        Swal.fire("info", data.StatusMessage, "info");
        this.Performasaddform.reset();
        this.PerformaseditForm.reset();
        this.PerformashistoryModal.hide()
        this.showloader = false;
      }
    },
      error => console.log(error));

  }

  hidePerformashistoryModal() {
    this.PerformashistoryModal.hide();
  }
  districts:any[];
  LoadDistricts() {
    this.service.getData("GetDistricts").subscribe(data => {

      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.districts = data.Details;

      }

    },
      error => console.log(error));
  }
  addWorks()
  {
    this.EngWorksForm.reset();
    this.trxid="";
    this.ronly=false;
    this.addEnggWorks.show();
    
this.isEdit=false;

   

  }
  Advworks:any[];
  AdvWorksget()
  {
    this.showloader = true;
    this.CategoryList = [];
    const req = new InputRequest();  
    req.TYPEID = "ENGG_WORKS_GET";  req.DIRECTION_ID="35";
    this.service.postData(req, "DepartmentReports").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.Advworks = data.Details;
        
        this.showloader = false;
      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));
  }
  SubmitWork()
  {
    this.Impactsubmit = true;
    if (this.EngWorksForm.invalid) {
     return false;
     }
this.showloader=true;
 const req = new InputRequest();  

 req.USER_NAME = this.logUsercode;
 req.CALL_SOURCE = "Web";
 if(this.isEdit == false){
 req.TYPEID = "103"; 
 req.DIRECTION_ID="35";
 

 req.INPUT_01 = this.f9.WName.value;
 req.INPUT_02 = this.f9.Region.value;
 req.INPUT_03 = this.f9.District.value;
 req.INPUT_04 = this.f9.WCateg.value;
 req.INPUT_05 = this.f9.wpart.value;
 req.INPUT_06 = this.f9.wstatus.value;
 req.INPUT_07 = this.f9.samount.value;
 req.INPUT_08 = this.f9.uamount.value;
 this.service.postData(req, "DeadStock35").subscribe(data => {
  this.showloader=false;
  let result = data.Details[0];
  if (result.rtN_ID === 1) {
     this.showloader = false;
     this.AdvWorksget();
     this.EngWorksForm.reset();
     this.addEnggWorks.hide();
     Swal.fire("success", "Works Added Successfully", "success");
    // this.Performaslist();
   }
   else {
     this.showloader = false;
     Swal.fire("info", data.StatusMessage, "info");
   }
 });
}
else{
  if(!this.f9.ActiveInactive.value)
  {
    Swal.fire("warning", "select Active/Inactive", "warning");return;
  }
  
  req.INPUT_01 = this.trxid; 
 req.INPUT_02 = this.f9.ActiveInactive.value; 

  req.TYPEID = "106"; 
  req.DIRECTION_ID="35";
  req.INPUT_10="WORK_FLOW"
   req.CALL_SOURCE = "Web";
  
   this.service.postData(req, "DeadStock35").subscribe(data => {
     this.showloader=false;
     if (data.StatusCode == "100") {
     let result = data.Details[0];
  if (result.rtN_ID === 1) {
       this.showloader = false;
       this.AdvWorksget();
       this.EngWorksForm.reset();
       this.addEnggWorks.hide();
       Swal.fire("success", "Engineering Works Updated Successfully", "success");
      // this.Performaslist();
     }
     else {
       this.showloader = false;
       Swal.fire("info", data.StatusMessage, "info");
     }
    }
     else {
      this.showloader = false;
      Swal.fire("info", data.StatusMessage, "info");
    }
   });
 }



  }

  addWflow()
  {
    this.wflowform.reset();
    this.ronly=false;
    this.isEdit=false;
    this.trxid="";
    this.addwflowModal.show();
  }
  FFlowlist:any[];
  AdvWFlowget()
  {
    this.showloader = true;
    this.CategoryList = [];
    const req = new InputRequest();  
    req.TYPEID = "FUNDS_FLOW_GET";  req.DIRECTION_ID="35";
    this.service.postData(req, "DeadStock35").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}  
       if (data.StatusCode == "100") {
        this.FFlowlist = data.Details;
        console.log(this.FFlowlist);
        this.showloader = false;
      }
      else {
        this.showloader = false;

        Swal.fire("info", data.StatusMessage, "info");
      }

    },
      error => console.log(error));
  }


  

  Submitwflow() {
    this.Impactsubmit = true;
    if (this.wflowform.invalid) {
     return false;
     }
     
 const req = new InputRequest();  

 req.INPUT_01 = this.f10.fftype.value;
 req.INPUT_02 = this.f10.ffamount.value; 

 req.USER_NAME = this.logUsercode;


     if(this.isEdit == false){
this.showloader=true;

req.TYPEID = "104"; 
req.DIRECTION_ID="35";
 req.CALL_SOURCE = "Web";

 this.service.postData(req, "DeadStock35").subscribe(data => {
   this.showloader=false;
   if (data.StatusCode == "100") {
   let result = data.Details[0];
if (result.rtN_ID === 1) {
     this.showloader = false;
     this.AdvWFlowget();
     this.wflowform.reset();
     this.addwflowModal.hide();
     Swal.fire("success", "Funds Flow Added Successfully", "success");
    // this.Performaslist();
   }
  
   else {
     this.showloader = false;
     Swal.fire("info", data.StatusMessage, "info");
   }
  }
   else {
    this.showloader = false;
    Swal.fire("info", data.StatusMessage, "info");
  }
 });
}
 else{
  req.INPUT_01 = this.trxid; 
  if(!this.f10.ActiveInactive.value)
  {
    Swal.fire("warning", "select Active/Inactive", "warning");return;
  }
 req.INPUT_02 = this.f10.ActiveInactive.value; 

  req.TYPEID = "106"; 
  req.DIRECTION_ID="35";
  req.INPUT_10="FUNDS_FLOW"
   req.CALL_SOURCE = "Web";
  
   this.service.postData(req, "DeadStock35").subscribe(data => {
     this.showloader=false;
     if (data.StatusCode == "100") {
     let result = data.Details[0];
  if (result.rtN_ID === 1) {
       this.showloader = false;
       this.AdvWFlowget();
       this.wflowform.reset();
       this.addwflowModal.hide();
       Swal.fire("success", "Funds Flow Updated Successfully", "success");
      // this.Performaslist();
     }
     else {
       this.showloader = false;
       Swal.fire("info", data.StatusMessage, "info");
     }

    }
    else {
      this.showloader = false;
      Swal.fire("info", data.StatusMessage, "info");
    }
   });
 }

}
isEdit:boolean=false;
trxid:any;
EditFundsFLow(catg,amount,isactive,trxid)
{
  this.ronly=true;
  this.wflowform.reset();
this.f10.fftype.setValue(catg);
this.f10.ffamount.setValue(amount);
this.f10.ActiveInactive.setValue(isactive == '1' ? "1" : "0");
this.trxid=trxid;
this.isEdit=true;

this.addwflowModal.show();
}
  
ronly:boolean=false;
EditEnggWorks(catg,region,district,ware,work_part,wstatus,samount,uamount,isactive,trxid)
{
  this.ronly=true;
  this.EngWorksForm.reset();
this.f9.WName.setValue(ware);
this.f9.Region.setValue(region);
this.f9.District.setValue(district);
this.f9.wpart.setValue(work_part);
this.f9.WCateg.setValue(catg);
this.f9.wstatus.setValue(wstatus);
this.f9.samount.setValue(samount);
this.f9.uamount.setValue(uamount);

this.f9.ActiveInactive.setValue(isactive == '1' ? "1" : "0"); 
this.trxid=trxid;
this.isEdit=true;
 
    this.addEnggWorks.show();
} 
 

EditImprest(year,wltype,wlcode,amount,isactive,trxid)
{


  this.ronly=true;
  this.Imprestform.reset();


  this.f8.year.setValue(year);
  this.f8.srWorkLocType.setValue(wltype);

  this.LocationChange('Approve')
  this.f8.srSectionName.setValue(wlcode);
  this.f8.amount.setValue(amount);

  this.f8.ActiveInactive.setValue(isactive == '1' ? "1" : "0"); 
  this.trxid=trxid;
this.isEdit=true;

    this.addImprestModal.show();
}

}
