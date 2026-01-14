import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import { useForm, Controller } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '@services/firebase'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
})

export default function RegisterScreen({ navigation }: any) {
  const { control, handleSubmit } = useForm({ resolver: zodResolver(schema) })
  const onSubmit = async (data: any) => {
    await createUserWithEmailAndPassword(auth, data.email, data.password)
    navigation.replace('Home')
  }
  return (
    <View className="flex-1 bg-white p-6">
      <Text className="text-2xl font-bold mb-4">Kayıt</Text>
      <Controller
        control={control}
        name="email"
        render={({ field: { onChange, value } }) => (
          <TextInput className="border p-3 rounded mb-3" placeholder="Email" value={value} onChangeText={onChange} autoCapitalize="none" />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field: { onChange, value } }) => (
          <TextInput className="border p-3 rounded mb-3" placeholder="Şifre" value={value} onChangeText={onChange} secureTextEntry />
        )}
      />
      <TouchableOpacity className="bg-primary px-4 py-3 rounded" onPress={handleSubmit(onSubmit)}>
        <Text className="text-white text-center">Kayıt Ol</Text>
      </TouchableOpacity>
    </View>
  )
}
