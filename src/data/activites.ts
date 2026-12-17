export type Activite ={
    id:string;
    titre:string;
    capacite:number;
    inscrits:number;
    restantes:number;

};
export const activites:Activite[]=[
    {id:'a1',titre:'Atelier Expo',capacite:12, inscrits:9,restantes:3},
    {id:'a2',titre:'Initiation Git', capacite:18,inscrits:18,restantes:0},
    {id:'a3',titre:'Conference IA',capacite:60,inscrits: 45, restantes:15},
    {id:'a4',titre:'Visite laboratoire',capacite:15 ,inscrits: 12, restantes:3},
    {id:'a5',titre:'UX mobile',capacite:20 ,inscrits:11, restantes:9},
    {id: 'a6',titre:'Form stages',capacite:80,inscrits: 70, restantes:10},
]