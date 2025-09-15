import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Modal,
  Animated,
  Image,
  ImageBackground,
  FlatList,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

export default function TabIndexScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [customizationModalVisible, setCustomizationModalVisible] = useState(false);
  const [paymentModalVisible, setPaymentModalVisible] = useState(false);
  const [addressModalVisible, setAddressModalVisible] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('medium');
  const [selectedMilk, setSelectedMilk] = useState('regular');
  const [withCream, setWithCream] = useState(false);
  const [withCaffeine, setWithCaffeine] = useState(true);
  const [isFavorite, setIsFavorite] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [selectedDelivery, setSelectedDelivery] = useState('default');
  const [coffeeOptions, setCoffeeOptions] = useState({
    milk: false,
    hot: true,
    extraShot: false
  });
  const [cart, setCart] = useState([]);
  const [promoCode, setPromoCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const [address, setAddress] = useState('123 Main St, City, Country');
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(height)).current;
  const customizationSlideAnim = useRef(new Animated.Value(height)).current;
  const paymentSlideAnim = useRef(new Animated.Value(height)).current;
  const addressSlideAnim = useRef(new Animated.Value(height)).current;

  const [selectedTab, setSelectedTab] = useState('pickup');
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState('08:00 AM');
  const [selectedStore, setSelectedStore] = useState(null);
  const [addressInput, setAddressInput] = useState('123 Main St, City, Country');

  const [showConfirmation, setShowConfirmation] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  // Datos de productos para el carrusel
  const carouselItems = [
    { 
      id: 1, 
      name: 'Caramel Macchiato', 
      price: 4.00, 
      image: require('@/assets/images/cafe.png'),
      description: 'Sweet caramel with espresso and milk'
    },
    { 
      id: 2, 
      name: 'Coffee Mocha', 
      price: 3.00, 
      image: require('@/assets/images/cafe.png'),
      description: 'Chocolate and espresso delight'
    },
    { 
      id: 3, 
      name: 'Latte Macchiato', 
      price: 3.00, 
      image: require('@/assets/images/cafe.png'),
      description: 'Layered espresso and steamed milk'
    },
  ];

  // Datos para la lista de productos
  const productList = [
    { 
      id: 1, 
      name: 'Caramel Macchiato', 
      price: 4.00, 
      image: require('@/assets/images/cafe.png'),
      description: 'Sweet caramel with espresso and milk' 
    },
    { 
      id: 2, 
      name: 'Coffee Mocha', 
      price: 3.00, 
      image: require('@/assets/images/cafe.png'),
      description: 'Chocolate and espresso delight' 
    },
  ];

  // Opciones de leche
  const milkOptions = [
    { id: 'regular', name: 'Regular Milk' },
    { id: 'skim', name: 'Skim Milk' },
    { id: 'oat', name: 'Oat Milk' },
    { id: 'almond', name: 'Almond Milk' },
    { id: 'soy', name: 'Soy Milk' },
    { id: 'none', name: 'No Milk' },
  ];

  // Métodos de pago
  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: 'card-outline', selected: true },
    { id: 'paypal', name: 'PayPal', icon: 'logo-paypal', selected: false },
    { id: 'google', name: 'Google Pay', icon: 'logo-google', selected: false },
    { id: 'apple', name: 'Apple Pay', icon: 'logo-apple', selected: false },
  ];

  // Métodos de entrega
  const deliveryMethods = [
    { 
      id: 'default', 
      name: 'Default', 
      description: 'Schedule just up',
      price: '$5',
      time: '30-40 min',
      selected: true 
    },
    { 
      id: 'express', 
      name: 'Express Delivery', 
      description: 'Fast delivery',
      price: '$7',
      time: '15-20 min',
      selected: false 
    },
    { 
      id: 'scheduled', 
      name: 'Scheduled Delivery', 
      description: 'Choose your time',
      price: '$5',
      time: 'Select time',
      selected: false 
    },
  ];

  // Fechas disponibles
  const availableDates = [
    { id: 1, date: 'November 2023', day: '15', available: true },
    { id: 2, date: 'January 2023', day: '20', available: true },
    { id: 3, date: 'May 2023', day: '10', available: true },
    { id: 4, date: 'October 2023', day: '25', available: true },
    { id: 5, date: 'February 2023', day: '5', available: true },
  ];

  // Datos de ejemplo para tiendas
  const stores = [
    { id: 1, name: 'Cavesh Cafe Downtown', location: 'Av. Principal #123, Zona Centro', distance: '0.8 km' },
    { id: 2, name: 'Cavesh Cafe North', location: 'Calle Norte #456, Zona Norte', distance: '1.5 km' },
    { id: 3, name: 'Cavesh Cafe South', location: 'Av. Sur #789, Zona Sur', distance: '2.2 km' },
  ];

  // Horarios disponibles
  const timeSlots = ['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'];

  const selectStore = (storeId) => {
    setSelectedStore(storeId);
  };
  
  const selectDate = (date) => {
    setSelectedDate(date);
  };
  
  const saveAddress = () => {
    setAddress(addressInput);
    closeAddressModal();
    alert('Dirección actualizada correctamente');
  };

  const openModal = (product) => {
    setSelectedProduct(product);
    setModalVisible(true);
    // Animación de entrada
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      })
    ]).start();
  };

  const closeModal = () => {
    // Animación de salida
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: height,
        duration: 400,
        useNativeDriver: true,
      })
    ]).start(() => {
      setModalVisible(false);
      setSelectedProduct(null);
    });
  };

  const openCustomizationModal = () => {
    setModalVisible(false);
    setCustomizationModalVisible(true);
    Animated.timing(customizationSlideAnim, {
      toValue: 0,
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

  const closeCustomizationModal = () => {
    Animated.timing(customizationSlideAnim, {
      toValue: height,
      duration: 400,
      useNativeDriver: true,
    }).start(() => {
      setModalVisible(true);
      setCustomizationModalVisible(false);
    });
  };

  const openPaymentModal = () => {
    setPaymentModalVisible(true);
    Animated.timing(paymentSlideAnim, {
      toValue: 0,
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

  const closePaymentModal = () => {
    Animated.timing(paymentSlideAnim, {
      toValue: height,
      duration: 400,
      useNativeDriver: true,
    }).start(() => {
      setPaymentModalVisible(false);
    });
  };

  const openAddressModal = () => {
    setAddressModalVisible(true);
    Animated.timing(addressSlideAnim, {
      toValue: 0,
      duration: 400,
      useNativeDriver: true,
    }).start();
  };

  const closeAddressModal = () => {
    Animated.timing(addressSlideAnim, {
      toValue: height,
      duration: 400,
      useNativeDriver: true,
    }).start(() => {
      setAddressModalVisible(false);
    });
  };

  const saveCustomization = () => {
    closeCustomizationModal();
  };

  const toggleOption = (option) => {
    setCoffeeOptions(prev => ({
      ...prev,
      [option]: !prev[option]
    }));
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
  };

  const handleAddToCart = (product, quantity = 1) => {
    const existingItemIndex = cart.findIndex(item => item.id === product.id);
    
    if (existingItemIndex >= 0) {
      // Si el producto ya está en el carrito, actualizar la cantidad
      const updatedCart = [...cart];
      updatedCart[existingItemIndex].quantity += quantity;
      setCart(updatedCart);
    } else {
      // Si es un producto nuevo, agregarlo al carrito
      setCart([...cart, {
        ...product,
        quantity: quantity,
        size: selectedSize,
        milk: selectedMilk,
        options: coffeeOptions
      }]);
    }
    
    closeModal();
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      // Eliminar el producto si la cantidad es 0
      setCart(cart.filter(item => item.id !== id));
      return;
    }
    
    const updatedCart = cart.map(item => 
      item.id === id ? { ...item, quantity: newQuantity } : item
    );
    setCart(updatedCart);
  };

  const applyPromoCode = () => {
    // Lógica simple para aplicar descuento
    if (promoCode.toLowerCase() === 'descuento10') {
      setDiscount(0.1); // 10% de descuento
      alert('¡Código promocional aplicado! 10% de descuento.');
    } else if (promoCode.toLowerCase() === 'descuento5') {
      setDiscount(0.05); // 5% de descuento
      alert('¡Código promocional aplicado! 5% de descuento.');
    } else {
      setDiscount(0);
      alert('Código promocional no válido.');
    }
  };

  const calculateTotal = () => {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const discountAmount = subtotal * discount;
    return {
      subtotal: subtotal.toFixed(2),
      discount: discountAmount.toFixed(2),
      total: (subtotal - discountAmount).toFixed(2)
    };
  };

  const checkout = () => {
    if (cart.length === 0) {
      alert('Tu carrito está vacío');
      return;
    }
    
    openPaymentModal();
  };

  const processPayment = () => {
    const total = calculateTotal();
    
    // Guardar detalles del pedido para mostrar en la pantalla de confirmación
    const orderInfo = {
      total: total.total,
      paymentMethod: selectedPayment,
      deliveryMethod: selectedDelivery,
      orderNumber: Math.floor(100000 + Math.random() * 900000), // Número de orden aleatorio
      items: cart,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString()
    };
    
    setOrderDetails(orderInfo);
    setShowConfirmation(true);
    
    // Limpiar carrito y cerrar modales
    setCart([]);
    setDiscount(0);
    setPromoCode('');
    closePaymentModal();
  };

  const renderCarouselItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.carouselItem}
      onPress={() => openModal(item)}
    >
      <Image source={item.image} style={styles.carouselImage} resizeMode="cover" />
      <View style={styles.carouselContent}>
        <Text style={styles.carouselProductName}>{item.name}</Text>
        <View style={styles.carouselFooter}>
          <Text style={styles.carouselPrice}>£{item.price.toFixed(2)}</Text>
          <TouchableOpacity 
            style={styles.carouselAddButton}
            onPress={() => openModal(item)}
          >
            <Ionicons name="add" size={24} color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderProductItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.productItem}
      onPress={() => openModal(item)}
    >
      <Image source={item.image} style={styles.productItemImage} />
      <View style={styles.productItemInfo}>
        <Text style={styles.productItemName}>{item.name}</Text>
        <Text style={styles.productItemDescription}>{item.description}</Text>
        <Text style={styles.productItemPrice}>£{item.price.toFixed(2)}</Text>
      </View>
      <View style={styles.quantitySelector}>
        <TouchableOpacity 
          style={styles.quantityButton}
          onPress={() => handleAddToCart(item, -1)}
        >
          <Ionicons name="remove" size={20} color="white" />
        </TouchableOpacity>
        <Text style={styles.quantityText}>
          {cart.find(cartItem => cartItem.id === item.id)?.quantity || 0}
        </Text>
        <TouchableOpacity 
          style={styles.quantityButton}
          onPress={() => handleAddToCart(item, 1)}
        >
          <Ionicons name="add" size={20} color="white" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderMilkOption = ({ item }) => (
    <TouchableOpacity
      style={styles.optionItem}
      onPress={() => setSelectedMilk(item.id)}
    >
      <View style={styles.radioContainer}>
        <View style={[
          styles.radioCircle,
          selectedMilk === item.id && styles.radioCircleSelected
        ]}>
          {selectedMilk === item.id && <View style={styles.radioInnerCircle} />}
        </View>
      </View>
      <Text style={styles.optionText}>{item.name}</Text>
    </TouchableOpacity>
  );

  
  const renderPaymentMethod = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.paymentMethod,
        selectedPayment === item.id && styles.paymentMethodSelected
      ]}
      onPress={() => setSelectedPayment(item.id)}
    >
      <View style={styles.paymentMethodHeader}>
        <Ionicons 
          name={item.icon} 
          size={24} 
          color={selectedPayment === item.id ? "#ff7f00" : "#666"} 
        />
        <Text style={[
          styles.paymentMethodName,
          selectedPayment === item.id && styles.paymentMethodNameSelected
        ]}>
          {item.name}
        </Text>
      </View>
      {selectedPayment === item.id && (
        <View style={styles.paymentDetails}>
          {item.id === 'card' && (
            <>
              <View style={styles.cardInputRow}>
                <TextInput
                  style={styles.cardInput}
                  placeholder="Card Number"
                  placeholderTextColor="#999"
                />
              </View>
              <View style={styles.cardInputRow}>
                <TextInput
                  style={[styles.cardInput, styles.cardInputHalf]}
                  placeholder="MM/YY"
                  placeholderTextColor="#999"
                />
                <TextInput
                  style={[styles.cardInput, styles.cardInputHalf]}
                  placeholder="CVV"
                  placeholderTextColor="#999"
                  secureTextEntry
                />
              </View>
            </>
          )}
        </View>
      )}
    </TouchableOpacity>
  );

  const renderDeliveryMethod = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.deliveryMethod,
        selectedDelivery === item.id && styles.deliveryMethodSelected
      ]}
      onPress={() => setSelectedDelivery(item.id)}
    >
      <View style={styles.deliveryMethodHeader}>
        <View style={styles.deliveryRadio}>
          <View style={[
            styles.deliveryRadioCircle,
            selectedDelivery === item.id && styles.deliveryRadioCircleSelected
          ]}>
            {selectedDelivery === item.id && <View style={styles.deliveryRadioInnerCircle} />}
          </View>
        </View>
        <View style={styles.deliveryMethodInfo}>
          <Text style={[
            styles.deliveryMethodName,
            selectedDelivery === item.id && styles.deliveryMethodNameSelected
          ]}>
            {item.name}
          </Text>
          <Text style={styles.deliveryMethodDescription}>{item.description}</Text>
        </View>
        <Text style={styles.deliveryPrice}>{item.price}</Text>
      </View>
      <Text style={styles.deliveryTime}>{item.time}</Text>
      
      {/* Mostrar opciones adicionales para entrega a domicilio */}
      {selectedDelivery === 'default' && item.id === 'default' && (
        <TouchableOpacity 
          style={styles.changeAddressButton}
          onPress={openAddressModal}
        >
          <Text style={styles.changeAddressText}>Cambiar dirección de entrega</Text>
        </TouchableOpacity>
      )}
    </TouchableOpacity>
  );

  const renderStoreItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.storeCard,
        selectedStore === item.id && styles.storeCardSelected
      ]}
      onPress={() => selectStore(item.id)}
    >
      <Image
        source={{ uri: 'https://via.placeholder.com/80x80.png?text=Cafe' }}
        style={styles.storeImage}
      />
      <View style={styles.storeInfo}>
        <Text style={styles.storeName}>{item.name}</Text>
        <Text style={styles.storeLocation}>{item.location}</Text>
        <Text style={styles.storeDistance}>{item.distance}</Text>
      </View>
      <View style={[
        styles.storeRadioCircle,
        selectedStore === item.id && styles.storeRadioCircleSelected
      ]}>
        {selectedStore === item.id && <View style={styles.storeRadioInnerCircle} />}
      </View>
    </TouchableOpacity>
  );

