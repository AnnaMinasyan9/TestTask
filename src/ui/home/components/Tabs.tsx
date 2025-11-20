import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Icon } from '../../../components/Icon';
import { Colors } from '../../../assets/configs/colors';
import { IconName } from '../../../assets/icons/types';

export const Tabs = () => {
  return (
    <View style={styles.container}>
      {['Travel', 'Delivery', 'Bonuses', 'Support'].map((item, i) => (
        <View key={i} style={styles.list}>
          <Icon name={item as IconName} />
          <Text style={styles.text}>{item}</Text>
        </View>
      ))}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  list: {
    alignItems: 'center',
    gap: 10
  },
  text: {
    color: Colors.SECONDARY,
    fontSize: 14,
    fontWeight: '500'
  }
})