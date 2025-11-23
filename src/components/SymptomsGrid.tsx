import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import SymptomCard from './SymptomCard';

interface Symptom {
    id: number;
    name: string;
    status: string;
    icon: string;
    color: string;
    selected: boolean;
}

interface SymptomsGridProps {
    symptoms: Symptom[];
    onToggleSymptom: (id: number) => void;
    onEdit: () => void;
}

export default function SymptomsGrid({ symptoms, onToggleSymptom, onEdit }: SymptomsGridProps) {
    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>Symptoms</Text>
                <TouchableOpacity style={styles.editButton} onPress={onEdit}>
                    <Text style={styles.editButtonText}>Edit</Text>
                </TouchableOpacity>
            </View>

            <View style={styles.grid}>
                {symptoms.map((symptom) => (
                    <SymptomCard
                        key={symptom.id}
                        name={symptom.name}
                        status={symptom.selected ? "Selected" : "Select"}
                        icon={symptom.icon}
                        color={symptom.color}
                        selected={symptom.selected}
                        onPress={() => onToggleSymptom(symptom.id)}
                    />
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginTop: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
    },
    editButton: {
        backgroundColor: '#FFE5E5',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
    },
    editButtonText: {
        color: '#FF76A0',
        fontWeight: '600',
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
});
