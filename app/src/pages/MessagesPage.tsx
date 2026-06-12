import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Send, Phone, MessageCircle, Image, ChevronLeft } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useI18n } from '@/context/I18nContext';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

interface Message {
  id: string;
  senderId: 'me' | 'them';
  content: string;
  timestamp: string;
  read: boolean;
}

interface Conversation {
  id: string;
  name: string;
  avatar: string;
  listingTitle: string;
  listingImage: string;
  lastMessage: string;
  timestamp: string;
  unread: number;
  online: boolean;
  messages: Message[];
  phone: string;
}

const initialConversations: Conversation[] = [
  {
    id: 'conv-1', name: 'Emmanuel Tchinda', avatar: '/assets/avatar-agent-1.jpg',
    listingTitle: 'Studio meuble - Bastos', listingImage: '/assets/listing-studio-1.jpg',
    lastMessage: 'Parfait ! Quand pouvez-vous visiter ?', timestamp: '10:35', unread: 2, online: true, phone: '+237654210987',
    messages: [
      { id: 'm1', senderId: 'them', content: 'Bonjour, je suis interesse par votre studio a Bastos. Est-il toujours disponible ?', timestamp: '10:30', read: true },
      { id: 'm2', senderId: 'me', content: 'Bonjour ! Oui, le bien est toujours disponible. Souhaitez-vous organiser une visite ?', timestamp: '10:32', read: true },
      { id: 'm3', senderId: 'them', content: 'Parfait ! Quand pouvez-vous visiter ?', timestamp: '10:35', read: false },
    ],
  },
  {
    id: 'conv-2', name: 'Bernard Fouda', avatar: '/assets/avatar-agent-1.jpg',
    listingTitle: '3 Chambres - Bonapriso', listingImage: '/assets/listing-3chambres-1.jpg',
    lastMessage: 'Merci pour les photos, je vais consulter ma famille.', timestamp: '09:25', unread: 1, online: false, phone: '+23768337722',
    messages: [
      { id: 'm4', senderId: 'them', content: 'Bonjour, l\'appartement de Bonapriso est magnifique. Pouvez-vous m\'envoyer plus de photos ?', timestamp: '09:00', read: true },
      { id: 'm5', senderId: 'me', content: 'Bien sur ! Voici les photos supplementaires de l\'appartement.', timestamp: '09:15', read: true },
      { id: 'm6', senderId: 'them', content: 'Merci pour les photos, je vais consulter ma famille.', timestamp: '09:25', read: false },
    ],
  },
  {
    id: 'conv-3', name: 'Sophie Mbarga', avatar: '/assets/avatar-agent-2.jpg',
    listingTitle: 'Duplex moderne - Makepe', listingImage: '/assets/listing-villa-1.jpg',
    lastMessage: 'Le prix est-il negociable ?', timestamp: 'Hier', unread: 0, online: true, phone: '+23763337722',
    messages: [
      { id: 'm7', senderId: 'them', content: 'Bonjour, le duplex de Makepe est tres beau.', timestamp: 'Hier 14:00', read: true },
      { id: 'm8', senderId: 'me', content: 'Merci beaucoup ! Il est disponible immediatement.', timestamp: 'Hier 14:15', read: true },
      { id: 'm9', senderId: 'them', content: 'Le prix est-il negociable ?', timestamp: 'Hier 14:20', read: true },
      { id: 'm10', senderId: 'me', content: 'Nous pouvons discuter de 50,000 FCFA maximum.', timestamp: 'Hier 14:30', read: true },
    ],
  },
  {
    id: 'conv-4', name: 'Fatima Ousmanou', avatar: '/assets/avatar-agent-2.jpg',
    listingTitle: '2 Chambres - Mokolo', listingImage: '/assets/listing-2chambres-1.jpg',
    lastMessage: 'J\'ai bien recu les documents.', timestamp: 'Hier', unread: 0, online: false, phone: '+237699440055',
    messages: [
      { id: 'm11', senderId: 'them', content: 'Pouvez-vous m\'envoyer le contrat de bail ?', timestamp: 'Hier 10:00', read: true },
      { id: 'm12', senderId: 'me', content: 'Voici le contrat. Veuillez le remplir et me le renvoyer signe.', timestamp: 'Hier 10:30', read: true },
      { id: 'm13', senderId: 'them', content: 'J\'ai bien recu les documents.', timestamp: 'Hier 11:00', read: true },
    ],
  },
  {
    id: 'conv-5', name: 'David Essomba', avatar: '/assets/avatar-agent-1.jpg',
    listingTitle: 'Villa luxe - Etoudi', listingImage: '/assets/listing-villa-1.jpg',
    lastMessage: 'Avez-vous d\'autres biens similaires ?', timestamp: 'Lun', unread: 0, online: true, phone: '+23766004488',
    messages: [
      { id: 'm14', senderId: 'them', content: 'Bonjour, la villa est-elle encore disponible ?', timestamp: 'Lun 08:00', read: true },
      { id: 'm15', senderId: 'me', content: 'Oui elle l\'est. Souhaitez-vous une visite ?', timestamp: 'Lun 08:30', read: true },
      { id: 'm16', senderId: 'them', content: 'Avez-vous d\'autres biens similaires ?', timestamp: 'Lun 09:00', read: true },
    ],
  },
  {
    id: 'conv-6', name: 'Celine Njonkou', avatar: '/assets/avatar-agent-2.jpg',
    listingTitle: 'Studio economique - Akwa', listingImage: '/assets/listing-studio-1.jpg',
    lastMessage: 'Merci pour la visite d\'hier !', timestamp: 'Dim', unread: 0, online: false, phone: '+237644882266',
    messages: [
      { id: 'm17', senderId: 'them', content: 'Merci pour la visite d\'hier !', timestamp: 'Dim 18:00', read: true },
      { id: 'm18', senderId: 'me', content: 'Avec plaisir ! Avez-vous pris votre decision ?', timestamp: 'Dim 18:30', read: true },
    ],
  },
];

