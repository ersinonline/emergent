import { View, Text, TouchableOpacity, Modal } from 'react-native'
import { useState } from 'react'
import { useAuthListener } from '@hooks/useAuth'
import { useUserStore } from '@store/userStore'

const providers = [
  { key: 'trendyol', title: 'Trendyol', active: true },
  { key: 'hepsiburada', title: 'Hepsiburada', active: false },
  { key: 'n11', title: 'n11', active: false },
  { key: 'pttavm', title: 'PttAVM', active: false },
  { key: 'pazarama', title: 'Pazarama', active: false },
  { key: 'idefix', title: 'İdefix', active: false }
]

export default function OnboardingScreen({ navigation }: any) {
  useAuthListener()
  const uid = useUserStore(s => s.uid)
  const [modalVisible, setModalVisible] = useState(false)
  const goNext = () => {
    if (uid) navigation.replace('Home')
    else navigation.navigate('Login')
  }
  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold mb-4">Mağazanı Bağla</Text>
      <View className="gap-3">
        {providers.map(p => (
          <View key={p.key} className="flex-row justify-between items-center p-4 border rounded-lg">
            <Text className="text-lg">{p.title}</Text>
            {p.active ? (
              <TouchableOpacity className="bg-primary px-4 py-2 rounded" onPress={() => navigation.navigate('TrendyolConnect')}>
                <Text className="text-white">Ekle</Text>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity className="bg-gray-300 px-4 py-2 rounded" onPress={() => setModalVisible(true)}>
                <Text>Yakında</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </View>
      <TouchableOpacity className="mt-6 bg-secondary px-4 py-3 rounded" onPress={goNext}>
        <Text className="text-white text-center">Devam</Text>
      </TouchableOpacity>
      <Modal transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View className="flex-1 justify-center items-center bg-black/50">
          <View className="bg-white p-6 rounded-lg w-3/4">
            <Text className="text-lg mb-4">Bu entegrasyon yakında eklenecek.</Text>
            <TouchableOpacity className="bg-primary px-4 py-2 rounded" onPress={() => setModalVisible(false)}>
              <Text className="text-white text-center">Tamam</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  )
}
