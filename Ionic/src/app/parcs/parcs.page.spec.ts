import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ParcsPage } from './parcs.page';

describe('ParcsPage', () => {
  let component: ParcsPage;
  let fixture: ComponentFixture<ParcsPage>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(ParcsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});