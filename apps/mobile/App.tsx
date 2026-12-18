import { NavigationContainer } from '@react-navigation/native';
import { InventoryProvider } from './src/InventoryContext';
import RootNavigator from './src/navigation/RootNavigator';

export default function App() {
  return (
    <InventoryProvider>
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
    </InventoryProvider>
  );
}
