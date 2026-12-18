import { Component } from '@angular/core';
import { HomeComponent } from './home/home';
import { Sobre } from './sobre/sobre';
import { ProjetosComponent } from './projetos/projetos';
import { Contato } from './contato/contato';

@Component({
  imports: [HomeComponent, Sobre, ProjetosComponent, Contato],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
