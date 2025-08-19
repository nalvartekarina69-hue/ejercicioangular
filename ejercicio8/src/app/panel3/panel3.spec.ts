import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Panel3 } from './panel3';

describe('Panel3', () => {
  let component: Panel3;
  let fixture: ComponentFixture<Panel3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Panel3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Panel3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
