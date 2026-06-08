import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    ScrollView,
    Platform,
} from 'react-native';

import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../services/firebase';
import { saveUser } from '../services/userService';
import { User } from '../types/User';

export default function RegisterScreen() {
    const navigation = useNavigation();

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [mostrarConfirmar, setMostrarConfirmar] = useState(false);

    const senhasNaoCoincidem = confirmarSenha.length > 0 && senha !== confirmarSenha;

    const saveUserFunction = async () => {
        try {
            if (!nome.trim() || !email.trim() || !senha.trim()) {
                alert('Preencha todos os campos!');
                return;
            }

            if (senha !== confirmarSenha) {
                alert('As senhas não coincidem!');
                return;
            }

            if (senha.length < 6) {
                alert('A senha deve ter pelo menos 6 caracteres');
                return;
            }

            if (!email.includes('@')) {
                alert('Informe um email válido');
                return;
            }

            const userCredential = await createUserWithEmailAndPassword(
                auth,
                email,
                senha
            );

            const newUser: User = {
                uid: userCredential.user.uid,
                nome,
                email,
                createdAt: new Date(),
            };

            await saveUser(newUser);

            alert('Conta criada com sucesso!');

            navigation.navigate('Login' as never);
        } catch (error: any) {
            switch (error.code) {
                case 'auth/email-already-in-use':
                    alert('Este email já está cadastrado.');
                    break;
                case 'auth/invalid-email':
                    alert('Email inválido.');
                    break;
                case 'auth/weak-password':
                    alert('Senha muito fraca.');
                    break;
                default:
                    alert(`Erro ao criar conta: ${error.message}`);
            }
        }
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={styles.scroll}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {/* ── HEADER ── */}
                <View style={styles.header}>
                    {/* Decorative circles */}
                    <View style={styles.circleTopRight} />
                    <View style={styles.circleBottomLeft} />

                    {/* Back button */}
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => navigation.navigate('Login' as never)}
                        activeOpacity={0.75}
                    >
                        <Text style={styles.backArrow}>←</Text>
                        <Text style={styles.backText}>Voltar para login</Text>
                    </TouchableOpacity>

                    {/* Title block */}
                    <View style={styles.headerTitleBlock}>
                        <Text style={styles.headerTitle}>Criar conta</Text>
                        <Text style={styles.headerSubtitle}>
                            Preencha seus dados para começar
                        </Text>
                    </View>
                </View>

                {/* ── BODY ── */}
                <View style={styles.body}>
                    {/* Nome completo */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Nome completo</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Seu nome completo"
                            placeholderTextColor="#A8C5B0"
                            value={nome}
                            onChangeText={setNome}
                            autoCapitalize="words"
                        />
                    </View>

                    {/* Email */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Email</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="seu@email.com"
                            placeholderTextColor="#A8C5B0"
                            value={email}
                            onChangeText={setEmail}
                            keyboardType="email-address"
                            autoCapitalize="none"
                        />
                    </View>

                    {/* Senha */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Senha</Text>
                        <View style={styles.inputRow}>
                            <TextInput
                                style={styles.inputFlex}
                                placeholder="••••••••"
                                placeholderTextColor="#A8C5B0"
                                value={senha}
                                onChangeText={setSenha}
                                secureTextEntry={!mostrarSenha}
                            />
                            <TouchableOpacity
                                onPress={() => setMostrarSenha(v => !v)}
                                style={styles.eyeButton}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.eyeIcon}>
                                    {mostrarSenha ? '🙈' : '👁'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Confirmar senha */}
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>Confirmar senha</Text>
                        <View
                            style={[
                                styles.inputRow,
                                senhasNaoCoincidem && styles.inputRowError,
                            ]}
                        >
                            <TextInput
                                style={styles.inputFlex}
                                placeholder="••••••••"
                                placeholderTextColor="#A8C5B0"
                                value={confirmarSenha}
                                onChangeText={setConfirmarSenha}
                                secureTextEntry={!mostrarConfirmar}
                            />
                            <TouchableOpacity
                                onPress={() => setMostrarConfirmar(v => !v)}
                                style={styles.eyeButton}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.eyeIcon}>
                                    {mostrarConfirmar ? '🙈' : '👁'}
                                </Text>
                            </TouchableOpacity>
                        </View>
                        {senhasNaoCoincidem && (
                            <Text style={styles.errorText}>
                                Senhas não coincidem
                            </Text>
                        )}
                    </View>

                    {/* Submit button */}
                    <TouchableOpacity
                        style={styles.primaryButton}
                        onPress={saveUserFunction}
                        activeOpacity={0.85}
                    >
                        <Text style={styles.primaryButtonText}>Criar conta</Text>
                    </TouchableOpacity>

                    {/* Login link */}
                    <TouchableOpacity
                        style={styles.loginLinkRow}
                        onPress={() => navigation.navigate('Login' as never)}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.loginLinkText}>
                            Já tem conta?{' '}
                            <Text style={styles.loginLinkHighlight}>Entrar</Text>
                        </Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    /* ── Layout root ── */
    container: {
        flex: 1,
        backgroundColor: '#F5FBF7',
    },
    scroll: {
        flexGrow: 1,
    },

    /* ── Header ── */
    header: {
        backgroundColor: '#1B4332',
        paddingTop: Platform.OS === 'ios' ? 60 : 48,
        paddingBottom: 36,
        paddingHorizontal: 24,
        overflow: 'hidden',
    },
    circleTopRight: {
        position: 'absolute',
        width: 160,
        height: 160,
        borderRadius: 80,
        backgroundColor: '#2D6A4F',
        top: -50,
        right: -40,
        opacity: 0.5,
    },
    circleBottomLeft: {
        position: 'absolute',
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#40916C',
        bottom: -30,
        left: -20,
        opacity: 0.4,
    },
    backButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 28,
        gap: 6,
    },
    backArrow: {
        color: '#74C69D',
        fontSize: 18,
        fontWeight: '600',
    },
    backText: {
        color: '#74C69D',
        fontSize: 14,
        fontWeight: '600',
    },
    headerTitleBlock: {
        gap: 6,
    },
    headerTitle: {
        fontSize: 30,
        fontWeight: '700',
        color: '#FFFFFF',
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 14,
        color: '#74C69D',
        fontWeight: '400',
    },

    /* ── Body ── */
    body: {
        flex: 1,
        backgroundColor: '#F5FBF7',
        paddingHorizontal: 24,
        paddingTop: 32,
        paddingBottom: 40,
        gap: 18,
    },

    /* ── Form fields ── */
    inputGroup: {
        gap: 7,
    },
    label: {
        fontSize: 11,
        fontWeight: '700',
        color: '#2D7A4F',
        letterSpacing: 1.0,
        textTransform: 'uppercase',
    },
    input: {
        height: 52,
        backgroundColor: '#E8F5EC',
        borderRadius: 14,
        paddingHorizontal: 16,
        fontSize: 15,
        color: '#1B4332',
    },

    /* Input with eye toggle */
    inputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E8F5EC',
        borderRadius: 14,
        height: 52,
        paddingHorizontal: 16,
    },
    inputRowError: {
        borderWidth: 1.5,
        borderColor: '#E63946',
    },
    inputFlex: {
        flex: 1,
        fontSize: 15,
        color: '#1B4332',
    },
    eyeButton: {
        paddingLeft: 8,
    },
    eyeIcon: {
        fontSize: 16,
    },

    /* Error hint */
    errorText: {
        fontSize: 12,
        color: '#E63946',
        fontWeight: '500',
        marginTop: 2,
    },

    /* ── Primary button ── */
    primaryButton: {
        height: 52,
        backgroundColor: '#2D7A4F',
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 6,
        shadowColor: '#2D7A4F',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.35,
        shadowRadius: 12,
        elevation: 5,
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.4,
    },

    /* ── Login link ── */
    loginLinkRow: {
        alignItems: 'center',
        paddingVertical: 4,
    },
    loginLinkText: {
        fontSize: 14,
        color: '#5A8A6A',
        fontWeight: '400',
    },
    loginLinkHighlight: {
        color: '#2D7A4F',
        fontWeight: '700',
    },
});