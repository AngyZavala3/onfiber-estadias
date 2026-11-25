// Modelo para un mensaje de la conversación
export interface Message {
  id: string;
  text: string;
  senderType: 'CUSTOMER' | 'SUPPORT'; // Indica quién envió el mensaje
  createdAt: string;                  // Fecha y hora del mensaje
  isFromTelegram?: boolean;           // Opcional: indica si vino desde Telegram
}

// Props que recibe el componente ChatWindow
export interface ChatWindowProps {
  messages: Message[];                // Arreglo con la lista de mensajes a mostrar
  onSendMessage: (text: string) => void; // Función para enviar un nuevo mensaje
  customerName: string;               // Nombre del cliente activo en el chat
}