
import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';

import {
  CameraView,
  useCameraPermissions,
} from 'expo-camera';

export default function CodeScanner({ onScan, onClose, mode = 'qr' }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  // Prevent multiple scan callbacks immediately
  const scanLock = useRef(false);

  const barcodeTypes =
    mode === 'qr'
      ? ['qr']
      : [
          'ean13',
          'ean8',
          'upc_a',
          'upc_e',
          'code128',
          'code39',
          'itf14',
        ];

  const handleBarcodeScanned = ({ type, data }) => {
    // Ignore additional scans
    if (scanLock.current) return;

    // Lock immediately before React re-renders
    scanLock.current = true;
    setScanned(true);

    if (typeof onScan === 'function') {
      onScan({ type, data });
    }
  };

  const handleScanAgain = () => {
    scanLock.current = false;
    setScanned(false);
  };

  if (!permission) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#16A34A" />
        <Text>Checking camera permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Camera Permission</Text>

        <Text style={styles.description}>
          StockSight needs camera access to scan
          {mode === 'qr' ? ' shelf QR codes.' : ' product barcodes.'}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={requestPermission}
        >
          <Text style={styles.buttonText}>
            Allow Camera Access
          </Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={onClose}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFill}
        facing="back"
        barcodeScannerSettings={{
          barcodeTypes,
        }}
        onBarcodeScanned={
          scanned ? undefined : handleBarcodeScanned
        }
      />

      <View style={styles.overlay}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.closeText}>✕ Close</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.scanArea}>
          <View style={styles.scanFrame} />

          <Text style={styles.instruction}>
            {mode === 'qr'
              ? 'Scan the shelf QR code'
              : 'Scan the product barcode'}
          </Text>
        </View>

        {scanned && (
          <TouchableOpacity
            style={styles.button}
            onPress={handleScanAgain}
          >
            <Text style={styles.buttonText}>Scan Again</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  center: {
    flex: 1,
    backgroundColor: '#F3F7F3',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
    gap: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#14532D',
  },
  description: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 15,
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 25,
  },
  header: {
    marginTop: 45,
  },
  closeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  scanArea: {
    alignItems: 'center',
  },
  scanFrame: {
    width: 260,
    height: 260,
    borderWidth: 3,
    borderColor: '#22C55E',
    borderRadius: 20,
  },
  instruction: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 25,
    textAlign: 'center',
    backgroundColor: '#0009',
    padding: 12,
    borderRadius: 10,
  },
  button: {
    backgroundColor: '#166534',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginVertical: 15,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  cancelText: {
    color: '#166534',
    fontWeight: '600',
    marginTop: 10,
  },
});
