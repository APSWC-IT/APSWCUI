import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/Interfaces/login';
import { AuthService } from 'src/app/Services/auth.service';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-layout-sidemenu',
  templateUrl: './layout-sidemenu.component.html',
  styleUrls: ['./layout-sidemenu.component.css']
})
export class LayoutSidemenuComponent implements OnInit {
  userDataSubscription: any;
  userData = new User();

  isActive1: boolean = false;
  isActive2: boolean = false;
  isActive3: boolean = false;
  isActive4: boolean = false;
  isActive5: boolean = false;
  isActive6: boolean = false;
  isActive7: boolean = false;
  menulist: any;
  mainmenulist: any = [];
  indlist: any = [];
  isMenuActive: string = "";
  currpage: any;

  logUserrole: string = sessionStorage.getItem("logUserrole");
  logUserCode: string = sessionStorage.getItem("logUserCode");
  logUserPermissions: string = sessionStorage.getItem("UserPermissions");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  logusertype: string = sessionStorage.getItem("logusertype");
  regusertpe: string = sessionStorage.getItem("Regusertype");




  smainmenulist: string = sessionStorage.getItem("mainmenulist");
  smainmenulistwarehouse: string = sessionStorage.getItem("mainmenulistwarehouse");
  smainmenulistreceipt: string = sessionStorage.getItem("mainmenulistreceipt");
  smainmenulistgeneral: string = sessionStorage.getItem("mainmenulistgeneral");
  smainmenulistFIRST: string = sessionStorage.getItem("mainmenulistFIRST");
  smainmenulistLAST: string = sessionStorage.getItem("mainmenulistLAST");
  sindlist: string = sessionStorage.getItem("indlist");
  mainmenulistmis: string =  sessionStorage.getItem("mainmenulistmis");



  constructor(private router: Router, private authService: AuthService, private service: CommonServices,private http:HttpClient) {

    this.userDataSubscription = this.authService.userData.asObservable().subscribe(data => {
      this.userData = data;
    });
    debugger;
    this.loadmenudetails();
  }

  ngOnInit(): void {
    // this.loadmenudetails();
  }

  activeclick(value: string) { 
   // console.log(value+"_"+this.isMenuActive+"_1");
    if (this.isMenuActive === value)
      this.isMenuActive = "";
    else
      this.isMenuActive = value;
  }

  ApplyCss(mainIndex:string) { 
   // console.log(mainIndex+"_"+this.isMenuActive+"_2");
    return { 
      'active': ((mainIndex === this.isMenuActive) ? true : false)
    };
     
  }

  active1click(value: string) {
    if (value == "1") {
      this.isActive2 = false;
      this.isActive5 = false;
      this.isActive6 = false;
      this.isActive7 = false;
      this.isActive1 = !this.isActive1;
    }
    if (value == "2") {
      this.isActive1 = false;
      this.isActive3 = false;
      this.isActive4 = false;
      this.isActive5 = false;
      this.isActive6 = false;
      this.isActive7 = false;
      this.isActive2 = !this.isActive2;
    }
    if (value == "3") {
      this.isActive1 = false;
      this.isActive2 = false;
      this.isActive4 = false;
      this.isActive5 = false;
      this.isActive6 = false;
      this.isActive7 = false;
      this.isActive3 = !this.isActive3;
    }
    if (value == "4") {
      this.isActive1 = false;
      this.isActive2 = false;
      this.isActive3 = false;
      this.isActive5 = false;
      this.isActive6 = false;
      this.isActive7 = false;
      this.isActive4 = !this.isActive4;
    }
    if (value == "5") {
      this.isActive1 = false;
      this.isActive2 = false;
      this.isActive3 = false;
      this.isActive4 = false;
      this.isActive6 = false;
      this.isActive7 = false;
      this.isActive5 = !this.isActive5;
    }
    if (value == "6") {
      this.isActive1 = false;
      this.isActive2 = false;
      this.isActive3 = false;
      this.isActive4 = false;
      this.isActive5 = false;
      this.isActive7 = false;
      this.isActive6 = !this.isActive6;
    }
    if (value == "7") {
      this.isActive1 = false;
      this.isActive2 = false;
      this.isActive3 = false;
      this.isActive4 = false;
      this.isActive5 = false;
      this.isActive6 = false;
      this.isActive7 = !this.isActive6;
    }
  }

