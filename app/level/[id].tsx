import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import React, { useEffect, useMemo, useState } from 'react';
import {
    ImageBackground,
    StyleSheet,
    Text,
    TouchableWithoutFeedback,
    View,
} from 'react-native';

import { AnimatedBlock } from '../../components/AnimatedBlock';
import { ConfettiBurst } from '../../components/ConfettiBurst';
import { TensPillar } from '../../components/TensPillar';
import { MAX_BLOCKS, NUMBER_NAMES, SCREEN_HEIGHT } from '../../constants/game';
import { useGameStore } from '../../store/gameStore';

export default function LevelScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const { completeLevel } = useGameStore();

    const levelId = parseInt(id as string, 10) || 1;

    // Generate 5 questions for this level session
    const questions = useMemo(() => {
        const qs = [];
        for (let i = 0; i < 4; i++) {
            // Random number between 1 and levelId (ensuring they only practice what they've learned)
            const randomNum = Math.floor(Math.random() * levelId) + 1;
            qs.push(randomNum);
        }
        qs.push(levelId); // Guarantee the final question is the level's actual target
        return qs;
    }, [levelId]);

    const [currentRound, setCurrentRound] = useState(0);
    const targetNumber = questions[currentRound];

    const [currentNumber, setCurrentNumber] = useState(0);
    const [showConfetti, setShowConfetti] = useState(false);
    const [confettiKey, setConfettiKey] = useState(0);
    const [isLevelComplete, setIsLevelComplete] = useState(false);

    // Initial instruction when mounting or round changes
    useEffect(() => {
        if (!isLevelComplete) {
            Speech.stop();
            Speech.speak(`Can you build ${NUMBER_NAMES[targetNumber - 1]}?`, {
                language: 'en-US',
                rate: 0.85,
                pitch: 1.1,
            });
        }
    }, [isLevelComplete, targetNumber]);

    const handleCheckAnswer = () => {
        if (currentNumber === targetNumber) {
            Speech.stop();

            if (currentRound < questions.length - 1) {
                // Correct - move to next round
                Speech.speak("Nice job!", {
                    language: 'en-US',
                    rate: 1,
                    pitch: 1.4,
                });

                // Wait briefly before going to next question
                setTimeout(() => {
                    setCurrentNumber(0);
                    setCurrentRound(r => r + 1);
                }, 1200);
            } else {
                // Final round - level complete
                setShowConfetti(true);
                setConfettiKey((k) => k + 1);
                setIsLevelComplete(true);
                completeLevel(levelId, 3);

                Speech.speak(`Yay! Level Complete!`, {
                    language: 'en-US',
                    rate: 1,
                    pitch: 1.5,
                });

                // Return to map after celebration
                setTimeout(() => {
                    router.back();
                }, 3000);
            }
        } else {
            // Incorrect
            Speech.stop();
            Speech.speak("Oops! Let's try again.", {
                language: 'en-US',
                rate: 0.9,
                pitch: 1.2,
            });
            setCurrentNumber(0);

            setTimeout(() => {
                Speech.speak(`Can you build ${NUMBER_NAMES[targetNumber - 1]}?`, {
                    language: 'en-US',
                    rate: 0.85,
                    pitch: 1.1,
                });
            }, 1500);
        }
    };

    const handleScreenTap = () => {
        if (isLevelComplete) return;

        if (currentNumber < MAX_BLOCKS) {
            const nextNumber = currentNumber + 1;
            setCurrentNumber(nextNumber);

            // Play Audio
            Speech.stop();
            Speech.speak(NUMBER_NAMES[nextNumber - 1], {
                language: 'en-US',
                rate: 0.9,
                pitch: 1.2,
            });
        }
    };

    return (
        <ImageBackground
            source={require('../../assets/images/background.png')}
            style={{ flex: 1 }}
            resizeMode="cover"
        >
            <View style={[StyleSheet.absoluteFillObject, { backgroundColor: 'rgba(255,255,255,0.45)' }]} />

            <View style={styles.topBar}>
                <TouchableWithoutFeedback onPress={() => router.back()}>
                    <View style={styles.homeButton}>
                        <Text style={styles.homeButtonText}>⬅️</Text>
                    </View>
                </TouchableWithoutFeedback>

                <View style={styles.targetContainer}>
                    <Text style={styles.targetTitle}>Build:</Text>
                    <Text style={styles.targetNumberText}>{targetNumber}</Text>
                </View>

                {/* Round Progress Indicator */}
                <View style={styles.progressContainer}>
                    {questions.map((_, idx) => (
                        <View
                            key={`dot-${idx}`}
                            style={[
                                styles.progressDot,
                                idx <= currentRound && styles.progressDotActive
                            ]}
                        />
                    ))}
                </View>
            </View>

            <TouchableWithoutFeedback onPress={handleScreenTap}>
                <View style={styles.container}>
                    {/* Block Tower */}
                    <View style={styles.towerContainer}>
                        {(() => {
                            if (currentNumber === 0) return null;

                            // For 1-9: normal blocks
                            if (currentNumber < 10) {
                                return Array.from({ length: currentNumber })
                                    .map((_, index) => (
                                        <AnimatedBlock
                                            key={`block-${currentNumber}-${index}`}
                                            index={index}
                                            total={currentNumber}
                                        />
                                    ))
                                    .reverse(); // Highest index rendered at the top visually
                            }

                            // For 10-20: Render the base TensPillar at bottom, then single blocks on top
                            const basePillar = <TensPillar key={`pillar-${currentNumber}`} total={currentNumber} />;

                            const onesCount = currentNumber - 10;
                            const onesBlocks = Array.from({ length: onesCount })
                                .map((_, index) => (
                                    <AnimatedBlock
                                        // The color/face index should start from 0 for the ones, allowing 11 to be "10 + 1(red)" again
                                        key={`block-${currentNumber}-${index}`}
                                        index={index}
                                        total={currentNumber}
                                    />
                                ))
                                .reverse();

                            return [...onesBlocks, basePillar];
                        })()}
                    </View>

                    {showConfetti && <ConfettiBurst key={confettiKey} />}
                </View>
            </TouchableWithoutFeedback>

            {/* Verification Button */}
            {currentNumber > 0 && !isLevelComplete && (
                <TouchableWithoutFeedback onPress={handleCheckAnswer}>
                    <View style={styles.checkButton}>
                        <Text style={styles.checkButtonText}>✅</Text>
                    </View>
                </TouchableWithoutFeedback>
            )}
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFF0F5', // Lavender blush for levels
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingBottom: SCREEN_HEIGHT * 0.12,
    },
    towerContainer: {
        alignItems: 'center',
    },
    topBar: {
        position: 'absolute',
        top: 60,
        left: 20,
        right: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 10,
    },
    homeButton: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#FFF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 4,
    },
    homeButtonText: {
        fontSize: 24,
    },
    targetContainer: {
        backgroundColor: '#FFF',
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 30,
        alignItems: 'center',
        flexDirection: 'row',
        gap: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 6,
    },
    targetTitle: {
        fontFamily: 'FredokaOne_400Regular',
        fontSize: 24,
        color: '#666',
    },
    targetNumberText: {
        fontFamily: 'FredokaOne_400Regular',
        fontSize: 36,
        color: '#FF3B30',
    },
    progressContainer: {
        flexDirection: 'column',
        gap: 6,
        alignItems: 'center',
    },
    progressDot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: 'rgba(0,0,0,0.15)',
    },
    progressDotActive: {
        backgroundColor: '#4CD964',
    },
    checkButton: {
        position: 'absolute',
        bottom: 40,
        right: 40,
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#FFF',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 8,
    },
    checkButtonText: {
        fontSize: 40,
    },
});
