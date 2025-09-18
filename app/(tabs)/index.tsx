import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image } from 'react-native';
import { useState, useEffect } from 'react';
import { Calendar, Users, TrendingUp, Share2, Crown } from 'lucide-react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function Home() {
  const router = useRouter();
  const { user_name } = useLocalSearchParams(); // Get logged-in user's name dynamically

  const [userStats, setUserStats] = useState({
    politicalPosts: 3,
    calendarPosts: 5,
    totalShares: 127,
    engagement: 89
  });

  const recentTemplates = [
    {
      id: 1,
      title: 'Independence Day Banner',
      type: 'calendar',
      image: 'https://images.pexels.com/photos/6802049/pexels-photo-6802049.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      title: 'Victory Rally Banner',
      type: 'political',
      image: 'https://images.pexels.com/photos/8731634/pexels-photo-8731634.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 3,
      title: 'Festival Greeting',
      type: 'calendar',
      image: 'https://images.pexels.com/photos/15670051/pexels-photo-15670051.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Welcome Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Welcome back,</Text>
          <Text style={styles.nameText}>{user_name || 'Leader'}</Text>
        </View>
        <TouchableOpacity
          style={styles.upgradeButton}
          onPress={() => router.push('/subscription')}
        >
          <Crown size={16} color="#F59E0B" />
          <Text style={styles.upgradeText}>Upgrade</Text>
        </TouchableOpacity>
      </View>

      {/* Usage Stats */}
      <View style={styles.statsContainer}>
        <Text style={styles.sectionTitle}>Your Usage</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <Users size={20} color="#1E40AF" />
              <Text style={styles.statValue}>{userStats.politicalPosts}/10</Text>
            </View>
            <Text style={styles.statLabel}>Political Posts</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progress, { width: `${(userStats.politicalPosts / 10) * 100}%` }]} />
            </View>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <Calendar size={20} color="#DC2626" />
              <Text style={styles.statValue}>{userStats.calendarPosts}/10</Text>
            </View>
            <Text style={styles.statLabel}>Calendar Posts</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progress, { width: `${(userStats.calendarPosts / 10) * 100}%`, backgroundColor: '#DC2626' }]} />
            </View>
          </View>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <Share2 size={20} color="#F59E0B" />
              <Text style={styles.statValue}>{userStats.totalShares}</Text>
            </View>
            <Text style={styles.statLabel}>Total Shares</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <TrendingUp size={20} color="#10B981" />
              <Text style={styles.statValue}>{userStats.engagement}%</Text>
            </View>
            <Text style={styles.statLabel}>Engagement</Text>
          </View>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionGrid}>
        <TouchableOpacity 
  style={styles.actionCard} 
  onPress={() => router.push('/templates?type=calendar')}>
  <Calendar size={24} color="#1E40AF" />
  <Text style={styles.actionText}>Calendar Banner</Text>
</TouchableOpacity>

<TouchableOpacity 
  style={styles.actionCard} 
  onPress={() => router.push('/templates?type=political')}>
  <Users size={24} color="#DC2626" />
  <Text style={styles.actionText}>Political Banner</Text>
</TouchableOpacity>


        </View>
      </View>

      {/* Promo / Recent Templates */}
      <View style={styles.recentSection}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Templates</Text>
          <TouchableOpacity onPress={() => router.push('/templates')}>
  <Text style={styles.viewAllText}>View All</Text>
</TouchableOpacity>
  
        
        </View>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.templatesScroll}>
          {/*}
          {recentTemplates.map((template) => (
            <TouchableOpacity key={template.id} style={styles.templateCard}>
              <Image source={{ uri: template.image }} style={styles.templateImage} />
              <View style={styles.templateInfo}>
                <Text style={styles.templateTitle}>{template.title}</Text>
                <Text style={styles.templateType}>{template.type}</Text>
              </View>
            </TouchableOpacity>
          ))}  */}

{recentTemplates.map((template) => (
  <TouchableOpacity
    key={template.id}
    style={styles.templateCard}
    onPress={() =>
      router.push({
        pathname: '/edit-banner',
        params: { templateId: template.id }
      })
    }>
    <Image source={{ uri: template.image }} style={styles.templateImage} />
    <View style={styles.templateInfo}>
      <Text style={styles.templateTitle}>{template.title}</Text>
      <Text style={styles.templateType}>{template.type}</Text>
    </View>
  </TouchableOpacity>
))}



        </ScrollView>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#FFFFFF',
  },
  welcomeText: {
    fontSize: 14,
    color: '#6B7280',
  },
  nameText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  upgradeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  upgradeText: {
    color: '#D97706',
    fontSize: 12,
    fontWeight: '600',
  },
  statsContainer: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
    backgroundColor: '#1E40AF',
    borderRadius: 2,
  },
  quickActions: {
    padding: 20,
  },
  actionGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 8,
    textAlign: 'center',
  },
  recentSection: {
    padding: 20,
    paddingBottom: 100,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  viewAllText: {
    fontSize: 14,
    color: '#1E40AF',
    fontWeight: '600',
  },
  templatesScroll: {
    marginLeft: -20,
    paddingLeft: 20,
  },
  templateCard: {
    width: 140,
    marginRight: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  templateImage: {
    width: '100%',
    height: 100,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  templateInfo: {
    padding: 12,
  },
  templateTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 4,
  },
  templateType: {
    fontSize: 10,
    color: '#6B7280',
    textTransform: 'capitalize',
  },
});
