import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';
import { useTheme } from '../constants/theme';

type Props = {
  item: any;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
};

const TodoItem = ({
  item,
  toggleTodo,
  deleteTodo
}: Props) => {
  const theme = useTheme();

  const handleDelete = () => {
    Alert.alert(
      'Delete Todo',
      `Are you sure you want to delete "${item.text}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive', 
          onPress: () => deleteTodo(item.id) 
        }
      ]
    );
  };

  return (
<View style={{
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      backgroundColor: theme.colors.surface,
      marginVertical: theme.spacing.xs,
      padding: theme.spacing.lg,
      borderRadius: theme.borderRadius.lg,
      ...theme.shadows.md,
    }}>
      <TouchableOpacity
        style={{ flex: 1 }}
        onPress={() => toggleTodo(item.id)}
        accessible
        accessibilityRole="checkbox"
        accessibilityState={{ checked: item.completed }}
        accessibilityLabel={item.text}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md }}>
          <Text style={{ fontSize: 20 }}>
            {item.completed ? '✅' : '⬜'}
          </Text>
          <Text
            style={{
              flex: 1,
              fontSize: 16,
              color: item.completed ? theme.colors.outline : theme.colors.onSurface,
              textDecorationLine: item.completed ? 'line-through' : 'none',
              textDecorationStyle: 'solid',
              includeFontPadding: false,
            }}
            numberOfLines={2}
          >
            {item.text}
          </Text>
        </View>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: theme.colors.error,
          padding: theme.spacing.sm,
          borderRadius: theme.borderRadius.md,
          minWidth: 50,
          justifyContent: 'center',
          alignItems: 'center',
          ...theme.shadows.sm,
        }}
        onPress={handleDelete}
        activeOpacity={0.8}
        accessible
        accessibilityRole="button"
        accessibilityLabel="Delete todo"
      >
        <Text style={{
          color: theme.colors.onPrimary,
          fontWeight: '600',
          fontSize: 16,
        }}>
          ×
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default TodoItem;

// Styles moved to inline with theme for dynamic dark/light mode and card look
