import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

export default function RootLayout() {
  return (
    <View style={{ flex: 1, backgroundColor: '#87CEEB' }}>
      <Stack screenOptions={{ headerShown: false }} />
      <StatusBar style="auto" hidden={true} />
    </View>
  );
}
