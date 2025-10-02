import { View, Text, StyleSheet, TouchableOpacity, Image} from 'react-native';
import { router } from 'expo-router';

export default function Produtos(){
    function carrinho(){
        router.navigate('/(tabs)/carrinho')
    }
    return(
        <View style={styles.container}>
            <Text style={styles.title}>Observe nosso cardapio!</Text>
            <Image source={require("../../../assets/images/item1.jpg")} style={styles.image}/>
            <Text style={styles.subtitle}>BRIGADEIRO</Text>
            <Image source={require("../../../assets/images/item2.jpg")} style={styles.image}/>
            <Text style={styles.subtitle}>BOMBOM DE MORANGO</Text>
            <Image source={require("../../../assets/images/item3.jpg")} style={styles.image}/>
            <Text style={styles.subtitle}>COPINHO DE CEREJA</Text>
            <TouchableOpacity style={styles.button} onPress={carrinho}>
                <Text style={styles.textButton}>Adicionar Produto</Text>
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
        justifyContent: 'center',
        alignItems: 'center',
        gap: 32
    },
    title:{
        fontSize: 22,
        fontWeight:'bold',
        color: '#000'
    },
    subtitle:{
        fontSize: 16,
        color: '#8B8378'
    },
    textButton:{
        fontSize: 18,
        color: '#fff'
    },
    button:{
        backgroundColor: '#DEB887',
        paddingVertical: 10,
        paddingHorizontal: 32,
        borderRadius: 10
    },
    image:{
        width: 110,
        height: 110,
    }
})