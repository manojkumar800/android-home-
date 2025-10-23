import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  FlatList,
  TouchableOpacity,
  StatusBar,
  Image,
  Animated,
  Easing,
  Dimensions,
  BackHandler,
} from 'react-native';
import { PanGestureHandler } from 'react-native-gesture-handler';
import Ionicons from 'react-native-vector-icons/Ionicons';

const { height } = Dimensions.get('window');

export default function App() {
  const [time, setTime] = useState('');
  const [battery] = useState(87);
  const [apps, setApps] = useState([]);
  const translateY = useRef(new Animated.Value(0)).current;
  const drawerOpen = useRef(false);

  // 🕒 Update time every minute
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      });
      setTime(formatted);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // 📱 App List
  useEffect(() => {
    setApps([
      { id: '1', name: 'Google', icon: require('../assets/images/glogo.webp') },
      { id: '2', name: 'YouTube', icon: require('../assets/images/youtube logo.png') },
      { id: '3', name: 'WhatsApp', icon: require('../assets/images/whatsapp logo.jpg') },
      { id: '4', name: 'Instagram', icon: require('../assets/images/insta.jpg') },
      { id: '5', name: 'Facebook', icon: require('../assets/images/facebook logo.png') },
      { id: '6', name: 'Camera', icon: require('../assets/images/camera logo.jpg') },
      { id: '7', name: 'Settings', icon: require('../assets/images/setting logo.png') },
      { id: '8', name: 'Play Store', icon: require('../assets/images/playstore logo.png') },
      { id: '9', name: 'Gmail', icon: require('../assets/images/gmail logo.png') },
      { id: '10', name: 'Files', icon: require('../assets/images/files logo.png') },
    ]);
  }, []);

  // 👆 Swipe handler
  const onGestureEvent = (event) => {
    const { translationY } = event.nativeEvent;
    if (translationY < -80 && !drawerOpen.current) openDrawer();
    else if (translationY > 80 && drawerOpen.current) closeDrawer();
  };

  const openDrawer = () => {
    Animated.timing(translateY, {
      toValue: -height * 0.6,
      duration: 400,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      drawerOpen.current = true;
    });
  };

  const closeDrawer = () => {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 400,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start(() => {
      drawerOpen.current = false;
    });
  };

  // Handle hardware back button
  useEffect(() => {
    const backAction = () => {
      if (drawerOpen.current) {
        closeDrawer();
        return true; // prevent app from closing
      }
      return false; // allow default behavior
    };
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );
    return () => backHandler.remove();
  }, []);

  return (
    <PanGestureHandler onGestureEvent={onGestureEvent}>
      <View style={styles.container}>
        <StatusBar hidden />

        {/* 🌆 Full-Screen Background */}
        <ImageBackground
          source={require('./wall.webp')}
          style={styles.fullBackground}
          resizeMode="cover"
        >
          {/* 🕓 Top Status Bar */}
          <View style={styles.statusBar}>
            <Text style={styles.time}>{time}</Text>

            <View style={styles.rightIcons}>
              <Ionicons name="cellular" size={18} color="#fff" style={styles.icon} />
              <Ionicons name="wifi" size={18} color="#fff" style={styles.icon} />
              <View style={styles.batteryContainer}>
                <Ionicons name="battery-full" size={20} color="#fff" />
                <Text style={styles.batteryText}>{battery}%</Text>
              </View>
            </View>
          </View>

          {/* 🏠 Hint */}
          <View style={styles.centeredView}>
            <Text style={styles.hint}></Text>
          </View>

          {/* 📱 App Drawer */}
          <Animated.View
            style={[
              styles.drawer,
              {
                transform: [{ translateY }],
              },
            ]}
          >
            <View style={styles.drawerIndicator} />
            <FlatList
              data={apps}
              numColumns={4}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.appGrid}
              renderItem={({ item }) => (
                <TouchableOpacity style={styles.appIcon}>
                  <Image source={item.icon} style={styles.iconImage} />
                  <Text style={styles.appName}>{item.name}</Text>
                </TouchableOpacity>
              )}
            />
          </Animated.View>

          {/* ⬅️⬆️⏹️ Bottom Navigation Bar */}
          <View style={styles.bottomNav}>
            <TouchableOpacity
              style={styles.navButton}
              onPress={() => closeDrawer()}
            >
              <Ionicons name="caret-back" size={26} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.navButton}
              onPress={() => closeDrawer()}
            >
              <Ionicons name="home" size={30} color="#fff" />
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.navButton}
              onPress={() => openDrawer()}
            >
              <Ionicons name="apps" size={26} color="#fff" />
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </View>
    </PanGestureHandler>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },

  fullBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'space-between',
  },

  // Status Bar
  statusBar: {
    height: 50,
    backgroundColor: 'rgba(0,0,0,0.4)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 5,
  },
  time: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginHorizontal: 4,
  },
  batteryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  batteryText: {
    color: '#fff',
    fontSize: 13,
    marginLeft: 3,
  },

  centeredView: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  hint: {
    color: '#fff',
    fontSize: 18,
    opacity: 0.8,
  },

  // Drawer
  drawer: {
    position: 'absolute',
    bottom: -height * 0.6,
    left: 0,
    right: 0,
    height: height * 0.6,
    backgroundColor: 'rgba(0,0,0,0.9)',
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    paddingTop: 15,
  },
  drawerIndicator: {
    width: 60,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#888',
    alignSelf: 'center',
    marginBottom: 10,
  },
  appGrid: {
    justifyContent: 'center',
    paddingVertical: 10,
  },
  appIcon: {
    alignItems: 'center',
    margin: 15,
    width: 70,
  },
  iconImage: {
    width: 50,
    height: 50,
    borderRadius: 15,
    marginBottom: 5,
  },
  appName: {
    color: '#fff',
    fontSize: 13,
    textAlign: 'center',
  },

  // Bottom Navigation Bar
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 60,
    backgroundColor: 'rgba(0,0,0,0.6)',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navButton: {
    padding: 10,
  },
});
