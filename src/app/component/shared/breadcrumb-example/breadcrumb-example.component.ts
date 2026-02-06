import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface BreadcrumbExampleItem {
  label: string;
  url: string | null;
}

@Component({
  selector: 'app-breadcrumb-example',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './breadcrumb-example.component.html',
  styleUrl: './breadcrumb-example.component.css'
})
export class BreadcrumbExampleComponent {
  @Input() items: BreadcrumbExampleItem[] = [];
}
