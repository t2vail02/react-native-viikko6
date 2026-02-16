import { CameraView, CameraType, useCameraPermissions } from "expo-camera";
import { useState } from "react";
import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState<Boolean>(true);
  const [scanData, setScanData] = useState<string>('');

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>
          We need your permission to show the camera
        </Text>
        <Button onPress={requestPermission} title="grant permission" />
      </View>
    );
  }

  function handleScan({ data }: {data: string }) {
    setScanned(true);
    setScanData(data);
  }

 

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        onBarcodeScanned={scanned ? undefined : handleScan}
      />
      <View style={styles.buttonContainer}>
        
        {scanned && (
          <TouchableOpacity onPress={() => setScanned(false)} style={styles.button}>
            <Text style={styles.buttonText}>Scan</Text>
          </TouchableOpacity>
        )}
        
      </View>
      <View style={styles.scanDataContainer}>
        {scanData ? <Text style={styles.scanText}>Barcode: {scanData}</Text> : null}
      </View>
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  message: {
    textAlign: "center",
    paddingBottom: 10,
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 64,
    flexDirection: "row",
    backgroundColor: "transparent",
    width: "100%",
    paddingHorizontal: 64,
  },
  button: {
    flex: 1,
    alignItems: "center",
    borderColor: "red",
    borderWidth: 1,
    borderRadius: 5,
    padding: 10,
    backgroundColor: "red",
  },
  buttonText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  scanText: {
    fontSize: 18,
    color: "white",
  },
  scanDataContainer: {
    position: "absolute",
    top: 64,
    width: "80%",
    paddingHorizontal: 64,
    alignSelf: 'center',
    backgroundColor: 'rgba(0,0,0, 0.5)',

  },
});
