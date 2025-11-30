import { Injectable } from '@angular/core';
import { HttpClient,HttpHeaders } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { Router } from '@angular/router';
import { User, Captcha } from 'src/app/Interfaces/login'
import{ EncrDecrServiceService}from 'src/app/Services/encr-decr-service';
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  httpOptions = {
    headers: new HttpHeaders({
        'Content-Type': 'application/json; charset=utf-8',
        'Accept-Language': 'application/json' 
    })
}


  //PRODUCTION SERVER
  //private baseUrl ="https://apswc.ap.gov.in/apswcapp/api/APSWCV0VCC"; 
  
  //LOCAL API CALL
  //private baseUrl ="http://localhost/APSWCAPP/api/APSWCV0VCC"; 
  
  //TEST SERVER
  private baseUrl =  "https://uatapswc.ap.gov.in/apswcapp/api/APSWCV0VCC";  



  userData = new BehaviorSubject<User>(new User());

  constructor(private http: HttpClient, private router: Router, private EncrDecr:EncrDecrServiceService) { }

  login(methodname: string, userDetails) {
   // var encrypted=JSON.stringify(this.EncrDecr.set(userDetails)); 
    return this.http.post<any>(`${this.baseUrl}/${methodname}`+`V0VC`, userDetails, this.httpOptions)
      .pipe(map(response => {
        if (response.StatusCode == 100) {
          if(userDetails.INPUT_05=="USER_CHECKING")
          {

          }
          else
          {
          sessionStorage.setItem("logUserCode", response.Details[0].useR_NAME);
          sessionStorage.setItem("logUserisChangePassword", response.Details[0].iS_PASSWORD_CHANGE);          
          sessionStorage.setItem("logUserDesigName", response.Details[0].officeR_DESIGNATION);               
          sessionStorage.setItem("logUserAdmin", response.Details[0].iS_ADMIN);
          sessionStorage.setItem("logUserSectionID", response.Details[0].sectioN_ID);
          sessionStorage.setItem("logUserSectionName", response.Details[0].sectioN_NAME);
          sessionStorage.setItem("logUserworkLocationCode", response.Details[0].worK_LOCATION_CODE);
          sessionStorage.setItem("logUserworkLocationName", response.Details[0].worK_LOCATION);
          sessionStorage.setItem("logUserworkLocationtype", response.Details[0].worK_LOCATION_TYPE);
          sessionStorage.setItem("isWHManager", response.Details[0].iS_WAREHOUSE_MANAGER);
          sessionStorage.setItem("logusertype", response.Details[0].logiN_TYPE);
          sessionStorage.setItem("Regusertype", response.Details[0].registratioN_TYPE);
          sessionStorage.setItem("Regusername", response.Details[0].registratioN_TYPE_NAME);
          sessionStorage.setItem("Useractive", response.Details[0].captchA_ID);
          sessionStorage.setItem("Captcharval", response.Details[0].captchA_RVAL);
          sessionStorage.setItem("Lastlogin", response.Details[0].logiN_TIME);
          sessionStorage.setItem('authToken', response.token);
          sessionStorage.setItem("logUserrole",response.Details[0].officeR_DESIGNATION_ID);
          sessionStorage.setItem("logWTypeCode",response.Details[0].warehousE_TYPE_CODE);
          sessionStorage.setItem("logDistCode",response.Details[0].districT_CODE);
          sessionStorage.setItem("WID",response.Details[0].warehousE_ID);
          //sessionStorage.setItem("WID",response.Details[0].worK_LOCATION_CODE);

          sessionStorage.setItem("EmployeeID",response.Details[0].emP_ID);
          sessionStorage.setItem("EmployeeName",response.Details[0].officeR_NAME);
          sessionStorage.setItem("JoiningDate",response.Details[0].joininG_DATE);

          
          this.setUserDetails();
          }
        }
        return response;
        
      }));
  }

  Getcaptchload(methodname:string) {
    return this.http.get<any>(`${this.baseUrl}/${methodname}`+`V0VC`)
      .pipe( map(response => {
        return response;
      })  );
  }
  setUserDetails() {
    if (sessionStorage.getItem('authToken')) {
      const userDetails = new User();
      const decodeUserDetails = JSON.parse(window.atob(sessionStorage.getItem('authToken').split('.')[1]));
      userDetails.userName = decodeUserDetails.sub;
      userDetails.firstName = decodeUserDetails.firstName;
      userDetails.isLoggedIn = true;
      userDetails.role =sessionStorage.getItem("logUserrole");// decodeUserDetails.role;

      this.userData.next(userDetails);

      sessionStorage.setItem("logUserName",decodeUserDetails.sub);
      sessionStorage.setItem("logUserfirstName",decodeUserDetails.firstName);
      sessionStorage.setItem("isLoggedIn","true");
     // sessionStorage.setItem("logUserrole",decodeUserDetails.role);
     //sessionStorage.setItem("logintime", "" + (new Date().getTime() + (90 * 60000)));
     sessionStorage.setItem("logintime", "" + (new Date().getTime() + (180 * 60000)));

    }
  }

  logout() {

    
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem("logUserName");
    sessionStorage.removeItem("logUserfirstName");
    sessionStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("logUserrole");
    sessionStorage.removeItem("logUserCode");
    sessionStorage.removeItem("logUserisChangePassword");
    sessionStorage.removeItem("logintime");
    sessionStorage.removeItem("logUserSectionID");
    sessionStorage.removeItem("logUserSectionName");
    sessionStorage.removeItem("logUserworkLocationCode");
    sessionStorage.removeItem("logUserworkLocationName");
    sessionStorage.removeItem("UserPermissions");
    sessionStorage.removeItem("logUserAdmin");
    sessionStorage.removeItem("IsPerAdd");
    sessionStorage.removeItem("IsPerUpdate");
    sessionStorage.removeItem("IsPerView");
    sessionStorage.removeItem("logusertype");
    sessionStorage.removeItem("Useractive");
    sessionStorage.removeItem("Captcharval");
    sessionStorage.removeItem("Lastlogin");
    sessionStorage.clear();

    this.router.navigate(['/Login']);
    this.userData.next(new User());
  }
}