import React from "react";
import { View, Text, StyleSheet, } from "react-native";
import { Icon } from "../../../components/Icon";
import { Colors } from "../../../assets/configs/colors";

export const Header = () => {
    return (
        <View style={styles.container}>
            <Icon name="Back" />
            <Text style={styles.title}>Notifications</Text>
            <Icon name="Check" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: 57,
    },
    title: {
        color: Colors.SECONDARY,
        fontSize: 21,
        fontWeight: '500'
    }
});
