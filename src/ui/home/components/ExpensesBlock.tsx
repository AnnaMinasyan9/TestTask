import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { progressColors } from "../mockData/mockHome";
import { Colors } from "../../../assets/configs/colors";
import { IExpensesInfo } from "../mockData/types";

type Props = {
  expenses: IExpensesInfo
}

export const ExpensesBlock: React.FC<Props> = ({ expenses }) => {

  return (
    <View >
      <View style={styles.headerRow}>
        <Text style={styles.title}>
          Expenses in{" "}
          <Text style={styles.monthText}>{expenses.month}</Text>
        </Text>

        <Text style={styles.totalText}>${expenses.total}</Text>
      </View>

      <View style={styles.progressRow}>
        {expenses.segments?.map((value: number, i: number) => (
          <View
            key={i}
            style={[
              styles.segment,
              { flex: value, backgroundColor: progressColors[i] }
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
    alignItems: "center",
  },
  title: {
    fontSize: 21,
    color: Colors.SECONDARY,
    fontWeight: "500",
  },
  monthText: {
    color: Colors.ORANGE,
  },
  totalText: {
    fontSize: 18,
    color: Colors.GRAY,
    fontWeight: "400",
  },
  progressRow: {
    flexDirection: "row",
    height: 8,
    width: "100%",
    gap: 2,
  },
  segment: {
    borderRadius: 3,
  },
});
