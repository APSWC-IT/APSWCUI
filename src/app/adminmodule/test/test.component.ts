import { Component, OnInit } from '@angular/core';
import { EncrDecrServiceService } from 'src/app/Services/encr-decr-service'
import * as XLSX from 'xlsx';
import * as shajs from 'sha.js';

@Component({
    selector: 'app-test',
    templateUrl: './test.component.html',
    styleUrls: ['./test.component.css']
})
export class TestComponent implements OnInit {
    public myAngularxQrCode: string = null;
    filelist: any;
    arrayBuffer: any;
    file: File;
    constructor(private EncrDecr: EncrDecrServiceService) { var encrypted = this.EncrDecr.set('WareHouseCode'); this.myAngularxQrCode = encrypted }

    ngOnInit(): void {
        // var encrypted=this.EncrDecr.set('P. Krishna Kumar^APSWC0031^W H Manager Grade I^VZ01416^WAREHOUSE_INVOICES^2021^06^FAR00001^GB0000121^3^0^3^null^17^C0058');
        // var decrypted= this.EncrDecr.get(encrypted);
        // console.log('Encrypted:'+encrypted);
        // console.log('Decrypted:'+decrypted);

        var encrypted = shajs('sha256').update("APSWC@3389").digest('hex');
        console.log(encrypted)
    }

    addfile(event) {
        this.file = event.target.files[0];
        let fileReader = new FileReader();
        fileReader.readAsArrayBuffer(this.file);
        fileReader.onload = (e) => {
            this.arrayBuffer = fileReader.result;
            var data = new Uint8Array(this.arrayBuffer);
            var arr = new Array();
            for (var i = 0; i != data.length; ++i) arr[i] = String.fromCharCode(data[i]);
            var bstr = arr.join("");
            var workbook = XLSX.read(bstr, { type: "binary" });
            var first_sheet_name = workbook.SheetNames[1];
            var worksheet = workbook.Sheets[first_sheet_name];

            //console.log(XLSX.utils.sheet_to_json(worksheet,{raw:true}));    
            let arraylist = XLSX.utils.sheet_to_json(worksheet, { raw: true });
            this.filelist = [];


            for (let i = 0; i < arraylist.length; i++) {
                //var encrypted=this.EncrDecr.set(arraylist[i]["PASSWORD"]);
                //console.log(encrypted)

                // var encrypted = shajs('sha256').update(arraylist[i]["PASSWORD"]).digest('hex');
                // console.log(encrypted)



                //     //var decrypted = this.EncrDecr.get(arraylist[i]["Encryptedpwd"]);
                //console.log(decrypted)

            }

        }
    }
}