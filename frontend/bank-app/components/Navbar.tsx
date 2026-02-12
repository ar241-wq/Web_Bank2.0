import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';

const Navbar = () => {
  const navItems = [
    { id: 1, label: 'Dashboard', icon: '📊' },
    { id: 2, label: 'Transfer', icon: '💸' },
    { id: 3, label: 'Cards', icon: '💳' },
    { id: 4, label: 'Bills', icon: '📄' },
    { id: 5, label: 'Savings', icon: '🏦' },
    { id: 6, label: 'Loans', icon: '📈' },
    { id: 7, label: 'Support', icon: '🆘' },
    { id: 8, label: 'Settings', icon: '⚙️' },
  ];

  return (
    <View style={styles.container}>
      {/* Header with Bank Name */}
      <View style={styles.header}>
        <View style={styles.bankNameContainer}>
          <Text style={styles.bankIcon}>🏦</Text>
          <View>
            <Text style={styles.bankName}>WebBank</Text>
            <Text style={styles.bankSubtitle}>Digital Banking</Text>
          </View>
        </View>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.iconText}>🔔</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.iconButton}>
            <Text style={styles.iconText}>👤</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Navigation Badges/Buttons */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.navScroll}
        contentContainerStyle={styles.navContent}
      >
        {navItems.map((item) => (
          <TouchableOpacity key={item.id} style={styles.navBadge}>
            <View style={styles.badgeContent}>
              <Text style={styles.badgeIcon}>{item.icon}</Text>
              <Text style={styles.badgeLabel}>{item.label}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Quick Stats Bar */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Balance</Text>
          <Text style={styles.statValue}>$5,240.50</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Cards</Text>
          <Text style={styles.statValue}>3</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statLabel}>Transactions</Text>
          <Text style={styles.statValue}>24</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1e40af',
    paddingTop: 16,
    paddingBottom: 16,
  },
  header: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#1e3a8a',
  },
  bankNameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bankIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  bankName: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  bankSubtitle: {
    color: '#93c5fd',
    fontSize: 12,
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 8,
  },
  iconButton: {
    backgroundColor: '#3b82f6',
    borderRadius: 20,
    padding: 8,
  },
  iconText: {
    fontSize: 18,
  },
  navScroll: {
    paddingHorizontal: 8,
    marginTop: 12,
  },
  navContent: {
    paddingHorizontal: 8,
  },
  navBadge: {
    marginRight: 12,
    backgroundColor: '#3b82f6',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  badgeContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  badgeIcon: {
    fontSize: 16,
  },
  badgeLabel: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  statsContainer: {
    paddingHorizontal: 16,
    marginTop: 16,
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#1e3a8a',
    borderRadius: 8,
    paddingVertical: 12,
  },
  statItem: {
    alignItems: 'center',
  },
  statLabel: {
    color: '#93c5fd',
    fontSize: 12,
    marginBottom: 4,
  },
  statValue: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Navbar;
