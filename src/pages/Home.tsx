import { useEffect, useState } from "react";
import { StyleSheet, Text, View, Button } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { Accelerometer } from "expo-sensors";

export default function Home() {
  const navigation = useNavigation<any>();
  const [Movimento, setMovimento] = useState({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    Accelerometer.setUpdateInterval(1200);
    const assinatura = Accelerometer.addListener(setMovimento);
    return () => assinatura.remove();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Diario de Viagem</Text>

      <Button
        title="Tirar foto"
        onPress={() => navigation.navigate("Camera")}
      />
      <View style={styles.espaco} />
      <Button
        title="Obter localização"
        onPress={() => navigation.navigate("GPS")}
      />
      <View style={styles.espaco} />
      <Button
        title="Ver acelerometro"
        onPress={() => navigation.navigate("Accelerometer")}
      />

      <View style={styles.caixa}>
        <Text style={styles.subtitulo}>Acelerometro (tempo real)</Text>
        <Text> X: {Movimento.x.toFixed(2)}</Text>
        <Text> y: {Movimento.x.toFixed(2)}</Text>
        <Text> z: {Movimento.x.toFixed(2)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 24,
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 6,
  },
  espaco: {
    height: 10,
  },
  caixa: {
    marginTop: 30,
    padding: 16,
    borderRadius: 10,
    backgroundColor: "#f1f5f9",
    width: "80%",
  },
});
