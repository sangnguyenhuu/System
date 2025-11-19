import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QcInputComponent } from './qc-input.component';

describe('QcInputComponent', () => {
  let component: QcInputComponent;
  let fixture: ComponentFixture<QcInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QcInputComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QcInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
