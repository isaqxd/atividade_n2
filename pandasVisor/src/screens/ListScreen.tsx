import React, { useState, useEffect } from 'react';
import { useNavigation } from "@react-navigation/native";
import {
    View,
    Text,
    Image,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    FlatList,
    Platform,
    Alert,
    ActivityIndicator, // ADICIONADO para feedback visual
} from 'react-native';
import { saveShoppingItemSqLite } from '../services/shoppingItemService';
import { getItems, deleteItem } from '../services/sqlite';
import { auth } from '../services/firebase';
import { ShoppingItem } from '../types/ShoppingItem';
import { saveFullList } from '../services/shoppingItemList';

export default function AddItemScreen() {
    const navigation = useNavigation();

    // Estado para controlar a visibilidade do formulário e carregamento da nuvem
    const [showForm, setShowForm] = useState(false);
    const [loadingCloud, setLoadingCloud] = useState(false); // ADICIONADO para feedback de loading

    // Estados do Formulário
    const [nome, setNome] = useState('');
    const [valorUnitario, setValorUnitario] = useState('');
    const [quantidade, setQuantidade] = useState('');
    const [imagemUrl, setImagemUrl] = useState('');

    // Estado da Lista de Itens do SQLite
    const [itens, setItens] = useState<ShoppingItem[]>([]);

    // Função para buscar itens do SQLite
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

    // Função para deletar um item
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

    // Função para salvar o item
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

            const newItem: ShoppingItem = {
                nome,
                imageUrl: imagemUrl.trim(),
                valorUnitario: valor,
                quantidade: qtd,
                valorTotal: valor * qtd,
            };

            await saveShoppingItemSqLite(newItem);
            
            // Feedback tátil/visual simples limpando campos e fechando
            setNome('');
            setValorUnitario('');
            setQuantidade('');
            setImagemUrl('');
            setShowForm(false);

            // Atualiza a listagem
            carregarItensDoBanco();
        } catch (error: any) {
            console.error(error);
            Alert.alert("Erro", "Erro ao adicionar item!");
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

            // Ativa o feedback visual de carregamento
            setLoadingCloud(true);

            await saveFullList(currentUser.uid, currentUser.email || '', itens, valorTotalGeral);

            Alert.alert("Sucesso! 🎉", "Toda a sua lista foi salva na nuvem com segurança.");
        } catch (error) {
            console.error("Erro ao salvar a lista", error);
            Alert.alert("Erro", "Falha ao enviar a lista para o Firebase.");
        } finally {
            // Desativa o feedback visual independente de ter dado erro ou sucesso
            setLoadingCloud(false);
        }
    }

    const valorTotalGeral = itens.reduce((acumulador, item) => acumulador + item.valorTotal, 0);

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            {/* Lista Principal */}
            <FlatList
                data={itens}
                keyExtractor={(item) => item.id?.toString() || String(Math.random())}
                contentContainerStyle={styles.scroll}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"

                // Cabeçalho Único e Centralizado
                ListHeaderComponent={
                    <View style={styles.header}>
                        <Image source={require("../img/red-panda-ai-seeklogo.png")} style={styles.logoMark} />
                        <Text style={styles.title}>Pandas Visor</Text>
                        <Text style={styles.subtitle}>
                            Total Geral: R$ {valorTotalGeral.toFixed(2)}
                        </Text>

                        {/* Botão de Nuvem posicionado de forma natural no topo, abaixo do valor */}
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

                // Renderização dos itens salvos
                renderItem={({ item }) => (
                    <View style={styles.itemRow}>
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
                                style={styles.deleteButton}
                                onPress={() => handleDeletarItem(item.id!)}
                            >
                                <Text style={styles.deleteButtonText}>✕</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}

                // Caso esteja vazio
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>Sua lista está vazia.</Text>
                        <Text style={styles.emptySubtitle}>Clique abaixo para adicionar o primeiro item.</Text>
                    </View>
                }

                // Rodapé Dinâmico limpo e sem duplicações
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
                                    <Text style={styles.formCardTitle}>Novo Produto</Text>
                                    <TouchableOpacity onPress={() => setShowForm(false)}>
                                        <Text style={styles.cancelText}>Cancelar</Text>
                                    </TouchableOpacity>
                                </View>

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
                                        style={styles.primaryButton}
                                        onPress={saveItemFunction}
                                        activeOpacity={0.85}
                                    >
                                        <Text style={styles.primaryButtonText}>
                                            Salvar no SQLite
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
        paddingHorizontal: 18,
        paddingVertical: 14,
        borderRadius: 12,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#E6F2F0',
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
        gap: 12,
    },
    itemTotal: {
        fontSize: 14,
        fontWeight: '700',
        color: '#2E6B63',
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