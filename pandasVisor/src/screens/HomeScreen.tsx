import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    FlatList,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    StatusBar,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { RootStackParamList } from '../navigation/types';
import PandaFace from '../components/PandaFace';
import { getLists } from '../services/shoppingListService';
import { auth } from '../services/firebase';
import { ShoppingList } from '../types/ShoppingList';

type HomeNavProp = NativeStackNavigationProp<RootStackParamList, 'Home'>;

// ─────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────
const formatarValor = (valor: number) =>
    `R$ ${valor.toFixed(2).replace('.', ',')}`;

const formatarData = (dataCreate: string) =>
    new Date(dataCreate).toLocaleDateString('pt-BR');

const getNomeUsuario = () =>
    auth.currentUser?.displayName ||
    auth.currentUser?.email?.split('@')[0] ||
    'Usuário';

// ─────────────────────────────────────────────────────────────
// Card de lista
// ─────────────────────────────────────────────────────────────
interface ListCardProps {
    list: ShoppingList;
    onPress: () => void;
}

function ListCard({ list, onPress }: ListCardProps) {
    const totalItens = list.produtos?.length ?? 0;
    const itensMarcados = list.produtos?.filter((p) => p.checked).length ?? 0;
    const progresso = totalItens > 0 ? itensMarcados / totalItens : 0;

    return (
        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
            activeOpacity={0.82}
        >
            <View style={styles.cardInner}>
                {/* Ícone de sacola */}
                <View style={styles.cardIconBox}>
                    <Text style={styles.cardIconEmoji}>🛍️</Text>
                </View>

                {/* Info central */}
                <View style={styles.cardInfo}>
                    <Text style={styles.cardName} numberOfLines={1}>
                        {list.name}
                    </Text>
                    <Text style={styles.cardMeta}>
                        {totalItens} {totalItens === 1 ? 'item' : 'itens'} · {formatarData(list.dataCreate)}
                    </Text>

                    {/* Barra de progresso */}
                    {totalItens > 0 && (
                        <View style={styles.progressBg}>
                            <View
                                style={[
                                    styles.progressFill,
                                    { width: `${Math.round(progresso * 100)}%` },
                                ]}
                            />
                        </View>
                    )}
                </View>

                {/* Valor total */}
                <View style={styles.cardValueBox}>
                    <Text style={styles.cardValue}>
                        {formatarValor(list.valorTotalGeral ?? 0)}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
}

// ─────────────────────────────────────────────────────────────
// Estado Vazio
// ─────────────────────────────────────────────────────────────
function EmptyState() {
    return (
        <View style={styles.emptyContainer}>
            <View style={styles.emptyIconCircle}>
                <Text style={styles.emptyIcon}>🛒</Text>
            </View>
            <Text style={styles.emptyTitle}>Nenhuma lista ainda</Text>
            <Text style={styles.emptySubtitle}>
                Pressione o botão{' '}
                <Text style={styles.emptyPlus}>+</Text> abaixo para criar sua
                primeira lista de compras.
            </Text>
        </View>
    );
}

// ─────────────────────────────────────────────────────────────
// HomeScreen
// ─────────────────────────────────────────────────────────────
export default function HomeScreen() {
    const navigation = useNavigation<HomeNavProp>();
    const [lists, setLists] = useState<ShoppingList[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    const carregarListas = useCallback(async () => {
        const user = auth.currentUser;
        if (!user) return;
        setLoading(true);
        try {
            const data = await getLists(user.uid);
            // Ordenar por data decrescente
            data.sort(
                (a, b) =>
                    new Date(b.dataCreate).getTime() -
                    new Date(a.dataCreate).getTime(),
            );
            setLists(data);
        } catch (e) {
            console.error('Erro ao carregar listas', e);
        } finally {
            setLoading(false);
        }
    }, []);

    // Carga inicial
    useEffect(() => {
        carregarListas();
    }, [carregarListas]);

    // Recarrega sempre que a tela recebe foco (ex: ao voltar de outra tela)
    useFocusEffect(
        useCallback(() => {
            carregarListas();
        }, [carregarListas]),
    );

    const listasFiltradas = lists.filter((l) =>
        (l.name ?? '').toLowerCase().includes(searchQuery.toLowerCase()),
    );

    const nomeUsuario = getNomeUsuario();
    const countLabel =
        lists.length === 0
            ? 'Nenhuma lista criada'
            : `${lists.length} lista${lists.length > 1 ? 's' : ''} salva${lists.length > 1 ? 's' : ''}`;

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#1B4332" />

            {/* ── HEADER ── */}
            <View style={styles.header}>
                {/* Círculo decorativo */}
                <View style={styles.headerCircle} />

                {/* Row: texto + panda */}
                <View style={styles.headerRow}>
                    <View style={styles.headerTextBlock}>
                        <Text style={styles.headerGreeting}>
                            OLÁ, {nomeUsuario.toUpperCase()}!
                        </Text>
                        <Text style={styles.headerTitle}>Minhas Listas</Text>
                        <Text style={styles.headerCount}>{countLabel}</Text>
                    </View>

                    <View style={styles.pandaContainer}>
                        <PandaFace size={52} />
                    </View>
                </View>

                {/* Barra de busca */}
                <View style={styles.searchBar}>
                    <Text style={styles.searchIcon}>🔍</Text>
                    <Text style={styles.searchPlaceholder}>Buscar lista...</Text>
                </View>
            </View>

            {/* ── CORPO ── */}
            {loading ? (
                <View style={styles.loadingContainer}>
                    <ActivityIndicator size="large" color="#2D7A4F" />
                </View>
            ) : (
                <FlatList
                    data={listasFiltradas}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={<EmptyState />}
                    renderItem={({ item }) => (
                        <ListCard
                            list={item}
                            onPress={() =>
                                navigation.navigate('VerLista', { listId: item.id })
                            }
                        />
                    )}
                />
            )}

            {/* ── FAB ── */}
            <TouchableOpacity
                style={styles.fab}
                onPress={() => navigation.navigate('NomearLista')}
                activeOpacity={0.85}
            >
                <Text style={styles.fabText}>+</Text>
            </TouchableOpacity>
        </View>
    );
}

// ─────────────────────────────────────────────────────────────
// Styles
// ─────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5FBF7',
    },

    // ── Header ──
    header: {
        backgroundColor: '#1B4332',
        paddingTop: 56,
        paddingBottom: 24,
        paddingHorizontal: 24,
        borderBottomLeftRadius: 36,
        borderBottomRightRadius: 36,
        overflow: 'hidden',
    },
    headerCircle: {
        position: 'absolute',
        width: 160,
        height: 160,
        borderRadius: 80,
        backgroundColor: 'rgba(45, 122, 79, 0.20)',
        top: -24,
        right: -24,
    },
    headerRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    headerTextBlock: {
        flex: 1,
    },
    headerGreeting: {
        fontSize: 10,
        color: '#74C69D',
        letterSpacing: 1.2,
        marginBottom: 4,
        fontWeight: '700',
    },
    headerTitle: {
        fontSize: 27,
        fontWeight: '700',
        color: '#FFFFFF',
        marginBottom: 4,
        letterSpacing: -0.5,
    },
    headerCount: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.60)',
    },
    pandaContainer: {
        width: 52,
        height: 52,
        borderRadius: 16,
        backgroundColor: 'rgba(255, 255, 255, 0.10)',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 16,
    },

    // ── Search bar ──
    searchBar: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255, 255, 255, 0.10)',
        borderRadius: 12,
        paddingHorizontal: 14,
        paddingVertical: 11,
        gap: 10,
    },
    searchIcon: {
        fontSize: 16,
    },
    searchPlaceholder: {
        color: 'rgba(255, 255, 255, 0.38)',
        fontSize: 14,
    },

    // ── Loading ──
    loadingContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    },

    // ── FlatList ──
    listContent: {
        paddingHorizontal: 24,
        paddingTop: 20,
        paddingBottom: 100,
        flexGrow: 1,
    },

    // ── Card ──
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#D8F3DC',
        marginBottom: 14,
        shadowColor: '#2D7A4F',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.07,
        shadowRadius: 12,
        elevation: 3,
    },
    cardInner: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 16,
        gap: 12,
    },
    cardIconBox: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: '#D8F3DC',
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardIconEmoji: {
        fontSize: 22,
    },
    cardInfo: {
        flex: 1,
    },
    cardName: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1B4332',
        marginBottom: 2,
    },
    cardMeta: {
        fontSize: 12,
        color: '#6B8F71',
        marginBottom: 6,
    },
    progressBg: {
        height: 4,
        borderRadius: 99,
        backgroundColor: '#E8F5EC',
        overflow: 'hidden',
    },
    progressFill: {
        height: 4,
        borderRadius: 99,
        backgroundColor: '#2D7A4F',
    },
    cardValueBox: {
        alignItems: 'flex-end',
    },
    cardValue: {
        fontSize: 14,
        fontWeight: '700',
        color: '#2D7A4F',
    },

    // ── Empty state ──
    emptyContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 60,
        paddingHorizontal: 32,
    },
    emptyIconCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#E8F5EC',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    emptyIcon: {
        fontSize: 46,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#1B4332',
        marginBottom: 8,
    },
    emptySubtitle: {
        fontSize: 14,
        color: '#6B8F71',
        textAlign: 'center',
        lineHeight: 22,
    },
    emptyPlus: {
        fontWeight: '900',
        color: '#2D7A4F',
        fontSize: 16,
    },

    // ── FAB ──
    fab: {
        position: 'absolute',
        bottom: 32,
        right: 24,
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: '#2D7A4F',
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#1B4332',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.30,
        shadowRadius: 16,
        elevation: 10,
    },
    fabText: {
        color: '#FFFFFF',
        fontSize: 30,
        fontWeight: '700',
        lineHeight: 34,
    },
});