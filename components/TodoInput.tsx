import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Keyboard
} from 'react-native';
import { useTheme } from '../constants/theme';

type Props = {
  addTodo: (text: string) => void;
};

const TodoInput = ({ addTodo }: Props) => {
  const theme = useTheme();
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (text.trim().length === 0) return;

    addTodo(text);
    setText('');
    Keyboard.dismiss();
  };

  return (
    <View style={{
      flexDirection: 'row',
      marginBottom: 20,
      gap: theme.spacing.sm,
    }}>
      <TextInput
        placeholder="Enter todo..."
        placeholderTextColor={theme.colors.outline}
        style={{
          flex: 1,
          borderWidth: 1,
          borderColor: theme.colors.outline,
          backgroundColor: theme.colors.surface,
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
          borderRadius: theme.borderRadius.md,
          fontSize: 16,
          ...theme.shadows.sm,
        }}
        value={text}
        onChangeText={setText}
        returnKeyType="done"
        onSubmitEditing={handleAdd}
      />
      <TouchableOpacity
        style={{
          backgroundColor: theme.colors.primary,
          paddingHorizontal: theme.spacing.lg,
          paddingVertical: theme.spacing.sm,
          borderRadius: theme.borderRadius.md,
          minWidth: 70,
          justifyContent: 'center',
          alignItems: 'center',
          ...theme.shadows.md,
        }}
        onPress={handleAdd}
        activeOpacity={0.8}
        accessible
        accessibilityRole="button"
        accessibilityLabel="Add todo"
      >
        <Text style={{
          color: theme.colors.onPrimary,
          fontWeight: '600',
          fontSize: 16,
        }}>
          Add
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default TodoInput;

// Styles moved to inline with theme for dynamic support
