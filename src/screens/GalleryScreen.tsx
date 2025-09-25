import React, { useState, useEffect, useRef } from 'react';

import { 

    View, 

    Text, 

    TouchableOpacity, 

    StyleSheet, 

    Image, 

    ScrollView, 

    Alert,

    Dimensions,

    Modal,

    StatusBar,

    Animated

} from 'react-native';

import * as ImagePicker from 'expo-image-picker';

import { Ionicons } from '@expo/vector-icons';

import { Video } from 'expo-av';

import AsyncStorage from '@react-native-async-storage/async-storage';

import * as Localization from 'expo-localization';



const { width } = Dimensions.get('window');



type MediaItem = {

    id: string;

    uri: string;

    type: 'image' | 'video';

    date: Date;

};



// إعلانات متعددة اللغات للشريط المتحرك

const bannerAds = {

    ar: [

        "🛒 تسوق الآن واحصل على خصم 50%",

        "📱 حمّل تطبيقنا الجديد", 

        "🎁 عروض خاصة لفترة محدودة",

        "⭐ تقييمك يساعدنا على التحسن"

    ],

    en: [

        "🛒 Shop now and get 50% off",

        "📱 Download our new app",

        "🎁 Special offers for limited time", 

        "⭐ Your rating helps us improve"

    ],

    he: [

        "🛒 קנו עכשיו וקבלו 50% הנחה",

        "📱 הורידו את האפליקציה החדשה שלנו",

        "🎁 הצעות מיוחדות לזמן מוגבל",

        "⭐ הדירוג שלך עוזר לנו להשתפר"

    ],

    de: [

        "🛒 Jetzt einkaufen und 50% Rabatt erhalten",

        "📱 Laden Sie unsere neue App herunter", 

        "🎁 Sonderangebote für begrenzte Zeit",

        "⭐ Ihre Bewertung hilft uns, uns zu verbessern"

    ],

    fr: [

        "🛒 Achetez maintenant et obtenez 50% de réduction",

        "📱 Téléchargez notre nouvelle application",

        "🎁 Offres spéciales pour une durée limitée",

        "⭐ Votre notation nous aide à nous améliorer"

    ],

    hi: [

        "🛒 अब खरीदारी करें और 50% छूट पाएं",

        "📱 हमारा नया ऐप डाउनलोड करें",

        "🎁 सीमित समय के लिए विशेष ऑफर", 

        "⭐ आपकी रेटिंग हमें सुधारने में मदद करती है"

    ],

    es: [

        "🛒 Compra ahora y obtén 50% de descuento",

        "📱 Descarga nuestra nueva aplicación",

        "🎁 Ofertas especiales por tiempo limitado",

        "⭐ Tu calificación nos ayuda a mejorar"

    ],

    zh: [

        "🛒 立即购物可享受 50% 折扣",

        "📱 下载我们的新应用",

        "🎁 限时特价优惠",

        "⭐ 您的评分有助于我们改进"

    ],

    ko: [

        "🛒 지금 쇼핑하고 50% 할인받기",

        "📱 우리의 새 앱 다운로드",

        "🎁 한정 기간 특별 제공",

        "⭐ 귀하의 평가는 우리가 개선하는 데 도움이 됩니다"

    ],

    tr: [

        "🛒 Şimdi alışveriş yapın ve %50 indirim kazanın",

        "📱 Yeni uygulamamızı indirin",

        "🎁 Sınırlı süreli özel teklifler",

        "⭐ Derecelendirmeniz gelişmemize yardımcı olur"

    ],

    it: [

        "🛒 Acquista ora e ottieni il 50% di sconto",

        "📱 Scarica la nostra nuova app",

        "🎁 Offerte speciali per tempo limitato",

        "⭐ La tua valutazione ci aiuta a migliorare"

    ],

    ru: [

        "🛒 Покупайте сейчас и получите скидку 50%",

        "📱 Скачайте наше новое приложение",

        "🎁 Специальные предложения на ограниченное время",

        "⭐ Ваша оценка помогает нам улучшаться"

    ],

    ja: [

        "🛒 今すぐ購入して50%オフ",

        "📱 新しいアプリをダウンロード",

        "🎁 期間限定の特別オファー",

        "⭐ あなたの評価は私たちの改善に役立ちます"

    ]

};



