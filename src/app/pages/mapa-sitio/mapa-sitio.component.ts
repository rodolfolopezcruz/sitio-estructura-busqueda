import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { trigger, transition, style, animate, query, stagger } from '@angular/animations';

import { HeroSectionComponent } from '../../component/shared/hero-section/hero-section.component';
import { SectionHeaderComponent } from '../../component/shared/section-header/section-header.component';
import { InfoCardComponent } from '../../component/shared/info-card/info-card.component';
import { SitemapLinkCardComponent } from '../../component/shared/sitemap-link-card/sitemap-link-card.component';

import {
  MAPA_SITIO_HERO,
  MAPA_SITIO_INTRO,
  SITEMAP_SECTIONS,
  MAPA_SITIO_INFO_CARDS
} from '../../data/mapa-sitio-content';

@Component({
  selector: 'app-mapa-sitio',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    HeroSectionComponent,
    SectionHeaderComponent,
    InfoCardComponent,
    SitemapLinkCardComponent
  ],
  templateUrl: './mapa-sitio.component.html',
  styleUrl: './mapa-sitio.component.css',
  animations: [
    trigger('pageEnter', [
      transition(':enter', [
        query('.mapa-intro', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          animate('450ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
        ], { optional: true }),
        query('.mapa-section', [
          style({ opacity: 0, transform: 'translateY(24px)' }),
          stagger(100, [
            animate('500ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true }),
        query('.mapa-link-item', [
          style({ opacity: 0, transform: 'translateX(-16px)' }),
          stagger(60, [
            animate('400ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
          ])
        ], { optional: true }),
        query('.mapa-info-item', [
          style({ opacity: 0, transform: 'translateY(16px)' }),
          stagger(80, [
            animate('420ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class MapaSitioComponent {
  hero = MAPA_SITIO_HERO;
  intro = MAPA_SITIO_INTRO;
  sections = SITEMAP_SECTIONS;
  infoCards = MAPA_SITIO_INFO_CARDS;
}
