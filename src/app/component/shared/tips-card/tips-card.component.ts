import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tips-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tips-card.component.html',
  styleUrl: './tips-card.component.css'
})
export class TipsCardComponent {
  @Input() title = '';
  @Input() description = '';
  @Input() tips: string[] = [];
}
