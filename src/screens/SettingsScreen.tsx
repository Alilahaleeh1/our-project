import React, { useState, useEffect, useRef } from 'react';

import {

    View,

    Text,

    TouchableOpacity,

    StyleSheet,

    Alert,

    ScrollView,

    TextInput,

    Modal,

    Animated

} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import * as SecureStore from 'expo-secure-store';

import AsyncStorage from '@react-native-async-storage/async-storage';

import * as Localization from 'expo-localization';



// ترجمة للإعدادات - 13 لغة

const translations = {

    ar: {

        headerTitle: "الإعدادات", sectionTitleSecurity: "الأمان", sectionTitleApp: "التطبيق",

        optionTitleChangePasscode: "تغيير الرمز السري", optionSubtitleChangePasscode: "تحديث رمز الدخول الحالي",

        optionTitleVersion: "إصدار التطبيق", optionSubtitleVersion: "3.0.0",

        optionTitleOS: "نظام التشغيل", optionSubtitleOS: "iOS / Android",

        modalTitle: "تغيير الرمز السري", passcodePlaceholderCurrent: "الرمز الحالي",

        passcodePlaceholderNew: "الرمز الجديد (6 أرقام)", passcodePlaceholderConfirm: "تأكيد الرمز الجديد",

        cancel: "إلغاء", confirm: "تأكيد", error: "خطأ", errorLength: "الرمز يجب أن يكون 6 أرقام",

        errorMatch: "الرموز غير متطابقة", errorCurrent: "الرمز الحالي غير صحيح", success: "نجاح",

        successChange: "تم تغيير الرمز بنجاح", adTitle: "🔄 جاري التحديث",

        adText: "شكراً لتحديثك إعدادات الأمان", adHint: "الإعلانات تساعدنا على التطوير"

    },

    en: {

        headerTitle: "Settings", sectionTitleSecurity: "Security", sectionTitleApp: "Application",

        optionTitleChangePasscode: "Change Passcode", optionSubtitleChangePasscode: "Update current login code",

        optionTitleVersion: "App Version", optionSubtitleVersion: "3.0.0",

        optionTitleOS: "Operating System", optionSubtitleOS: "iOS / Android",

        modalTitle: "Change Passcode", passcodePlaceholderCurrent: "Current code",

        passcodePlaceholderNew: "New code (6 digits)", passcodePlaceholderConfirm: "Confirm new code",

        cancel: "Cancel", confirm: "Confirm", error: "Error", errorLength: "Code must be 6 digits",

        errorMatch: "Codes do not match", errorCurrent: "Current code is incorrect", success: "Success",

        successChange: "Code changed successfully", adTitle: "🔄 Updating",

        adText: "Thank you for updating security settings", adHint: "Ads help us with development"

    },

    he: {

        headerTitle: "הגדרות", sectionTitleSecurity: "אבטחה", sectionTitleApp: "יישום",

        optionTitleChangePasscode: "שנה קוד גישה", optionSubtitleChangePasscode: "עדכן קוד כניסה נוכחי",

        optionTitleVersion: "גרסת אפליקציה", optionSubtitleVersion: "3.0.0",

        optionTitleOS: "מערכת הפעלה", optionSubtitleOS: "iOS / Android",

        modalTitle: "שנה קוד גישה", passcodePlaceholderCurrent: "קוד נוכחי",

        passcodePlaceholderNew: "קוד חדש (6 ספרות)", passcodePlaceholderConfirm: "אשר קוד חדש",

        cancel: "ביטול", confirm: "אישור", error: "שגיאה", errorLength: "הקוד חייב להיות 6 ספרות",

        errorMatch: "הקודים לא תואמים", errorCurrent: "הקוד הנוכחי שגוי", success: "הצלחה",

        successChange: "הקוד שונה בהצלחה", adTitle: "🔄 מתעדכן",

        adText: "תודה שעדכנת את הגדרות האבטחה", adHint: "פרסומות עוזרות לנו בפיתוח"

    },

    de: {

        headerTitle: "Einstellungen", sectionTitleSecurity: "Sicherheit", sectionTitleApp: "Anwendung",

        optionTitleChangePasscode: "Passcode ändern", optionSubtitleChangePasscode: "Aktuellen Login-Code aktualisieren",

        optionTitleVersion: "App-Version", optionSubtitleVersion: "3.0.0",

        optionTitleOS: "Betriebssystem", optionSubtitleOS: "iOS / Android",

        modalTitle: "Passcode ändern", passcodePlaceholderCurrent: "Aktueller Code",

        passcodePlaceholderNew: "Neuer Code (6 Ziffern)", passcodePlaceholderConfirm: "Neuen Code bestätigen",

        cancel: "Abbrechen", confirm: "Bestätigen", error: "Fehler", errorLength: "Code muss 6 Ziffern haben",

        errorMatch: "Codes stimmen nicht überein", errorCurrent: "Aktueller Code ist falsch", success: "Erfolg",

        successChange: "Code erfolgreich geändert", adTitle: "🔄 Wird aktualisiert",

        adText: "Danke für die Aktualisierung der Sicherheitseinstellungen", adHint: "Anzeigen helfen uns bei der Entwicklung"

    },

    fr: {

        headerTitle: "Paramètres", sectionTitleSecurity: "Sécurité", sectionTitleApp: "Application",

        optionTitleChangePasscode: "Changer le code", optionSubtitleChangePasscode: "Mettre à jour le code de connexion actuel",

        optionTitleVersion: "Version de l'application", optionSubtitleVersion: "3.0.0",

        optionTitleOS: "Système d'exploitation", optionSubtitleOS: "iOS / Android",

        modalTitle: "Changer le code", passcodePlaceholderCurrent: "Code actuel",

        passcodePlaceholderNew: "Nouveau code (6 chiffres)", passcodePlaceholderConfirm: "Confirmer le nouveau code",

        cancel: "Annuler", confirm: "Confirmer", error: "Erreur", errorLength: "Le code doit comporter 6 chiffres",

        errorMatch: "Les codes ne correspondent pas", errorCurrent: "Le code actuel est incorrect", success: "Succès",

        successChange: "Code changé avec succès", adTitle: "🔄 Mise à jour",

        adText: "Merci d'avoir mis à jour les paramètres de sécurité", adHint: "Les publicités nous aident dans le développement"

    },

    hi: {

        headerTitle: "सेटिंग्स", sectionTitleSecurity: "सुरक्षा", sectionTitleApp: "एप्लिकेशन",

        optionTitleChangePasscode: "पासकोड बदलें", optionSubtitleChangePasscode: "वर्तमान लॉगिन कोड अपडेट करें",

        optionTitleVersion: "ऐप संस्करण", optionSubtitleVersion: "3.0.0",

        optionTitleOS: "ऑपरेटिंग सिस्टम", optionSubtitleOS: "iOS / Android",

        modalTitle: "पासकोड बदलें", passcodePlaceholderCurrent: "वर्तमान कोड",

        passcodePlaceholderNew: "नया कोड (6 अंक)", passcodePlaceholderConfirm: "नए कोड की पुष्टि करें",

        cancel: "रद्द करें", confirm: "पुष्टि करें", error: "त्रुटि", errorLength: "कोड 6 अंकों का होना चाहिए",

        errorMatch: "कोड मेल नहीं खाते", errorCurrent: "वर्तमान कोड गलत है", success: "सफलता",

        successChange: "कोड सफलतापूर्वक बदल गया", adTitle: "🔄 अपडेट हो रहा है",

        adText: "सुरक्षा सेटिंग्स अपडेट करने के लिए धन्यवाद", adHint: "विज्ञापन विकास में हमारी मदद करते हैं"

    },

    es: {

        headerTitle: "Configuración", sectionTitleSecurity: "Seguridad", sectionTitleApp: "Aplicación",

        optionTitleChangePasscode: "Cambiar código", optionSubtitleChangePasscode: "Actualizar código de acceso actual",

        optionTitleVersion: "Versión de la app", optionSubtitleVersion: "3.0.0",

        optionTitleOS: "Sistema operativo", optionSubtitleOS: "iOS / Android",

        modalTitle: "Cambiar código", passcodePlaceholderCurrent: "Código actual",

        passcodePlaceholderNew: "Nuevo código (6 dígitos)", passcodePlaceholderConfirm: "Confirmar nuevo código",

        cancel: "Cancelar", confirm: "Confirmar", error: "Error", errorLength: "El código debe tener 6 dígitos",

        errorMatch: "Los códigos no coinciden", errorCurrent: "El código actual es incorrecto", success: "Éxito",

        successChange: "Código cambiado exitosamente", adTitle: "🔄 Actualizando",

        adText: "Gracias por actualizar la configuración de seguridad", adHint: "Los anuncios nos ayudan con el desarrollo"

    },

    zh: {

        headerTitle: "设置", sectionTitleSecurity: "安全", sectionTitleApp: "应用程序",

        optionTitleChangePasscode: "更改密码", optionSubtitleChangePasscode: "更新当前登录代码",

        optionTitleVersion: "应用版本", optionSubtitleVersion: "3.0.0",

        optionTitleOS: "操作系统", optionSubtitleOS: "iOS / Android",

        modalTitle: "更改密码", passcodePlaceholderCurrent: "当前代码",

        passcodePlaceholderNew: "新代码 (6位数字)", passcodePlaceholderConfirm: "确认新代码",

        cancel: "取消", confirm: "确认", error: "错误", errorLength: "代码必须为6位数字",

        errorMatch: "代码不匹配", errorCurrent: "当前代码不正确", success: "成功",

        successChange: "代码更改成功", adTitle: "🔄 更新中",

        adText: "感谢您更新安全设置", adHint: "广告帮助我们进行开发"

    },

    ko: {

        headerTitle: "설정", sectionTitleSecurity: "보안", sectionTitleApp: "응용 프로그램",

        optionTitleChangePasscode: "비밀번호 변경", optionSubtitleChangePasscode: "현재 로그인 코드 업데이트",

        optionTitleVersion: "앱 버전", optionSubtitleVersion: "3.0.0",

        optionTitleOS: "운영 체제", optionSubtitleOS: "iOS / Android",

        modalTitle: "비밀번호 변경", passcodePlaceholderCurrent: "현재 코드",

        passcodePlaceholderNew: "새 코드 (6자리)", passcodePlaceholderConfirm: "새 코드 확인",

        cancel: "취소", confirm: "확인", error: "오류", errorLength: "코드는 6자리여야 합니다",

        errorMatch: "코드가 일치하지 않습니다", errorCurrent: "현재 코드가不正确합니다", success: "성공",

        successChange: "코드가 성공적으로 변경됨", adTitle: "🔄 업데이트 중",

        adText: "보안 설정을 업데이트해 주셔서 감사합니다", adHint: "광고는 개발에 도움이 됩니다"

    },

    tr: {

        headerTitle: "Ayarlar", sectionTitleSecurity: "Güvenlik", sectionTitleApp: "Uygulama",

        optionTitleChangePasscode: "Şifreyi Değiştir", optionSubtitleChangePasscode: "Mevcut giriş kodunu güncelle",

        optionTitleVersion: "Uygulama Sürümü", optionSubtitleVersion: "3.0.0",

        optionTitleOS: "İşletim Sistemi", optionSubtitleOS: "iOS / Android",

        modalTitle: "Şifreyi Değiştir", passcodePlaceholderCurrent: "Mevcut kod",

        passcodePlaceholderNew: "Yeni kod (6 basamak)", passcodePlaceholderConfirm: "Yeni kodu onayla",

        cancel: "İptal", confirm: "Onayla", error: "Hata", errorLength: "Kod 6 basamaklı olmalıdır",

        errorMatch: "Kodlar eşleşmiyor", errorCurrent: "Mevcut kod yanlış", success: "Başarı",

        successChange: "Kod başarıyla değiştirildi", adTitle: "🔄 Güncelleniyor",

        adText: "Güvenlik ayarlarını güncellediğiniz için teşekkürler", adHint: "Reklamlar geliştirmemize yardımcı olur"

    },

    it: {

        headerTitle: "Impostazioni", sectionTitleSecurity: "Sicurezza", sectionTitleApp: "Applicazione",

        optionTitleChangePasscode: "Cambia codice", optionSubtitleChangePasscode: "Aggiorna codice di accesso corrente",

        optionTitleVersion: "Versione app", optionSubtitleVersion: "3.0.0",

        optionTitleOS: "Sistema operativo", optionSubtitleOS: "iOS / Android",

        modalTitle: "Cambia codice", passcodePlaceholderCurrent: "Codice attuale",

        passcodePlaceholderNew: "Nuovo codice (6 cifre)", passcodePlaceholderConfirm: "Conferma nuovo codice",

        cancel: "Annulla", confirm: "Conferma", error: "Errore", errorLength: "Il codice deve essere di 6 cifre",

        errorMatch: "I codici non corrispondono", errorCurrent: "Il codice attuale è errato", success: "Successo",

        successChange: "Codice cambiato con successo", adTitle: "🔄 Aggiornamento",

        adText: "Grazie per aver aggiornato le impostazioni di sicurezza", adHint: "Le pubblicità ci aiutano con lo sviluppo"

    },

    ru: {

        headerTitle: "Настройки", sectionTitleSecurity: "Безопасность", sectionTitleApp: "Приложение",

        optionTitleChangePasscode: "Изменить код", optionSubtitleChangePasscode: "Обновить текущий код входа",

        optionTitleVersion: "Версия приложения", optionSubtitleVersion: "3.0.0",

        optionTitleOS: "Операционная система", optionSubtitleOS: "iOS / Android",

        modalTitle: "Изменить код", passcodePlaceholderCurrent: "Текущий код",

        passcodePlaceholderNew: "Новый код (6 цифр)", passcodePlaceholderConfirm: "Подтвердить новый код",

        cancel: "Отмена", confirm: "Подтвердить", error: "Ошибка", errorLength: "Код должен быть 6 цифр",

        errorMatch: "Коды не совпадают", errorCurrent: "Текущий код неверен", success: "Успех",

        successChange: "Код успешно изменен", adTitle: "🔄 Обновление",

        adText: "Спасибо за обновление настроек безопасности", adHint: "Реклама помогает нам в разработке"

    },

    ja: {

        headerTitle: "設定", sectionTitleSecurity: "セキュリティ", sectionTitleApp: "アプリケーション",

        optionTitleChangePasscode: "パスコードを変更", optionSubtitleChangePasscode: "現在のログインコードを更新",

        optionTitleVersion: "アプリバージョン", optionSubtitleVersion: "3.0.0",

        optionTitleOS: "オペレーティングシステム", optionSubtitleOS: "iOS / Android",

        modalTitle: "パスコードを変更", passcodePlaceholderCurrent: "現在のコード",

        passcodePlaceholderNew: "新しいコード (6桁)", passcodePlaceholderConfirm: "新しいコードを確認",

        cancel: "キャンセル", confirm: "確認", error: "エラー", errorLength: "コードは6桁である必要があります",

        errorMatch: "コードが一致しません", errorCurrent: "現在のコードが正しくありません", success: "成功",

        successChange: "コードが正常に変更されました", adTitle: "🔄 更新中",

        adText: "セキュリティ設定を更新していただきありがとうございます", adHint: "広告は開発に役立ちます"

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



export default function SettingsScreen({ navigation }: any) {

    const [currentPasscode, setCurrentPasscode] = useState('');

    const [newPasscode, setNewPasscode] = useState('');

    const [confirmPasscode, setConfirmPasscode] = useState('');

    const [isResetModalVisible, setIsResetModalVisible] = useState(false);

    const [showAd, setShowAd] = useState(false);

    const [adTimeLeft, setAdTimeLeft] = useState(10);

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

            setIsResetModalVisible(false);

            setCurrentPasscode('');

            setNewPasscode('');

            setConfirmPasscode('');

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

            }

        } catch (error) {

            setLanguage('en');

        }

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



    const handleResetPasscode = async () => {

        if (newPasscode.length !== 6) {

            Alert.alert(translations[language].error, translations[language].errorLength);

            return;

        }



        if (newPasscode !== confirmPasscode) {

            Alert.alert(translations[language].error, translations[language].errorMatch);

            return;

        }



        try {

            const savedPasscode = await SecureStore.getItemAsync('appPasscode');

            if (savedPasscode !== currentPasscode) {

                Alert.alert(translations[language].error, translations[language].errorCurrent);

                return;

            }



            startAdTimer();

            

            setTimeout(async () => {

                await SecureStore.setItemAsync('appPasscode', newPasscode);

                Alert.alert(translations[language].success, translations[language].successChange);

            }, 10000);



        } catch (error) {

            Alert.alert(translations[language].error, "Error changing code");

        }

    };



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



    return (

        <View style={styles.container}>

            <AdModal />

            

            <View style={styles.header}>

                <TouchableOpacity onPress={() => navigation.goBack()}>

                    <Ionicons name="arrow-back" size={24} color="#007AFF" />

                </TouchableOpacity>

                <Text style={styles.headerTitle}>{translations[language].headerTitle}</Text>

                <View style={{ width: 24 }} />

            </View>



            <ScrollView style={styles.content}>

                <View style={styles.section}>

                    <Text style={styles.sectionTitle}>{translations[language].sectionTitleSecurity}</Text>

                    

                    <TouchableOpacity 

                        style={styles.option}

                        onPress={() => setIsResetModalVisible(true)}

                    >

                        <Ionicons name="key" size={24} color="#007AFF" />

                        <View style={styles.optionText}>

                            <Text style={styles.optionTitle}>{translations[language].optionTitleChangePasscode}</Text>

                            <Text style={styles.optionSubtitle}>{translations[language].optionSubtitleChangePasscode}</Text>

                        </View>

                        <Ionicons name="chevron-forward" size={20} color="#666" />

                    </TouchableOpacity>

                </View>



                <View style={styles.section}>

                    <Text style={styles.sectionTitle}>{translations[language].sectionTitleApp}</Text>

                    

                    <View style={styles.option}>

                        <Ionicons name="images" size={24} color="#007AFF" />

                        <View style={styles.optionText}>

                            <Text style={styles.optionTitle}>{translations[language].optionTitleVersion}</Text>

                            <Text style={styles.optionSubtitle}>{translations[language].optionSubtitleVersion}</Text>

                        </View>

                    </View>



                    <View style={styles.option}>

                        <Ionicons name="phone-portrait" size={24} color="#007AFF" />

                        <View style={styles.optionText}>

                            <Text style={styles.optionTitle}>{translations[language].optionTitleOS}</Text>

                            <Text style={styles.optionSubtitle}>{translations[language].optionSubtitleOS}</Text>

                        </View>

                    </View>

                </View>

            </ScrollView>



            <Modal

                visible={isResetModalVisible}

                transparent={true}

                animationType="slide"

                onRequestClose={() => setIsResetModalVisible(false)}

            >

                <View style={styles.modalContainer}>

                    <View style={styles.modalContent}>

                        <Text style={styles.modalTitle}>{translations[language].modalTitle}</Text>

                        

                        <TextInput

                            style={styles.passcodeInput}

                            placeholder={translations[language].passcodePlaceholderCurrent}

                            secureTextEntry

                            value={currentPasscode}

                            onChangeText={setCurrentPasscode}

                            keyboardType="numeric"

                            maxLength={6}

                        />

                        

                        <TextInput

                            style={styles.passcodeInput}

                            placeholder={translations[language].passcodePlaceholderNew}

                            secureTextEntry

                            value={newPasscode}

                            onChangeText={setNewPasscode}

                            keyboardType="numeric"

                            maxLength={6}

                        />

                        

                        <TextInput

                            style={styles.passcodeInput}

                            placeholder={translations[language].passcodePlaceholderConfirm}

                            secureTextEntry

                            value={confirmPasscode}

                            onChangeText={setConfirmPasscode}

                            keyboardType="numeric"

                            maxLength={6}

                        />



                        <View style={styles.modalActions}>

                            <TouchableOpacity 

                                style={styles.cancelButton}

                                onPress={() => setIsResetModalVisible(false)}

                            >

                                <Text style={styles.cancelButtonText}>{translations[language].cancel}</Text>

                            </TouchableOpacity>

                            

                            <TouchableOpacity 

                                style={styles.confirmButton}

                                onPress={handleResetPasscode}

                            >

                                <Text style={styles.confirmButtonText}>{translations[language].confirm}</Text>

                            </TouchableOpacity>

                        </View>

                    </View>

                </View>

            </Modal>

        </View>

    );

}



