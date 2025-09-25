import React, { useState, useEffect, useRef } from 'react';

import { 

    View, 

    Text, 

    TouchableOpacity, 

    StyleSheet, 

    Alert,

    Dimensions,

    Animated,

    Vibration,

    Modal,

    ScrollView

} from 'react-native';

import * as SecureStore from 'expo-secure-store';

import { Ionicons } from '@expo/vector-icons';

import AsyncStorage from '@react-native-async-storage/async-storage';

import * as Localization from 'expo-localization';



const { width } = Dimensions.get('window');



type LockMethod = 'pin' | 'pattern';



// ترجمة للشاشة - 13 لغة

const translations = {

    ar: {

        title: "🛡️ VaultVision", subtitle: "نظام الحماية المتقدم", pinTitle: "أدخل الرمز السري (6 أرقام)",

        patternTitle: "ارسم نمط القفل", clearPattern: "مسح النمط", securityText: "مستوى حماية: عالي",

        forgotText: "نسيت الرمز السري؟", modalTitle: "⚠️ نسيت الرمز السري", 

        modalText: "إذا قمت بإعادة التعيين، سيتم مسح جميع البيانات بشكل دامل.", cancel: "إلغاء",

        reset: "إعادة تعيين", error: "خطأ", incorrectCode: "الرمز غير صحيح", success: "نجاح",

        codeSaved: "تم حفظ الرمز بنجاح", adTitle: "🔒 جاري فتح الخزينة", adText: "شكراً لاستخدامك تطبيقنا",

        adHint: "الإعلانات تساعدنا على الاستمرار في التطوير", changeLanguage: "تغيير اللغة",

        languageModalTitle: "اختر اللغة", english: "الإنجليزية", arabic: "العربية", hebrew: "العبرية",

        german: "الألمانية", french: "الفرنسية", hindi: "الهندية", spanish: "الإسبانية", 

        chinese: "الصينية", korean: "الكورية", turkish: "التركية", italian: "الإيطالية",

        russian: "الروسية", japanese: "اليابانية"

    },

    en: {

        title: "🛡️ VaultVision", subtitle: "Advanced Protection System", pinTitle: "Enter Passcode (6 digits)",

        patternTitle: "Draw Lock Pattern", clearPattern: "Clear Pattern", securityText: "Security Level: High",

        forgotText: "Forgot Password?", modalTitle: "⚠️ Forgot Password", 

        modalText: "If you reset, all data will be permanently deleted.", cancel: "Cancel",

        reset: "Reset", error: "Error", incorrectCode: "Incorrect code", success: "Success",

        codeSaved: "Code saved successfully", adTitle: "🔒 Unlocking Vault", adText: "Thank you for using our app",

        adHint: "Ads help us continue development", changeLanguage: "Change Language",

        languageModalTitle: "Choose Language", english: "English", arabic: "Arabic", hebrew: "Hebrew",

        german: "German", french: "French", hindi: "Hindi", spanish: "Spanish", 

        chinese: "Chinese", korean: "Korean", turkish: "Turkish", italian: "Italian",

        russian: "Russian", japanese: "Japanese"

    },

    he: {

        title: "🛡️ VaultVision", subtitle: "מערכת הגנה מתקדמת", pinTitle: "הזן קוד גישה (6 ספרות)",

        patternTitle: "צייר תבנית נעילה", clearPattern: "נקה תבנית", securityText: "רמת אבטחה: גבוהה",

        forgotText: "שכחת סיסמה?", modalTitle: "⚠️ שכחת סיסמה", 

        modalText: "אם תאפס, כל הנתונים יימחקו לצמיתות.", cancel: "ביטול",

        reset: "איפוס", error: "שגיאה", incorrectCode: "קוד שגוי", success: "הצלחה",

        codeSaved: "קוד נשמר בהצלחה", adTitle: "🔒 פותח את הכספת", adText: "תודה שהשתמשת באפליקציה שלנו",

        adHint: "פרסומות עוזרות לנו להמשיך בפיתוח", changeLanguage: "שנה שפה",

        languageModalTitle: "בחר שפה", english: "אנגלית", arabic: "ערבית", hebrew: "עברית",

        german: "גרמנית", french: "צרפתית", hindi: "הינדי", spanish: "ספרדית", 

        chinese: "סינית", korean: "קוריאנית", turkish: "טורקית", italian: "איטלקית",

        russian: "רוסית", japanese: "יפנית"

    },

    de: {

        title: "🛡️ VaultVision", subtitle: "Erweitertes Schutzsystem", pinTitle: "Passcode eingeben (6 Ziffern)",

        patternTitle: "Sperrmuster zeichnen", clearPattern: "Muster löschen", securityText: "Sicherheitsstufe: Hoch",

        forgotText: "Passwort vergessen?", modalTitle: "⚠️ Passwort vergessen", 

        modalText: "Wenn Sie zurücksetzen, werden alle Daten dauerhaft gelöscht.", cancel: "Abbrechen",

        reset: "Zurücksetzen", error: "Fehler", incorrectCode: "Falscher Code", success: "Erfolg",

        codeSaved: "Code erfolgreich gespeichert", adTitle: "🔒 Tresor wird entsperrt", adText: "Danke für die Nutzung unserer App",

        adHint: "Anzeigen helfen uns bei der Weiterentwicklung", changeLanguage: "Sprache ändern",

        languageModalTitle: "Sprache auswählen", english: "Englisch", arabic: "Arabisch", hebrew: "Hebräisch",

        german: "Deutsch", french: "Französisch", hindi: "Hindi", spanish: "Spanisch", 

        chinese: "Chinesisch", korean: "Koreanisch", turkish: "Türkisch", italian: "Italienisch",

        russian: "Russisch", japanese: "Japanisch"

    },

    fr: {

        title: "🛡️ VaultVision", subtitle: "Système de protection avancé", pinTitle: "Entrez le code (6 chiffres)",

        patternTitle: "Dessinez le motif de verrouillage", clearPattern: "Effacer le motif", securityText: "Niveau de sécurité: Élevé",

        forgotText: "Mot de passe oublié?", modalTitle: "⚠️ Mot de passe oublié", 

        modalText: "Si vous réinitialisez, toutes les données seront supprimées définitivement.", cancel: "Annuler",

        reset: "Réinitialiser", error: "Erreur", incorrectCode: "Code incorrect", success: "Succès",

        codeSaved: "Code enregistré avec succès", adTitle: "🔒 Ouverture du coffre", adText: "Merci d'utiliser notre application",

        adHint: "Les publicités nous aident à continuer le développement", changeLanguage: "Changer de langue",

        languageModalTitle: "Choisir la langue", english: "Anglais", arabic: "Arabe", hebrew: "Hébreu",

        german: "Allemand", french: "Français", hindi: "Hindi", spanish: "Espagnol", 

        chinese: "Chinois", korean: "Coréen", turkish: "Turc", italian: "Italien",

        russian: "Russe", japanese: "Japonais"

    },

    hi: {

        title: "🛡️ VaultVision", subtitle: "उन्नत सुरक्षा प्रणाली", pinTitle: "पासकोड दर्ज करें (6 अंक)",

        patternTitle: "लॉक पैटर्न बनाएं", clearPattern: "पैटर्न साफ करें", securityText: "सुरक्षा स्तर: उच्च",

        forgotText: "पासवर्ड भूल गए?", modalTitle: "⚠️ पासवर्ड भूल गए", 

        modalText: "यदि आप रीसेट करते हैं, तो सभी डेटा स्थायी रूप से हट जाएगा।", cancel: "रद्द करें",

        reset: "रीसेट करें", error: "त्रुटि", incorrectCode: "गलत कोड", success: "सफलता",

        codeSaved: "कोड सफलतापूर्वक सहेजा गया", adTitle: "🔒 वॉल्ट खोला जा रहा है", adText: "हमारे ऐप का उपयोग करने के लिए धन्यवाद",

        adHint: "विज्ञापन विकास जारी रखने में मदद करते हैं", changeLanguage: "भाषा बदलें",

        languageModalTitle: "भाषा चुनें", english: "अंग्रेज़ी", arabic: "अरबी", hebrew: "हिब्रू",

        german: "जर्मन", french: "फ्रेंच", hindi: "हिंदी", spanish: "स्पेनिश", 

        chinese: "चीनी", korean: "कोरियाई", turkish: "तुर्किश", italian: "इतालवी",

        russian: "रूसी", japanese: "जापानी"

    },

    es: {

        title: "🛡️ VaultVision", subtitle: "Sistema de Protección Avanzada", pinTitle: "Ingrese el código (6 dígitos)",

        patternTitle: "Dibujar patrón de bloqueo", clearPattern: "Borrar patrón", securityText: "Nivel de seguridad: Alto",

        forgotText: "¿Olvidó la contraseña?", modalTitle: "⚠️ Contraseña olvidada", 

        modalText: "Si restablece, todos los datos se eliminarán permanentemente.", cancel: "Cancelar",

        reset: "Restablecer", error: "Error", incorrectCode: "Código incorrecto", success: "Éxito",

        codeSaved: "Código guardado exitosamente", adTitle: "🔒 Abriendo la bóveda", adText: "Gracias por usar nuestra aplicación",

        adHint: "Los anuncios nos ayudan a continuar el desarrollo", changeLanguage: "Cambiar idioma",

        languageModalTitle: "Elegir idioma", english: "Inglés", arabic: "Árabe", hebrew: "Hebreo",

        german: "Alemán", french: "Francés", hindi: "Hindi", spanish: "Español", 

        chinese: "Chino", korean: "Coreano", turkish: "Turco", italian: "Italiano",

        russian: "Ruso", japanese: "Japonés"

    },

    zh: {

        title: "🛡️ VaultVision", subtitle: "高级保护系统", pinTitle: "输入密码（6位数字）",

        patternTitle: "绘制锁定图案", clearPattern: "清除图案", securityText: "安全级别: 高",

        forgotText: "忘记密码?", modalTitle: "⚠️ 忘记密码", 

        modalText: "如果重置，所有数据将被永久删除。", cancel: "取消",

        reset: "重置", error: "错误", incorrectCode: "代码不正确", success: "成功",

        codeSaved: "代码保存成功", adTitle: "🔒 正在解锁保险库", adText: "感谢使用我们的应用程序",

        adHint: "广告帮助我们继续开发", changeLanguage: "更改语言",

        languageModalTitle: "选择语言", english: "英语", arabic: "阿拉伯语", hebrew: "希伯来语",

        german: "德语", french: "法语", hindi: "印地语", spanish: "西班牙语", 

        chinese: "中文", korean: "韩语", turkish: "土耳其语", italian: "意大利语",

        russian: "俄语", japanese: "日语"

    },

    ko: {

        title: "🛡️ VaultVision", subtitle: "고급 보호 시스템", pinTitle: "비밀번호 입력 (6자리)",

        patternTitle: "잠금 패턴 그리기", clearPattern: "패턴 지우기", securityText: "보안 수준: 높음",

        forgotText: "비밀번호를 잊으셨나요?", modalTitle: "⚠️ 비밀번호 분실", 

        modalText: "재설정하면 모든 데이터가 영구적으로 삭제됩니다.", cancel: "취소",

        reset: "재설정", error: "오류", incorrectCode: "잘못된 코드", success: "성공",

        codeSaved: "코드가 성공적으로 저장됨", adTitle: "🔒 금고 열리는 중", adText: "앱을 사용해 주셔서 감사합니다",

        adHint: "광고는 개발을 지속하는 데 도움이 됩니다", changeLanguage: "언어 변경",

        languageModalTitle: "언어 선택", english: "영어", arabic: "아랍어", hebrew: "히브리어",

        german: "독일어", french: "프랑스어", hindi: "힌디어", spanish: "스페인어", 

        chinese: "중국어", korean: "한국어", turkish: "터키어", italian: "이탈리아어",

        russian: "러시아어", japanese: "일본어"

    },

    tr: {

        title: "🛡️ VaultVision", subtitle: "Gelişmiş Koruma Sistemi", pinTitle: "Şifreyi Girin (6 rakam)",

        patternTitle: "Kilit Deseni Çizin", clearPattern: "Deseni Temizle", securityText: "Güvenlik Seviyesi: Yüksek",

        forgotText: "Şifrenizi mi unuttunuz?", modalTitle: "⚠️ Şifre Unutuldu", 

        modalText: "Sıfırlarsanız, tüm veriler kalıcı olarak silinecektir.", cancel: "İptal",

        reset: "Sıfırla", error: "Hata", incorrectCode: "Yanlış kod", success: "Başarı",

        codeSaved: "Kod başarıyla kaydedildi", adTitle: "🔒 Kasa Açılıyor", adText: "Uygulamamızı kullandığınız için teşekkürler",

        adHint: "Reklamlar geliştirmeye devam etmemize yardımcı olur", changeLanguage: "Dili Değiştir",

        languageModalTitle: "Dil Seçin", english: "İngilizce", arabic: "Arapça", hebrew: "İbranice",

        german: "Almanca", french: "Fransızca", hindi: "Hintçe", spanish: "İspanyolca", 

        chinese: "Çince", korean: "Korece", turkish: "Türkçe", italian: "İtalyanca",

        russian: "Rusça", japanese: "Japonca"

    },

    it: {

        title: "🛡️ VaultVision", subtitle: "Sistema di Protezione Avanzato", pinTitle: "Inserisci il codice (6 cifre)",

        patternTitle: "Disegna il pattern di blocco", clearPattern: "Cancella pattern", securityText: "Livello di sicurezza: Alto",

        forgotText: "Password dimenticata?", modalTitle: "⚠️ Password dimenticata", 

        modalText: "Se resetti, tutti i dati verranno eliminati permanentemente.", cancel: "Annulla",

        reset: "Reimposta", error: "Errore", incorrectCode: "Codice errato", success: "Successo",

        codeSaved: "Codice salvato con successo", adTitle: "🔒 Apertura cassaforte", adText: "Grazie per usare la nostra app",

        adHint: "Le pubblicità ci aiutano a continuare lo sviluppo", changeLanguage: "Cambia lingua",

        languageModalTitle: "Scegli lingua", english: "Inglese", arabic: "Arabo", hebrew: "Ebraico",

        german: "Tedesco", french: "Francese", hindi: "Hindi", spanish: "Spagnolo", 

        chinese: "Cinese", korean: "Coreano", turkish: "Turco", italian: "Italiano",

        russian: "Russo", japanese: "Giapponese"

    },

    ru: {

        title: "🛡️ VaultVision", subtitle: "Продвинутая система защиты", pinTitle: "Введите код (6 цифр)",

        patternTitle: "Нарисуйте паттерн блокировки", clearPattern: "Очистить паттерн", securityText: "Уровень безопасности: Высокий",

        forgotText: "Забыли пароль?", modalTitle: "⚠️ Забыли пароль", 

        modalText: "При сбросе все данные будут удалены безвозвратно.", cancel: "Отмена",

        reset: "Сброс", error: "Ошибка", incorrectCode: "Неверный код", success: "Успех",

        codeSaved: "Код успешно сохранен", adTitle: "🔒 Открытие хранилища", adText: "Спасибо за использование нашего приложения",

        adHint: "Реклама помогает нам продолжать разработку", changeLanguage: "Изменить язык",

        languageModalTitle: "Выберите язык", english: "Английский", arabic: "Арабский", hebrew: "Иврит",

        german: "Немецкий", french: "Французский", hindi: "Хинди", spanish: "Испанский", 

        chinese: "Китайский", korean: "Корейский", turkish: "Турецкий", italian: "Итальянский",

        russian: "Русский", japanese: "Японский"

    },

    ja: {

        title: "🛡️ VaultVision", subtitle: "高度な保護システム", pinTitle: "パスコードを入力 (6桁)",

        patternTitle: "ロックパターンを描く", clearPattern: "パターンをクリア", securityText: "セキュリティレベル: 高",

        forgotText: "パスワードをお忘れですか?", modalTitle: "⚠️ パスワード忘れ", 

        modalText: "リセットすると、すべてのデータが永久に削除されます。", cancel: "キャンセル",

        reset: "リセット", error: "エラー", incorrectCode: "コードが正しくありません", success: "成功",

        codeSaved: "コードが正常に保存されました", adTitle: "🔒 金庫を開封中", adText: "アプリをご利用いただきありがとうございます",

        adHint: "広告は開発の継続に役立ちます", changeLanguage: "言語を変更",

        languageModalTitle: "言語を選択", english: "英語", arabic: "アラビア語", hebrew: "ヘブライ語",

        german: "ドイツ語", french: "フランス語", hindi: "ヒンディー語", spanish: "スペイン語", 

        chinese: "中国語", korean: "韓国語", turkish: "トルコ語", italian: "イタリア語",

        russian: "ロシア語", japanese: "日本語"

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



export default function LockScreen({ navigation }: any) {

    const [lockMethod, setLockMethod] = useState<LockMethod>('pin');

    const [passcode, setPasscode] = useState('');

    const [pattern, setPattern] = useState<number[]>([]);

    const [showForgotModal, setShowForgotModal] = useState(false);

    const [showAd, setShowAd] = useState(false);

    const [adTimeLeft, setAdTimeLeft] = useState(10);

    const [showLanguageModal, setShowLanguageModal] = useState(false);

    const [language, setLanguage] = useState('en');

    

    const adAnim = useRef(new Animated.Value(1)).current;



    useEffect(() => {

        loadLanguage();

    }, []);



    useEffect(() => {

        if (showAd && adTimeLeft > 0) {

            const timer = setTimeout(() => {

                setAdTimeLeft(adTimeLeft - 1);

            }, 1000);

            return () => clearTimeout(timer);

        } else if (adTimeLeft === 0) {

            setShowAd(false);

            navigation.navigate('Gallery');

        }

    }, [showAd, adTimeLeft]);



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



    const changeLanguage = async (newLanguage: string) => {

        setLanguage(newLanguage);

        await AsyncStorage.setItem('appLanguage', newLanguage);

        setShowLanguageModal(false);

    };



    const startAdTimer = () => {

        setShowAd(true);

        setAdTimeLeft(10);

        adAnim.setValue(1);

        Animated.timing(adAnim, {

            toValue: 0,

            duration: 10000,

            useNativeDriver: true,

        }).start();

    };



    const PatternLock = () => {

        const dots = [0, 1, 2, 3, 4, 5, 6, 7, 8];

        

        const handleDotPress = (index: number) => {

            if (!pattern.includes(index)) {

                const newPattern = [...pattern, index];

                setPattern(newPattern);

                

                if (newPattern.length >= 4) {

                    validatePattern(newPattern);

                }

            }

        };



        const validatePattern = async (userPattern: number[]) => {

            const savedPattern = await SecureStore.getItemAsync('lockPattern');

            

            if (savedPattern) {

                if (userPattern.join('') === savedPattern) {

                    startAdTimer();

                } else {

                    Vibration.vibrate(100);

                    setPattern([]);

                    Alert.alert(translations[language].error, translations[language].incorrectCode);

                }

            } else {

                await SecureStore.setItemAsync('lockPattern', userPattern.join(''));

                Alert.alert(translations[language].success, translations[language].codeSaved);

                startAdTimer();

            }

        };



        return (

            <View style={styles.patternContainer}>

                <Text style={styles.patternTitle}>{translations[language].patternTitle}</Text>

                <View style={styles.patternGrid}>

                    {dots.map((index) => (

                        <TouchableOpacity

                            key={index}

                            style={[

                                styles.patternDot,

                                pattern.includes(index) && styles.patternDotActive

                            ]}

                            onPress={() => handleDotPress(index)}

                        />

                    ))}

                </View>

                <TouchableOpacity onPress={() => setPattern([])}>

                    <Text style={styles.clearPattern}>{translations[language].clearPattern}</Text>

                </TouchableOpacity>

            </View>

        );

    };



    const handleForgotPasscode = () => {

        Alert.alert(

            translations[language].modalTitle,

            translations[language].modalText,

            [

                { text: translations[language].cancel, style: 'cancel' },

                {

                    text: translations[language].reset,

                    style: 'destructive',

                    onPress: async () => {

                        try {

                            await SecureStore.deleteItemAsync('appPasscode');

                            await SecureStore.deleteItemAsync('lockPattern');

                            Alert.alert(translations[language].success, "Reset successful");

                            setShowForgotModal(false);

                        } catch (error) {

                            Alert.alert(translations[language].error, "Reset error");

                        }

                    }

                }

            ]

        );

    };



    const LockMethodSelector = () => (

        <View style={styles.methodSelector}>

            <TouchableOpacity 

                style={[styles.methodButton, lockMethod === 'pin' && styles.methodButtonActive]}

                onPress={() => setLockMethod('pin')}

            >

                <Ionicons name="keypad" size={24} color={lockMethod === 'pin' ? '#007AFF' : '#666'} />

                <Text style={[styles.methodText, lockMethod === 'pin' && styles.methodTextActive]}>

                    PIN

                </Text>

            </TouchableOpacity>



            <TouchableOpacity 

                style={[styles.methodButton, lockMethod === 'pattern' && styles.methodButtonActive]}

                onPress={() => setLockMethod('pattern')}

            >

                <Ionicons name="git-branch" size={24} color={lockMethod === 'pattern' ? '#007AFF' : '#666'} />

                <Text style={[styles.methodText, lockMethod === 'pattern' && styles.methodTextActive]}>

                    Pattern

                </Text>

            </TouchableOpacity>

        </View>

    );



    const AdModal = () => (

        <Modal

            visible={showAd}

            transparent={true}

            animationType="fade"

        >

            <View style={styles.adContainer}>

                <View style={styles.adContent}>

                    <Text style={styles.adTitle}>{translations[language].adTitle}</Text>

                    <Text style={styles.adText}>{translations[language].adText}</Text>

                    <Text style={styles.adTimer}>{adTimeLeft} {language === 'ar' ? 'ثانية' : 'seconds'}</Text>

                    <View style={styles.adProgressBar}>

                        <Animated.View 

                            style={[

                                styles.adProgress,

                                { transform: [{ scaleX: adAnim }] }

                            ]} 

                        />

                    </View>

                    <Text style={styles.adHint}>{translations[language].adHint}</Text>

                </View>

            </View>

        </Modal>

    );



    const LanguageModal = () => (

        <Modal

            visible={showLanguageModal}

            transparent={true}

            animationType="slide"

            onRequestClose={() => setShowLanguageModal(false)}

        >

            <View style={styles.languageModalContainer}>

                <View style={styles.languageModalContent}>

                    <Text style={styles.languageModalTitle}>{translations[language].languageModalTitle}</Text>

                    

                    <ScrollView style={styles.languageList}>

                        {Object.entries({

                            en: translations[language].english,

                            ar: translations[language].arabic,

                            he: translations[language].hebrew,

                            de: translations[language].german,

                            fr: translations[language].french,

                            hi: translations[language].hindi,

                            es: translations[language].spanish,

                            zh: translations[language].chinese,

                            ko: translations[language].korean,

                            tr: translations[language].turkish,

                            it: translations[language].italian,

                            ru: translations[language].russian,

                            ja: translations[language].japanese

                        }).map(([langCode, langName]) => (

                            <TouchableOpacity

                                key={langCode}

                                style={[

                                    styles.languageOption,

                                    language === langCode && styles.languageOptionActive

                                ]}

                                onPress={() => changeLanguage(langCode)}

                            >

                                <Text style={[

                                    styles.languageOptionText,

                                    language === langCode && styles.languageOptionTextActive

                                ]}>

                                    {langName}

                                </Text>

                            </TouchableOpacity>

                        ))}

                    </ScrollView>



                    <TouchableOpacity 

                        style={styles.languageModalClose}

                        onPress={() => setShowLanguageModal(false)}

                    >

                        <Text style={styles.languageModalCloseText}>{translations[language].cancel}</Text>

                    </TouchableOpacity>

                </View>

            </View>

        </Modal>

    );



    return (

        <View style={styles.container}>

            <AdModal />

            <LanguageModal />

            

            {/* Header */}

            <View style={styles.header}>

                <Text style={styles.title}>{translations[language].title}</Text>

                <Text style={styles.subtitle}>{translations[language].subtitle}</Text>

                

                {/* زر تغيير اللغة */}

                <TouchableOpacity 

                    style={styles.languageButton}

                    onPress={() => setShowLanguageModal(true)}

                >

                    <Ionicons name="language" size={24} color="#007AFF" />

                    <Text style={styles.languageButtonText}>{translations[language].changeLanguage}</Text>

                </TouchableOpacity>

            </View>



            {/* Lock Method Selector */}

            <LockMethodSelector />



            {/* Dynamic Lock Interface */}

            <View style={styles.lockInterface}>

                {lockMethod === 'pattern' ? (

                    <PatternLock />

                ) : (

                    <PinLock 

                        passcode={passcode}

                        setPasscode={setPasscode}

                        startAdTimer={startAdTimer}

                        language={language}

                    />

                )}

            </View>



            {/* Forgot Password Button */}

            <TouchableOpacity 

                style={styles.forgotButton}

                onPress={() => setShowForgotModal(true)}

            >

                <Text style={styles.forgotText}>{translations[language].forgotText}</Text>

            </TouchableOpacity>



            {/* Security Status */}

            <View style={styles.securityStatus}>

                <Ionicons name="shield-checkmark" size={20} color="#00FF88" />

                <Text style={styles.securityText}>{translations[language].securityText}</Text>

            </View>



            {/* Forgot Password Modal */}

            <Modal

                visible={showForgotModal}

                transparent={true}

                animationType="slide"

                onRequestClose={() => setShowForgotModal(false)}

            >

                <View style={styles.modalContainer}>

                    <View style={styles.modalContent}>

                        <Text style={styles.modalTitle}>{translations[language].modalTitle}</Text>

                        <Text style={styles.modalText}>{translations[language].modalText}</Text>

                        

                        <View style={styles.modalActions}>

                            <TouchableOpacity 

                                style={styles.cancelButton}

                                onPress={() => setShowForgotModal(false)}

                            >

                                <Text style={styles.cancelButtonText}>{translations[language].cancel}</Text>

                            </TouchableOpacity>

                            

                            <TouchableOpacity 

                                style={styles.resetButton}

                                onPress={handleForgotPasscode}

                            >

                                <Text style={styles.resetButtonText}>{translations[language].reset}</Text>

                            </TouchableOpacity>

                        </View>

                    </View>

                </View>

            </Modal>

        </View>

    );

}



const PinLock = ({ passcode, setPasscode, startAdTimer, language }: any) => {

    const handleNumberPress = (num: number) => {

        if (passcode.length < 6) {

            setPasscode(passcode + num);

        }

    };



    const handleDelete = () => {

        setPasscode(passcode.slice(0, -1));

    };



    React.useEffect(() => {

        if (passcode.length === 6) {

            validatePasscode(passcode);

        }

    }, [passcode]);



    const validatePasscode = async (code: string) => {

        const savedCode = await SecureStore.getItemAsync('appPasscode');

        if (savedCode) {

            if (code === savedCode) {

                startAdTimer();

            } else {

                Alert.alert(translations[language].error, translations[language].incorrectCode);

                setPasscode('');

            }

        } else {

            await SecureStore.setItemAsync('appPasscode', code);

            Alert.alert(translations[language].success, translations[language].codeSaved);

            startAdTimer();

        }

    };



    return (

        <View style={styles.pinContainer}>

            <Text style={styles.pinTitle}>{translations[language].pinTitle}</Text>

            

            {/* Passcode Dots */}

            <View style={styles.dotsContainer}>

                {[0, 1, 2, 3, 4, 5].map((index) => (

                    <View 

                        key={index} 

                        style={[

                            styles.pinDot,

                            index < passcode.length ? styles.pinDotFilled : styles.pinDotEmpty

                        ]}

                    />

                ))}

            </View>



            {/* Number Pad */}

            <View style={styles.numberPad}>

                {[1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map((num, index) => (

                    <TouchableOpacity

                        key={index}

                        style={styles.numberButton}

                        onPress={() => {

                            if (num === '⌫') {

                                handleDelete();

                            } else if (typeof num === 'number') {

                                handleNumberPress(num);

                            }

                        }}

                        disabled={num === ''}

                    >

                        <Text style={styles.numberText}>

                            {num === '⌫' ? '⌫' : num}

                        </Text>

                    </TouchableOpacity>

                ))}

            </View>

        </View>

    );

};



const styles = StyleSheet.create({

    container: {

        flex: 1,

        backgroundColor: '#0a0a0a',

        padding: 20,

    },

    header: {

        alignItems: 'center',

        marginTop: 60,

        marginBottom: 40,

    },

    title: {

        fontSize: 36,

        fontWeight: 'bold',

        color: '#ffffff',

        marginBottom: 10,

    },

    subtitle: {

        fontSize: 16,

        color: '#888',

        marginBottom: 20,

    },

    languageButton: {

        flexDirection: 'row',

        alignItems: 'center',

        backgroundColor: '#1a1a1a',

        padding: 10,

        borderRadius: 10,

        marginTop: 10,

    },

    languageButtonText: {

        color: '#007AFF',

        marginLeft: 8,

        fontSize: 14,

        fontWeight: 'bold',

    },

    methodSelector: {

        flexDirection: 'row',

        justifyContent: 'center',

        marginBottom: 40,

    },

    methodButton: {

        alignItems: 'center',

        padding: 15,

        marginHorizontal: 10,

        borderRadius: 15,

        backgroundColor: '#1a1a1a',

        minWidth: 80,

    },

    methodButtonActive: {

        backgroundColor: '#2a2a2a',

        borderColor: '#007AFF',

        borderWidth: 1,

    },

    methodText: {

        color: '#666',

        marginTop: 5,

        fontSize: 12,

    },

    methodTextActive: {

        color: '#007AFF',

    },

    lockInterface: {

        flex: 1,

        justifyContent: 'center',

    },

    patternContainer: {

        alignItems: 'center',

    },

    patternTitle: {

        color: '#fff',

        fontSize: 18,

        marginBottom: 30,

    },

    patternGrid: {

        flexDirection: 'row',

        flexWrap: 'wrap',

        width: 270,

        marginBottom: 20,

    },

    patternDot: {

        width: 70,

        height: 70,

        margin: 10,

        borderRadius: 35,

        backgroundColor: '#1a1a1a',

        borderWidth: 2,

        borderColor: '#333',

    },

    patternDotActive: {

        backgroundColor: '#007AFF',

        borderColor: '#007AFF',

    },

    clearPattern: {

        color: '#666',

        fontSize: 14,

    },

    pinContainer: {

        alignItems: 'center',

    },

    pinTitle: {

        color: '#fff',

        fontSize: 18,

        marginBottom: 30,

    },

    dotsContainer: {

        flexDirection: 'row',

        marginBottom: 50,

    },

    pinDot: {

        width: 20,

        height: 20,

        borderRadius: 10,

        marginHorizontal: 10,

    },

    pinDotEmpty: {

        backgroundColor: '#333',

        borderWidth: 2,

        borderColor: '#444',

    },

    pinDotFilled: {

        backgroundColor: '#007AFF',

    },

    numberPad: {

        flexDirection: 'row',

        flexWrap: 'wrap',

        justifyContent: 'center',

        width: 300,

    },

    numberButton: {

        width: 80,

        height: 80,

        justifyContent: 'center',

        alignItems: 'center',

        margin: 5,

        borderRadius: 40,

        backgroundColor: '#1a1a1a',

    },

    numberText: {

        fontSize: 24,

        color: '#ffffff',

        fontWeight: 'bold',

    },

    securityStatus: {

        flexDirection: 'row',

        alignItems: 'center',

        justifyContent: 'center',

        padding: 20,

    },

    securityText: {

        color: '#00FF88',

        marginLeft: 10,

        fontSize: 14,

    },

    forgotButton: {

        alignItems: 'center',

        padding: 15,

    },

    forgotText: {

        color: '#666',

        fontSize: 14,

    },

    adContainer: {

        flex: 1,

        justifyContent: 'center',

        alignItems: 'center',

        backgroundColor: 'rgba(0,0,0,0.8)',

    },

    adContent: {

        backgroundColor: 'white',

        padding: 30,

        borderRadius: 20,

        alignItems: 'center',

        width: '80%',

    },

    adTitle: {

        fontSize: 24,

        fontWeight: 'bold',

        marginBottom: 10,

    },

    adText: {

        fontSize: 18,

        marginBottom: 10,

        textAlign: 'center',

    },

    adTimer: {

        fontSize: 16,

        color: '#666',

        marginBottom: 20,

    },

    adProgressBar: {

        width: '100%',

        height: 10,

        backgroundColor: '#ddd',

        borderRadius: 5,

        overflow: 'hidden',

        marginBottom: 10,

    },

    adProgress: {

        height: '100%',

        backgroundColor: '#007AFF',

        borderRadius: 5,

    },

    adHint: {

        fontSize: 12,

        color: '#888',

        textAlign: 'center',

    },

    modalContainer: {

        flex: 1,

        justifyContent: 'center',

        alignItems: 'center',

        backgroundColor: 'rgba(0,0,0,0.5)',

    },

    modalContent: {

        backgroundColor: 'white',

        padding: 30,

        borderRadius: 20,

        width: '90%',

    },

    modalTitle: {

        fontSize: 22,

        fontWeight: 'bold',

        marginBottom: 15,

        textAlign: 'center',

        color: '#FF3B30',

    },

    modalText: {

        fontSize: 16,

        textAlign: 'center',

        marginBottom: 30,

        lineHeight: 24,

    },

    modalActions: {

        flexDirection: 'row',

        justifyContent: 'space-between',

    },

    cancelButton: {

        padding: 15,

        borderRadius: 10,

        flex: 1,

        marginRight: 10,

        alignItems: 'center',

        backgroundColor: '#f2f2f2',

    },

    cancelButtonText: {

        color: '#666',

        fontSize: 16,

        fontWeight: '600',

    },

    resetButton: {

        padding: 15,

        borderRadius: 10,

        flex: 1,

        marginLeft: 10,

        alignItems: 'center',

        backgroundColor: '#FF3B30',

    },

    resetButtonText: {

        color: 'white',

        fontSize: 16,

        fontWeight: '600',

    },

    languageModalContainer: {

        flex: 1,

        justifyContent: 'center',

        alignItems: 'center',

        backgroundColor: 'rgba(0,0,0,0.5)',

    },

    languageModalContent: {

        backgroundColor: 'white',

        padding: 30,

        borderRadius: 20,

        width: '90%',

        maxHeight: '80%',

    },

    languageModalTitle: {

        fontSize: 22,

        fontWeight: 'bold',

        marginBottom: 20,

        textAlign: 'center',

    },

    languageList: {

        maxHeight: 300,

        marginBottom: 20,

    },

    languageOption: {

        padding: 15,

        borderBottomWidth: 1,

        borderBottomColor: '#f0f0f0',

    },

    languageOptionActive: {

        backgroundColor: '#007AFF',

        borderRadius: 8,

    },

    languageOptionText: {

        fontSize: 16,

        color: '#333',

    },

    languageOptionTextActive: {

        color: 'white',

        fontWeight: 'bold',

    },

    languageModalClose: {

        padding: 15,

        borderRadius: 10,

        alignItems: 'center',

        backgroundColor: '#f2f2f2',

    },

    languageModalCloseText: {

        color: '#666',

        fontSize: 16,

        fontWeight: '600',

    },

});