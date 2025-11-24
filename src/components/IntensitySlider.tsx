import React, { useRef, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, PanResponder, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';

const SCREEN_WIDTH = Dimensions.get('window').width;
const SLIDER_WIDTH = SCREEN_WIDTH - 40; // Padding
const THUMB_SIZE = 60;
const TRACK_HEIGHT = 80;

interface IntensitySliderProps {
    onValueChange?: (value: number) => void;
    onSlidingStart?: () => void;
    onSlidingComplete?: () => void;
}

export default function IntensitySlider({ onValueChange, onSlidingStart, onSlidingComplete }: IntensitySliderProps) {
    const { t } = useTranslation();
    // Use standard Animated.Value
    const pan = useRef(new Animated.Value(0)).current;
    const [intensity, setIntensity] = useState(1);

    const maxTranslateX = SLIDER_WIDTH - THUMB_SIZE;

    const panResponder = useRef(
        PanResponder.create({
            onStartShouldSetPanResponder: () => true,
            onMoveShouldSetPanResponder: () => true,
            // Prevent ScrollView from stealing the gesture
            onPanResponderTerminationRequest: () => false,
            onPanResponderGrant: () => {
                pan.setOffset((pan as any)._value);
                pan.setValue(0);
                if (onSlidingStart) {
                    onSlidingStart();
                }
            },
            onPanResponderMove: Animated.event(
                [null, { dx: pan }],
                { useNativeDriver: false }
            ),
            onPanResponderRelease: () => {
                pan.flattenOffset();

                // Clamp the actual value state
                let finalX = (pan as any)._value;
                if (finalX < 0) {
                    finalX = 0;
                    pan.setValue(0);
                } else if (finalX > maxTranslateX) {
                    finalX = maxTranslateX;
                    pan.setValue(maxTranslateX);
                }

                // Calculate intensity 1-10
                const newIntensity = Math.round((finalX / maxTranslateX) * 9) + 1;
                setIntensity(newIntensity);
                if (onValueChange) {
                    onValueChange(newIntensity);
                }
                if (onSlidingComplete) {
                    onSlidingComplete();
                }
            },
        })
    ).current;

    // Visual clamping using interpolation
    const translateX = pan.interpolate({
        inputRange: [0, maxTranslateX],
        outputRange: [0, maxTranslateX],
        extrapolate: 'clamp',
    });

    return (
        <View style={styles.container}>
            <View style={styles.labelsContainer}>
                <Text style={styles.label}>{t('intensity.great')}</Text>
                <Text style={[styles.label, { color: '#FF76A0', fontSize: 24, fontWeight: 'bold' }]}>{t('intensity.high')}</Text>
            </View>

            <View style={styles.sliderContainer}>
                <LinearGradient
                    colors={['#A8E6CF', '#FFD3B6', '#FFAAA5']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.track}
                />
                <Text style={[styles.trackLabel, { left: 20 }]}>{t('intensity.low')}</Text>
                <Text style={[styles.trackLabel, { right: 20 }]}>{t('intensity.high_label')}</Text>

                <Animated.View
                    style={[
                        styles.thumb,
                        {
                            transform: [{ translateX: translateX }]
                        }
                    ]}
                    {...panResponder.panHandlers}
                >
                    <View style={styles.thumbInner}>
                        <Ionicons name="happy-outline" size={32} color="white" />
                    </View>
                </Animated.View>
            </View>

            <Text style={styles.instruction}>{t('intensity.slideToAdjust')}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        marginBottom: 30,
    },
    labelsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        marginBottom: 10,
        paddingHorizontal: 10,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2E7D32',
    },
    sliderContainer: {
        width: SLIDER_WIDTH,
        height: TRACK_HEIGHT,
        justifyContent: 'center',
    },
    track: {
        width: '100%',
        height: '100%',
        borderRadius: TRACK_HEIGHT / 2,
        position: 'absolute',
    },
    trackLabel: {
        position: 'absolute',
        fontSize: 12,
        fontWeight: 'bold',
        color: 'rgba(0,0,0,0.3)',
        top: '50%',
        marginTop: -8,
    },
    thumb: {
        width: THUMB_SIZE,
        height: THUMB_SIZE,
        borderRadius: THUMB_SIZE / 2,
        backgroundColor: 'white',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'absolute',
        left: 0,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 5,
    },
    thumbInner: {
        width: THUMB_SIZE - 10,
        height: THUMB_SIZE - 10,
        borderRadius: (THUMB_SIZE - 10) / 2,
        backgroundColor: '#FF76A0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    instruction: {
        textAlign: 'center',
        marginTop: 10,
        color: '#888',
        fontSize: 12,
    },
});
