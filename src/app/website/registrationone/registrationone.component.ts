import { Component } from '@angular/core';

@Component({
  selector: 'app-registrationone',
  templateUrl: './registrationone.component.html',
  styleUrls: ['./registrationone.component.css']
})
export class registrationoneComponent {
  formData = {
    firstName: '',
    lastName: '',
    address: '',
    documentNumber: '',
    issuanceDate: '',
    expirationDate: '',
    email: '',
    dob: '',
    mobileNumber: '',
    governorate: '',
    gender: '',
    city: '',
    insured: ''
  };

  onSubmit() {
    console.log('Form Data:', this.formData);
    // Here you can call a service to send the data to your back-end
  }
}
