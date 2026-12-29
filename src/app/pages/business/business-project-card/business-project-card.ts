import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BusinessData, Project } from '../business-data';

@Component({
  selector: 'app-business-project-card',
  imports: [RouterLink],
  templateUrl: './business-project-card.html',
  host: { class: 'block' },
})
export class BusinessProjectCard {
  data = inject(BusinessData);
  project = input.required<Project>();
  student = computed(() => this.data.studentById(this.project().studentId));
  hide(e: Event) { (e.target as HTMLImageElement).style.display = 'none'; }
}