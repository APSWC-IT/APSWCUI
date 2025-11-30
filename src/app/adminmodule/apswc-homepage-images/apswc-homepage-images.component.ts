import { HttpClient, HttpEventType } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
 
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-apswc-homepage-images',
  templateUrl: './apswc-homepage-images.component.html',
  styleUrls: ['./apswc-homepage-images.component.css']
})
export class ApswcHomepageImagesComponent implements OnInit {
  IsPerAdd: string = sessionStorage.getItem("IsPerAdd");
  IsPerUpdate: string = sessionStorage.getItem("IsPerUpdate");
  IsPerView: string = sessionStorage.getItem("IsPerView");
  logUserAdmin: string = sessionStorage.getItem("logUserAdmin");

  formimages:FormGroup;
  cmphoto:string;
  cmphoto1:string;
  ministerphoto1:string;
  cmname:string;
  cmdesignation:string;
  ministerphoto:string;
  ministername:string;
  ministerdesignation:string;
  chairmanphoto:string;
  chairmanname:string;
  chairmandesignation:string;
  chairmanphoto1:string;
  public cmresponse: {dbPath: ''};
  public ministerresponse: {dbPath: ''};
  public chairmanresponse: {dbPath: ''};
  
  progress:number;
  message:string;
  progress1:number;
  message1:string;
  progress2:number;
  message2:string;
  baseurl:string;
  constructor(private router:Router,private http: HttpClient, private service: CommonServices) {
    //  this.baseurl="http://localhost/APSWCAPP/";
    this.baseurl = this.service.filebaseUrl; // "http://uat.apswc.ap.gov.in/apswcapp/";
  }

  ngOnInit(): void {
    this.getcontentdata();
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
  }

  get subf() { return this.formimages.controls }
  getcontentdata() {
    this.service.getDataHome("GetHomePageConent").subscribe(data => {
      if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {
        this.cmphoto=data.Details[0]["cM_PHOTO"];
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
        Swal.fire('error', data.statusmessage, 'error');
      }
    });
  }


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

  
  public uploadChairmanFile = (files) => {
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
          this.progress2 = Math.round(100 * event.loaded / event.total);
        else if (event.type === HttpEventType.Response) {
          this.message2 = 'Upload success.';
          
          this.onUploadchairmanFinished(event.body);
        }
      });
  }

  public onUploadchairmanFinished = (event) => {
    this.chairmanresponse = event;
    this.chairmanphoto1=this.chairmanresponse.dbPath;
    //console.log(this.ministerphoto);
    
  }

  public createImgPath = (serverPath: string) => {
    return this.baseurl + `${serverPath}`;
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
    req.INPUT_03=this.createImgPath(this.cmphoto1);


 this.service.postData(req,"HomePageConentInsert").subscribe(data => {
      debugger;
       if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {  
         Swal.fire('info', data.StatusMessage,'info');   
         
  this.getcontentdata();
       }
       else
       {
        Swal.fire('error', data.StatusMessage,'error');   
       }
      });


  }

  UpdateMinisterDetails()
  {
    
    if(!this.formimages.value.ministername)
    {
Swal.fire("info","Please Enter CM Name","info");
return;
    }
    else if(!this.formimages.value.ministerdesignation)
    {
      Swal.fire("info","Please Enter Minister","info");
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
    req.INPUT_03=this.createImgPath(this.ministerphoto1);

    

 this.service.postData(req,"HomePageConentInsert").subscribe(data => {
  debugger;
   if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {  
     Swal.fire('info', data.StatusMessage,'info');   
     
this.getcontentdata();
   }
   else
   {
    Swal.fire('error', data.StatusMessage,'error');   
   }
  });


    

  }

  
  UpdateChairmanDetails()
  {
    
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

    else if(!this.chairmanphoto1)
    {
      Swal.fire("info","Please upload Chairman Photo","info");
return;
    }

    


    const req=new InputRequest();
    req.DIRECTION_ID="3";
    req.TYPEID="UPD_CHAIRMAN";
    req.INPUT_01=this.formimages.value.chairmanname;
    req.INPUT_02=this.formimages.value.chairmandesignation;
    req.INPUT_03=this.createImgPath(this.chairmanphoto1);

    

 this.service.postData(req,"HomePageConentInsert").subscribe(data => {
  debugger;
   if(data.statusCode == "401"){ Swal.fire('warning', 'UnAuthorized User', 'warning');this.router.navigate(['/Login']);return;}   if (data.StatusCode == "100") {  
     Swal.fire('info', data.StatusMessage,'info');   
     
this.getcontentdata();
   }
   else
   {
    Swal.fire('error', data.StatusMessage,'error');   
   }
  });


    

  }
}
