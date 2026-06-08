import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import ItemCard from '../components/ItemCard';
import { getListById, } from '../services/shoppingListService';
import { ShoppingList } from '../types/ShoppingList';
import { ShoppingItem } from '../types/ShoppingItem';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function ViewListScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute();
  const { listId } = route.params as { listId: string };

  const [list, setList] = useState<ShoppingList | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const carregar = async () => {
      const data = await getListById(listId);
      setList(data);
      setLoading(false);
    };
    carregar();
  }, [listId]);

  // Toggle checked de item
  const handleCheck = async (itemIndex: number) => {
    if (!list) return;
    const newProdutos = list.produtos.map((p, i) =>
      i === itemIndex ? { ...p, checked: !p.checked } : p
    );
    const newList = { ...list, produtos: newProdutos };
    setList(newList);
    // await updateListItem(listId, newProdutos);
  };

  // Mudar quantidade
  const handleQtyChange = async (itemIndex: number, delta: number) => {
    if (!list) return;
    const newProdutos = list.produtos.map((p, i) => {
      if (i !== itemIndex) return p;
      const newQty = Math.max(1, (p.quantidade || 1) + delta);
      return { ...p, quantidade: newQty, valorTotal: p.valorUnitario * newQty };
    });
    const newList = { ...list, produtos: newProdutos };
    setList(newList);
    // await updateListItem(listId, newProdutos);
  };

  // Remover item
  const handleRemove = async (itemIndex: number) => {
    if (!list) return;
    const newProdutos = list.produtos.filter((_, i) => i !== itemIndex);
    const newList = { ...list, produtos: newProdutos };
    setList(newList);
    // await updateListItem(listId, newProdutos);
  };

  // Cálculos
  const total = list?.produtos.reduce((s, i) => s + i.valorTotal, 0) || 0;
  const checados = list?.produtos.filter(i => i.checked) || [];
  const valorConferido = checados.reduce((s, i) => s + i.valorTotal, 0);
  const pct = list?.produtos.length ? checados.length / list.produtos.length : 0;
  const fmt = (v: number) => `R$ ${v.toFixed(2).replace('.', ',')}`;

  // Formatar data
  const dataFormatada = list?.dataCreate
    ? new Date(list.dataCreate).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : '';

  const count = list?.produtos.length ?? 0;

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2D7A4F" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1B4332" />

      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
            <Text style={styles.backArrow}>←</Text>
          </TouchableOpacity>

          <View style={styles.headerTitleBlock}>
            <Text style={styles.headerTitle} numberOfLines={1}>
              {list?.name ?? 'Lista'}
            </Text>
            <Text style={styles.headerSubtitle}>
              {count} {count === 1 ? 'item' : 'itens'} · {dataFormatada}
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => setIsEditing(prev => !prev)}
            style={styles.editButton}
          >
            <Text style={[styles.editButtonText, isEditing && styles.editButtonTextActive]}>
              {isEditing ? 'Concluir' : 'Editar'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* LISTA */}
      <FlatList
        data={list?.produtos ?? []}
        keyExtractor={(_, index) => index.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item, index }) => (
          <ItemCard
            item={item}
            editable={isEditing}
            onCheck={() => handleCheck(index)}
            onQtyChange={(delta: number) => handleQtyChange(index, delta)}
            onRemove={() => handleRemove(index)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>Lista vazia</Text>
          </View>
        }
      />

      {/* FOOTER */}
      <View style={styles.footer}>
        {/* Linha superior do footer */}
        <View style={styles.footerTopRow}>
          <Text style={styles.footerConferidos}>
            {checados.length}/{count} conferidos
          </Text>
          <Text style={styles.footerValorConferido}>
            Conf.: {fmt(valorConferido)}
          </Text>
        </View>

        {/* Total */}
        <View style={styles.footerTotalRow}>
          <Text style={styles.footerTotalLabel}>Total da lista</Text>
          <Text style={styles.footerTotalValue}>{fmt(total)}</Text>
        </View>

        {/* Barra de progresso */}
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: `${Math.round(pct * 100)}%` }]} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FBF7',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5FBF7',
  },

  // HEADER
  header: {
    backgroundColor: '#1B4332',
    paddingTop: 56,
    paddingBottom: 20,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backButton: {
    padding: 4,
  },
  backArrow: {
    fontSize: 24,
    color: '#74C69D',
    fontWeight: 'bold',
  },
  headerTitleBlock: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  headerSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 2,
  },
  editButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  editButtonText: {
    fontSize: 13,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  editButtonTextActive: {
    color: '#74C69D',
    fontWeight: '700',
  },

  // LISTA
  listContent: {
    padding: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  emptyContainer: {
    marginTop: 48,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#8FAF97',
  },

  // FOOTER
  footer: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#D8F3DC',
    padding: 20,
  },
  footerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  footerConferidos: {
    fontSize: 10,
    color: '#8FAF97',
  },
  footerValorConferido: {
    fontSize: 12,
    color: '#5A7A65',
  },
  footerTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  footerTotalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A2E1F',
  },
  footerTotalValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2D7A4F',
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#E8F5EC',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: 6,
    backgroundColor: '#2D7A4F',
    borderRadius: 3,
  },
});
