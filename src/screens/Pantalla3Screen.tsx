import React from 'react';
import { View, Text, Button } from 'react-native';
import { stylesGlobal } from '../theme/AppTheme';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParams } from '../navigator/StackNavigator';

type Props = StackScreenProps<RootStackParams, 'Pantalla3'>;

export const Pantalla3Screen = ({ navigation }: Props) => {
    return (
        <View style={stylesGlobal.container}>
            <Text style={stylesGlobal.title}>Pantalla3 Screen</Text>
            <Button title='Regresar'
                onPress={() => navigation.goBack()} />
            <Button title='Ir home'
                onPress={() => navigation.popToTop()} />
        </View>
    )
}

