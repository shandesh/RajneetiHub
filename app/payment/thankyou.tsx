import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { CheckCircle } from 'lucide-react-native';

export default function ThankYou() {
  const router = useRouter();

  // Get params from Subscription page
  const { user_name, plan } = useLocalSearchParams();

  // Calculate dates dynamically
  const startDate = new Date();
  let endDate = new Date(startDate);

  if (plan === 'yearly') {
    endDate.setFullYear(endDate.getFullYear() + 1);
  } else {
    endDate.setMonth(endDate.getMonth() + 1);
  }

  // Format dates
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-GB', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <CheckCircle size={60} color="#10B981" />
        <Text style={styles.title}>Thank You {user_name} 🎉</Text>
        <Text style={styles.subtitle}>
          for ordering the {plan === 'yearly' ? 'Yearly' : 'Monthly'} Subscription
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Subscription Details</Text>
        <View style={styles.detailsRow}>
          <Text style={styles.label}>Start Date:</Text>
          <Text style={styles.value}>{formatDate(startDate)}</Text>
        </View>
        <View style={styles.detailsRow}>
          <Text style={styles.label}>Expiry Date:</Text>
          <Text style={styles.value}>{formatDate(endDate)}</Text>
        </View>
        <View style={styles.detailsRow}>
          <Text style={styles.label}>Plan:</Text>
          <Text style={styles.value}>{plan === 'yearly' ? 'Yearly Plan' : 'Monthly Plan'}</Text>
        </View>
      </View>

      <View style={styles.paymentCard}>
        <Text style={styles.cardTitle}>Make Your Payment</Text>

        {/* QR Code Section */}
        <Text style={styles.text}>
          Scan the QR code below to pay:
        </Text>
        <Image 
  source={require('../../assets/images/qr.png')} 
  style={styles.qrImage}
/>


        {/* eSewa Payment */}
        <Text style={styles.text}>
          Or pay via eSewa:
        </Text>
        <Text style={styles.paymentInfo}>ID: 9844911644</Text>
        <Text style={styles.paymentInfo}>Email: abc@gmail.com</Text>

        {/* Bank Payment */}
        <Text style={[styles.text, { marginTop: 16 }]}>
          Or pay through Bank:
        </Text>
        <Text style={styles.paymentInfo}>Bank: Global IME Bank</Text>
        <Text style={styles.paymentInfo}>Branch: Ghorahi, Dang</Text>
        <Text style={styles.paymentInfo}>Account Name: Sandesh Chaudhary</Text>
        <Text style={styles.paymentInfo}>Account Number: 04107010008694</Text>

        <Text style={[styles.text, { marginTop: 20 }]}>
          After payment, you will get a notification with added credits on your dashboard. Thank you!
        </Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/')}>
        <Text style={styles.buttonText}>Go to Dashboard</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 30,
    backgroundColor: '#1E40AF',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 12,
  },
  subtitle: {
    fontSize: 16,
    color: '#BFDBFE',
    textAlign: 'center',
    marginTop: 6,
  },
  card: {
    backgroundColor: '#FFFFFF',
    margin: 20,
    padding: 20,
    borderRadius: 12,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#1F2937',
  },
  detailsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    color: '#6B7280',
  },
  value: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1F2937',
  },
  paymentCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 20,
    borderRadius: 12,
    elevation: 3,
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    color: '#374151',
    marginTop: 8,
  },
  paymentInfo: {
    fontSize: 16,
    color: '#1F2937',
    marginTop: 4,
    fontWeight: '500',
  },
  qrImage: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginVertical: 12,
  },
  button: {
    backgroundColor: '#1E40AF',
    marginHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 40,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
