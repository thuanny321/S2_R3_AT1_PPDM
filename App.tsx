import { NavigationContainer } from "@react-navigation/native";
// import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Home from "./src/pages/Home";
import GPS from "./src/pages/GPS";
import Camera from "./src/pages/Camera";
import Accelerometer from "./src/pages/Accelerometer";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRoutesName="Home">
        <Stack.Screen
          name="Home"
          componet={Home}
          options={{ title: "Diario de Viagem " }}
        />
        <Stack.Screen
          name="Camera"
          component={Camera}
          options={{ title: "Camera" }}
        />
        <Stack.Screen
          name="GPS"
          component={GPS}
          options={{ title: "Localização" }}
        />
        <Stack.Screen
          name="Accelerometer"
          component={Accelerometer}
          options={{ title: "Movimento" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
