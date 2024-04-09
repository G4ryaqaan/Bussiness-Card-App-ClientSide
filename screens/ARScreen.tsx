import React, { useState } from 'react';
import {
  Viro360Image,
  ViroAmbientLight,
  ViroARScene,
  ViroARSceneNavigator,
  ViroBox,
  ViroMaterials,
  ViroARImageMarker,
  ViroARTrackingTargets
} from "@viro-community/react-viro";
import { StyleSheet } from "react-native";
import { handleTrackingUpdated } from "./android/app/src/utils/handleTrackingUpdated";


import { Button, View, Text, PermissionsAndroid, Platform } from 'react-native';
import AudioRecorderPlayer from 'react-native-audio-recorder-player';
import axios from 'axios';
import Sound from 'react-native-sound';

// Define a material with a single texture
ViroMaterials.createMaterials({
  allSides: {
    diffuseTexture: require('./assets/test3.png'), // Path to the image for all sides
  },
});

const HelloWorldSceneAR = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [path, setPath] = useState('');



  
const audioRecorderPlayer = new AudioRecorderPlayer();
const [about, setAbout] = useState("I'm John McNamara, a client of IBM Team A. I love the application they've createds");

const startsound = async () => {
  try{
    const audioUrl = 'http://10.68.192.123:8080/api/text';

    const response = await axios.post(audioUrl, {
      text: "Hello how may i help you today?"
    }); 

    if (response.data.filename) {
      var sound = new Sound(audioUrl, '', (error) => {
        if (error) {
          console.log('Failed to load the sound', error); 
          return;
        }
        sound.play((success) => {
          if (success) {
            console.log('Successfully finished playing');

            playSound();
          } else {
            console.log('Playback failed due to audio decoding errors');
          }
          sound.release();
        });
      });
    }
  } catch (error){
    console.log('Error:', error);
  }
};


const playSound = async () => {
  try{
    const audioUrl = 'http://10.68.192.123:8080/api/text';

    const response = await axios.post(audioUrl, {
      text: about
    }); 

    if (response.data.filename) {
      var sound = new Sound(audioUrl, '', (error) => {
        if (error) {
          console.log('Failed to load the sound', error);
          return;
        }
        sound.play((success) => {
          if (success) {
            console.log('Successfully finished playing');
          } else {
            console.log('Playback failed due to audio decoding errors');
          }
          sound.release();
        });
      });
    }
  } catch (error){
    console.log('Error:', error);
  }
};

var count=0;

if (count == 0 ){
  startsound();
  count++
}






  const onStartRecord = async () => {    
    try {
      console.log('Attempting to start recording');

      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
          {
            title: 'Audio Recording Permission',
            message: 'App needs access to your microphone to record audio.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );

        if (granted !== PermissionsAndroid.RESULTS.GRANTED) {
          console.log('Microphone permission denied');
          return;
        } else {
          console.log('Permission granted');
        }
      }

      const uri = await audioRecorderPlayer.startRecorder();
      audioRecorderPlayer.addRecordBackListener((e) => {
        if (e.currentPosition > 10000) {
          onStopRecord();
        }
        return;
      });
      console.log('Recording started at URI: ${uri}');
      setIsRecording(true);
    } catch (error) {
      console.error(error);
    }
  };
const onStopRecord = async () => {
    const result = await audioRecorderPlayer.stopRecorder();
    audioRecorderPlayer.removeRecordBackListener();
    setIsRecording(false);
    console.log();
    console.log(result + ' dfnsvjkdfjsd');
    setPath(result);
    sendAudioToServer(); 
  }

  const sendAudioToServer = async () => {
    const data = new FormData();
    const fileUri = Platform.OS === 'ios' ? path.replace('file://', '') : path;

    data.append('file', {
      uri: fileUri,
      type: 'audio/mp3', 
      name: 'recording.mp3', 
    } as any);

    try {
      const response = await axios.post('http://10.68.192.123:3030/api/speech', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log('Upload successful:', response.data);
    } catch (error) {
      console.error('Error uploading file:', error);
    }

  };










  
  return (
    <ViroARScene onTrackingUpdated={handleTrackingUpdated}>
      <ViroARImageMarker target={"targetOne"}>
        <ViroBox 
          position={[0, 0, 0]} 
          scale={[0.2, 0.2, 0.2]}
          materials={["allSides", "allSides", "allSides", "allSides", "allSides", "allSides"]}
          physicsBody={{
            type: 'Dynamic',
            mass: 1,
            useGravity: false,
            torque: [0.002, 0.002, 0.002],
          }}
        />
      </ViroARImageMarker>
      <ViroAmbientLight color="#ffffff" />
    </ViroARScene>
  );
};

ViroARTrackingTargets.createTargets({
  "targetOne": {
    source: require('./assets/logo.png'),
    orientation: "Up",
    physicalWidth: 0.1 // real world width in meters
  },
});

const ARScreen = () => {
  return (
    <ViroARSceneNavigator
      autofocus={true}
      initialScene={{
        scene: HelloWorldSceneAR,
      }}
      style={styles.f1}
    />
  );
};

const styles = StyleSheet.create({
  f1: { flex: 1 },
  helloWorldTextStyle: {
    fontFamily: "Arial",
    fontSize: 30,
    color: "#ffffff",
    textAlignVertical: "center",
    textAlign: "center",
  },
});

export default ARScreen;