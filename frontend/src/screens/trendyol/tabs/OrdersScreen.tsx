import { useEffect, useState } from 'react'
import { View, Text, FlatList, RefreshControl } from 'react-native'
import { api } from '@services/api'

export default function OrdersScreen({ storeId }: { storeId: string }) {
  const [items, setItems] = useState<any[]>([])
  const [refreshing, setRefreshing] = useState(false)
  const load = async () => {
    const res = await api.get(`/trendyol/${storeId}/orders`)
    setItems(res.data.content || [])
  }
  useEffect(() => {
    load()
  }, [])
  return (
    <View className="flex-1 bg-white p-3">
      <FlatList
        data={items}
        keyExtractor={(i) => i.orderNumber}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={async () => { setRefreshing(true); await load(); setRefreshing(false) }} />}
        renderItem={({ item }) => (
          <View className="p-3 border rounded mb-2">
            <Text className="text-lg">{item.orderNumber}</Text>
            <Text>{item.status}</Text>
            <Text>{item.totalPrice}</Text>
          </View>
        )}
      />
    </View>
  )
}
