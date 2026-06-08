import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type NameListScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'NomearLista'
>;

const sugestoes = ['Mercado da semana', 'Churrasco', 'Produtos de limpeza', 'Farmácia'];

export default function NameListScreen() {
  const navigation = useNavigation<NameListScreenNavigationProp>();
  const [listName, setListName] = useState('');

  const isValid = listName.trim().length > 0;

  const handleContinue = () => {
    if (isValid) {
      navigation.navigate('AddItems', { listName: listName.trim() });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        {/* Decorative circle */}
        <View style={styles.decorativeCircle} />

        {/* Back button */}
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Voltar</Text>
        </TouchableOpacity>

        {/* Title row */}
        <View style={styles.titleRow}>
          <View style={styles.iconContainer}>
            <Text style={styles.iconEmoji}>📝</Text>
          </View>
          <View style={styles.titleTextContainer}>
            <Text style={styles.stepLabel}>PASSO 1 DE 2</Text>
            <Text style={styles.screenTitle}>Nova Lista</Text>
          </View>
        </View>
      </View>

      {/* BODY */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Input label */}
        <Text style={styles.sectionLabel}>NOME DA LISTA</Text>

        {/* Text input */}
        <TextInput
          style={styles.input}
          value={listName}
          onChangeText={setListName}
          placeholder="Ex: Mercado da semana"
          placeholderTextColor="#A8C5B0"
          autoFocus
          returnKeyType="done"
          onSubmitEditing={handleContinue}
        />

        {/* Help text */}
        <Text style={styles.helpText}>Escolha um nome fácil de identificar</Text>

        {/* Suggestions label */}
        <Text style={[styles.sectionLabel, styles.suggestionsLabel]}>SUGESTÕES RÁPIDAS</Text>

        {/* Chips grid */}
        <View style={styles.chipsGrid}>
          {sugestoes.map((sugestao) => {
            const isSelected = listName === sugestao;
            return (
              <TouchableOpacity
                key={sugestao}
                style={[styles.chip, isSelected && styles.chipSelected]}
                onPress={() => setListName(sugestao)}
                activeOpacity={0.7}
              >
                <Text style={[styles.chipText, isSelected && styles.chipTextSelected]}>
                  {sugestao}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      {/* FOOTER */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.continueButton, !isValid && styles.continueButtonDisabled]}
          onPress={handleContinue}
          disabled={!isValid}
          activeOpacity={0.8}
        >
          <Text style={styles.continueButtonText}>Continuar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5FBF7',
  },

  // ── Header ──────────────────────────────────────────────────────────────────
  header: {
    backgroundColor: '#1B4332',
    paddingTop: 56,
    paddingBottom: 32,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    overflow: 'hidden',
  },
  decorativeCircle: {
    position: 'absolute',
    bottom: -30,
    right: -30,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(45, 122, 79, 0.14)',
  },
  backButton: {
    marginBottom: 20,
    alignSelf: 'flex-start',
  },
  backText: {
    color: '#74C69D',
    fontSize: 15,
    fontWeight: '500',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconEmoji: {
    fontSize: 22,
  },
  titleTextContainer: {
    flex: 1,
  },
  stepLabel: {
    color: '#74C69D',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  screenTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '700',
  },

  // ── Body ────────────────────────────────────────────────────────────────────
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 16,
  },
  sectionLabel: {
    color: '#2D7A4F',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 10,
  },
  suggestionsLabel: {
    marginTop: 24,
  },
  input: {
    backgroundColor: '#E8F5EC',
    borderRadius: 14,
    padding: 16,
    fontSize: 16,
    color: '#1A2E1F',
    marginBottom: 8,
  },
  helpText: {
    color: '#8FAF97',
    fontSize: 12,
    marginBottom: 4,
  },

  // ── Chips ───────────────────────────────────────────────────────────────────
  chipsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    width: '47.5%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#D8F3DC',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  chipSelected: {
    borderColor: '#2D7A4F',
    backgroundColor: '#F0F9F3',
  },
  chipText: {
    fontSize: 12,
    color: '#4A7A5A',
    fontWeight: '500',
    textAlign: 'center',
  },
  chipTextSelected: {
    color: '#2D7A4F',
    fontWeight: '600',
  },

  // ── Footer ──────────────────────────────────────────────────────────────────
  footer: {
    padding: 24,
  },
  continueButton: {
    backgroundColor: '#2D7A4F',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: '#B7D8C3',
  },
  continueButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