// ترجمة للشاشة

const translations = {

    ar: {

        title: "معرض الوسائط",

        emptyText: "لا توجد ملفات حتى الآن",

        emptySubtext: "استخدم الكاميرا أو المعرض لإضافة الصور والفيديوهات",

        delete: "حذف",

        lock: "قفل الخزينة"

    },

    en: {

        title: "Media Gallery", 

        emptyText: "No files yet",

        emptySubtext: "Use camera or gallery to add photos and videos",

        delete: "Delete",

        lock: "Lock Vault"

    },

    he: {

        title: "גלריית מדיה",

        emptyText: "אין עדיין קבצים",

        emptySubtext: "השתמש במצלמה או בגלריה כדי להוסיף תמונות וסרטונים",

        delete: "מחק",

        lock: "נעל את הכספת"

    },

    de: {

        title: "Medien-Galerie",

        emptyText: "Noch keine Dateien",

        emptySubtext: "Verwenden Sie die Kamera oder Galerie, um Fotos und Videos hinzuzufügen",

        delete: "Löschen",

        lock: "Tresor sperren"

    },

    fr: {

        title: "Galerie multimédia",

        emptyText: "Aucun fichier pour le moment",

        emptySubtext: "Utilisez l'appareil photo ou la galerie pour ajouter des photos et vidéos",

        delete: "Supprimer",

        lock: "Verrouiller le coffre"

    },

    hi: {

        title: "मीडिया गैलरी",

        emptyText: "अभी तक कोई फाइल नहीं",

        emptySubtext: "फोटो और वीडियो जोड़ने के लिए कैमरा या गैलरी का उपयोग करें",

        delete: "हटाएं",

        lock: "वॉल्ट लॉक करें"

    },

    es: {

        title: "Galería multimedia",

        emptyText: "Aún no hay archivos",

        emptySubtext: "Usa la cámara o la galería para agregar fotos y videos",

        delete: "Eliminar",

        lock: "Bloquear bóveda"

    },

    zh: {

        title: "媒体库",

        emptyText: "尚无文件",

        emptySubtext: "使用相机或图库添加照片和视频",

        delete: "删除",

        lock: "锁定保险库"

    },

    ko: {

        title: "미디어 갤러리",

        emptyText: "아직 파일 없음",

        emptySubtext: "카메라 또는 갤러리를 사용하여 사진 및 동영상 추가",

        delete: "삭제",

        lock: "금고 잠금"

    },

    tr: {

        title: "Medya Galerisi",

        emptyText: "Henüz dosya yok",

        emptySubtext: "Fotoğraf ve video eklemek için kamerayı veya galeriyi kullanın",

        delete: "Sil",

        lock: "Kasayı Kilitle"

    },

    it: {

        title: "Galleria multimediale",

        emptyText: "Nessun file ancora",

        emptySubtext: "Usa la fotocamera o la galleria per aggiungere foto e video",

        delete: "Elimina",

        lock: "Blocca cassaforte"

    },

    ru: {

        title: "Медиа-галерея",

        emptyText: "Пока нет файлов",

        emptySubtext: "Используйте камеру или галерею для добавления фото и видео",

        delete: "Удалить",

        lock: "Заблокировать хранилище"

    },

    ja: {

        title: "メディアギャラリー",

        emptyText: "ファイルはまだありません",

        emptySubtext: "カメラまたはギャラリーを使用して写真や動画を追加",

        delete: "削除",

        lock: "金庫をロック"

    }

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



export default function GalleryScreen({ navigation }: any) {

    const [media, setMedia] = useState<MediaItem[]>([]);

    const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);

    const [modalVisible, setModalVisible] = useState(false);

    const [currentAdIndex, setCurrentAdIndex] = useState(0);

    const [language, setLanguage] = useState('en');

    

    const bannerAnim = useRef(new Animated.Value(0)).current;



    useEffect(() => {

        loadLanguage();

        

        // تغيير الإعلان كل 5 ثواني

        const interval = setInterval(() => {

            setCurrentAdIndex((prev) => (prev + 1) % (bannerAds[language]?.length || 4));

            bannerAnim.setValue(0);

            Animated.timing(bannerAnim, {

                toValue: 1,

                duration: 500,

                useNativeDriver: true,

            }).start();

        }, 5000);



        return () => clearInterval(interval);

    }, [language]);



    const loadLanguage = async () => {

        try {

            const savedLanguage = await AsyncStorage.getItem('appLanguage');

            if (savedLanguage) {

                setLanguage(savedLanguage);

            } else {

                const systemLanguage = getSystemLanguage();

                setLanguage(systemLanguage);

            }

        } catch (error) {

            setLanguage('en');

        }

    };



    const takePhoto = async () => {

        try {

            const result = await ImagePicker.launchCameraAsync({

                allowsEditing: false,

                aspect: [4, 3],

                quality: 0.9,

                mediaTypes: ImagePicker.MediaTypeOptions.All,

            });



            if (!result.canceled) {

                const asset = result.assets[0];

                const newMedia: MediaItem = {

                    id: Date.now().toString(),

                    uri: asset.uri,

                    type: asset.type === 'video' ? 'video' : 'image',

                    date: new Date(),

                };

                

                setMedia(prev => [newMedia, ...prev]);

                Alert.alert("Success", "File saved successfully");

            }

        } catch (error) {

            Alert.alert("Error", "Error capturing file");

        }

    };



    const pickMedia = async () => {

        try {

            const result = await ImagePicker.launchImageLibraryAsync({

                mediaTypes: ImagePicker.MediaTypeOptions.All,

                allowsEditing: false,

                aspect: [4, 3],

                quality: 0.9,

                allowsMultipleSelection: false,

            });



            if (!result.canceled) {

                const asset = result.assets[0];

                const newMedia: MediaItem = {

                    id: asset.uri,

                    uri: asset.uri,

                    type: asset.type === 'video' ? 'video' : 'image',

                    date: new Date(),

                };

                

                setMedia(prev => [newMedia, ...prev]);

                Alert.alert("Success", "File added successfully");

            }

        } catch (error) {

            Alert.alert("Error", "Error selecting files");

        }

    };



    const deleteMedia = (mediaId: string) => {

        Alert.alert(

            translations[language]?.delete || "Delete",

            "Are you sure you want to delete this file?",

            [

                { text: translations[language]?.cancel || "Cancel", style: 'cancel' },

                { 

                    text: translations[language]?.delete || "Delete", 

                    style: 'destructive', 

                    onPress: () => {

                        setMedia(prev => prev.filter(item => item.id !== mediaId));

                        setModalVisible(false);

                    }

                },

            ]

        );

    };



    const MediaModal = () => (

        <Modal

            visible={modalVisible}

            transparent={true}

            animationType="fade"

            onRequestClose={() => setModalVisible(false)}

        >

            <View style={styles.modalContainer}>

                <TouchableOpacity 

                    style={styles.modalBackground}

                    onPress={() => setModalVisible(false)}

                >

                    {selectedMedia?.type === 'video' ? (

                        <Video

                            source={{ uri: selectedMedia.uri }}

                            style={styles.modalMedia}

                            resizeMode="contain"

                            shouldPlay

                            isLooping

                        />

                    ) : (

                        <Image 

                            source={{ uri: selectedMedia?.uri || '' }} 

                            style={styles.modalMedia}

                            resizeMode="contain"

                        />

                    )}

                </TouchableOpacity>

                

                <TouchableOpacity 

                    style={styles.deleteButton}

                    onPress={() => selectedMedia && deleteMedia(selectedMedia.id)}

                >

                    <Ionicons name="trash" size={24} color="white" />

                    <Text style={styles.deleteButtonText}>{translations[language]?.delete || "Delete"}</Text>

                </TouchableOpacity>



                <TouchableOpacity 

                    style={styles.closeButton}

                    onPress={() => setModalVisible(false)}

                >

                    <Ionicons name="close" size={30} color="white" />

                </TouchableOpacity>

            </View>

        </Modal>

    );



    const BannerAd = () => (

        <Animated.View 

            style={[

                styles.bannerAd,

                { 

                    opacity: bannerAnim,

                    transform: [

                        {

                            translateY: bannerAnim.interpolate({

                                inputRange: [0, 1],

                                outputRange: [20, 0]

                            })

                        }

                    ]

                }

            ]}

        >

            <Text style={styles.bannerText}>

                {bannerAds[language]?.[currentAdIndex] || bannerAds.en[currentAdIndex]}

            </Text>

        </Animated.View>

    );



    return (

        <View style={styles.container}>

            <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />

            

            <MediaModal />

            

            {/* Header */}

            <View style={styles.header}>

                <Text style={styles.title}>{translations[language]?.title || "Media Gallery"}</Text>

                <TouchableOpacity 

                    style={styles.settingsButton}

                    onPress={() => navigation.navigate('Settings')}

                >

                    <Ionicons name="settings" size={24} color="#007AFF" />

                </TouchableOpacity>

            </View>



            {/* محتوى المعرض */}

            <ScrollView style={styles.galleryContainer}>

                {media.length === 0 ? (

                    <View style={styles.emptyState}>

                        <Ionicons name="images-outline" size={80} color="#666" />

                        <Text style={styles.emptyText}>{translations[language]?.emptyText || "No files yet"}</Text>

                        <Text style={styles.emptySubtext}>

                            {translations[language]?.emptySubtext || "Use camera or gallery to add photos and videos"}

                        </Text>

                    </View>

                ) : (

                    <View style={styles.mediaGrid}>

                        {media.map((item) => (

                            <TouchableOpacity 

                                key={item.id}

                                style={styles.mediaWrapper}

                                onPress={() => {

                                    setSelectedMedia(item);

                                    setModalVisible(true);

                                }}

                            >

                                {item.type === 'video' ? (

                                    <View style={styles.videoContainer}>

                                        <Video

                                            source={{ uri: item.uri }}

                                            style={styles.media}

                                            resizeMode="cover"

                                            shouldPlay={false}

                                        />

                                        <View style={styles.videoIcon}>

                                            <Ionicons name="play" size={20} color="white" />

                                        </View>

                                    </View>

                                ) : (

                                    <Image source={{ uri: item.uri }} style={styles.media} />

                                )}

                                <View style={styles.mediaTypeIndicator}>

                                    <Ionicons 

                                        name={item.type === 'video' ? 'videocam' : 'image'} 

                                        size={12} 

                                        color="white" 

                                    />

                                </View>

                            </TouchableOpacity>

                        ))}

                    </View>

                )}

            </ScrollView>



            {/* Banner Ad */}

            <BannerAd />



            {/* أزرار الإضافة */}

            <TouchableOpacity style={styles.fab} onPress={pickMedia}>

                <Ionicons name="add" size={30} color="white" />

            </TouchableOpacity>



            <TouchableOpacity style={styles.cameraFab} onPress={takePhoto}>

                <Ionicons name="camera" size={20} color="white" />

            </TouchableOpacity>



            {/* زر العودة للقفل */}

            <TouchableOpacity 

                style={styles.backButton}

                onPress={() => navigation.navigate('Lock')}

            >

                <Ionicons name="lock-closed" size={20} color="white" />

                <Text style={styles.backButtonText}>{translations[language]?.lock || "Lock Vault"}</Text>

            </TouchableOpacity>

        </View>

    );

}



