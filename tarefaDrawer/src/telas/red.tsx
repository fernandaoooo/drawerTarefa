import { StyleSheet, View, Text } from "react-native"

export function RedPage() { 
       return(
        <View style={styles.component}>
            <Text style={styles.title}>Redes de computadores</Text>
            <Text style={styles.text}>Mikrotik!</Text>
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
        color: '#cbc8d4ff',
    },
    text: { 
        fontSize: 13,
        textAlign: 'center',
        color: '#888888ff',
        fontWeight: 700,
    }
})