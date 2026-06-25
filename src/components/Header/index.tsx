import React from 'react';

import {
  View,
  Text,
  StatusBar,
  StyleSheet,
  TouchableOpacity
} from 'react-native';

import { Feather } from '@expo/vector-icons';
import { MotiView, MotiText } from 'moti';

import { useTheme } from '../../theme/ThemeContext';

const statusBarHeight = StatusBar.currentHeight ? StatusBar.currentHeight + 22 : 64;

export default function Header({ name }: { name: string }) {
  const { mode, toggleTheme, colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.headerBackground }]}>
      <MotiView
        style={styles.content}
        from={{
          translateY: -150,
          opacity: 0,
        }}
        animate={{
          translateY: 0,
          opacity: 1,
        }}
        transition={{
          type: 'timing',
          duration: 1500,
          delay: 300,
        }}
      >
        <MotiText
          style={styles.username}
          from={{
            translateX: -300,
          }}
          animate={{
            translateX: 0,
          }}
          transition={{
            type: 'timing',
            duration: 1500,
            delay: 300,
          }}
        >
          <Text style={styles.text}>{name}</Text>
        </MotiText>

        <View style={styles.actions}>
          <TouchableOpacity
            activeOpacity={0.9}
            style={[styles.buttonTheme, { backgroundColor: colors.buttonUserBg }]}
            onPress={toggleTheme}
          >
            <Feather
              name={mode === 'light' ? 'moon' : 'sun'}
              size={22}
              color="#fff"
            />
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.9} style={[styles.buttonUser, { backgroundColor: colors.buttonUserBg }]}>
            <Feather name="user" size={27} color="#fff" />
          </TouchableOpacity>
        </View>
      </MotiView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: statusBarHeight,
    flexDirection: 'row',
    paddingStart: 16,
    paddingEnd: 16,
    paddingBottom: 44,
  },

  content: {
    flex: 1,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  username: {
    fontSize: 18,
    color: '#fff',
    fontWeight: 'bold',
  },

  buttonTheme: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
  },

  buttonUser: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 44 / 2,
  },

  text: {
    fontSize: 14,
    color: '#fff',
  }
});
