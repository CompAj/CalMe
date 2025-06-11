import { View, Text, KeyboardAvoidingView, Platform, TouchableOpacity, ActivityIndicator, TextInput, Alert } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react'
import { router } from 'expo-router';
import { useAuthStore } from '../../store/authStore';

export default function signup() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassowrd, setShowPassword] = useState(false);
  const { user, isLoading, register } = useAuthStore();
  const handleSignUp = async () => {
    const result = await register(username, email, password);
    if (!result.success) Alert.alert("Error", result.error);
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <LinearGradient
        colors={["#FFFFFF", "#FFA4A4"]}
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }} // Force flex with inline style too
      >
        {/* Card */}
        <View className="w-[90%] pb-10 bg-white rounded-[20px] shadow-md shadow-[#E53E3E]/40 elevation-md items-center">
          {/* Inner Content */}
          <View className='pt-10 w-[100%] items-center'>
            {/* Header */}
            <View className='flex-row justify-center items-center'>
              <Text className='text-[30px] font-semibold text-cal-primary'>
                CalMe
              </Text>
              <Ionicons name='flame' size={30} color={'#E53E3E'} />
            </View>
            <Text className=' text-cal-text-muted font-bold mt-3 text-[14px]'>Sign up to start tracking your journey</Text>

            {/* Input Section */}
            <View className='w-[100%] mt-10 items-center'>

              {/* Username Input */}
              <View className='w-[85%]'>
                <Text className='mb-4 font-bold text-[12px]'>Full Name</Text>
                <View className='w-full h-[50px] bg-white shadow-sm rounded-[10px] flex-row items-center border-[0.2px] border-cal-text-muted'>
                  <Ionicons name='person-outline' size={18} className='pl-4' color={'#E53E3E'} />
                  <TextInput
                    placeholder='Enter your username'
                    className='ml-3'
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize='none'

                  />
                </View>
              </View>

              {/* Email Input */}
              <View className='w-[85%] mt-8'>
                <Text className='mb-4 font-bold text-[12px]'>Email</Text>
                <View className='w-full h-[50px] shadow-sm bg-white rounded-[10px] border-[0.2px] border-cal-text-muted flex-row items-center'>
                  <Ionicons name='mail-outline' size={18} className='pl-4' color={'#E53E3E'} />
                  <TextInput
                    placeholder='Enter your email'
                    className='ml-3'
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize='none'

                  />
                </View>
              </View>

              {/* Password Input */}
              <View className='w-[85%] mt-8'>
                <Text className='mb-4 font-bold text-[12px]'>Password</Text>
                <View className='w-full h-[50px] shadow-sm bg-white rounded-[10px] border-[0.2px] border-cal-text-muted flex-row items-center'>
                  <Ionicons name='lock-closed-outline' size={18} className='pl-4' color={'#E53E3E'} />
                  <TextInput
                    placeholder='Enter your password'
                    className='ml-3 flex-1'
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassowrd}
                    autoCapitalize='none'
                  />
                  <TouchableOpacity className='px-2 mr-2' onPress={() => setShowPassword(!showPassowrd)}>
                    <Ionicons
                      name={showPassowrd ? "eye-outline" : 'eye-off-outline'}
                      size={20}
                      color={"#E53E3E"} />
                  </TouchableOpacity>
                </View>
              </View>

              {/* Sign Up Button */}
              <TouchableOpacity
                onPress={handleSignUp}
                className="w-[85%] h-[50px] border-[#A0AEC0] bg-cal-toggle-active shadow-sm elevation-2 items-center justify-center rounded-[10px] mt-12"
                disabled={isLoading}
              >
                {isLoading ? (<ActivityIndicator color={'#FFFF'} />) : (<Text className="color-white font-bold text-[16px]">Sign Up</Text>)}

              </TouchableOpacity>

              {/* Or section */}
              <View className="w-[85%] h-4 flex-row items-center justify-center mt-4">
                <View className="flex-1 h-[0.5px] border border-cal-toggle-inactive"></View>
                <Text className="px-2 color-cal-text-muted font-bold text-[12px]">or</Text>
                <View className="flex-1 h-[0.5px] border border-cal-toggle-inactive"></View>
              </View>

              {/* Sign In Button */}
              {/* Create New Account */}
              <TouchableOpacity
                onPress={() => {
                  router.back();
                }}
                className="w-[85%] h-[50px] border-cal-btn-secondary border-[1px] bg-white shadow-sm elevation-2 items-center justify-center rounded-[10px] mt-5">
                <Text className="color-cal-btn-secondary font-bold text-[14px]">Have an Account? Login</Text>
              </TouchableOpacity>

            </View>
          </View>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  )
}