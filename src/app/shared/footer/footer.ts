import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
})
export class Footer {
  links = [
    { label: 'Home', path: '/' },
    { label: 'Services', path: '/services' },
    { label: 'Actuality', path: '/actuality' },
    { label: 'About', path: '/about' },
  ];
  socials = [
    { label: 'Facebook', url: 'https://www.facebook.com/' },
    { label: 'Instagram', url: 'https://www.instagram.com/' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/' },
    { label: 'X', url: 'https://x.com/' },
  ];
}