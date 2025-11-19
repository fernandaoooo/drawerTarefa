import { StyleSheet, View, Text } from "react-native"

export function MatPage() { 
      return(
        <View style={styles.component}>
            <Text style={styles.title}>Matemática</Text>
            <Text style={styles.text}>Geometria, cálculos.</Text>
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
        color: '#0d5becff',
    },
    text: { 
        fontSize: 13,
        textAlign: 'center',
        color: '#6f6d65ff',
        fontWeight: 700,
    }
})