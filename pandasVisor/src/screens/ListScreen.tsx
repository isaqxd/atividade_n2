import React, { useState, useEffect } from 'react';
import { useNavigation, useRoute } from "@react-navigation/native";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    FlatList,
    Platform,
    Alert,
    ActivityIndicator,
    Animated,
} from 'react-native';
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from '../navigation/types';
import { saveShoppingItemSqLite } from '../services/shoppingItemService';
import { getItems, deleteItem, clearItems } from '../services/sqlite';
import { auth } from '../services/firebase';
import { ShoppingItem } from '../types/ShoppingItem';
import { saveFullList } from '../services/shoppingItemList';
import ItemCard from '../components/ItemCard';

type Nav = NativeStackNavigationProp<RootStackParamList>;

// ── Produtos simulados (câmera IA) ──────────────────────────────────────────
const PRODUCTS = [
    { nome: "Leite Integral Itambé 1L", valorUnitario: 4.99 },
    { nome: "Pão de Forma Integral Seven Boys", valorUnitario: 8.50 },
    { nome: "Arroz Branco Tio João 5kg", valorUnitario: 22.90 },
    { nome: "Feijão Carioca Camil 1kg", valorUnitario: 9.75 },
    { nome: "Frango Inteiro Resfriado", valorUnitario: 28.90 },
    { nome: "Óleo de Soja Liza 900ml", valorUnitario: 7.49 },
    { nome: "Macarrão Espaguete Barilla 500g", valorUnitario: 6.29 },
    { nome: "Molho de Tomate Pomarola 340g", valorUnitario: 3.99 },
    { nome: "Queijo Mussarela Fatiado 500g", valorUnitario: 19.90 },
    { nome: "Café Pilão Extra Forte 500g", valorUnitario: 16.90 },
    { nome: "Açúcar Refinado União 1kg", valorUnitario: 4.89 },
    { nome: "Refrigerante Coca-Cola 2L", valorUnitario: 9.99 },
    { nome: "Detergente Ypê Neutro 500ml", valorUnitario: 2.99 },
    { nome: "Sabão em Pó OMO 1kg", valorUnitario: 14.90 },
    { nome: "Manteiga President com Sal 200g", valorUnitario: 11.90 },
];

const fmt = (v: number) => `R$ ${v.toFixed(2).replace('.', ',')}`;

type CameraState = 'idle' | 'viewfinder' | 'analyzing' | 'preview';

