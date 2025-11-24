import React, { useState, useRef, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TextInput, KeyboardAvoidingView, Platform, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { addLog, getAllLogs, getWeeklyAverage, checkLogForToday, getSymptoms } from '../services/database';
import { useRouter, useFocusEffect } from 'expo-router';
import { useTranslation } from 'react-i18next';

import IntensitySlider from '../components/IntensitySlider';
import SymptomsGrid from '../components/SymptomsGrid';

export default function HomeScreen() {
    const { t } = useTranslation();
    const router = useRouter();
    const [intensity, setIntensity] = useState(5);
    const [symptoms, setSymptoms] = useState<any[]>([]);
    const [scrollEnabled, setScrollEnabled] = useState(true);
    const [note, setNote] = useState('');
    const [hasLoggedToday, setHasLoggedToday] = useState(false);
    const scrollViewRef = useRef<ScrollView>(null);

    useFocusEffect(
        useCallback(() => {
            loadSymptoms();
            // Check if already logged today
            const logged = checkLogForToday();
            setHasLoggedToday(logged);
        }, [])
    );

    const loadSymptoms = () => {
        const dbSymptoms = getSymptoms();
        // Add 'selected' property for UI state
        const symptomsWithSelection = dbSymptoms.map((s: any) => ({
            ...s,
            selected: false
        }));
        setSymptoms(symptomsWithSelection);
    };

    const handleToggleSymptom = (id: number) => {
        setSymptoms(prev => prev.map(s =>
            s.id === id ? { ...s, selected: !s.selected } : s
        ));
    };

    const handleEditSymptoms = () => {
        router.push('/symptoms');
    };

    const handleIntensityChange = (value: number) => {
        setIntensity(value);
    };

    const handleSave = () => {
        const selectedSymptoms = symptoms.filter(s => s.selected).map(s => s.name);
        if (selectedSymptoms.length === 0 && !note) {
            Alert.alert(t('home.emptyLogTitle'), t('home.emptyLogMessage'));
            return;
        }
        addLog(intensity, selectedSymptoms, note);
        Alert.alert(t('home.successTitle'), t('home.successMessage'));
        setNote('');
        setHasLoggedToday(true);
    };


    if (hasLoggedToday) {
        return (
            <SafeAreaView style={styles.container}>
                <View style={styles.successContainer}>
                    <Ionicons name="checkmark-circle" size={80} color="#A8E6CF" />
                    <Text style={styles.successTitle}>{t('home.allDoneTitle')}</Text>
                    <Text style={styles.successMessage}>
                        {t('home.allDoneMessage')}
                    </Text>

                    <View style={styles.datePill}>
                        <Ionicons name="calendar" size={20} color="#FF76A0" style={{ marginRight: 8 }} />
                        <Text style={styles.dateText}>
                            {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                        </Text>
                    </View>
                </View>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={{ flex: 1 }}
                keyboardVerticalOffset={0}
            >
                <ScrollView
                    ref={scrollViewRef}
                    contentContainerStyle={styles.scrollContent}
                    scrollEnabled={scrollEnabled}
                >
                    <View style={styles.header}>
                        <View>
                            <Text style={styles.subHeader}>{t('home.todaysLog')}</Text>
                            <Text style={styles.headerTitle}>{t('home.howDoYouFeel')}</Text>
                        </View>
                    </View>

                    <View style={styles.datePill}>
                        <Ionicons name="calendar" size={20} color="#FF76A0" style={{ marginRight: 8 }} />
                        <Text style={styles.dateText}>
                            {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                        </Text>
                    </View>

                    <IntensitySlider
                        onValueChange={handleIntensityChange}
                        onSlidingStart={() => setScrollEnabled(false)}
                        onSlidingComplete={() => setScrollEnabled(true)}
                    />

                    <SymptomsGrid
                        symptoms={symptoms}
                        onToggleSymptom={handleToggleSymptom}
                        onEdit={handleEditSymptoms}
                    />

                    {/* Add Note Section */}
                    <View style={styles.addNoteContainer}>
                        <View style={styles.addNoteHeader}>
                            <View style={styles.addNoteIcon}>
                                <Ionicons name="create" size={20} color="#8E44AD" />
                            </View>
                            <Text style={styles.addNoteTitle}>{t('home.addNote')}</Text>
                        </View>
                        <TextInput
                            style={styles.textInput}
                            placeholder={t('home.notePlaceholder')}
                            placeholderTextColor="#B39DDB"
                            multiline
                            value={note}
                            onChangeText={setNote}
                            onFocus={() => {
                                setTimeout(() => {
                                    scrollViewRef.current?.scrollToEnd({ animated: true });
                                }, 100);
                            }}
                        />
                    </View>

                    {/* Save Button */}
                    <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                        <Text style={styles.saveButtonText}>{t('home.saveDailyLog')}</Text>
                    </TouchableOpacity>

                </ScrollView>
            </KeyboardAvoidingView>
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
        paddingBottom: 100, // Space for bottom tab bar
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
        marginTop: 10,
    },
    subHeader: {
        fontSize: 14,
        color: '#888',
        fontWeight: '600',
        marginBottom: 5,
        textTransform: 'uppercase',
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
    },
    avatarPlaceholder: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#E0E0E0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#555',
    },
    datePill: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 30,
        alignSelf: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
        marginBottom: 30,
    },
    dateText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    addNoteContainer: {
        marginTop: 20,
        backgroundColor: '#F3E5F5', // Light purple
        borderRadius: 20,
        padding: 20,
        minHeight: 120,
        marginBottom: 20,
    },
    addNoteHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
    },
    addNoteIcon: {
        width: 30,
        height: 30,
        borderRadius: 15,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    addNoteTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#4A148C',
    },
    textInput: {
        fontSize: 16,
        color: '#4A148C',
        textAlignVertical: 'top',
        minHeight: 60,
    },
    saveButton: {
        backgroundColor: '#FF76A0',
        paddingVertical: 15,
        borderRadius: 30,
        alignItems: 'center',
        shadowColor: '#FF76A0',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
        marginTop: 10,
    },
    saveButtonText: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },
    successContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    successTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 20,
        marginBottom: 10,
    },
    successMessage: {
        fontSize: 16,
        color: '#666',
        textAlign: 'center',
        marginBottom: 30,
    },
});
