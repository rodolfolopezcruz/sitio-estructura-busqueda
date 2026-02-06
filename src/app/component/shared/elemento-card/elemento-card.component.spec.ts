import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ElementoCardComponent } from './elemento-card.component';

describe('ElementoCardComponent', () => {
  let component: ElementoCardComponent;
  let fixture: ComponentFixture<ElementoCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ElementoCardComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(ElementoCardComponent);
    component = fixture.componentInstance;
    component.title = 'Test';
    component.description = 'Test description';
    component.tag = '<test>';
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
