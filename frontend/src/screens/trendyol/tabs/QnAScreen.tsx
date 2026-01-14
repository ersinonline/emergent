import { useEffect, useState } from 'react'
import { View, Text, FlatList, RefreshControl, TextInput, TouchableOpacity } from 'react-native'
import { api } from '@services/api'

export default function QnAScreen({ storeId }: { storeId: string }) {
  const [items, setItems] = useState<any[]>([])
  const [refreshing, setRefreshing] = useState(false)
  const [answerText, setAnswerText] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const load = async () => {
    const res = await api.get(`/trendyol/${storeId}/questions`)
    setItems(res.data.content || [])
  }
  useEffect(() => {
    load()
  }, [])
  const submit = async () => {
    if (!selectedId) return
    await api.post(`/trendyol/${storeId}/questions/${selectedId}/answer`, { answer: answerText })
    setAnswerText('')
    setSelectedId(null)
    load()
  }
  return (
    <View className="flex-1 bg-white p-3">
      <FlatList
        data={items}
        keyExtractor={(i) => i.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={async () => { setRefreshing(true); await load(); setRefreshing(false) }} />}
        renderItem={({ item }) => (
          <TouchableOpacity className="p-3 border rounded mb-2" onPress={() => setSelectedId(item.id)}>
            <Text className="text-lg">{item.productName}</Text>
            <Text>{item.questionText}</Text>
            <Text>{item.answered ? 'Yanıtlandı' : 'Bekliyor'}</Text>
          </TouchableOpacity>
        )}
      />
      <TextInput className="border p-3 rounded mb-3" placeholder="Yanıt" value={answerText} onChangeText={setAnswerText} />
      <TouchableOpacity className="bg-primary px-4 py-3 rounded" onPress={submit}>
        <Text className="text-white text-center">Yanıtla</Text>
      </TouchableOpacity>
    </View>
  )
}
