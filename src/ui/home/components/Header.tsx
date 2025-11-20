import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Icon } from '../../../components/Icon';

type Props = {
  name: string
}
export const Header: React.FC<Props> = ({ name }) => {
  return (
    <View style={styles.container}>
      <View style={styles.nameContainer}>
        <Icon name="Profile" />
        <Text style={styles.text}>{name} <Icon name='Next' /></Text>
      </View>
      <Icon name='Qr' />
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: "space-between",
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20
  },
  text: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
    textAlign: 'center',
  }
})
