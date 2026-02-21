import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { BLOCK_COLORS, BLOCK_FACES, BLOCK_GAP, BLOCK_SIZE, SCREEN_HEIGHT } from '../constants/game';

interface AnimatedBlockProps {
    index: number;
    total: number;
}

export function AnimatedBlock({ index, total }: AnimatedBlockProps) {
    const translateY = useRef(new Animated.Value(-SCREEN_HEIGHT)).current;
    const scale = useRef(new Animated.Value(0.3)).current;

    useEffect(() => {
        // Reset values for a fresh animation
        translateY.setValue(-SCREEN_HEIGHT);
        scale.setValue(0.3);

        Animated.parallel([
            Animated.spring(translateY, {
                toValue: 0,
                tension: 50,
                friction: 6,
                useNativeDriver: true,
            }),
            Animated.spring(scale, {
                toValue: 1,
                tension: 80,
                friction: 5,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const safeIndex = index % BLOCK_COLORS.length;

    return (
        <Animated.View
            style={[
                styles.block,
                {
                    width: BLOCK_SIZE,
                    height: BLOCK_SIZE,
                    backgroundColor: BLOCK_COLORS[safeIndex],
                    borderWidth: safeIndex === 9 ? 2 : 0, // border for white block
                    borderColor: '#E0E0E0',
                    transform: [{ translateY }, { scale }],
                },
            ]}
        >
            {/* ── Face (Only show if it's the top block) ── */}
            {index === total - 1 && (
                <View style={styles.faceContainer}>
                    <Text style={styles.emojiFace}>{BLOCK_FACES[safeIndex]}</Text>
                </View>
            )}

            {/* ── Optional Floating Number Badge (Only show if it's the top block) ── */}
            {index === total - 1 && (
                <View style={styles.numberBadge}>
                    <Text style={styles.numberText}>{total}</Text>
                </View>
            )}
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    block: {
        marginBottom: BLOCK_GAP,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 6,
        overflow: 'visible',
    },
    faceContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    emojiFace: {
        fontSize: BLOCK_SIZE * 0.45,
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
