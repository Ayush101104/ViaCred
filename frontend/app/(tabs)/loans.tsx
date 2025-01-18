import React, { useState } from 'react';
import { 
  View, 
  Text, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity, 
  StyleSheet,
  Modal
} from 'react-native';
import {
  IndianRupee,
  CalendarDays,
  ArrowDownCircle,
  ArrowUpCircle,
  Clock,
  AlertCircle,
  CheckCircle2,
  ChevronRight
} from 'lucide-react-native';

const BorrowerScreen = () => {
  const [showLoanModal, setShowLoanModal] = useState(false);

  const loanDetails = {
    totalLoanAmount: '2,50,000',
    remainingAmount: '1,75,000',
    nextInstallment: '12,500',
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

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Loan Management</Text>
      </View>

      <ScrollView style={styles.content}>
        
        <View style={styles.summaryCard}>
          <View style={styles.summaryHeader}>
            <Text style={styles.summaryTitle}>Current Loan</Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>Active</Text>
            </View>
          </View>

          <View style={styles.amountContainer}>
            <Text style={styles.loanAmount}>₹{loanDetails.totalLoanAmount}</Text>
          </View>

          <View style={styles.progressBar}>
            <View style={[styles.progress, { width: `${(loanDetails.completedInstallments / loanDetails.totalInstallments) * 100}%` }]} />
          </View>

          <View style={styles.installmentInfo}>
            <Text style={styles.infoLabel}>{loanDetails.completedInstallments} of {loanDetails.totalInstallments} installments paid</Text>
            <Text style={styles.interestRate}>{loanDetails.interestRate} p.a.</Text>
          </View>
        </View>

        
        <View style={styles.paymentCard}>
          <View style={styles.paymentHeader}>
            <Text style={styles.paymentTitle}>Next Payment Due</Text>
            <View style={styles.dueDateContainer}>
              <CalendarDays size={16} color="#DC2626" />
              <Text style={styles.dueDate}>{loanDetails.nextDueDate}</Text>
            </View>
          </View>

          <View style={styles.paymentAmount}>
            <Text style={styles.amountLabel}>Amount Due:</Text>
            <Text style={styles.amount}>₹{loanDetails.nextInstallment}</Text>
          </View>

          <TouchableOpacity style={styles.payButton}>
            <Text style={styles.payButtonText}>Pay Installment</Text>
          </TouchableOpacity>
        </View>

        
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
                    {transaction.type === 'paid' ? 'Installment Paid' : 'Loan Received'}
                  </Text>
                  <Text style={styles.transactionDate}>{transaction.date}</Text>
                </View>
              </View>
              <View style={styles.transactionRight}>
                <Text style={styles.transactionAmount}>₹{transaction.amount}</Text>
                {transaction.installmentNo && (
                  <Text style={styles.installmentNumber}>{transaction.installmentNumber}</Text>
                )}
              </View>
            </View>
          ))}
        </View>

        {/* Apply for New Loan */}
        <TouchableOpacity 
          style={styles.applyButton}
          onPress={() => setShowLoanModal(true)}
        >
          <Text style={styles.applyButtonText}>Apply for New Loan</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Loan Application Modal */}
      <Modal
        visible={showLoanModal}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Apply for New Loan</Text>
            {/* Add loan application form here */}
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
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: 'white',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  summaryCard: {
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
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  statusBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 16,
  },
  statusText: {
    color: '#16A34A',
    fontSize: 12,
    fontWeight: '500',
  },
  amountContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 16,
  },
  loanAmount: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  progressBar: {
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    marginBottom: 8,
  },
  progress: {
    height: '100%',
    backgroundColor: '#2563EB',
    borderRadius: 2,
  },
  installmentInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    fontSize: 14,
    color: '#6B7280',
  },
  interestRate: {
    fontSize: 14,
    fontWeight: '500',
    color: '#2563EB',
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
    fontSize: 16,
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
  amountLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  amount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  payButton: {
    backgroundColor: '#2563EB',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  payButtonText: {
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
  applyButton: {
    backgroundColor: '#16A34A',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 24,
  },
  applyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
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
});

export default BorrowerScreen;