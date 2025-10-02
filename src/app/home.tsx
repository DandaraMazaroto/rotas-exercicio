import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

export default function Home(){

    function verCatalogo(){
        router.navigate('/(tabs)')
    }
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Seja bem vindo á nosso site de doces!</Text>
            <Text style={styles.subtitle}>Aqui disponilizamos os melhores doces para complementar suas festas :</Text>
            <TouchableOpacity style={styles.button} onPress={verCatalogo}>
                <Text style={styles.titleButton}>Cardapio</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => router.back()}>
                <Text>Voltar</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor: '#F5F5DC',
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 32,
        padding:60
    },
    title:{
        fontSize: 22,
        fontWeight:'bold',
        textAlign: 'center',
        color: '#8B8378'
    },
    subtitle:{
        fontSize: 16,
        textAlign: 'center',
        color: '#8B8378'
    },
    titleButton:{
        fontSize: 22,
        fontWeight:'bold',
        textAlign: 'center',
        color: '#fff'
    },
    button:{
        backgroundColor: '#DEB887',
        paddingVertical: 10,
        paddingHorizontal: 32,
        borderRadius: 10,
    }
})