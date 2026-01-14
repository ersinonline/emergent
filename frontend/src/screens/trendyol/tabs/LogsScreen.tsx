import { View, Text } from 'react-native'

export default function LogsScreen({ storeId }: { storeId: string }) {
  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-lg">Loglar gelecek</Text>
    </View>
  )
}
