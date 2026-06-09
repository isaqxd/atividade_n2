import React, { useState, useEffect, useRef } from 'react';
import { useNavigation } from "@react-navigation/native";
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, FlatList, Platform, Alert, ActivityIndicator, Button } from 'react-native';
import { saveShoppingItemSqLite } from '../services/shoppingItemService';
import { getItems, deleteItem, updateItemPartial } from '../services/sqlite';
import { auth } from '../services/firebase';
import { ShoppingItem } from '../types/ShoppingItem';
import { saveFullList } from '../services/shoppingItemList';

import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';

export default function AddItemScreen() {
    const navigation = useNavigation();
    const cameraRef = useRef<CameraView>(null);

    // ---------------- CAMERA CONFIG ---------------------- //
    const [facing, setFacing] = useState<CameraType>('back');
    const [permission, requestPermission] = useCameraPermissions();
    
    // NOVO: Estado para controlar se a câmera está aberta/ativa na tela
    const [isCameraOpen, setIsCameraOpen] = useState(false);

    const [showForm, setShowForm] = useState(false);
    const [loadingCloud, setLoadingCloud] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);

    // Estados do Formulário
    const [nome, setNome] = useState('');
    const [valorUnitario, setValorUnitario] = useState('');
    const [quantidade, setQuantidade] = useState('');
    const [imagemUrl, setImagemUrl] = useState('');

    // Estado da Lista de Itens do SQLite
    const [itens, setItens] = useState<ShoppingItem[]>([]);

    const carregarItensDoBanco = async () => {
        try {
            const dados = await getItems();
            setItens(dados as ShoppingItem[]);
        } catch (error) {
            console.error("Erro ao carregar itens:", error);
            Alert.alert("Erro", "Não foi possível carregar a lista de compras.");
        }
    };

    useEffect(() => {
        carregarItensDoBanco();
    }, []);

    // Função modificada para fechar a câmera automaticamente após o clique
    const handleTirarFoto = async () => {
        if (cameraRef.current) {
            try {
                const options = { quality: 0.7, skipProcessing: false };
                const foto = await cameraRef.current.takePictureAsync(options);
                
                if (foto && foto.uri) {
                    setImagemUrl(foto.uri);
                    setIsCameraOpen(false); // Fecha a câmera após tirar a foto
                }
            } catch (error) {
                console.error("Erro ao tirar foto:", error);
                Alert.alert("Erro", "Não foi possível capturar a foto.");
            }
        }
    };

    // Função auxiliar para lidar com a abertura da câmera (testando permissões)
    const handleAbrirCamera = async () => {
        if (!permission || !permission.granted) {
            const resposta = await requestPermission();
            if (!resposta.granted) {
                Alert.alert("Permissão Negada", "Precisamos de acesso à câmera para tirar fotos dos produtos.");
                return;
            }
        }
        setIsCameraOpen(true);
    };

    const handleDeletarItem = async (id: number) => {
        Alert.alert(
            "Remover Item",
            "Tem certeza que deseja excluir este item?",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Excluir",
                    style: "destructive",
                    onPress: async () => {
                        await deleteItem(id);
                        carregarItensDoBanco();
                    }
                }
            ]
        );
    };

    const handlePrepararEdicao = (item: ShoppingItem) => {
        if (!item.id) return;

        setEditingId(item.id);
        setNome(item.nome);
        setValorUnitario(item.valorUnitario.toString());
        setQuantidade(item.quantidade.toString());
        setImagemUrl(item.imageUrl || '');
        setShowForm(true);
    };

    const resetForm = () => {
        setNome('');
        setValorUnitario('');
        setQuantidade('');
        setImagemUrl('');
        setEditingId(null);
        setIsCameraOpen(false); // Garante que feche ao cancelar
        setShowForm(false);
    };

    const saveItemFunction = async () => {
        try {
            if (!valorUnitario.trim() || !quantidade.trim() || !nome.trim()) {
                Alert.alert("Atenção", "Preencha todos os campos obrigatórios!");
                return;
            }

            const currentUser = auth.currentUser;
            if (!currentUser) {
                Alert.alert("Erro", "Usuário não autenticado!");
                return;
            }

            const valorLimpo = valorUnitario.replace(',', '.');
            const valor = parseFloat(valorLimpo);
            const qtd = parseInt(quantidade, 10);

            if (isNaN(valor) || isNaN(qtd)) {
                Alert.alert("Erro", "Informe valores numéricos válidos!");
                return;
            }

            if (editingId !== null) {
                await updateItemPartial(editingId, {
                    nome,
                    valorUnitario: valor,
                    quantidade: qtd,
                    valorTotal: valor * qtd,
                    imageUrl: imagemUrl.trim()
                });
                Alert.alert("Sucesso", "Item updated com sucesso!");
            } else {
                const newItem: ShoppingItem = {
                    nome,
                    imageUrl: imagemUrl.trim(),
                    valorUnitario: valor,
                    quantidade: qtd,
                    valorTotal: valor * qtd,
                };
                await saveShoppingItemSqLite(newItem);
                Alert.alert("Sucesso", "Item adicionado com sucesso!");
            }

            resetForm();
            carregarItensDoBanco();
        } catch (error: any) {
            console.error(error);
            Alert.alert("Erro", "Erro ao salvar o item!");
        }
    }

    const handleSaveFirebase = async () => {
        try {
            if (itens.length === 0) {
                Alert.alert("Atenção", "Sua lista precisa de no mínimo 1 item para ser salva na nuvem.");
                return;
            }

            const currentUser = auth.currentUser;
            if (!currentUser) {
                Alert.alert("Erro", "Você precisa estar logado para salvar na nuvem.");
                return;
            }

            setLoadingCloud(true);
            await saveFullList(currentUser.uid, currentUser.email || '', itens, valorTotalGeral);
            Alert.alert("Sucesso!", "Toda a sua lista foi salva na nuvem com segurança.");
        } catch (error) {
            console.error("Erro ao salvar a lista", error);
            Alert.alert("Erro", "Falha ao enviar a lista para o Firebase.");
        } finally {
            setLoadingCloud(false);
        }
    }

    const valorTotalGeral = itens.reduce((acumulador, item) => acumulador + item.valorTotal, 0);

    function toggleCameraFacing() {
        setFacing(current => (current === 'back' ? 'front' : 'back'));
    }

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <FlatList
                data={itens}
                keyExtractor={(item) => item.id?.toString() || String(Math.random())}
                contentContainerStyle={styles.scroll}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"

                ListHeaderComponent={
                    <View style={styles.header}>
                        <Image source={require("../img/red-panda-ai-seeklogo.png")} style={styles.logoMark} />
                        <Text style={styles.title}>Pandas Visor</Text>
                        <Text style={styles.subtitle}>
                            Total Geral: R$ {valorTotalGeral.toFixed(2)}
                        </Text>

                        {itens.length > 0 && (
                            <TouchableOpacity
                                style={[styles.cloudButton, loadingCloud && styles.cloudButtonDisabled]}
                                onPress={handleSaveFirebase}
                                disabled={loadingCloud}
                                activeOpacity={0.8}
                            >
                                {loadingCloud ? (
                                    <ActivityIndicator size="small" color="#FFFFFF" />
                                ) : (
                                    <Text style={styles.cloudButtonText}>Salvar Lista</Text>
                                )}
                            </TouchableOpacity>
                        )}

                        {itens.length > 0 && <Text style={styles.sectionTitle}>Itens no Carrinho</Text>}
                    </View>
                }

                renderItem={({ item }) => (
                    <View style={styles.itemRow}>
                        {item.imageUrl ? (
                            <Image source={{ uri: item.imageUrl }} style={styles.itemThumbnail} />
                        ) : (
                            <View style={[styles.itemThumbnail, styles.itemThumbnailPlaceholder]}>
                                <Text style={{fontSize: 10, color: '#A0C2BE'}}>S/ Foto</Text>
                            </View>
                        )}

                        <View style={styles.itemInfo}>
                            <Text style={styles.itemName}>{item.nome}</Text>
                            <Text style={styles.itemDetails}>
                                {item.quantidade}x · R$ {item.valorUnitario.toFixed(2)}
                            </Text>
                        </View>
                        <View style={styles.itemActionContainer}>
                            <Text style={styles.itemTotal}>
                                R$ {item.valorTotal.toFixed(2)}
                            </Text>
                            <TouchableOpacity
                                style={[styles.deleteButton, { backgroundColor: '#E2F0FD' }]}
                                onPress={() => handlePrepararEdicao(item)}>
                                <Text style={[styles.deleteButtonText, { color: '#007AFF' }]}>✎</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={styles.deleteButton}
                                onPress={() => handleDeletarItem(item.id!)}
                            >
                                <Text style={styles.deleteButtonText}>✕</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}

                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>Sua lista está vazia.</Text>
                        <Text style={styles.emptySubtitle}>Clique abaixo para adicionar o primeiro item.</Text>
                    </View>
                }

                ListFooterComponent={
                    <View style={{ marginTop: 16, marginBottom: 40 }}>
                        {!showForm ? (
                            <TouchableOpacity
                                style={styles.openFormButton}
                                onPress={() => setShowForm(true)}
                                activeOpacity={0.85}
                            >
                                <Text style={styles.openFormButtonText}>+ Adicionar Novo Item</Text>
                            </TouchableOpacity>
                        ) : (
                            <View style={styles.card}>
                                <View style={styles.formHeaderRow}>
                                    <Text style={styles.formCardTitle}>
                                        {editingId !== null ? "Editar Produto" : "Novo Produto"}
                                    </Text>
                                    <TouchableOpacity onPress={resetForm}>
                                        <Text style={styles.cancelText}>Cancelar</Text>
                                    </TouchableOpacity>
                                </View>

                                {/* MODIFICADO: Gerenciamento dinâmico entre Câmera Ativa, Preview ou Botão para Abrir */}
                                {isCameraOpen ? (
                                    <View style={styles.cameraContainer}>
                                        <CameraView ref={cameraRef} style={styles.camera} facing={facing} />
                                        <View style={styles.buttonContainer}>
                                            <TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
                                                <Text style={styles.text}>Inverter</Text>
                                            </TouchableOpacity>
                                            <TouchableOpacity style={[styles.button, styles.captureButton]} onPress={handleTirarFoto}>
                                                <Text style={styles.text}>Capturar</Text>
                                            </TouchableOpacity>
                                            <TouchableOpacity style={[styles.button, { backgroundColor: '#D9534F' }]} onPress={() => setIsCameraOpen(false)}>
                                                <Text style={styles.text}>Fechar</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                ) : imagemUrl ? (
                                    <View style={styles.cameraContainer}>
                                        <Image source={{ uri: imagemUrl }} style={{ flex: 1 }} />
                                        <TouchableOpacity 
                                            style={[styles.button, { position: 'absolute', bottom: 12, alignSelf: 'center', backgroundColor: 'rgba(0,0,0,0.7)' }]} 
                                            onPress={handleAbrirCamera}
                                        >
                                            <Text style={styles.text}>🔄 Tirar Outra Foto</Text>
                                        </TouchableOpacity>
                                    </View>
                                ) : (
                                    // NOVO: Este botão aparece no lugar da câmera quando ela está fechada e sem foto anexada
                                    <TouchableOpacity 
                                        style={styles.triggerCameraButton} 
                                        onPress={handleAbrirCamera}
                                    >
                                        <Text style={styles.triggerCameraButtonText}>📷 Tirar Foto do Produto</Text>
                                    </TouchableOpacity>
                                )}

                                <View style={styles.form}>
                                    <View style={styles.inputGroup}>
                                        <Text style={styles.label}>Nome do Produto</Text>
                                        <TextInput
                                            style={styles.input}
                                            placeholder="Ex: Arroz"
                                            value={nome}
                                            onChangeText={setNome}
                                        />
                                    </View>

                                    <View style={styles.inputGroup}>
                                        <Text style={styles.label}>Valor Unitário</Text>
                                        <TextInput
                                            style={styles.input}
                                            placeholder="Ex: 10.50"
                                            value={valorUnitario}
                                            keyboardType="numeric"
                                            onChangeText={setValorUnitario}
                                        />
                                    </View>

                                    <View style={styles.inputGroup}>
                                        <Text style={styles.label}>Quantidade</Text>
                                        <TextInput
                                            style={styles.input}
                                            placeholder="Ex: 1"
                                            value={quantidade}
                                            keyboardType="numeric"
                                            onChangeText={setQuantidade}
                                        />
                                    </View>

                                    <TouchableOpacity
                                        style={[styles.primaryButton, editingId !== null && { backgroundColor: '#4FBDAD' }]}
                                        onPress={saveItemFunction}
                                        activeOpacity={0.85}
                                    >
                                        <Text style={styles.primaryButtonText}>
                                            {editingId !== null ? "Salvar Alterações" : "Salvar"}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            </View>
                        )}
                    </View>
                }
            />
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#EEF6F5',
    },
    cameraContainer: {
        height: 220,
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 16,
        position: 'relative',
        backgroundColor: '#000',
    },
    camera: {
        flex: 1,
    },
    // NOVO: Estilo para o botão que abre a câmera
    triggerCameraButton: {
        height: 80,
        backgroundColor: '#F5FAFA',
        borderWidth: 1.5,
        borderColor: '#C8E3DF',
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        borderStyle: 'dashed'
    },
    triggerCameraButtonText: {
        color: '#2E6B63',
        fontSize: 14,
        fontWeight: '600',
    },
    buttonContainer: {
        position: 'absolute',
        bottom: 12,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingHorizontal: 10,
    },
    button: {
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 20,
    },
    captureButton: {
        backgroundColor: '#4FBDAD',
    },
    text: {
        fontSize: 12,
        fontWeight: 'bold',
        color: 'white',
    },
    scroll: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingVertical: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: 20,
    },
    logoMark: {
        width: 60,
        height: 60,
        borderRadius: 16,
        marginBottom: 12,
    },
    title: {
        fontSize: 24,
        fontWeight: '700',
        color: '#1A3532',
        letterSpacing: -0.5,
        marginBottom: 4,
    },
    subtitle: {
        fontSize: 16,
        color: '#2E6B63',
        fontWeight: '700',
        marginBottom: 4,
    },
    sectionTitle: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1A3532',
        marginTop: 24,
        alignSelf: 'flex-start',
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    card: {
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingVertical: 24,
        paddingHorizontal: 20,
        shadowColor: '#3D9E93',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.06,
        shadowRadius: 16,
        elevation: 4,
    },
    formHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    formCardTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1A3532',
    },
    cancelText: {
        color: '#D9534F',
        fontSize: 14,
        fontWeight: '500',
    },
    form: {
        gap: 12,
    },
    inputGroup: {
        gap: 4,
    },
    label: {
        fontSize: 11,
        fontWeight: '700',
        color: '#2E6B63',
        letterSpacing: 0.3,
        textTransform: 'uppercase',
    },
    input: {
        height: 46,
        borderWidth: 1.5,
        borderColor: '#C8E3DF',
        borderRadius: 10,
        paddingHorizontal: 14,
        fontSize: 14,
        color: '#1A3532',
        backgroundColor: '#F5FAFA',
    },
    openFormButton: {
        height: 52,
        backgroundColor: '#FFFFFF',
        borderWidth: 2,
        borderRadius: 12,
        borderColor: '#4FBDAD',
        borderStyle: 'dashed',
        justifyContent: 'center',
        alignItems: 'center',
    },
    openFormButtonText: {
        color: '#4FBDAD',
        fontSize: 15,
        fontWeight: '700',
    },
    primaryButton: {
        height: 48,
        backgroundColor: '#4FBDAD',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 6,
    },
    primaryButtonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: '700',
    },
    itemRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 12,
        paddingVertical: 12,
        borderRadius: 12,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#E6F2F0',
    },
    itemThumbnail: {
        width: 44,
        height: 44,
        borderRadius: 8,
        marginRight: 12,
        backgroundColor: '#F5FAFA',
    },
    itemThumbnailPlaceholder: {
        borderWidth: 1,
        borderColor: '#C8E3DF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    itemInfo: {
        flex: 1,
    },
    itemName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#1A3532',
    },
    itemDetails: {
        fontSize: 12,
        color: '#6A9B95',
        marginTop: 2,
    },
    itemActionContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
    },
    itemTotal: {
        fontSize: 14,
        fontWeight: '700',
        color: '#2E6B63',
        marginRight: 4,
    },
    deleteButton: {
        padding: 6,
        backgroundColor: '#FCE8E6',
        borderRadius: 6,
    },
    deleteButtonText: {
        color: '#D9534F',
        fontSize: 12,
        fontWeight: '700',
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 40,
    },
    emptyText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#6A9B95',
    },
    emptySubtitle: {
        fontSize: 12,
        color: '#A0C2BE',
        marginTop: 4,
    },
    cloudButton: {
        marginTop: 10,
        backgroundColor: '#3D9E93',
        paddingVertical: 10,
        paddingHorizontal: 22,
        borderRadius: 20,
        minWidth: 180,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#3D9E93',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 3,
    },
    cloudButtonDisabled: {
        backgroundColor: '#A0C2BE',
    },
    cloudButtonText: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 14,
    },
});