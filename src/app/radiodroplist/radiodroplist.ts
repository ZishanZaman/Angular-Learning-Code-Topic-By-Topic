import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";

@Component({
  standalone: true,
  selector: "app-radiodroplist",
  imports: [FormsModule, CommonModule],
  templateUrl: "./radiodroplist.html",
  styleUrl: "./radiodroplist.css",
})
export class Radiodroplist {
  public checkMe: any;
  // this.checkMe.selecte = "";
  save() {
    this.checkMe;
  }
}
