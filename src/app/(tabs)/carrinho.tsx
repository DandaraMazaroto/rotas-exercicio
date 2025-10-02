import { View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import { router } from 'expo-router';

export default function Carrinho(){
    function pagamento(){
        router.navigate('/(tabs)/pagamento/7782498')
    }
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Carrinho:</Text>
            <Image source={require("../../../assets/images/item3.jpg")}/>
            <Text style={styles.subtitle}>COPINHO DE CEREJA</Text>
            <Text style={styles.quantidade}>50 unidades</Text>
            <Text style={styles.preco}>R$100</Text>
            <TouchableOpacity style={styles.button} onPress={pagamento}>
                 <Text style={styles.titleButton}>Pagar</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        backgroundColor: '#F5F5DC',
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 32
    },
    title:{
        fontSize: 20,
        fontWeight:'bold',
        color: '#000',
        marginTop: 25
    },
    subtitle:{
        fontSize: 20,
        color: '#8B8378'
    },
    quantidade:{
        fontSize: 23,
        fontWeight: 'heavy',
        marginTop: -20,
        color: '#000'
    },
    preco:{
        fontSize: 30,
        fontWeight: 'bold',
        color: '#000',
        marginTop: -40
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