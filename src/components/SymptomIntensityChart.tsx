import React from 'react';
import { View, StyleSheet, Dimensions, ScrollView, Text } from 'react-native';
import Svg, { Path, Defs, LinearGradient, Stop, Circle, Text as SvgText, Line } from 'react-native-svg';

const { width } = Dimensions.get('window');
const Y_AXIS_WIDTH = 30;
const CHART_WIDTH = width - 80 - Y_AXIS_WIDTH; // Padding on sides - Y axis width
const CHART_HEIGHT = 200;

interface DataPoint {
    value: number;
    label: string;
    subLabel?: string;
    isToday?: boolean;
}

interface SymptomIntensityChartProps {
    data: DataPoint[];
}

export default function SymptomIntensityChart({ data }: SymptomIntensityChartProps) {
    const scrollViewRef = React.useRef<ScrollView>(null);

    if (!data || data.length === 0) {
        return null;
    }

    const maxValue = 10; // Intensity is 0-10
    const minValue = 0;

    // Determine chart width based on data points to allow scrolling
    const MIN_POINT_WIDTH = 50; // Minimum width per data point
    const PADDING_HORIZONTAL = 40; // Total horizontal padding
    const contentWidth = Math.max(CHART_WIDTH, (data.length * MIN_POINT_WIDTH) + PADDING_HORIZONTAL);

    // Recalculate spacing based on content width
    const pointSpacing = (contentWidth - PADDING_HORIZONTAL) / (data.length - 1 || 1);
    const getX = (index: number) => (index * pointSpacing) + (PADDING_HORIZONTAL / 2);
    const getY = (value: number) => {
        const normalized = (value - minValue) / (maxValue - minValue);
        return CHART_HEIGHT - (normalized * (CHART_HEIGHT - 40)); // Leave space at top
    };

    // Auto-scroll to today
    React.useEffect(() => {
        const todayIndex = data.findIndex(d => d.isToday);
        if (todayIndex !== -1 && scrollViewRef.current) {
            // Calculate position to center the current day
            const x = getX(todayIndex);
            const scrollX = Math.max(0, x - (CHART_WIDTH / 2)); // Center in chart view

            // Small timeout to ensure layout is ready
            setTimeout(() => {
                scrollViewRef.current?.scrollTo({ x: scrollX, animated: true });
            }, 100);
        }
    }, [data]);

    // Get color based on intensity value (0-10)
    const getIntensityColor = (value: number) => {
        if (value <= 3) return '#A8E6CF'; // Low - Green
        if (value <= 6) return '#FFD3B6'; // Moderate - Orange
        if (value <= 8) return '#FFAAA5'; // High - Red/Pink
        return '#FF76A0'; // Severe - Deep Pink/Red
    };

    // Create the path for the gradient fill
    const createPath = () => {
        if (data.length === 0) return '';

        let path = `M 0 ${CHART_HEIGHT}`; // Start at bottom left

        // Draw to first point
        path += ` L ${getX(0)} ${getY(data[0].value)}`;

        // Draw through all points with smooth curves
        for (let i = 0; i < data.length; i++) {
            const x = getX(i);
            const y = getY(data[i].value);

            if (i === 0) {
                path += ` L ${x} ${y}`;
            } else {
                // Create smooth curve
                const prevX = getX(i - 1);
                const prevY = getY(data[i - 1].value);
                const cpX1 = prevX + (x - prevX) / 2;
                const cpX2 = prevX + (x - prevX) / 2;
                path += ` C ${cpX1} ${prevY}, ${cpX2} ${y}, ${x} ${y}`;
            }
        }

        // Close the path
        path += ` L ${getX(data.length - 1)} ${CHART_HEIGHT}`;
        path += ` L 0 ${CHART_HEIGHT}`; // Close back to start
        path += ` Z`;

        return path;
    };

    // Create the line path (no fill)
    const createLinePath = () => {
        if (data.length === 0) return '';

        let path = `M ${getX(0)} ${getY(data[0].value)}`;

        for (let i = 1; i < data.length; i++) {
            const x = getX(i);
            const y = getY(data[i].value);
            const prevX = getX(i - 1);
            const prevY = getY(data[i - 1].value);
            const cpX1 = prevX + (x - prevX) / 2;
            const cpX2 = prevX + (x - prevX) / 2;
            path += ` C ${cpX1} ${prevY}, ${cpX2} ${y}, ${x} ${y}`;
        }

        return path;
    };

    // Grid lines values
    const gridValues = [0, 5, 10];

    return (
        <View style={styles.container}>
            {/* Y-Axis Labels */}
            <View style={styles.yAxis}>
                {gridValues.map((val) => (
                    <Text key={val} style={[styles.yAxisLabel, { top: getY(val) - 6 }]}>
                        {val}
                    </Text>
                ))}
            </View>

            <ScrollView
                ref={scrollViewRef}
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                <Svg width={contentWidth} height={CHART_HEIGHT + 50}>
                    <Defs>
                        {/* Vertical Gradient: Top (High Intensity) to Bottom (Low Intensity) */}
                        <LinearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                            <Stop offset="0%" stopColor="#FF76A0" stopOpacity="0.6" />
                            <Stop offset="50%" stopColor="#FFAAA5" stopOpacity="0.4" />
                            <Stop offset="100%" stopColor="#A8E6CF" stopOpacity="0.2" />
                        </LinearGradient>
                        {/* Line Gradient matching the fill but solid */}
                        <LinearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                            <Stop offset="0%" stopColor="#FF76A0" />
                            <Stop offset="50%" stopColor="#FFAAA5" />
                            <Stop offset="100%" stopColor="#A8E6CF" />
                        </LinearGradient>
                    </Defs>

                    {/* Grid Lines */}
                    {gridValues.map((val) => (
                        <Line
                            key={`grid-${val}`}
                            x1="0"
                            y1={getY(val)}
                            x2={contentWidth}
                            y2={getY(val)}
                            stroke="#E0E0E0"
                            strokeWidth="1"
                            strokeDasharray="5, 5"
                        />
                    ))}

                    {/* Filled area */}
                    <Path
                        d={createPath()}
                        fill="url(#chartGradient)"
                    />

                    {/* Line */}
                    <Path
                        d={createLinePath()}
                        stroke="url(#lineGradient)"
                        strokeWidth="3"
                        fill="none"
                    />

                    {/* Points */}
                    {data.map((point, index) => {
                        const x = getX(index);
                        const y = getY(point.value);
                        const color = getIntensityColor(point.value);

                        return (
                            <Circle
                                key={index}
                                cx={x}
                                cy={y}
                                r="5"
                                fill={color}
                                stroke="white"
                                strokeWidth="2"
                            />
                        );
                    })}

                    {/* Labels */}
                    {data.map((point, index) => {
                        const x = getX(index);
                        const isToday = point.isToday;

                        return (
                            <React.Fragment key={`label-group-${index}`}>
                                {/* Day Name */}
                                <SvgText
                                    x={x}
                                    y={CHART_HEIGHT + 20}
                                    fontSize="12"
                                    fill={isToday ? "#FF76A0" : "#999"}
                                    fontWeight={isToday ? "bold" : "normal"}
                                    textAnchor="middle"
                                >
                                    {point.label}
                                </SvgText>

                                {/* Day Number (if available) */}
                                {point.subLabel && (
                                    <SvgText
                                        x={x}
                                        y={CHART_HEIGHT + 35}
                                        fontSize="11"
                                        fill={isToday ? "#FF76A0" : "#AAA"}
                                        fontWeight={isToday ? "bold" : "normal"}
                                        textAnchor="middle"
                                    >
                                        {point.subLabel}
                                    </SvgText>
                                )}

                                {/* Today Indicator Dot */}
                                {isToday && (
                                    <Circle
                                        cx={x}
                                        cy={CHART_HEIGHT + 45}
                                        r="2"
                                        fill="#FF76A0"
                                    />
                                )}
                            </React.Fragment>
                        );
                    })}
                </Svg>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'center',
    },
    yAxis: {
        width: Y_AXIS_WIDTH,
        height: CHART_HEIGHT,
        position: 'relative',
        marginRight: 5,
    },
    yAxisLabel: {
        position: 'absolute',
        right: 0,
        fontSize: 10,
        color: '#AAA',
        width: 20,
        textAlign: 'right',
    },
    scrollContent: {
        paddingHorizontal: 10,
        alignItems: 'center',
    },
});
