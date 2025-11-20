import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, Pressable } from 'react-native';
import { Header, Tabs } from './components';
import { CardItem } from './components/CardItem';
import { cards } from './mockData/mockHome';
import { Colors } from '../../assets/configs/colors';
import { Icon } from '../../components/Icon';
import { ExpensesBlock } from './components/ExpensesBlock';
import { HistoryList } from './components/HistoryList';
import { groupHistoryByDate } from './utils/groupHistory';

export default function HomeScreen() {
  const [selectedCardIndex, setSelectedcardIndex] = useState(0)
  return (
    <ScrollView style={styles.scroll}
      contentContainerStyle={styles.content}>
      <Header name='Charlotte' />
      <Tabs />

      <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false}
       style={styles.margin}>
        <View style={styles.row}>
          {cards.map((card, index) => (
            <Pressable key={card.id} onPress={() => setSelectedcardIndex(index)}>
              <CardItem card={card} isActive={selectedCardIndex === index} />
            </Pressable>
          ))}
          <View style={styles.addCard}>
            <Icon name="Plus" />
          </View>
        </View>
      </ScrollView>

      <ExpensesBlock expenses={cards[selectedCardIndex].expenses} />
      <HistoryList grouped={groupHistoryByDate(cards[selectedCardIndex].history)} />
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  addCard: {
    width: 40,
    height: 98,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.PRIMARY_LIGHT
  },
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  scroll: {
    flex: 1,
    backgroundColor: Colors.PRIMARY,
  },
  content: {
    paddingHorizontal: 16,
    gap: 20,
  },
  margin:{
     marginBottom: 30,
     }
});