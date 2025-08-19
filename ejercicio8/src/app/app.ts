import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Anuncios} from './anuncios/anuncios';
import { Menu} from './menu/menu';
import { Panel1} from './panel1/panel1';
import { Panel2} from './panel2/panel2';
import { Panel3} from './panel3/panel3';
import { Panel4} from './panel4/panel4';
import { Panel5} from './panel5/panel5';
import { Panel6} from './panel6/panel6';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Anuncios,Menu,Panel1, Panel2, Panel3,Panel4, Panel5,Panel6],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ejercicio8');
}
