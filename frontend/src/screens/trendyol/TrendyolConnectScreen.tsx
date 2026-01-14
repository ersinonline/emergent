import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import { useForm, Controller } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { api } from '@services/api'

const schema = z.object({
  sellerId: z.string().min(1),
  apiKey: z.string().min(1),
  apiSecretKey: z.string().min(1),
  env: z.enum(['PROD', 'STAGE']),
  userAgentName: z.string().regex(/^[a-zA-Z0-9]+(?:[ _-]?[a-zA-Z0-9]+)*$/).max(30).optional()
})

export default function TrendyolConnectScreen({ navigation }: any) {
  const { control, handleSubmit, getValues } = useForm({ resolver: zodResolver(schema), defaultValues: { env: 'STAGE' } })

  const testConnection = async () => {
    const payload = getValues()
    const res = await api.post('/stores/trendyol/test', payload)
    if (res.data.success) {
      return true
    }
    return false
  }

  const onSubmit = async (data: any) => {
    const ok = await testConnection()
    if (!ok) return
    const res = await api.post('/stores/trendyol/connect', data)
    if (res.data.success) {
      navigation.replace('Home')
    }
  }

  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold mb-4">Trendyol Bağlantı</Text>
      <Controller
        control={control}
        name="sellerId"
        render={({ field: { onChange, value } }) => (
          <TextInput className="border p-3 rounded mb-3" placeholder="sellerId" value={value} onChangeText={onChange} />
        )}
      />
      <Controller
        control={control}
        name="apiKey"
        render={({ field: { onChange, value } }) => (
          <TextInput className="border p-3 rounded mb-3" placeholder="apiKey" value={value} onChangeText={onChange} autoCapitalize="none" />
        )}
      />
      <Controller
        control={control}
        name="apiSecretKey"
        render={({ field: { onChange, value } }) => (
          <TextInput className="border p-3 rounded mb-3" placeholder="apiSecretKey" value={value} onChangeText={onChange} secureTextEntry />
        )}
      />
      <Controller
        control={control}
        name="env"
        render={({ field: { onChange, value } }) => (
          <TextInput className="border p-3 rounded mb-3" placeholder="PROD/STAGE" value={value as any} onChangeText={onChange} />
        )}
      />
      <Controller
        control={control}
        name="userAgentName"
        render={({ field: { onChange, value } }) => (
          <TextInput className="border p-3 rounded mb-3" placeholder="IntegrationName" value={value as any} onChangeText={onChange} />
        )}
      />
      <View className="flex-row gap-3">
        <TouchableOpacity className="bg-gray-300 px-4 py-3 rounded" onPress={testConnection}>
          <Text>Bağlantıyı Test Et</Text>
        </TouchableOpacity>
        <TouchableOpacity className="bg-primary px-4 py-3 rounded" onPress={handleSubmit(onSubmit)}>
          <Text className="text-white">Bağla</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
