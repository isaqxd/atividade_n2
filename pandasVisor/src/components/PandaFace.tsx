import React from 'react';
import { View, StyleSheet } from 'react-native';

interface PandaFaceProps {
    size?: number;
}

/**
 * Rosto do Panda usando apenas View do React Native (sem dependências externas).
 * Extraído do design do protótipo Figma do PandasVision.
 * Usado em: SplashScreen, LoginScreen, HomeScreen.
 */
export default function PandaFace({ size = 120 }: PandaFaceProps) {
    const s = size / 120;
    const r = (n: number) => Math.round(n * s);

    return (
        <View style={{ width: size, height: size, position: 'relative' }}>
            {/* Orelha esquerda */}
            <View style={[styles.ear, {
                width: r(36), height: r(36), borderRadius: r(18),
                left: r(4), top: r(12),
            }]} />
            {/* Orelha direita */}
            <View style={[styles.ear, {
                width: r(36), height: r(36), borderRadius: r(18),
                right: r(4), top: r(12),
            }]} />
            {/* Rosto branco */}
            <View style={[styles.face, {
                width: r(92), height: r(92), borderRadius: r(46),
                left: r(14), top: r(20),
            }]} />
            {/* Olho esquerdo — mancha */}
            <View style={[styles.eyePatch, {
                width: r(26), height: r(30), borderRadius: r(13),
                left: r(24), top: r(36),
            }]} />
            {/* Olho direito — mancha */}
            <View style={[styles.eyePatch, {
                width: r(26), height: r(30), borderRadius: r(13),
                right: r(24), top: r(36),
            }]} />
            {/* Olho esquerdo — branco */}
            <View style={[styles.eyeWhite, {
                width: r(14), height: r(14), borderRadius: r(7),
                left: r(31), top: r(41),
            }]} />
            {/* Olho direito — branco */}
            <View style={[styles.eyeWhite, {
                width: r(14), height: r(14), borderRadius: r(7),
                right: r(31), top: r(41),
            }]} />
            {/* Pupila esquerda */}
            <View style={[styles.pupil, {
                width: r(8), height: r(8), borderRadius: r(4),
                left: r(35), top: r(45),
            }]} />
            {/* Pupila direita */}
            <View style={[styles.pupil, {
                width: r(8), height: r(8), borderRadius: r(4),
                right: r(35), top: r(45),
            }]} />
            {/* Nariz */}
            <View style={[styles.nose, {
                width: r(10), height: r(7), borderRadius: r(4),
                left: r(55), top: r(62),
            }]} />
        </View>
    );
}

const styles = StyleSheet.create({
    ear: {
        position: 'absolute',
        backgroundColor: '#1A1A1A',
    },
    face: {
        position: 'absolute',
        backgroundColor: 'white',
    },
    eyePatch: {
        position: 'absolute',
        backgroundColor: '#1A1A1A',
    },
    eyeWhite: {
        position: 'absolute',
        backgroundColor: 'white',
    },
    pupil: {
        position: 'absolute',
        backgroundColor: '#1A1A1A',
    },
    nose: {
        position: 'absolute',
        backgroundColor: '#1A1A1A',
    },
});
