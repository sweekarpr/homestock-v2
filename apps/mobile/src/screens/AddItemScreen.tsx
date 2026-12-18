import { useState } from 'react';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../components/Button';
import { useInventory } from '../InventoryContext';
import { colors } from '../theme/colors';
import type { RootStackParamList } from '../types/navigation';

type AddItemScreenProps = NativeStackScreenProps<RootStackParamList, 'AddItem'>;

export default function AddItemScreen({ navigation }: AddItemScreenProps) {
  const { addItem } = useInventory();
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [unit, setUnit] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');

  function save() {
    const amount = quantity.trim().replace(',', '.') || '1';
    if (!name.trim()) {
      setError('Enter an item name.');
      return;
    }
    if (!/^(?:\d+\.?\d*|\.\d+)$/.test(amount) || Number(amount) <= 0 || !Number.isFinite(Number(amount))) {
      setError('Enter a quantity greater than zero, like 2 or 1.5.');
      return;
    }
    try {
      addItem({
        name: name.trim(),
        quantity: Number(amount),
        unit: unit.trim(),
        location: location.trim(),
      });
    } catch {
      setError('Could not save. Check available space and browser storage permissions.');
      return;
    }
    navigation.goBack();
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.form}>
          <Text style={styles.title}>Add Item</Text>
          <Text style={styles.label}>Item name</Text>
          <TextInput accessibilityLabel="Item name" style={styles.input}
            value={name} onChangeText={setName} maxLength={100}
            placeholder="Toothpaste" placeholderTextColor="#64748B" />

          <Text style={styles.label}>Quantity</Text>
          <TextInput accessibilityLabel="Quantity" style={styles.input}
            value={quantity} onChangeText={setQuantity} keyboardType="decimal-pad"
            selectTextOnFocus maxLength={12} placeholder="1" placeholderTextColor="#64748B" />

          <Text style={styles.label}>Unit (optional)</Text>
          <TextInput accessibilityLabel="Unit" style={styles.input}
            value={unit} onChangeText={setUnit} maxLength={30}
            placeholder="Tubes, boxes, liters" placeholderTextColor="#64748B" />

          <Text style={styles.label}>Location (optional)</Text>
          <TextInput accessibilityLabel="Location" style={styles.input}
            value={location} onChangeText={setLocation} maxLength={80}
            placeholder="Bathroom cabinet" placeholderTextColor="#64748B" />

          {!!error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
          <View style={styles.actions}>
            <Button title="Save Item" onPress={save} />
            <Button title="Go Back" variant="secondary" onPress={() => navigation.goBack()} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  container: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  form: { width: '100%', maxWidth: 400 },
  title: { fontSize: 28, fontWeight: 'bold', color: colors.text, marginBottom: 8 },
  label: { color: colors.text, fontWeight: '600', marginTop: 16, marginBottom: 6 },
  input: { backgroundColor: colors.white, padding: 14, borderRadius: 12, fontSize: 16, color: colors.text },
  error: { color: '#801B15', marginTop: 14, fontWeight: '600' },
  actions: { alignItems: 'center', marginTop: 24 },
});
