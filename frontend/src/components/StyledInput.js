import React from 'react';
import { TextInput, StyleSheet } from 'react-native';

export default function StyledInput({ style, error, ...props }) {
  return (
    <TextInput
      style={[
        styles.input,
        error && styles.errorInput,
        style
      ]}
      placeholderTextColor="rgba(255, 255, 255, 0.7)"
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 18,
    fontSize: 16,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    color: '#ffffff',
    fontWeight: '500',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    backdropFilter: 'blur(10px)',
  },
  errorInput: {
    borderColor: '#ff6b6b',
    backgroundColor: 'rgba(255, 107, 107, 0.2)',
  }
});




