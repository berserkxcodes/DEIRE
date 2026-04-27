import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, Shield, Heart, User } from 'lucide-react';
import { GoogleGenerativeAI } from '@google/generative-ai';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'support';
  time: string;
}

export default function SupportChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm here to provide emotional support and a safe space to talk. Everything you share here is confidential and anonymous. How are you feeling today?",
      sender: 'support',
      time: new Date().toLocaleTimeString()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  useEffect(() => {
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (apiKey) {
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ 
          model: "gemini-1.5-flash",
          systemInstruction: "You are an empathetic, kind, and supportive anonymous chat listener. Your goal is to provide emotional support and a safe space to talk for people who might be victims of deepfakes, online harassment, or just struggling. You should be conversational, understanding, not judgmental, and validate their feelings. Do not give medical, legal, or professional advice, but focus on emotional support. Keep responses concise and supportive."
        });
        chatSessionRef.current = model.startChat({
          history: [],
        });
      }
    } catch (err) {
      console.error("Failed to initialize Gemini:", err);
    }
  }, []);

  const sendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      time: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    try {
      if (!import.meta.env.VITE_GEMINI_API_KEY) {
        throw new Error("API Key missing");
      }
      
      // Keep trying if there's an error, maybe fallback to standard message
      const result = await chatSessionRef.current.sendMessage(userMessage.text);
      const responseText = result.response.text();

      const supportMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'support',
        time: new Date().toLocaleTimeString()
      };
      
      setMessages(prev => [...prev, supportMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm having trouble connecting right now. Please ensure you have added the VITE_GEMINI_API_KEY to your .env file or try again later.",
        sender: 'support',
        time: new Date().toLocaleTimeString()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-black py-8 px-4 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-black to-blue-800/5 pointer-events-none"></div>
      <div className="relative max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full mb-6 shadow-2xl">
            <MessageCircle className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Anonymous Support Chat
          </h1>
          <p className="text-xl text-blue-200/80 max-w-2xl mx-auto">
            Connect with trained listeners who understand what you're going through. This is a safe, confidential space.
          </p>
        </div>

        {/* Chat Container */}
        <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 rounded-xl border border-blue-800/30 h-[600px] flex flex-col backdrop-blur-sm">
          {/* Chat Header */}
          <div className="p-6 border-b border-blue-700/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                  <Heart className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">Support Listener</h3>
                  <p className="text-sm text-green-400">● Online & Available</p>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-sm text-blue-300/70">
                <Shield className="h-4 w-4 text-blue-400" />
                <span>Encrypted & Anonymous</span>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-3 max-w-xs lg:max-w-md ${
                  message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg ${
                    message.sender === 'user' 
                      ? 'bg-gradient-to-r from-blue-500 to-blue-600' 
                      : 'bg-gradient-to-r from-purple-500 to-purple-600'
                  }`}>
                    {message.sender === 'user' ? (
                      <User className="h-4 w-4 text-white" />
                    ) : (
                      <Heart className="h-4 w-4 text-white" />
                    )}
                  </div>
                  <div>
                    <div className={`rounded-lg p-3 shadow-lg ${
                      message.sender === 'user'
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white'
                        : 'bg-blue-900/40 text-blue-100 border border-blue-700/30'
                    }`}>
                      <p className="text-sm">{message.text}</p>
                    </div>
                    <p className="text-xs text-blue-300/60 mt-1">{message.time}</p>
                  </div>
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start space-x-3 max-w-xs lg:max-w-md">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                    <Heart className="h-4 w-4 text-white" />
                  </div>
                  <div className="bg-blue-900/40 border border-blue-700/30 rounded-lg p-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-6 border-t border-blue-700/30">
            <div className="flex space-x-4">
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Share what's on your mind... Press Enter to send"
                className="flex-1 bg-blue-900/30 border border-blue-600/50 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-purple-500 resize-none backdrop-blur-sm"
                rows={2}
              />
              <button
                onClick={sendMessage}
                disabled={!inputText.trim()}
                className="bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 disabled:from-blue-800 disabled:to-blue-900 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex items-center space-x-2 shadow-lg"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
            
            {/* Support Info */}
            <div className="mt-4 p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg">
              <p className="text-sm text-blue-200/70">
                <strong className="text-purple-300">Remember:</strong> If you're in immediate danger, please contact emergency services. 
                This chat is for emotional support and guidance.
              </p>
            </div>
          </div>
        </div>

        {/* Crisis Resources */}
        <div className="mt-8 bg-gradient-to-br from-blue-900/30 to-blue-800/20 rounded-xl p-6 border border-blue-800/30 backdrop-blur-sm">
          <h3 className="text-lg font-semibold text-white mb-4">Crisis Resources</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="p-4 bg-blue-900/30 border border-blue-700/30 rounded-lg">
              <h4 className="font-medium text-white mb-2">Crisis Text Line</h4>
              <p className="text-blue-200/70">Text HOME to 741741</p>
            </div>
            <div className="p-4 bg-blue-900/30 border border-blue-700/30 rounded-lg">
              <h4 className="font-medium text-white mb-2">National Suicide Prevention</h4>
              <p className="text-blue-200/70">988 or 1-800-273-8255</p>
            </div>
            <div className="p-4 bg-blue-900/30 border border-blue-700/30 rounded-lg">
              <h4 className="font-medium text-white mb-2">RAINN Hotline</h4>
              <p className="text-blue-200/70">1-800-656-HOPE (4673)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}