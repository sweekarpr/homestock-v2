import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import Button from '../components/Button';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types/navigation';

type WelcomeScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'Welcome'
>;

export default function WelcomeScreen({ navigation }: WelcomeScreenProps) {
  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      {/* Logo */}
      <Text style={styles.logo}>🏠</Text>
      {/* App title */}
      <Text style={styles.title}>Welcome to HomeStock!</Text>

      <View style={styles.taglineContainer}>
        <Text style={styles.tagline}>Know what you have.</Text>
        <Text style={styles.tagline}>Find what you need.</Text>
        <Text style={styles.tagline}>Never run out.</Text>
      </View>

      {/* Get started button */}
      <Button
        title="Get Started"
        onPress={() => console.log('Get Started pressed')}
      />

      <Button
        title="Continue as guest"
        variant="secondary"
        onPress={() => navigation.navigate('Dashboard')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    fontSize: 56,
    fontWeight: 'bold',
    marginBottom: 16,
  },

  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 16,
  },

  taglineContainer: {
    alignItems: 'center',
    marginBottom: 48,
    gap: 4,
  },

  tagline: {
    fontSize: 18,
    color: colors.text,
    textAlign: 'center',
    lineHeight: 26,
  },
});
