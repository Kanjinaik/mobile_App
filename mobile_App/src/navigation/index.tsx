import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { ActivityIndicator, View } from 'react-native';
import Logo from '../components/Logo';
import { useAuth } from '../context/AuthContext';
import AddListingScreen from '../screens/AddListingScreen';
import FeedScreen from '../screens/FeedScreen';
import LoginScreen from '../screens/LoginScreen';
import MyListingsScreen from '../screens/MyListingsScreen';
import PackagesScreen from '../screens/PackagesScreen';
import ProfileScreen from '../screens/ProfileScreen';
import RegisterScreen from '../screens/RegisterScreen';
import WishlistScreen from '../screens/WishlistScreen';
import { colors } from '../theme';
import { AuthStackParamList, ProfileStackParamList, RootTabParamList } from './types';

const AuthStack = createNativeStackNavigator<AuthStackParamList>();
const Tab = createBottomTabNavigator<RootTabParamList>();
const ProfileStack = createNativeStackNavigator<ProfileStackParamList>();

const headerOptions = {
  headerTitle: () => <Logo />,
  headerTitleAlign: 'center' as const,
  headerStyle: { backgroundColor: colors.card },
};

function AuthNavigator() {
  return (
    <AuthStack.Navigator screenOptions={{ headerShown: false }}>
      <AuthStack.Screen name="Login" component={LoginScreen} />
      <AuthStack.Screen name="Register" component={RegisterScreen} />
    </AuthStack.Navigator>
  );
}

function ImagesFeed() {
  return <FeedScreen type="image" />;
}

function VideosFeed() {
  return <FeedScreen type="video" />;
}

function ProfileNavigator() {
  return (
    <ProfileStack.Navigator screenOptions={headerOptions}>
      <ProfileStack.Screen name="ProfileHome" component={ProfileScreen} options={{ headerTitle: () => <Logo /> }} />
      <ProfileStack.Screen name="MyListings" component={MyListingsScreen} options={{ title: 'My Listings' }} />
      <ProfileStack.Screen name="Wishlist" component={WishlistScreen} options={{ title: 'Wishlist' }} />
      <ProfileStack.Screen name="Packages" component={PackagesScreen} options={{ title: 'Packages' }} />
    </ProfileStack.Navigator>
  );
}

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        ...headerOptions,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarIcon: ({ color, size }) => {
          const icons: Record<keyof RootTabParamList, keyof typeof Ionicons.glyphMap> = {
            Images: 'images',
            Videos: 'videocam',
            Add: 'add-circle',
            Profile: 'person',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Images" component={ImagesFeed} />
      <Tab.Screen name="Videos" component={VideosFeed} />
      <Tab.Screen name="Add" component={AddListingScreen} options={{ title: 'Add Listing' }} />
      <Tab.Screen name="Profile" component={ProfileNavigator} options={{ headerShown: false }} />
    </Tab.Navigator>
  );
}

export default function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>{user ? <TabNavigator /> : <AuthNavigator />}</NavigationContainer>
  );
}
