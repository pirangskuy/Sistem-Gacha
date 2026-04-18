import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList, Alert } from 'react-native';

interface GachaItem {
  id: string;
  name: string;
  rarity: 'SSR' | 'SR' | 'R';
}

const ITEMS = {
  SSR: ['Legendary Dragon', 'Phoenix Spirit', 'Ancient Titan'],
  SR: ['Knight Captain', 'Elite Archer', 'Mage Master'],
  R: ['Slime', 'Goblin', 'Wild Wolf', 'Basic Soldier']
};

export default function HomeScreen() {
  const [inventory, setInventory] = useState<GachaItem[]>([]);

  const rollGacha = () => {
    const chance = Math.random();
    let rarity: 'SSR' | 'SR' | 'R';
    
    if (chance < 0.05) rarity = 'SSR';
    else if (chance < 0.20) rarity = 'SR';
    else rarity = 'R';

    const pool = ITEMS[rarity];
    const result = pool[Math.floor(Math.random() * pool.length)];

    const newItem: GachaItem = {
      id: Date.now().toString(),
      name: result,
      rarity: rarity
    };

    setInventory(prev => [newItem, ...prev]);
    Alert.alert('Gacha Result', `You got: [${rarity}] ${result}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gacha System</Text>
      
      <TouchableOpacity style={styles.button} onPress={rollGacha}>
        <Text style={styles.buttonText}>PULL 1x</Text>
      </TouchableOpacity>

      <View style={styles.inventoryContainer}>
        <Text style={styles.subtitle}>Inventory History:</Text>
        <FlatList
          data={inventory}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={styles.itemRow}>
              <Text style={[styles.itemText, styles[item.rarity]]}>
                [{item.rarity}] {item.name}
              </Text>
            </View>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
    alignItems: 'center',
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#ffd700',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 25,
    marginBottom: 30,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  inventoryContainer: {
    flex: 1,
    width: '90%',
  },
  subtitle: {
    color: '#ccc',
    fontSize: 16,
    marginBottom: 10,
  },
  itemRow: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  itemText: {
    fontSize: 16,
  },
  SSR: { color: '#ff4500', fontWeight: 'bold' },
  SR: { color: '#da70d6', fontWeight: 'bold' },
  R: { color: '#add8e6' },
});