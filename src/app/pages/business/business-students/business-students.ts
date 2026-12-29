import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BusinessData } from '../business-data';

@Component({
  selector: 'app-business-students',
  imports: [RouterLink],
  templateUrl: './business-students.html',
  host: { class: 'block' },
})
export class BusinessStudents {
  data = inject(BusinessData);

  query = signal('');
  skill = signal('');
  onlyAvailable = signal(false);

  skills = computed(() => [...new Set(this.data.students().flatMap(s => s.skills))].sort());

  filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.data.students().filter(s =>
      (!this.onlyAvailable() || s.available) &&
      (!this.skill() || s.skills.includes(this.skill())) &&
      `${s.name} ${s.headline} ${s.university} ${s.skills.join(' ')}`.toLowerCase().includes(q));
  });

  onSearch(e: Event) { this.query.set((e.target as HTMLInputElement).value); }
  onSkill(e: Event) { this.skill.set((e.target as HTMLSelectElement).value); }
}