import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Modal, Button } from 'react-native';
import ARScreen from './ARScreen'; // Import ARScreen component
import axios from 'axios';
import Sound from 'react-native-sound';
import QRScanner from './QRScanner'; // Import QRCodeScanner component

const LoginSuccessfulScreen = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [showQRScanner, setShowQRScanner] = useState(false);
  const handleQRScannerButtonClick = () => {
    setShowQRScanner(true); // Set showQRScanner to true to render QRCodeScanner
  };

  if (showQRScanner) {
    return <QRScanner />;
  }
  import React, { useState, useEffect } from 'react';
  import { View, Text, TouchableOpacity, Image, StyleSheet, Modal, Button } from 'react-native';
  import ARScreen from './ARScreen'; // Import ARScreen component
  import axios from 'axios';
  import Sound from 'react-native-sound';
  
  const Kierenhomepage = () => {
    const [modalVisible, setModalVisible] = useState(false);
  

    const [about, setAbout] = useState("");
    const [experience, setExperience] = useState("");
    const [other, setOther] = useState("");
    
    useEffect(() => {
      Sound.setCategory('Playback');
    }, []);
  
  
    const serverURL = 'http://10.68.192.123:8080/api';
  
    const handleUserInfo = async () => {
      try {
        const response = await axios.post(serverURL+"/userData", {
          userID: email,
        });
  
        setAbout(response.data.about);
        setExperience(response.data.experience);
        setOther(response.data.other);
      } catch (error){
        console.log('Error:', error);
      }
    };

    const startsound = async () => {
      try{
        const response = await axios.post(serverURL+ "/assistant", {
          text: "Help user with navigation through the options"
        })
      } catch (error){
        console.log('Error:', error);
      }
    }
    
  
  var count=0;
  if (count == 0 ){
    handleUserInfo();
    startsound();
    count++
  }
    
  
    const playSound = async () => {
      try{
        const response = await axios.post(serverURL+"/text", {
          text: about
        }); 
  
        if (response.data.filename) {
          var sound = new Sound(serverURL+"/text", '', (error) => {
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
  
  
  
    const [transcripts, setTranscripts] = useState('');
    const fetchTranscripts = async () => {
      try {
        const response = await axios.get(serverURL+"/speech");
        if (response.data.transcripts.includes("experience")) {
          setTranscripts(experience);
        }
        else if(response.data.transcripts.includes("about"))
        {
            setTranscripts(about);
        }
        else if(response.data.transcripts.includes("other"))
        {
            setTranscripts(other);
        }
      } catch (error) {
        console.log('Error fetching transcripts:', error);
      }
    };
  
    useEffect(() => { 
      fetchTranscripts(); 
    }, []);
  
    const modals = ()=>{
      setModalVisible(true)
      playSound();
    }

  return (
    <View style={styles.container}>
      <View style={styles.profileContainer}>
        <Image source={require('./assets/test3.png')} style={styles.profileImage} />
        <Text style={styles.userName}>John McNamara</Text>
        <Text style={styles.userHandle}>@johnmcnamara245</Text>
        <TouchableOpacity style={styles.connectButton} onPress={() => setModalVisible(true)}>
          <Text style={styles.connectButtonText}>View AR</Text>
        </TouchableOpacity>
        {showQRScanner && (
        <QRScanner />
      )}
        <TouchableOpacity style={styles.qrButton} onPress={handleQRScannerButtonClick}>
        <Text style={styles.qrButtonText}>QR Code Scanner</Text>
      </TouchableOpacity>
      </View>
      <View style={styles.lineBreaker} />
      <TouchableOpacity  onPress={playSound}  activeOpacity={1}>
        <View style={styles.aboutContainer}>
          <View style={styles.aboutHeadingContainer}>
            <Text style={styles.aboutHeading}>About</Text>
          </View>
          <Text style={styles.aboutText}>
            {about}
          </Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity  onPress={playSound}  activeOpacity={1}>
        <View style={styles.aboutContainer}>
          <View style={styles.aboutHeadingContainer}>
            <Text style={styles.aboutHeading}>Experience</Text>
          </View>
          <Text style={styles.aboutText}>
            {experience}
          </Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity  onPress={playSound}  activeOpacity={1}>
        <View style={styles.aboutContainer}>
          <View style={styles.aboutHeadingContainer}>
            <Text style={styles.aboutHeading}>Other</Text>
          </View>
          <Text style={styles.aboutText}>
            {other}
          </Text>
        </View>
      </TouchableOpacity>

      {/* Modal for AR Screen */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => {
          setModalVisible(!modalVisible);
        }}
      >
        <View style={styles.modalContainer}>
          <ARScreen />
          <Button title="Close AR" onPress={() => setModalVisible(false)} />
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  profileContainer: {
    alignItems: 'center',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#ccc', // Placeholder color
    marginBottom: 10,
  },
  userName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  userHandle: {
    fontSize: 16,
    color: 'grey',
  },
  connectButton: {
    backgroundColor: '#f7f7f7',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 90,
    marginTop: 10,
  },
  connectButtonText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  qrButton: {
    backgroundColor: '#f7f7f7',
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 90,
    marginTop: 10,
    alignSelf: 'center',
  },
  qrButtonText: {
    color: 'black',
    fontWeight: 'bold',
    fontSize: 16,
    textAlign: 'center',
  },
  lineBreaker: {
    borderBottomWidth: 1,
    borderBottomColor: 'grey',
    marginVertical: 20,
    alignSelf: 'stretch',
  },
  aboutContainer: {
    paddingHorizontal: 10,
    marginVertical : 12,
  },
  aboutHeadingContainer: {
    backgroundColor: '#f7f7f7',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    borderRadius: 5,
    marginBottom: 10,
  },
  aboutHeading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'darkgrey',
  },
  aboutText: {
    fontSize: 16,
    color: 'grey',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'transparent', // Make the background transparent
  },
});

export default LoginSuccessfulScreen;
