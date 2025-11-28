import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Contact } from '../types';

type Props = {
  contact: Contact;
  onEdit: () => void;
  onDelete: () => void;
};

export const ContactItem: React.FC<Props> = ({ contact, onEdit, onDelete }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{contact.name}</Text>
      <Text style={styles.phone}>{contact.phone}</Text>
      {contact.description ? (
        <Text style={styles.description}>{contact.description}</Text>
      ) : null}
      <View style={styles.buttons}>
        <TouchableOpacity onPress={onEdit}>
          <Text style={styles.editButtonText}>Editar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity onPress={onDelete}>
          <Text style={styles.deleteButtonText}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
    container: {
        padding: 12,
        borderRadius: 8,
        marginBottom: 8,
        backgroundColor: '#f3f3f3ff',
    },

    name: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#473C33',
    },

    phone: {
        fontSize: 14,
        color: '#776e72ff',
        marginTop: 4,
    },

    description: {
        fontSize: 12,
        color: '#999',
        marginTop: 4,
        marginBottom: 8,
    },

    buttons: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 8,
        gap: 10,
    },
  
    editButtonText: {
        color: '#ffffffff',
        fontSize: 14,
        backgroundColor: '#d4d249',
        paddingHorizontal: 14,
        paddingVertical: 5, 
        borderRadius: 20,
    },

    deleteButtonText: {
        color: '#ffffffff',
        fontSize: 14,
        backgroundColor: '#f9a873', 
        paddingHorizontal: 10,
        paddingVertical: 5, 
        borderRadius: 20,
    },
});