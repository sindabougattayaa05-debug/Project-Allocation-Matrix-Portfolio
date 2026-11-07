import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-skills',
  styleUrl: './skills.css',
  templateUrl: './skills.html',
})
export class Skills {

  @Output() skillsChanged = new EventEmitter<string[]>();

  skills: string[] = [];

  addSkill(input: HTMLInputElement) {

    let skill = input.value.trim();

    if (skill !== "" && !this.skills.includes(skill)) {
      this.skills.push(skill);
      this.skillsChanged.emit(this.skills);
    }

    input.value = "";
  }

  removeSkill(index: number) {
    this.skills.splice(index, 1);
    this.skillsChanged.emit(this.skills);
  }

}