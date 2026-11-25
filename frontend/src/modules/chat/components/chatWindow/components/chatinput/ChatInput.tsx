import React, { useState } from 'react';
import './ChatInput.css';

interface ChatInputProps {
  onSendMessage: (text: string) => void;
  placeholder?: string;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  placeholder = 'Escribe un mensaje para responder al cliente...',
}) => {
  const [textInput, setTextInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedText = textInput.trim();
    
    // Bloquea el envío si está vacío o si ya se está procesando
    if (!trimmedText || isSubmitting) return;

    setIsSubmitting(true);
    onSendMessage(trimmedText);
    setTextInput('');

    // Pequeño retardo para prevenir dobles disparos por clics seguidos
    setTimeout(() => {
      setIsSubmitting(false);
    }, 300);
  };

  return (
    <form className="chat-input-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        className="input-field"
        placeholder={placeholder}
        value={textInput}
        disabled={isSubmitting}
        onChange={(e) => setTextInput(e.target.value)}
      />
      <button 
        type="submit" 
        className="btn-primary"
        disabled={isSubmitting || !textInput.trim()}
      >
        Enviar
      </button>
    </form>
  );
};