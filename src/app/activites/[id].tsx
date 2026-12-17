import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';
 
export default function DetailActivite(){
    const {id} = useLocalSearchParams<{id: string}>();

    const activite =activites.find((item)=>item.id===id);
    if(!activite){
        return(
            <View style ={styles.page}>
                <Text> Activite introuvable</Text>
            </View>
        );
    }
    return(
        <View style={styles.page}>
          <Text style={styles.title}> {activite.titre}</Text>

          <Text> Capacite : {activite.capacite}</Text>
          <Text> Inscret :{activite.inscrits}</Text>
          <Text> restantes :{activite.restantes}</Text>
          <Text> statut{activite.restantes===0?'complet' :'disponible'}</Text>
          <Text style={styles.retour} onPress={() => router.canGoBack()? router.back() : router.replace('/(tabs)/activites')}> Retour</Text>
                  </View>
    );
 }
 const styles = StyleSheet.create({
    page:{flex:1, padding:20,},
    title:{ fontSize:24,fontWeight:'bold'},
    retour :{color:'blue', fontSize:18,marginTop:25,},
 });