import React, { useState, useEffect } from 'react';
import { Camera, User, LogOut, Plus, Search, Star, MessageCircle, Heart, MapPin, DollarSign, Upload, X, Menu, Home, Package, Settings, TrendingUp, Bell, Shield, Zap, Filter, Map, CreditCard, Award, BarChart3, Share2, Eye, Clock, CheckCircle, AlertCircle, Send, Phone, Mail, Facebook, Instagram, Twitter, BookmarkPlus, TrendingDown, Users, Globe } from 'lucide-react';

const MarketGo = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('login');
  const [products, setProducts] = useState([]);
  const [currency, setCurrency] = useState('MZN');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [favorites, setFavorites] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    condition: 'all',
    location: '',
    sortBy: 'recent'
  });
  const [viewMode, setViewMode] = useState('grid'); // grid or map
  const [comparisonList, setComparisonList] = useState([]);
  const [boostedProducts, setBoostedProducts] = useState([]);

  const currencies = {
    MZN: { symbol: 'MT', name: 'Metical', rate: 1 },
    USD: { symbol: '$', name: 'Dólar', rate: 0.016 },
    EUR: { symbol: '€', name: 'Euro', rate: 0.015 },
    ZAR: { symbol: 'R', name: 'Rand', rate: 0.29 },
    BRL: { symbol: 'R$', name: 'Real', rate: 0.08 },
    GBP: { symbol: '£', name: 'Libra', rate: 0.013 },
    JPY: { symbol: '¥', name: 'Iene', rate: 2.4 },
    CNY: { symbol: '¥', name: 'Yuan', rate: 0.11 }
  };

  const categories = [
    'Todos', 'Eletrônicos', 'Moda', 'Casa & Jardim', 'Veículos', 
    'Imóveis', 'Esportes', 'Livros', 'Móveis', 'Beleza', 
    'Brinquedos', 'Alimentos', 'Serviços', 'Pets', 'Arte', 'Música'
  ];

  const paymentMethods = ['Dinheiro', 'M-Pesa', 'E-Mola', 'Transferência', 'Cartão'];

  // Initialize sample data
  useEffect(() => {
    setProducts([
      {
        id: 1,
        title: 'iPhone 13 Pro Max 256GB',
        price: 45000,
        category: 'Eletrônicos',
        location: 'Maputo',
        coordinates: { lat: -25.9655, lng: 32.5832 },
        images: ['https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=400'],
        description: 'iPhone 13 Pro em excelente estado, 256GB, bateria 95%, com caixa e acessórios originais',
        seller: 'João Silva',
        sellerId: 'user1',
        rating: 4.8,
        reviews: 24,
        whatsapp: '+258840000000',
        condition: 'Usado - Excelente',
        views: 145,
        verified: true,
        boosted: true,
        createdAt: new Date('2024-02-01'),
        paymentMethods: ['Dinheiro', 'M-Pesa', 'Transferência'],
        delivery: true,
        negotiable: true
      },
      {
        id: 2,
        title: 'Sofá 3 Lugares Luxury',
        price: 15000,
        category: 'Móveis',
        location: 'Matola',
        coordinates: { lat: -25.9622, lng: 32.4589 },
        images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400'],
        description: 'Sofá confortável, tecido premium, quase novo, apenas 6 meses de uso',
        seller: 'Maria Costa',
        sellerId: 'user2',
        rating: 5,
        reviews: 15,
        whatsapp: '+258841111111',
        condition: 'Semi-novo',
        views: 89,
        verified: true,
        boosted: false,
        createdAt: new Date('2024-02-03'),
        paymentMethods: ['Dinheiro', 'E-Mola'],
        delivery: true,
        negotiable: true
      },
      {
        id: 3,
        title: 'MacBook Air M2 2023',
        price: 85000,
        category: 'Eletrônicos',
        location: 'Maputo',
        coordinates: { lat: -25.9692, lng: 32.5731 },
        images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400'],
        description: 'MacBook Air M2, 16GB RAM, 512GB SSD, garantia até 2025',
        seller: 'Tech Store MZ',
        sellerId: 'user3',
        rating: 4.9,
        reviews: 42,
        whatsapp: '+258842222222',
        condition: 'Novo',
        views: 234,
        verified: true,
        boosted: true,
        createdAt: new Date('2024-02-05'),
        paymentMethods: ['Dinheiro', 'M-Pesa', 'Transferência', 'Cartão'],
        delivery: true,
        negotiable: false
      },
      {
        id: 4,
        title: 'Toyota Corolla 2018',
        price: 850000,
        category: 'Veículos',
        location: 'Maputo',
        coordinates: { lat: -25.9520, lng: 32.5893 },
        images: ['https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=400'],
        description: 'Toyota Corolla 2018, automático, 45.000km, único dono, revisões em dia',
        seller: 'Auto Premium',
        sellerId: 'user4',
        rating: 4.7,
        reviews: 18,
        whatsapp: '+258843333333',
        condition: 'Usado - Excelente',
        views: 312,
        verified: true,
        boosted: true,
        createdAt: new Date('2024-02-04'),
        paymentMethods: ['Transferência', 'Financiamento'],
        delivery: false,
        negotiable: true
      }
    ]);

    setNotifications([
      { id: 1, type: 'like', message: 'Maria Costa favoritou seu produto', time: '5 min atrás', read: false },
      { id: 2, type: 'message', message: 'Nova mensagem sobre iPhone 13 Pro', time: '1 hora atrás', read: false },
      { id: 3, type: 'sale', message: 'Seu anúncio foi visualizado 50 vezes!', time: '2 horas atrás', read: true }
    ]);

    setChats([
      {
        id: 1,
        productId: 1,
        otherUser: 'Maria Costa',
        lastMessage: 'O preço é negociável?',
        time: '10:30',
        unread: 2,
        messages: [
          { from: 'Maria Costa', text: 'Olá, ainda tem disponível?', time: '10:25' },
          { from: 'me', text: 'Sim! Está disponível.', time: '10:27' },
          { from: 'Maria Costa', text: 'O preço é negociável?', time: '10:30' }
        ]
      }
    ]);
  }, []);

  // Convert price
  const convertPrice = (price) => {
    const converted = price * currencies[currency].rate;
    return `${currencies[currency].symbol} ${converted.toLocaleString('pt-MZ', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  // Login Component
  const LoginView = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
      email: '',
      password: '',
      name: '',
      phone: ''
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      setCurrentUser({
        id: 'currentUser',
        name: formData.name || 'Usuário Demo',
        email: formData.email,
        phone: formData.phone,
        verified: true,
        memberSince: new Date(),
        rating: 4.8,
        totalSales: 12
      });
      setView('home');
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-blue-200 rounded-full -mr-20 -mt-20 opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-200 rounded-full -ml-16 -mb-16 opacity-50"></div>
          
          <div className="relative z-10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl mb-4 shadow-lg">
                <Package className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                MarketGo
              </h1>
              <p className="text-gray-600 mt-2">Seu marketplace completo</p>
            </div>

            <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-2.5 rounded-md font-semibold transition-all ${
                  isLogin ? 'bg-white text-blue-600 shadow-md' : 'text-gray-600'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-2.5 rounded-md font-semibold transition-all ${
                  !isLogin ? 'bg-white text-blue-600 shadow-md' : 'text-gray-600'
                }`}
              >
                Cadastro
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <>
                  <div>
                    <input
                      type="text"
                      placeholder="Nome completo"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="tel"
                      placeholder="Telefone (WhatsApp)"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      required
                    />
                  </div>
                </>
              )}
              <div>
                <input
                  type="email"
                  placeholder="Email"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              <div>
                <input
                  type="password"
                  placeholder="Senha"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3.5 rounded-xl font-semibold hover:shadow-lg transition-all transform hover:scale-[1.02]"
              >
                {isLogin ? 'Entrar' : 'Criar Conta'}
              </button>
            </form>

            {!isLogin && (
              <div className="mt-6 flex items-center justify-center gap-4">
                <button className="p-2 border-2 border-gray-200 rounded-lg hover:border-blue-500 transition">
                  <Facebook className="w-5 h-5 text-blue-600" />
                </button>
                <button className="p-2 border-2 border-gray-200 rounded-lg hover:border-pink-500 transition">
                  <Instagram className="w-5 h-5 text-pink-600" />
                </button>
                <button className="p-2 border-2 border-gray-200 rounded-lg hover:border-blue-400 transition">
                  <Twitter className="w-5 h-5 text-blue-400" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Enhanced Product Card
  const ProductCard = ({ product, showBoostBadge = true }) => {
    const isFavorite = favorites.includes(product.id);
    const isComparing = comparisonList.includes(product.id);

    const toggleFavorite = () => {
      if (isFavorite) {
        setFavorites(favorites.filter(id => id !== product.id));
      } else {
        setFavorites([...favorites, product.id]);
        setNotifications([
          { id: Date.now(), type: 'like', message: `Você favoritou ${product.title}`, time: 'agora', read: false },
          ...notifications
        ]);
      }
    };

    const toggleComparison = () => {
      if (isComparing) {
        setComparisonList(comparisonList.filter(id => id !== product.id));
      } else if (comparisonList.length < 3) {
        setComparisonList([...comparisonList, product.id]);
      }
    };

    const contactWhatsApp = () => {
      const message = encodeURIComponent(`Olá! Tenho interesse no produto: ${product.title} - ${convertPrice(product.price)}`);
      window.open(`https://wa.me/${product.whatsapp}?text=${message}`, '_blank');
    };

    const shareProduct = () => {
      const shareText = `Confira este produto no MarketGo: ${product.title} - ${convertPrice(product.price)}`;
      if (navigator.share) {
        navigator.share({ title: product.title, text: shareText });
      }
    };

    return (
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 relative">
        {product.boosted && showBoostBadge && (
          <div className="absolute top-2 left-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 z-10 shadow-lg">
            <Zap className="w-3 h-3" />
            DESTAQUE
          </div>
        )}
        
        <div className="relative">
          <img 
            src={product.images[0]} 
            alt={product.title}
            className="w-full h-48 object-cover"
          />
          <div className="absolute top-2 right-2 flex gap-2">
            <button
              onClick={toggleFavorite}
              className="bg-white rounded-full p-2 shadow-lg hover:scale-110 transition"
            >
              <Heart 
                className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
              />
            </button>
            <button
              onClick={shareProduct}
              className="bg-white rounded-full p-2 shadow-lg hover:scale-110 transition"
            >
              <Share2 className="w-5 h-5 text-gray-600" />
            </button>
          </div>
          
          {product.condition && (
            <div className="absolute bottom-2 left-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs">
              {product.condition}
            </div>
          )}
        </div>
        
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <h3 className="font-semibold text-lg line-clamp-2 flex-1">{product.title}</h3>
            {product.verified && (
              <Shield className="w-5 h-5 text-blue-500 ml-2 flex-shrink-0" title="Vendedor Verificado" />
            )}
          </div>

          <div className="flex items-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                }`}
              />
            ))}
            <span className="text-sm text-gray-600 ml-1">({product.reviews})</span>
          </div>
          
          <p className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            {convertPrice(product.price)}
            {product.negotiable && (
              <span className="text-xs text-green-600 ml-2 font-normal">Negociável</span>
            )}
          </p>
          
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
            <MapPin className="w-4 h-4" />
            <span>{product.location}</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
            <Eye className="w-4 h-4" />
            <span>{product.views} visualizações</span>
          </div>

          {product.delivery && (
            <div className="flex items-center gap-1 text-xs text-green-600 mb-3">
              <CheckCircle className="w-3 h-3" />
              <span>Entrega disponível</span>
            </div>
          )}
          
          <div className="flex gap-2">
            <button
              onClick={contactWhatsApp}
              className="flex-1 bg-gradient-to-r from-green-500 to-green-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:shadow-lg transition"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </button>
            <button
              onClick={toggleComparison}
              className={`px-3 py-2 rounded-lg transition ${
                isComparing ? 'bg-purple-500 text-white' : 'bg-gray-100 text-gray-600'
              }`}
              title="Comparar"
            >
              <BarChart3 className="w-4 h-4" />
            </button>
          </div>

          <div className="mt-3 flex flex-wrap gap-1">
            {product.paymentMethods?.slice(0, 3).map((method, idx) => (
              <span key={idx} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Filter Panel
  const FilterPanel = () => {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filtros Avançados
          </h3>
          <button
            onClick={() => setFilters({
              minPrice: '',
              maxPrice: '',
              condition: 'all',
              location: '',
              sortBy: 'recent'
            })}
            className="text-sm text-blue-600 hover:underline"
          >
            Limpar
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Preço Mínimo</label>
            <input
              type="number"
              placeholder="0"
              className="w-full px-3 py-2 border rounded-lg"
              value={filters.minPrice}
              onChange={(e) => setFilters({...filters, minPrice: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Preço Máximo</label>
            <input
              type="number"
              placeholder="Sem limite"
              className="w-full px-3 py-2 border rounded-lg"
              value={filters.maxPrice}
              onChange={(e) => setFilters({...filters, maxPrice: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Condição</label>
            <select
              className="w-full px-3 py-2 border rounded-lg"
              value={filters.condition}
              onChange={(e) => setFilters({...filters, condition: e.target.value})}
            >
              <option value="all">Todas</option>
              <option value="new">Novo</option>
              <option value="semi-new">Semi-novo</option>
              <option value="used">Usado</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Ordenar por</label>
            <select
              className="w-full px-3 py-2 border rounded-lg"
              value={filters.sortBy}
              onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
            >
              <option value="recent">Mais recentes</option>
              <option value="price-asc">Menor preço</option>
              <option value="price-desc">Maior preço</option>
              <option value="popular">Mais populares</option>
            </select>
          </div>
        </div>
      </div>
    );
  };

  // Product Comparison
  const ComparisonView = () => {
    const comparedProducts = products.filter(p => comparisonList.includes(p.id));

    if (comparedProducts.length === 0) {
      return (
        <div className="text-center py-12">
          <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Adicione produtos para comparar</p>
        </div>
      );
    }

    return (
      <div className="bg-white rounded-xl shadow-lg p-6 overflow-x-auto">
        <h3 className="font-bold text-xl mb-6">Comparação de Produtos</h3>
        <table className="w-full">
          <thead>
            <tr>
              <th className="text-left p-2">Característica</th>
              {comparedProducts.map(product => (
                <th key={product.id} className="p-2">
                  <img src={product.images[0]} alt="" className="w-24 h-24 object-cover rounded-lg mx-auto mb-2" />
                  <p className="text-sm font-medium">{product.title}</p>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-t">
              <td className="p-2 font-medium">Preço</td>
              {comparedProducts.map(product => (
                <td key={product.id} className="p-2 text-center font-bold text-blue-600">
                  {convertPrice(product.price)}
                </td>
              ))}
            </tr>
            <tr className="border-t bg-gray-50">
              <td className="p-2 font-medium">Condição</td>
              {comparedProducts.map(product => (
                <td key={product.id} className="p-2 text-center">{product.condition}</td>
              ))}
            </tr>
            <tr className="border-t">
              <td className="p-2 font-medium">Avaliação</td>
              {comparedProducts.map(product => (
                <td key={product.id} className="p-2 text-center">
                  ⭐ {product.rating} ({product.reviews})
                </td>
              ))}
            </tr>
            <tr className="border-t bg-gray-50">
              <td className="p-2 font-medium">Localização</td>
              {comparedProducts.map(product => (
                <td key={product.id} className="p-2 text-center">{product.location}</td>
              ))}
            </tr>
            <tr className="border-t">
              <td className="p-2 font-medium">Entrega</td>
              {comparedProducts.map(product => (
                <td key={product.id} className="p-2 text-center">
                  {product.delivery ? '✅ Sim' : '❌ Não'}
                </td>
              ))}
            </tr>
            <tr className="border-t bg-gray-50">
              <td className="p-2 font-medium">Negociável</td>
              {comparedProducts.map(product => (
                <td key={product.id} className="p-2 text-center">
                  {product.negotiable ? '✅ Sim' : '❌ Não'}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    );
  };

  // Chat System
  const ChatView = () => {
    const [messageText, setMessageText] = useState('');

    const sendMessage = () => {
      if (messageText.trim() && activeChat) {
        const updatedChats = chats.map(chat => {
          if (chat.id === activeChat.id) {
            return {
              ...chat,
              messages: [...chat.messages, { from: 'me', text: messageText, time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) }],
              lastMessage: messageText,
              time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
            };
          }
          return chat;
        });
        setChats(updatedChats);
        setMessageText('');
      }
    };

    return (
      <div className="max-w-6xl mx-auto p-4">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden" style={{height: '600px'}}>
          <div className="flex h-full">
            {/* Chat List */}
            <div className="w-1/3 border-r">
              <div className="p-4 border-b bg-gradient-to-r from-blue-500 to-purple-600">
                <h3 className="font-bold text-white">Mensagens</h3>
              </div>
              <div className="overflow-y-auto" style={{height: 'calc(100% - 60px)'}}>
                {chats.map(chat => (
                  <div
                    key={chat.id}
                    onClick={() => setActiveChat(chat)}
                    className={`p-4 border-b cursor-pointer hover:bg-gray-50 transition ${
                      activeChat?.id === chat.id ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold">{chat.otherUser}</span>
                      <span className="text-xs text-gray-500">{chat.time}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-600 truncate">{chat.lastMessage}</p>
                      {chat.unread > 0 && (
                        <span className="bg-blue-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                          {chat.unread}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 flex flex-col">
              {activeChat ? (
                <>
                  <div className="p-4 border-b bg-gray-50 flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold">{activeChat.otherUser}</h4>
                      <p className="text-sm text-gray-600">
                        Produto: {products.find(p => p.id === activeChat.productId)?.title}
                      </p>
                    </div>
                    <button className="text-green-600 hover:text-green-700">
                      <Phone className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
                    {activeChat.messages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`mb-3 flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-xs px-4 py-2 rounded-2xl ${
                            msg.from === 'me'
                              ? 'bg-blue-500 text-white rounded-br-none'
                              : 'bg-white text-gray-800 rounded-bl-none shadow'
                          }`}
                        >
                          <p>{msg.text}</p>
                          <span className={`text-xs ${msg.from === 'me' ? 'text-blue-100' : 'text-gray-500'}`}>
                            {msg.time}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 border-t bg-white">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Digite sua mensagem..."
                        className="flex-1 px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                        value={messageText}
                        onChange={(e) => setMessageText(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      />
                      <button
                        onClick={sendMessage}
                        className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600 transition"
                      >
                        <Send className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center text-gray-400">
                  <div className="text-center">
                    <MessageCircle className="w-16 h-16 mx-auto mb-4" />
                    <p>Selecione uma conversa</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Notifications
  const NotificationsView = () => {
    const markAsRead = (id) => {
      setNotifications(notifications.map(n => 
        n.id === id ? {...n, read: true} : n
      ));
    };

    return (
      <div className="max-w-2xl mx-auto p-4">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Bell className="w-6 h-6" />
            Notificações
          </h2>
          <div className="space-y-3">
            {notifications.map(notif => (
              <div
                key={notif.id}
                onClick={() => markAsRead(notif.id)}
                className={`p-4 rounded-lg border cursor-pointer transition ${
                  notif.read ? 'bg-white' : 'bg-blue-50 border-blue-200'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className={`${notif.read ? 'text-gray-700' : 'font-semibold text-gray-900'}`}>
                      {notif.message}
                    </p>
                    <span className="text-sm text-gray-500">{notif.time}</span>
                  </div>
                  {!notif.read && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Enhanced Add Product
  const AddProductView = () => {
    const [newProduct, setNewProduct] = useState({
      title: '',
      price: '',
      category: 'Eletrônicos',
      location: '',
      description: '',
      images: [],
      whatsapp: currentUser?.phone || '',
      condition: 'Novo',
      paymentMethods: [],
      delivery: false,
      negotiable: false
    });

    const handleImageUpload = (e) => {
      const files = Array.from(e.target.files);
      files.forEach(file => {
        const reader = new FileReader();
        reader.onload = (event) => {
          setNewProduct(prev => ({
            ...prev,
            images: [...prev.images, event.target.result]
          }));
        };
        reader.readAsDataURL(file);
      });
    };

    const removeImage = (index) => {
      setNewProduct(prev => ({
        ...prev,
        images: prev.images.filter((_, i) => i !== index)
      }));
    };

    const togglePaymentMethod = (method) => {
      if (newProduct.paymentMethods.includes(method)) {
        setNewProduct({
          ...newProduct,
          paymentMethods: newProduct.paymentMethods.filter(m => m !== method)
        });
      } else {
        setNewProduct({
          ...newProduct,
          paymentMethods: [...newProduct.paymentMethods, method]
        });
      }
    };

    const handleSubmit = (e) => {
      e.preventDefault();
      const product = {
        ...newProduct,
        id: Date.now(),
        price: parseFloat(newProduct.price),
        seller: currentUser.name,
        sellerId: currentUser.id,
        rating: 0,
        reviews: 0,
        views: 0,
        verified: currentUser.verified,
        boosted: false,
        createdAt: new Date(),
        coordinates: { lat: -25.9655, lng: 32.5832 }
      };
      setProducts([product, ...products]);
      setView('home');
      setNotifications([
        { id: Date.now(), type: 'sale', message: 'Seu anúncio foi publicado com sucesso!', time: 'agora', read: false },
        ...notifications
      ]);
    };

    return (
      <div className="max-w-3xl mx-auto p-4 pb-24">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6">Criar Anúncio</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Image Upload */}
            <div>
              <label className="block text-sm font-medium mb-2">Fotos do Produto (até 10)</label>
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-blue-500 transition">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer flex flex-col items-center">
                  <Upload className="w-12 h-12 text-gray-400 mb-2" />
                  <span className="text-sm text-gray-600">Clique para adicionar fotos</span>
                  <span className="text-xs text-gray-400 mt-1">PNG, JPG até 5MB</span>
                </label>
                {newProduct.images.length > 0 && (
                  <div className="grid grid-cols-4 gap-3 mt-4">
                    {newProduct.images.map((img, idx) => (
                      <div key={idx} className="relative group">
                        <img src={img} alt="" className="w-full h-24 object-cover rounded-lg" />
                        <button
                          type="button"
                          onClick={() => removeImage(idx)}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        {idx === 0 && (
                          <span className="absolute bottom-1 left-1 bg-blue-500 text-white text-xs px-2 py-0.5 rounded">
                            Principal
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Basic Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Título do Produto *</label>
                <input
                  type="text"
                  placeholder="Ex: iPhone 13 Pro Max 256GB"
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={newProduct.title}
                  onChange={(e) => setNewProduct({...newProduct, title: e.target.value})}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Preço (MZN) *</label>
                <input
                  type="number"
                  placeholder="0.00"
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Categoria *</label>
                <select
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={newProduct.category}
                  onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
                >
                  {categories.filter(c => c !== 'Todos').map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Condição *</label>
                <select
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={newProduct.condition}
                  onChange={(e) => setNewProduct({...newProduct, condition: e.target.value})}
                >
                  <option value="Novo">Novo</option>
                  <option value="Semi-novo">Semi-novo</option>
                  <option value="Usado - Excelente">Usado - Excelente</option>
                  <option value="Usado - Bom">Usado - Bom</option>
                  <option value="Usado - Regular">Usado - Regular</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Localização *</label>
                <input
                  type="text"
                  placeholder="Ex: Maputo, Matola..."
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={newProduct.location}
                  onChange={(e) => setNewProduct({...newProduct, location: e.target.value})}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">WhatsApp *</label>
                <input
                  type="tel"
                  placeholder="+258 XX XXX XXXX"
                  className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={newProduct.whatsapp}
                  onChange={(e) => setNewProduct({...newProduct, whatsapp: e.target.value})}
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium mb-2">Descrição Detalhada *</label>
              <textarea
                placeholder="Descreva seu produto em detalhes..."
                className="w-full px-4 py-3 border rounded-lg h-32 focus:ring-2 focus:ring-blue-500"
                value={newProduct.description}
                onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                required
              />
            </div>

            {/* Payment Methods */}
            <div>
              <label className="block text-sm font-medium mb-2">Métodos de Pagamento Aceitos</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {paymentMethods.map(method => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => togglePaymentMethod(method)}
                    className={`px-4 py-2 rounded-lg border-2 transition ${
                      newProduct.paymentMethods.includes(method)
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 inline mr-2" />
                    {method}
                  </button>
                ))}
              </div>
            </div>

            {/* Options */}
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-5 h-5 text-blue-600 rounded"
                  checked={newProduct.delivery}
                  onChange={(e) => setNewProduct({...newProduct, delivery: e.target.checked})}
                />
                <div>
                  <span className="font-medium">Ofereço entrega</span>
                  <p className="text-sm text-gray-600">Você pode entregar o produto</p>
                </div>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-5 h-5 text-blue-600 rounded"
                  checked={newProduct.negotiable}
                  onChange={(e) => setNewProduct({...newProduct, negotiable: e.target.checked})}
                />
                <div>
                  <span className="font-medium">Preço negociável</span>
                  <p className="text-sm text-gray-600">Aberto a propostas</p>
                </div>
              </label>
            </div>

            {/* Submit */}
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition"
              >
                Publicar Anúncio Grátis
              </button>
              <button
                type="button"
                className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-lg font-semibold hover:shadow-lg transition flex items-center gap-2"
                title="Destaque seu anúncio"
              >
                <Zap className="w-5 h-5" />
                Impulsionar
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  // Main Home View with all features
  const HomeView = () => {
    const filteredProducts = products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           product.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'Todos' || product.category === selectedCategory;
      
      let matchesFilters = true;
      if (filters.minPrice) matchesFilters = matchesFilters && product.price >= parseFloat(filters.minPrice);
      if (filters.maxPrice) matchesFilters = matchesFilters && product.price <= parseFloat(filters.maxPrice);
      if (filters.condition !== 'all') matchesFilters = matchesFilters && product.condition.toLowerCase().includes(filters.condition);
      if (filters.location) matchesFilters = matchesFilters && product.location.toLowerCase().includes(filters.location.toLowerCase());
      
      return matchesSearch && matchesCategory && matchesFilters;
    });

    // Sort products
    const sortedProducts = [...filteredProducts].sort((a, b) => {
      switch(filters.sortBy) {
        case 'price-asc': return a.price - b.price;
        case 'price-desc': return b.price - a.price;
        case 'popular': return b.views - a.views;
        case 'recent':
        default: return new Date(b.createdAt) - new Date(a.createdAt);
      }
    });

    // Separate boosted products
    const boosted = sortedProducts.filter(p => p.boosted);
    const regular = sortedProducts.filter(p => !p.boosted);
    const displayProducts = [...boosted, ...regular];

    const unreadNotifications = notifications.filter(n => !n.read).length;
    const unreadMessages = chats.reduce((sum, chat) => sum + chat.unread, 0);

    return (
      <div className="pb-20">
        {/* Enhanced Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                  <Package className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold">MarketGo</h1>
                  <p className="text-xs text-blue-100">Marketplace Premium</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="px-3 py-2 bg-white bg-opacity-20 backdrop-blur rounded-lg text-sm font-medium border border-white border-opacity-30"
                >
                  {Object.entries(currencies).map(([code, info]) => (
                    <option key={code} value={code} className="text-gray-800">
                      {info.symbol} {code}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => setView('notifications')}
                  className="relative p-2 bg-white bg-opacity-20 backdrop-blur rounded-lg hover:bg-opacity-30 transition"
                >
                  <Bell className="w-5 h-5" />
                  {unreadNotifications > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {unreadNotifications}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setView('chat')}
                  className="relative p-2 bg-white bg-opacity-20 backdrop-blur rounded-lg hover:bg-opacity-30 transition"
                >
                  <MessageCircle className="w-5 h-5" />
                  {unreadMessages > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {unreadMessages}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => setView('profile')}
                  className="flex items-center gap-2 px-4 py-2 bg-white bg-opacity-20 backdrop-blur rounded-lg hover:bg-opacity-30 transition"
                >
                  <User className="w-5 h-5" />
                  <span className="hidden sm:inline font-medium">{currentUser?.name}</span>
                  {currentUser?.verified && (
                    <Shield className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar produtos, categorias ou vendedores..."
                className="w-full pl-12 pr-4 py-3 bg-white rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="bg-white border-b shadow-sm overflow-x-auto sticky top-[116px] z-10">
          <div className="max-w-7xl mx-auto px-4 py-3">
            <div className="flex gap-2 items-center">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full whitespace-nowrap transition-all font-medium ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Filter and View Mode Controls */}
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-white border-2 border-gray-200 rounded-lg hover:border-blue-500 transition"
              >
                <Filter className="w-5 h-5" />
                <span className="font-medium">Filtros</span>
              </button>

              {comparisonList.length > 0 && (
                <button
                  onClick={() => setView('comparison')}
                  className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition"
                >
                  <BarChart3 className="w-5 h-5" />
                  <span className="font-medium">Comparar ({comparisonList.length})</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-blue-500 text-white' : 'bg-gray-100'}`}
              >
                <Package className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`p-2 rounded-lg ${viewMode === 'map' ? 'bg-blue-500 text-white' : 'bg-gray-100'}`}
              >
                <Map className="w-5 h-5" />
              </button>
            </div>
          </div>

          {showFilters && <FilterPanel />}
        </div>

        {/* Products Display */}
        <div className="max-w-7xl mx-auto px-4 pb-6">
          {boosted.length > 0 && (
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-yellow-500" />
                <h3 className="text-lg font-bold">Anúncios em Destaque</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {boosted.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          )}

          {regular.length > 0 && (
            <div>
              <h3 className="text-lg font-bold mb-4">Todos os Produtos ({regular.length})</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {regular.map(product => (
                  <ProductCard key={product.id} product={product} showBoostBadge={false} />
                ))}
              </div>
            </div>
          )}
          
          {displayProducts.length === 0 && (
            <div className="text-center py-16">
              <Package className="w-20 h-20 text-gray-300 mx-auto mb-4" />
              <p className="text-xl text-gray-500 mb-2">Nenhum produto encontrado</p>
              <p className="text-gray-400">Tente ajustar os filtros ou busca</p>
            </div>
          )}
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-2xl z-30">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-around py-2">
              <button
                onClick={() => setView('home')}
                className="flex flex-col items-center gap-1 py-2 px-4 text-blue-600"
              >
                <Home className="w-6 h-6" />
                <span className="text-xs font-medium">Início</span>
              </button>
              
              <button
                onClick={() => setView('add')}
                className="flex flex-col items-center gap-1 py-2 px-4 text-gray-600 hover:text-blue-600 transition relative -top-4"
              >
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-full p-4 shadow-xl">
                  <Plus className="w-8 h-8 text-white" />
                </div>
                <span className="text-xs font-medium mt-1">Anunciar</span>
              </button>

              <button
                onClick={() => setView('chat')}
                className="flex flex-col items-center gap-1 py-2 px-4 text-gray-600 hover:text-blue-600 transition relative"
              >
                <MessageCircle className="w-6 h-6" />
                <span className="text-xs font-medium">Chat</span>
                {unreadMessages > 0 && (
                  <span className="absolute top-1 right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    {unreadMessages}
                  </span>
                )}
              </button>
              
              <button
                onClick={() => setView('favorites')}
                className="flex flex-col items-center gap-1 py-2 px-4 text-gray-600 hover:text-blue-600 transition"
              >
                <Heart className="w-6 h-6" />
                <span className="text-xs font-medium">Favoritos</span>
                {favorites.length > 0 && (
                  <span className="absolute top-1 right-2 bg-blue-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    {favorites.length}
                  </span>
                )}
              </button>
              
              <button
                onClick={() => setView('profile')}
                className="flex flex-col items-center gap-1 py-2 px-4 text-gray-600 hover:text-blue-600 transition"
              >
                <User className="w-6 h-6" />
                <span className="text-xs font-medium">Perfil</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Enhanced Profile View
  const ProfileView = () => {
    const myProducts = products.filter(p => p.sellerId === currentUser?.id);
    const totalViews = myProducts.reduce((sum, p) => sum + p.views, 0);
    const totalRevenue = myProducts.reduce((sum, p) => sum + p.price, 0);
    
    return (
      <div className="max-w-5xl mx-auto p-4 pb-24">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl shadow-xl p-8 mb-6 text-white">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center ring-4 ring-white ring-opacity-50">
                <User className="w-12 h-12 text-blue-600" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h2 className="text-3xl font-bold">{currentUser?.name}</h2>
                  {currentUser?.verified && (
                    <div className="bg-white bg-opacity-20 backdrop-blur rounded-full px-3 py-1 flex items-center gap-1">
                      <Shield className="w-4 h-4" />
                      <span className="text-sm font-medium">Verificado</span>
                    </div>
                  )}
                </div>
                <p className="text-blue-100">{currentUser?.email}</p>
                <p className="text-blue-100">{currentUser?.phone}</p>
                <div className="flex items-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(currentUser?.rating || 0) ? 'fill-yellow-300 text-yellow-300' : 'text-white text-opacity-30'
                      }`}
                    />
                  ))}
                  <span className="text-sm ml-2">({currentUser?.totalSales} vendas)</span>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => {
                setCurrentUser(null);
                setView('login');
              }}
              className="flex items-center gap-2 px-6 py-3 bg-white bg-opacity-20 backdrop-blur text-white rounded-xl hover:bg-opacity-30 transition"
            >
              <LogOut className="w-5 h-5" />
              Sair
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <Package className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <p className="text-3xl font-bold text-blue-600">{myProducts.length}</p>
            <p className="text-sm text-gray-600">Anúncios Ativos</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <Heart className="w-8 h-8 text-red-500 mx-auto mb-2" />
            <p className="text-3xl font-bold text-red-500">{favorites.length}</p>
            <p className="text-sm text-gray-600">Favoritos</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <Eye className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-3xl font-bold text-green-600">{totalViews}</p>
            <p className="text-sm text-gray-600">Visualizações</p>
          </div>
          
          <div className="bg-white p-6 rounded-xl shadow-lg text-center">
            <Award className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <p className="text-3xl font-bold text-purple-600">{currentUser?.rating || 4.8}</p>
            <p className="text-sm text-gray-600">Avaliação</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <h3 className="text-xl font-bold mb-4">Ações Rápidas</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <button
              onClick={() => setView('add')}
              className="flex items-center gap-2 px-4 py-3 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">Novo Anúncio</span>
            </button>
            
            <button
              onClick={() => setView('chat')}
              className="flex items-center gap-2 px-4 py-3 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition"
            >
              <MessageCircle className="w-5 h-5" />
              <span className="font-medium">Mensagens</span>
            </button>
            
            <button
              onClick={() => setView('favorites')}
              className="flex items-center gap-2 px-4 py-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition"
            >
              <Heart className="w-5 h-5" />
              <span className="font-medium">Favoritos</span>
            </button>
            
            <button className="flex items-center gap-2 px-4 py-3 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition">
              <Settings className="w-5 h-5" />
              <span className="font-medium">Configurações</span>
            </button>
          </div>
        </div>

        {/* My Products */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Meus Anúncios</h3>
            <button
              onClick={() => setView('add')}
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              + Adicionar Novo
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {myProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          {myProducts.length === 0 && (
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500 mb-4">Você ainda não tem anúncios</p>
              <button
                onClick={() => setView('add')}
                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition"
              >
                Criar Primeiro Anúncio
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Favorites View
  const FavoritesView = () => {
    const favoriteProducts = products.filter(p => favorites.includes(p.id));
    
    return (
      <div className="max-w-7xl mx-auto p-4 pb-24">
        <div className="mb-6">
          <h2 className="text-3xl font-bold mb-2">Meus Favoritos</h2>
          <p className="text-gray-600">{favoriteProducts.length} produtos salvos</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {favoriteProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        {favoriteProducts.length === 0 && (
          <div className="text-center py-16 bg-white rounded-xl shadow-lg">
            <Heart className="w-20 h-20 text-gray-300 mx-auto mb-4" />
            <p className="text-xl text-gray-500 mb-2">Nenhum favorito ainda</p>
            <p className="text-gray-400 mb-6">Explore produtos e salve seus favoritos</p>
            <button
              onClick={() => setView('home')}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition"
            >
              Explorar Produtos
            </button>
          </div>
        )}
      </div>
    );
  };

  // Main render
  if (!currentUser) {
    return <LoginView />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {view === 'home' && <HomeView />}
      {view === 'add' && <AddProductView />}
      {view === 'profile' && <ProfileView />}
      {view === 'favorites' && <FavoritesView />}
      {view === 'chat' && <ChatView />}
      {view === 'notifications' && <NotificationsView />}
      {view === 'comparison' && (
        <div className="max-w-7xl mx-auto p-4 pb-24">
          <ComparisonView />
          <button
            onClick={() => setView('home')}
            className="mt-6 w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600"
          >
            Voltar ao Início
          </button>
        </div>
      )}
    </div>
  );
};

export default MarketGo;
