import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Reativeform20 } from './reativeform20';

describe('Reativeform20', () => {
  let component: Reativeform20;
  let fixture: ComponentFixture<Reativeform20>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reativeform20]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Reativeform20);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
