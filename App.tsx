import React, { useEffect, useRef, useState } from 'react';

import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Animated } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { Ionicons } from '@expo/vector-icons';

import AsyncStorage from '@react-native-async-storage/async-storage';

import * as Localization from 'expo-localization';

import LockScreen from './src/screens/LockScreen';

import GalleryScreen from './src/screens/GalleryScreen';

import SettingsScreen from './src/screens/SettingsScreen';



const { width, height } = Dimensions.get('window');

const Stack = createNativeStackNavigator();



// ترجمة للتطبيق - 13 لغة

const translations = {

  ar: { title: "🛡️ VaultVision", subtitle: "الحماية التكنولوجية المتقدمة", skip: "تخطي" },

  en: { title: "🛡️ VaultVision", subtitle: "Advanced Technological Protection", skip: "Skip" },

  he: { title: "🛡️ VaultVision", subtitle: "הגנה טכנולוגית מתקדמת", skip: "דלג" },

  de: { title: "🛡️ VaultVision", subtitle: "Fortschrittlicher technologischer Schutz", skip: "Überspringen" },

  fr: { title: "🛡️ VaultVision", subtitle: "Protection technologique avancée", skip: "Passer" },

  hi: { title: "🛡️ VaultVision", subtitle: "उन्नत तकनीकी सुरक्षा", skip: "स्किप" },

  es: { title: "🛡️ VaultVision", subtitle: "Protección Tecnológica Avanzada", skip: "Saltar" },

  zh: { title: "🛡️ VaultVision", subtitle: "先进技术保护", skip: "跳过" },

  ko: { title: "🛡️ VaultVision", subtitle: "첨단 기술 보호", skip: "건너뛰기" },

  tr: { title: "🛡️ VaultVision", subtitle: "Gelişmiş Teknolojik Koruma", skip: "Atla" },

  it: { title: "🛡️ VaultVision", subtitle: "Protezione Tecnologica Avanzata", skip: "Salta" },

  ru: { title: "🛡️ VaultVision", subtitle: "Продвинутая технологическая защита", skip: "Пропустить" },

  ja: { title: "🛡️ VaultVision", subtitle: "高度な技術保護", skip: "スキップ" }

};



// دالة لاكتشاف اللغة

const getSystemLanguage = () => {

  try {

    const systemLang = Localization.locale.split('-')[0];

    const supportedLanguages = Object.keys(translations);

    return supportedLanguages.includes(systemLang) ? systemLang : 'en';

  } catch (error) {

    return 'en';

  }

};



function SplashScreen({ navigation }: any) {

  const fadeAnim = useRef(new Animated.Value(0)).current;

  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  const [language, setLanguage] = useState('en');



  useEffect(() => {

    loadLanguage();

    Animated.parallel([

      Animated.timing(fadeAnim, {

        toValue: 1,

        duration: 1000,

        useNativeDriver: true,

      }),

      Animated.spring(scaleAnim, {

        toValue: 1,

        friction: 6,

        tension: 40,

        useNativeDriver: true,

      }),

    ]).start();



    setTimeout(() => {

      navigation.navigate('Lock');

    }, 2000);

  }, []);



  const loadLanguage = async () => {

    try {

      const savedLanguage = await AsyncStorage.getItem('appLanguage');

      if (savedLanguage) {

        setLanguage(savedLanguage);

      } else {

        const systemLanguage = getSystemLanguage();

        setLanguage(systemLanguage);

        await AsyncStorage.setItem('appLanguage', systemLanguage);

      }

    } catch (error) {

      setLanguage('en');

    }

  };



  return (

    <View style={styles.splashContainer}>

      <Animated.View style={[

        styles.content, 

        { 

          opacity: fadeAnim, 

          transform: [{ scale: scaleAnim }] 

        }

      ]}>

        <Ionicons name="shield-checkmark" size={100} color="#007AFF" />

        <Text style={styles.title}>{translations[language]?.title || translations.en.title}</Text>

        <Text style={styles.subtitle}>{translations[language]?.subtitle || translations.en.subtitle}</Text>

      </Animated.View>



      <TouchableOpacity 

        style={styles.skipButton}

        onPress={() => navigation.navigate('Lock')}

      >

        <Text style={styles.skipText}>{translations[language]?.skip || translations.en.skip}</Text>

      </TouchableOpacity>

    </View>

  );

}



export default function App() {

  return (

    <NavigationContainer>

      <Stack.Navigator initialRouteName="Splash">

        <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />

        <Stack.Screen name="Lock" component={LockScreen} options={{ headerShown: false }} />

        <Stack.Screen name="Gallery" component={GalleryScreen} options={{ headerShown: false }} />

        <Stack.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />

      </Stack.Navigator>

    </NavigationContainer>

  );

}



const styles = StyleSheet.create({

  splashContainer: {

    flex: 1,

    backgroundColor: '#0a0a0a',

    justifyContent: 'center',

    alignItems: 'center',

  },

  content: {

    alignItems: 'center',

    padding: 20,

  },

  title: {

    fontSize: 36,

    fontWeight: 'bold',

    color: '#ffffff',

    marginTop: 20,

    marginBottom: 10,

  },

  subtitle: {

    fontSize: 16,

    color: '#888',

    textAlign: 'center',

  },

  skipButton: {

    position: 'absolute',

    top: 60,

    right: 20,

    padding: 10,

  },

  skipText: {

    color: '#666',

    fontSize: 16,

  },

});