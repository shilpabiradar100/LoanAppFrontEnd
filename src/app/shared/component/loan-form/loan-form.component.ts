import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CustomValidators } from '../../validators/custom-validators';

@Component({
  selector: 'app-loan-form',
  templateUrl: './loan-form.component.html',
  styleUrls: ['./loan-form.component.scss']
})
export class LoanFormComponent implements OnInit {
personalDetailsForm !: FormGroup;
documentUploadForm !: FormGroup;


  constructor(private fb : FormBuilder) { 
    this.personalDetailsForm = this.fb.group({
      name : [null, [Validators.required]],
       email : [null, [Validators.required]],
       phone : [null, [Validators.required, CustomValidators.phoneNumberValidator()]],
       dob : [null, [Validators.required,CustomValidators.dateOfBirthValidator()]],
      gender : [null, [Validators.required]],
      maritalStatus: ['', [Validators.required]],
    })

    //document form
    this.documentUploadForm = this.fb.group({
      pan: [null, [Validators.required]],
      adhar : [null, [Validators.required]]
    })
  }

  ngOnInit(): void {
  }


  onSubmit(){
    console.log(this.personalDetailsForm);
  }

}
