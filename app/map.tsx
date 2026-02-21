import { useRouter } from 'expo-router';
import React from 'react';
import { ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useGameStore } from '../store/gameStore';

const LEVEL_COUNT = 20;

export default function SagaMapScreen() {
    const router = useRouter();
    const { unlockedLevels, starsEarned } = useGameStore();

    return (
        <ImageBackground
            source={require('../assets/images/background.png')}
            style={styles.container}
            resizeMode="cover"
        >
            <View style={[StyleSheet.absoluteFillObject, { backgroundColor: 'rgba(255,255,255,0.45)' }]} />

            <View style={styles.topBar}>
                <TouchableOpacity onPress={() => router.back()} style={styles.homeButton}>
                    <Text style={styles.homeButtonText}>🏠</Text>
                </TouchableOpacity>
                <Text style={styles.title}>Math Journey</Text>
            </View>

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* We render levels 1 to 10 in a zigzag pattern */}
                {Array.from({ length: LEVEL_COUNT }).map((_, index) => {
                    const levelNumber = LEVEL_COUNT - index; // Render top-down conceptually (10 at top, 1 at bottom like Duolingo)
                    const isUnlocked = levelNumber <= unlockedLevels;
                    const stars = starsEarned[levelNumber] || 0;

                    // Simple Zig-Zag Logic
                    const isLeft = levelNumber % 2 !== 0;

                    return (
                        <View key={levelNumber} style={[styles.nodeWrapper, isLeft ? styles.leftNode : styles.rightNode]}>
                            <TouchableOpacity
                                style={[styles.node, isUnlocked ? styles.unlockedNode : styles.lockedNode]}
                                disabled={!isUnlocked}
                                onPress={() => router.push(`/level/${levelNumber}`)}
                            >
                                <Text style={styles.nodeText}>{isUnlocked ? levelNumber : '🔒'}</Text>
                            </TouchableOpacity>
                            {/* Star display */}
                            {isUnlocked && (
                                <View style={styles.starsContainer}>
                                    <Text style={styles.starText}>{stars > 0 ? '⭐⭐⭐' : '     '}</Text>
                                </View>
                            )}
                        </View>
                    );
                })}
            </ScrollView>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 60,
        paddingHorizontal: 20,
        paddingBottom: 20,
        backgroundColor: '#FFF',
        borderBottomWidth: 2,
        borderColor: '#E0E0E0',
    },
    homeButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#F0F0F0',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 20,
    },
    homeButtonText: {
        fontSize: 24,
    },
    title: {
        fontFamily: 'FredokaOne_400Regular',
        fontSize: 24,
        color: '#333',
    },
    scrollContent: {
        paddingVertical: 60,
        paddingHorizontal: 40,
    },
    nodeWrapper: {
        marginBottom: 60,
        alignItems: 'center',
    },
    leftNode: {
        alignItems: 'flex-start',
        paddingLeft: 20,
    },
    rightNode: {
        alignItems: 'flex-end',
        paddingRight: 20,
    },
    node: {
        width: 90,
        height: 90,
        borderRadius: 45,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 8,
        borderWidth: 4,
        borderColor: 'rgba(255,255,255,0.5)',
    },
    unlockedNode: {
        backgroundColor: '#5AC8FA',
    },
    lockedNode: {
        backgroundColor: '#CCC',
        borderColor: '#AAA',
    },
    nodeText: {
        fontFamily: 'FredokaOne_400Regular',
        fontSize: 36,
        color: '#FFF',
    },
    starsContainer: {
        marginTop: 10,
        backgroundColor: 'rgba(255,255,255,0.8)',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    starText: {
        fontSize: 16,
    },
    nodeWrapperContainer: {
        width: '100%',
    },
    unitHeader: {
        alignItems: 'center',
        marginVertical: 40,
        paddingVertical: 20,
        backgroundColor: 'rgba(255,255,255,0.6)',
        borderRadius: 20,
    },
    unitTitle: {
        fontFamily: 'FredokaOne_400Regular',
        fontSize: 28,
        color: '#333',
    },
    unitSubtitle: {
        fontFamily: 'FredokaOne_400Regular',
        fontSize: 18,
        color: '#666',
        marginTop: 4,
    }
});
