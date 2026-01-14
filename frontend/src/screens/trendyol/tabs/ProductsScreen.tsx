import { useEffect, useState } from 'react'
import { View, Text, FlatList, RefreshControl } from 'react-native'
import { api } from '@services/api'

export default function ProductsScreen({ storeId }: { storeId: string }) {
  const [items, setItems] = useState<any[]>([])
  const [refreshing, setRefreshing] = useState(false)
  const load = async () => {
    const res = await api.get(`/trendyol/${storeId}/products`)
    setItems(res.data.content || [])
  }
  useEffect(() => {
    load()
  }, [])
  return (
    <View className="flex-1 bg-white p-3">
      <FlatList
        data={items}
        keyExtractor={(i) => i.barcode}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={async () => { setRefreshing(true); await load(); setRefreshing(false) }} />}
        renderItem={({ item }) => (
          <View className="p-3 border rounded mb-2">
            <Text className="text-lg">{item.title}</Text>
            <Text>{item.productMainId}</Text>
            <Text>Stok: {item.quantity} | Fiyat: {item.salePrice}</Text>
          </View>
        )}
      />
    </View>
  )
}
