import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

export default function OptionPicker({ label, value, options = [], onChange, placeholder = 'Select...' }) {
  const [expanded, setExpanded] = useState(false);

  const selectedLabel = options.find((opt) => opt.value === value)?.label;

  const toggle = () => setExpanded((prev) => !prev);

  const handleSelect = (option) => {
    onChange?.(option.value);
    setExpanded(false);
  };

  return (
    <View style={styles.container}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <Pressable style={styles.selector} onPress={toggle}>
        <Text style={styles.valueText}>{selectedLabel || placeholder}</Text>
      </Pressable>
      {expanded ? (
        <View style={styles.dropdown}>
          <FlatList
            data={options}
            keyExtractor={(item) => String(item.value)}
            renderItem={({ item }) => (
              <Pressable style={styles.option} onPress={() => handleSelect(item)}>
                <Text>{item.label}</Text>
              </Pressable>
            )}
          />
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16
  },
  label: {
    marginBottom: 6,
    color: '#374151'
  },
  selector: {
    backgroundColor: '#fff',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb'
  },
  valueText: {
    color: '#111827'
  },
  dropdown: {
    marginTop: 6,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    maxHeight: 160
  },
  option: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6'
  }
});
