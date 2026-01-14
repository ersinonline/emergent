import { useEffect } from 'react'
import { View, Text, TouchableOpacity, FlatList } from 'react-native'
import { api } from '@services/api'
import { useStoreStore } from '@store/storeStore'

export default function HomeScreen({ navigation }: any) {
  const stores = useStoreStore(s => s.stores)
  const setStores = useStoreStore(s => s.setStores)

  const loadStores = async () => {
    const res = await api.get('/stores')
    setStores(res.data.stores || [])
  }

  useEffect(() => {
    loadStores()
  }, [])

  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold mb-4">Bağlı Mağazalar</Text>
      <FlatList
        data={stores}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="p-3 border rounded mb-3">
            <Text className="text-lg">{item.provider} / {item.sellerId}</Text>
            <Text>Durum: {item.status}</Text>
            <TouchableOpacity className="mt-2 bg-primary px-4 py-2 rounded" onPress={() => navigation.navigate('TrendyolTabs', { storeId: item.id })}>
              <Text className="text-white text-center">Detay</Text>
            </TouchableOpacity>
          </View>
        )}
      />
      <TouchableOpacity className="mt-4 bg-secondary px-4 py-3 rounded" onPress={() => navigation.navigate('TrendyolConnect')}>
        <Text className="text-white text-center">Mağaza Ekle</Text>
      </TouchableOpacity>
    </View>
  )
}
