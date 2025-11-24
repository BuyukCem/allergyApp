import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';

type Period = 'week' | 'year';

interface PeriodSelectorProps {
    selected: Period;
    onSelect: (period: Period) => void;
}

export default function PeriodSelector({ selected, onSelect }: PeriodSelectorProps) {
    const { t } = useTranslation();

    return (
        <View style={styles.container}>
            <TouchableOpacity
                key={'week'}
                style={[
                    styles.button,
                    selected === 'week' && styles.buttonActive,
                ]}
                onPress={() => onSelect('week')}
            >
                <Text style={[styles.buttonText, selected === 'week' && styles.buttonTextActive]}>{t('stats.week')}</Text>
            </TouchableOpacity>
            <TouchableOpacity
                key={'year'}
                style={[styles.button, selected === 'year' && styles.buttonActive]}
                onPress={() => onSelect('year')}
            >
                <Text style={[styles.buttonText, selected === 'year' && styles.buttonTextActive]}>{t('stats.year')}</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: '#F5F5F5',
        borderRadius: 25,
        padding: 4,
        marginVertical: 20,
        alignSelf: 'center',
    },
    button: {
        paddingVertical: 10,
        paddingHorizontal: 24,
        borderRadius: 20,
        marginHorizontal: 2,
    },
    buttonActive: {
        backgroundColor: 'white',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    buttonText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#999',
    },
    buttonTextActive: {
        color: '#333',
    },
});
