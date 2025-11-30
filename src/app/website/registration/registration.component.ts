import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent implements OnInit {

  constructor(private router: Router,private http:HttpClient) { 
    sessionStorage.removeItem("UserRType");
  }

  ngOnInit(): void {
  }

  RegisterUser(type:string){
    sessionStorage.setItem("UserRType",type);
    if(type == 'FER' || type == 'PVT' || type == 'PRO' )
    this.router.navigate(['/RegistrationUser']);
    else if(type == 'STA' || type == 'CEN' || type == 'PSU' )
    this.router.navigate(['/RegistrationGovt']);
    else if(type == 'FAR')
    this.router.navigate(['/RegistrationFarmer']);
    else if(type == 'IND')
    this.router.navigate(['/RegistrationInd']);
  }


  DownloadFile(fileUrl:string)
  {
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
