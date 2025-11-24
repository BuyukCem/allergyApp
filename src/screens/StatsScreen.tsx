import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { getWeeklyStats, getYearlyStats, getTopSymptom, getAverageIntensity, getSymptoms } from '../services/database';
import SymptomIntensityChart from '../components/SymptomIntensityChart';
import StatCard from '../components/StatCard';
import PeriodSelector from '../components/PeriodSelector';

type Period = 'week' | 'year';

interface DataPoint {
    value: number;
    label: string;
    subLabel?: string;
    isToday?: boolean;
}

export default function StatsScreen() {
    const { t } = useTranslation();
    const [period, setPeriod] = useState<Period>('week');
    const [chartData, setChartData] = useState<DataPoint[]>([]);
    const [topSymptom, setTopSymptom] = useState({ name: '', count: 0 });
    const [avgIntensity, setAvgIntensity] = useState(0);
    const [hasData, setHasData] = useState(false);

    useFocusEffect(
        React.useCallback(() => {
            loadStats();
        }, [period])
    );

    const loadStats = () => {
        // Load chart data based on period
        let data: DataPoint[] = [];

        if (period === 'week') {
            const weekData = getWeeklyStats() as any[];
            const daysOfWeek = [
                t('stats.daysOfWeek.sun'),
                t('stats.daysOfWeek.mon'),
                t('stats.daysOfWeek.tue'),
                t('stats.daysOfWeek.wed'),
                t('stats.daysOfWeek.thu'),
                t('stats.daysOfWeek.fri'),
                t('stats.daysOfWeek.sat')
            ];
            const today = new Date();

            // Generate last 7 days
            const last7Days = [];
            for (let i = 6; i >= 0; i--) {
                const d = new Date(today);
                d.setDate(today.getDate() - i);
                last7Days.push(d);
            }

            data = last7Days.map(date => {
                // Format as YYYY-MM-DD using local time
                const y = date.getFullYear();
                const m = String(date.getMonth() + 1).padStart(2, '0');
                const d = String(date.getDate()).padStart(2, '0');
                const dateStr = `${y}-${m}-${d}`;

                const dataPoint = weekData.find((item: any) => item.day === dateStr);

                const isToday = date.getDate() === today.getDate() &&
                    date.getMonth() === today.getMonth() &&
                    date.getFullYear() === today.getFullYear();

                return {
                    value: dataPoint ? dataPoint.intensity : 0,
                    label: daysOfWeek[date.getDay()],
                    subLabel: date.getDate().toString(),
                    isToday: isToday,
                };
            });
        } else {
            const yearData = getYearlyStats() as any[];
            if (yearData.length > 0) {
                const monthLabels = [
                    t('stats.months.jan'),
                    t('stats.months.feb'),
                    t('stats.months.mar'),
                    t('stats.months.apr'),
                    t('stats.months.may'),
                    t('stats.months.jun'),
                    t('stats.months.jul'),
                    t('stats.months.aug'),
                    t('stats.months.sep'),
                    t('stats.months.oct'),
                    t('stats.months.nov'),
                    t('stats.months.dec')
                ];
                const currentMonth = new Date().getMonth();

                data = yearData.map((item: any) => {
                    const monthIndex = parseInt(item.month) - 1;
                    return {
                        value: item.avgIntensity || 0,
                        label: monthLabels[monthIndex],
                        subLabel: '', // No specific day for monthly aggregation
                        isToday: monthIndex === currentMonth, // Highlight current month
                    };
                });
            }
        }

        setChartData(data);
        setHasData(data.length > 0);

        // Load top symptom (only from real data)
        const top = getTopSymptom(period);
        setTopSymptom(top);

        // Load average intensity (only from real data)
        const avg = getAverageIntensity(period);
        setAvgIntensity(avg);
    };

    const getIntensityLabel = (value: number): string => {
        if (value === 0) return t('stats.intensityNone');
        if (value < 3) return t('stats.intensityLow');
        if (value < 6) return t('stats.intensityModerate');
        if (value < 8) return t('stats.intensityHigh');
        return t('stats.intensitySevere');
    };

    const getPeriodTitle = (): string => {
        switch (period) {
            case 'week':
                return t('stats.weeklyRecap');
            case 'year':
                return t('stats.yearlyRecap');
        }
    };

    // Get symptom icon for top symptom
    const getSymptomIcon = (name: string): string => {
        if (!name) return 'medical';
        const symptoms = getSymptoms() as any[];
        const symptom = symptoms.find((s: any) => s.name === name);
        return symptom?.icon || 'medical';
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.headerTitle}>{getPeriodTitle()}</Text>
                </View>

                {/* Period Selector */}
                <PeriodSelector selected={period} onSelect={setPeriod} />

                {/* Show empty state if no data */}
                {!hasData ? (
                    <View style={styles.emptyState}>
                        <Ionicons name="bar-chart-outline" size={80} color="#DDD" />
                        <Text style={styles.emptyTitle}>{t('stats.noDataTitle')}</Text>
                        <Text style={styles.emptyMessage}>
                            {t('stats.noDataMessage')}
                        </Text>
                    </View>
                ) : (
                    <>
                        {/* Chart Container */}
                        <View style={styles.chartContainer}>
                            <Text style={styles.chartTitle}>{t('stats.symptomIntensity')}</Text>
                            <SymptomIntensityChart data={chartData} />
                        </View>

                        {/* Stats Cards */}
                        <View style={styles.statsRow}>
                            <StatCard
                                title={t('stats.topSymptom')}
                                value={topSymptom.name || t('stats.intensityNone')}
                                subtitle={topSymptom.count > 0 ? `${topSymptom.count} ${t('stats.days')}` : ''}
                                icon={getSymptomIcon(topSymptom.name)}
                                iconColor="#FF76A0"
                                backgroundColor="#FFE5EE"
                            />
                            <View style={{ width: 15 }} />
                            <StatCard
                                title={t('stats.avgIntensity')}
                                value={getIntensityLabel(avgIntensity)}
                                subtitle=""
                                icon="stats-chart"
                                iconColor="#FF76A0"
                                backgroundColor="#FFE5EE"
                            />
                        </View>
                    </>
                )}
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        marginTop: 10,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#333',
    },
    avatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#E8E8E8',
        justifyContent: 'center',
        alignItems: 'center',
    },
    chartContainer: {
        backgroundColor: 'white',
        borderRadius: 20,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
        marginBottom: 20,
    },
    chartTitle: {
        fontSize: 13,
        color: '#AAA',
        fontWeight: '600',
        letterSpacing: 1,
        marginBottom: 20,
    },
    statsRow: {
        flexDirection: 'row',
        marginBottom: 20,
    },

    emptyState: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 80,
        paddingHorizontal: 40,
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
        marginTop: 20,
        marginBottom: 10,
    },
    emptyMessage: {
        fontSize: 16,
        color: '#999',
        textAlign: 'center',
        lineHeight: 24,
    },
});
