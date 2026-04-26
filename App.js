import { useMemo, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

const initialExercises = [
  {
    id: '1',
    name: 'Running',
    description:
      'Running is a cardio exercise that involves moving at a steady or fast pace on foot to improve stamina, heart health, and overall fitness.',
    imageUrl:
      'https://img.freepik.com/free-photo/young-happy-sportswoman-running-road-morning-copy-space_637285-3758.jpg',
    completed: false,
  },
  {
    id: '2',
    name: 'Yoga',
    description:
      'Yoga is a practice that combines breathing, stretching, and meditation to improve flexibility, strength, and mental calmness.',
    imageUrl:
      'https://cdn.pixabay.com/photo/2024/09/06/15/06/yoga-9027709_1280.jpg',
    completed: false,
  },
  {
    id: '3',
    name: 'Pushups',
    description:
      'A bodyweight exercise that strengthens the chest, shoulders, arms, and core.',
    imageUrl:
      'https://media.istockphoto.com/id/1449066108/photo/a-woman-athlete-stands-in-a-plank-on-the-sports-ground-during-a-workout.jpg?s=612x612&w=0&k=20&c=R4Qz1zyYkhO05gjGRtLt8gPZJtuy6vnnYJsthFfdJbQ=',
    completed: false,
  },
];

function HomeScreen({ navigation, exercises, onToggleCompleted }) {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Today&apos;s Exercises</Text>
        <View style={styles.headerButtons}>
          <Pressable
            style={styles.smallButton}
            onPress={() => navigation.navigate('Quotes')}
          >
            <Text style={styles.buttonText}>Quotes</Text>
          </Pressable>
          <Pressable
            style={styles.smallButton}
            onPress={() => navigation.navigate('Completed')}
          >
            <Text style={styles.buttonText}>Completed</Text>
          </Pressable>
        </View>
      </View>

      <FlatList
  data={exercises}
  keyExtractor={(item) => item.id}
  contentContainerStyle={styles.listContainer}
  renderItem={({ item }) => (
    <Pressable
      style={styles.exerciseCard}
      onPress={() =>
        navigation.navigate('Exercise Detail', { exerciseId: item.id })
      }
    >
      <Image
        source={{ uri: item.imageUrl }}
        style={styles.cardImage}
      />

      <View style={{ flex: 1 }}>
        <View style={styles.row}>
          <Text style={styles.exerciseName}>
            {item.name}
          </Text>

          <Pressable
            style={[
              styles.completeBadge,
              item.completed && styles.completeBadgeDone,
            ]}
            onPress={() => onToggleCompleted(item.id)}
          >
            <Text style={styles.badgeText}>
              {item.completed ? 'Done ✓' : 'Mark Done'}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.exerciseDescription} numberOfLines={2}>
          {item.description}
        </Text>
      </View>
    </Pressable>
  )}
/>

      <Pressable
        style={styles.primaryButton}
        onPress={() => navigation.navigate('Add Exercise')}
      >
        <Text style={styles.buttonText}>+ Add Custom Exercise</Text>
      </Pressable>
    </SafeAreaView>
  );
}

function ExerciseDetailScreen({ route, exercises, onToggleCompleted }) {
  const { exerciseId } = route.params;
  const exercise = exercises.find((item) => item.id === exerciseId);

  if (!exercise) {
    return (
      <View style={styles.centered}>
        <Text style={styles.title}>Exercise not found.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <Image source={{ uri: exercise.imageUrl }} style={styles.exerciseImage} />
      <Text style={styles.title}>{exercise.name}</Text>
      <Text style={styles.detailText}>{exercise.description}</Text>
      <Pressable
        style={[styles.primaryButton, exercise.completed && styles.doneButton]}
        onPress={() => onToggleCompleted(exercise.id)}
      >
        <Text style={styles.buttonText}>
          {exercise.completed ? 'Completed' : 'Mark as Completed'}
        </Text>
      </Pressable>
    </SafeAreaView>
  );
}

function AddExerciseScreen({ navigation, onAddExercise }) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const saveExercise = () => {
    if (!name.trim() || !description.trim()) {
      Alert.alert('Missing details', 'Please enter a name and description.');
      return;
    }

    onAddExercise({
      name: name.trim(),
      description: description.trim(),
      imageUrl:
        imageUrl.trim() ||
        'https://images.pexels.com/photos/6740754/pexels-photo-6740754.jpeg?auto=compress&cs=tinysrgb&w=800',
    });

    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>Create a Custom Exercise</Text>
      <TextInput
        style={styles.input}
        placeholder="Exercise name"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={[styles.input, styles.multilineInput]}
        placeholder="Short description"
        multiline
        value={description}
        onChangeText={setDescription}
      />
      <TextInput
        style={styles.input}
        placeholder="Image URL (optional)"
        value={imageUrl}
        onChangeText={setImageUrl}
      />
      <Pressable style={styles.primaryButton} onPress={saveExercise}>
        <Text style={styles.buttonText}>Save Exercise</Text>
      </Pressable>
    </SafeAreaView>
  );
}

