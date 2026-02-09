import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';

export default function EarningsScreen({ navigation }) {
  const [earnings] = useState({
    totalEarnings: 2450.00,
    thisMonth: 850.00,
    pending: 320.00,
    available: 530.00,
  });

  const [transactions] = useState([
    {
      id: 1,
      type: 'payment',
      project: 'React Native App Development',
      amount: 500.00,
      date: '2024-01-15',
      status: 'completed',
    },
    {
      id: 2,
      type: 'payment',
      project: 'UI/UX Design Project',
      amount: 350.00,
      date: '2024-01-12',
      status: 'completed',
    },
    {
      id: 3,
      type: 'pending',
      project: 'WordPress Website',
      amount: 320.00,
      date: '2024-01-10',
      status: 'pending',
    },
    {
      id: 4,
      type: 'payment',
      project: 'Logo Design',
      amount: 180.00,
      date: '2024-01-08',
      status: 'completed',
    },
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return '#27ae60';
      case 'pending': return '#f39c12';
      case 'failed': return '#e74c3c';
      default: return '#95a5a6';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return '✅';
      case 'pending': return '⏳';
      case 'failed': return '❌';
      default: return '❓';
    }
  };

  const handleWithdraw = () => {
    if (earnings.available <= 0) {
      Alert.alert('No Funds Available', 'You don\'t have any funds available for withdrawal.');
      return;
    }

    Alert.alert(
      '💳 Withdraw Funds',
      `Withdraw $${earnings.available.toFixed(2)} to your bank account?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Withdraw', 
          onPress: () => Alert.alert(
            'Withdrawal Initiated! 🎉',
            `$${earnings.available.toFixed(2)} will be transferred to your bank account within 1-3 business days.`
          )
        }
      ]
    );
  };

  const handleGenerateReport = () => {
    Alert.alert(
      '📊 Generate Report',
      'What type of earnings report would you like?',
      [
        { text: 'This Month', onPress: () => Alert.alert('Report Generated', 'Monthly earnings report has been sent to your email.') },
        { text: 'This Year', onPress: () => Alert.alert('Report Generated', 'Annual earnings report has been sent to your email.') },
        { text: 'Custom Range', onPress: () => Alert.alert('Custom Report', 'Custom date range feature coming soon!') },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>💰 Earnings</Text>
        <Text style={styles.subtitle}>Track your freelance income</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.mainStat}>
          <Text style={styles.mainStatLabel}>Total Earnings</Text>
          <Text style={styles.mainStatValue}>${earnings.totalEarnings.toFixed(2)}</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>${earnings.thisMonth.toFixed(2)}</Text>
            <Text style={styles.statLabel}>This Month</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: '#f39c12' }]}>${earnings.pending.toFixed(2)}</Text>
            <Text style={styles.statLabel}>Pending</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={[styles.statValue, { color: '#27ae60' }]}>${earnings.available.toFixed(2)}</Text>
            <Text style={styles.statLabel}>Available</Text>
          </View>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.withdrawButton} onPress={handleWithdraw}>
          <Text style={styles.withdrawButtonText}>💳 Withdraw Funds</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.reportButton} onPress={handleGenerateReport}>
          <Text style={styles.reportButtonText}>📊 Generate Report</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.transactionsContainer}>
        <Text style={styles.sectionTitle}>Recent Transactions</Text>
        
        {transactions.map((transaction) => (
          <View key={transaction.id} style={styles.transactionCard}>
            <View style={styles.transactionHeader}>
              <Text style={styles.transactionProject}>{transaction.project}</Text>
              <Text style={[styles.transactionAmount, { color: getStatusColor(transaction.status) }]}>
                ${transaction.amount.toFixed(2)}
              </Text>
            </View>
            
            <View style={styles.transactionFooter}>
              <Text style={styles.transactionDate}>{transaction.date}</Text>
              <View style={styles.statusContainer}>
                <Text style={styles.statusIcon}>{getStatusIcon(transaction.status)}</Text>
                <Text style={[styles.statusText, { color: getStatusColor(transaction.status) }]}>
                  {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.insightsContainer}>
        <Text style={styles.sectionTitle}>📈 Insights</Text>
        <View style={styles.insightCard}>
          <Text style={styles.insightText}>
            🎯 You're earning 15% more than last month! Keep up the great work.
          </Text>
        </View>
        <View style={styles.insightCard}>
          <Text style={styles.insightText}>
            💡 Tip: Complete pending projects to increase your available balance.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  header: {
    backgroundColor: '#27ae60',
    padding: 30,
    paddingTop: 60,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
  },
  statsContainer: {
    padding: 15,
  },
  mainStat: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  mainStatLabel: {
    fontSize: 16,
    color: '#7f8c8d',
    marginBottom: 5,
  },
  mainStatValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#27ae60',
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    flex: 0.32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3498db',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#7f8c8d',
    textAlign: 'center',
  },
  actionsContainer: {
    flexDirection: 'row',
    padding: 15,
    justifyContent: 'space-between',
  },
  withdrawButton: {
    backgroundColor: '#27ae60',
    padding: 15,
    borderRadius: 10,
    flex: 0.48,
    alignItems: 'center',
  },
  withdrawButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  reportButton: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    flex: 0.48,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3498db',
  },
  reportButtonText: {
    color: '#3498db',
    fontSize: 16,
    fontWeight: '600',
  },
  transactionsContainer: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 15,
  },
  transactionCard: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  transactionProject: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2c3e50',
    flex: 1,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  transactionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  transactionDate: {
    fontSize: 12,
    color: '#95a5a6',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIcon: {
    marginRight: 5,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  insightsContainer: {
    padding: 15,
  },
  insightCard: {
    backgroundColor: '#e8f5e8',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#27ae60',
  },
  insightText: {
    fontSize: 14,
    color: '#2c3e50',
    lineHeight: 18,
  },
});