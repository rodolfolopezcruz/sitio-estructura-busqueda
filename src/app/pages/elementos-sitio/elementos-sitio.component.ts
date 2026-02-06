import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

import { HeroSectionComponent } from '../../component/shared/hero-section/hero-section.component';
import { SectionHeaderComponent } from '../../component/shared/section-header/section-header.component';
import { ElementoCardComponent } from '../../component/shared/elemento-card/elemento-card.component';
import { TipsCardComponent } from '../../component/shared/tips-card/tips-card.component';
import { StatsSectionComponent } from '../../component/shared/stats-section/stats-section.component';

import {
  ELEMENTOS_HERO,
  ELEMENTOS_SITIO,
  ELEMENTOS_TIPS,
  ELEMENTOS_STATS
} from '../../data/elementos-content';

@Component({
  selector: 'app-elementos-sitio',
  standalone: true,
  imports: [
    CommonModule,
    HeroSectionComponent,
    SectionHeaderComponent,
    ElementoCardComponent,
    TipsCardComponent,
    StatsSectionComponent
  ],
  templateUrl: './elementos-sitio.component.html',
  styleUrl: './elementos-sitio.component.css',
  animations: [
    trigger('pageEnter', [
      transition(':enter', [
        query('.animate-block', [
          style({ opacity: 0, transform: 'translateY(25px)' }),
          stagger(70, [
            animate('480ms cubic-bezier(0.34, 1.56, 0.64, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class ElementosSitioComponent {
  hero = ELEMENTOS_HERO;
  secciones = ELEMENTOS_SITIO;
  tips = ELEMENTOS_TIPS;
  stats = ELEMENTOS_STATS;
}
