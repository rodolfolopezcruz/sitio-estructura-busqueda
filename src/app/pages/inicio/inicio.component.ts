import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

import { InfoCardComponent } from '../../component/shared/info-card/info-card.component';
import { HeroSectionComponent } from '../../component/shared/hero-section/hero-section.component';
import { StatsSectionComponent } from '../../component/shared/stats-section/stats-section.component';

import {
  HERO_CONTENT,
  INFO_CARDS,
  STATS_DATA,
  CATEGORIES
} from '../../data/inicio-content';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, InfoCardComponent, HeroSectionComponent, StatsSectionComponent],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css',
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        query('.animate-item', [
          style({ opacity: 0, transform: 'translateY(30px)' }),
          stagger(120, [
            animate('500ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ]),
    trigger('slideIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-20px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ])
  ]
})
export class InicioComponent {
  hero = HERO_CONTENT;
  infoCards = INFO_CARDS;
  stats = STATS_DATA;
  categories = CATEGORIES;
}
