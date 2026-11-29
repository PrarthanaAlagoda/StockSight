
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

import { MaterialCommunityIcons } from '@expo/vector-icons';

export default function CodeScanner({ onScan, onClose, mode = 'qr' }) {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);
  const scanLock = useRef(false);

  const isQR = mode === 'qr';

  const barcodeTypes = isQR
    ? ['qr']
    : ['ean13', 'ean8', 'upc_a', 'upc_e', 'code128', 'code39', 'itf14'];

  const handleBarcodeScanned = ({ type, data }) => {
    if (scanLock.current) return;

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
        <Text style={styles.permissionText}>
          Checking camera permission...
        </Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.permissionTitle}>Camera Permission</Text>

        <Text style={styles.description}>
          StockSight needs camera access to scan
          {isQR ? ' shelf QR codes.' : ' product barcodes.'}
        </Text>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={requestPermission}
        >
          <Text style={styles.buttonText}>Allow Camera Access</Text>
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
        barcodeScannerSettings={{ barcodeTypes }}
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
      />

      <View style={styles.overlay}>
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={onClose}
          >
            <Text style={styles.closeText}>✕  Close</Text>
          </TouchableOpacity>

          <View style={styles.modeBadge}>
            <Text style={styles.modeText}>
              {isQR ? 'QR CODE SCANNER' : 'BARCODE SCANNER'}
            </Text>
          </View>
        </View>

        <View style={styles.scanContent}>
          <Text style={styles.scanTitle}>
            {isQR ? 'Scan Shelf Location' : 'Scan Product Barcode'}
          </Text>

          <Text style={styles.scanDescription}>
            {isQR
              ? 'Position the shelf QR code inside the frame'
              : 'Align the product barcode horizontally inside the frame'}
          </Text>

          <View
            style={[
              styles.scanFrame,
              isQR ? styles.qrFrame : styles.barcodeFrame,
            ]}
          >
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />

            {scanned && (
              <View style={styles.successOverlay}>
                <Text style={styles.successIcon}>✓</Text>
                <Text style={styles.successText}>Code detected</Text>
              </View>
            )}
          </View>

          <View style={styles.instructionCard}>
            <MaterialCommunityIcons
              name={isQR ? 'qrcode-scan' : 'barcode-scan'}
              size={28}
              color="#86EFAC"
            />

            <Text style={styles.instructionText}>
              {scanned
                ? 'Scan completed successfully'
                : isQR
                  ? 'Keep the QR code steady inside the frame'
                  : 'Make sure all barcode lines are visible'}
            </Text>
          </View>
        </View>

        <View style={styles.bottomArea}>
          {scanned ? (
            <TouchableOpacity
              style={styles.primaryButton}
              onPress={handleScanAgain}
            >
              <Text style={styles.buttonText}>↻  Scan Again</Text>
            </TouchableOpacity>
          ) : (
            <Text style={styles.bottomHint}>
              Hold your camera steady while scanning
            </Text>
          )}
        </View>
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
  permissionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#14532D',
  },
  permissionText: {
    color: '#64748B',
    fontSize: 15,
  },
  description: {
    textAlign: 'center',
    color: '#64748B',
    fontSize: 15,
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 55,
    paddingBottom: 35,
    backgroundColor: '#00000035',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  closeButton: {
    paddingVertical: 10,
    paddingRight: 10,
  },
  closeText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
  },
  modeBadge: {
    backgroundColor: '#FFFFFF22',
    borderWidth: 1,
    borderColor: '#FFFFFF55',
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 20,
  },
  modeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
  scanContent: {
    alignItems: 'center',
    width: '100%',
  },
  scanTitle: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '800',
    textAlign: 'center',
  },
  scanDescription: {
    color: '#E2E8F0',
    fontSize: 15,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 30,
    lineHeight: 22,
  },
  scanFrame: {
    position: 'relative',
    borderRadius: 18,
    borderWidth: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qrFrame: {
    width: 270,
    height: 270,
  },
  barcodeFrame: {
    width: '94%',
    height: 170,
  },
  corner: {
    position: 'absolute',
    width: 38,
    height: 38,
    borderColor: '#22C55E',
  },
  topLeft: {
    top: 0,
    left: 0,
    borderTopWidth: 5,
    borderLeftWidth: 5,
    borderTopLeftRadius: 15,
  },
  topRight: {
    top: 0,
    right: 0,
    borderTopWidth: 5,
    borderRightWidth: 5,
    borderTopRightRadius: 15,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderBottomWidth: 5,
    borderLeftWidth: 5,
    borderBottomLeftRadius: 15,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderBottomWidth: 5,
    borderRightWidth: 5,
    borderBottomRightRadius: 15,
  },
  successOverlay: {
    backgroundColor: '#14532D',
    paddingHorizontal: 22,
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
  successIcon: {
    color: '#86EFAC',
    fontSize: 32,
    fontWeight: 'bold',
  },
  successText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 15,
    marginTop: 4,
  },
  instructionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#000000AA',
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 28,
    gap: 12,
  },
  instructionText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    flexShrink: 1,
  },
  bottomArea: {
    minHeight: 55,
    justifyContent: 'center',
  },
  bottomHint: {
    color: '#FFFFFFCC',
    textAlign: 'center',
    fontSize: 13,
  },
  primaryButton: {
    backgroundColor: '#166534',
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginVertical: 10,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 16,
  },
  cancelText: {
    color: '#166534',
    fontWeight: '600',
    marginTop: 10,
  },
});