  UserLogout(): void {
    this.authService.logout();
  }

  mainmenulistwarehouse: any = [];
  mainmenulistreceipt: any = [];
  mainmenulistgeneral: any = [];
  mainmenulistFIRST: any = [];
  mainmenulistLAST: any = [];
  loadmenudetails() {
    debugger;
    if (!this.logUserPermissions && 
      (!this.smainmenulist || !this.smainmenulistwarehouse || 
      !this.smainmenulistreceipt || !this.smainmenulistgeneral || !this.smainmenulistFIRST || 
      !this.smainmenulistLAST || !this.sindlist)) {
      const req = new InputRequest();
      this.logUserrole == '101' ? req.INPUT_01 = this.logUserrole : req.INPUT_01 = null;
      this.logUserrole != '101' ? req.INPUT_02 = this.logUserCode : req.INPUT_02 = null;
      req.INPUT_03 = this.logusertype;
      req.INPUT_04 = this.service.depositorMenu;
      req.INPUT_06 = sessionStorage.getItem("logUserrole");
      this.service.postDataHome(req, "GetuserAccess_menu").subscribe(data => {
        if (data.statusCode == "401") { Swal.fire('warning', 'UnAuthorized User', 'warning'); this.router.navigate(['/Login']); return; } if (data.StatusCode == "100") {
          sessionStorage.setItem("UserPermissions", JSON.stringify(data.Details));
          sessionStorage.setItem("mainmenulist", JSON.stringify(data.Details.filter(x => !x.routE_LINK).sort()));
          
          //sessionStorage.setItem("mainmenulistreceipt", JSON.stringify(data.Details.filter(x => !x.routE_LINK && (x.pagE_ID === 143 || x.pagE_ID === 12 || x.pagE_ID === 61 || x.pagE_ID === 135 || x.pagE_ID === 139 || x.pagE_ID === 41)).sort()));
          sessionStorage.setItem("mainmenulistFIRST", JSON.stringify(data.Details.filter(x => !x.routE_LINK && (x.pagE_ID === 2 || x.pagE_ID === 5 || x.pagE_ID === 91 || x.pagE_ID === 228)).sort()));
          sessionStorage.setItem("mainmenulistwarehouse", JSON.stringify(data.Details.filter(x => !x.routE_LINK && (x.pagE_ID === 171 || x.pagE_ID === 71 || x.pagE_ID === 60 || x.pagE_ID === 122 || x.pagE_ID === 150)).sort()));
          sessionStorage.setItem("mainmenulistgeneral", JSON.stringify(data.Details.filter(x => !x.routE_LINK && (x.pagE_ID === 219 || x.pagE_ID === 21 || x.pagE_ID === 22 || x.pagE_ID === 202)).sort()));
          sessionStorage.setItem("mainmenulistLAST", JSON.stringify(data.Details.filter(x => !x.routE_LINK && (x.pagE_ID === 248 || x.pagE_ID === 205 || x.pagE_ID === 3 || x.pagE_ID === 4 || x.pagE_ID === 184)).sort()));
          sessionStorage.setItem("mainmenulistmis", JSON.stringify(data.Details.filter(x => !x.menU_ITEM_ID && (x.pagE_ID === 245)).sort()));
          sessionStorage.setItem("indlist", JSON.stringify(data.Details.filter(x => !x.menU_ITEM_ID && x.routE_LINK).sort()));

          this.menulist = data.Details;
          this.mainmenulist = data.Details.filter(x => !x.routE_LINK).sort();
          
          //this.mainmenulistreceipt = data.Details.filter(x => !x.routE_LINK && (x.pagE_ID === 143 || x.pagE_ID === 12 || x.pagE_ID === 61 || x.pagE_ID === 135 || x.pagE_ID === 139 || x.pagE_ID === 41)).sort();
          this.mainmenulistFIRST = data.Details.filter(x => !x.routE_LINK && (x.pagE_ID === 2 || x.pagE_ID === 5 || x.pagE_ID === 91 || x.pagE_ID === 228)).sort();
          this.mainmenulistwarehouse = data.Details.filter(x => !x.routE_LINK && (x.pagE_ID === 171 || x.pagE_ID === 71 || x.pagE_ID === 60 || x.pagE_ID === 122 || x.pagE_ID === 150)).sort();
          this.mainmenulistgeneral = data.Details.filter(x => !x.routE_LINK && (x.pagE_ID === 219 || x.pagE_ID === 21 || x.pagE_ID === 22 || x.pagE_ID === 202)).sort();
          this.mainmenulistLAST = data.Details.filter(x => !x.routE_LINK && (x.pagE_ID === 248 || x.pagE_ID === 205 || x.pagE_ID === 3 || x.pagE_ID === 4 || x.pagE_ID === 184)).sort();
          this.mainmenulistmis = data.Details.filter(x => !x.routE_LINK && (x.pagE_ID === 245)).sort();
          this.indlist = data.Details.filter(x => !x.menU_ITEM_ID && x.routE_LINK).sort();
        }
      },
        error => console.log(error));
    }
    else {
      this.menulist = JSON.parse(this.logUserPermissions);
      this.mainmenulist = JSON.parse(this.smainmenulist);
      this.mainmenulistwarehouse = JSON.parse(this.smainmenulistwarehouse);
      this.mainmenulistreceipt = JSON.parse(this.smainmenulistreceipt);
      this.mainmenulistgeneral = JSON.parse(this.smainmenulistgeneral);
      this.mainmenulistFIRST = JSON.parse(this.smainmenulistFIRST);
      this.mainmenulistLAST = JSON.parse(this.smainmenulistLAST);
      this.mainmenulistmis = JSON.parse(this.mainmenulistmis);
      this.indlist = JSON.parse(this.sindlist);
      // this.mainmenulist = this.menulist.filter(x => !x.routE_LINK).sort();
      // this.mainmenulistwarehouse = this.menulist.filter(x => !x.routE_LINK && (x.pagE_ID === 122 || x.pagE_ID === 60 || x.pagE_ID === 171 || x.pagE_ID === 71 || x.pagE_ID === 150)).sort();
      // this.mainmenulistreceipt = this.menulist.filter(x => !x.routE_LINK && (x.pagE_ID === 143 || x.pagE_ID === 12 || x.pagE_ID === 61 || x.pagE_ID === 135 || x.pagE_ID === 139 || x.pagE_ID === 41)).sort();
      // this.mainmenulistgeneral = this.menulist.filter(x => !x.routE_LINK && (x.pagE_ID === 22 || x.pagE_ID === 202 || x.pagE_ID === 21)).sort();
      // this.mainmenulistFIRST = this.menulist.filter(x => !x.routE_LINK && (x.pagE_ID === 2 || x.pagE_ID === 5 || x.pagE_ID === 91 || x.pagE_ID === 3 || x.pagE_ID === 4)).sort();
      // this.mainmenulistLAST = this.menulist.filter(x => !x.routE_LINK && (x.pagE_ID === 205 || x.pagE_ID === 184)).sort();
      // this.indlist = this.menulist.filter(x => !x.menU_ITEM_ID && x.routE_LINK).sort();
    }
  }

