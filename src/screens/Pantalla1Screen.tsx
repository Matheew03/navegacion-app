import { StackScreenProps } from '@react-navigation/stack';
import React from 'react';
import { View, Text, Button, TouchableOpacity } from 'react-native';
import { stylesGlobal } from '../theme/AppTheme';
import { RootStackParams } from '../navigator/StackNavigator';

type Props = StackScreenProps<RootStackParams, 'Pantalla1'>;
interface Persona {
    id: number;
    nombre: string;
    edad: number;
}

export const Pantalla1Screen = ({ navigation }: Props) => {
    //console.log(props);
    //Crear objeto
    const persona: Persona = {
        id: 1,
        nombre: 'Mathew',
        edad: 22
    }
    const persona2: Persona = {
        id: 2,
        nombre: 'Ariel',
        edad: 22
    }

    return (
        <View style={stylesGlobal.container}>
            <Text style={stylesGlobal.title}>Pantalla1 Screen</Text>
            <Button title='Ir pantalla 2'
                onPress={() => navigation.navigate('Pantalla2')} />
            <Button title='Ir persona'
                onPress={() => navigation.navigate('Persona', persona)} />
            <TouchableOpacity
                onPress={() => navigation.navigate('Persona', persona2)}>
                <Text style={stylesGlobal.title}>Ariel</Text>
            </TouchableOpacity>
        </View>
    )
}

