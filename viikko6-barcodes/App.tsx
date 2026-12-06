import {
  BarcodeScanningResult,
  CameraView,
  useCameraPermissions
} from "expo-camera";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, SafeAreaView, StyleSheet, Text, View } from "react-native";

export default function App() {
  // Hook tarkistaa kameran käyttöluvan ja tarjoaa luvan pyyntäävän funktion
  const [permission, requestPermission] = useCameraPermissions();
  // Luettu viivakoodi tallennetaan tilamuuttujaan
  const [barcode, setBarcode] = useState("");

  // Lupa pitää tarkistaa ennen kameran avaamista
  if (!permission) {
    // Odotetaan, kunnes käyttöluvan tila on saatu käyttöön
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    // Kameraa ei näytetä ennen käyttäjän antamaa lupaa
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.message}>Sovellus tarvitsee kameran käyttöoikeuden</Text>
        <Pressable style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Salli kamera</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  // EAN-koodin data on numeerinen merkkijono
  function handleBarcodeScanned(result: BarcodeScanningResult) {
    // Viivakoodin tuloksesta talletetaan vain haluttu numerotieto
    setBarcode(result.data);
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <View style={styles.header}>
        <Text style={styles.title}>EAN-viivakoodin lukija</Text>
      </View>
      {/* Kamera lukee vain EAN-8- ja EAN-13-viivakoodeja */}
      <CameraView
        style={styles.camera}
        facing="back"
        barcodeScannerSettings={{
          // Tehtävässä luetaan EAN-8- ja EAN-13-viivakoodeja
          barcodeTypes: ["ean8", "ean13"]
        }}
        // Tunnistus pysäytetään tuloksen jälkeen, jotta sama koodi ei päivity jatkuvasti
        onBarcodeScanned={barcode ? undefined : handleBarcodeScanned}
      >
        {!barcode && (
          <View style={styles.scanFrame}>
            <Text style={styles.scanText}>Kohdista viivakoodi kehykseen</Text>
          </View>
        )}
      </CameraView>
      <View style={styles.resultContainer}>
        <Text style={styles.resultLabel}>Viivakoodin numero</Text>
        {/* Näytetään tulos tai ilmoitus ennen ensimmäistä lukua */}
        <Text style={styles.result}>{barcode || "Ei viivakoodia"}</Text>
        {barcode ? (
          // Tyhjentäminen käynnistää viivakoodin tunnistuksen uudelleen
          <Pressable style={styles.button} onPress={() => setBarcode("")}>
            <Text style={styles.buttonText}>Lue uusi koodi</Text>
          </Pressable>
        ) : null}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827"
  },
  header: {
    paddingVertical: 18,
    alignItems: "center",
    backgroundColor: "#2563eb"
  },
  title: {
    color: "#ffffff",
    fontSize: 20,
    fontWeight: "bold"
  },
  camera: {
    flex: 1
  },
  scanFrame: {
    flex: 1,
    marginHorizontal: 36,
    marginVertical: 100,
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: 16,
    borderWidth: 3,
    borderColor: "#ffffff"
  },
  scanText: {
    color: "#ffffff",
    backgroundColor: "#00000099",
    padding: 8
  },
  resultContainer: {
    minHeight: 170,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    backgroundColor: "#ffffff"
  },
  resultLabel: {
    color: "#4b5563",
    fontSize: 14
  },
  result: {
    marginVertical: 10,
    color: "#111827",
    fontSize: 28,
    fontWeight: "bold"
  },
  message: {
    marginHorizontal: 24,
    marginBottom: 20,
    color: "#ffffff",
    fontSize: 18,
    textAlign: "center"
  },
  button: {
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 6,
    backgroundColor: "#2563eb"
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "bold"
  },
});
