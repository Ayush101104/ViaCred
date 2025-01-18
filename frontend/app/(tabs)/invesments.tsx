import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Modal,
  TextInput
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LineChart } from 'react-native-chart-kit';
import {
  ArrowDownCircle,
  ArrowUpCircle,
} from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
const NumberInput = ({
  value,
  onChangeText,
  placeholder = "Enter number",
  style
}) => {
  const handleChange = (text) => {
    // Only allow numbers
    const numericValue = text.replace(/[^0-9]/g, '');
    onChangeText(numericValue);
  };

  return (
    <TextInput
      style={[styles.input, style]}
      value={value}
      onChangeText={handleChange}
      placeholder={placeholder}
      keyboardType="numeric"
    />
  );
};

const App = () => {
  const [selectedTab, setSelectedTab] = useState('invest');
  const [showLoanModal, setShowLoanModal] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('1M');

const TimePeriodSelector = () => {
  const periods = ['1D', '1W', '1M', '3M', '1Y'];
  
  return (
    <View style={styles.periodSelector}>
      {periods.map((period) => (
        <TouchableOpacity
          key={period}
          style={[
            styles.periodButton,
            selectedPeriod === period && styles.selectedPeriodButton
          ]}
          onPress={() => setSelectedPeriod(period)}
        >
          <Text style={[
            styles.periodButtonText,
            selectedPeriod === period && styles.selectedPeriodButtonText
          ]}>
            {period}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};
  // Mock data for the chart
  const performanceData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      data: [10.2, 11.5, 10.8, 12.3, 11.9, 12.5]
    }]
  };

  const loanDetails = {
    totalLoanAmount: '2,50,000',
    remainingAmount: '1,75,000',
    nextInstallment: '2,25,000',
    nextDueDate: '28 Jan 2024',
    totalInstallments: 24,
    completedInstallments: 6,
    interestRate: '12%'
  };

  const transactions = [
    {
      type: 'paid',
      amount: '12,500',
      date: '18 Dec 2023',
      status: 'completed',
    },
    {
      type: 'paid',
      amount: '12,500',
      date: '18 Nov 2023',
      status: 'completed',
    },
    {
      type: 'received',
      amount: '2,50,000',
      date: '18 Jun 2023',
      status: 'loan_received',
      installmentNo: null
    }
  ];

  const InvestScreen = () => (
    <ScrollView style={styles.investContainer}>
      {/* Performance Chart Card */}
      <View style={styles.chartCard}>
        <View style={styles.chartHeader}>
          <Text style={styles.chartTitle}>Returns Performance</Text>
        </View>
        <TimePeriodSelector />
 
        <LineChart
          data={performanceData}
          width={Dimensions.get('window').width - 48}
          height={220}
          chartConfig={{
            backgroundColor: '#ffffff',
            backgroundGradientFrom: '#ffffff',
            backgroundGradientTo: '#ffffff',
            decimalPlaces: 1,
            color: (opacity = 1) => `rgba(37, 99, 235, ${opacity})`,
            style: {
              borderRadius: 16
            }
          }}
          bezier
          style={styles.chart}
        />
      </View>

      {/* Next Payment Card */}
      <View style={styles.paymentCard}>
        <View style={styles.paymentHeader}>
          <Text style={styles.paymentTitle}>Total Amount Invested</Text>
          <View style={styles.dueDateContainer}>
            <Feather name="calendar" size={16} color="#DC2626" />
            <Text style={styles.dueDate}>{loanDetails.nextDueDate}</Text>
          </View>
        </View>

        <View style={styles.paymentAmount}>
          <Text style={styles.amount}>₹{loanDetails.nextInstallment}</Text>
        </View>

        {/* Side by side buttons */}
        <View style={styles.paymentButtonsContainer}>
          <TouchableOpacity 
            style={[styles.paymentButton, styles.investButton]}
            onPress={() => setShowLoanModal(true)}
          >
            <Text style={styles.paymentButtonText}>Invest Funds</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.paymentButton, styles.withdrawButton]}
          >
            <Text style={styles.paymentButtonText}>Withdrawal</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Transaction History */}
      <View style={styles.transactionSection}>
        <Text style={styles.sectionTitle}>Transaction History</Text>
        
        {transactions.map((transaction, index) => (
          <View key={index} style={styles.transactionCard}>
            <View style={styles.transactionLeft}>
              {transaction.type === 'paid' ? (
                <ArrowUpCircle size={24} color="#16A34A" />
              ) : (
                <ArrowDownCircle size={24} color="#2563EB" />
              )}
              <View>
                <Text style={styles.transactionType}>
                  {transaction.type === 'paid' ? 'Amount Credited ' : 'Amount Debited'}
                </Text>
                <Text style={styles.transactionDate}>{transaction.date}</Text>
              </View>
            </View>
            <View style={styles.transactionRight}>
              <Text style={styles.transactionAmount}>₹{transaction.amount}</Text>
              {transaction.installmentNo && (
                <Text style={styles.installmentNumber}>#{transaction.installmentNo}</Text>
              )}
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Header */}
      <View style={[styles.header]}>
        <Text style={styles.headerTitle}>Investments</Text>
      </View>



      {/* Main Content */}
      {selectedTab === 'invest' ? <InvestScreen /> : <View><Text>Other screens...</Text></View>}

      {/* Bottom Navigation */}
      

      {/* Loan Application Modal */}
      <Modal
        visible={showLoanModal}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add Money to Pool</Text>
            <TouchableOpacity 
              style={styles.addFundsButton}
              onPress={() =>{} }
            >
              <NumberInput value={20} onChangeText={()=>{}} placeholder='hello' style={styles}/>
              <Text style={styles.closeButtonText}>Add</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setShowLoanModal(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
    padding: 10,
    width: '100%',
    fontSize: 16,
  },
    periodSelector: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 4,
    justifyContent: "space-between"
  },
  periodButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  selectedPeriodButton: {
    backgroundColor: '#2563EB',
  },
  periodButtonText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  selectedPeriodButtonText: {
    color: '#FFFFFF',
  },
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
  investContainer: {
    flex: 1,
    padding: 16,
  },
  chartCard: {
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
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  /*periodSelector: {
    flexDirection: 'row',
    alignItems: 'center',
  },*/
  periodText: {
    fontSize: 14,
    color: '#6B7280',
    marginRight: 4,
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  paymentCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  paymentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  paymentTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#1F2937',
  },
  dueDateContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  dueDate: {
    fontSize: 14,
    color: '#DC2626',
  },
  paymentAmount: {
    marginBottom: 16,
  },
  amount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  paymentButtonsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  paymentButton: {
    flex: 1,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  investButton: {
    backgroundColor: '#16A34A',
  },
  withdrawButton: {
    backgroundColor: '#2563EB',
  },
  paymentButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  transactionSection: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  transactionCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  transactionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  transactionType: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1F2937',
  },
  transactionDate: {
    fontSize: 14,
    color: '#6B7280',
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1F2937',
  },
  installmentNumber: {
    fontSize: 12,
    color: '#6B7280',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 16,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  navItem: {
    alignItems: 'center',
  },
  navLabel: {
    fontSize: 12,
    marginTop: 4,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    minHeight: '50%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 16,
  },
  closeButton: {
    backgroundColor: '#EF4444',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
  },
  addFundsButton: {
    backgroundColor: '#16A34A',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
});

export default App;