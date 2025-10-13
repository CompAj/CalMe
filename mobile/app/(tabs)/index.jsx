import { View, Text, KeyboardAvoidingView, Platform } from 'react-native'
import React, { useEffect, useState } from 'react'
import { LinearGradient } from 'expo-linear-gradient';
import { CircularProgressBase } from 'react-native-circular-progress-indicator';
import ProgressBar from '../../components/ProgressBar';
import { useAuthStore } from '../../store/authStore.js';
import { use } from 'react';
import { router } from 'expo-router';


import { InteractionManager } from 'react-native';

export default function index() {
  const percentage = 80;
  const { token } = useAuthStore();
  const [stats, setStats] = useState({
    progress: 0,
    remaining: 0,
    overflow: 0,
    calories: 0,
    proteins: 0,
    carbs: 0,
    fats: 0,
    proteinPerc: 0,
    carbsPerc: 0,
    fatsPerc: 0,
  });

  {/* Temp to work on create tab */ }
  // useEffect(() => {
  //   const task = InteractionManager.runAfterInteractions(() => {
  //     router.replace('/itemSelect');
  //   });

  //   return () => task.cancel(); // clean up
  // }, [])

  useEffect(() => {

    if (!token) return;

    const fetchStats = async () => {
      try {
        const response = await fetch(
          'http://localhost:3000/api/history/dailyTotal',
          {
            method: "GET",
            headers: { Authorization: `Bearer ${token}` }
          });

        const data = await response.json();
        if (!response.ok) throw new Error(data.message || "Failed to fetch Stats");

        const dailyTotal = data.dailyTotal;
        const progress = Math.floor((dailyTotal.calories / 2500) * 100);
        const remaining = Math.max(2500 - dailyTotal.calories, 0);
        const overflow = Math.max(dailyTotal.calories - 2500, 0);
        const fatsPerc = Math.floor((dailyTotal.fats / 70) * 100);
        const proteinPerc = Math.floor((dailyTotal.proteins / 100) * 100);
        const carbsPerc = Math.floor((dailyTotal.carbs / 250) * 100);

        setStats({
          calories: dailyTotal.calories,
          progress,
          remaining,
          overflow,
          proteins: dailyTotal.proteins,
          fats: dailyTotal.fats,
          carbs: dailyTotal.carbs,
          fatsPerc,
          proteinPerc,
          carbsPerc,
        })

      } catch (error) {
        console.log("Error in fetch request", error);
      }
    }

    fetchStats();
  }, [token]);


  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <View style={{ flex: 1, backgroundColor: "#FFFF" }} className='items-center'>
        {/* Title */}
        <Text className='mt-10 text-3xl font-semibold color-cal-primary'> Welcome Back 👋</Text>

        {/* Calorie Widget */}
        <View className='mt-10 w-[80%] p-5 rounded-[10px] shadow-sm bg-white border-[#E4E4E4] border-[1px] items-center'>
          <Text className='font-bold text-3xl color-cal-text-secondary'>Calories</Text>

          {/* Progress Bar */}
          <View className='mt-10'>
            <CircularProgressBase
              activeStrokeWidth={14}
              inActiveStrokeWidth={10}
              inActiveStrokeOpacity={0.2}
              value={stats.progress}
              radius={60}
              activeStrokeColor={'#38A169'}
              inActiveStrokeColor={'#38A169'}
            >
              <Text style={{ fontSize: 18, fontWeight: 'bold', color: '#38A169' }}>
                {stats.progress}%
              </Text>
            </CircularProgressBase>
          </View>

          {/* Stats */}
          <View className='w-full flex-row items-center justify-evenly mt-10'>
            <View className='items-center'>
              <Text className='font-bold text-cal-progress-good'>{stats.calories}</Text>
              <Text className='font-semibold color-cal-text-muted'>Consumed</Text>
            </View>

            <View className='items-center'>
              <Text className='font-bold text-[#5D98DB]'>{stats.remaining}</Text>
              <Text className='font-semibold color-cal-text-muted'>Remaining</Text>
            </View>

            <View className='items-center'>
              <Text className='font-bold text-[#EE4B2B]'>{stats.overflow}</Text>
              <Text className='font-semibold color-cal-text-muted'>Overflow</Text>
            </View>
          </View>
        </View>

        {/* Macro Nutrients */}
        <View className='mt-10 w-[80%] p-5 rounded-[10px] shadow-sm bg-white border-[#E4E4E4] border-[1px]'>
          <Text className='text-2xl font-semibold color-cal-text-secondary'>Macro Nutrients</Text>
          <View className='w-full mt-5'>
            <View className='w-full flex-row justify-between mb-3'>
              <Text className='text-[16px] font-semibold color-cal-protein'>Protien</Text>
              <Text> {stats.proteins}g/160g</Text>
            </View>
            <ProgressBar progress={stats.proteinPerc} inActiveColor={"#A0AEC0"} activeColor={"#E53E3E"} height={5} />
          </View>


          <View className='w-full mt-5'>
            <View className='w-full flex-row justify-between mb-3'>
              <Text className='text-[16px] font-semibold color-cal-carbs'>Carbs</Text>
              <Text> {stats.carbs}g/160g</Text>
            </View>
            <ProgressBar progress={stats.carbsPerc} inActiveColor={"#A0AEC0"} activeColor={"#ED8936"} height={5} />
          </View>


          <View className='w-full mt-5'>
            <View className='w-full flex-row justify-between mb-3'>
              <Text className='text-[16px] font-semibold color-cal-fats'>Fats</Text>
              <Text> {stats.fats}g/160g</Text>
            </View>
            <ProgressBar progress={stats.fatsPerc} inActiveColor={"#A0AEC0"} activeColor={"#D69E2E"} height={5} />
          </View>
        </View>
      </View>


    </KeyboardAvoidingView>
  )
}