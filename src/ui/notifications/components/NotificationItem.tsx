import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import dayjs from "dayjs";
import { Colors } from "../../../assets/configs/colors";
import { Icon } from "../../../components/Icon";
import { INotification } from "../mock/notifications";
import { IconName } from "../../../assets/icons/types";

type Props = {
    item: string;
    groupedData: Record<string, INotification[]>;
};

export const NotificationItem: React.FC<Props> = ({ groupedData, item }) => {
    const formatSectionTitle = (date: string) => {
        const d = dayjs(date);
        if (d.isSame(dayjs(), "day")) return "Today";
        if (d.isSame(dayjs().subtract(1, "day"), "day")) return "Yesterday";
        return d.format("D MMMM, YYYY");
    };

    return (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>{formatSectionTitle(item)}</Text>

            {groupedData[item].map(n => (
                <TouchableOpacity key={n.id} style={styles.card}>
                    {"icon" in n && n.avatar ? (
                        <Image
                            source={{ uri: n.avatar }}
                            style={styles.avatar}
                        />
                    ) : (
                        <Icon name={n.type as IconName} />
                    )}

                    <View style={{ flex: 1, gap: 2 }}>
                        <Text style={styles.cardTitle}>{n.title}</Text>
                        {n.amount && (
                            <Text style={[styles.amount]}>
                                {n.amount > 0 ? `+$${n.amount}` : `-$${Math.abs(n.amount)}`}
                            </Text>
                        )}
                        {n.description && <Text style={styles.desc}>{n.description}</Text>
                        }
                        {n.card && (
                            <Text style={styles.subText}>Debit   •• {n.card}</Text>
                        )}
                        {n.balance && (
                            <Text style={styles.subText}>${n.balance}</Text>
                        )}

                        <Text style={styles.time}>{formatSectionTitle(item)} {n.time} • {n.type}</Text>
                    </View>
                </TouchableOpacity>
            ))}

        </View>
    );
}

const styles = StyleSheet.create({
    section: {
         marginBottom: 20,
         },
    sectionTitle: {
        color: Colors.GRAY,
        marginBottom: 12
    },
    card: {
        flexDirection: "row",
        gap: 12,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: Colors.GRAY,
    },
    avatar: {
        width: 42,
        height: 42,
        borderRadius: 16
    },
    iconPlaceholder: {
        width: 40,
        height: 40,
        borderRadius: 20
    },
    cardTitle: {
        color: Colors.SECONDARY,
        fontSize: 14,
        fontWeight: "500",
    },
    amount: {
        fontSize: 21,
        marginTop: 4,
        color: Colors.ORANGE
    },
    desc: {
        color: Colors.GREY_LIGHT2,
        marginTop: 4,
        fontSize: 14
    },
    subText: {
        color: Colors.GREY_LIGHT2,
        fontSize: 12
    },
    time: {
        color: Colors.GREY_LIGHT2,
        fontSize: 12
    },
});
