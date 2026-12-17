import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';
export default function Accueil(){
    const nombreActivites=activites.length;
    const nombrecomplet=activites.filter((activite)=>activite.restantes===0).length;
    const totalrestants =activites.reduce((somme,activite)=>somme+activite.restantes,0);
    return(
<View style={styles.container}>
    <Text style={styles.titre}>CampusActivites</Text>
    <Text>Nombre d'activite :{nombreActivites}</Text>
    <Text>Activites completes :{nombrecomplet}</Text>
    <Text>Places restantes: {totalrestants}</Text>
    <Link href ='/activites' style={styles.Link}>Toutes les activites</Link>
    <Link 
    href={{
pathname:'/activites',
params:{
    categorie:'Atelier',
    disponibles:'1',
},
    }}style={styles.Link}>Ateliers disponibles</Link>
</View>);
}
const styles=StyleSheet.create({
    container: {flex:1, padding:20, justifyContent:'center', gap:20,backgroundColor:'#F5F7FA'},
      titre: {fontWeight:'bold',fontSize:30, textAlign:'center',color:'#1E40AF',marginBottom:15},
      Link:{color:'#2563EB',fontSize:18,fontWeight:'bold',backgroundColor:'#FFFFFF',padding:15,borderRadius:10, },});





































































    
