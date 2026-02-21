import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { BLOCK_GAP, BLOCK_SIZE, SCREEN_HEIGHT } from '../constants/game';

interface TensPillarProps {
    total: number; // To check if the pillar is the very top block
}

export function TensPillar({ total }: TensPillarProps) {
    const translateY = useRef(new Animated.Value(-SCREEN_HEIGHT)).current;
    const scale = useRef(new Animated.Value(0.3)).current;

    useEffect(() => {
        translateY.setValue(-SCREEN_HEIGHT);
        scale.setValue(0.3);

        Animated.parallel([
            Animated.spring(translateY, {
                toValue: 0,
                tension: 40,
                friction: 7,
                useNativeDriver: true,
            }),
            Animated.spring(scale, {
                toValue: 1,
                tension: 60,
                friction: 6,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const isTopMost = total === 10;
    // A single Pillar represents 10 units, so we make it 3x taller
    const PILLAR_HEIGHT = BLOCK_SIZE * 3 + (BLOCK_GAP * 2);

    return (
        <Animated.View
            style={[
                styles.pillar,
                {
                    width: BLOCK_SIZE,
                    height: PILLAR_HEIGHT,
                    transform: [{ translateY }, { scale }],
                },
            ]}
        >
            <View style={styles.gridContainer}>
                {/* Visual lines to represent 10 blocks merged */}
                {Array.from({ length: 9 }).map((_, i) => (
                    <View key={`line-${i}`} style={styles.divider} />
                ))}
            </View>

            {/* ── Optional Floating Number Badge (Only show if exactly 10 and no blocks above) ── */}
            {isTopMost && (
                <View style={styles.numberBadge}>
                    <Text style={styles.numberText}>10</Text>
                </View>
            )}

            {/* Pillar Face */}
            {isTopMost && (
                <View style={styles.faceContainer}>
                    <Text style={styles.emojiFace}>🌟</Text>
                </View>
            )}
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    pillar: {
        marginBottom: BLOCK_GAP,
        borderRadius: 12,
        backgroundColor: '#FFFFFF', // Clean white base
        borderWidth: 4,
        borderColor: '#FF3B30', // Bright red striking border like base 10 blocks
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 8,
        overflow: 'visible',
    },
    gridContainer: {
        ...StyleSheet.absoluteFillObject,
        justifyContent: 'space-evenly',
        opacity: 0.1,
    },
    divider: {
        height: 2,
        backgroundColor: '#FF3B30',
        width: '100%',
    },
    faceContainer: {
        position: 'absolute',
        top: 20
    },
    emojiFace: {
        fontSize: BLOCK_SIZE * 0.5,
    },
    numberBadge: {
        position: 'absolute',
        top: -BLOCK_SIZE * 0.45,
        width: BLOCK_SIZE * 0.7,
        height: BLOCK_SIZE * 0.7,
        borderRadius: BLOCK_SIZE * 0.35,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: '#E0E0E0',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 3,
    },
    numberText: {
        fontFamily: 'FredokaOne_400Regular',
        fontSize: BLOCK_SIZE * 0.45,
        color: '#000000',
    },
});
