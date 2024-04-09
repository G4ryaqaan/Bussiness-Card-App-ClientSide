import React, { useState } from 'react';
import { StyleSheet, View, Alert, Text } from 'react-native';
import { RNCamera, BarCodeReadEvent } from 'react-native-camera';
import Kierenhomepage from './othersProfile'; // Importing WorkingQR component


const QRCodeScanner: React.FC = () => {
  const [barcodes, setBarcodes] = useState<string[]>([]);
  const [scanned, setScanned] = useState<boolean>(false);

  const barcodeRecognized = (event: BarCodeReadEvent) => {
    if (!scanned && event.data) {
      const barcodeData = event.data;
      setBarcodes(prevBarcodes => [...prevBarcodes, barcodeData]);
      Alert.alert(
        'Scanned Data',
        barcodeData,
        [{ text: 'Okay', onPress: () => setScanned(true), style: 'cancel' }],
        { cancelable: false }
      );
    }
  };

  const renderBarcodes = () => (
    <View>{barcodes.map((barcode, index) => <Text key={index}>{barcode}</Text>)}</View>
  );

  // Conditional rendering based on scanned state
  if (scanned) { // If scanned, render the ARScreen
    return <Kierenhomepage />;
  }

  // If not scanned, render the QRCode scanner
  return (
    <View style={styles.container}>
      <RNCamera
        style={styles.scanner}
        onBarCodeRead={barcodeRecognized}
      >
        {renderBarcodes()}
      </RNCamera>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: 'black'
  },
  scanner: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center'
  }
});

export default QRCodeScanner;