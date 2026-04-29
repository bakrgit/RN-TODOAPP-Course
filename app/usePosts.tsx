import { useEffect, useState, useTransition } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View
} from 'react-native';
const API_URL = 'https://jsonplaceholder.cypress.io';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}
interface Comment {
  postId: number;
  id: number;
  name: string;
  email: string;
  body: string;
}
const getPosts = async () => {
  const response = await fetch(`${API_URL}/posts`);
  if (!response.ok) {
    console.error('Failed to fetch posts:', response.status);
    throw new Error('Failed to fetch posts');
  }
  const data: Post[] = await response.json();
  return data.slice(0, 30);
};
const getPostDetails = async (postId: number) => {
  const postResponse = await fetch(`${API_URL}/posts/${postId}`);
  const commentsRespose = await fetch(`${API_URL}/posts/${postId}/comments`);

  const postData: Post = await postResponse.json();
  const commentsData: Comment[] = await commentsRespose.json();

  return {
    post: postData,
    comments: commentsData,
  };
}


export const usePosts = ({ postId }: { postId: number }) => {

      const [posts, setPosts] = useState<Post[]>([]);
      const [loading, setLoading] = useState<boolean>(true);
      const [error, setError] = useState<string | null>(null);
      const [isPendingPosts, startTransition] = useTransition();
      // post details state
      const [post, setPost] = useState<Post | null>(null);
      const [comments, setComments] = useState<Comment[]>([]);
      const [loadingDetails, setLoadingDetails] = useState<boolean>(false);
      const [errorDetails, setErrorDetails] = useState<string | null>(null);
    
      useEffect(() => {
    
        getPosts().then((data) => {
          startTransition(() => {
            setPosts(data)
          })
        }).catch((err) => setError(err.message)).finally(() => setLoading(false));
    
    
      }, [])
    
      const renderPosts = () => {
        return (
          <View style={styles.list}>
            {
              posts.map((post) => (
                <Pressable key={post.id}
                  onPress={() => openPost(post.id)}
                  style={({ pressed }) => [
                    styles.postCard,
                    pressed && styles.pressedCard,
                  ]}>
                  <View style={styles.postNumber}>
                    <Text style={styles.postNumberText}>{post.id}</Text>
                  </View>
                  <View style={styles.postContent}>
                    <Text style={styles.postTitle}>{post.title}</Text>
                    <Text style={styles.postBody}>{post.body}</Text>
                    <Text style={styles.readMore}>Read more</Text>
                  </View>
                </Pressable>
              ))
            }
          </View>
        )
      }
      const closePostDetails = () => {
        setPost(null);
        setComments([]);
        setErrorDetails(null);
      }
      const openPost = async (postId: number) => {
        try {
          setErrorDetails(null);
          setLoadingDetails(true);
          setPost(null);
          setComments([]);
          const { post, comments } = await getPostDetails(postId);
          setPost(post);
          setComments(comments);
    
        } catch (err) {
          setErrorDetails((err as Error).message);
        } finally {
          setLoadingDetails(false);
        }
    
      }
      const renderPostDetails = () => {
        if (!post) return null;
        return (
          <View style={styles.detailsWrap}>
            {/* back button */}
            <Pressable style={({ pressed }) => [
              styles.backButton,
              pressed && styles.pressedButton,
            ]} onPress={closePostDetails}>
              <Text style={styles.backButtonText}>Back to list</Text>
            </Pressable>
    
            {/* post details cards */}
            <View style={styles.detailsCard}>
              <Text style={styles.detailLabel}>Post# {post.id}</Text>
              <Text style={styles.detailTitle}>{post.title}</Text>
              <Text style={styles.detailBody}>{post.body}</Text>
    
            </View>
            {/* comments header */}
            <View style={styles.commentsHeader}>
              <Text style={styles.sectionTitle}>Comments</Text>
              <Text style={styles.commentCount}>{comments.length}</Text>
            </View>
            {/* comments list */}
            <View style={styles.list}>
                {
                  comments.map((comment) => (
                    <View key={comment.id} style={styles.commentCard}>
                       <Text style={styles.commentName}>{comment.name}</Text>
                       <Text style={styles.commentEmail}>{comment.email}</Text>
                       <Text style={styles.commentBody}>{comment.body}</Text>
                    </View>
                  ))
                }
            </View>
          </View>
        )
    
      }


      return {
        posts,
        loading,
        error,
        isPendingPosts,
        renderPosts,
        post,
        comments,
        loadingDetails,
        errorDetails,
        openPost,
        renderPostDetails,
      }
}



