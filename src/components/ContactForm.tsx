import React, { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Text } from 'react-native';
import { Contact } from '../types';

type Props = {
  initialContact?: Partial<Contact>;
  onSubmit: (data: { name: string; phone: string; description: string }) => void;
  onCancel?: () => void;
};

export const ContactForm: React.FC<Props> = ({ initialContact, onSubmit, onCancel }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (initialContact) {
      setName(initialContact.name || '');
      setPhone(initialContact.phone || '');
      setDescription(initialContact.description || '');
    }
  }, [initialContact]);

  const handleSubmit = () => {
    if (!name.trim() || !phone.trim()) {
      alert('Nome e telefone são obrigatórios');
      return;
    }
    onSubmit({ name, phone, description });
    setName('');
    setPhone('');
    setDescription('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Nome *</Text>
      <TextInput
        style={styles.input}
        placeholder="Nome do contato"
        value={name}
        onChangeText={setName}
      />

      <Text style={styles.label}>Telefone *</Text>
      <TextInput
        style={styles.input}
        placeholder="(00) 00000-0000"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />

      <Text style={styles.label}>Descrição</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Observações sobre o contato"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSubmit}>
          <Text style={styles.saveButtonText}>Salvar</Text>
        </TouchableOpacity>
        {onCancel && (
          <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
        gap: 8,
        padding: 12,
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        marginBottom: 16,
    },

    label: {
        fontWeight: '600',
        marginTop: 8,
    },

    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 4,
        padding: 8,
        backgroundColor: '#fff',
    },

    textArea: {
        height: 80,
        textAlignVertical: 'top',
    },

    buttons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 8,
        gap: 10,
    },

    saveButton: {
        color: '#ffffffff',
        backgroundColor: '#73abf9ff', 
        paddingHorizontal: 10,
        paddingVertical: 5, 
        borderRadius: 20,
    },
    
    saveButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 18,
    },

    cancelButton: {
        color: '#ffffffff',
        backgroundColor: '#91b393ff',
        paddingHorizontal: 14,
        paddingVertical: 5, 
        borderRadius: 20,
    },
    
    cancelButtonText: {
        color: '#fff',
        fontWeight: '600',
        fontSize: 18,
    },
});