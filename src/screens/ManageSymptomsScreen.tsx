import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getSymptoms, addSymptom, deleteSymptom, updateSymptomOrder, updateSymptom } from '../services/database';
import { useRouter } from 'expo-router';
import { FlatList } from 'react-native';
import { useTranslation } from 'react-i18next';

const ICONS = ['eye', 'water', 'medical', 'sunny', 'thermometer', 'fitness', 'nutrition', 'medkit'];
const COLORS = ['#FF76A0', '#76D6FF', '#A8E6CF', '#FFD3B6', '#E6A8D7', '#FFF59D'];

export default function ManageSymptomsScreen() {
    const { t } = useTranslation();
    const router = useRouter();
    const [symptoms, setSymptoms] = useState<any[]>([]);
    const [newName, setNewName] = useState('');
    const [selectedIcon, setSelectedIcon] = useState(ICONS[0]);
    const [selectedColor, setSelectedColor] = useState(COLORS[0]);
    const [editingSymptomId, setEditingSymptomId] = useState<number | null>(null);

    useEffect(() => {
        loadSymptoms();
    }, []);

    const loadSymptoms = () => {
        const data = getSymptoms();
        setSymptoms(data);
    };

    const handleAdd = () => {
        if (!newName.trim()) {
            Alert.alert(t('manageSymptoms.errorTitle'), t('manageSymptoms.errorMessage'));
            return;
        }
        addSymptom(newName, selectedIcon, selectedColor);
        setNewName('');
        loadSymptoms();
    };

    const handleDelete = (id: number) => {
        Alert.alert(
            t('manageSymptoms.deleteTitle'),
            t('manageSymptoms.deleteMessage'),
            [
                { text: t('manageSymptoms.cancel'), style: "cancel" },
                {
                    text: t('manageSymptoms.delete'),
                    style: "destructive",
                    onPress: () => {
                        deleteSymptom(id);
                        loadSymptoms();
                    }
                }
            ]
        );
    };

    const handleEdit = (symptom: any) => {
        setEditingSymptomId(symptom.id);
        setNewName(symptom.name);
        setSelectedIcon(symptom.icon);
        setSelectedColor(symptom.color);
    };

    const handleUpdate = () => {
        if (!newName.trim()) {
            Alert.alert(t('manageSymptoms.errorTitle'), t('manageSymptoms.errorMessage'));
            return;
        }
        if (editingSymptomId !== null) {
            updateSymptom(editingSymptomId, newName, selectedIcon, selectedColor);
            cancelEdit();
            loadSymptoms();
        }
    };

    const cancelEdit = () => {
        setEditingSymptomId(null);
        setNewName('');
        setSelectedIcon(ICONS[0]);
        setSelectedColor(COLORS[0]);
    };

    const renderItem = ({ item }: { item: any }) => (
        <View style={styles.itemContainer}>
            <View style={[styles.iconContainer, { backgroundColor: item.color }]}>
                <Ionicons name={item.icon} size={24} color="white" />
            </View>
            <Text style={styles.itemName}>{item.name}</Text>

            <View style={styles.actionsContainer}>
                <TouchableOpacity onPress={() => handleEdit(item)} style={styles.editButton}>
                    <Ionicons name="create" size={24} color="#4A90E2" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteButton}>
                    <Ionicons name="trash-outline" size={24} color="#FF5252" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={{ flex: 1 }}>
            <SafeAreaView style={styles.container}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()}>
                        <Ionicons name="arrow-back" size={24} color="#333" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>{t('manageSymptoms.title')}</Text>
                    <View style={{ width: 24 }} />
                </View>

                <View style={styles.formContainer}>
                    <View style={styles.formHeader}>
                        <Text style={styles.sectionTitle}>
                            {editingSymptomId ? t('manageSymptoms.editSymptom') : t('manageSymptoms.addNewSymptom')}
                        </Text>
                        {editingSymptomId && (
                            <TouchableOpacity onPress={cancelEdit} style={styles.cancelButton}>
                                <Text style={styles.cancelButtonText}>{t('manageSymptoms.cancelEdit')}</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                    <TextInput
                        style={styles.input}
                        placeholder={t('manageSymptoms.symptomNamePlaceholder')}
                        value={newName}
                        onChangeText={setNewName}
                    />

                    <Text style={styles.label}>{t('manageSymptoms.selectIcon')}</Text>
                    <FlatList
                        data={ICONS}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={[styles.selectionItem, selectedIcon === item && styles.selectedItem]}
                                onPress={() => setSelectedIcon(item)}
                            >
                                <Ionicons name={item as any} size={24} color="#555" />
                            </TouchableOpacity>
                        )}
                        keyExtractor={item => item}
                        style={styles.selectionList}
                    />

                    <Text style={styles.label}>{t('manageSymptoms.selectColor')}</Text>
                    <FlatList
                        data={COLORS}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        renderItem={({ item }) => (
                            <TouchableOpacity
                                style={[styles.colorItem, { backgroundColor: item }, selectedColor === item && styles.selectedColor]}
                                onPress={() => setSelectedColor(item)}
                            />
                        )}
                        keyExtractor={item => item}
                        style={styles.selectionList}
                    />

                    <TouchableOpacity
                        style={styles.addButton}
                        onPress={editingSymptomId ? handleUpdate : handleAdd}
                    >
                        <Text style={styles.addButtonText}>
                            {editingSymptomId ? t('manageSymptoms.updateSymptom') : t('manageSymptoms.addSymptom')}
                        </Text>
                    </TouchableOpacity>
                </View>

                <FlatList
                    data={symptoms}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={renderItem}
                    contentContainerStyle={styles.listContent}
                />
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFBF5',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    formContainer: {
        padding: 20,
        backgroundColor: 'white',
        margin: 20,
        borderRadius: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#333',
    },
    input: {
        borderWidth: 1,
        borderColor: '#DDD',
        borderRadius: 10,
        padding: 12,
        marginBottom: 15,
        fontSize: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#666',
        marginBottom: 10,
    },
    selectionList: {
        marginBottom: 15,
    },
    selectionItem: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F0F0F0',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    selectedItem: {
        borderWidth: 2,
        borderColor: '#FF76A0',
        backgroundColor: '#FFE5E5',
    },
    colorItem: {
        width: 40,
        height: 40,
        borderRadius: 20,
        marginRight: 10,
    },
    selectedColor: {
        borderWidth: 3,
        borderColor: '#333',
    },
    addButton: {
        backgroundColor: '#FF76A0',
        padding: 15,
        borderRadius: 100,
        alignItems: 'center',
        marginTop: 10,
    },
    addButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    listContent: {
        paddingHorizontal: 20,
        paddingBottom: 40,
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 15,
        marginBottom: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    itemName: {
        flex: 1,
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    actionsContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    dragHandle: {
        padding: 5,
        marginRight: 5,
    },
    editButton: {
        padding: 5,
        marginRight: 10,
    },
    deleteButton: {
        padding: 5,
    },
    formHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 0,
    },
    cancelButton: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        backgroundColor: '#F0F0F0',
        borderRadius: 8,
    },
    cancelButtonText: {
        color: '#666',
        fontSize: 14,
        fontWeight: '600',
    },
});