function CompletedScreen({ exercises }) {
  const completedExercises = useMemo(
    () => exercises.filter((exercise) => exercise.completed),
    [exercises]
  );

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>Completed Exercises</Text>
      {completedExercises.length === 0 ? (
        <Text style={styles.detailText}>No completed exercises yet.</Text>
      ) : (
        <FlatList
          data={completedExercises}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.completedCard}>
              <Text style={styles.exerciseName}>{item.name}</Text>
              <Text style={styles.exerciseDescription} numberOfLines={2}>
                {item.description}
              </Text>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

function QuotesScreen() {
  const [quote, setQuote] = useState('Tap the button to load a quote.');
  const [author, setAuthor] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://dummyjson.com/quotes/random');
      const data = await response.json();
      setQuote(data.quote || 'Stay active and keep moving!');
      setAuthor(data.author || 'Unknown');
    } catch (error) {
      setQuote('You are stronger than you think. Keep going!');
      setAuthor('Fitness Tracker');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.title}>Motivational Quotes</Text>
      <Text style={styles.quoteText}>"{quote}"</Text>
      {!!author && <Text style={styles.authorText}>- {author}</Text>}
      <Pressable style={styles.primaryButton} onPress={fetchQuote}>
        {loading ? (
          <ActivityIndicator color="#9b0782" />
        ) : (
          <Text style={styles.buttonText}>Get New Quote</Text>
        )}
      </Pressable>
    </SafeAreaView>
  );
}

export default function App() {
  const [exercises, setExercises] = useState(initialExercises);

  const addExercise = (exerciseData) => {
    const newExercise = {
      id: Date.now().toString(),
      ...exerciseData,
      completed: false,
    };
    setExercises((prev) => [newExercise, ...prev]);
  };

  const toggleCompleted = (exerciseId) => {
    setExercises((prev) =>
      prev.map((exercise) =>
        exercise.id === exerciseId
          ? { ...exercise, completed: !exercise.completed }
          : exercise
      )
    );
  };

  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator>
        <Stack.Screen name="Home">
          {(props) => (
            <HomeScreen
              {...props}
              exercises={exercises}
              onToggleCompleted={toggleCompleted}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="Exercise Detail">
          {(props) => (
            <ExerciseDetailScreen
              {...props}
              exercises={exercises}
              onToggleCompleted={toggleCompleted}
            />
          )}
        </Stack.Screen>
        <Stack.Screen name="Add Exercise">
          {(props) => (
            <AddExerciseScreen {...props} onAddExercise={addExercise} />
          )}
        </Stack.Screen>
        <Stack.Screen name="Completed">
          {(props) => <CompletedScreen {...props} exercises={exercises} />}
        </Stack.Screen>
        <Stack.Screen name="Quotes" component={QuotesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f7cfdf',
    padding: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 12,
    color: '#090433',
  },
  headerRow: {
    marginBottom: 10,
  },
  headerButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  listContainer: {
    gap: 10,
    paddingBottom: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  exerciseCard: {
    backgroundColor: '#a2c8dd',
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  completedCard: {
    backgroundColor: '#a2c8dd',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  exerciseName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  exerciseDescription: {
    color: '#0c4705',
    marginTop: 6,
  },
  detailText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#f11e1e',
    marginBottom: 14,
  },
  exerciseImage: {
    width: '100%',
    height: 220,
    borderRadius: 14,
    marginBottom: 14,
    backgroundColor: '#d1d5db',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  multilineInput: {
    minHeight: 95,
    textAlignVertical: 'top',
  },
  primaryButton: {
    backgroundColor: '#2e0327',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  smallButton: {
    backgroundColor: '#2e0327',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  doneButton: {
    backgroundColor: '#2e0327',
  },
  completeBadge: {
    backgroundColor: '#2e0327',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  completeBadgeDone: {
    backgroundColor: '#16a34a',
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
  },
  quoteText: {
    fontSize: 20,
    lineHeight: 30,
    color: '#1f2937',
    marginBottom: 10,
  },
  authorText: {
    fontSize: 16,
    color: '#4b5563',
    marginBottom: 12,
  },
  exerciseCard: {
  backgroundColor: '#c8d1d3',
  borderRadius: 14,
  padding: 12,
  marginVertical: 8,
  marginHorizontal: 10,
  flexDirection: 'row',
  alignItems: 'center',

  shadowColor: '#000',
  shadowOpacity: 0.2,
  shadowRadius: 6,
  elevation: 4,
},

cardImage: {
  width: 60,
  height: 60,
  borderRadius: 12,
  marginRight: 12,
},

exerciseName: {
  fontSize: 18,
  fontWeight: 'bold',
  color: '#1d1a1a',
},

exerciseDescription: {
  color: '#3f4042',
  marginTop: 4,
  fontSize: 12,
},
});
