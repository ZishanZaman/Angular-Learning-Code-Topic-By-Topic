import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validator,
  Validators,
  FormArray,
} from "@angular/forms";

@Component({
  selector: "app-reativeform20",
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: "./reativeform20.html",
  styleUrl: "./reativeform20.css",
})
export class Reativeform20 {
  hobbiesArray: string[] = [
    "Reading",
    "Traveling",
    "Gaming",
    "Cooking",
    "Sports",
  ];

  signupForm = new FormGroup({
    name: new FormControl("", [
      Validators.required,
      Validators.minLength(3),
      Validators.maxLength(10),
    ]),
    age: new FormControl("", [Validators.required, Validators.min(18)]),
    email: new FormControl("", [Validators.required, Validators.email]),
    gender: new FormControl("", [Validators.required]),
    country: new FormControl("", [Validators.required]),
    accept: new FormControl(false, [Validators.requiredTrue]),
    hobbies: new FormArray([], [Validators.required]),
  });

  onChange(e: any) {
    const checked = e.target.checked;
    const checkedValue = e.target.value;

    console.log(checked, checkedValue);
    const checkedArray = this.signupForm.get("hobbies") as FormArray;
    if (checked) {
      checkedArray.push(new FormControl(checkedValue));
    } else {
      let i: number = 0;
      checkedArray.controls.forEach((item: any) => {
        if (item.value == checkedValue) {
          checkedArray.removeAt(i);
        }
        i++;
      });
    }
  }

  get f() {
    return this.signupForm.controls;
  }
  handleSubmit() {
    console.log(this.signupForm.value);
  }
}
