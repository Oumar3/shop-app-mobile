import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
    container: {
        padding: 40,
        paddingTop: 60,
    },
    InputContainer: {
        flexDirection: 'row',
    },
    Input: {
        borderColor:'#ccc',
        paddingLeft: 10,
        padding:9,
        borderWidth: 1,
        fontSize: 16,
        flexGrow: 1,
    },
    listContainer: {
        marginTop: 20,
    },
    listItem: {
        padding: 10,
    },
    listItemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
         borderBottomWidth: 1,
        borderBottomColor: '#ccc',
    },
});

export default styles;
