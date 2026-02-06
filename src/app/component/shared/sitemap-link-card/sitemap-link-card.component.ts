import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export type SitemapIcon = 'home' | 'menu' | 'layers' | 'map' | 'compass' | 'search' | 'alert';

@Component({
  selector: 'app-sitemap-link-card',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './sitemap-link-card.component.html',
  styleUrl: './sitemap-link-card.component.css'
})
export class SitemapLinkCardComponent {
  @Input() title = '';
  @Input() description = '';
  @Input() path = '/';
  @Input() icon: SitemapIcon = 'map';
  @Input() accent: 'gold' | 'steel' = 'gold';
}
