import { Component, Input } from '@angular/core';
import { NgIf } from '@angular/common';
import type { CatalogItem } from '../../../data/firearms-catalog';

/**
 * Reusable product card for the weapon catalog.
 * Displays name, type, caliber, use, description and legal note.
 */
@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [NgIf],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.css',
})
export class ProductCardComponent {
  @Input() item!: CatalogItem;
}
