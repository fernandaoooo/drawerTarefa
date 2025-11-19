import { Component } from "react"
import { StyleSheet, View, Text } from "react-native"

export function BioPage() { 
    return(
        <View style={styles.component}>
            <Text style={styles.title}>Biologia</Text>
            <Text style={styles.text}>Genética, plantas e animaias!</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    component: { 
        marginTop: 30,
        alignSelf: 'center',
        justifyContent: 'center',
    },
    title: { 
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        color: '#a9f887ff',
    },
    text: { 
        fontSize: 13,
        textAlign: 'center',
        color: '#292222ff',
        fontWeight: 700,
    }
})