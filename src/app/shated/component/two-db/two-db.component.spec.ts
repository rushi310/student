import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TwoDbComponent } from './two-db.component';

describe('TwoDbComponent', () => {
  let component: TwoDbComponent;
  let fixture: ComponentFixture<TwoDbComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TwoDbComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TwoDbComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
