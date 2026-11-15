import { Component, signal} from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend');
  profileData: any = {};
  
  onProfileChanged(data: any) {//donnees du profile du emit()
    this.profileData = data;
  }
  skillsData: string[] = [];
  onSkillsChanged(data: string[]) {
    this.skillsData = data;
  }

}
 