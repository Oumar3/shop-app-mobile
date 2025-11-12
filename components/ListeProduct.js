import React, { use } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import styles from '../assets/Style';
import { useNavigation } from '@react-navigation/native';

const ListeProduct = ({ product, deleteProduit }) => {
    const navigation = useNavigation();
    return (
        <View style={styles.listContainer}>
            <FlatList
                data={product}
                renderItem={({ item }) => (
                    <View style={styles.listItemContainer}>
                        <Text style={styles.listItem}>{item}</Text>
                        <View style={{ flexDirection: 'row', gap: 15 }}>
                            <TouchableOpacity onPress={() => navigation.navigate('Details', { product: item })}>
                                <AntDesign name="eye" size={16} color="skyblue" />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={() => deleteProduit(item)}>
                                <AntDesign name="delete" size={16} color="red" />
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            />
        </View>
    );
};

export default ListeProduct;