import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActiveReservationsComponent } from './active-reservations.component';

describe('ActiveReservationsComponent', () => {
  let component: ActiveReservationsComponent;
  let fixture: ComponentFixture<ActiveReservationsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActiveReservationsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ActiveReservationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
