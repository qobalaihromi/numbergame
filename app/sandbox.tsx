import { useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import React, { useRef, useState } from 'react';
import {
    Animated,
    ImageBackground,
    ScrollView,
    StyleSheet,
    Text,
    TouchableWithoutFeedback,
    View,
} from 'react-native';

import { AnimatedBlock } from '../components/AnimatedBlock';
import { ConfettiBurst } from '../components/ConfettiBurst';
import { BLOCKS_PER_COLUMN, MAX_BLOCKS, NUMBER_NAMES, SCREEN_HEIGHT } from '../constants/game';

export default function SandboxScreen() {
    const router = useRouter();
    const [currentNumber, setCurrentNumber] = useState(0);
    const scrollViewRef = useRef<ScrollView>(null);
    const [showConfetti, setShowConfetti] = useState(false);
    const [confettiKey, setConfettiKey] = useState(0);

    const handleScreenTap = () => {
        if (currentNumber < MAX_BLOCKS) {
            const nextNumber = currentNumber + 1;
            setCurrentNumber(nextNumber);

            const spokenText = nextNumber <= NUMBER_NAMES.length
                ? NUMBER_NAMES[nextNumber - 1]
                : nextNumber.toString();

            Speech.stop();
            Speech.speak(spokenText, {
                language: 'en-US',
                rate: 0.9,
                pitch: 1.2,
            });

            if (nextNumber === MAX_BLOCKS) {
                setShowConfetti(true);
                setConfettiKey((k) => k + 1);
            } else {
                setShowConfetti(false);
            }
        } else {
            setCurrentNumber(0);
            setShowConfetti(false);
            Speech.speak('Yay! Start again!', {
                language: 'en-US',
                rate: 1,
                pitch: 1.5,
            });
        }
    };

    return (
        <ImageBackground
            source={require('../assets/images/background.png')}
            style={{ flex: 1 }}
            resizeMode="cover"
        >
            <View style={[StyleSheet.absoluteFillObject, { backgroundColor: 'rgba(255,255,255,0.45)' }]} />

            <View style={styles.topBar}>
                <TouchableWithoutFeedback onPress={() => router.back()}>
                    <View style={styles.homeButton}>
                        <Text style={styles.homeButtonText}>🏠</Text>
                    </View>
                </TouchableWithoutFeedback>
            </View>

            <ScrollView
                horizontal
                ref={scrollViewRef}
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
                onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
            >
                <TouchableWithoutFeedback onPress={handleScreenTap}>
                    <View style={styles.gridContainer}>
                        {(() => {
                            if (currentNumber === 0) return null;
                            const columns = Math.ceil(currentNumber / BLOCKS_PER_COLUMN);
                            return Array.from({ length: columns }).map((_, colIndex) => {
                                const blocksInCol = Math.min(BLOCKS_PER_COLUMN, currentNumber - colIndex * BLOCKS_PER_COLUMN);
                                return (
                                    <View key={`col-${colIndex}`} style={styles.towerColumn}>
                                        {Array.from({ length: blocksInCol }).map((_, rowIndex) => {
                                            const totalIndex = colIndex * BLOCKS_PER_COLUMN + rowIndex;
                                            return (
                                                <AnimatedBlock
                                                    key={`block-${totalIndex}`}
                                                    index={totalIndex}
                                                    total={currentNumber}
                                                />
                                            );
                                        }).reverse()}
                                    </View>
                                );
                            });
                        })()}

                        {currentNumber === 0 && (
                            <Animated.View style={styles.hintContainer}>
                                <View style={styles.hintCircle}>
                                    <View style={styles.hintFinger} />
                                </View>
                            </Animated.View>
                        )}
                    </View>
                </TouchableWithoutFeedback>
            </ScrollView>

            <View pointerEvents="none" style={StyleSheet.absoluteFillObject}>
                {showConfetti && <ConfettiBurst key={confettiKey} />}
            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#CCECFF',
    },
    scrollContent: {
        flexGrow: 1,
        minWidth: '100%',
    },
    gridContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'center',
        paddingHorizontal: 20,
        paddingBottom: SCREEN_HEIGHT * 0.12,
        minWidth: '100%',
    },
    towerColumn: {
        alignItems: 'center',
        justifyContent: 'flex-end',
        marginHorizontal: 4,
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
    hintContainer: {
        position: 'absolute',
        top: SCREEN_HEIGHT * 0.35,
        alignItems: 'center',
    },
    hintCircle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 3,
        borderColor: 'rgba(0,0,0,0.15)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    hintFinger: {
        width: 16,
        height: 24,
        borderRadius: 8,
        backgroundColor: 'rgba(0,0,0,0.15)',
    },
});
