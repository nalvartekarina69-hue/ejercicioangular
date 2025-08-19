import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Panel6 } from './panel6';

describe('Panel6', () => {
  let component: Panel6;
  let fixture: ComponentFixture<Panel6>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Panel6]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Panel6);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
