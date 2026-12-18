import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import { useInventory } from '../InventoryContext';
import { colors } from '../theme/colors';
import type { RootStackParamList } from '../types/navigation';

type DashboardScreenProps = NativeStackScreenProps<RootStackParamList, 'Dashboard'>;

export default function DashboardScreen({ navigation }: DashboardScreenProps) {
  const { items, readError } = useInventory();

  return (

    <SafeAreaView style={styles.screen}>

      <View style={styles.container}>

        <Text style={styles.title}>My Home</Text>
        <Text style={styles.greeting}>Welcome, Guest!</Text>

        <FlatList
          style={styles.list}
          data={items}
          keyExtractor={(_, index) => String(items.length - index)}
          ListEmptyComponent={<Text style={styles.empty}>{readError ? 'Could not load saved items.' : 'Your inventory is empty.'}</Text>}
          renderItem={({ item }) => (

            <View style={styles.row}>
              <View style={styles.details}>
                <Text style={styles.name}>{item.name}</Text>
                {!!item.location && <Text style={styles.location}>{item.location}</Text>}
              </View>
              <Text style={styles.quantity}>{item.quantity} {item.unit}</Text>
            </View>
          )}
        />
        <Button 
            title="Add Item" 
            onPress={() => navigation.navigate('AddItem')} 
        />

        <Button 
            title="Go Back" 
            variant="secondary" 
            onPress={() => navigation.goBack()} 
        />

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  screen: {
    flex: 1, 
    backgroundColor: colors.background 
  },

  container: {
     flex: 1, 
     alignItems: 'center', 
     padding: 24, 
     width: '100%', 
     maxWidth: 520, 
     alignSelf: 'center' 
  },

  title: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    color: colors.text 
  },

  greeting: { 
    fontSize: 18, 
    color: colors.text, 
    marginTop: 6 
  },

  list: {
     width: '100%', 
     flex: 1, 
     marginVertical: 20 
  },

  empty: { 
    color: colors.text, 
    textAlign: 'center', 
    marginTop: 32, 
    fontSize: 16 
  },

  row: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: colors.white,
    padding: 16, 
    borderRadius: 12, 
    marginBottom: 10, 
    gap: 12 
  },

  details: { 
    flex: 1 
  },

  name: { 
    fontSize: 17, 
    fontWeight: '600', 
    color: colors.text 
  },

  location: { 
    marginTop: 4, 
    color: colors.textSecondary 
  },

  quantity: { 
    maxWidth: '42%', 
    fontWeight: '700',
    color: colors.primary 
  },
  
});

