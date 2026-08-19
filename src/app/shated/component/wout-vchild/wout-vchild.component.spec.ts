import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WoutVchildComponent } from './wout-vchild.component';

describe('WoutVchildComponent', () => {
  let component: WoutVchildComponent;
  let fixture: ComponentFixture<WoutVchildComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WoutVchildComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WoutVchildComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
