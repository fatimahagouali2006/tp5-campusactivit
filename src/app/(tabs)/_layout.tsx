import { Tabs } from 'expo-router';
export default function TabsLayout(){
    return(
        <Tabs>
            <Tabs.Screen
            name='index'
            options ={{title:'Accueil'}}
            />
            <Tabs.Screen
            name="activites"
            options={{title:'Activites'}}
            />
            <Tabs.Screen
            name="infos"
            options={{title:'Infos'}}/>
            </Tabs>
    );
}