import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SplashScreen from "../screens/SplashScreen";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import HomeScreen from "../screens/HomeScreen";
import NameListScreen from "../screens/NameListScreen";
import AddItemScreen from "../screens/ListScreen";
import ViewListScreen from "../screens/ViewListScreen";
import db from "../screens/db";

import { RootStackParamList } from "./types";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
      >
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Cadastro" component={RegisterScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="NomearLista" component={NameListScreen} />
        <Stack.Screen name="AddItems" component={AddItemScreen} />
        <Stack.Screen name="VerLista" component={ViewListScreen} />
        <Stack.Screen name="Banco" component={db} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}