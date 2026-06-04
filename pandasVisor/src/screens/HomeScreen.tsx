import { View, Text } from "react-native";
import { auth } from "../services/firebase";

export default function HomeScreen() {
    return (
        <View>
            <Text>Bem-vindo</Text>
            <Text>{auth.currentUser?.email}</Text>
        </View>
    );
}