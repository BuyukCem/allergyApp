import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { insertTestData, clearAllLogs } from '../services/testData';
import { exportDataToCSV } from '../services/database';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { useTranslation } from 'react-i18next';

export default function SettingsScreen() {
    const { t } = useTranslation();

    const handleInsertTestData = () => {
        Alert.alert(
            t('settings.insertTestDataTitle'),
            t('settings.insertTestDataMessage'),
            [
                { text: t('settings.cancel'), style: 'cancel' },
                {
                    text: t('settings.insert'),
                    onPress: () => {
                        const success = insertTestData();
                        if (success) {
                            Alert.alert(t('settings.successTitle'), t('settings.testDataInserted'));
                        } else {
                            Alert.alert(t('settings.errorTitle'), t('settings.testDataError'));
                        }
                    }
                }
            ]
        );
    };

    const handleClearLogs = () => {
        Alert.alert(
            t('settings.clearLogsTitle'),
            t('settings.clearLogsMessage'),
            [
                { text: t('settings.cancel'), style: 'cancel' },
                {
                    text: t('settings.deleteAll'),
                    style: 'destructive',
                    onPress: () => {
                        const success = clearAllLogs();
                        if (success) {
                            Alert.alert(t('settings.successTitle'), t('settings.logsCleared'));
                        } else {
                            Alert.alert(t('settings.errorTitle'), t('settings.clearLogsError'));
                        }
                    }
                }
            ]
        );
    };

    // Export data to CSV and share
    const handleExportData = async () => {
        try {
            // exportDataToCSV is synchronous
            const csv = exportDataToCSV();
            // @ts-ignore: documentDirectory may not be typed correctly
            const fileUri = FileSystem.documentDirectory + 'allergy_data.csv';
            // @ts-ignore: EncodingType may not be recognized in typings
            await FileSystem.writeAsStringAsync(fileUri, csv);
            await Sharing.shareAsync(fileUri);
        } catch (e) {
            console.error('Export error', e);
            // @ts-ignore: e may not have message property
            Alert.alert(t('settings.errorTitle'), e?.message ?? 'Export failed');
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.header}>{t('settings.title')}</Text>

                {/* Test Data Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>{t('settings.testDataSection')}</Text>
                    <Text style={styles.sectionDescription}>
                        {t('settings.testDataDescription')}
                    </Text>

                    <TouchableOpacity style={styles.button} onPress={handleInsertTestData}>
                        <Ionicons name="flask" size={24} color="#4CAF50" />
                        <View style={styles.buttonTextContainer}>
                            <Text style={styles.buttonTitle}>{t('settings.insertTestData')}</Text>
                            <Text style={styles.buttonSubtitle}>{t('settings.insertTestDataSubtitle')}</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#999" />
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.button, styles.dangerButton]} onPress={handleClearLogs}>
                        <Ionicons name="trash" size={24} color="#F44336" />
                        <View style={styles.buttonTextContainer}>
                            <Text style={[styles.buttonTitle, styles.dangerText]}>{t('settings.clearAllLogs')}</Text>
                            <Text style={styles.buttonSubtitle}>{t('settings.clearAllLogsSubtitle')}</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#999" />
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.button} onPress={handleExportData}>
                        <Ionicons name="download" size={24} color="#4CAF50" />
                        <View style={styles.buttonTextContainer}>
                            <Text style={styles.buttonTitle}>{t('settings.exportData')}</Text>
                            <Text style={styles.buttonSubtitle}>{t('settings.exportDataSubtitle')}</Text>
                        </View>
                        <Ionicons name="chevron-forward" size={20} color="#999" />
                    </TouchableOpacity>
                </View>

                {/* Info Section */}
                <View style={styles.infoBox}>
                    <Ionicons name="information-circle" size={24} color="#2196F3" />
                    <Text style={styles.infoText}>
                        {t('settings.infoMessage')}
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFBF5',
    },
    scrollContent: {
        padding: 20,
        paddingBottom: 100,
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 30,
        marginTop: 10,
    },
    section: {
        marginBottom: 30,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 8,
    },
    sectionDescription: {
        fontSize: 14,
        color: '#666',
        marginBottom: 15,
        lineHeight: 20,
    },
    button: {
        backgroundColor: 'white',
        borderRadius: 15,
        padding: 16,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    dangerButton: {
        borderWidth: 1,
        borderColor: '#FFEBEE',
    },
    buttonTextContainer: {
        flex: 1,
        marginLeft: 15,
    },
    buttonTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
        marginBottom: 2,
    },
    dangerText: {
        color: '#F44336',
    },
    buttonSubtitle: {
        fontSize: 13,
        color: '#999',
    },
    infoBox: {
        flexDirection: 'row',
        backgroundColor: '#E3F2FD',
        borderRadius: 12,
        padding: 15,
        alignItems: 'flex-start',
    },
    infoText: {
        flex: 1,
        marginLeft: 12,
        fontSize: 14,
        color: '#1976D2',
        lineHeight: 20,
    },
});
