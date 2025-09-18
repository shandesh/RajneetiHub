import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Crown, Check, Star, Calendar, Users } from 'lucide-react-native';

export default function Subscription() {
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState('yearly');

  const plans = [
    {
      id: 'quarterly',
      name: '3 Months Plan',
      price: '$29.99',
      period: '/3 months',
      savings: null,
      popular: false,
    },
    {
      id: 'yearly',
      name: 'Yearly Plan',
      price: '$99.99',
      period: '/year',
      savings: 'Save 72%',
      popular: true,
    }
  ];

  const features = [
    'Unlimited Political Posts',
    'Unlimited Calendar Banners',
    'Premium Templates',
    'Advanced Customization',
    'Priority Support',
    'Analytics Dashboard',
    'Social Media Scheduler',
    'Team Collaboration',
    'Custom Branding',
    'API Access'
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Crown size={32} color="#F59E0B" />
          <Text style={styles.headerTitle}>Go Premium</Text>
          <Text style={styles.headerSubtitle}>
            Unlock unlimited templates and advanced features for your political campaigns
          </Text>
        </View>
      </View>

      {/* Current Usage */}
      <View style={styles.usageSection}>
        <Text style={styles.sectionTitle}>Current Usage</Text>
        <View style={styles.usageGrid}>
          <View style={styles.usageCard}>
            <Users size={24} color="#DC2626" />
            <Text style={styles.usageNumber}>3/10</Text>
            <Text style={styles.usageLabel}>Political Posts</Text>
            <View style={styles.usageBar}>
              <View style={[styles.usageProgress, { width: '30%' }]} />
            </View>
          </View>
          
          <View style={styles.usageCard}>
            <Calendar size={24} color="#1E40AF" />
            <Text style={styles.usageNumber}>5/10</Text>
            <Text style={styles.usageLabel}>Calendar Posts</Text>
            <View style={styles.usageBar}>
              <View style={[styles.usageProgress, { width: '50%' }]} />
            </View>
          </View>
        </View>
      </View>

      {/* Plans */}
      <View style={styles.plansSection}>
        <Text style={styles.sectionTitle}>Choose Your Plan</Text>
        <View style={styles.plansContainer}>
          {plans.map((plan) => (
            <TouchableOpacity
              key={plan.id}
              style={[
                styles.planCard,
                selectedPlan === plan.id && styles.selectedPlan,
                plan.popular && styles.popularPlan
              ]}
              onPress={() => setSelectedPlan(plan.id)}
            >
              {plan.popular && (
                <View style={styles.popularBadge}>
                  <Star size={12} color="#FFFFFF" />
                  <Text style={styles.popularText}>Most Popular</Text>
                </View>
              )}
              
              <View style={styles.planHeader}>
                <Text style={styles.planName}>{plan.name}</Text>
                {plan.savings && (
                  <Text style={styles.savingsText}>{plan.savings}</Text>
                )}
              </View>
              
              <View style={styles.priceContainer}>
                <Text style={styles.price}>{plan.price}</Text>
                <Text style={styles.period}>{plan.period}</Text>
              </View>
              
              <View style={styles.planCheck}>
                <View style={[
                  styles.checkCircle,
                  selectedPlan === plan.id && styles.checkedCircle
                ]}>
                  {selectedPlan === plan.id && (
                    <Check size={16} color="#FFFFFF" />
                  )}
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Features */}
      <View style={styles.featuresSection}>
        <Text style={styles.sectionTitle}>Premium Features</Text>
        <View style={styles.featuresList}>
          {features.map((feature, index) => (
            <View key={index} style={styles.featureItem}>
              <View style={styles.featureCheck}>
                <Check size={16} color="#10B981" />
              </View>
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Subscribe Button */}
      <View style={styles.subscribeSection}>
     


      <TouchableOpacity
  style={styles.subscribeButton}
  onPress={() =>
    router.push(
      `/payment/thankyou?plan=${selectedPlan}&username=Sandesh`
    )
  }
>
  <Crown size={20} color="#FFFFFF" />
  <Text style={styles.subscribeButtonText}>
    Subscribe to {plans.find(p => p.id === selectedPlan)?.name}
  </Text>
</TouchableOpacity>


        
        <Text style={styles.disclaimer}>
          Cancel anytime. No hidden fees. 7-day money-back guarantee.
        </Text>
      </View>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    backgroundColor: '#1E40AF',
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 12,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#BFDBFE',
    textAlign: 'center',
    lineHeight: 22,
  },
  usageSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  usageGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  usageCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  usageNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginVertical: 8,
  },
  usageLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  usageBar: {
    width: '100%',
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    overflow: 'hidden',
  },
  usageProgress: {
    height: '100%',
    backgroundColor: '#1E40AF',
    borderRadius: 2,
  },
  plansSection: {
    padding: 20,
  },
  plansContainer: {
    gap: 12,
  },
  planCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#E5E7EB',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  selectedPlan: {
    borderColor: '#1E40AF',
  },
  popularPlan: {
    borderColor: '#F59E0B',
  },
  popularBadge: {
    position: 'absolute',
    top: -8,
    left: 20,
    backgroundColor: '#F59E0B',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 4,
  },
  popularText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  planHeader: {
    marginBottom: 12,
  },
  planName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  savingsText: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: '600',
    marginTop: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 12,
  },
  price: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  period: {
    fontSize: 16,
    color: '#6B7280',
    marginLeft: 4,
  },
  planCheck: {
    position: 'absolute',
    top: 20,
    right: 20,
  },
  checkCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#D1D5DB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkedCircle: {
    backgroundColor: '#1E40AF',
    borderColor: '#1E40AF',
  },
  featuresSection: {
    padding: 20,
  },
  featuresList: {
    gap: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 8,
    gap: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  featureCheck: {
    width: 28,
    height: 28,
    backgroundColor: '#DCFCE7',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureText: {
    fontSize: 16,
    color: '#1F2937',
    fontWeight: '500',
  },
  subscribeSection: {
    padding: 20,
  },
  subscribeButton: {
    backgroundColor: '#1E40AF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
    shadowColor: '#1E40AF',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  subscribeButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  disclaimer: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 16,
  },
  bottomSpacer: {
    height: 100,
  },
});