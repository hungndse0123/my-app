import { Component } from '@angular/core';
import { PROFILE } from './profile.data';
@Component({
  standalone: true,
  template: `
    <section class="hero">
      <h1>{{ profile.name }}</h1>
      <h2>{{ profile.title }}</h2>
      <p>{{ profile.summary }}</p>
    </section>
  `,
})
export class HomeComponent {
  profile = PROFILE;
}