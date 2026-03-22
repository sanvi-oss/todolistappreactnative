import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
  Animated,
  Easing,
} from 'react-native';
import { useTheme } from '../constants/theme';
import { TodoStatus } from '../App';

type Props = {
  item:             { id: string; text: string; status: TodoStatus };
  index:            number;
  updateTodoStatus: (id: string, status: TodoStatus) => void;
  deleteTodo:       (id: string) => void;
};

const STATUS_LABELS: Record<TodoStatus, string> = {
  'Pending':     'PENDING',
  'In Progress': 'IN PROGRESS',
  'Completed':   'DONE',
};

const STATUS_OPTIONS: { value: TodoStatus; label: string; colorKey: string; bgKey: string }[] = [
  { value: 'Pending',     label: 'Pending',     colorKey: 'statusPending',    bgKey: 'statusPendingBg' },
  { value: 'In Progress', label: 'In Progress', colorKey: 'statusInProgress', bgKey: 'statusInProgressBg' },
  { value: 'Completed',   label: 'Completed',   colorKey: 'statusCompleted',  bgKey: 'statusCompletedBg' },
];

const TodoItem = ({ item, index, updateTodoStatus, deleteTodo }: Props) => {
  const theme = useTheme();
  const [showPicker, setShowPicker] = React.useState(false);
  const [currentStatus, setCurrentStatus] = React.useState(item.status);

  // Entrance animation
  const anim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(anim, {
      toValue:  1,
      duration: 320,
      delay:    Math.min(index * 55, 300),
      easing:   Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => { setCurrentStatus(item.status); }, [item.status]);

  const handleStatusChange = (s: TodoStatus) => {
    setCurrentStatus(s);
    updateTodoStatus(item.id, s);
    setShowPicker(false);
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Todo',
      `Are you sure you want to delete this task?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => deleteTodo(item.id) },
      ],
    );
  };

  const c = theme.colors;
  const s = theme.spacing;

  const statusColor   = {
    'Pending':     c.statusPending,
    'In Progress': c.statusInProgress,
    'Completed':   c.statusCompleted,
  }[item.status];
  const statusBg = {
    'Pending':     c.statusPendingBg,
    'In Progress': c.statusInProgressBg,
    'Completed':   c.statusCompletedBg,
  }[item.status];

  const isDone = item.status === 'Completed';

  return (
    <>
      <Animated.View
        style={{
          opacity:   anim,
          transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [18, 0] }) }],
        }}
      >
        <View
          style={[
            styles.card,
            {
              backgroundColor: c.surface,
              borderRadius:    theme.borderRadius.lg,
              borderLeftColor: statusColor,
              ...theme.shadows.sm,
            },
          ]}
        >
          {/* Task text */}
          <View style={styles.textArea}>
            <Text
              style={[
                styles.taskText,
                {
                  color:               isDone ? c.muted : c.onSurface,
                  textDecorationLine:  isDone ? 'line-through' : 'none',
                },
              ]}
              numberOfLines={2}
            >
              {item.text}
            </Text>

            {/* Status pill */}
            <View style={[styles.statusPill, { backgroundColor: statusBg }]}>
              <View style={[styles.statusDot, { backgroundColor: statusColor }]} />
              <Text style={[styles.statusLabel, { color: statusColor }]}>
                {STATUS_LABELS[item.status]}
              </Text>
            </View>
          </View>

          {/* Actions */}
          <View style={styles.actions}>
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: c.surfaceVariant }]}
              onPress={() => setShowPicker(true)}
              activeOpacity={0.75}
              accessible
              accessibilityRole="button"
              accessibilityLabel="Change status"
            >
              <Text style={styles.actionIcon}>✏️</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.actionBtn, { backgroundColor: c.statusPendingBg }]}
              onPress={handleDelete}
              activeOpacity={0.75}
              accessible
              accessibilityRole="button"
              accessibilityLabel="Delete task"
            >
              <Text style={[styles.actionIcon, { color: c.statusPending }]}>✕</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>

      {/* Status Picker Modal */}
      <Modal
        transparent
        visible={showPicker}
        animationType="fade"
        onRequestClose={() => setShowPicker(false)}
      >
        <View style={styles.modalOverlay}>
          {/* Backdrop — dismiss on tap */}
          <TouchableOpacity
            style={StyleSheet.absoluteFillObject}
            activeOpacity={1}
            onPress={() => setShowPicker(false)}
          />
          {/* Card floats above backdrop */}
          <View
            style={[
              styles.modalCard,
              {
                backgroundColor: c.surface,
                borderRadius:    theme.borderRadius.xl,
                ...theme.shadows.md,
              },
            ]}
          >
            <Text style={[styles.modalTitle, { color: c.onSurface }]}>Update Status</Text>

            {STATUS_OPTIONS.map(opt => {
              const isSelected = currentStatus === opt.value;
              const dotColor   = (c as any)[opt.colorKey];
              const bgColor    = (c as any)[opt.bgKey];
              return (
                <TouchableOpacity
                  key={opt.value}
                  style={[
                    styles.statusOption,
                    {
                      backgroundColor: isSelected ? bgColor : c.surfaceVariant,
                      borderColor:     isSelected ? dotColor : 'transparent',
                      borderRadius:    theme.borderRadius.md,
                      marginBottom:    8,
                    },
                  ]}
                  activeOpacity={0.75}
                  onPress={() => handleStatusChange(opt.value)}
                  accessibilityRole="button"
                  accessibilityLabel={`Set status to ${opt.label}`}
                >
                  <View style={[styles.optionDot, { backgroundColor: dotColor }]} />
                  <Text style={[styles.optionLabel, { color: isSelected ? dotColor : c.onSurface }]}>
                    {opt.label}
                  </Text>
                  {isSelected && (
                    <Text style={[styles.optionCheck, { color: dotColor }]}>✓</Text>
                  )}
                </TouchableOpacity>
              );
            })}

            <TouchableOpacity
              style={[styles.cancelBtn, { backgroundColor: c.surfaceVariant, borderRadius: theme.borderRadius.md }]}
              onPress={() => setShowPicker(false)}
            >
              <Text style={[styles.cancelText, { color: c.muted }]}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection:   'row',
    alignItems:      'center',
    borderLeftWidth: 4,
    paddingVertical: 14,
    paddingRight:    12,
    paddingLeft:     16,
    gap:             12,
  },
  textArea: { flex: 1, gap: 8 },
  taskText: { fontSize: 15, fontWeight: '500', lineHeight: 22 },
  statusPill: {
    flexDirection:  'row',
    alignItems:     'center',
    gap:            5,
    alignSelf:      'flex-start',
    paddingHorizontal: 8,
    paddingVertical:   3,
    borderRadius:   999,
  },
  statusDot:   { width: 6, height: 6, borderRadius: 3 },
  statusLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 0.6 },
  actions:     { gap: 8 },
  actionBtn: {
    width: 36, height: 36,
    borderRadius: 10,
    alignItems:      'center',
    justifyContent:  'center',
  },
  actionIcon: { fontSize: 15 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent:  'center',
    alignItems:      'center',
    padding: 24,
  },
  modalCard: { width: '100%', padding: 20 },
  modalTitle: { fontSize: 18, fontWeight: '700', textAlign: 'center', marginBottom: 14 },
  pickerWrap: { overflow: 'hidden', marginBottom: 14 },
  statusOption: {
    flexDirection:   'row',
    alignItems:      'center',
    gap:             10,
    paddingVertical: 13,
    paddingHorizontal: 14,
    borderWidth:     1.5,
  },
  optionDot:   { width: 10, height: 10, borderRadius: 5 },
  optionLabel: { flex: 1, fontSize: 15, fontWeight: '600' },
  optionCheck: { fontSize: 16, fontWeight: '700' },
  cancelBtn: {
    paddingVertical: 12,
    alignItems:      'center',
    marginTop:       4,
  },
  cancelText: { fontSize: 15, fontWeight: '600' },
});

export default TodoItem;
