import React from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { MotiView } from 'moti';

import { useTheme } from '../../theme/ThemeContext';

export default function Balance({ entradas, gastos, saldo }: { entradas: number, gastos: number, saldo: number }) {
  const { colors } = useTheme();

  return (
    <MotiView
      style={[styles.container, { backgroundColor: colors.cardBackground, borderColor: colors.cardBorder }]}
      from={{
        rotateX: "-100deg",
        opacity: 0,
      }}
      animate={{
        rotateX: "0deg",
        opacity: 1,
      }}
      transition={{
        type: 'timing',
        duration: 800,
        delay: 300,
      }}
    >
      <View style={[styles.item, { backgroundColor: colors.backgroundSecondary, borderColor: colors.cardBorder }]}>
        <Text style={[styles.itemTitle, { color: colors.textSecondary }]}>Entradas</Text>
        <View style={styles.content}>
          <Text style={[styles.currencySymbol, { color: colors.textSecondary }]}>R$</Text>
          <Text style={[styles.valueText, { color: colors.blue }]}>{new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 }).format(entradas)}</Text>
        </View>
      </View>

      <View style={[styles.item, { backgroundColor: colors.backgroundSecondary, borderColor: colors.cardBorder }]}>
        <Text style={[styles.itemTitle, { color: colors.textSecondary }]}>Gastos</Text>
        <View style={styles.content}>
          <Text style={[styles.currencySymbol, { color: colors.textSecondary }]}>R$</Text>
          <Text style={[styles.valueText, { color: colors.red }]}>{new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 }).format(gastos)}</Text>
        </View>
      </View>

      <View style={[styles.item, { backgroundColor: colors.backgroundSecondary, borderColor: colors.cardBorder }]}>
        <Text style={[styles.itemTitle, { color: colors.textSecondary }]}>Saldo</Text>
        <View style={styles.content}>
          <Text style={[styles.currencySymbol, { color: colors.textSecondary }]}>R$</Text>
          <Text style={[styles.valueText, { color: saldo < 0 ? colors.red : colors.balancePositive }]}>{new Intl.NumberFormat('pt-BR', { minimumFractionDigits: 2 }).format(saldo)}</Text>
        </View>
      </View>
    </MotiView>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderRadius: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingStart: 4,
    paddingEnd: 4,
    marginTop: -24,
    marginStart: 14,
    marginEnd: 14,
    paddingTop: 22,
    paddingBottom: 22,
    zIndex: 99,
  },

  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  item: {
    borderWidth: 1,
    padding: 8,
    borderRadius: 8,
    alignItems: 'center',
  },

  itemTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  currencySymbol: {
    fontSize: 16,
    marginRight: 6,
  },

  valueText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
});


