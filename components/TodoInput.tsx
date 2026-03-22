import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  Keyboard,
} from 'react-native';
import { useTheme } from '../constants/theme';

type Props = { addTodo: (text: string) => void };

const TodoInput = ({ addTodo }: Props) => {
  const theme = useTheme();
  const [text, setText] = useState('');
  const [focused, setFocused] = useState(false);

  const handleAdd = () => {
    if (text.trim().length === 0) return;
    addTodo(text.trim());
    setText('');
    Keyboard.dismiss();
  };

  const c = theme.colors;
  const s = theme.spacing;

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: c.surface,
          borderColor:     focused ? c.primary : c.outline,
          borderWidth:     focused ? 1.5 : 1,
          marginBottom:    s.lg,
          ...theme.shadows.md,
        },
      ]}
    >
      <TextInput
        placeholder="Add a new task..."
        placeholderTextColor={c.placeholder}
        style={[styles.input, { color: c.onSurface, fontSize: 15 }]}
        value={text}
        onChangeText={setText}
        returnKeyType="done"
        onSubmitEditing={handleAdd}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        accessible
        accessibilityLabel="New task input"
      />
      <TouchableOpacity
        style={[
          styles.addBtn,
          {
            backgroundColor: text.trim().length > 0 ? c.primary : c.outline,
            borderRadius: theme.borderRadius.md,
          },
        ]}
        onPress={handleAdd}
        activeOpacity={0.8}
        accessible
        accessibilityRole="button"
        accessibilityLabel="Add task"
      >
        <Text style={[styles.addBtnText, { color: text.trim().length > 0 ? c.onPrimary : c.muted }]}>
          Add
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection:  'row',
    alignItems:     'center',
    borderRadius:   14,
    paddingLeft:    16,
    paddingRight:   6,
    paddingVertical: 6,
    gap: 8,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    fontWeight: '400',
  },
  addBtn: {
    paddingHorizontal: 20,
    paddingVertical:   10,
    minWidth: 64,
    alignItems:  'center',
    justifyContent: 'center',
  },
  addBtnText: { fontSize: 15, fontWeight: '700' },
});

export default TodoInput;
