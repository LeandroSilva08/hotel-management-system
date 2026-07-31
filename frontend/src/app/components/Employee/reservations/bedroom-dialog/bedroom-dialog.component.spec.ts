import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BedroomDialogComponent } from './bedroom-dialog.component';

describe('BedroomDialogComponent', () => {
  let component: BedroomDialogComponent;
  let fixture: ComponentFixture<BedroomDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BedroomDialogComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(BedroomDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
