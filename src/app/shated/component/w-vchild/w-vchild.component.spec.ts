import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WVchildComponent } from './w-vchild.component';

describe('WVchildComponent', () => {
  let component: WVchildComponent;
  let fixture: ComponentFixture<WVchildComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ WVchildComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WVchildComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
