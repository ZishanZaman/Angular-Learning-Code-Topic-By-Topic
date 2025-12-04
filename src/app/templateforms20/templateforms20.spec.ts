import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Templateforms20 } from './templateforms20';

describe('Templateforms20', () => {
  let component: Templateforms20;
  let fixture: ComponentFixture<Templateforms20>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Templateforms20]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Templateforms20);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
