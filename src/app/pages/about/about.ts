
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Reveal } from '../../shared/reveal/reveal';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RouterLink, Reveal],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  stats = [
    { number: '100+', label: 'Students & talents' },
    { number: '12+', label: 'Projects completed' },
    { number: '2', label: 'Connected communities' },
  ];

  awards = [
    { year: '2024', name: 'INJAZ Tunisia', category: 'Innovation' },
    { year: '2025', name: 'Student Excellence', category: 'Recognition' },
    { year: '2025', name: 'Digital Collaboration', category: 'Achievement' },
    { year: '2026', name: 'SkillBridge', category: 'Community impact' },
  ];

  team = [
    {
      name: 'Ameni Ouji',
      role: 'Co-Founder',
      image: '/images/team/ameni.jpg'
    },
    {
      name: 'Yesmine Toukabri',
      role: 'Co-Founder',
      image: '/images/team/yesmine.jpg'
    },
    {
      name: 'Mariem Boubid',
      role: 'Co-Founder',
      image: '/images/team/mariem.jpg'
    },
    {
      name: 'Hythem Rahmouni',
      role: 'Co-Founder',
      image: '/images/team/1.jpg'
    }
  ];
}
