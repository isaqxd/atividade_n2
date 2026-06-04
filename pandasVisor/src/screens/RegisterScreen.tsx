import React, { useState } from 'react';
import { useNavigation } from "@react-navigation/native";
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

import { auth } from "../services/firebase";
import { saveUserFireStore } from '../services/userService';
import { User } from '../types/User';

export default function RegisterScreen() {
    const navigation = useNavigation();

    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [confirmarSenha, setConfirmarSenha] = useState('');

    const saveUser = async () => {
        try {
            if (!nome.trim() || !email.trim() || !senha.trim()) {
                alert("Preencha todos os campos!");
                return;
            }

            if (senha !== confirmarSenha) {
                alert("As senhas não coincidem!");
                return;
            }

            if (senha.length < 6) {
                alert("A senha deve ter pelo menos 6 caracteres");
                return;
            }

            if (!email.includes("@")) {
                alert("Informe um email válido");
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

            await saveUserFireStore(newUser);

            alert("Conta criada com sucesso!");

            navigation.navigate("Login" as never);

        } catch (error: any) {

            switch (error.code) {
                case "auth/email-already-in-use":
                    alert("Este email já está cadastrado.");
                    break;

                case "auth/invalid-email":
                    alert("Email inválido.");
                    break;

                case "auth/weak-password":
                    alert("Senha muito fraca.");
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
                <View style={styles.card}>
                    <View style={styles.header}>
                        <View style={styles.logoMark} />
                        <Text style={styles.title}>Criar conta</Text>
                        <Text style={styles.subtitle}>
                            Preencha seus dados abaixo
                        </Text>
                    </View>

                    <View style={styles.form}>
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Nome</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="Seu nome completo"
                                placeholderTextColor="#9BB8B4"
                                value={nome}
                                onChangeText={setNome}
                                autoCapitalize="words"
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Email</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="seu@email.com"
                                placeholderTextColor="#9BB8B4"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Senha</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="••••••••"
                                placeholderTextColor="#9BB8B4"
                                value={senha}
                                onChangeText={setSenha}
                                secureTextEntry
                            />
                        </View>

                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Confirmar senha</Text>
                            <TextInput
                                style={styles.input}
                                placeholder="••••••••"
                                placeholderTextColor="#9BB8B4"
                                value={confirmarSenha}
                                onChangeText={setConfirmarSenha}
                                secureTextEntry
                            />
                        </View>

                        <TouchableOpacity
                            style={styles.primaryButton}
                            onPress={saveUser}
                            activeOpacity={0.85}
                        >
                            <Text style={styles.primaryButtonText}>
                                Cadastrar
                            </Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.backButton}
                            onPress={() => navigation.navigate("Login")}
                            activeOpacity={0.7}
                        >
                            <Text style={styles.backButtonText}>
                                Já tenho uma conta
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#EEF6F5',
    },
    scroll: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 40,
    },
    card: {
        width: '100%',
        maxWidth: 400,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingVertical: 40,
        paddingHorizontal: 32,
        shadowColor: '#3D9E93',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.10,
        shadowRadius: 24,
        elevation: 6,
    },
    header: {
        alignItems: 'center',
        marginBottom: 36,
    },
    logoMark: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: '#4FBDAD',
        marginBottom: 20,
        opacity: 0.9,
    },
    title: {
        fontSize: 26,
        fontWeight: '700',
        color: '#1A3532',
        letterSpacing: -0.5,
        marginBottom: 6,
    },
    subtitle: {
        fontSize: 14,
        color: '#6A9B95',
        fontWeight: '400',
        letterSpacing: 0.2,
    },
    form: {
        gap: 16,
    },
    inputGroup: {
        gap: 6,
    },
    label: {
        fontSize: 13,
        fontWeight: '600',
        color: '#2E6B63',
        letterSpacing: 0.3,
        textTransform: 'uppercase',
    },
    input: {
        height: 50,
        borderWidth: 1.5,
        borderColor: '#C8E3DF',
        borderRadius: 12,
        paddingHorizontal: 16,
        fontSize: 15,
        color: '#1A3532',
        backgroundColor: '#F5FAFA',
    },
    primaryButton: {
        height: 52,
        backgroundColor: '#4FBDAD',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 8,
        shadowColor: '#4FBDAD',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.30,
        shadowRadius: 10,
        elevation: 4,
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.4,
    },
    backButton: {
        height: 52,
        justifyContent: 'center',
        alignItems: 'center',
    },
    backButtonText: {
        color: '#6A9B95',
        fontSize: 14,
        fontWeight: '500',
        textDecorationLine: 'underline',
        textDecorationColor: '#C8E3DF',
    },
}); 