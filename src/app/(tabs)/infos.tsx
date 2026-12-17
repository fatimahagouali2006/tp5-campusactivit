import { StyleSheet, Text, View } from 'react-native';

export default function Infos(){
    return(
        <View style={styles.page}>
            <Text style={styles.title}> Informations </Text>
            <Text style={styles.text}>  Établissement : FSA</Text>
            <Text style={styles.text}>Les donnees de cette application sont locales</Text>
        </View>
    );
}
const styles= StyleSheet.create({
    page:{flex:1, padding:25,justifyContent:'center',gap:20,backgroundColor:'#F5F7FA'},
    title:{fontSize:28,fontWeight:'bold',textAlign:'center',color:'#1E40A',marginBottom:15},
    text:{fontSize:18,color:'#334155',backgroundColor:'#FFFFFF',padding:15,borderRadius:10,},
});