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
  signInWithCredential,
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

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [roles, setRoles] = useState<Roles>(DEFAULT_ROLES);
  const [loading, setLoading] = useState(true);

  // Subscribe to Firebase auth state
  useEffect(() => {
    console.log("[Auth] Subscribing to onAuthStateChanged...");
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      console.log("[Auth] onAuthStateChanged fired:", firebaseUser ? firebaseUser.uid : "null");
      setUser(firebaseUser);

      if (firebaseUser) {
        // Set profile from Firebase Auth immediately — no network wait
        const name = firebaseUser.displayName ?? "User";
        const email = firebaseUser.email ?? "";
        setProfile({
          uid: firebaseUser.uid,
          name,
          email,
          avatarInitial: name[0].toUpperCase(),
        });
        // Clear loading NOW — app renders immediately with basic profile
        setLoading(false);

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
    const isCapacitor = window.location.protocol === "capacitor:";
    if (!isCapacitor) {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      return;
    }

    // Capacitor: use native GoogleSignIn bridge (same pattern as AR bridge)
    return new Promise<void>((resolve, reject) => {
      const onSuccess = async (e: Event) => {
        window.removeEventListener("googleSignInSuccess", onSuccess);
        window.removeEventListener("googleSignInError", onError);
        const { idToken } = (e as CustomEvent).detail;
        const credential = GoogleAuthProvider.credential(idToken);
        await signInWithCredential(auth, credential);
        resolve();
      };
      const onError = (e: Event) => {
        window.removeEventListener("googleSignInSuccess", onSuccess);
        window.removeEventListener("googleSignInError", onError);
        reject(new Error((e as CustomEvent).detail.error));
      };
      window.addEventListener("googleSignInSuccess", onSuccess);
      window.addEventListener("googleSignInError", onError);

      // Call native bridge
      (window as any).webkit?.messageHandlers?.googleSignIn?.postMessage("signIn");
    });
  };

  const logout = async () => {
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
