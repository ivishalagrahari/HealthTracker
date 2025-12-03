import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { useApp } from '../lib/app-context';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const welcomeMessage: Message = {
  id: '0',
  role: 'assistant',
  content: "Hello! I'm your AI Health Assistant. I can help answer questions about ED, PE, exercises, and your recovery program. All conversations are private and anonymous. How can I help you today?",
  timestamp: 'Now',
};

const sampleResponses: Record<string, string> = {
  kegel: "Kegel exercises strengthen your pelvic floor muscles. For best results:\n\n1. Identify the muscles by stopping urination midstream\n2. Contract these muscles for 3-5 seconds\n3. Relax for 3-5 seconds\n4. Repeat 10-15 times, 3 times daily\n\nConsistency is key - most men see improvements within 4-6 weeks.",
  breathing: "Deep breathing exercises help reduce anxiety and improve control. Try the 4-7-8 technique:\n\n1. Inhale through nose for 4 seconds\n2. Hold for 7 seconds\n3. Exhale through mouth for 8 seconds\n\nThis activates your parasympathetic nervous system, reducing stress hormones.",
  diet: "Certain foods can improve your condition:\n\n✓ Leafy greens (nitric oxide)\n✓ Dark chocolate (flavonoids)\n✓ Watermelon (L-citrulline)\n✓ Nuts and seeds (zinc)\n✓ Fish (omega-3s)\n\nAvoid excess alcohol, processed foods, and high-sugar items.",
  default: "That's a great question! Based on the science, here are some key points to consider. The exercises in your program are designed to address this specific concern. Keep following your daily routine and you should see gradual improvement. Would you like more specific guidance?",
};

export default function ChatScreen() {
  const { isSubscribed } = useApp();
  const [messages, setMessages] = useState<Message[]>([welcomeMessage]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<ScrollView>(null);
  const [freeMessagesLeft, setFreeMessagesLeft] = useState(3);

  const sendMessage = async () => {
    if (!input.trim()) return;
    if (!isSubscribed && freeMessagesLeft <= 0) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
      timestamp: 'Now',
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    if (!isSubscribed) {
      setFreeMessagesLeft(prev => prev - 1);
    }

    setTimeout(() => {
      const lowerInput = input.toLowerCase();
      let response = sampleResponses.default;
      
      if (lowerInput.includes('kegel') || lowerInput.includes('pelvic')) {
        response = sampleResponses.kegel;
      } else if (lowerInput.includes('breath') || lowerInput.includes('anxiety')) {
        response = sampleResponses.breathing;
      } else if (lowerInput.includes('food') || lowerInput.includes('diet') || lowerInput.includes('eat')) {
        response = sampleResponses.diet;
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: 'Now',
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const quickQuestions = [
    'How do kegels help?',
    'Best foods for ED?',
    'Breathing techniques?',
    'Exercise frequency?',
  ];

  return (
    <LinearGradient
      colors={[colors.backgroundStart, colors.backgroundMid, colors.backgroundEnd]}
      style={styles.container}
    >
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.doctorAvatar}>
            <Ionicons name="medkit" size={24} color={colors.accent} />
          </View>
          <View>
            <Text style={styles.title}>AI Health Assistant</Text>
            <Text style={styles.subtitle}>Anonymous • Secure • 24/7</Text>
          </View>
        </View>
      </View>

      {!isSubscribed && (
        <View style={styles.limitBanner}>
          <Ionicons name="information-circle" size={20} color={colors.gold} />
          <Text style={styles.limitText}>
            {freeMessagesLeft > 0 
              ? `${freeMessagesLeft} free messages remaining`
              : 'Upgrade for unlimited chat access'
            }
          </Text>
        </View>
      )}

      <ScrollView 
        ref={scrollRef}
        style={styles.messagesContainer}
        onContentSizeChange={() => scrollRef.current?.scrollToEnd()}
      >
        {messages.map((msg) => (
          <View 
            key={msg.id} 
            style={[
              styles.messageBubble,
              msg.role === 'user' ? styles.userMessage : styles.assistantMessage,
            ]}
          >
            {msg.role === 'assistant' && (
              <View style={styles.assistantIcon}>
                <Ionicons name="medical" size={16} color={colors.accent} />
              </View>
            )}
            <Text style={styles.messageText}>{msg.content}</Text>
          </View>
        ))}

        {isTyping && (
          <View style={[styles.messageBubble, styles.assistantMessage]}>
            <View style={styles.typingIndicator}>
              <View style={styles.typingDot} />
              <View style={[styles.typingDot, { marginLeft: 4 }]} />
              <View style={[styles.typingDot, { marginLeft: 4 }]} />
            </View>
          </View>
        )}

        {messages.length === 1 && (
          <View style={styles.quickQuestions}>
            <Text style={styles.quickTitle}>Quick Questions</Text>
            <View style={styles.quickGrid}>
              {quickQuestions.map((q, i) => (
                <TouchableOpacity 
                  key={i} 
                  style={styles.quickButton}
                  onPress={() => setInput(q)}
                >
                  <Text style={styles.quickText}>{q}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </ScrollView>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={100}
      >
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Ask a health question..."
            placeholderTextColor={colors.textTertiary}
            value={input}
            onChangeText={setInput}
            multiline
            editable={isSubscribed || freeMessagesLeft > 0}
          />
          <TouchableOpacity 
            style={[
              styles.sendButton,
              (!input.trim() || (!isSubscribed && freeMessagesLeft <= 0)) && styles.sendButtonDisabled,
            ]}
            onPress={sendMessage}
            disabled={!input.trim() || (!isSubscribed && freeMessagesLeft <= 0)}
          >
            <Ionicons name="send" size={20} color={colors.textPrimary} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

      <View style={styles.disclaimer}>
        <Ionicons name="shield-checkmark" size={14} color={colors.textTertiary} />
        <Text style={styles.disclaimerText}>
          Not a substitute for professional medical advice
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.cardBorder,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  doctorAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: fontSize.lg,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  limitBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(242, 180, 59, 0.15)',
    paddingVertical: spacing.sm,
    gap: spacing.xs,
  },
  limitText: {
    fontSize: fontSize.sm,
    color: colors.gold,
  },
  messagesContainer: {
    flex: 1,
    padding: spacing.lg,
  },
  messageBubble: {
    maxWidth: '85%',
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: colors.primary,
    borderBottomRightRadius: 4,
  },
  assistantMessage: {
    alignSelf: 'flex-start',
    backgroundColor: colors.surface,
    borderBottomLeftRadius: 4,
  },
  assistantIcon: {
    marginBottom: spacing.xs,
  },
  messageText: {
    fontSize: fontSize.base,
    color: colors.textPrimary,
    lineHeight: 22,
  },
  typingIndicator: {
    flexDirection: 'row',
    padding: spacing.sm,
  },
  typingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.textTertiary,
    opacity: 0.6,
  },
  quickQuestions: {
    marginTop: spacing.lg,
  },
  quickTitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  quickButton: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  quickText: {
    fontSize: fontSize.sm,
    color: colors.textPrimary,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.cardBorder,
  },
  input: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.textPrimary,
    fontSize: fontSize.base,
    maxHeight: 100,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: colors.surface,
  },
  disclaimer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    paddingBottom: 90,
  },
  disclaimerText: {
    fontSize: fontSize.xs,
    color: colors.textTertiary,
  },
});
