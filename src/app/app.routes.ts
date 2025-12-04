import { Routes } from "@angular/router";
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
import { CurrencyPipe } from "@angular/common";
import { StudentList } from "./student-list/student-list";
import { Templateforms20 } from "./templateforms20/templateforms20";
import { ValidationsInAngular } from "./validations-in-angular/validations-in-angular";
import { Radiodroplist } from "./radiodroplist/radiodroplist";
import { Reativeform20 } from "./reativeform20/reativeform20";
import { ChangeMe } from "./shared/change-me";
import { App } from "./app";
export const routes: Routes = [
  { path: "appcomponent", component: App },
  { path: "change-me", component: ChangeMe },
  { path: "reativeform20", component: Reativeform20 },
  { path: "radiodroplist", component: Radiodroplist },
  { path: "validationinangular", component: ValidationsInAngular },
  { path: "templateform20", component: Templateforms20 },
  { path: "studentlist", component: StudentList },
  { path: "currencypipe", component: CurrencyPipe },
  { path: "pipesinangular", component: Pipesinangular },
  { path: "childtoparent", component: Childtoparent },
  { path: "child", component: Child },
  { path: "parentchilddata", component: Parentchilddata },
  { path: "staturcaldirc", component: StaturcalDirc },
  { path: "databinding", component: DataBinding },
  { path: "increamentc", component: IncreamentC },
  { path: "textboxvalues", component: Textboxvalues },
  {
    path: "friday-night",
    component: FridayNight,
  },
  { path: "NgClass1", component: NgClass1 },
];
