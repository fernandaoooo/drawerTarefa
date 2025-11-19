import { StyleSheet, View, Text } from "react-native"

export function QuiPage() { 
       return(
        <View style={styles.component}>
            <Text style={styles.title}>Química</Text>
            <Text style={styles.text}>Oxirredução de reações</Text>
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
        color: '#bfe20cff',
    },
    text: { 
        fontSize: 13,
        textAlign: 'center',
        color: '#888888ff',
        fontWeight: 700,
    }
})