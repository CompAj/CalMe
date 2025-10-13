import { View, Text, KeyboardAvoidingView, Platform, TouchableOpacity, FlatList, } from 'react-native'
import React, { useState, useEffect } from 'react'
import ProgressBar from '../../components/ProgressBar';
import Ionicons from '@expo/vector-icons/Ionicons';
import index from '../(auth)';
import Item from '../../components/Item';
import { router } from 'expo-router';
export default function create() {

  const [items, setItems] = useState([
  ]);
  const [meals, setMeals] = useState([]);

  const addItem = () => {
    router.replace('/itemSelect')
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <View style={{ flex: 1, backgroundColor: "#FFFF", alignItems: "center" }}>
        {/* Header Componenet */}
        <View className='flex-row w-[80%] justify-between items-center mt-10'>
          <Text className='text-3xl font-bold'>Today</Text>
          <Text className='p-2 bg-cal-toggle-inactive rounded-full text-sm font-bold'>May 26, 2025</Text>
        </View>

        {/* Progress Bar */}
        <View className='w-[80%] mt-5 mb-5'>
          <ProgressBar progress={80} />
          <View className='flex-row w-full justify-between mt-2'>
            <Text className='text-sm font-bold color-cal-text-secondary'>1,664 calories</Text>
            <Text className='text-sm font-bold color-cal-text-secondary'>Goal: 2000</Text>
          </View>
        </View>

        {/* Section Divider */}
        <View className='w-full border-[0.5px]' />

        {/* List */}
        <View className='w-[80%] mt-5'>
          <Text className='text-xl font-bold'>Your Entries</Text>
        </View>

        <View style={{ flex: 1, width: "80%", marginBottom: 10 }}>
          <FlatList
          className='mt-2'
          contentContainerStyle={{gap: 10}}
            data={items}
            renderItem={({ item }) => {
              return (<Item item={item} />)
            }}

            keyExtractor={(item) => {
              return item.id
            }}

            ListEmptyComponent={() => {
              return (<Text>Empty Array</Text>)
            }}

          />
        </View>

        {/* Add buttons */}
        <View className='flex-row w-[80%] justify-around mb-10'>

          <TouchableOpacity className=' p-3 bg-cal-primary rounded-lg flex-row items-center justify-center' onPress={addItem}>
            <Text className='font-bold text-white text-lg'>Add Item</Text>
            <Ionicons className='pl-2' name='pizza-outline' color={"white"} size={20} />
          </TouchableOpacity>

          <TouchableOpacity className=' p-3 bg-[#574AE2] rounded-lg flex-row items-center justify-center'>
            <Text className='font-bold text-white text-lg'>Add Meal</Text>
            <Ionicons className='pl-2' name='fast-food-outline' color={"white"} size={20} />
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>

  )
}