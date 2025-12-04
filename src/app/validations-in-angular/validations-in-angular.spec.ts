import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidationsInAngular } from './validations-in-angular';

describe('ValidationsInAngular', () => {
  let component: ValidationsInAngular;
  let fixture: ComponentFixture<ValidationsInAngular>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidationsInAngular]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValidationsInAngular);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
