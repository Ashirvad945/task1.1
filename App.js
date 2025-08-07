// // App.js
// import React from "react";
// import { NavigationContainer } from "@react-navigation/native";
// import { createStackNavigator } from "@react-navigation/stack";

// import SplashScreen from "./src/screens/SplashScreen";
// import LoginScreen from "./src/screens/LoginScreen";
// import OTPScreen from "./src/screens/OTPScreen";
// import SignUpScreen from "./src/screens/SignUpScreen";
// import FinalSetupScreen from "./src/screens/FinalSetupScreen";
// import OwnerDetailScreen from "./src/screens/OwnerDetailScreen";
// import BusinessDetailScreen from "./src/screens/BusinessDetailScreen";
// import StoreDetailScreen from './src/screens/StoreDetailScreen';

// const Stack = createStackNavigator();

// export default function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator screenOptions={{ headerShown: false }}>
//         <Stack.Screen name="Splash" component={SplashScreen} />
//         <Stack.Screen name="Login" component={LoginScreen} />
//         <Stack.Screen name="OTP" component={OTPScreen} />
//         <Stack.Screen name="SignUp" component={SignUpScreen} />
//         <Stack.Screen name="FinalSetup" component={FinalSetupScreen} />
        
// // Inside your 
// <Stack.Screen name="OwnerDetail" component={OwnerDetailScreen} />
// <Stack.Screen name="BusinessDetail" component={BusinessDetailScreen} />
// <Stack.Screen name="StoreDetail" component={StoreDetailScreen} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }



// App.js
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

import SplashScreen from "./src/screens/SplashScreen";
import LoginScreen from "./src/screens/LoginScreen";
import OTPScreen from "./src/screens/OTPScreen";
import SignUpScreen from "./src/screens/SignUpScreen";
import FinalSetupScreen from "./src/screens/FinalSetupScreen";
import OwnerDetailScreen from "./src/screens/OwnerDetailScreen";
import BusinessDetailScreen from "./src/screens/BusinessDetailScreen";
import StoreDetailScreen from "./src/screens/StoreDetailScreen";

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="OTP" component={OTPScreen} />
        <Stack.Screen name="SignUp" component={SignUpScreen} />
        <Stack.Screen name="FinalSetup" component={FinalSetupScreen} />

        {/* Screens added for setup steps */}
        <Stack.Screen name="OwnerDetail" component={OwnerDetailScreen} />
        <Stack.Screen name="BusinessDetail" component={BusinessDetailScreen} />
        <Stack.Screen name="StoreDetail" component={StoreDetailScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
