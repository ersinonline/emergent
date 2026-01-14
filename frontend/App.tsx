import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { SafeAreaView } from 'react-native-safe-area-context'
import { StatusBar } from 'expo-status-bar'
import OnboardingScreen from './src/screens/OnboardingScreen'
import LoginScreen from './src/screens/auth/LoginScreen'
import RegisterScreen from './src/screens/auth/RegisterScreen'
import ResetPasswordScreen from './src/screens/auth/ResetPasswordScreen'
import HomeScreen from './src/screens/HomeScreen'
import TrendyolConnectScreen from './src/screens/trendyol/TrendyolConnectScreen'
import TrendyolTabs from './src/screens/trendyol/TrendyolTabs'
import { initializeFirebaseClient } from './src/services/firebase'

initializeFirebaseClient()

const Stack = createNativeStackNavigator()

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Onboarding">
          <Stack.Screen name="Onboarding" component={OnboardingScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Giriş' }} />
          <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Kayıt' }} />
          <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} options={{ title: 'Şifre Sıfırla' }} />
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Dashboard' }} />
          <Stack.Screen name="TrendyolConnect" component={TrendyolConnectScreen} options={{ title: 'Trendyol Bağla' }} />
          <Stack.Screen name="TrendyolTabs" component={TrendyolTabs} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
      <StatusBar style="auto" />
    </SafeAreaView>
  )
}
