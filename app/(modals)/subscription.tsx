import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView,
  ScrollView,
  Image,
  Alert
} from 'react-native';
import { X, Check, Crown, Star, Clock, Zap, Shield, Award } from 'lucide-react-native';
import { router } from 'expo-router';

type SubscriptionPlan = {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  isBestValue?: boolean;
};

export default function SubscriptionScreen() {
  const [selectedPlan, setSelectedPlan] = useState<string>('yearly');
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const plans: SubscriptionPlan[] = [
    {
      id: 'monthly',
      name: 'Monthly',
      price: '$4.99',
      period: 'per month',
      description: 'Full access to all features',
      features: [
        'Ad-free experience',
        'Unlimited article saves',
        'Early access to new features',
        'Custom news feed',
        'Offline reading'
      ]
    },
    {
      id: 'yearly',
      name: 'Yearly',
      price: '$39.99',
      period: 'per year',
      description: 'Best value - 33% off',
      features: [
        'Everything in Monthly',
        'Save 33% compared to monthly',
        'Priority customer support',
        'Exclusive content',
        'Cancel anytime'
      ],
      isBestValue: true
    },
    {
      id: 'lifetime',
      name: 'Lifetime',
      price: '$99.99',
      period: 'one-time payment',
      description: 'Pay once, enjoy forever',
      features: [
        'All premium features forever',
        'No subscription needed',
        'Lifetime updates',
        'VIP badge on profile',
        'Early beta access'
      ],
      isPopular: true
    }
  ];

  const handleSubscribe = async (planId: string) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In a real app, you would integrate with a payment processor here
      // For now, we'll just show a success message
      Alert.alert(
        'Subscription Successful!',
        `Thank you for subscribing to ${plans.find(p => p.id === planId)?.name} plan!`,
        [{ text: 'OK', onPress: () => router.back() }]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to process subscription. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const currentPlan = plans.find(plan => plan.id === selectedPlan);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <X size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Upgrade to Premium</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.hero}>
          <View style={styles.crownContainer}>
            <Crown size={32} color="#FFD700" fill="#FFD700" />
          </View>
          <Text style={styles.heroTitle}>Unlock Premium Features</Text>
          <Text style={styles.heroSubtitle}>Choose the plan that's right for you</Text>
        </View>

        <View style={styles.plansContainer}>
          {plans.map((plan) => (
            <TouchableOpacity
              key={plan.id}
              style={[
                styles.planCard,
                selectedPlan === plan.id && styles.selectedPlanCard,
                plan.isBestValue && styles.bestValueCard
              ]}
              onPress={() => setSelectedPlan(plan.id)}
              activeOpacity={0.8}
            >
              {plan.isBestValue && (
                <View style={styles.bestValueBadge}>
                  <Star size={14} color="#FFF" fill="#FFF" />
                  <Text style={styles.bestValueText}>BEST VALUE</Text>
                </View>
              )}
              {plan.isPopular && (
                <View style={styles.popularBadge}>
                  <Text style={styles.popularBadgeText}>POPULAR</Text>
                </View>
              )}
              <Text style={styles.planName}>{plan.name}</Text>
              <Text style={styles.planPrice}>{plan.price}</Text>
              <Text style={styles.planPeriod}>{plan.period}</Text>
              <Text style={styles.planDescription}>{plan.description}</Text>
              
              <View style={styles.featuresList}>
                {plan.features.map((feature, index) => (
                  <View key={index} style={styles.featureItem}>
                    <Check size={16} color="#34C759" style={styles.featureIcon} />
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>
              
              <TouchableOpacity 
                style={[
                  styles.subscribeButton,
                  selectedPlan === plan.id && styles.subscribeButtonActive
                ]}
                onPress={() => handleSubscribe(plan.id)}
                disabled={isLoading}
              >
                <Text style={styles.subscribeButtonText}>
                  {isLoading ? 'Processing...' : 'Get Started'}
                </Text>
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.featuresGrid}>
          <View style={styles.featureCard}>
            <View style={styles.featureIconContainer}>
              <Zap size={20} color="#FF3B30" />
            </View>
            <Text style={styles.featureCardTitle}>Ad-Free</Text>
            <Text style={styles.featureCardText}>Enjoy an uninterrupted reading experience</Text>
          </View>
          
          <View style={styles.featureCard}>
            <View style={styles.featureIconContainer}>
              <Award size={20} color="#FF3B30" />
            </View>
            <Text style={styles.featureCardTitle}>Exclusive Content</Text>
            <Text style={styles.featureCardText}>Access premium articles and features</Text>
          </View>
          
          <View style={styles.featureCard}>
            <View style={styles.featureIconContainer}>
              <Shield size={20} color="#FF3B30" />
            </View>
            <Text style={styles.featureCardTitle}>Privacy First</Text>
            <Text style={styles.featureCardText}>Your data stays private and secure</Text>
          </View>
          
          <View style={styles.featureCard}>
            <View style={styles.featureIconContainer}>
              <Clock size={20} color="#FF3B30" />
            </View>
            <Text style={styles.featureCardTitle}>Offline Reading</Text>
            <Text style={styles.featureCardText}>Save articles to read later, even offline</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Your subscription will automatically renew unless canceled at least 24 hours before the end of the current period. 
            You can manage your subscription in your account settings.
          </Text>
          <Text style={[styles.footerText, { marginTop: 8 }]}>
            By subscribing, you agree to our Terms of Service and Privacy Policy.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  backButton: {
    padding: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    flex: 1,
  },
  content: {
    flex: 1,
  },
  hero: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#F8F8F8',
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  crownContainer: {
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#000',
    marginBottom: 8,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  plansContainer: {
    padding: 16,
  },
  planCard: {
    backgroundColor: '#FFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    position: 'relative',
    overflow: 'hidden',
  },
  selectedPlanCard: {
    borderColor: '#FF3B30',
    backgroundColor: '#FFF8F8',
  },
  bestValueCard: {
    borderColor: '#FFD700',
  },
  bestValueBadge: {
    position: 'absolute',
    top: 12,
    right: -30,
    backgroundColor: '#FF9500',
    paddingVertical: 4,
    paddingHorizontal: 32,
    transform: [{ rotate: '45deg' }],
    flexDirection: 'row',
    alignItems: 'center',
  },
  bestValueText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
    marginLeft: 4,
  },
  popularBadge: {
    position: 'absolute',
    top: 12,
    right: -30,
    backgroundColor: '#FF3B30',
    paddingVertical: 4,
    paddingHorizontal: 32,
    transform: [{ rotate: '45deg' }],
  },
  popularBadgeText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: '700',
  },
  planName: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
    marginBottom: 4,
  },
  planPrice: {
    fontSize: 28,
    fontWeight: '800',
    color: '#000',
    marginTop: 8,
  },
  planPeriod: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  planDescription: {
    fontSize: 14,
    color: '#FF3B30',
    fontWeight: '600',
    marginBottom: 16,
  },
  featuresList: {
    marginBottom: 20,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  featureIcon: {
    marginRight: 8,
  },
  featureText: {
    fontSize: 14,
    color: '#444',
    flex: 1,
  },
  subscribeButton: {
    backgroundColor: '#F0F0F0',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  subscribeButtonActive: {
    backgroundColor: '#FF3B30',
  },
  subscribeButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 16,
    justifyContent: 'space-between',
  },
  featureCard: {
    width: '48%',
    backgroundColor: '#F8F8F8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  featureIconContainer: {
    backgroundColor: 'rgba(255, 59, 48, 0.1)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  featureCardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  featureCardText: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16,
  },
  footer: {
    padding: 24,
    backgroundColor: '#F8F8F8',
    marginTop: 16,
  },
  footerText: {
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
    lineHeight: 16,
  },
});
