import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormReactivos } from './form-reactivos';

describe('FormReactivos', () => {
  let component: FormReactivos;
  let fixture: ComponentFixture<FormReactivos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormReactivos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormReactivos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
