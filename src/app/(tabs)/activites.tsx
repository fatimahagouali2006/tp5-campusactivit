import { Link, useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import CarteActivite from '../../components/CarteActivite';
import { activites } from '../../data/activites';

export default function Activites(){
    const{categorie,disponibles}=useLocalSearchParams<{
        categorie?:string;
        disponibles?:string;
    }>()
    let  activitrFilter=[...activites];
    if(disponibles=== '1'){
         activitrFilter = activitrFilter.filter((activite)=>activite.restantes>0);
    }
    return(
        <View style={styles.page}>
            <Text style={styles.titre}>Liste des activites</Text>
<FlatList
data ={activitrFilter}
keyExtractor= {(item)=>item.id}
renderItem={({item})=>(
    <CarteActivite item={item}/>
   )}/>
      <Link href="/activites/inconnu" style ={{color :'blue',fontSize:18,margin:20}}>Test ID inconnu </Link>

        </View>
       

    )
}
const styles= StyleSheet.create({
    page:{flex:1,padding :20,backgroundColor:'#F5F7FA'},
titre:{fontSize:20,fontWeight:'bold',marginBottom:20,color:'#1E293B'},
card:{padding:18,marginBottom:15,backgroundColor:'#FFFFFF',borderRadius:12,borderWidth:1,borderColor:'#E2E8F0'},
nom:{fontSize:18, fontWeight:'bold',marginBottom:10,color:'#1E40AF'},
});