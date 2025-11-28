import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View, Button, Alert, RefreshControl,} from 'react-native';
import * as api from './src/api';
import { Contact } from './src/types';
import { ContactItem } from './src/components/ContactItem';
import { ContactForm } from './src/components/ContactForm';

export default function App() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);

  const loadContacts = async () => {
    setLoading(true);
    try {
      const data = await api.fetchContacts();
      setContacts(data);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível carregar os contatos');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadContacts();
  }, []);

  const handleCreate = async (data: { name: string; phone: string; description: string }) => {
    try {
      await api.createContact(data);
      setShowForm(false);
      loadContacts();
      Alert.alert('Sucesso', 'Contato adicionado!');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível criar o contato');
    }
  };

  const handleUpdate = async (data: { name: string; phone: string; description: string }) => {
    if (!editingContact) return;
    try {
      await api.updateContact(editingContact._id, data);
      setEditingContact(null);
      setShowForm(false);
      loadContacts();
      Alert.alert('Sucesso', 'Contato atualizado!');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível atualizar o contato');
    }
  };

  const handleDelete = (id: string) => {
    Alert.alert(
      'Confirmar exclusão',
      'Deseja realmente excluir este contato?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Excluir',
          style: 'destructive',
          onPress: async () => {
            try {
              await api.deleteContact(id);
              loadContacts();
              Alert.alert('Sucesso', 'Contato excluído!');
            } catch (error) {
              Alert.alert('Erro', 'Não foi possível excluir o contato');
            }
          },
        },
      ]
    );
  };

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingContact(null);
  };

  const handleAddNew = () => {
    setEditingContact(null);
    setShowForm(true);
  };

  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      
      <View style={styles.header}>
        <Text style={styles.title}>Meus Contatos</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={loadContacts} />
        }
      >
        {showForm ? (
          <View style={styles.formContainer}>
            <Text style={styles.formTitle}>
              {editingContact ? 'Editar Contato *' : 'Novo Contato'}
            </Text>
            <ContactForm
              initialContact={editingContact || undefined}
              onSubmit={editingContact ? handleUpdate : handleCreate}
              onCancel={handleCancel}
            />
          </View>
        ) : (
          <View style={styles.addButtonContainer}>
            <Button title="+ Adicionar Novo Contato" color='#2a9e38ff' onPress={handleAddNew} />
          </View>
        )}

        {contacts.length === 0 ? (
          <Text style={styles.emptyText}>Nenhum contato cadastrado</Text>
        ) : (
          contacts.map((contact) => (
            <ContactItem
              key={contact._id}
              contact={contact}
              onEdit={() => handleEdit(contact)}
              onDelete={() => handleDelete(contact._id)}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
    paddingTop: 40, 
  },
  
  header: {
    backgroundColor: '#8c9f5f',
    padding: 16,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffffff',
  },

  scrollView: {
    flex: 1,
  },

  content: {
    padding: 16,
  },

  addButtonContainer: {
    marginBottom: 16,
  },

  formContainer: {
    marginBottom: 16,
  },

  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#473C33'
  },

  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: 32,
    fontSize: 16,
  },
});