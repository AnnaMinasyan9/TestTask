import React from "react";
import { View, Text, Image,StyleSheet } from "react-native";
import dayjs from "dayjs";
import { Colors } from "../../../assets/configs/colors";
import { ICardHistoryItem } from "../mockData/types";
import { HistoryItem } from "./HistoryItem";

type Props={
    grouped:ICardHistoryItem[]
}
export const HistoryList:React.FC<Props> = ({ grouped }) => {

    const sections = Object.keys(grouped).sort((a, b) => (a < b ? 1 : -1));
    const convertDate = (dateKey: string) => {
        const today = dayjs().format("YYYY-MM-DD");
        const yesterday = dayjs().subtract(1, "day").format("YYYY-MM-DD");
    
        if (dateKey === today) return "Today";
        if (dateKey === yesterday) return "Yesterday";
    
        return dayjs(dateKey).format("MMM D, YYYY");
    };

    return (
        <View style={{ marginTop:20 }}>
            {sections.map((dateKey) => {
                const title = convertDate(dateKey);
                return (
                    <View key={dateKey}>
                        <Text style={
                            { color: "white", fontSize:16, marginBottom: 6 }}>
                            {title}
                        </Text>
                        {grouped[dateKey].map((item:ICardHistoryItem,index:number) => (
                           <HistoryItem item={item} key={index}/>
                        ))}
                    </View>
                );
            })}
        </View>
    );
};

const styles=StyleSheet.create({
    card:{
        backgroundColor: "#0F0F0F",
        padding: 15,
        borderRadius: 16,
        marginBottom: 6,
        flexDirection: "row",
        alignItems: "center",
        height: 70,
        gap: 12,
        justifyContent:'space-between'
    },
    price:{ 
        color: Colors.SECONDARY,
         fontSize: 14, 
         fontWeight:'500',
        }
})