export default function MessagesPage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { t } = useI18n();
  const m = t('messages') as Record<string, string>;

  const [conversations, setConversations] = useState(initialConversations);
  const [activeConv, setActiveConv] = useState<string>('conv-1');
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileShowChat, setMobileShowChat] = useState(false);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f5f6fa] pt-[72px]">
        <div className="text-center">
          <MessageCircle className="w-16 h-16 text-[#e0e0e0] mx-auto mb-4" />
          <h2 className="text-xl font-bold text-[#2c3e50] mb-2">{m.loginRequired || 'Connectez-vous'}</h2>
          <p className="text-[#7f8c8d] mb-6">{m.loginDesc || 'Connectez-vous pour acceder a vos messages'}</p>
          <Button onClick={() => navigate('/login')} className="bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-xl">{t('nav.login')}</Button>
        </div>
      </div>
    );
  }

  const currentConv = conversations.find(c => c.id === activeConv);

  const sendMessage = () => {
    if (!newMessage.trim() || !currentConv) return;
    const msg: Message = {
      id: `m-${Date.now()}`, senderId: 'me', content: newMessage.trim(),
      timestamp: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' }), read: true,
    };
    setConversations(prev => prev.map(c => c.id === activeConv ? { ...c, messages: [...c.messages, msg], lastMessage: msg.content, timestamp: m.now || 'Maintenant' } : c));
    setNewMessage('');
  };

  const filteredConversations = conversations.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.listingTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#f5f6fa] pt-[72px]">
      <div className="max-w-7xl mx-auto h-[calc(100vh-72px)] flex bg-white rounded-xl shadow-sm border border-[#e0e0e0] overflow-hidden mx-4 lg:mx-auto lg:my-4 lg:h-[calc(100vh-88px)]">
        {/* Conversations List */}
        <div className={`w-full lg:w-80 border-r border-[#e0e0e0] flex flex-col ${mobileShowChat ? 'hidden lg:flex' : 'flex'}`}>
          <div className="p-4 border-b border-[#e0e0e0]">
            <h2 className="font-bold text-[#2c3e50] mb-3">{m.title || 'Messages'}</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#7f8c8d]" />
              <input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder={m.search || 'Rechercher...'} className="w-full pl-9 pr-4 py-2 rounded-xl border border-[#e0e0e0] text-sm focus:outline-none focus:border-[#1a5f7a]" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map(conv => (
              <button key={conv.id} onClick={() => { setActiveConv(conv.id); setMobileShowChat(true); setConversations(prev => prev.map(c => c.id === conv.id ? { ...c, unread: 0 } : c)); }}
                className={`w-full flex items-start gap-3 p-4 text-left transition-colors border-b border-[#e0e0e0]/50 ${activeConv === conv.id ? 'bg-[#1a5f7a]/5 border-l-[3px] border-l-[#1a5f7a]' : 'hover:bg-[#f5f6fa]'}`}>
                <div className="relative shrink-0 self-start">
                  <img src={conv.avatar} alt="" className="w-12 h-12 rounded-full object-cover" />
                  {conv.online && <span className="absolute bottom-0 right-0 w-3 h-3 bg-[#2ecc71] rounded-full border-2 border-white" />}
                  {conv.unread > 0 && <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#c84b31] text-white rounded-full text-[10px] flex items-center justify-center font-bold">{conv.unread}</span>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5"><p className="text-sm font-semibold text-[#2c3e50]">{conv.name}</p><span className="text-[10px] text-[#7f8c8d] whitespace-nowrap ml-2">{conv.timestamp}</span></div>
                  <p className="text-xs text-[#1a5f7a] font-medium mb-0.5 truncate">{conv.listingTitle}</p>
                  <p className={`text-xs truncate ${conv.unread > 0 ? 'text-[#2c3e50] font-medium' : 'text-[#7f8c8d]'}`}>{conv.lastMessage}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className={`flex-1 flex flex-col ${mobileShowChat ? 'flex' : 'hidden lg:flex'}`}>
          {currentConv ? (
            <>
              {/* Header */}
              <div className="flex items-center gap-3 p-4 border-b border-[#e0e0e0]">
                <button onClick={() => setMobileShowChat(false)} className="lg:hidden p-1"><ChevronLeft className="w-5 h-5 text-[#7f8c8d]" /></button>
                <div className="relative"><img src={currentConv.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />{currentConv.online && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#2ecc71] rounded-full border-2 border-white" />}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-[#2c3e50]">{currentConv.name}</p>
                  <p className="text-xs text-[#7f8c8d] truncate">{currentConv.listingTitle} {currentConv.online && <span className="text-[#2ecc71]">- {m.online || 'En ligne'}</span>}</p>
                </div>
                <a href={`https://wa.me/${currentConv.phone}`} target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg hover:bg-green-50 text-green-600 transition-colors"><Phone className="w-5 h-5" /></a>
              </div>

              {/* Listing Context Bar */}
              <div className="flex items-center gap-3 px-4 py-2 bg-[#f5f6fa] border-b border-[#e0e0e0]">
                <img src={currentConv.listingImage} alt="" className="w-8 h-8 rounded-lg object-cover" />
                <p className="text-xs text-[#7f8c8d] truncate">{m.about || 'A propos de'}: <span className="text-[#1a5f7a] font-medium">{currentConv.listingTitle}</span></p>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#fafbfc]">
                <div className="text-center"><span className="text-[10px] text-[#7f8c8d] bg-[#e0e0e0] px-3 py-1 rounded-full">{m.today || "Aujourd'hui"}</span></div>
                <AnimatePresence>
                  {currentConv.messages.map(msg => (
                    <motion.div key={msg.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`flex ${msg.senderId === 'me' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl ${msg.senderId === 'me' ? 'bg-[#1a5f7a] text-white rounded-br-md' : 'bg-white text-[#2c3e50] rounded-bl-md shadow-sm border border-[#e0e0e0]/50'}`}>
                        <p className="text-sm">{msg.content}</p>
                        <p className={`text-[10px] mt-1 text-right ${msg.senderId === 'me' ? 'text-white/60' : 'text-[#7f8c8d]'}`}>{msg.timestamp}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Input */}
              <div className="p-4 border-t border-[#e0e0e0] bg-white">
                <div className="flex items-center gap-2">
                  <button className="p-2 rounded-lg hover:bg-[#f5f6fa] text-[#7f8c8d] transition-colors"><Image className="w-5 h-5" /></button>
                  <input value={newMessage} onChange={e => setNewMessage(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendMessage()} placeholder={m.placeholder || 'Ecrivez votre message...'} className="flex-1 px-4 py-3 rounded-xl border border-[#e0e0e0] focus:outline-none focus:border-[#1a5f7a] text-sm bg-[#f5f6fa]" />
                  <Button onClick={sendMessage} disabled={!newMessage.trim()} size="icon" className="bg-[#1a5f7a] hover:bg-[#0d3d4d] rounded-xl h-11 w-11 shrink-0"><Send className="w-4 h-4" /></Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-[#7f8c8d]">
              <MessageCircle className="w-16 h-16 mb-4 text-[#e0e0e0]" />
              <p>{m.selectConv || 'Selectionnez une conversation'}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
