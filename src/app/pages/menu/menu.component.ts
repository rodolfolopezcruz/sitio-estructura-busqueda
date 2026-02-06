import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

import { HeroSectionComponent } from '../../component/shared/hero-section/hero-section.component';
import { MenuItemCardComponent } from '../../component/shared/menu-item-card/menu-item-card.component';
import { SectionHeaderComponent } from '../../component/shared/section-header/section-header.component';
import { TipsCardComponent } from '../../component/shared/tips-card/tips-card.component';
import { StatsSectionComponent } from '../../component/shared/stats-section/stats-section.component';

import {
  MENU_HERO,
  MENU_ITEMS,
  MENU_SECTIONS,
  MENU_STATS
} from '../../data/menu-content';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [
    CommonModule,
    HeroSectionComponent,
    MenuItemCardComponent,
    SectionHeaderComponent,
    TipsCardComponent,
    StatsSectionComponent
  ],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.css',
  animations: [
    trigger('pageAnimations', [
      transition(':enter', [
        query('.animate-item', [
          style({ opacity: 0, transform: 'translateY(30px)' }),
          stagger(100, [
            animate('450ms cubic-bezier(0.34, 1.56, 0.64, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ]),
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(25px)' }),
        animate('500ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ])
  ]
})
export class MenuComponent {
  hero = MENU_HERO;
  menuItems = MENU_ITEMS;
  sections = MENU_SECTIONS;
  stats = MENU_STATS.map(s => ({
    value: s.value,
    label: s.label,
    suffix: s.suffix ?? ''
  }));
}
