import { Component, EventEmitter, Output , Input} from '@angular/core';

@Component({
  imports: [],
  selector: 'app-profile',
  styleUrl: './profile.css',
  templateUrl: './profile.html',
})
export class Profile {
  @Input() profileData: any = {};
  firstname: string = "";
  lastname: string = "";
  username: string = "";
  bio: string = "";
  @Output() profileChanged = new EventEmitter<any>();
  saveProfile(event: Event, firstname: string, lastname: string, username: string, bio: string) {

    event.preventDefault();// stop action auto X reload

    const namePattern = /^[\p{L}\p{M} '-]+$/u;

    if (!namePattern.test(firstname) || !namePattern.test(lastname)) {
        alert("First Name and Last Name must contain letters only!");
        return;
    }
    
    this.firstname = firstname;
    this.lastname = lastname;
    this.username = username;
    this.bio = bio;
    this.profileChanged.emit({
      firstname: this.firstname,
      lastname: this.lastname,
      username: this.username,
      bio: this.bio
    });
    console.log("Profile saved successfully!");
    console.log(this.firstname, this.lastname, this.username, this.bio);

    alert("Profile saved successfully!");
  }
}
