import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView} from 'react-native';

import catalogo from '../catalogo.json'

export default function CatalogoScreen() {
    const currentJogo = catalogo;
    return (
        <ScrollView style={styles.container}>
            <View style={(styles.catalogoContainer)}>
                {currentJogo.map((item)=>(
                    <TouchableOpacity key={item.id} style={styles.cardCatalogo}>
                    <Text style={styles.catalogoText}>{item.titulo}</Text>
                    <Image source={{uri: item.imagem}} style={styles.catalogoImagem}/>
                    <Text style={styles.catalogoSubText}>{item.subtitulo}</Text>
                    <Text style={styles.catalogoText}>{item.ano}</Text>
                    </TouchableOpacity>
                ))}
            </View>
        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        display: 'flex',
        minHeight: 100,
        margin: 0,
        backgroundColor: '#313131ff'
    },
    catalogoContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        width: '90%',
        minHeight: 200,
        borderRadius: 10,
        padding: 20,
        marginLeft: 'auto',
        marginRight: 'auto',
        justifyContent: 'center',
        alignItems: 'flex-start',
        textAlign: 'center'
    },
    cardCatalogo: {
        width: '25%',
        alignItems: 'center',
        backgroundColor: '#f0f0f0',
        borderRadius: 10,
        margin: 5,
        padding: 10,
    },
    catalogoImagem: {
        width: 150,
        height: 150,
        borderRadius: 10,
        resizeMode: 'contain',
        marginBottom: 20,
    },
    catalogoText: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
    },
    catalogoSubText: {
        fontSize: 15,
        textAlign: 'center',
    },
});