import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-elemento-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './elemento-card.component.html',
  styleUrl: './elemento-card.component.css'
})
export class ElementoCardComponent {
  @Input() tag = '';
  @Input() title = '';
  @Input() description = '';
  @Input() icon: 'header' | 'footer' | 'main' | 'nav' | 'aside' | 'article' | 'section' = 'main';
  @Input() accent: 'primary' | 'secondary' | 'danger' = 'primary';
  @Input() aplicacionArmeria: string[] = [];
}
