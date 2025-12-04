import { Directive, ElementRef, Input, OnInit } from "@angular/core";

@Directive({
  selector: "[appChangeMe]",
})
export class ChangeMe {
  @Input() myColor = "";
  @Input() myBgColor = "";

  constructor(private el: ElementRef) {}
  ngOnInit() {
    this.el.nativeElement.style.color = this.myColor || "purple";
    this.el.nativeElement.style.backgroundColor = this.myBgColor || "yellow";
    this.el.nativeElement.style.fontSize = "24px";
    this.el.nativeElement.style.fontWeight = "bold";
  }
}
