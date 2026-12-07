
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../shared/reveal/reveal';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RouterLink, Reveal],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  showAll = false;

  projects = [
    {
      name: 'MediCareConnect',
      category: 'Medical & Health',
      description: 'Innovative healthcare and web development platform.',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900',
    },
    {
      name: 'GreenBite',
      category: 'FoodTech',
      description: 'A sustainable food discovery and delivery experience.',
      image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=900',
    },
    {
      name: 'Learnify',
      category: 'Education',
      description: 'A digital learning platform designed for students.',
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=900',
    },
    {
      name: 'UrbanNest',
      category: 'Interior & Real Estate',
      description: 'A modern digital experience for interior design.',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900',
    },
    {
      name: 'SkillConnect',
      category: 'Professional Network',
      description: 'A platform connecting talents with opportunities.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900',
    },
    {
      name: 'CreativeSpace',
      category: 'Design & Creativity',
      description: 'A collaborative space for creative projects.',
      image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=900',
    },
  ];

  get visibleProjects() {
    return this.showAll ? this.projects : this.projects.slice(0, 4);
  }

  loadMore() {
    this.showAll = !this.showAll;
  }
}