const OrderConfirmationModal = ({ visible, orderDetails, onClose }) => {
  if (!visible || !orderDetails) return null;

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.confirmationModalOverlay}>
        <View style={styles.confirmationModalContainer}>
          {/* Header */}
          <View style={styles.confirmationHeader}>
            <Ionicons name="checkmark-circle" size={32} color="#00A862" />
            <Text style={styles.confirmationTitle}>Thank you for the order!</Text>
          </View>

          {/* Order Details */}
          <View style={styles.orderDetailsSection}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Order number</Text>
              <Text style={styles.detailValue}>#{orderDetails.orderNumber}</Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Package time</Text>
              <Text style={styles.detailValue}>{orderDetails.pickupTime}</Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Package location</Text>
              <Text style={styles.detailValue} numberOfLines={2}>{orderDetails.location}</Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Creation code</Text>
              <Text style={styles.detailValue}>{orderDetails.creationCode}</Text>
            </View>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressSection}>
            <Text style={styles.progressTitle}>Expected arrival</Text>
            <View style={styles.progressBar}>
              <View style={styles.progressFill} />
            </View>
            <Text style={styles.progressTime}>24 minutes</Text>
          </View>

          {/* Status Timeline */}
          <View style={styles.statusTimeline}>
            <View style={styles.statusItem}>
              <View style={[styles.statusDot, styles.statusDotActive]} />
              <Text style={styles.statusText}>Order received</Text>
            </View>
            
            <View style={styles.statusItem}>
              <View style={[styles.statusDot, styles.statusDotActive]} />
              <Text style={styles.statusText}>Preparing</Text>
            </View>
            
            <View style={styles.statusItem}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>Ready for pickup</Text>
            </View>
          </View>

          {/* Buttons */}
          <View style={styles.confirmationButtons}>
            <TouchableOpacity style={styles.trackButton}>
              <Text style={styles.trackButtonText}>Track order</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.homeButton} onPress={onClose}>
              <Text style={styles.homeButtonText}>Back to Home</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

  const renderDateItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.dateItem,
        selectedDate === item.id && styles.dateItemSelected,
        item.available && styles.dateItemAvailable
      ]}
      onPress={() => selectDate(item.id)}
      disabled={!item.available}
    >
      <Text style={[
        styles.dateDay,
        selectedDate === item.id && styles.dateDaySelected
      ]}>
        {item.day}
      </Text>
      <Text style={[
        styles.dateMonth,
        selectedDate === item.id && styles.dateMonthSelected
      ]}>
        {item.date}
      </Text>
    </TouchableOpacity>
  );

  const renderCartItem = ({ item }) => (
    <View style={styles.cartItem}>
      <View style={styles.cartItemInfo}>
        <Text style={styles.cartItemName}>{item.name}</Text>
        <Text style={styles.cartItemDetails}>
          {item.size} • {item.milk} • £{item.price.toFixed(2)}
        </Text>
      </View>
      <View style={styles.cartItemControls}>
        <TouchableOpacity 
          style={styles.cartQuantityButton}
          onPress={() => updateQuantity(item.id, item.quantity - 1)}
        >
          <Ionicons name="remove" size={16} color="white" />
        </TouchableOpacity>
        <Text style={styles.cartQuantityText}>{item.quantity}</Text>
        <TouchableOpacity 
          style={styles.cartQuantityButton}
          onPress={() => updateQuantity(item.id, item.quantity + 1)}
        >
          <Ionicons name="add" size={16} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );

  const totals = calculateTotal();

  return (
    <View style={styles.container}>
      {showConfirmation ? (
        <OrderConfirmationModal 
          visible={showConfirmation}
          orderDetails={orderDetails}
          onClose={() => setShowConfirmation(false)}
        />
      ) : (
        <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header con imagen de fondo */}
        <ImageBackground 
          source={require('@/assets/images/si.jpeg')}
          style={styles.headerBackground}
          resizeMode="cover"
        >
          <View style={styles.headerOverlay}>
            <View style={styles.header}>
              <View>
                <Text style={styles.greeting}>My Cart</Text>
              </View>
            </View>
          </View>
        </ImageBackground>

        {/* Products List */}
        <View style={styles.productsSection}>
          <FlatList
            data={productList}
            renderItem={renderProductItem}
            keyExtractor={item => item.id.toString()}
            scrollEnabled={false}
          />
        </View>

        {/* Promo Code Section */}
        <View style={styles.promoSection}>
          <Text style={styles.promoCodeTitle}>Promo Code</Text>
          <View style={styles.promoInputContainer}>
            <TextInput
              style={styles.promoInput}
              placeholder="Enter promo code"
              value={promoCode}
              onChangeText={setPromoCode}
            />
            <TouchableOpacity 
              style={styles.applyButton}
              onPress={applyPromoCode}
            >
              <Text style={styles.applyButtonText}>Apply</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Address Section */}
        <View style={styles.addressSection}>
          <Text style={styles.addressTitle}>Delivery Address</Text>
          <TouchableOpacity 
            style={styles.addressButton}
            onPress={openAddressModal}
          >
            <Ionicons name="location-outline" size={20} color="#6366f1" />
            <Text style={styles.addressText} numberOfLines={1}>{address}</Text>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        </View>

        {/* Cart Summary */}
        {cart.length > 0 && (
          <View style={styles.cartSummary}>
            <Text style={styles.cartSummaryTitle}>Order Summary</Text>
            
            <FlatList
              data={cart}
              renderItem={renderCartItem}
              keyExtractor={item => item.id.toString()}
              scrollEnabled={false}
            />
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Cart</Text>
              <Text style={styles.summaryValue}>£{totals.subtotal}</Text>
            </View>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Discount</Text>
              <Text style={styles.summaryValue}>-£{totals.discount}</Text>
            </View>
            
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>£{totals.total}</Text>
            </View>
            
            <TouchableOpacity 
              style={styles.checkoutButton}
              onPress={checkout}
            >
              <Text style={styles.checkoutButtonText}>Check Out</Text>
            </TouchableOpacity>
          </View>
        )}
        
      </ScrollView>
      )}

      {/* Modal de Producto */}
      <Modal
        animationType="none"
        transparent={true}
        visible={modalVisible}
        onRequestClose={closeModal}
      >
        <View style={styles.modalOverlay}>
          <Animated.View 
            style={[
              styles.modalContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }]
              }
            ]}
          >
            {selectedProduct && (
              <View style={styles.modalContent}>
                {/* Imagen de fondo del logo */}
                <Image 
                  source={require('@/assets/images/Logo.jpeg')} 
                  style={styles.modalBackgroundImage}
                  blurRadius={5}
                />
                
                {/* Contenido del modal */}
                <View style={styles.modalForeground}>
                  {/* Botón de corazón en la esquina superior derecha */}
                  <TouchableOpacity 
                    style={styles.favoriteButton}
                    onPress={toggleFavorite}
                  >
                    <Ionicons 
                      name={isFavorite ? "heart" : "heart-outline"} 
                      size={28} 
                      color={isFavorite ? "#ff7f00" : "#333"} 
                    />
                  </TouchableOpacity>
                  
                  {/* Contenedor para la imagen del producto con fondo */}
                  <View style={styles.productImageContainer}>
                    <ImageBackground 
                      source={require('@/assets/images/si.jpeg')}
                      style={styles.productImageBackground}
                      resizeMode="cover"
                    >
                      <Image source={selectedProduct.image} style={styles.modalProductImage} />
                    </ImageBackground>
                  </View>
                  
                  {/* Nombre y precio */}
                  <Text style={styles.modalProductName}>{selectedProduct.name}</Text>
                  <Text style={styles.modalProductDescription}>Rich espresso with creamy milk and caramel sauce</Text>
                  
                  {/* Selector de tamaño */}
                  <View style={styles.sizeSelector}>
                    <Text style={styles.sectionLabel}>Size</Text>
                    <View style={styles.sizeButtons}>
                      {['small', 'medium', 'large'].map(size => (
                        <TouchableOpacity
                          key={size}
                          style={[
                            styles.sizeButton,
                            selectedSize === size && styles.sizeButtonSelected
                          ]}
                          onPress={() => setSelectedSize(size)}
                        >
                          <Text style={[
                            styles.sizeButtonText,
                            selectedSize === size && styles.sizeButtonTextSelected
                          ]}>
                            {size.charAt(0).toUpperCase() + size.slice(1)}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                  
                  {/* Personalización */}
                  <View style={styles.customizationSection}>
                    <Text style={styles.sectionLabel}>Customize your coffee</Text>
                    <View style={styles.optionButtons}>
                      <TouchableOpacity
                        style={[
                          styles.optionButton,
                          coffeeOptions.milk && styles.optionButtonSelected
                        ]}
                        onPress={() => toggleOption('milk')}
                      >
                        <Text style={styles.optionButtonText}>With Milk</Text>
                      </TouchableOpacity>
                      
                      <TouchableOpacity
                        style={[
                          styles.optionButton,
                          coffeeOptions.hot && styles.optionButtonSelected
                        ]}
                        onPress={() => toggleOption('hot')}
                      >
                        <Text style={styles.optionButtonText}>Hot</Text>
                      </TouchableOpacity>
                      
                      <TouchableOpacity
                        style={[
                          styles.optionButton,
                          coffeeOptions.extraShot && styles.optionButtonSelected
                        ]}
                        onPress={() => toggleOption('extraShot')}
                      >
                        <Text style={styles.optionButtonText}>Extra Shot</Text>
                      </TouchableOpacity>
                      
                      <TouchableOpacity 
                        style={styles.changeButton} 
                        onPress={openCustomizationModal}
                      >
                        <Text style={styles.changeButtonText}>Change</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                  
                  {/* Footer con precio y botón */}
                  <View style={styles.modalFooter}>
                    <Text style={styles.modalPrice}>£{selectedProduct.price.toFixed(2)}</Text>
                    <TouchableOpacity 
                      style={styles.addToCartButton}
                      onPress={() => handleAddToCart(selectedProduct, 1)}
                    >
                      <Text style={styles.addToCartText}>Add to Cart</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            )}
          </Animated.View>
        </View>
      </Modal>

      {/* Modal de Personalización */}
      <Modal
        animationType="none"
        transparent={true}
        visible={customizationModalVisible}
        onRequestClose={closeCustomizationModal}
      >
        <View style={styles.customizationModalOverlay}>
          <Animated.View 
            style={[
              styles.customizationModalContainer,
              {
                transform: [{ translateY: customizationSlideAnim }]
              }
            ]}
          >
            <View style={styles.customizationModalContent}>
              <Text style={styles.customizationModalTitle}>Customize Your Drink</Text>
              
              {/* Opciones de leche */}
              <View style={styles.customizationSection}>
                <Text style={styles.customizationSectionTitle}>Milk Type</Text>
                <FlatList
                  data={milkOptions}
                  renderItem={renderMilkOption}
                  keyExtractor={item => item.id}
                  scrollEnabled={false}
                />
              </View>

              {/* Opciones de crema */}
              <View style={styles.customizationSection}>
                <Text style={styles.customizationSectionTitle}>Cream</Text>
                <TouchableOpacity
                  style={styles.toggleOption}
                  onPress={() => setWithCream(!withCream)}
                >
                  <View style={styles.toggleContainer}>
                    <View style={[
                      styles.toggleCircle,
                      withCream && styles.toggleCircleSelected
                    ]}>
                      {withCream && <View style={styles.toggleInnerCircle} />}
                    </View>
                    <Text style={styles.toggleText}>With Cream</Text>
                  </View>
                </TouchableOpacity>
              </View>

              {/* Opciones de cafeína */}
              <View style={styles.customizationSection}>
                <Text style={styles.customizationSectionTitle}>Caffeine</Text>
                <TouchableOpacity
                  style={styles.toggleOption}
                  onPress={() => setWithCaffeine(!withCaffeine)}
                >
                  <View style={styles.toggleContainer}>
                    <View style={[
                      styles.toggleCircle,
                      withCaffeine && styles.toggleCircleSelected
                    ]}>
                      {withCaffeine && <View style={styles.toggleInnerCircle} />}
                    </View>
                    <Text style={styles.toggleText}>With Caffeine</Text>
                  </View>
                </TouchableOpacity>
              </View>

              {/* Botón de guardar */}
              <TouchableOpacity style={styles.saveButton} onPress={saveCustomization}>
                <Text style={styles.saveButtonText}>Save</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </Modal>

      {/* Modal de Métodos de Pago */}
      <Modal
        animationType="none"
        transparent={true}
        visible={paymentModalVisible}
        onRequestClose={closePaymentModal}
      >
        <View style={styles.paymentModalOverlay}>
          <Animated.View 
            style={[
              styles.paymentModalContainer,
              {
                transform: [{ translateY: paymentSlideAnim }]
              }
            ]}
          >
            <View style={styles.paymentModalContent}>
              <View style={styles.paymentModalHeader}>
                <Text style={styles.paymentModalTitle}>Payment Method</Text>
                <TouchableOpacity onPress={closePaymentModal}>
                  <Ionicons name="close" size={24} color="#333" />
                </TouchableOpacity>
              </View>
              
              <FlatList
                data={paymentMethods}
                renderItem={renderPaymentMethod}
                keyExtractor={item => item.id}
                scrollEnabled={false}
              />
              
              <TouchableOpacity 
                style={styles.paymentButton}
                onPress={processPayment}
              >
                <Text style={styles.paymentButtonText}>Pay £{totals.total}</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </Modal>

      {/* Modal de Dirección y Método de Entrega - MODIFICADO */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={addressModalVisible}
        onRequestClose={closeAddressModal}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.addressModalOverlay}
        >
          <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <Animated.View 
              style={[
                styles.addressModalContainer,
                { transform: [{ translateY: addressSlideAnim }] }
              ]}
            >
              <View style={styles.addressModalContent}>
                {/* Header */}
                <View style={styles.addressModalHeader}>
                  <Text style={styles.addressModalTitle}>Método de Entrega</Text>
                  <TouchableOpacity onPress={closeAddressModal}>
                    <Ionicons name="close" size={24} color="#333" />
                  </TouchableOpacity>
                </View>

                {/* Tabs */}
                <View style={styles.tabContainer}>
                  <TouchableOpacity 
                    style={selectedTab === 'pickup' ? styles.activeTab : styles.inactiveTab}
                    onPress={() => setSelectedTab('pickup')}
                  >
                    <Text style={selectedTab === 'pickup' ? styles.activeTabText : styles.inactiveTabText}>
                      Recoger en tienda
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={selectedTab === 'delivery' ? styles.activeTab : styles.inactiveTab}
                    onPress={() => setSelectedTab('delivery')}
                  >
                    <Text style={selectedTab === 'delivery' ? styles.activeTabText : styles.inactiveTabText}>
                      Delivery
                    </Text>
                  </TouchableOpacity>
                </View>

                <ScrollView 
                  style={styles.addressScrollView}
                  showsVerticalScrollIndicator={true}
                >
                  {selectedTab === 'pickup' ? (
                    <>
                      {/* Selección de tienda para recoger */}
                      <Text style={styles.addressSectionLabel}>Selecciona una tienda</Text>
                      
                      <FlatList
                        data={stores}
                        renderItem={renderStoreItem}
                        keyExtractor={item => item.id.toString()}
                        scrollEnabled={false}
                      />
                      
                      {/* Selección de fecha y hora */}
                      <Text style={styles.addressSectionLabel}>Programar recogida</Text>
                      <Text style={styles.subLabel}>Elige una fecha</Text>
                      
                      <ScrollView 
                        horizontal 
                        showsHorizontalScrollIndicator={false}
                        style={styles.datesScrollView}
                      >
                        {availableDates.map(date => (
                          <TouchableOpacity
                            key={date.id}
                            style={[
                              styles.dateItem,
                              selectedDate === date.id && styles.dateItemSelected,
                              date.available && styles.dateItemAvailable
                            ]}
                            onPress={() => selectDate(date.id)}
                            disabled={!date.available}
                          >
                            <Text style={[
                              styles.dateDay,
                              selectedDate === date.id && styles.dateDaySelected
                            ]}>
                              {date.day}
                            </Text>
                            <Text style={[
                              styles.dateMonth,
                              selectedDate === date.id && styles.dateMonthSelected
                            ]}>
                              {date.date}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                      
                      <Text style={styles.subLabel}>Elige una hora</Text>
                      <ScrollView 
                        horizontal 
                        showsHorizontalScrollIndicator={false}
                        style={styles.timesScrollView}
                      >
                        {timeSlots.map((time, index) => (
                          <TouchableOpacity
                            key={index}
                            style={[
                              styles.timeItem,
                              selectedTime === time && styles.timeItemSelected
                            ]}
                            onPress={() => setSelectedTime(time)}
                          >
                            <Text style={[
                              styles.timeText,
                              selectedTime === time && styles.timeTextSelected
                            ]}>
                              {time}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </>
                  ) : (
                    <>
                      {/* Entrega a domicilio */}
                      <Text style={styles.addressSectionLabel}>Dirección de entrega</Text>
                      
                      <TextInput
                        style={styles.addressInput}
                        placeholder="Ingresa tu dirección completa"
                        placeholderTextColor="#999"
                        multiline={true}
                        numberOfLines={3}
                        value={addressInput}
                        onChangeText={setAddressInput}
                      />
                      
                      {/* Mapa de ubicación (simulado) */}
                      <View style={styles.mapPlaceholder}>
                        <Ionicons name="map-outline" size={50} color="#ccc" />
                        <Text style={styles.mapText}>Mapa de ubicación</Text>
                        <Text style={styles.mapSubText}>Se mostraría tu ubicación aquí</Text>
                      </View>
                      
                      {/* Selección de fecha para entrega */}
                      <Text style={styles.addressSectionLabel}>Programar entrega</Text>
                      <Text style={styles.subLabel}>Elige una fecha</Text>
                      
                      <ScrollView 
                        horizontal 
                        showsHorizontalScrollIndicator={false}
                        style={styles.datesScrollView}
                      >
                        {availableDates.map(date => (
                          <TouchableOpacity
                            key={date.id}
                            style={[
                              styles.dateItem,
                              selectedDate === date.id && styles.dateItemSelected,
                              date.available && styles.dateItemAvailable
                            ]}
                            onPress={() => selectDate(date.id)}
                            disabled={!date.available}
                          >
                            <Text style={[
                              styles.dateDay,
                              selectedDate === date.id && styles.dateDaySelected
                            ]}>
                              {date.day}
                            </Text>
                            <Text style={[
                              styles.dateMonth,
                              selectedDate === date.id && styles.dateMonthSelected
                            ]}>
                              {date.date}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </ScrollView>
                    </>
                  )}
                </ScrollView>

                {/* Botón de Guardar */}
                <TouchableOpacity 
                  style={styles.saveAddressButton}
                  onPress={selectedTab === 'delivery' ? saveAddress : closeAddressModal}
                >
                  <Text style={styles.saveAddressButtonText}>
                    {selectedTab === 'delivery' ? 'Guardar Dirección' : 'Seleccionar Tienda'}
                  </Text>
                </TouchableOpacity>
              </View>
            </Animated.View>
          </TouchableWithoutFeedback>
        </KeyboardAvoidingView>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollContent: {
    paddingBottom: 32,
  },
  headerBackground: {
    width: '100%',
    height: 220,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    overflow: 'hidden',
  },
  headerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    padding: 20,
    justifyContent: 'space-between',
  },
  header: {
    marginTop: 40,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 1,
    marginTop: 50,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 2,
  },
  legulate: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingHorizontal: 15,
    height: 45,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: '#ff7f00',
    padding: 8,
    borderRadius: 30,
    marginLeft: 8,
  },
  carouselContainer: {
    padding: 16,
    marginBottom: 16,
  },
  mainSectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E1E1E',
    marginBottom: 16,
  },
  carousel: {
    height: 220,
  },
  carouselItem: {
    width: width - 64,
    height: 220,
    marginRight: 16,
    borderRadius: 16,
    overflow: 'hidden',
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  carouselImage: {
    width: '100%',
    height: 140,
  },
  carouselContent: {
    padding: 12,
    flex: 1,
    justifyContent: 'space-between',
  },
  carouselProductName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E1E1E',
  },
  carouselFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  carouselPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  carouselAddButton: {
    backgroundColor: '#ff7f00',
    padding: 6,
    borderRadius: 20,
  },
  productsSection: {
    padding: 16,
  },
  productItem: {
    flexDirection: 'row',
    backgroundColor: 'white',
    borderRadius: 16,
    marginBottom: 16,
    padding: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  productItemImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: 12,
  },
  productItemInfo: {
    flex: 1,
  },
  productItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E1E1E',
    marginBottom: 4,
  },
  productItemDescription: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  productItemPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 10,
  },
  quantityButton: {
    backgroundColor: '#ff7f00',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quantityText: {
    marginHorizontal: 10,
    fontSize: 16,
    fontWeight: '600',
    minWidth: 20,
    textAlign: 'center',
  },
  promoSection: {
    padding: 16,
    backgroundColor: 'white',
    marginHorizontal: 16,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  promoCodeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E1E1E',
    marginBottom: 12,
  },
  promoInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  promoInput: {
    flex: 1,
    height: 45,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    marginRight: 10,
  },
  applyButton: {
    backgroundColor: '#ff7f00',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
  },
  applyButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  cartSummary: {
    padding: 16,
    backgroundColor: 'white',
    marginHorizontal: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cartSummaryTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E1E1E',
    marginBottom: 16,
  },
  cartItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  cartItemInfo: {
    flex: 1,
  },
  cartItemName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E1E1E',
    marginBottom: 4,
  },
  cartItemDetails: {
    fontSize: 14,
    color: '#666',
  },
  cartItemControls: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cartQuantityButton: {
    backgroundColor: '#ff7f00',
    width: 25,
    height: 25,
    borderRadius: 12.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cartQuantityText: {
    marginHorizontal: 10,
    fontSize: 16,
    fontWeight: '600',
    minWidth: 20,
    textAlign: 'center',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  summaryLabel: {
    fontSize: 16,
    color: '#666',
  },
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E1E1E',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    paddingTop: 15,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E1E1E',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6366f1',
  },
  checkoutButton: {
    backgroundColor: '#6366f1',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  checkoutButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  // Estilos del modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    height: '90%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  modalContent: {
    flex: 1,
    position: 'relative',
  },
  modalBackgroundImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0.1,
  },
  modalForeground: {
    flex: 1,
    padding: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
  },
  favoriteButton: {
    position: 'absolute',
    top: 16,
    right: 16,
    zIndex: 10,
    padding: 8,
  },
  productImageContainer: {
    alignSelf: 'center',
    marginBottom: 20,
    borderRadius: 20,
    overflow: 'hidden',
    width: 200,
    height: 200,
  },
  productImageBackground: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalProductImage: {
    width: 120,
    height: 120,
  },
  modalProductName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E1E1E',
    textAlign: 'center',
    marginBottom: 8,
  },
  modalProductDescription: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  sizeSelector: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E1E1E',
    marginBottom: 12,
  },
  sizeButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sizeButton: {
    flex: 1,
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  sizeButtonSelected: {
    backgroundColor: '#6366f1',
  },
  sizeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  sizeButtonTextSelected: {
    color: 'white',
  },
  customizationSection: {
    marginBottom: 24,
  },
  optionButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  optionButton: {
    padding: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  optionButtonSelected: {
    backgroundColor: '#6366f1',
    borderColor: '#6366f1',
  },
  optionButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  changeButton: {
    padding: 12,
    backgroundColor: '#ff7f00',
    borderRadius: 12,
  },
  changeButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: 'white',
  },
  modalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  modalPrice: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E1E1E',
  },
  addToCartButton: {
    backgroundColor: '#6366f1',
    padding: 16,
    borderRadius: 12,
    minWidth: 120,
    alignItems: 'center',
  },
  addToCartText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },

  // Estilos para el modal de personalización
  customizationModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  customizationModalContainer: {
    height: '90%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  customizationModalContent: {
    flex: 1,
    backgroundColor: 'white',
    padding: 24,
  },
  customizationModalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E1E1E',
    marginBottom: 24,
    textAlign: 'center',
  },
  customizationSectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E1E1E',
    marginBottom: 16,
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  radioContainer: {
    marginRight: 16,
  },
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioCircleSelected: {
    borderColor: '#ff7f00',
  },
  radioInnerCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ff7f00',
  },
  optionText: {
    fontSize: 16,
    color: '#333',
  },
  toggleOption: {
    paddingVertical: 12,
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toggleCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  toggleCircleSelected: {
    borderColor: '#ff7f00',
  },
  toggleInnerCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ff7f00',
  },
  toggleText: {
    fontSize: 16,
    color: '#333',
  },
  saveButton: {
    backgroundColor: '#ff7f00',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },

  // Estilos para el modal de métodos de pago
  paymentModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  paymentModalContainer: {
    height: '90%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  paymentModalContent: {
    flex: 1,
    backgroundColor: 'white',
    padding: 24,
  },
  paymentModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  paymentModalTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E1E1E',
  },
  paymentMethod: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  paymentMethodSelected: {
    backgroundColor: '#fff',
    borderColor: '#ff7f00',
  },
  paymentMethodHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  paymentMethodName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
    marginLeft: 12,
  },
  paymentMethodNameSelected: {
    color: '#ff7f00',
  },
  paymentDetails: {
    marginTop: 10,
  },
  cardInputRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  cardInput: {
    flex: 1,
    height: 45,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  cardInputHalf: {
    flex: 1,
    marginRight: 10,
  },
  paymentButton: {
    backgroundColor: '#6366f1',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  paymentButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  
  // Estilos para el modal de dirección
  addressModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  addressModalContainer: {
    height: '90%',
    backgroundColor: 'white',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  addressModalContent: {
    flex: 1,
    padding: 20,
  },
  addressModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  addressModalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E1E1E',
  },
  addressScrollView: {
    flex: 1,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#f1f1f1',
    borderRadius: 30,
    padding: 4,
    marginBottom: 20,
  },
  activeTab: {
    flex: 1,
    backgroundColor: '#ff7f00',
    paddingVertical: 10,
    borderRadius: 30,
    alignItems: 'center',
  },
  inactiveTab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 30,
    alignItems: 'center',
  },
  activeTabText: {
    color: 'white',
    fontWeight: '600',
  },
  inactiveTabText: {
    color: '#999',
    fontWeight: '600',
  },
  addressSectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E1E1E',
    marginTop: 15,
    marginBottom: 8,
  },
  subLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  storeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
  },
  storeCardSelected: {
    backgroundColor: '#e6f7ff',
    borderColor: '#ff7f00',
    borderWidth: 1,
  },
  storeImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    marginRight: 12,
  },
  storeInfo: {
    flex: 1,
  },
  storeName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E1E1E',
  },
  storeLocation: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  storeDistance: {
    fontSize: 12,
    color: '#ff7f00',
    marginTop: 2,
  },
  storeRadioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  storeRadioCircleSelected: {
    borderColor: '#ff7f00',
  },
  storeRadioInnerCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ff7f00',
  },
  datesScrollView: {
    marginBottom: 15,
  },
  timesScrollView: {
    marginBottom: 20,
  },
  dateItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    marginRight: 12,
    alignItems: 'center',
    minWidth: 80,
  },
  dateItemSelected: {
    backgroundColor: '#ff7f00',
  },
  dateItemAvailable: {
    // Estilo para fechas disponibles
  },
  dateDay: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  dateDaySelected: {
    color: 'white',
  },
  dateMonth: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  dateMonthSelected: {
    color: 'white',
  },
  timeItem: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#f8f9fa',
    borderRadius: 20,
    marginRight: 10,
  },
  timeItemSelected: {
    backgroundColor: '#ff7f00',
  },
  timeText: {
    fontSize: 14,
    color: '#333',
  },
  timeTextSelected: {
    color: 'white',
    fontWeight: '600',
  },
  addressInput: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 15,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    fontSize: 16,
    color: '#333',
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 15,
  },
  mapPlaceholder: {
    height: 150,
    backgroundColor: '#f0f0f0',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  mapText: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
  },
  mapSubText: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  saveAddressButton: {
    backgroundColor: '#ff7f00',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  saveAddressButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  changeAddressButton: {
    marginTop: 10,
    padding: 10,
    alignItems: 'center',
  },
  changeAddressText: {
    color: '#6366f1',
    fontSize: 14,
    fontWeight: '600',
  },
  deliveryMethod: {
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  deliveryMethodSelected: {
    backgroundColor: '#fff',
    borderColor: '#ff7f00',
  },
  deliveryMethodHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deliveryRadio: {
    marginRight: 12,
  },
  deliveryRadioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deliveryRadioCircleSelected: {
    borderColor: '#ff7f00',
  },
  deliveryRadioInnerCircle: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#ff7f00',
  },
  deliveryMethodInfo: {
    flex: 1,
  },
  deliveryMethodName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  deliveryMethodNameSelected: {
    color: '#ff7f00',
  },
  deliveryMethodDescription: {
    fontSize: 14,
    color: '#666',
  },
  deliveryPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#6366f1',
    marginLeft: 12,
  },
  deliveryTime: {
    fontSize: 14,
    color: '#666',
    marginTop: 8,
  },
  addressSection: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: 'white',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  addressTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E1E1E',
    marginBottom: 12,
  },
  addressButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  addressText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    marginHorizontal: 8,
  },
  confirmationContainer: {
  flex: 1,
},
confirmationBackground: {
  flex: 1,
  width: '100%',
  height: '100%',
},
confirmationOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0, 0, 0, 0.7)',
  justifyContent: 'center',
  alignItems: 'center',
  padding: 20,
},
confirmationContent: {
  backgroundColor: 'white',
  borderRadius: 20,
  padding: 25,
  width: '90%',
  alignItems: 'center',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.25,
  shadowRadius: 3.84,
  elevation: 5,
},
successIcon: {
  marginBottom: 15,
},
confirmationTitle: {
  fontSize: 24,
  fontWeight: 'bold',
  color: '#1E1E1E',
  marginBottom: 5,
  textAlign: 'center',
},
confirmationSubtitle: {
  fontSize: 16,
  color: '#666',
  marginBottom: 20,
  textAlign: 'center',
},
orderDetails: {
  width: '100%',
  backgroundColor: '#f8f9fa',
  borderRadius: 12,
  padding: 15,
  marginBottom: 20,
},
orderNumber: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#6366f1',
  textAlign: 'center',
  marginBottom: 15,
},
detailRow: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: 10,
  paddingBottom: 10,
  borderBottomWidth: 1,
  borderBottomColor: '#e5e7eb',
},
detailLabel: {
  fontSize: 14,
  color: '#666',
  fontWeight: '600',
},
detailValue: {
  fontSize: 14,
  color: '#1E1E1E',
  fontWeight: '600',
},
continueShoppingButton: {
  backgroundColor: '#ff7f00',
  paddingVertical: 15,
  paddingHorizontal: 30,
  borderRadius: 12,
  width: '100%',
  alignItems: 'center',
},
continueShoppingText: {
  color: 'white',
  fontSize: 16,
  fontWeight: '600',
},
confirmationModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  confirmationModalContainer: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    width: '90%',
    maxWidth: 400,
    maxHeight: '80%',
  },
  confirmationHeader: {
    alignItems: 'center',
    marginBottom: 24,
  },
  confirmationTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
    marginTop: 8,
    textAlign: 'center',
  },
  orderDetailsSection: {
    marginBottom: 24,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 14,
    color: '#000',
    fontWeight: '600',
    textAlign: 'right',
    flex: 1,
    marginLeft: 10,
  },
  progressSection: {
    marginBottom: 24,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 12,
  },
  progressBar: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    marginBottom: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    width: '50%',
    backgroundColor: '#00A862',
    borderRadius: 3,
  },
  progressTime: {
    fontSize: 14,
    color: '#00A862',
    fontWeight: '600',
    textAlign: 'center',
  },
  statusTimeline: {
    marginBottom: 24,
  },
  statusItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#E0E0E0',
    marginRight: 12,
  },
  statusDotActive: {
    backgroundColor: '#00A862',
  },
  statusText: {
    fontSize: 14,
    color: '#000',
    fontWeight: '500',
  },
  confirmationButtons: {
    gap: 12,
  },
  trackButton: {
    backgroundColor: '#00A862',
    padding: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  trackButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  homeButton: {
    borderWidth: 2,
    borderColor: '#00A862',
    padding: 16,
    borderRadius: 25,
    alignItems: 'center',
  },
  homeButtonText: {
    color: '#00A862',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
