import { createDrawerNavigator } from '@react-navigation/drawer';
import { Feather, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import { BioPage } from '../telas/bio';
import { MatPage } from '../telas/mat';
import { QuiPage } from '../telas/qui';
import { RedPage } from '../telas/red';
const Drawer = createDrawerNavigator();

export default function DrawerRoutes() { 
    return (

        <Drawer.Navigator>
            <Drawer.Screen 
                name='Biologia'
                component={BioPage}
                options={{
                    drawerLabel: 'Biologia'
                }}
            />

            <Drawer.Screen 
                name='Matemática'
                component={MatPage}
                options={{
                    drawerLabel: 'Matemática'
                }}
            />
            <Drawer.Screen 
                name='Química'
                component={QuiPage}
                options={{
                    drawerLabel: 'Química'
                }}
            />
            <Drawer.Screen 
                name='Redes'
                component={RedPage}
                options={{
                    drawerLabel: 'Redes'
                }}
            />
        </Drawer.Navigator>
    )
}