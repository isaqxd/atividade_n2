import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ShoppingItem } from '../types/ShoppingItem';

interface ItemCardProps {
    item: ShoppingItem;
    editable?: boolean;
    onCheck?: () => void;
    onQtyChange?: (delta: number) => void;
    onRemove?: () => void;
}

const fmt = (v: number) => `R$ ${v.toFixed(2).replace('.', ',')}`;

/**
 * Card de item de lista de compras.
 * Exibe nome, quantidade, preço unitário e total.
 * No modo editável mostra controles de +/- e botão de remoção.
 * No modo de visualização mostra apenas checkbox de conferência.
 */
export default function ItemCard({
    item,
    editable = false,
    onCheck,
    onQtyChange,
    onRemove,
}: ItemCardProps) {
    const totalItem = item.valorUnitario * item.quantidade;

    return (
        <View style={[styles.card, item.checked && styles.cardChecked]}>
            <View style={styles.row}>
                {/* Checkbox de conferência */}
                <TouchableOpacity
                    style={[styles.checkbox, item.checked && styles.checkboxChecked]}
                    onPress={onCheck}
                    activeOpacity={0.7}
                >
                    {item.checked && <Text style={styles.checkmark}>✓</Text>}
                </TouchableOpacity>

                {/* Informações do item */}
                <View style={styles.info}>
                    <Text style={[styles.nome, item.checked && styles.nomeChecked]} numberOfLines={2}>
                        {item.nome}
                    </Text>

                    <View style={styles.detailRow}>
                        {editable ? (
                            <View style={styles.qtyRow}>
                                <TouchableOpacity
                                    style={styles.qtyBtn}
                                    onPress={() => onQtyChange?.(-1)}
                                    activeOpacity={0.7}
                                >
                                    <Text style={styles.qtyBtnText}>−</Text>
                                </TouchableOpacity>
                                <Text style={styles.qty}>{item.quantidade}</Text>
                                <TouchableOpacity
                                    style={styles.qtyBtn}
                                    onPress={() => onQtyChange?.(1)}
                                    activeOpacity={0.7}
                                >
                                    <Text style={styles.qtyBtnText}>+</Text>
                                </TouchableOpacity>
                                <Text style={styles.unitPrice}>× {fmt(item.valorUnitario)}</Text>
                            </View>
                        ) : (
                            <Text style={styles.unitPrice}>
                                {item.quantidade > 1 ? `${item.quantidade} × ` : ''}{fmt(item.valorUnitario)}
                            </Text>
                        )}
                    </View>
                </View>

                {/* Preço total + botão remover */}
                <View style={styles.rightCol}>
                    <Text style={[styles.total, item.checked && styles.totalChecked]}>
                        {fmt(totalItem)}
                    </Text>
                    {editable && (
                        <TouchableOpacity onPress={onRemove} style={styles.removeBtn} activeOpacity={0.7}>
                            <Text style={styles.removeText}>✕</Text>
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        paddingHorizontal: 14,
        paddingVertical: 12,
        marginBottom: 8,
        borderWidth: 1,
        borderColor: '#D8F3DC',
        shadowColor: '#2D7A4F',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 6,
        elevation: 2,
    },
    cardChecked: {
        borderColor: '#2D7A4F',
        backgroundColor: '#F0FBF4',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 10,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#B7D8C3',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 2,
        flexShrink: 0,
    },
    checkboxChecked: {
        backgroundColor: '#2D7A4F',
        borderColor: '#2D7A4F',
    },
    checkmark: {
        color: 'white',
        fontSize: 12,
        fontWeight: '700',
    },
    info: {
        flex: 1,
        gap: 6,
    },
    nome: {
        fontSize: 14,
        fontWeight: '600',
        color: '#1A2E1F',
        lineHeight: 19,
    },
    nomeChecked: {
        textDecorationLine: 'line-through',
        color: '#8FAF97',
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    qtyRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    qtyBtn: {
        width: 24,
        height: 24,
        borderRadius: 6,
        backgroundColor: '#E8F5EC',
        alignItems: 'center',
        justifyContent: 'center',
    },
    qtyBtnText: {
        fontSize: 14,
        color: '#2D7A4F',
        fontWeight: '700',
        lineHeight: 16,
    },
    qty: {
        fontSize: 13,
        fontWeight: '700',
        color: '#1A2E1F',
        minWidth: 18,
        textAlign: 'center',
    },
    unitPrice: {
        fontSize: 12,
        color: '#8FAF97',
    },
    rightCol: {
        alignItems: 'flex-end',
        gap: 6,
        flexShrink: 0,
    },
    total: {
        fontSize: 14,
        fontWeight: '700',
        color: '#2D7A4F',
    },
    totalChecked: {
        color: '#8FAF97',
    },
    removeBtn: {
        backgroundColor: '#FCE8E6',
        borderRadius: 6,
        paddingHorizontal: 6,
        paddingVertical: 3,
    },
    removeText: {
        color: '#D9534F',
        fontSize: 11,
        fontWeight: '700',
    },
});
