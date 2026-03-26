import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Alert, Linking } from 'react-native';
import Animated, { FadeInDown, ZoomIn } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Button } from '../components';
import { useGameStore } from '../store/gameStore';

export const RateUsScreen: React.FC = () => {
  const theme = useGameStore((state) => state.theme);
  const [rating, setRating] = useState(0);
  const [hasRated, setHasRated] = useState(false);

  const handleStarPress = async (star: number) => {
    if (hasRated) return;
    
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setRating(star);
  };

  const handleSubmitRating = async () => {
    if (rating === 0) {
      Alert.alert('Oops!', 'Please select a star rating first.');
      return;
    }
    
    await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setHasRated(true);
    
    if (rating >= 4) {
      Alert.alert(
        'Thank you! ⭐',
        'We really appreciate your support! Would you like to rate us on the store?',
        [
          { text: 'Later', style: 'cancel' },
          { 
            text: 'Rate Now', 
            onPress: () => {
              // In production, this would open the app store
              Alert.alert('Store Link', 'This would open the app store in production.');
            }
          },
        ]
      );
    } else {
      Alert.alert(
        'We\'re Sorry! 😔',
        'We\'d love to hear how we can improve. Please send us your feedback!',
        [{ text: 'OK' }]
      );
    }
  };

  const handleResetRating = () => {
    setRating(0);
    setHasRated(false);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.content}>
        <Animated.View 
          entering={FadeInDown.duration(600).springify()}
          style={styles.headerContainer}
        >
          <Text style={styles.appIcon}>⭐</Text>
          <Text style={[styles.title, { color: theme.colors.text }]}>
            Rate Us
          </Text>
          <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>
            Enjoying Spin Bottle? Let us know!
          </Text>
        </Animated.View>

        <Animated.View 
          entering={FadeInDown.duration(600).delay(200).springify()}
          style={[styles.starsContainer, { backgroundColor: theme.colors.card }]}
        >
          <View style={styles.starsRow}>
            {[1, 2, 3, 4, 5].map((star) => (
              <TouchableOpacity
                key={star}
                onPress={() => handleStarPress(star)}
                disabled={hasRated}
                activeOpacity={0.7}
              >
                <Animated.Text
                  entering={ZoomIn.duration(300).delay(star * 50)}
                  style={[
                    styles.star,
                    { color: star <= rating ? '#FFD700' : theme.colors.border },
                  ]}
                >
                  {star <= rating ? '★' : '☆'}
                </Animated.Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <Text style={[styles.ratingText, { color: theme.colors.text }]}>
            {rating === 0 && 'Tap to rate'}
            {rating === 1 && 'Poor 😞'}
            {rating === 2 && 'Fair 😐'}
            {rating === 3 && 'Good 🙂'}
            {rating === 4 && 'Great 😊'}
            {rating === 5 && 'Excellent 🤩'}
          </Text>
        </Animated.View>

        <Animated.View 
          entering={FadeInDown.duration(600).delay(400).springify()}
          style={styles.buttonContainer}
        >
          {hasRated ? (
            <Button 
              title="Rate Again" 
              onPress={handleResetRating}
              variant="outline"
              size="large"
              style={styles.button}
            />
          ) : (
            <Button 
              title="Submit Rating" 
              onPress={handleSubmitRating}
              size="large"
              style={styles.button}
            />
          )}
        </Animated.View>

        <Animated.View 
          entering={FadeInDown.duration(600).delay(500).springify()}
          style={[styles.feedbackCard, { backgroundColor: theme.colors.card }]}
        >
          <Text style={[styles.feedbackTitle, { color: theme.colors.text }]}>
            Send Us Feedback
          </Text>
          <Text style={[styles.feedbackText, { color: theme.colors.textSecondary }]}>
            Have a suggestion or found a bug? We'd love to hear from you!
          </Text>
          <Button 
            title="Send Feedback" 
            onPress={() => Alert.alert('Feedback', 'This would open a feedback form in production.')}
            variant="secondary"
            size="small"
            style={styles.feedbackButton}
          />
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  headerContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  appIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 16,
    marginTop: 8,
  },
  starsContainer: {
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
  },
  starsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  star: {
    fontSize: 48,
  },
  ratingText: {
    fontSize: 18,
    fontWeight: '600',
  },
  buttonContainer: {
    marginTop: 24,
  },
  button: {
    width: '100%',
  },
  feedbackCard: {
    borderRadius: 16,
    padding: 20,
    marginTop: 24,
    alignItems: 'center',
  },
  feedbackTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  feedbackText: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 16,
  },
  feedbackButton: {
    minWidth: 150,
  },
});
