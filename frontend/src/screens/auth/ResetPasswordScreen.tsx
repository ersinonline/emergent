import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import { useForm, Controller } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { sendPasswordResetEmail } from 'firebase/auth'
import { auth } from '@services/firebase'

const schema = z.object({
  email: z.string().email()
})

export default function ResetPasswordScreen({ navigation }: any) {
  const { control, handleSubmit } = useForm({ resolver: zodResolver(schema) })
  const onSubmit = async (data: any) => {
    await sendPasswordResetEmail(auth, data.email)
    navigation.goBack()
  }
  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold mb-4">Şifre Sıfırla</Text>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <TextInput className="border p-3 rounded mb-3" placeholder="Email" value={value} onChangeText={onChange} autoCapitalize="none" />
        )}
      />
      <TouchableOpacity className="bg-primary px-4 py-3 rounded" onPress={handleSubmit(onSubmit)}>
        <Text className="text-white text-center">Gönder</Text>
      </TouchableOpacity>
    </View>
  )
}
