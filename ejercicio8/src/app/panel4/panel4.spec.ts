import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Panel4 } from './panel4';

describe('Panel4', () => {
  let component: Panel4;
  let fixture: ComponentFixture<Panel4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Panel4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Panel4);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
