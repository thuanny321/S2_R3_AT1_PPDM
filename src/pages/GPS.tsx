import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Button,
  ActivityIndicator,
} from "react-native";
import * as Location from "expo-location";

interface Coodernadas {
  latitude: number;
  longitude: number;
}

export default function GPS() {
  const [coordenadas, setCoordenadas] = useState<Coodernadas | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [mensagemErro, setMensagemErro] = useState("");

  async function buscarLocalizacao() {
    setCarregando(true);
    setMensagemErro("");
    try {
      const permissao = await Location.requestForegroundPermissionsAsync();
      if (permissao.status !== "granted") {
        setMensagemErro("Permissão de localização negada.");
        return;
      }
      const posicao = await Location.getCurrentPositionAsync({});
      setCoordenadas({
        latitude: posicao.coords.latitude,
        longitude: posicao.coords.longitude,
      });
    } catch (error) {
      setMensagemErro("Não foi possivel obter a localização.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Minha localização</Text>
      <Button title="Obter localização atual" onPress={buscarLocalizacao} />

      {carregando && <ActivityIndicator size="large" style={styles.espaco} />}
      {mensagemErro !== "" && <Text style={styles.erro}>{mensagemErro}</Text>}

      {coordenadas && (
        <View style={styles.caixa}>
          <Text style={styles.valor}>
            Latitude: {coordenadas.latitude.toFixed(6)}
          </Text>
          <Text style={styles.valor}>
            Longitude: {coordenadas.longitude.toFixed(6)}
          </Text>
        </View>
      )}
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
  espaco: {
    marginTop: 20,
  },
  erro: {
    marginTop: 20,
    color: "#dc2626",
    fontSize: 16,
  },
  caixa: {
    marginTop: 24,
    padding: 16,
    borderRadius: 10,
    backgroundColor: "#f1f5f9",
    width: "90%",
  },
  valor: {
    fontSize: 16,
    marginVertical: 3,
  },
});
