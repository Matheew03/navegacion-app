import { createDrawerNavigator, DrawerContentComponentProps, DrawerContentScrollView } from '@react-navigation/drawer';
import { StackNavigator } from './StackNavigator';
import { SettingsScreen } from '../screens/SettingsScreen';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { stylesGlobal } from '../theme/AppTheme';

const Drawer = createDrawerNavigator();

export const DrawerPersonalizadoNavigator = () => {
    return (
        <Drawer.Navigator
            drawerContent={(props) => <MenuLateral {...props} />}>
            <Drawer.Screen name="StackNavigator" options={{ title: 'Home' }} component={StackNavigator} />
            <Drawer.Screen name="Settings" options={{ title: 'Configuraciones' }} component={SettingsScreen} />
        </Drawer.Navigator>
    );
}

//Componente Menu Lateral
const MenuLateral = ({ navigation }: DrawerContentComponentProps) => {

    return (
        <DrawerContentScrollView>
            <View style={stylesGlobal.containerAvatar}>
                <Image source={{
                    uri: 'https://static.vecteezy.com/system/resources/previews/005/005/788/non_2x/user-icon-in-trendy-flat-style-isolated-on-grey-background-user-symbol-for-your-web-site-design-logo-app-ui-illustration-eps10-free-vector.jpg',
                }}
                    style={stylesGlobal.avatar} />
            </View>
            <View style={stylesGlobal.containerMenu}>
                <TouchableOpacity style={stylesGlobal.menuButton}
                    onPress={() => navigation.navigate('StackNavigator')}>
                    <Text style={stylesGlobal.menuText}>Navegación</Text>
                </TouchableOpacity>
                <TouchableOpacity style={stylesGlobal.menuButton}
                    onPress={() => navigation.navigate('Settings')}>
                    <Text style={stylesGlobal.menuText}>Ajustes</Text>
                </TouchableOpacity>
            </View>
        </DrawerContentScrollView>
    )
}