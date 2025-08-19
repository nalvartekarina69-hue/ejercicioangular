import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Panel2 } from './panel2';

describe('Panel2', () => {
  let component: Panel2;
  let fixture: ComponentFixture<Panel2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Panel2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Panel2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
