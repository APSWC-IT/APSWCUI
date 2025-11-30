import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';

@Injectable({
  providedIn: 'root'
})
export class EncrDecrServiceService {
 //enpstr:string=sessionStorage.getItem("authToken").split(".")[0].substring(0,16).toString();
// enpiv:string=sessionStorage.getItem("authToken").split(".")[0].substring(0,16).toString();
  constructor() { }
//enpstr:string="4512631236589784";
 //enpiv:string="4512631236589784";
 
//The set method is use for encrypt the value.
set(value){ 
 
  var key = CryptoJS.enc.Utf8.parse(sessionStorage.getItem("authToken").split(".")[2].substring(3,19).toString());
  var iv = CryptoJS.enc.Utf8.parse(sessionStorage.getItem("authToken").split(".")[2].substring(3,19).toString());
  var encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(JSON.stringify(value)), key,
  {
      keySize: 128 / 8,
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
  });

  return encrypted.toString();
}

setOTP(value){ 
 
  var key = CryptoJS.enc.Utf8.parse("8521479632015284");
  var iv = CryptoJS.enc.Utf8.parse("8521479632015284");
  var encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(JSON.stringify(value)), key,
  {
      keySize: 128 / 8,
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
  });

  return encrypted.toString();
}


//The get method is use for decrypt the value.
get(value){
 // enpstr:string=sessionStorage.getItem("HashKey");
 //enpiv:string=sessionStorage.getItem("HashKey");
  var key = CryptoJS.enc.Utf8.parse(sessionStorage.getItem("authToken").split(".")[2].substring(3,19).toString());
  var iv = CryptoJS.enc.Utf8.parse(sessionStorage.getItem("authToken").split(".")[2].substring(3,19).toString());
  var decrypted = CryptoJS.AES.decrypt(value, key, {
      keySize: 128 / 8,
      iv: iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
  });

  return decrypted.toString(CryptoJS.enc.Utf8);
}
}