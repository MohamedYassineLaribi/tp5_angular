import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Etudiant } from '../model/etudiant.model';
import { EtudiantService } from '../services/etudiant';
import { ActivatedRoute,Router} from '@angular/router';
import { Departement } from '../model/departement';

@Component({
  standalone: true,
  selector: 'app-update-etudiant',
  imports: [CommonModule, FormsModule],
  templateUrl: './update-etudiant.html',
  styles: ``
})
export class UpdateEtudiant implements OnInit {
currentEtudiant=new Etudiant(); 
departements! : Departement[]; 
updatedDepId! : number;
constructor(private activatedRoute: ActivatedRoute, private etudiantService: EtudiantService, private router: Router) {}
  ngOnInit(): void {
    this.departements = this.etudiantService.listeDepartements();
    this.currentEtudiant = this.etudiantService.consulterEtudiant(this.activatedRoute.snapshot.params['id']);
    console.log(this.currentEtudiant);
    this.updatedDepId = this.currentEtudiant.departement ? this.currentEtudiant.departement.idDep : 0;
  }

  updateEtudiant(){
    if(this.currentEtudiant){
      this.currentEtudiant.departement = this.etudiantService.consulterDepartements(this.updatedDepId);
      this.etudiantService.updateEtudiant(this.currentEtudiant);
      // revenir à la liste
      this.router.navigate(['/etudiants']);
    }
  }



}
