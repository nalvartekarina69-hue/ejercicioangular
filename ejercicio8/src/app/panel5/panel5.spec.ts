import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Panel5 } from './panel5';

describe('Panel5', () => {
  let component: Panel5;
  let fixture: ComponentFixture<Panel5>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Panel5]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Panel5);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
