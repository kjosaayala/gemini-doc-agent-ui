import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DocGenerator } from './doc-generator';

describe('DocGenerator', () => {
  let component: DocGenerator;
  let fixture: ComponentFixture<DocGenerator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DocGenerator],
    }).compileComponents();

    fixture = TestBed.createComponent(DocGenerator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
