import { LinearGradient } from 'expo-linear-gradient';
import {
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  Dimensions,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import Dumbell from '../../assets/dumbells.png';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import { useAuthStore } from '../../store/authStore.js';

export default function index() {
  const { width } = Dimensions.get("window");
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassowrd, setShowPassword] = useState(false);
  const { login, isLoading, checkAuth, user, logout } = useAuthStore();

  // Check Auth for pervious login

  // useEffect(() => {
  //   const authenticateUser = async () => {
  //     try {
  //       const isAuthenticated = await checkAuth();
  //       if (!user) {
  //         console.log("User not authenticated or session expired. Staying on login screen.");
  //         logout();
  //       } else {

  //         console.log("User authenticated, redirecting to home if not already there.");
  //       }
  //     } catch (error) {
  //       console.log("Authentication Error", error);
  //       logout();
  //     }
  //   };

  //   authenticateUser();
  // }, []);
  
  const handleLogin = async () => {
    const result = await login(email, password);
    if (!result.success) Alert.alert("Error", result.error);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <LinearGradient
        colors={["#FFFFFF", "#FFA4A4"]}
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }} // Force flex with inline style too
      >
        {/* Image Icon Container */}
        <View className="mb-5">
          <Image
            source={Dumbell}
            style={{
              width: width * 0.5,
              height: width * 0.5
            }}
            resizeMode='contain'
          />
        </View>

        {/* Card Container */}
        <View className="w-[90%] pb-10 bg-white rounded-[20px] items-center">
          <View className="w-full items-center pt-8">
            <Text className="text-[20px] font-bold color-cal-primary">Welcome Back</Text>
            <Text className="text-[12px] font-bold color-cal-tab-inactive pt-3">Sign in to continue your journey</Text>
          </View>

          {/* Input Fields */}
          <View className="w-full items-center mt-6">
            {/* Email Input */}
            <View className="mb-6 w-[85%]">
              <Text className='pb-2 font-bold text-[12px]'>Email</Text>
              <View className='w-full h-[50px] border-[0.2px] rounded-[10px] border-[#A0AEC0] bg-white shadow-sm elevation-2 flex-row items-center'>
                <View className="pl-4 mr-3">
                  <Ionicons name='mail-outline' size={20} color={"#E53E3E"} />
                </View>
                <TextInput
                  placeholder='Enter your email'
                  className="font-bold w-[100%]"
                  keyboardType='email-address'
                  autoCapitalize='none'
                  value={email}
                  onChangeText={setEmail}
                />
              </View>
            </View>

            {/* Password Input */}
            <View className='w-[85%]'>
              <Text className='pb-2 font-bold text-[12px]'>Password</Text>
              <View className='w-full h-[50px] border-[0.2px] rounded-[10px] border-[#A0AEC0] bg-white shadow-sm elevation-2 flex-row items-center'>
                <View className="pl-4 mr-3">
                  <Ionicons name='lock-closed-outline' size={20} color={"#E53E3E"} />
                </View>
                <TextInput
                  placeholder='Enter your password'
                  className="font-bold flex-1"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassowrd}
                  autoCapitalize='none'

                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassowrd)} className='px-2 mr-3'>
                  <Ionicons
                    name={showPassowrd ? "eye-outline" : 'eye-off-outline'}
                    size={20}
                    color={"#E53E3E"} />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Login Button */}
          <TouchableOpacity
            onPress={handleLogin}
            className="w-[85%] h-[50px] border-[#A0AEC0] bg-cal-toggle-active shadow-sm elevation-2 items-center justify-center rounded-[10px] mt-12"
            disabled={isLoading}
          >
            {isLoading ? (<ActivityIndicator color={'#FFFF'} />) : (<Text className="color-white font-bold text-[16px]">Login</Text>)}

          </TouchableOpacity>

          {/* Or Section */}
          <View className="w-[85%] h-4 flex-row items-center justify-center mt-4">
            <View className="flex-1 h-[0.5px] border border-cal-toggle-inactive"></View>
            <Text className="px-2 color-cal-text-muted font-bold text-[12px]">or</Text>
            <View className="flex-1 h-[0.5px] border border-cal-toggle-inactive"></View>
          </View>

          {/* Create New Account */}
          <TouchableOpacity
            onPress={() => {
              router.push('/signup');
            }}
            className="w-[85%] h-[50px] border-cal-btn-secondary border-[1px] bg-white shadow-sm elevation-2 items-center justify-center rounded-[10px] mt-5">
            <Text className="color-cal-btn-secondary font-bold text-[14px]">New Here? Create a new account</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
    </KeyboardAvoidingView>
  )
}