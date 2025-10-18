import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DividenComponent } from './dividen.component';

describe('DividenComponent', () => {
  let component: DividenComponent;
  let fixture: ComponentFixture<DividenComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DividenComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DividenComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
