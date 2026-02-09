import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native';
import FadeInView from '../components/FadeInView';
import AnimatedButton from '../components/AnimatedButton';

const mockMessages = [
  {
    id: 1,
    name: "Sarah Johnson",
    lastMessage: "Thanks for your proposal! When can we start?",
    time: "2 min ago",
    unread: true,
    avatar: "S",
    messages: [
      { id: 1, text: "Hi! I saw your job posting for React Native app", sender: "me", time: "2 hours ago" },
      { id: 2, text: "Thanks for your proposal! When can we start?", sender: "them", time: "2 min ago" }
    ]
  },
  {
    id: 2,
    name: "Tech Startup Co.",
    lastMessage: "We'd like to discuss the project details",
    time: "1 hour ago",
    unread: true,
    avatar: "T",
    messages: [
      { id: 1, text: "We'd like to discuss the project details", sender: "them", time: "1 hour ago" }
    ]
  },
  {
    id: 3,
    name: "Mike Chen",
    lastMessage: "Project completed successfully!",
    time: "Yesterday",
    unread: false,
    avatar: "M",
    messages: [
      { id: 1, text: "Project completed successfully!", sender: "them", time: "Yesterday" }
    ]
  }
];

export default function MessagesScreen({ navigation }) {
  const [selectedChat, setSelectedChat] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [showNewMessageModal, setShowNewMessageModal] = useState(false);
  const [messages, setMessages] = useState(mockMessages);
  const [newChatName, setNewChatName] = useState('');
  const [newChatMessage, setNewChatMessage] = useState('');

  const openChat = (message) => {
    setSelectedChat(message);
  };

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    
    const newMsg = {
      id: Date.now(),
      text: newMessage.trim(),
      sender: 'me',
      time: 'Just now'
    };

    // Update the selected chat with new message
    const updatedChat = {
      ...selectedChat,
      messages: [...selectedChat.messages, newMsg],
      lastMessage: newMessage.trim(),
      time: 'Just now'
    };

    // Update messages list
    setMessages(prevMessages => 
      prevMessages.map(msg => 
        msg.id === selectedChat.id ? updatedChat : msg
      )
    );

    // Update selected chat
    setSelectedChat(updatedChat);
    setNewMessage('');
  };

  const startNewChat = () => {
    if (!newChatName.trim() || !newChatMessage.trim()) return;

    const newChat = {
      id: Date.now(),
      name: newChatName.trim(),
      lastMessage: newChatMessage.trim(),
      time: 'Just now',
      unread: false,
      avatar: newChatName.charAt(0).toUpperCase(),
      messages: [
        {
          id: Date.now(),
          text: newChatMessage.trim(),
          sender: 'me',
          time: 'Just now'
        }
      ]
    };

    setMessages(prevMessages => [newChat, ...prevMessages]);
    setNewChatName('');
    setNewChatMessage('');
    setShowNewMessageModal(false);
    setSelectedChat(newChat);
  };

  if (selectedChat) {
    return (
      <View style={styles.container}>
        <View style={styles.chatHeader}>
          <TouchableOpacity onPress={() => setSelectedChat(null)}>
            <Text style={styles.backButton}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.chatTitle}>{selectedChat.name}</Text>
        </View>
        
        <ScrollView style={styles.chatMessages}>
          {selectedChat.messages.map((msg) => (
            <View key={msg.id} style={[
              styles.messageContainer,
              msg.sender === 'me' ? styles.myMessage : styles.theirMessage
            ]}>
              <Text style={[
                styles.messageText,
                msg.sender === 'me' ? styles.myMessageText : styles.theirMessageText
              ]}>{msg.text}</Text>
              <Text style={styles.messageTime}>{msg.time}</Text>
            </View>
          ))}
        </ScrollView>
        
        <View style={styles.messageInput}>
          <TextInput
            style={styles.textInput}
            placeholder="Type a message..."
            value={newMessage}
            onChangeText={setNewMessage}
          />
          <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
            <Text style={styles.sendButtonText}>Send</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FadeInView>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <Text style={styles.title}>💬 Messages</Text>
          
          {messages.map((message) => (
            <TouchableOpacity 
              key={message.id} 
              style={styles.messageCard}
              onPress={() => openChat(message)}
            >
              <View style={styles.avatarContainer}>
                <Text style={styles.avatarText}>{message.avatar}</Text>
              </View>
              
              <View style={styles.messageContent}>
                <View style={styles.messageHeader}>
                  <Text style={styles.senderName}>{message.name}</Text>
                  <Text style={styles.messageTime}>{message.time}</Text>
                </View>
                <Text style={[
                  styles.lastMessage, 
                  message.unread && styles.unreadMessage
                ]}>
                  {message.lastMessage}
                </Text>
              </View>
              
              {message.unread && <View style={styles.unreadDot} />}
            </TouchableOpacity>
          ))}
          
          <View style={styles.emptyState}>
            <AnimatedButton 
              style={styles.newMessageButton}
              onPress={() => setShowNewMessageModal(true)}
            >
              <Text style={styles.newMessageText}>+ New Message</Text>
            </AnimatedButton>
          </View>
        </ScrollView>
      </FadeInView>

      {/* New Message Modal */}
      <Modal
        visible={showNewMessageModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowNewMessageModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>💬 New Message</Text>
            
            <TextInput
              style={styles.modalInput}
              placeholder="Contact name (e.g., John Smith, TechCorp)"
              value={newChatName}
              onChangeText={setNewChatName}
            />
            
            <TextInput
              style={[styles.modalInput, styles.messageTextArea]}
              placeholder="Type your message..."
              value={newChatMessage}
              onChangeText={setNewChatMessage}
              multiline={true}
              numberOfLines={4}
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={styles.cancelButton} 
                onPress={() => setShowNewMessageModal(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.sendModalButton} 
                onPress={startNewChat}
              >
                <Text style={styles.sendModalButtonText}>Send Message</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa'
  },
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef'
  },
  backButton: {
    fontSize: 16,
    color: '#007bff',
    marginRight: 15
  },
  chatTitle: {
    fontSize: 18,
    fontWeight: 'bold'
  },
  chatMessages: {
    flex: 1,
    padding: 20
  },
  messageContainer: {
    marginBottom: 15,
    maxWidth: '80%'
  },
  myMessage: {
    alignSelf: 'flex-end',
    backgroundColor: '#007bff',
    borderRadius: 15,
    padding: 10
  },
  theirMessage: {
    alignSelf: 'flex-start',
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 10
  },
  messageText: {
    fontSize: 16
  },
  myMessageText: {
    color: 'white'
  },
  theirMessageText: {
    color: '#2c3e50'
  },
  messageTime: {
    fontSize: 12,
    color: '#ccc',
    marginTop: 5
  },
  messageInput: {
    flexDirection: 'row',
    padding: 20,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#e9ecef'
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    marginRight: 10
  },
  sendButton: {
    backgroundColor: '#007bff',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10
  },
  sendButtonText: {
    color: 'white',
    fontWeight: 'bold'
  },
  scrollContainer: {
    padding: 20
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 20,
    textAlign: 'center'
  },
  messageCard: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3
  },
  avatarContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#007bff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15
  },
  avatarText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold'
  },
  messageContent: {
    flex: 1
  },
  messageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 5
  },
  senderName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2c3e50'
  },
  lastMessage: {
    fontSize: 14,
    color: '#6c757d'
  },
  unreadMessage: {
    fontWeight: 'bold',
    color: '#2c3e50'
  },
  unreadDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#007bff',
    alignSelf: 'center'
  },
  emptyState: {
    alignItems: 'center',
    marginTop: 20
  },
  newMessageButton: {
    backgroundColor: '#28a745',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25
  },
  newMessageText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 25,
    width: '90%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c3e50',
    textAlign: 'center',
    marginBottom: 20
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#f8f9fa'
  },
  messageTextArea: {
    height: 100,
    textAlignVertical: 'top'
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#6c757d',
    borderRadius: 12,
    paddingVertical: 12,
    marginRight: 10
  },
  cancelButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  sendModalButton: {
    flex: 1,
    backgroundColor: '#007bff',
    borderRadius: 12,
    paddingVertical: 12,
    marginLeft: 10
  },
  sendModalButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center'
  }
});
