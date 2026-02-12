import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledScrollView = styled(ScrollView);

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
    <StyledView className="bg-gradient-to-r from-blue-600 to-blue-800 pt-4 pb-4">
      {/* Header with Bank Name */}
      <StyledView className="px-4 pb-4 flex-row items-center justify-between border-b border-blue-500 pb-4">
        <StyledView className="flex-row items-center">
          <StyledText className="text-white text-2xl font-bold mr-2">🏦</StyledText>
          <StyledView>
            <StyledText className="text-white text-xl font-bold">WebBank</StyledText>
            <StyledText className="text-blue-100 text-xs">Digital Banking</StyledText>
          </StyledView>
        </StyledView>
        <StyledView className="flex-row gap-2">
          <StyledTouchableOpacity className="bg-blue-500 rounded-full p-2">
            <StyledText className="text-white text-lg">🔔</StyledText>
          </StyledTouchableOpacity>
          <StyledTouchableOpacity className="bg-blue-500 rounded-full p-2">
            <StyledText className="text-white text-lg">👤</StyledText>
          </StyledTouchableOpacity>
        </StyledView>
      </StyledView>

      {/* Navigation Badges/Buttons */}
      <StyledScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="px-2"
        contentContainerStyle={{ paddingHorizontal: 8 }}
      >
        {navItems.map((item) => (
          <StyledTouchableOpacity
            key={item.id}
            className="mr-3 mt-3 bg-blue-500 rounded-full px-4 py-2 active:bg-blue-400"
          >
            <StyledView className="flex-row items-center gap-1">
              <StyledText className="text-lg">{item.icon}</StyledText>
              <StyledText className="text-white text-sm font-semibold">
                {item.label}
              </StyledText>
            </StyledView>
          </StyledTouchableOpacity>
        ))}
      </StyledScrollView>

      {/* Quick Stats Bar */}
      <StyledView className="px-4 mt-4 flex-row justify-around bg-blue-700 rounded-lg py-3">
        <StyledView className="items-center">
          <StyledText className="text-blue-200 text-xs">Balance</StyledText>
          <StyledText className="text-white text-lg font-bold">$5,240.50</StyledText>
        </StyledView>
        <StyledView className="items-center">
          <StyledText className="text-blue-200 text-xs">Cards</StyledText>
          <StyledText className="text-white text-lg font-bold">3</StyledText>
        </StyledView>
        <StyledView className="items-center">
          <StyledText className="text-blue-200 text-xs">Transactions</StyledText>
          <StyledText className="text-white text-lg font-bold">24</StyledText>
        </StyledView>
      </StyledView>
    </StyledView>
  );
};

export default Navbar;
