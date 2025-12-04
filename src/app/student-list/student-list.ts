import { Component, Inject, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Firstservice } from "../services/firstservice";
import { ApiService } from "../services/apiservice";

@Component({
  imports: [CommonModule],
  standalone: true,
  selector: "app-student-list",
  templateUrl: "./student-list.html",
  styleUrls: ["./student-list.css"],
  providers: [Firstservice],
})
export class StudentList {
  // posts: any[] = [];
  // /**
  //  *
  //  */
  // private apiservice = inject(ApiService);
  // ngOnInit() {
  //   this.loadPost();
  // }
  // loadPost() {
  //   this.apiservice.getPost().subscribe({
  //     next: (res: any) => {
  //       this.posts = res;
  //       console.log("Post Loaded", res);
  //     },
  //     error: (err) => console.error("error Loading Post", err),
  //   });
  // }
}
