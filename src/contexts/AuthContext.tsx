import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../lib/firebase";

// ── Types ────────────────────────────────────────────────────────────

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  avatarInitial: string;
}

export interface Roles {
  student: boolean;
  teacher: boolean;
  admin: boolean;
}

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  roles: Roles;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, displayName: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  toggleRole: (role: keyof Roles) => void;
}

const DEFAULT_ROLES: Roles = { student: true, teacher: false, admin: false };

const AuthContext = createContext<AuthContextValue | null>(null);

// ── Provider ─────────────────────────────────────────────────────────

// Cache key for instant auth on page load
const AUTH_CACHE_KEY = "kasm-auth-profile";

function getCachedProfile(): UserProfile | null {
  try {
    const raw = localStorage.getItem(AUTH_CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  // If we have a cached profile, start as "not loading" with that profile
  // Firebase will confirm/override via onAuthStateChanged
  const cached = getCachedProfile();
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(cached);
  const [roles, setRoles] = useState<Roles>(DEFAULT_ROLES);
  const [loading, setLoading] = useState(!cached); // if cached, don't show loading

  // Subscribe to Firebase auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);

      if (firebaseUser) {
        const name = firebaseUser.displayName ?? "User";
        const email = firebaseUser.email ?? "";
        const p: UserProfile = {
          uid: firebaseUser.uid,
          name,
          email,
          avatarInitial: name[0].toUpperCase(),
        };
        setProfile(p);
        setLoading(false);
        // Cache for instant load next time
        localStorage.setItem(AUTH_CACHE_KEY, JSON.stringify(p));

        // Enrich with Firestore data in background (roles, etc.) — never blocks
        const profileRef = doc(db, "users", firebaseUser.uid);
        getDoc(profileRef)
          .then(async (snap) => {
            if (snap.exists()) {
              const data = snap.data();
              setProfile({
                uid: firebaseUser.uid,
                name: data.name ?? name,
                email: data.email ?? email,
                avatarInitial: (data.name ?? name)[0].toUpperCase(),
              });
              setRoles({
                student: data.roles?.student ?? true,
                teacher: data.roles?.teacher ?? false,
                admin: data.roles?.admin ?? false,
              });
            } else {
              await setDoc(profileRef, { name, email, roles: DEFAULT_ROLES, createdAt: new Date() });
            }
          })
          .catch((err) => {
            console.warn("Firestore profile fetch failed (offline?), using Firebase Auth data:", err);
          });
      } else {
        setProfile(null);
        setRoles(DEFAULT_ROLES);
        setLoading(false);
        localStorage.removeItem(AUTH_CACHE_KEY);
      }
    });

    return unsubscribe;
  }, []);

  // ── Auth actions ──────────────────────────────────────────────────

  const login = async (email: string, password: string) => {
    await signInWithEmailAndPassword(auth, email, password);
  };

  const register = async (email: string, password: string, displayName: string) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(cred.user, { displayName });
    // Firestore doc creation is handled by the onAuthStateChanged listener above
  };

  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const logout = async () => {
    localStorage.removeItem(AUTH_CACHE_KEY);
    await signOut(auth);
  };

  const toggleRole = (role: keyof Roles) => {
    const updated = { ...roles, [role]: !roles[role] };
    setRoles(updated);
    // Persist to Firestore
    if (user) {
      const profileRef = doc(db, "users", user.uid);
      setDoc(profileRef, { roles: updated }, { merge: true });
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, profile, roles, loading, login, register, loginWithGoogle, logout, toggleRole }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ── Hook ─────────────────────────────────────────────────────────────

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
