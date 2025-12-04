import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Radiodroplist } from './radiodroplist';

describe('Radiodroplist', () => {
  let component: Radiodroplist;
  let fixture: ComponentFixture<Radiodroplist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Radiodroplist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Radiodroplist);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
