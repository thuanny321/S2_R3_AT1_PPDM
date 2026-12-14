import { useRef, useState } from "react";
import { StyleSheet, Text, View, Image, Button, Alert } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as MediaLibrary from "expo-media-library";

export default function Camera() {
  const [permissaoCamera, pedirPermissaoCamera] = useCameraPermissions();
  const [permissaoGaleria, pedirPermissaoGaleria] = MediaLibrary.usePermissions(
    { writeOnly: true }
  );
  const [fotoCapturada, setFotoCapturada] = useState<string | null>(null);
  const cameraRef = useRef<CameraView>(null);

  async function capturar() {
    const foto = await cameraRef.current?.takePictureAsync();
    if (foto) {
      setFotoCapturada(foto.uri);
    }
  }

  async function salvarNaGaleria() {
    if (!fotoCapturada) return;
    try {
      if (!permissaoGaleria?.granted) {
        const resposta = await pedirPermissaoGaleria();
        if (!resposta.granted) {
          Alert.alert("Aviso", "Permissão negada para salvar na galeria.");
          return;
        }
      }
      await MediaLibrary.saveToLibraryAsync(fotoCapturada);
      Alert.alert("Sucesso", "Foto salva na galeria!");
    } catch (erro) {
      Alert.alert("Erro", "Não foi possível salvar a foto.");
    }
  }

  if (!permissaoCamera) {
    return <View style={styles.container} />;
  }

  if (!permissaoCamera.granted) {
    return (
      <View style={styles.centro}>
        <Text style={styles.texto}>
          Precisamos de permissão para usar a câmera.
        </Text>
        <Button title="Permitir câmera" onPress={pedirPermissaoCamera} />
      </View>
    );
  }

  if (fotoCapturada) {
    return (
      <View style={styles.centro}>
        <Image source={{ uri: fotoCapturada }} style={styles.foto} />
        <Button title="Salvar na galeria" onPress={salvarNaGaleria} />
        <View style={styles.espaco} />
        <Button
          title="Tirar outra foto"
          onPress={() => setFotoCapturada(null)}
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} ref={cameraRef} facing="back" />
      <View style={styles.rodape}>
        <Button title="Capturar" onPress={capturar} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  camera: {
    flex: 1,
  },
  rodape: {
    padding: 20,
    backgroundColor: "#fff",
  },
  centro: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "#fff",
  },
  texto: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 16,
  },
  foto: {
    width: 300,
    height: 400,
    borderRadius: 10,
    marginBottom: 16,
  },
  espaco: {
    height: 10,
  },
});
