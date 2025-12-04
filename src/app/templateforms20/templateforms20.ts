import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";
import { Student } from "../student";

@Component({
  standalone: true,
  selector: "app-templateforms20",
  imports: [FormsModule, CommonModule],
  templateUrl: "./templateforms20.html",
  styleUrls: ["./templateforms20.css"],
})
export class Templateforms20 {
  std = new Student("", 0, "");
  save(formData: any) {
    // console.log(formData.value);
    // const std = new Student(formData.name, formData.age, formData.email);
    // console.log(std);
    console.log(this.std);
  }
}
