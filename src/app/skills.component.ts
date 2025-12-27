import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { PROFILE } from './profile.data';

@Component({
  standalone: true,
  imports: [NgFor],
  template: `
    <h2>Skills</h2>
    <span *ngFor="let skill of profile.skills">{{ skill }}</span>
  `
})
export class SkillsComponent {
  profile = PROFILE;
}