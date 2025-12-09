import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
 bgColor = 'wheat';
 fontSize = '40';
 HeadingSizeBig ='40px';
 HeadingSizeSmall='20px';

 zoom=false;


 updateHeadingSize() {
    this.zoom = !this.zoom;
 } 
}
