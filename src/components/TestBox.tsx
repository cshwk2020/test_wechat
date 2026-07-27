// src/components/TestBox.tsx
import { View, Text } from '@tarojs/components'

export default function TestBox() {
  return (
    <View className="p-6 m-4 bg-blue-500 rounded-xl shadow-lg">
      <Text className="text-white text-lg font-bold">
        Tailwind is working! 🚀
      </Text>
    </View>
  )
}