export default function AddItemScreen() {
    const navigation = useNavigation<Nav>();
    const route = useRoute();
    const listName = (route.params as any)?.listName ?? 'Minha Lista';

    const [showForm, setShowForm] = useState(false);
    const [loadingCloud, setLoadingCloud] = useState(false);

    // Câmera simulada
    const [cameraState, setCameraState] = useState<CameraState>('idle');
    const [detectedProduct, setDetectedProduct] = useState<{ nome: string; valorUnitario: number } | null>(null);
    const scanAnim = useState(new Animated.Value(0))[0];

    // Form manual
    const [nome, setNome] = useState('');
    const [valorUnitario, setValorUnitario] = useState('');
    const [quantidade, setQuantidade] = useState('');

    // Lista
    const [itens, setItens] = useState<ShoppingItem[]>([]);

    const carregarItens = async () => {
        try {
            const dados = await getItems();
            setItens(dados as ShoppingItem[]);
        } catch (error) {
            Alert.alert("Erro", "Não foi possível carregar os itens.");
        }
    };

    useEffect(() => {
        carregarItens();
    }, []);

    // Animação da linha de scan
    useEffect(() => {
        if (cameraState === 'viewfinder') {
            Animated.loop(
                Animated.sequence([
                    Animated.timing(scanAnim, { toValue: 1, duration: 1800, useNativeDriver: true }),
                    Animated.timing(scanAnim, { toValue: 0, duration: 1800, useNativeDriver: true }),
                ])
            ).start();
        } else {
            scanAnim.stopAnimation();
        }
    }, [cameraState]);

    // ── Câmera simulada ─────────────────────────────────────────────────────
    const openCamera = () => setCameraState('viewfinder');

    const handleCapture = () => {
        setCameraState('analyzing');
        setTimeout(() => {
            const p = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
            setDetectedProduct(p);
            setCameraState('preview');
        }, 2000);
    };

    const handleConfirmCamera = async () => {
        if (!detectedProduct) return;
        const currentUser = auth.currentUser;
        if (!currentUser) { Alert.alert("Erro", "Usuário não autenticado!"); return; }
        const item: ShoppingItem = {
            nome: detectedProduct.nome,
            imageUrl: '',
            valorUnitario: detectedProduct.valorUnitario,
            quantidade: 1,
            valorTotal: detectedProduct.valorUnitario,
        };
        await saveShoppingItemSqLite(item);
        setDetectedProduct(null);
        setCameraState('idle');
        carregarItens();
    };

    const handleRetryCamera = () => { setDetectedProduct(null); setCameraState('viewfinder'); };
    const handleCloseCamera = () => { setDetectedProduct(null); setCameraState('idle'); };

    // ── Form manual ──────────────────────────────────────────────────────────
    const saveItemFunction = async () => {
        if (!valorUnitario.trim() || !quantidade.trim() || !nome.trim()) {
            Alert.alert("Atenção", "Preencha todos os campos obrigatórios!");
            return;
        }
        const currentUser = auth.currentUser;
        if (!currentUser) { Alert.alert("Erro", "Usuário não autenticado!"); return; }
        const valor = parseFloat(valorUnitario.replace(',', '.'));
        const qtd = parseInt(quantidade, 10);
        if (isNaN(valor) || isNaN(qtd)) { Alert.alert("Erro", "Informe valores numéricos válidos!"); return; }
        const item: ShoppingItem = {
            nome,
            imageUrl: '',
            valorUnitario: valor,
            quantidade: qtd,
            valorTotal: valor * qtd,
        };
        await saveShoppingItemSqLite(item);
        setNome(''); setValorUnitario(''); setQuantidade('');
        setShowForm(false);
        carregarItens();
    };

    const handleDeletarItem = async (id: number) => {
        Alert.alert("Remover Item", "Tem certeza?", [
            { text: "Cancelar", style: "cancel" },
            { text: "Excluir", style: "destructive", onPress: async () => { await deleteItem(id); carregarItens(); } },
        ]);
    };

    // ── Salvar no Firebase ────────────────────────────────────────────────────
    const handleSaveFirebase = async () => {
        if (itens.length === 0) { Alert.alert("Atenção", "Adicione pelo menos 1 item antes de salvar."); return; }
        const currentUser = auth.currentUser;
        if (!currentUser) { Alert.alert("Erro", "Você precisa estar logado."); return; }
        setLoadingCloud(true);
        try {
            await saveFullList(currentUser.uid, currentUser.email || '', itens, valorTotalGeral, listName);
            await clearItems();
            Alert.alert("✅ Sucesso!", `Lista "${listName}" salva na nuvem!`, [
                { text: "OK", onPress: () => navigation.navigate('Home') }
            ]);
        } catch (error) {
            Alert.alert("Erro", "Falha ao salvar no Firebase.");
        } finally {
            setLoadingCloud(false);
        }
    };

    const valorTotalGeral = itens.reduce((acc, item) => acc + item.valorTotal, 0);
    const scanY = scanAnim.interpolate({ inputRange: [0, 1], outputRange: [0, 220] });

    // ── Câmera Overlay ───────────────────────────────────────────────────────
    if (cameraState !== 'idle') {
        return (
            <View style={styles.cameraOverlay}>
                {/* Header câmera */}
                <View style={styles.cameraHeader}>
                    <TouchableOpacity onPress={handleCloseCamera} style={styles.cameraCloseBtn}>
                        <Text style={styles.cameraCloseTxt}>✕</Text>
                    </TouchableOpacity>
                    {cameraState === 'viewfinder' && (
                        <Text style={styles.cameraHint}>Escaneie o produto</Text>
                    )}
                    <View style={{ width: 40 }} />
                </View>

                {/* Viewfinder */}
                {cameraState === 'viewfinder' && (
                    <View style={styles.cameraBody}>
                        <View style={styles.scanFrame}>
                            <View style={[styles.corner, styles.cornerTL]} />
                            <View style={[styles.corner, styles.cornerTR]} />
                            <View style={[styles.corner, styles.cornerBL]} />
                            <View style={[styles.corner, styles.cornerBR]} />
                            <Animated.View style={[styles.scanLine, { transform: [{ translateY: scanY }] }]} />
                        </View>
                        <Text style={styles.cameraHintSub}>A IA identificará o produto automaticamente</Text>
                        <TouchableOpacity style={styles.captureBtn} onPress={handleCapture} activeOpacity={0.8}>
                            <View style={styles.captureBtnInner} />
                        </TouchableOpacity>
                    </View>
                )}

                {/* Analisando */}
                {cameraState === 'analyzing' && (
                    <View style={styles.analyzingBody}>
                        <ActivityIndicator size="large" color="#74C69D" />
                        <Text style={styles.analyzingTitle}>Analisando produto...</Text>
                        <Text style={styles.analyzingSubtitle}>Identificando nome e extraindo preço</Text>
                    </View>
                )}

                {/* Preview detectado */}
                {cameraState === 'preview' && detectedProduct && (
                    <View style={styles.previewBody}>
                        <View style={styles.detectedBadge}>
                            <View style={styles.detectedDot} />
                            <Text style={styles.detectedBadgeText}>PRODUTO DETECTADO · 98% confiança</Text>
                        </View>
                        <View style={styles.detectedCard}>
                            <Text style={styles.detectedLabel}>NOME DO PRODUTO</Text>
                            <Text style={styles.detectedName}>{detectedProduct.nome}</Text>
                            <View style={styles.detectedPriceRow}>
                                <View>
                                    <Text style={styles.detectedLabel}>PREÇO IDENTIFICADO</Text>
                                    <Text style={styles.detectedPrice}>{fmt(detectedProduct.valorUnitario)}</Text>
                                </View>
                                <View style={styles.detectedUnit}>
                                    <Text style={styles.detectedUnitText}>Por unidade</Text>
                                </View>
                            </View>
                        </View>
                        <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirmCamera}>
                            <Text style={styles.confirmBtnText}>✓  Adicionar à lista</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.retryBtn} onPress={handleRetryCamera}>
                            <Text style={styles.retryBtnText}>↺  Escanear novamente</Text>
                        </TouchableOpacity>
                    </View>
                )}
            </View>
        );
    }

    // ── Tela principal ───────────────────────────────────────────────────────
    return (
        <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
            <FlatList
                data={itens}
                keyExtractor={(item) => item.id?.toString() || String(Math.random())}
                contentContainerStyle={styles.scroll}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"

                ListHeaderComponent={
                    <View>
                        {/* Header */}
                        <View style={styles.header}>
                            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                                <Text style={styles.backTxt}>← Voltar</Text>
                            </TouchableOpacity>
                            <View style={styles.headerTitleRow}>
                                <View>
                                    <Text style={styles.headerStep}>PASSO 2 DE 2</Text>
                                    <Text style={styles.headerTitle}>{listName}</Text>
                                </View>
                                {/* Botão câmera */}
                                <TouchableOpacity style={styles.cameraFab} onPress={openCamera} activeOpacity={0.8}>
                                    <Text style={styles.cameraFabIcon}>📷</Text>
                                </TouchableOpacity>
                            </View>
                            {/* Total */}
                            <View style={styles.totalBadge}>
                                <Text style={styles.totalLabel}>Total da lista</Text>
                                <Text style={styles.totalValue}>{fmt(valorTotalGeral)}</Text>
                            </View>
                        </View>

                        {itens.length > 0 && (
                            <View style={styles.sectionHeader}>
                                <Text style={styles.sectionTitle}>ITENS ({itens.length})</Text>
                                <TouchableOpacity
                                    style={[styles.saveCloudBtn, loadingCloud && styles.saveCloudBtnDisabled]}
                                    onPress={handleSaveFirebase}
                                    disabled={loadingCloud}
                                    activeOpacity={0.8}
                                >
                                    {loadingCloud
                                        ? <ActivityIndicator size="small" color="#FFF" />
                                        : <Text style={styles.saveCloudBtnText}>☁️  Salvar Lista</Text>
                                    }
                                </TouchableOpacity>
                            </View>
                        )}
                    </View>
                }

                renderItem={({ item }) => (
                    <ItemCard
                        item={item}
                        editable
                        onRemove={() => handleDeletarItem(item.id!)}
                        onCheck={() => { }} // Aqui não tem conferência, apenas remoção
                        onQtyChange={() => { }}
                    />
                )}

                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyIcon}>🛒</Text>
                        <Text style={styles.emptyText}>Sua lista está vazia</Text>
                        <Text style={styles.emptySubtitle}>
                            Use a câmera 📷 ou adicione manualmente
                        </Text>
                    </View>
                }

                ListFooterComponent={
                    <View style={{ marginTop: 12, marginBottom: 40 }}>
                        {!showForm ? (
                            <TouchableOpacity style={styles.openFormBtn} onPress={() => setShowForm(true)} activeOpacity={0.85}>
                                <Text style={styles.openFormBtnText}>+ Adicionar Manualmente</Text>
                            </TouchableOpacity>
                        ) : (
                            <View style={styles.formCard}>
                                <View style={styles.formHeader}>
                                    <Text style={styles.formTitle}>Novo Produto</Text>
                                    <TouchableOpacity onPress={() => setShowForm(false)}>
                                        <Text style={styles.cancelText}>Cancelar</Text>
                                    </TouchableOpacity>
                                </View>
                                <View style={styles.form}>
                                    <View style={styles.inputGroup}>
                                        <Text style={styles.label}>NOME DO PRODUTO</Text>
                                        <TextInput style={styles.input} placeholder="Ex: Arroz" value={nome} onChangeText={setNome} />
                                    </View>
                                    <View style={styles.inputRow}>
                                        <View style={[styles.inputGroup, { flex: 1 }]}>
                                            <Text style={styles.label}>VALOR UNITÁRIO</Text>
                                            <TextInput style={styles.input} placeholder="10.50" value={valorUnitario} keyboardType="numeric" onChangeText={setValorUnitario} />
                                        </View>
                                        <View style={[styles.inputGroup, { flex: 1 }]}>
                                            <Text style={styles.label}>QUANTIDADE</Text>
                                            <TextInput style={styles.input} placeholder="1" value={quantidade} keyboardType="numeric" onChangeText={setQuantidade} />
                                        </View>
                                    </View>
                                    <TouchableOpacity style={styles.primaryButton} onPress={saveItemFunction} activeOpacity={0.85}>
                                        <Text style={styles.primaryButtonText}>Adicionar à Lista</Text>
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
    container: { flex: 1, backgroundColor: '#F5FBF7' },
    scroll: { flexGrow: 1, paddingHorizontal: 20, paddingBottom: 20 },

    // Header
    header: {
        backgroundColor: '#1B4332',
        marginHorizontal: -20,
        paddingHorizontal: 24,
        paddingTop: 56,
        paddingBottom: 24,
        borderBottomLeftRadius: 36,
        borderBottomRightRadius: 36,
        marginBottom: 20,
    },
    backBtn: { marginBottom: 12 },
    backTxt: { color: '#74C69D', fontSize: 14, fontWeight: '600' },
    headerTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
    headerStep: { color: '#74C69D', fontSize: 10, fontWeight: '700', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 2 },
    headerTitle: { color: 'white', fontSize: 24, fontWeight: '700' },
    cameraFab: {
        width: 52, height: 52, borderRadius: 16,
        backgroundColor: 'rgba(255,255,255,0.15)',
        alignItems: 'center', justifyContent: 'center',
    },
    cameraFabIcon: { fontSize: 24 },
    totalBadge: {
        flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.12)',
        borderRadius: 14, paddingHorizontal: 16, paddingVertical: 12,
    },
    totalLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 13 },
    totalValue: { color: '#74C69D', fontSize: 20, fontWeight: '800' },

    sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
    sectionTitle: { color: '#5A7A65', fontSize: 11, fontWeight: '700', letterSpacing: 1.2, textTransform: 'uppercase' },
    saveCloudBtn: {
        backgroundColor: '#2D7A4F', paddingHorizontal: 16, paddingVertical: 8,
        borderRadius: 20, minWidth: 120, alignItems: 'center',
        shadowColor: '#2D7A4F', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4,
    },
    saveCloudBtnDisabled: { backgroundColor: '#B7D8C3' },
    saveCloudBtnText: { color: '#FFF', fontWeight: '700', fontSize: 13 },

    emptyContainer: { alignItems: 'center', justifyContent: 'center', paddingVertical: 60, gap: 8 },
    emptyIcon: { fontSize: 52 },
    emptyText: { fontSize: 18, fontWeight: '700', color: '#1A2E1F' },
    emptySubtitle: { fontSize: 13, color: '#5A7A65', textAlign: 'center' },

    openFormBtn: {
        height: 54, backgroundColor: '#FFFFFF', borderWidth: 2, borderRadius: 14,
        borderColor: '#2D7A4F', borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center',
    },
    openFormBtnText: { color: '#2D7A4F', fontSize: 15, fontWeight: '700' },
    formCard: {
        backgroundColor: '#FFFFFF', borderRadius: 20, padding: 20,
        shadowColor: '#2D7A4F', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 16, elevation: 4,
    },
    formHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
    formTitle: { fontSize: 16, fontWeight: '700', color: '#1A2E1F' },
    cancelText: { color: '#D9534F', fontSize: 14, fontWeight: '500' },
    form: { gap: 12 },
    inputRow: { flexDirection: 'row', gap: 12 },
    inputGroup: { gap: 4 },
    label: { fontSize: 10, fontWeight: '700', color: '#2D7A4F', letterSpacing: 1, textTransform: 'uppercase' },
    input: {
        height: 48, borderWidth: 1.5, borderColor: '#D8F3DC', borderRadius: 12,
        paddingHorizontal: 14, fontSize: 14, color: '#1A2E1F', backgroundColor: '#E8F5EC',
    },
    primaryButton: {
        height: 50, backgroundColor: '#2D7A4F', borderRadius: 14, justifyContent: 'center', alignItems: 'center',
        shadowColor: '#2D7A4F', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 4,
    },
    primaryButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },

    // ── Câmera ────────────────────────────────────────────────────────────────
    cameraOverlay: { flex: 1, backgroundColor: '#060D08' },
    cameraHeader: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
        paddingTop: 56, paddingHorizontal: 24, paddingBottom: 8,
    },
    cameraCloseBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
    cameraCloseTxt: { color: 'white', fontSize: 20, fontWeight: '600' },
    cameraHint: { color: 'rgba(255,255,255,0.6)', fontSize: 14 },
    cameraBody: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 24 },
    scanFrame: {
        width: 240, height: 240, position: 'relative',
        borderColor: 'transparent', overflow: 'hidden',
    },
    corner: {
        position: 'absolute', width: 32, height: 32,
        borderColor: '#74C69D', borderWidth: 2,
    },
    cornerTL: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0 },
    cornerTR: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0 },
    cornerBL: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0 },
    cornerBR: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0 },
    scanLine: {
        position: 'absolute', left: 4, right: 4, height: 2,
        backgroundColor: '#74C69D', opacity: 0.8,
    },
    cameraHintSub: { color: 'rgba(255,255,255,0.4)', fontSize: 12, textAlign: 'center', paddingHorizontal: 40 },
    captureBtn: {
        width: 72, height: 72, borderRadius: 36,
        borderWidth: 4, borderColor: 'rgba(255,255,255,0.8)',
        alignItems: 'center', justifyContent: 'center',
    },
    captureBtnInner: { width: 54, height: 54, borderRadius: 27, backgroundColor: 'white' },

    analyzingBody: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
    analyzingTitle: { color: 'white', fontSize: 20, fontWeight: '700' },
    analyzingSubtitle: { color: 'rgba(255,255,255,0.5)', fontSize: 14 },

    previewBody: { flex: 1, paddingHorizontal: 24, justifyContent: 'center', gap: 16 },
    detectedBadge: {
        flexDirection: 'row', alignItems: 'center', gap: 8,
        backgroundColor: 'rgba(27,67,50,0.7)', borderRadius: 20,
        paddingHorizontal: 14, paddingVertical: 8, alignSelf: 'flex-start',
        borderWidth: 1, borderColor: 'rgba(116,198,157,0.3)',
    },
    detectedDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#74C69D' },
    detectedBadgeText: { color: '#74C69D', fontSize: 10, fontWeight: '700', letterSpacing: 1 },
    detectedCard: {
        backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 20,
        borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', padding: 20, gap: 8,
    },
    detectedLabel: { color: 'rgba(255,255,255,0.4)', fontSize: 9, letterSpacing: 2, textTransform: 'uppercase', fontWeight: '600' },
    detectedName: { color: 'white', fontSize: 18, fontWeight: '700', lineHeight: 24 },
    detectedPriceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 8 },
    detectedPrice: { color: '#74C69D', fontSize: 28, fontWeight: '800' },
    detectedUnit: {
        backgroundColor: 'rgba(45,122,79,0.25)', borderRadius: 10,
        paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1, borderColor: 'rgba(116,198,157,0.25)',
    },
    detectedUnitText: { color: '#74C69D', fontSize: 11, fontWeight: '600' },
    confirmBtn: {
        height: 54, backgroundColor: '#2D7A4F', borderRadius: 18,
        alignItems: 'center', justifyContent: 'center',
        shadowColor: '#2D7A4F', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.4, shadowRadius: 12, elevation: 6,
    },
    confirmBtnText: { color: 'white', fontSize: 15, fontWeight: '700' },
    retryBtn: {
        height: 52, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 18,
        alignItems: 'center', justifyContent: 'center',
    },
    retryBtnText: { color: 'rgba(255,255,255,0.75)', fontSize: 15, fontWeight: '600' },
});