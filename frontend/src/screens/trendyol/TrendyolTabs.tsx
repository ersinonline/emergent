import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import ProductsScreen from './tabs/ProductsScreen'
import InventoryScreen from './tabs/InventoryScreen'
import OrdersScreen from './tabs/OrdersScreen'
import ClaimsScreen from './tabs/ClaimsScreen'
import QnAScreen from './tabs/QnAScreen'
import LogsScreen from './tabs/LogsScreen'

const Tab = createBottomTabNavigator()
const Stack = createNativeStackNavigator()

function TabsInner({ route }: any) {
  const { storeId } = route.params
  return (
    <Tab.Navigator>
      <Tab.Screen name="Ürünler">{() => <ProductsScreen storeId={storeId} />}</Tab.Screen>
      <Tab.Screen name="Stok & Fiyat">{() => <InventoryScreen storeId={storeId} />}</Tab.Screen>
      <Tab.Screen name="Siparişler">{() => <OrdersScreen storeId={storeId} />}</Tab.Screen>
      <Tab.Screen name="İadeler">{() => <ClaimsScreen storeId={storeId} />}</Tab.Screen>
      <Tab.Screen name="Sorular">{() => <QnAScreen storeId={storeId} />}</Tab.Screen>
      <Tab.Screen name="Loglar">{() => <LogsScreen storeId={storeId} />}</Tab.Screen>
    </Tab.Navigator>
  )
}

export default function TrendyolTabs({ route }: any) {
  return (
    <Stack.Navigator>
      <Stack.Screen name="TrendyolTabsInner" component={TabsInner} initialParams={route.params} options={{ headerShown: false }} />
    </Stack.Navigator>
  )
}
