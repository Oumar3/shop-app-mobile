import { View, Text } from "react-native";

const Details = ({ route }) => {
    const { product } = route.params;
    return (
        <View style={{flex:1, justifyContent:'center', alignItems:'center'}}>
            <Text>{product}</Text>
        </View>
    );
};

export default Details;