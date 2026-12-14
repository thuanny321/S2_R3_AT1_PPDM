import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { Accelerometer } from "expo-sensors";

export default function AccelerometerPage() {
  const [movimento, setMovimento] = useState({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    Accelerometer.setUpdateInterval(100);
    const assinatura = Accelerometer.addListener(setMovimento);

    return () => assinatura.remove();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Movimento do aparelho</Text>
      <View style={styles.caixa}>
        <Text style={styles.valor}>Eixo x: {movimento.x.toFixed(2)}</Text>
        <Text style={styles.valor}>Eixo y: {movimento.y.toFixed(2)}</Text>
        <Text style={styles.valor}>Eixo z: {movimento.z.toFixed(2)}</Text>
      </View>
      <Text style={styles.dica}>
        Mexa o celular para ver os valores mudando.
      </Text>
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
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  caixa: {
    padding: 20,
    borderRadius: 10,
    backgroundColor: "#f1f5f9",
    width: "80%",
  },
  valor: {
    fontSize: 20,
    marginVertical: 4,
  },
  dica: {
    marginTop: 20,
    color: "#64748b",
  },
});
