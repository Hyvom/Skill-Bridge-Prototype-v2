import { Component, computed, inject, signal } from '@angular/core';
import { AdminData } from '../admin-data';

type ProjectFilter = 'All' | 'Published' | 'Under review' | 'Hidden';

@Component({
  selector: 'app-admin-projects',
  imports: [],
  templateUrl: './admin-projects.html',
  host: { class: 'block' },
})
export class AdminProjects {
  data = inject(AdminData);
  tabs: ProjectFilter[] = ['All', 'Published', 'Under review', 'Hidden'];
  filter = signal<ProjectFilter>('All');

  filtered = computed(() => this.data.projects().filter(p => this.filter() === 'All' || p.status === this.filter()));
  count(t: ProjectFilter) { return t === 'All' ? this.data.projects().length : this.data.projects().filter(p => p.status === t).length; }
}