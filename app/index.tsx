import { FredokaOne_400Regular, useFonts } from '@expo-google-fonts/fredoka-one';
import { useRouter } from 'expo-router';
import React from 'react';
import { ImageBackground, StyleSheet, Text, TouchableWithoutFeedback, View } from 'react-native';
import { SCREEN_WIDTH } from '../constants/game';

export default function App() {
    let [fontsLoaded] = useFonts({
        FredokaOne_400Regular,
    });

    const router = useRouter();

    if (!fontsLoaded) {
        return null; // Return empty view while font loads
    }

    return (
        <ImageBackground
            source={require('../assets/images/background.png')}
            style={styles.menuContainer}
            resizeMode="cover"
        >
            <View style={[StyleSheet.absoluteFillObject, { backgroundColor: 'rgba(255,255,255,0.45)' }]} />

            <Text style={styles.menuTitle}>Number Journey</Text>

            <TouchableWithoutFeedback onPress={() => router.push('/sandbox')}>
                <View style={[styles.menuButton, { backgroundColor: '#4CD964' }]}>
                    <Text style={styles.menuButtonText}>Free Play (Sandbox)</Text>
                </View>
            </TouchableWithoutFeedback>

            <TouchableWithoutFeedback onPress={() => router.push('/map')}>
                <View style={[styles.menuButton, { backgroundColor: '#5AC8FA' }]}>
                    <Text style={styles.menuButtonText}>Builder Journey</Text>
                </View>
            </TouchableWithoutFeedback>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    menuContainer: {
        flex: 1,
        backgroundColor: '#CCECFF',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    menuTitle: {
        fontFamily: 'FredokaOne_400Regular',
        fontSize: 36,
        color: '#1a1a1a',
        marginBottom: 40,
    },
    menuButton: {
        width: SCREEN_WIDTH * 0.8,
        paddingVertical: 20,
        borderRadius: 20,
        alignItems: 'center',
        marginBottom: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 6,
    },
    menuButtonText: {
        fontFamily: 'FredokaOne_400Regular',
        fontSize: 24,
        color: '#FFF',
    },
});
