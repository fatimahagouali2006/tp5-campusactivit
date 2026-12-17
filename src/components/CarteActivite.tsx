import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { Activite } from '../data/activites';

type Props ={
    item:Activite;
};

export default function CarteActivite({item}:Props){
    return(
        <View style={styles.card}>
            <Text style={styles.nom}>{item.titre}</Text>
            <Text >Capacite :{item.capacite}</Text>
            <Text> inscrit :{item.inscrits}</Text>
            <Text> Places restantes :{item.restantes}</Text>
            <Text style={styles.statut}> {item.restantes===0 ?'complet':'disponoble'}</Text>
            <Link href={{ pathname:'/activites/[id]',params:{id:item.id},}}> voir les details</Link>
        </View>
    )
} 
const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 12,
    borderRadius: 10,
  },
  nom: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  statut: {
    marginVertical: 8,
    fontWeight: 'bold',
  },
});