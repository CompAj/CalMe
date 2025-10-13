import { View, Text, Modal, TextInput, TouchableOpacity } from 'react-native'
import React, { useState, useEffect } from 'react'
import { Ionicons } from '@expo/vector-icons';
import { useAuthStore } from '../../store/authStore';

export default function ItemInfoModal({ item, visible }) {
    const { apiToken } = useAuthStore();
    const [curritem, setCurrItem] = useState('');

    const fetchItem = async () => {

        try {
            const response = await fetch('http://localhost:3000/api/items/get_item', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    token: apiToken,
                    itemID: item.food_id
                })

            })

            const data = await response.json();
            console.log(data.data.food)
            const food = data.data.food;
            setCurrItem(food);
        } catch (error) {
            console.log("Error could not fetch", error);
        }
    }

    useEffect(() => { fetchItem() }, []);


    const addItem = async () => {

    }

    return (
        <Modal visible={visible}>
            <View className='flex-1 justify-center items-center'>
                {/* Card Container */}
                <View className='p-5 bg-white shadow-sm rounded-3xl w-[90%] justify-center items-center gap-5'>
                    <Text className='text-lg font-bold text-cal-text'>{item.food_name}</Text>
                    
                </View>
            </View>
        </Modal>
    )
}