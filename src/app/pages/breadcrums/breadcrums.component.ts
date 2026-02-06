import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

import { HeroSectionComponent } from '../../component/shared/hero-section/hero-section.component';
import { InfoCardComponent } from '../../component/shared/info-card/info-card.component';
import { TipsCardComponent } from '../../component/shared/tips-card/tips-card.component';
import { StatsSectionComponent } from '../../component/shared/stats-section/stats-section.component';
import { BreadcrumbExampleComponent } from '../../component/shared/breadcrumb-example/breadcrumb-example.component';

import {
  BREADCRUMBS_HERO,
  BREADCRUMBS_INTRO,
  BREADCRUMBS_CARDS,
  BREADCRUMBS_TIPS,
  BREADCRUMBS_STATS,
  BREADCRUMB_EXAMPLE_ITEMS
} from '../../data/breadcrumbs-content';

@Component({
  selector: 'app-breadcrums',
  standalone: true,
  imports: [
    CommonModule,
    HeroSectionComponent,
    InfoCardComponent,
    TipsCardComponent,
    StatsSectionComponent,
    BreadcrumbExampleComponent
  ],
  templateUrl: './breadcrums.component.html',
  styleUrl: './breadcrums.component.css',
  animations: [
    trigger('pageEnter', [
      transition(':enter', [
        query('.animate-block', [
          style({ opacity: 0, transform: 'translateY(24px)' }),
          stagger(100, [
            animate('450ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ]),
    trigger('titleSlide', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-16px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ])
  ]
})
export class BreadcrumsComponent {
  hero = BREADCRUMBS_HERO;
  intro = BREADCRUMBS_INTRO;
  cards = BREADCRUMBS_CARDS;
  tips = BREADCRUMBS_TIPS;
  stats = BREADCRUMBS_STATS;
  exampleItems = BREADCRUMB_EXAMPLE_ITEMS;
}
