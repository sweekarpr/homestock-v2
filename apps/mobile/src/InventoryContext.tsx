import { createContext, useContext, useState, type ReactNode } from 'react';
import { Platform } from 'react-native';

type Item = {
  name: string;
  quantity: number;
  unit: string;
  location: string;
};

type Inventory = {
  items: Item[];
  addItem: (item: Item) => void;
  readError: boolean;
};

const InventoryContext = createContext<Inventory | null>(null);
const storageKey = 'homestock.guest.inventory.v1';

function readItems(): Item[] {
  if (Platform.OS !== 'web') return [];
  const data: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
  if (!Array.isArray(data) || !data.every(item =>
    item && typeof item.name === 'string' && Number.isFinite(item.quantity) &&
    typeof item.unit === 'string' && typeof item.location === 'string'
  )) {
    throw new Error('Invalid saved inventory');
  }
  return data;
}

function loadInventory() {
  try {
    return { items: readItems(), readError: false };
  } catch {
    return { items: [], readError: true };
  }
}

export function InventoryProvider({ children }: { children: ReactNode }) {
  const [inventory, setInventory] = useState(loadInventory);

  function addItem(item: Item) {
    // Read again before saving so an earlier failed read cannot erase data.
    const next = [item, ...(Platform.OS === 'web' ? readItems() : inventory.items)];
    if (Platform.OS === 'web') {
      localStorage.setItem(storageKey, JSON.stringify(next));
    }
    setInventory({ items: next, readError: false });
  }

  return (
    <InventoryContext.Provider value={{ ...inventory, addItem }}>
      {children}
    </InventoryContext.Provider>
  );
}

export function useInventory() {
  const inventory = useContext(InventoryContext);
  if (!inventory) throw new Error('InventoryProvider is missing');
  return inventory;
}
