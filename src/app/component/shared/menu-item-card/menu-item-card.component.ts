import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-menu-item-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './menu-item-card.component.html',
  styleUrl: './menu-item-card.component.css'
})
export class MenuItemCardComponent {
  @Input() title = '';
  @Input() description = '';
  @Input() path = '/';
  @Input() icon: 'home' | 'list' | 'grid' | 'map' | 'compass' = 'list';
  @Input() accent: 'gold' | 'steel' | 'danger' = 'gold';
  @Input() features: string[] = [];
}
