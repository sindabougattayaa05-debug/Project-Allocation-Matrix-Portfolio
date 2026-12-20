import { Component , Input} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-portfolio',
  styleUrl: './portfolio.css',
  templateUrl: './portfolio.html',
})
export class Portfolio {
  @Input() profileData: any = {};

   @Input() skillsData: string[] = [];
}
