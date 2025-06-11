import { Stack, Link, Redirect } from 'expo-router';
import { View, Text } from 'react-native';

export default function Home() {

  return <Redirect href="(auth)"/>
  // return (
  //   <View className='flex-1 justify-center items-center'>
  //     <Text> This is the hom page</Text>
  //     <Link href='(auth)/'>Login</Link>
  //     <Link href='(auth)/signup'>Signup</Link>
  //   </View>
  // );
}
