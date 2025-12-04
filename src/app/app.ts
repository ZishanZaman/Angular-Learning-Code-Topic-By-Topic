import { Component, signal } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { NgClass1 } from "./ng-class1/ng-class1";
import { FridayNight } from "./friday-night/friday-night";
import { Textboxvalues } from "./textboxvalues/textboxvalues";
import { IncreamentC } from "./increament-c/increament-c";
import { DataBinding } from "./data-binding/data-binding";
import { StaturcalDirc } from "./staturcal-dirc/staturcal-dirc";
import { Parentchilddata } from "./parentchilddata/parentchilddata";
import { Child } from "./child/child";
import { Childtoparent } from "./childtoparent/childtoparent";
import { Pipesinangular } from "./pipesinangular/pipesinangular";
import { CurrencyPipe } from "./currencypipe/currencypipe";
import { CustomPipe } from "./pipes/custom-pipe";
import { Studentdata } from "./studentdata/studentdata";
import { StudentList } from "./student-list/student-list";
import { Templateforms20 } from "./templateforms20/templateforms20";
import { ValidationsInAngular } from "./validations-in-angular/validations-in-angular";
import { Radiodroplist } from "./radiodroplist/radiodroplist";
import { Reativeform20 } from "./reativeform20/reativeform20";
import { ChangeMe } from "./shared/change-me";
@Component({
  selector: "app-root",
  imports: [
    RouterOutlet,
    NgClass1,
    FridayNight,
    Textboxvalues,
    IncreamentC,
    DataBinding,
    StaturcalDirc,
    Parentchilddata,
    Child,
    Childtoparent,
    Pipesinangular,
    CurrencyPipe,
    CustomPipe,
    Studentdata,
    StudentList,
    Templateforms20,
    ValidationsInAngular,
    Radiodroplist,
    Reativeform20,
    ChangeMe,
  ],
  templateUrl: "./app.html",
  styleUrls: ["./app.css"],
})
export class App {
  public name = "Muhammad Zaman Khan Bal0ch";
  protected readonly title = signal("angular-by-zero");
  public msg = "";
}
