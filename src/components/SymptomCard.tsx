import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SymptomCardProps {
    name: string;
    status: string; // e.g., "Moderate", "Select", "Mild"
    icon: string; // Ionicons name
    color: string;
    selected: boolean;
    onPress: () => void;
}

export default function SymptomCard({ name, status, icon, color, selected, onPress }: SymptomCardProps) {
    return (
        <TouchableOpacity
            style={[styles.card, selected && { borderColor: '#FF76A0', borderWidth: 2 }]}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <View style={styles.header}>
                <View style={[styles.iconContainer, { backgroundColor: color + '30' }]}>
                    <Ionicons name={icon as any} size={24} color={color} />
                </View>
                {selected && (
                    <View style={styles.checkIcon}>
                        <Ionicons name="checkmark-circle" size={24} color="#FF76A0" />
                    </View>
                )}
            </View>

            <Text style={styles.name}>{name}</Text>
            <Text style={styles.status}>{status}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        width: '48%',
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 15,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 2,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    iconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkIcon: {
        marginTop: 5,
    },
    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 5,
    },
    status: {
        fontSize: 14,
        color: '#888',
    },
});
