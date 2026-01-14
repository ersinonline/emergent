import { useState } from 'react'
import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import { api } from '@services/api'

export default function InventoryScreen({ storeId }: { storeId: string }) {
  const [barcode, setBarcode] = useState('')
  const [price, setPrice] = useState('')
  const [quantity, setQuantity] = useState('')
  const submit = async () => {
    const items = [{ barcode, quantity: Number(quantity), listPrice: Number(price), salePrice: Number(price) }]
    await api.post(`/trendyol/${storeId}/inventory/update`, { items })
  }
  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-lg mb-3">Stok & Fiyat Güncelle</Text>
      <TextInput className="border p-3 rounded mb-3" placeholder="Barcode" value={barcode} onChangeText={setBarcode} />
      <TextInput className="border p-3 rounded mb-3" placeholder="Fiyat" value={price} onChangeText={setPrice} keyboardType="decimal-pad" />
      <TextInput className="border p-3 rounded mb-3" placeholder="Stok" value={quantity} onChangeText={setQuantity} keyboardType="number-pad" />
      <TouchableOpacity className="bg-primary px-4 py-3 rounded" onPress={submit}>
        <Text className="text-white text-center">Gönder</Text>
      </TouchableOpacity>
    </View>
  )
}
