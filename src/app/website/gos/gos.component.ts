import { Component, OnInit, ViewChild  } from '@angular/core';
import { InputRequest } from 'src/app/Interfaces/employee';
import { CommonServices } from 'src/app/Services/common.services';
import Swal from 'sweetalert2';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { Router } from '@angular/router';
//import * as jsPDF from 'jspdf'; 
import 'jspdf-autotable';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-gos',
  templateUrl: './gos.component.html',
  styleUrls: ['./gos.component.css']
})
export class GosComponent implements OnInit {

  @ViewChild('ArchivedList') public ArchivedList: ModalDirective;
  ismodal: boolean = false;
  tenderlist: any = [];
  tendersarchivelist: any = [];
  constructor(private router:Router,private service: CommonServices,private http:HttpClient) { }
  ngOnInit(): void {
    this.GetGOS();
    //this.DecryptFile();
  }
  showloader: boolean = false;
  Goslist:any[];

  // decryptedtext:any;
  // DecryptFile()
  // {
  //   debugger
  //   this.decryptedtext = this.decrypt("0x00A94C71A7A8384BBD18320F1C6E0D9502000000FBB826A920B1511BE3087C1C1AEDEBD30DEF10BEE0D92D54944E03875666634DD84694010B7D59521AF6369A3105D561DD24652877F2711E47ABADED8187B376");
  //   //const hashedInput = CryptoJS.SHA256("0x489F3692B9EEF815408F32D6F1856383A7F2003CD693E886B14A307110ADB095").toString(CryptoJS.enc.Hex);
  //   alert(this.decryptedtext);
  // }
  
  // private secretKey = 'StrongPassword123'; // Must match SQL Server password

  // encrypt(data: string): string {
  //   return CryptoJS.AES.encrypt(data, this.secretKey).toString();
  // }

  // decrypt(ciphertext: string): string {
  //   const bytes = CryptoJS.AES.decrypt(ciphertext, this.secretKey);
  //   return bytes.toString(CryptoJS.enc.Utf8);
  // }

  GetGOS() {
   this.showloader = true;
    const req = new InputRequest();  
     req.INPUT_01 = "1";  
       this.service.postDataHome(req, "GOGet").subscribe(data => {
      if(data.statusCode == "401"){  return;}   if (data.StatusCode == "100") {
        this.Goslist = data.Details;
        this.showloader = false;
      }
      else {
        this.showloader = false;
      }
    });
  }
  
hrefdata:any;
  // CircularView(filepath) {
  //   // this.decryptFile1(filepath);
  //   if (this.service.baseUrl.includes('uat')) {
  //     this.hrefdata = filepath.replace('wwwroot', 'https://uatapswc.ap.gov.in/apswcapp')
  //     window.open(this.hrefdata, '_blank');
  //   }
  //   else {
  //     this.hrefdata = filepath.replace('wwwroot', 'https://apswc.ap.gov.in/apswcapp')
  //     window.open(this.hrefdata, '_blank');
  //   }
  // }


  CircularView(filepath: string) {
    const fileUrl = this.service.baseUrl.includes('uat') ? filepath.replace('HomePage', 'https://uatapswc.ap.gov.in/apswcapp/HomePage') : this.service.baseUrl.includes('staging') ? filepath.replace('HomePage', 'http://apswc.staging.ap.gov.in/apswcapp//HomePage') : filepath.replace('HomePage', 'https://apswc.ap.gov.in/apswcapp/HomePage');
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

  DownloadPDF()
  {
    debugger
    const jsPDF = require('jspdf').jsPDF;
    var doc = new jsPDF();
    doc.autoTable({html:'#example',styles: {
      // Apply styles to the table
      fillColor: [255, 255, 255], // Background color of the table
      textColor: [0, 0, 0], // Text color
      fontStyle: 'normal', // Font style: normal, bold, italic, bolditalic
      overflow: 'linebreak', // Overflow: 'visible', 'hidden', 'linebreak', 'ellipsize' or 'ellipsize', 'linebreak'
      lineWidth: 0.2, // Width of the table border lines
  }
});
    doc.save('table.pdf');
  }


}