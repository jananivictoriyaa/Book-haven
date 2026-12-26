import {useMemo, useState} from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type Book = {
  id: number;
  title: string;
  author: string;
  category: string;
  rating: number;
  cover: string;
  color: string;
  available: number;
};

const books: Book[] = [
  {id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', category: 'Classic', rating: 4.8, cover: 'G', color: '#C9B8FF', available: 3},
  {id: 2, title: 'Harry Potter', author: 'J.K. Rowling', category: 'Fantasy', rating: 4.9, cover: 'H', color: '#9FE1CB', available: 5},
  {id: 3, title: 'The Hobbit', author: 'J.R.R. Tolkien', category: 'Fantasy', rating: 4.7, cover: 'T', color: '#FAC775', available: 2},
  {id: 4, title: 'Dune', author: 'Frank Herbert', category: 'Sci-Fi', rating: 4.6, cover: 'D', color: '#F5C4B3', available: 4},
  {id: 5, title: 'The Alchemist', author: 'Paulo Coelho', category: 'Fiction', rating: 4.5, cover: 'A', color: '#C0DD97', available: 6},
];

const categories = ['All', 'Classic', 'Fantasy', 'Sci-Fi', 'Fiction'];

export default function App() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [borrowed, setBorrowed] = useState<number[]>([]);

  const visibleBooks = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return books.filter(book =>
      (category === 'All' || book.category === category)
      && (!needle || `${book.title} ${book.author}`.toLowerCase().includes(needle)),
    );
  }, [category, query]);

  const borrow = (id: number) => {
    setBorrowed(current => current.includes(id)
      ? current.filter(item => item !== id)
      : [...current, id]);
  };

  return (
    <View style={styles.app}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>BookHaven</Text>
          <Text style={styles.tagline}>Your world of books awaits</Text>
        </View>
        <View style={styles.avatar}><Text style={styles.avatarText}>J</Text></View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Find your next favourite book</Text>
          <Text style={styles.heroText}>Browse popular titles, discover new genres and manage your borrowed books.</Text>
        </View>

        <TextInput
          style={styles.search}
          value={query}
          onChangeText={setQuery}
          placeholder="Search books or authors"
          placeholderTextColor="#7D7894"
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categories}>
          {categories.map(item => (
            <Pressable key={item} onPress={() => setCategory(item)} style={[styles.category, category === item && styles.categoryActive]}>
              <Text style={[styles.categoryText, category === item && styles.categoryTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Explore books</Text>
          <Text style={styles.sectionCount}>{visibleBooks.length} titles</Text>
        </View>

        {visibleBooks.length === 0 && (
          <View style={styles.empty}><Text style={styles.emptyText}>No books match your search.</Text></View>
        )}

        {visibleBooks.map(book => {
          const isBorrowed = borrowed.includes(book.id);
          return (
            <View key={book.id} style={styles.bookCard}>
              <View style={[styles.cover, {backgroundColor: book.color}]}>
                <Text style={styles.coverLetter}>{book.cover}</Text>
              </View>
              <View style={styles.bookInfo}>
                <Text style={styles.bookTitle}>{book.title}</Text>
                <Text style={styles.author}>{book.author}</Text>
                <View style={styles.meta}>
                  <Text style={styles.rating}>★ {book.rating}</Text>
                  <Text style={styles.available}>{book.available} available</Text>
                </View>
                <Pressable onPress={() => borrow(book.id)} style={[styles.borrowButton, isBorrowed && styles.borrowedButton]}>
                  <Text style={styles.borrowText}>{isBorrowed ? 'Borrowed ✓' : 'Borrow book'}</Text>
                </Pressable>
              </View>
            </View>
          );
        })}

        <View style={styles.footer}>
          <Text style={styles.footerTitle}>BookHaven Mobile</Text>
          <Text style={styles.footerText}>A simple library experience for readers.</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  app: {flex: 1, backgroundColor: '#F6F5FA'},
  header: {backgroundColor: '#1B1464', paddingTop: 48, paddingBottom: 22, paddingHorizontal: 22, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'},
  brand: {color: '#FFFFFF', fontSize: 26, fontWeight: '800', letterSpacing: 0.2},
  tagline: {color: '#C9B8FF', marginTop: 4, fontSize: 13},
  avatar: {width: 42, height: 42, borderRadius: 21, backgroundColor: '#C9B8FF', alignItems: 'center', justifyContent: 'center'},
  avatarText: {color: '#1B1464', fontWeight: '800', fontSize: 18},
  content: {padding: 20, paddingBottom: 40},
  hero: {backgroundColor: '#1B1464', borderRadius: 24, padding: 24, marginBottom: 18},
  heroTitle: {color: '#FFFFFF', fontSize: 26, fontWeight: '800', lineHeight: 34},
  heroText: {color: '#DAD5F2', marginTop: 10, lineHeight: 21},
  search: {backgroundColor: '#FFFFFF', borderRadius: 16, paddingHorizontal: 18, paddingVertical: 14, fontSize: 16, color: '#1B1464', borderWidth: 1, borderColor: '#E4E1EC'},
  categories: {gap: 10, paddingVertical: 18},
  category: {paddingHorizontal: 18, paddingVertical: 10, borderRadius: 20, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#DDD9E8'},
  categoryActive: {backgroundColor: '#1B1464', borderColor: '#1B1464'},
  categoryText: {color: '#514D66', fontWeight: '700'},
  categoryTextActive: {color: '#FFFFFF'},
  sectionHeading: {flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12},
  sectionTitle: {fontSize: 21, fontWeight: '800', color: '#1B1464'},
  sectionCount: {color: '#7D7894'},
  bookCard: {backgroundColor: '#FFFFFF', borderRadius: 20, padding: 14, marginBottom: 14, flexDirection: 'row', gap: 16, borderWidth: 1, borderColor: '#ECEAF1'},
  cover: {width: 92, height: 126, borderRadius: 14, alignItems: 'center', justifyContent: 'center'},
  coverLetter: {fontSize: 50, fontWeight: '900', color: '#1B1464'},
  bookInfo: {flex: 1, justifyContent: 'center'},
  bookTitle: {fontSize: 18, fontWeight: '800', color: '#1B1464'},
  author: {color: '#726D85', marginTop: 5},
  meta: {flexDirection: 'row', gap: 12, marginTop: 10},
  rating: {color: '#D97706', fontWeight: '700'},
  available: {color: '#4F7D68', fontWeight: '700'},
  borrowButton: {backgroundColor: '#1B1464', borderRadius: 12, paddingVertical: 10, alignItems: 'center', marginTop: 14},
  borrowedButton: {backgroundColor: '#4F7D68'},
  borrowText: {color: '#FFFFFF', fontWeight: '800'},
  empty: {backgroundColor: '#FFFFFF', padding: 24, borderRadius: 18, alignItems: 'center'},
  emptyText: {color: '#726D85'},
  footer: {marginTop: 18, alignItems: 'center', padding: 24},
  footerTitle: {color: '#1B1464', fontWeight: '800'},
  footerText: {color: '#7D7894', marginTop: 5},
});
