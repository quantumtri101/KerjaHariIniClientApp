import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, Text, View, Dimensions, TouchableNativeFeedback, TouchableOpacity, Image } from 'react-native';
// import { Camera, FlashMode } from 'expo-camera';
// import { Stack, useRouter } from 'expo-router';
import Camera from 'react-native-vision-camera';
import { Header } from '../../components'
import { SIZES } from '../../constants';
// import { MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons'
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import image from '../../constants/image';
import AsyncStorage from '@react-native-async-storage/async-storage';
// import * as MediaLibrary from 'expo-media-library'
// import { BarCodeScanner } from 'expo-barcode-scanner';

export default function RecruitScanQR(props) {
  // const router = useRouter()
	const device = useCameraDevice('back')
  const [hasCameraPermission, setHasCameraPermission] = useState(null);
  const [hasMediaLibraryPermission, setHasMediaLibraryPermission] = useState(null);
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [cameraType, setCameraType] = useState(Camera.Constants.Type.back);
  const [flashMode, setFlashMode] = useState(false);
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  // const [scanned, setScanned] = useState(false);

  const cameraRef = useRef()
	const codeScanner = useCodeScanner({
		codeTypes: ['qr', 'ean-13'],
		onCodeScanned: (codes) => {
			console.log(`Scanned ${codes.length} codes!`)
		}
	})

  useEffect(() => {
    // (async () => {
    //   const { status } = await Camera.requestCameraPermissionsAsync();
    //   setHasCameraPermission(status);
    // })();
    (async () => {
      const cameraPermission = await Camera.requestCameraPermissionsAsync();
      const mediaLibraryPermission = await MediaLibrary.requestPermissionsAsync();
      const barcodeScannerPermission = await BarCodeScanner.requestPermissionsAsync();
      setHasCameraPermission(cameraPermission.status === "granted");
      setHasMediaLibraryPermission(mediaLibraryPermission.status === "granted");
      setHasPermission(barcodeScannerPermission === 'granted');
    })();
    const getBarCodeScannerPermissions = async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    }
    getBarCodeScannerPermissions();
  }, []);

  const handleCapture = async () => {
    if (cameraRef.current) {
      const photo = await cameraRef.current.takePictureAsync(options = { base64: true });
      setCapturedPhoto(photo);
      // AsyncStorage.setItem('id_image_base64', photo.base64)
    }
  };


  const handleBarCodeScanned = ({ type, data }) => {
    setScanned(true);
    alert(`Bar code with type ${type} and data ${data} has been scanned!`);
  };

  const confirmCapture = async () => {
    const asset = await MediaLibrary.createAssetAsync(capturedPhoto.uri)
    await AsyncStorage.setItem('id_image', JSON.stringify(asset))
    // await MediaLibrary.saveToLibraryAsync(capturedPhoto.uri)
		props.navigation.navigate('Resume', {screen: 'FaceRecognition', params: {}})
    // router.push('/resume/faceRecognition')
  }

  if (hasCameraPermission === null) {
    return <View />;
  }

  if (hasCameraPermission === false) {
    return <Text>No access to camera</Text>;
  }

  const { width, height } = Dimensions.get('window');

  return (
    <View style={styles.container}>
      {/* <Stack.Screen
        options={{ header: () => null }}
      /> */}
      <Header backButton title={'Scan Kode QR'} navigation={props.navigation}/>
      <Camera
        style={styles.camera}
        type={cameraType}
				device={device}
        ratio={'4:2'}
        flashMode={flashMode}
        ref={cameraRef}
				codeScanner={codeScanner}
        barCodeScannerSettings={{
          barCodeTypes: [BarCodeScanner.Constants.BarCodeType.qr],
        }}
        onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
      >
        {/* <View style={{ position: 'absolute', bottom: 0, flexDirection: 'row', width: width, justifyContent: 'space-between', padding: SIZES.xxLarge, alignItems: 'center' }}>
          <View style={{ height: 60, width: 60, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', borderRadius: 8, opacity: 0 }}>
            <TouchableOpacity onPress={() => { }}>
              <Image source={image.headerLogo} resizeMode='center' />
            </TouchableOpacity>
          </View>
          <View style={[styles.captureButton, { height: 100, width: 100 }]}>
            <TouchableNativeFeedback onPress={() => handleCapture()}>
              <View style={{ backgroundColor: 'white', flex: 1, borderRadius: 100 }} />
            </TouchableNativeFeedback>
          </View>
          <View style={styles.captureButton}>
            <TouchableNativeFeedback onPress={() => setFlashMode(flashMode == FlashMode.torch ? FlashMode.off : FlashMode.torch)}>
              <View style={{ backgroundColor: 'white', flex: 1, borderRadius: 30, alignItems: 'center', justifyContent: 'center' }}>
                <MaterialCommunityIcons name={flashMode == FlashMode.torch ? 'flashlight-off' : 'flashlight'} size={24} />
              </View>
            </TouchableNativeFeedback>
          </View>
        </View> */}
      </Camera>
      <View style={{ width: width - SIZES.medium * 10, aspectRatio: 1, borderWidth: 3, borderColor: 'white', position: 'absolute', borderRadius: 16 }}>
      </View>
      {/* {capturedPhoto ? (
        <>
          <View style={styles.camera}>
            <Image source={{ uri: capturedPhoto.uri }} style={styles.previewImage} />
            <View style={{ position: 'absolute', bottom: 0, flexDirection: 'row', width: width, justifyContent: 'space-between', padding: SIZES.xxLarge, alignItems: 'center' }}>
              <View style={[styles.captureButton, { height: 80, width: 80 }]}>
                <TouchableNativeFeedback onPress={() => setCapturedPhoto(null)}>
                  <View style={{ backgroundColor: 'white', flex: 1, borderRadius: 40, alignItems: 'center', justifyContent: 'center' }}>
                    <MaterialCommunityIcons name={'close'} size={32} />
                  </View>
                </TouchableNativeFeedback>
              </View>
              <View style={[styles.captureButton, { height: 80, width: 80 }]}>
                <TouchableNativeFeedback onPress={() => confirmCapture()}>
                  <View style={{ backgroundColor: 'white', flex: 1, borderRadius: 40, alignItems: 'center', justifyContent: 'center' }}>
                    <MaterialCommunityIcons name={'check'} size={32} />
                  </View>
                </TouchableNativeFeedback>
              </View>
            </View>
          </View>
        </>
      )
        :
        (
          <>
            <Camera style={styles.camera} type={cameraType} ratio={'4:2'} flashMode={flashMode} ref={cameraRef}>
              <View style={{ position: 'absolute', bottom: 0, flexDirection: 'row', width: width, justifyContent: 'space-between', padding: SIZES.xxLarge, alignItems: 'center' }}>
                <View style={{ height: 60, width: 60, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', borderRadius: 8, opacity: 0 }}>
                  <TouchableOpacity onPress={() => { }}>
                    <Image source={image.headerLogo} resizeMode='center' />
                  </TouchableOpacity>
                </View>
                <View style={[styles.captureButton, { height: 100, width: 100 }]}>
                  <TouchableNativeFeedback onPress={() => handleCapture()}>
                    <View style={{ backgroundColor: 'white', flex: 1, borderRadius: 100 }} />
                  </TouchableNativeFeedback>
                </View>
                <View style={styles.captureButton}>
                  <TouchableNativeFeedback onPress={() => setFlashMode(flashMode == FlashMode.torch ? FlashMode.off : FlashMode.torch)}>
                    <View style={{ backgroundColor: 'white', flex: 1, borderRadius: 30, alignItems: 'center', justifyContent: 'center' }}>
                      <MaterialCommunityIcons name={flashMode == FlashMode.torch ? 'flashlight-off' : 'flashlight'} size={24} />
                    </View>
                  </TouchableNativeFeedback>
                </View>
              </View>
            </Camera>
            <View style={{ width: width - 48, aspectRatio: 850 / 520, borderWidth: 3, borderColor: 'white', position: 'absolute', borderRadius: 16 }}>
            </View>
          </>
        )} */}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  camera: {
    flex: 1,
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  captureButton: {
    width: 60,
    height: 60,
    // backgroundColor: 'white',
    borderRadius: 100,
    borderWidth: 3,
    borderColor: 'white',
    padding: 2,
    overflow: 'hidden',
  },
  previewImage: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
});