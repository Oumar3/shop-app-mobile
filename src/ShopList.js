import React, { useState } from 'react';
import styles from '../assets/Style';
import { View, TextInput, Text, FlatList } from 'react-native';
import Button from '../components/Button';
import ListeProduct from '../components/ListeProduct';
const ShopList = () => {

    const [product, setProduct] = useState('');
    const [products, setProducts] = useState([]);

    const ajouterProduit = (val) => {
        setProduct(val);
    };

    const ajouterProduitDansArray = (val) => {
        setProducts([...products, val]);
    };

    const supprimerProduitDansArray = (val) => {
        setProducts(products.filter((item) => item !== val));
    };

    const submitHandler = () => {
        ajouterProduitDansArray(product);
        setProduct('');
    };

    return (
        <View style={styles.container}>
            <View style={styles.InputContainer}>
                <TextInput
                    style={styles.Input}
                    placeholder="Rechercher un produit"
                    onChangeText={ajouterProduit}
                    value={product}
                />
                <Button onPress={submitHandler}>
                    valider
                </Button>
            </View>
            <ListeProduct product={products} deleteProduit={supprimerProduitDansArray} />
            <Text>Total : {products.length}</Text>
        </View>
    );
};



export default ShopList;