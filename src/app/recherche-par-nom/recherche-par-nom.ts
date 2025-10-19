import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Etudiant } from '../model/etudiant.model';
import { EtudiantService } from '../services/etudiant';
import { SearchFilterPipe } from "../search-filter-pipe";

@Component({
  selector: 'app-recherche-par-nom',
  imports: [CommonModule, FormsModule, SearchFilterPipe],
  templateUrl: './recherche-par-nom.html',
  styles: ``
})
export class RechercheParNom implements OnInit  {
 allEtudiants:Etudiant[]=[];
 searchTerm:string="";
etudiants: Etudiant[]=[];
 constructor(private etudiantService: EtudiantService) {}
 ngOnInit(): void {
     this.allEtudiants=this.etudiantService.listeEtudiants();
     this.etudiants=[...this.allEtudiants]; 
     console.log(this.allEtudiants);
     ;
}; 

 onKeyUp(filterText:string):void{
  this.etudiants=this.allEtudiants.filter(item =>
    item.nomEtudiant?.toLowerCase().includes(filterText));
 }

}