  // if(this.service.baseUrl.includes('uat'))
  //   {
  //    this.hrefdata= filepath.replace('wwwroot','https://uatapswc.ap.gov.in/apswcapp')
  //    window.open(this.hrefdata, '_blank');
  //   }
  //   else{
  //    this.hrefdata= filepath.replace('wwwroot','https://apswc.ap.gov.in/apswcapp')
  //    window.open(this.hrefdata, '_blank');
  //   }
  appendCurrentPath(path: string): string {
    return this.service.sidemenuurl + path;
  }

  DownloadFile(type:string)
  {
    var fileUrl;
    if(type == "WUM")
    {
      fileUrl = this.service.sidemenuurl+"/assets/PDF/APSWC TRAINING USER MANUAL PRODUCTION.pdf"
    }
    else if(type == "MUM")
    {
      fileUrl = this.service.sidemenuurl+"/assets/PDF/MOB APSWC TRAINING USER MANUAL PRODUCTION.pdf";
    }
    this.http.get(fileUrl, { responseType: 'blob' }).subscribe((blob) => {
      const blobUrl = window.URL.createObjectURL(blob);
      window.open(blobUrl, '_blank');
      //setTimeout(() => {
        window.URL.revokeObjectURL(blobUrl);
      //}, 1000);
    }, error => {
      console.error('File could not be retrieved:', error);
    });
  }
}
