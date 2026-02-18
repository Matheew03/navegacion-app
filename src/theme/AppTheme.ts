//Estilos globales

import { StyleSheet } from "react-native";

export const stylesGlobal = StyleSheet.create({
    container: {
        marginHorizontal: 20
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginVertical: 15
    },
    avatar:{
        width: 150,
        height: 150,
        borderRadius: 10,
    },
    containerAvatar: {
        alignItems: 'center'
    },
    containerMenu: {
        margin: 30,
    },
    menuText:{
        fontSize: 20,
        fontWeight: 'condensed'
    },
    menuButton: {
        marginVertical: 10
    }
})