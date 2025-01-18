import React, { useState } from 'react';
import { useEffect } from 'react';
import { 
  View, 
  Text, 
  SafeAreaView, 
  ScrollView, 
  Button,
  TouchableOpacity, 
  StyleSheet 
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Wallet } from 'lucide-react-native';
import { getInvestorDetails, Investor, Pool, getPool } from '@/api/core';
const App = () => {
  const [selectedTab, setSelectedTab] = useState('home');
  const [investorDetails, setInvestorDetails] = useState({} as Investor);
  const [poolDetails, setPoolDetails] = useState({} as Pool);
  const expectedReturns = '20,000'
  const returns = (poolDetails.current_nav-1)*100;
  useEffect(()=>{
    async function makeCalls(){
      const investordetails = await getInvestorDetails();
      console.log("investor", investorDetails);
      const pooldetails = await getPool();
      console.log(pooldetails);
      setPoolDetails(pooldetails);
      setInvestorDetails(investordetails);
    }
    makeCalls();
  },[]);

  const poolData = {
    totalInvestment: poolDetails.amount,
    netAssetValue: poolDetails.current_nav,
    returns: `${returns}%`,
    investors: poolDetails.investors
  };

  const recentActivities = [
    { type: 'investment', amount: '₹10,000', user: 'Rahul S.', time: '2 hours ago' },
    { type: 'loan', amount: '₹50,000', user: 'Small Business Ltd.', time: '5 hours ago' },
    { type: 'return', amount: '₹2,500', user: 'Monthly Returns', time: '1 day ago' }
  ];

  const getActivityColor = (type:string) => {
    switch(type) {
      case 'investment': return '#22C55E';
      case 'loan': return '#3B82F6';
      case 'return': return '#EAB308';
      default: return '#6B7280';
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Header */}
      {/* <Button
      title="Go to Jane's profile"
      onPress={() =>
        navigation.navigate('Profile', {name: 'Jane'})
      }
    /> */}

      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>FundSathi</Text>
          <Text style={styles.headerSubtitle}>Welcome back, Investor</Text>
        </View>
        <View style={styles.headerRight}>
          <Feather name="bell" size={24} color="#4B5563" />
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>RS</Text>
          </View>
        </View>
      </View>

      {/* Main Content */}
      <ScrollView style={styles.content}>
        {/* Investment Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Your Investment</Text>
            <Text style={styles.statValue}>₹{investorDetails.total_invested}</Text>
            <Text style={styles.statGrowth}>+2.5% this month</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statLabel}>Shares</Text>
            <Text style={styles.statValue}>{investorDetails.shares}</Text>
            <Text style={[styles.statGrowth, { color: '#3B82F6' }]}>12.5% APR</Text>
          </View>
        </View>

        {/* Active Pool Details */}
        <View style={styles.poolCard}>
          <Text style={styles.sectionTitle}>Active Investment Pool</Text>
          <View style={styles.poolGrid}>
            {Object.entries(poolData).map(([key, value]) => (
              <View key={key} style={styles.poolItem}>
                <Text style={styles.poolLabel}>
                  {key.split(/(?=[A-Z])/).join(' ')}
                </Text>
                <Text style={styles.poolValue}>{value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Recent Activities */}
        <View style={styles.activitiesCard}>
          <Text style={styles.sectionTitle}>Recent Activities</Text>
          {recentActivities.map((activity, index) => (
            <View key={index} style={styles.activityItem}>
              <View style={styles.activityLeft}>
                <View style={[styles.activityIcon, { backgroundColor: `${getActivityColor(activity.type)}20` }]}>
                  <Wallet 
                    size={20} 
                    color={getActivityColor(activity.type)} 
                  />
                </View>
                <View>
                  <Text style={styles.activityUser}>{activity.user}</Text>
                  <Text style={styles.activityTime}>{activity.time}</Text>
                </View>
              </View>
              <Text style={[styles.activityAmount, { color: getActivityColor(activity.type) }]}>
                {activity.amount}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: 'white',
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#DBEAFE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2563EB',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  statLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginTop: 4,
  },
  statGrowth: {
    fontSize: 12,
    color: '#22C55E',
    marginTop: 2,
  },
  poolCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  poolGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  poolItem: {
    width: '45%',
  },
  poolLabel: {
    fontSize: 14,
    color: '#6B7280',
    textTransform: 'capitalize',
  },
  poolValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 4,
  },
  activitiesCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  activityLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activityUser: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1F2937',
  },
  activityTime: {
    fontSize: 14,
    color: '#6B7280',
  },
  activityAmount: {
    fontSize: 16,
    fontWeight: '500',
  },
 
});

export default App;