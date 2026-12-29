import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { BusinessData } from '../business-data';
import { BusinessProjectCard } from '../business-project-card/business-project-card';

@Component({
  selector: 'app-business-student-profile',
  imports: [RouterLink, BusinessProjectCard],
  templateUrl: './business-student-profile.html',
  host: { class: 'block' },
})
export class BusinessStudentProfile {
  data = inject(BusinessData);
  private route = inject(ActivatedRoute);

  id = toSignal(this.route.paramMap.pipe(map(p => Number(p.get('id')))), { initialValue: 0 });
  student = computed(() => this.data.studentById(this.id()));
  projects = computed(() => this.data.projectsOf(this.id()));
}