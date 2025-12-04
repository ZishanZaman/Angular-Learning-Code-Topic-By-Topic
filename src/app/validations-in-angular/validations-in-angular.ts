import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-validations-in-angular",
  imports: [FormsModule, CommonModule],
  templateUrl: "./validations-in-angular.html",
  styleUrl: "./validations-in-angular.css",
})
export class ValidationsInAngular {
  save(formData: any) {
    console.log(formData.value);
  }
}
