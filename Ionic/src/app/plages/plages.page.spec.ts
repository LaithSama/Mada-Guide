import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlagesPage } from './plages.page';

describe('PlagesPage', () => {
  let component: PlagesPage;
  let fixture: ComponentFixture<PlagesPage>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(PlagesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
