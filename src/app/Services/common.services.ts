import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders,HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';
import { getAllJSDocTagsOfKind } from 'typescript';
import { map } from 'rxjs/operators';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service';
import { SafeResourceUrl } from '@angular/platform-browser'; 

@Injectable({
    providedIn: 'root'
})


export class CommonServices {

  
    httpOptions = {
        headers: new HttpHeaders({
            'Content-Type': 'application/json; charset=utf-8',
            'Accept-Language': 'application/json' ,
            'Authorization':  sessionStorage.getItem("authToken") ,
          
           // 'USERNAME':sessionStorage.getItem("logUserCode"),
        }),
        timeout: 180000,
        params: new HttpParams(),
    }

    httpOptions1 = {
        headers: new HttpHeaders({
            'Content-Type': 'application/json; charset=utf-8',
            'Accept-Language': 'application/json' 
        })
    }



    //  public pdfUrl = "https://uatapswc.ap.gov.in/gowdonmap/api/LatLong";
//  public mapsUrl  = "https://uatapswc.ap.gov.in/gowdonmap/home/index";

   //public pdfUrl = "https://apswc.ap.gov.in/gowdonmap/api/LatLong";
   //public mapsUrl = "https://apswc.ap.gov.in/gowdonmap/home/index";




   //TEST SERVER URLS
  public baseUrl ="http://localhost:53946/api/APSWCV0VCC"//https://uatapswc.ap.gov.in/apswcapp/api/APSWCV0VCC";
  public filebaseUrl= "https://uatapswc.ap.gov.in/apswcapp/api/FilesUpload"; 
  public HomeUrl ="https://uatapswc.ap.gov.in/apswcapp/api/APSWC";
 public sidemenuurl = "https://uatapswc.ap.gov.in/myapswc";

//WHEN RUNNING IN LOCAL    
  //  public sidemenuurl = "http://localhost:4200";


//PRODUCTION URLS 
// public baseUrl ="https://apswc.ap.gov.in/apswcapp/api/APSWCV0VCC";  
    // public filebaseUrl="https://apswc.ap.gov.in/apswcapp/api/FilesUpload";  
    // public HomeUrl ="https://apswc.ap.gov.in/apswcapp/api/APSWC";
 //   public sidemenuurl = "https://apswc.ap.gov.in/myapswc";


 //LOCAL URLS
    // public baseUrl ="http://localhost/APSWCAPP/api/APSWCV0VCC";  
    // public filebaseUrl="http://localhost/APSWCAPP/api/FilesUpload";  
    // public HomeUrl ="http://localhost/APSWCAPP/api/APSWC";
    // public sidemenuurl = "http://localhost/myapswc";
    





    constructor(private http: HttpClient, private router: Router, private EncrDecr: EncrDecrServiceService) { 
        this.DepositorMethod();
        console.log(sessionStorage.getItem("authToken"));

        //Duplicate-session-prevention begin
        //window.addEventListener('storage', this.checkForDuplicateTabs.bind(this));
        //Duplicate-session-prevention end
    }

