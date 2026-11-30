import { Component } from '@angular/core';

@Component({
  selector: 'app-conference-list',
  imports: [],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {

  searchTerm: string = '';
  conferences: any;

  placesRestantes(conf: any): number {
    return conf.maxParticipants - conf.nbParticipants;
  }

  inscrire(conf: any): void {
    if (this.placesRestantes(conf) > 0) {
      conf.nbParticipants++;
      alert('Inscription réussie à la conférence : ' + conf.title);
    } else {
      alert('Désolé, cette conférence est complète !');
    }
  }
  get filteredConferences(): any[] {
  if (!this.conferences) return [];

  return this.conferences.filter((conf: any) =>
    conf.title.toLowerCase().includes(this.searchTerm.toLowerCase())
  );
}
}
