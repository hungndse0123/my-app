import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { PROFILE } from './profile.data';

@Component({
  standalone: true,
  imports: [NgFor],
  template: `
    <h2>Experience</h2>
    <div *ngFor="let exp of profile.experiences">
      <h3>{{ exp.role }} - {{ exp.company }}</h3>
      <p>{{ exp.period }}</p>
      <small>{{ exp.tech.join(', ') }}</small>
    </div>
  `
})
export class ExperienceComponent {
  profile = PROFILE;
}