    getPosition(): Promise<any> {
        return new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resp => {
                resolve({ lng: resp.coords.longitude, lat: resp.coords.latitude });
            },
                err => {
                    reject(err);
                });
        });

    }


    CheckLocation(): Promise<any> {
        return new Promise((resolve, reject) => {

            navigator.permissions.query({
                name: 'geolocation'
              }).then(resp => {

                resolve(resp);
            },
                err => {
                    reject(err);
                });
        });

    }
    
    postDataHome(body: Object, methodname: string): Observable<any> {
      //  var encrypted=JSON.stringify(this.EncrDecr.set(body)); 
 
                return this.http.post(`${this.HomeUrl}/${methodname}` + `V0VC`, body, this.httpOptions1).pipe(map(response => {
                    return response;
    }));
    }
    getDataHome(methodname: string): Observable<any> {
        
        return this.http.get(`${this.HomeUrl}/${methodname}` + `V0VC`, this.httpOptions1)
            .pipe(map(response => {
                return response;
            }));
    }
    res:any[];
     
    postData(body: Object, methodname: string): Observable<any> {
       
        var encrypted=JSON.stringify(this.EncrDecr.set(body)); 
        if(!sessionStorage.getItem("authToken"))
        {
           
            this.postData(body,methodname);
        }
        else
        {
        return this.http.post(`${this.baseUrl}/${methodname}`+`V0VC`, encrypted, this.httpOptions).pipe(map(response => {
           
            // if(response.toString().includes('401'))
            // {
            //     this.logout401();
            // }
            // else{
                return response;
           // }
           
          
        }));
    }
    }   

    getData(methodname: string): Observable<any> {
       
        if(!sessionStorage.getItem("authToken"))
        {
            this.getData(methodname);
        }
        else
        {
        return this.http.get(`${this.baseUrl}/${methodname}`+`V0VC`, this.httpOptions)
            .pipe(map(response => {
                // if(response.toString().includes('401'))
                // {
                //     this.logout401();
                // }
                // else{
                    return response;
               // }
            }));
        }
    }

    UploadFile(body: FormData, methodename: string): Observable<any> {
        return this.http.post(`${this.filebaseUrl}/${methodename}`+`RmlsZQ`, body, { reportProgress: true, observe: 'events' })
            .pipe(map(response => {
                return response;
            }))
    }
    digilockFile(body: object, methodename: string): Observable<any> {
        return this.http.post(`${this.filebaseUrl}/${methodename}`+`RmlsZQ`, body, this.httpOptions).pipe(map(response => {
            return response;
        })); 
       }

    encryptUploadFile(body: FormData, methodename: string): Observable<any> {
        return this.http.post(`${this.filebaseUrl}/${methodename}`+`RmlsZQ`, body,{ reportProgress: true, observe: 'events' })
            .pipe(map(response => {
                return response;
            }))
    }

    decryptFile(filePath: string, methodename: string): Observable<any> {
        let path = {
            DBPath: filePath
        }
        return this.http.post(`${this.filebaseUrl}/${methodename}`+`RmlsZQ`, path, this.httpOptions)
            .pipe(map(response => {
                return response;
            }))
    }

    
    // postPDFData(body: Object, methodname: string): Observable<any> {
    //     //var encrypted=JSON.stringify(this.EncrDecr.set(body)); 
    //     return this.http.post(`${this.pdfUrl}/${methodname}`, body, this.httpOptions).pipe(map(response => {
    //         return response;
    //     }));
    // }

    s_sd(content, contentType) {
        contentType = contentType || '';
        var sliceSize = 512;
        var byteCharacters = window.atob(content);
        var byteArrays = [
        ];
        for (var offset = 0; offset < byteCharacters.length; offset += sliceSize) {
            var slice = byteCharacters.slice(offset, offset + sliceSize);
            var byteNumbers = new Array(slice.length);
            for (var i = 0; i < slice.length; i++) {
                byteNumbers[i] = slice.charCodeAt(i);
            }
            var byteArray = new Uint8Array(byteNumbers);
            byteArrays.push(byteArray);
        }
        var blob = new Blob(byteArrays, {
            type: contentType
        });
        return blob;
    }

   public depositorMenu;
    DepositorMethod()
    {
        if(this.baseUrl=="https://uatapswc.ap.gov.in/apswcapp/api/APSWCV0VCC" || this.baseUrl=="http://apswc.staging.ap.gov.in/apswcapp/api/APSWCV0VCC")
        {
            this.depositorMenu = "131,92,52,97,107,70,44,42,144";

        }
        if(this.baseUrl=="https://apswc.ap.gov.in/apswcapp/api/APSWCV0VCC")
        {
            this.depositorMenu = "127,86,44,52,90,70,123,42,128";
 
        }
         
    }
    logout401() {

    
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
       
      }
        






      //Duplicate-session-prevention begin
        
    //   private uniqueId = 'uniqueTabId'; // Identifier for the application


    // initializeTabGuard() {
    //     debugger
    //     if (localStorage.getItem(this.uniqueId)) {
    //         // If another tab is already active, navigate to the login page
    //         this.handleDuplicateTab();
    //     } else {
    //         // Mark this tab as active
    //         localStorage.setItem(this.uniqueId, 'active');
    //     }
    // }

    // private checkForDuplicateTabs(event: StorageEvent) {
    //     debugger
    //     if (event.key === this.uniqueId && event.newValue === 'active') {
    //         // Another tab has been opened, handle duplicate
    //         this.handleDuplicateTab();
    //     }
    // }

    // private handleDuplicateTab() {
    //     debugger
    //     // Clear the current tab's active status
    //     localStorage.removeItem(this.uniqueId);
    //     // Navigate to the login page
    //     this.router.navigate(['/Login']);
    // }

    // // Clean up when the tab is closed
    // clearTabOnClose() {
    //     debugger
    //     window.addEventListener('beforeunload', () => {
    //         localStorage.removeItem(this.uniqueId);
    //     });
    // }

    
        //Duplicate-session-prevention end
    }