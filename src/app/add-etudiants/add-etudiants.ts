import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Etudiant } from '../model/etudiant.model';
import { EtudiantService } from '../services/etudiant';
import { Router } from '@angular/router';
import { Departement } from '../model/departement';

@Component({
  selector: 'app-add-etudiants',
  imports: [FormsModule],
  templateUrl: './add-etudiants.html',
  styleUrl: './add-etudiants.css'
})
export class AddEtudiants {
  newEtudiant = new Etudiant();
  constructor(private etudiantService: EtudiantService, private router: Router) { }
  departements!:Departement[];
  newIdDep!:number;
  newDepartement!:Departement;
  ngOnInit(): void {
    this.departements = this.etudiantService.listeDepartements();
  }
  addEtudiant(){
    // Si pas d'id fourni, générer un id simple (max existing id + 1)
    this.newDepartement = this.etudiantService.consulterDepartements(this.newIdDep);
    this.newEtudiant.departement = this.newDepartement;
    if(!this.newEtudiant.idEtudiant){
      const list = this.etudiantService.listeEtudiants();
      const maxId = list.length ? Math.max(...list.map(e => e.idEtudiant || 0)) : 0;
      this.newEtudiant.idEtudiant = maxId + 1;
    }
    this.etudiantService.ajouterEtudiant(this.newEtudiant);
    // revenir à la liste des étudiants après ajout
    this.router.navigate(['/etudiants']);
 }


}