const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#f4f7fb',
    flex: 1,
  },
  screen: {
    flex: 1,
  },
  fixedHeader: {
    backgroundColor: '#f4f7fb',
    padding: 18,
    paddingBottom: 10,
    zIndex: 1,
  },
  scrollContent: {
    gap: 18,
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 34,
  },
  hero: {
    backgroundColor: '#111827',
    borderRadius: 8,
    gap: 6,
    padding: 20,
  },
  eyebrow: {
    color: '#93c5fd',
    fontSize: 13,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  title: {
    color: '#ffffff',
    fontSize: 34,
    fontWeight: '900',
  },
  description: {
    color: '#dbeafe',
    fontSize: 16,
    lineHeight: 23,
  },
  list: {
    gap: 12,
  },
  postCard: {
    backgroundColor: '#ffffff',
    borderColor: '#dde6f3',
    borderRadius: 8,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 14,
    padding: 14,
  },
  pressedCard: {
    opacity: 0.60,
    transform: [{ scale: 0.99 }],
  },
  postNumber: {
    alignItems: 'center',
    backgroundColor: '#eff6ff',
    borderRadius: 8,
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  postNumberText: {
    color: '#1d4ed8',
    fontSize: 15,
    fontWeight: '900',
  },
  postContent: {
    flex: 1,
    gap: 7,
  },
  postTitle: {
    color: '#172033',
    fontSize: 17,
    fontWeight: '900',
    lineHeight: 23,
    textTransform: 'capitalize',
  },
  postBody: {
    color: '#5a6577',
    fontSize: 14,
    lineHeight: 20,
  },
  readMore: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '900',
  },
  stateBox: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#dde6f3',
    borderRadius: 8,
    borderWidth: 1,
    gap: 12,
    padding: 26,
  },
  stateText: {
    color: '#5a6577',
    fontSize: 15,
    fontWeight: '700',
  },
  errorBox: {
    backgroundColor: '#fff1f2',
    borderColor: '#fecdd3',
    borderRadius: 8,
    borderWidth: 1,
    gap: 12,
    padding: 14,
  },
  errorText: {
    color: '#be123c',
    fontSize: 15,
    fontWeight: '800',
  },
  retryButton: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#be123c',
    borderRadius: 8,
    justifyContent: 'center',
    minHeight: 40,
    paddingHorizontal: 14,
  },
  retryButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '900',
  },
  detailsWrap: {
    gap: 14,
  },
  backButton: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#e0f2fe',
    borderRadius: 8,
    justifyContent: 'center',
    minHeight: 42,
    paddingHorizontal: 16,
  },
  backButtonText: {
    color: '#075985',
    fontSize: 15,
    fontWeight: '900',
  },
  pressedButton: {
    opacity: 0.72,
  },
  detailsCard: {
    backgroundColor: '#ffffff',
    borderColor: '#c7d2fe',
    borderRadius: 8,
    borderWidth: 1,
    gap: 10,
    padding: 18,
  },
  detailLabel: {
    color: '#4f46e5',
    fontSize: 13,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  detailTitle: {
    color: '#172033',
    fontSize: 24,
    fontWeight: '900',
    lineHeight: 31,
    textTransform: 'capitalize',
  },
  detailBody: {
    color: '#4b5563',
    fontSize: 16,
    lineHeight: 24,
  },
  commentsHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: '#172033',
    fontSize: 22,
    fontWeight: '900',
  },
  commentCount: {
    backgroundColor: '#dbeafe',
    borderRadius: 8,
    color: '#1d4ed8',
    fontSize: 14,
    fontWeight: '900',
    overflow: 'hidden',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  commentCard: {
    backgroundColor: '#ffffff',
    borderColor: '#dde6f3',
    borderRadius: 8,
    borderWidth: 1,
    gap: 6,
    padding: 14,
  },
  commentName: {
    color: '#172033',
    fontSize: 16,
    fontWeight: '900',
    lineHeight: 22,
    textTransform: 'capitalize',
  },
  commentEmail: {
    color: '#2563eb',
    fontSize: 13,
    fontWeight: '800',
  },
  commentBody: {
    color: '#5a6577',
    fontSize: 14,
    lineHeight: 21,
  },
});
