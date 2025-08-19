import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Panel1 } from './panel1';

describe('Panel1', () => {
  let component: Panel1;
  let fixture: ComponentFixture<Panel1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Panel1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Panel1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
