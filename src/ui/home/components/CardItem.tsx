import React from 'react';
import { View, Text, StyleSheet, ImageBackground } from 'react-native';
import { Colors } from '../../../assets/configs/colors';
import { Icon } from '../../../components/Icon';

export const CardItem = ({ card, isActive }: { card: any, isActive: boolean }) => {
  return (
    <ImageBackground
      imageStyle={styles.image}
      source={require('../../../assets/icons/images/active-card.jpg')}>
      <View style={[styles.card, !isActive && { backgroundColor: "rgba(0,0,0,0.7)" }]}>
        <Icon name="Viza" />
        <View>
          <Text
            style={styles.balance}>${card.balance}</Text>
          <View style={styles.cardData}>
            <Text style={styles.type}>{card.type} </Text>
            <Text style={styles.type}>•• {card.last4}</Text>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
};
const styles = StyleSheet.create({
  card: {
    width: 142,
    height: 98,
    borderRadius: 16,
    padding: 12,
    justifyContent: 'space-between'
  },
  balance: {
    color: Colors.SECONDARY,
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4
  },
  type: {
    color: Colors.SECONDARY,
    fontSize: 14,
    fontWeight: '400',
  },
  cardData: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  image: { borderRadius: 16 }
});