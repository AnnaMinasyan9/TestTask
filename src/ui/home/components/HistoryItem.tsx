import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";
import dayjs from "dayjs";
import { Colors } from "../../../assets/configs/colors";
import { progressColors } from "../mockData/mockHome";
import { ICardHistoryItem } from "../mockData/types";

type Props = {
    item: ICardHistoryItem;
};

export const HistoryItem: React.FC<Props> = ({ item }) => {
    return (
        <View key={item.id} style={styles.card}>
            
            <Image
                source={{ uri: item.url }}
                style={styles.avatar}
            />

            <View style={styles.infoContainer}>
                <Text style={styles.title}>{item.title}</Text>

                <View style={styles.categoryRow}>
                    <View
                        style={[
                            styles.dot,
                            { backgroundColor: progressColors[item.id - 1] }
                        ]}
                    />
                    <Text style={styles.categoryText}>{item.category}</Text>
                </View>
            </View>

            <View style={styles.rightSection}>
                <Text style={styles.price}>${item.price}</Text>
                <Text style={styles.date}>
                    {dayjs(item.date).format("MMM D, HH:mm")}
                </Text>
            </View>

        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.PRIMARY,
        padding: 15,
        borderRadius: 16,
        marginBottom: 6,
        flexDirection: "row",
        alignItems: "center",
        height: 70,
        gap: 12,
        justifyContent: "space-between",
    },

    avatar: {
        width: 36,
        height: 36,
        borderRadius: 12,
    },

    infoContainer: {
        width: "55%",
        gap: 4,
    },

    title: {
        color: Colors.SECONDARY,
        fontSize: 14,
        fontWeight: "500",
    },

    categoryRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },

    dot: {
        height: 6,
        width: 6,
        borderRadius: 6,
    },

    categoryText: {
        color: Colors.GRAY,
        fontSize: 14,
        fontWeight: "400",
    },

    rightSection: {
        alignItems: "flex-end",
        gap: 4,
    },

    price: {
        color: Colors.SECONDARY,
        fontSize: 14,
        fontWeight: "500",
    },

    date: {
        color: Colors.GRAY,
        fontSize: 14,
        fontWeight: "400",
    },
});
