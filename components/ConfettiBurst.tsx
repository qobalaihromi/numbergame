import LottieView from 'lottie-react-native';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '../constants/game';

export function ConfettiBurst() {
    return (
        <View style={styles.confettiContainer} pointerEvents="none">
            <LottieView
                source={require('../assets/confetti.json')}
                autoPlay
                loop={false}
                style={{ width: SCREEN_WIDTH, height: SCREEN_HEIGHT }}
                resizeMode="cover"
            />
        </View>
    );
}

const styles = StyleSheet.create({
    confettiContainer: {
        ...StyleSheet.absoluteFillObject,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
    },
});