const styles = StyleSheet.create({

    container: {

        flex: 1,

        backgroundColor: '#ffffff',

    },

    header: {

        flexDirection: 'row',

        alignItems: 'center',

        justifyContent: 'space-between',

        paddingTop: 60,

        paddingHorizontal: 20,

        paddingBottom: 20,

        backgroundColor: '#ffffff',

        borderBottomWidth: 1,

        borderBottomColor: '#e5e5e5',

    },

    headerTitle: {

        fontSize: 22,

        fontWeight: 'bold',

        color: '#000000',

    },

    content: {

        flex: 1,

        padding: 20,

    },

    section: {

        marginBottom: 30,

    },

    sectionTitle: {

        fontSize: 20,

        fontWeight: 'bold',

        color: '#000000',

        marginBottom: 15,

    },

    option: {

        flexDirection: 'row',

        alignItems: 'center',

        paddingVertical: 15,

        borderBottomWidth: 1,

        borderBottomColor: '#f2f2f2',

    },

    optionText: {

        flex: 1,

        marginLeft: 15,

    },

    optionTitle: {

        fontSize: 17,

        fontWeight: '600',

        color: '#000000',

    },

    optionSubtitle: {

        fontSize: 14,

        color: '#666666',

        marginTop: 2,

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

        marginBottom: 20,

        textAlign: 'center',

    },

    passcodeInput: {

        borderWidth: 1,

        borderColor: '#ddd',

        borderRadius: 10,

        padding: 15,

        fontSize: 16,

        marginBottom: 15,

        textAlign: 'center',

    },

    modalActions: {

        flexDirection: 'row',

        justifyContent: 'space-between',

        marginTop: 20,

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

    confirmButton: {

        padding: 15,

        borderRadius: 10,

        flex: 1,

        marginLeft: 10,

        alignItems: 'center',

        backgroundColor: '#007AFF',

    },

    confirmButtonText: {

        color: 'white',

        fontSize: 16,

        fontWeight: '600',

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

});