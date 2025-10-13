import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { Ionicons } from '@expo/vector-icons'
export default function Item({ item, type }) {
    return (
        <View className='w-full p-3 border-[1px] rounded-md border-cal-text-muted bg-white shadow-sm gap-2'>
            {item.food_type === 'Brand' ? (
                <View className='self-start'>
                    <View className='px-2 py-1 bg-cal-btn-secondary rounded'>
                        <Text className='font-bold text-white text-sm'>{item.brand_name}</Text>
                    </View>
                </View>
            ) : (<></>)}

            <Text className='w-full font-bold text-cal-text-secondary text-lg' numberOfLines={1}>
                {item.food_name}
            </Text>

            <View className='flex-row gap-3'>
                <Text className='px-2 py-1 bg-cal-protein rounded text-white font-semibold text-sm'>{item.nutritionalInfo.calories.unit}: {item.nutritionalInfo.calories.value}</Text>
                <Text className='px-2 py-1 bg-cal-fats rounded text-white font-semibold text-sm'>Fats: {item.nutritionalInfo.fat.value}{item.nutritionalInfo.fat.unit}</Text>
                <Text className='px-2 py-1 bg-cal-carbs rounded text-white font-semibold text-sm'>Carbs: {item.nutritionalInfo.calories.value}{item.nutritionalInfo.carbs.unit}</Text>
            </View>

        </View>
    )
}