const styles = StyleSheet.create({

    container: {

        flex: 1,

        backgroundColor: '#1a1a1a',

    },

    header: {

        flexDirection: 'row',

        justifyContent: 'space-between',

        alignItems: 'center',

        paddingTop: 60,

        paddingHorizontal: 20,

        paddingBottom: 20,

        backgroundColor: '#2a2a2a',

    },

    title: {

        fontSize: 28,

        fontWeight: 'bold',

        color: '#ffffff',

    },

    settingsButton: {

        padding: 10,

        backgroundColor: '#333',

        borderRadius: 10,

    },

    galleryContainer: {

        flex: 1,

        padding: 10,

        marginBottom: 50,

    },

    emptyState: {

        alignItems: 'center',

        justifyContent: 'center',

        paddingVertical: 100,

    },

    emptyText: {

        fontSize: 20,

        color: '#888',

        marginTop: 20,

        fontWeight: 'bold',

    },

    emptySubtext: {

        fontSize: 14,

        color: '#666',

        marginTop: 10,

        textAlign: 'center',

    },

    mediaGrid: {

        flexDirection: 'row',

        flexWrap: 'wrap',

        justifyContent: 'space-between',

    },

    mediaWrapper: {

        width: (width - 40) / 3,

        height: (width - 40) / 3,

        marginBottom: 10,

        borderRadius: 12,

        overflow: 'hidden',

        position: 'relative',

    },

    media: {

        width: '100%',

        height: '100%',

    },

    videoContainer: {

        flex: 1,

        position: 'relative',

    },

    videoIcon: {

        position: 'absolute',

        top: '50%',

        left: '50%',

        marginLeft: -10,

        marginTop: -10,

        backgroundColor: 'rgba(0,0,0,0.5)',

        borderRadius: 15,

        padding: 5,

    },

    mediaTypeIndicator: {

        position: 'absolute',

        top: 5,

        right: 5,

        backgroundColor: 'rgba(0,0,0,0.7)',

        borderRadius: 8,

        padding: 2,

    },

    fab: {

        position: 'absolute',

        bottom: 80,

        right: 30,

        width: 60,

        height: 60,

        backgroundColor: '#007AFF',

        borderRadius: 30,

        justifyContent: 'center',

        alignItems: 'center',

    },

    cameraFab: {

        position: 'absolute',

        bottom: 80,

        left: 30,

        width: 50,

        height: 50,

        backgroundColor: '#FF3B30',

        borderRadius: 25,

        justifyContent: 'center',

        alignItems: 'center',

    },

    backButton: {

        position: 'absolute',

        bottom: 150,

        left: 30,

        flexDirection: 'row',

        alignItems: 'center',

        backgroundColor: '#6c757d',

        paddingHorizontal: 15,

        paddingVertical: 10,

        borderRadius: 10,

    },

    backButtonText: {

        color: 'white',

        marginLeft: 10,

        fontSize: 14,

        fontWeight: 'bold',

    },

    modalContainer: {

        flex: 1,

        backgroundColor: 'rgba(0,0,0,0.9)',

    },

    modalBackground: {

        flex: 1,

        justifyContent: 'center',

        alignItems: 'center',

    },

    modalMedia: {

        width: '100%',

        height: '80%',

    },

    deleteButton: {

        position: 'absolute',

        bottom: 30,

        left: 30,

        flexDirection: 'row',

        alignItems: 'center',

        backgroundColor: '#FF3B30',

        paddingHorizontal: 20,

        paddingVertical: 10,

        borderRadius: 10,

    },

    deleteButtonText: {

        color: 'white',

        marginLeft: 5,

        fontWeight: 'bold',

    },

    closeButton: {

        position: 'absolute',

        top: 50,

        right: 20,

        backgroundColor: 'rgba(255,255,255,0.2)',

        borderRadius: 20,

        padding: 5,

    },

    bannerAd: {

        position: 'absolute',

        bottom: 0,

        left: 0,

        right: 0,

        height: 50,

        justifyContent: 'center',

        alignItems: 'center',

        paddingHorizontal: 20,

        backgroundColor: '#007AFF',

    },

    bannerText: {

        color: 'white',

        fontSize: 14,

        fontWeight: 'bold',

        textAlign: 'center',

    },

});